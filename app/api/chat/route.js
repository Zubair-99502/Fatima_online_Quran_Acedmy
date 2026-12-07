import {NextResponse} from 'next/server';
import {randomBytes} from 'node:crypto';
import {connectDB} from '../../../lib/db';
import ChatConversation from '../../../models/ChatConversation';
import {getVisitor,setVisitorCookie,clearVisitorCookie,chatExpiry,checkChatRate,safeText,validSameOrigin} from '../../../lib/chatSession';
import {getChatReply} from '../../../lib/chatAI';
import {verifiedReply,unknownReply,usesRomanUrdu} from '../../../lib/chatKnowledge';

export const runtime='nodejs';
export const dynamic='force-dynamic';
const headers={'Cache-Control':'no-store'};
const errorResponse=(message,status=500)=>NextResponse.json({error:message},{status,headers});
const toMessages=items=>(items||[]).map(m=>({id:String(m._id),role:m.role,text:m.text,createdAt:m.createdAt}));
const offlineWarning='Basic replies are available, but chat history and inquiries cannot be saved right now. Please contact us on WhatsApp.';
const offlineReply=question=>verifiedReply(question)||{answer:unknownReply(usesRomanUrdu(question)),needsLead:true};
function issueCode(error) {
  const m=String(error?.message||'');
  if (/MONGODB_URI.*not configured/i.test(m)) return 'MONGODB_URI_MISSING';
  if (/CHAT_SESSION_SECRET|AUTH_SECRET/i.test(m)) return 'CHAT_SECRET_MISSING';
  if (/authentication failed|bad auth|not authorized/i.test(m)) return 'MONGODB_AUTH_FAILURE';
  if (/timed out|server selection|ECONNREFUSED|ENOTFOUND|ETIMEDOUT/i.test(m)) return 'MONGODB_UNREACHABLE';
  return typeof error?.code==='string' ? error.code : 'DATABASE_OPERATION_FAILED';
}


// Don't leave visitors staring at a spinner for the full MongoDB connection timeout.
async function connectChatDB() {
  let timer;
  try {
    return await Promise.race([
      connectDB(),
      new Promise((_,reject)=>{timer=setTimeout(()=>reject(Object.assign(new Error('Chat database timed out'),{code:'CHAT_DB_TIMEOUT'})),5500);})
    ]);
  } finally {clearTimeout(timer);}
}

// A failed database or session configuration must not break verified basic FAQ replies.
// Offline replies DO NOT use the paid AI API, claim to be saved, or collect private leads.
function unsavedResponse(question,reply){
  return NextResponse.json({
    message:{id:`unsaved-${randomBytes(9).toString('hex')}`,role:'assistant',text:reply.answer,createdAt:new Date().toISOString()},
    needsLead:Boolean(reply.needsLead),persisted:false,warning:offlineWarning,mode:'verified'
  },{headers});
}

export async function GET(request) {
  let visitor;
  try {
    visitor=getVisitor(request);
    await connectChatDB();
    const conversation=await ChatConversation.findOne({sessionHash:visitor.sessionHash}).lean();
    const response=NextResponse.json({messages:toMessages(conversation?.messages),leadSaved:Boolean(conversation?.lead?.inquiryId),persisted:true},{headers});
    return setVisitorCookie(response,visitor);
  } catch(error) {
    console.error('[academy-chat] History unavailable:',error?.name||'Error',issueCode(error));
    const response=NextResponse.json({messages:[],leadSaved:false,persisted:false,warning:offlineWarning},{headers});
    return visitor ? setVisitorCookie(response,visitor) : response;
  }
}

export async function POST(request) {
  if (!validSameOrigin(request)) return errorResponse('Invalid request origin.',403);
  const length=Number(request.headers.get('content-length')||0);
  if (length>5000) return errorResponse('Message is too long.',413);
  let body;
  try {body=await request.json();} catch {return errorResponse('Invalid message.',400);}
  if (!body || typeof body.message!=='string' || body.message.length>900) return errorResponse('Message must be under 900 characters.',400);
  const question=safeText(body.message);
  if (!question) return errorResponse('Type a message first.',400);

  let visitor;
  try {
    visitor=getVisitor(request);
    await connectChatDB();
  } catch(error) {
    console.error('[academy-chat] Storage unavailable:',error?.name||'Error',issueCode(error));
    const response=unsavedResponse(question,offlineReply(question));
    return visitor ? setVisitorCookie(response,visitor) : response;
  }

  // Rate limiting remains enforced before any paid AI call while storage is online.
  try {
    if (!await checkChatRate(request,visitor.sessionHash)) return errorResponse('Too many messages. Please try again in a minute.',429);
    const record=await ChatConversation.findOne({sessionHash:visitor.sessionHash}).lean();
    const history=(record?.messages||[]).filter(m=>['assistant','user'].includes(m.role)).slice(-10);
    const reply=await getChatReply(question,history);
    const now=new Date();
    const saved=await ChatConversation.findOneAndUpdate(
      {sessionHash:visitor.sessionHash},
      {$push:{messages:{$each:[{role:'user',text:question,createdAt:now},{role:'assistant',text:reply.answer,createdAt:new Date()}],$slice:-100}},$set:{expiresAt:chatExpiry()}},
      {upsert:true,new:true,runValidators:true,setDefaultsOnInsert:false}
    );
    const answer=saved.messages[saved.messages.length-1];
    const response=NextResponse.json({message:{id:String(answer._id),role:'assistant',text:reply.answer,createdAt:answer.createdAt},needsLead:reply.needsLead,persisted:true,mode:reply.mode},{headers});
    return setVisitorCookie(response,visitor);
  } catch (error) {
    console.error('[academy-chat] Reply or database save error:',error?.name||'Error',issueCode(error));
    const response=unsavedResponse(question,offlineReply(question));
    return setVisitorCookie(response,visitor);
  }
}

export async function DELETE(request) {
  if (!validSameOrigin(request)) return errorResponse('Invalid request origin.',403);
  try {
    const visitor=getVisitor(request);
    await connectChatDB();
    await ChatConversation.deleteOne({sessionHash:visitor.sessionHash});
    return clearVisitorCookie(NextResponse.json({success:true},{headers}));
  } catch {
    return errorResponse('Saved chat history could not be cleared. Please try again.',503);
  }
}
