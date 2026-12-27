import {NextResponse} from 'next/server';
import {connectDB} from '../../../../../lib/db';
import ChatConversation from '../../../../../models/ChatConversation';
import {getVisitor,validSameOrigin,checkChatRate,chatExpiry,safeText} from '../../../../../lib/chatSession';

export const runtime='nodejs';
const headers={'Cache-Control':'no-store'};
export async function POST(request){
  if(!request.headers.get('origin') || !validSameOrigin(request)) return NextResponse.json({error:'Invalid origin'},{status:403,headers});
  if(Number(request.headers.get('content-length')||0)>2400) return NextResponse.json({error:'Too large'},{status:413,headers});
  let body;
  try {body=await request.json();}catch{return NextResponse.json({error:'Invalid JSON'},{status:400,headers});}
  if(!['user','assistant'].includes(body?.role) || typeof body?.text!=='string' || body.text.length>900) return NextResponse.json({error:'Invalid transcript'},{status:400,headers});
  const text=safeText(body.text);
  if(!text) return NextResponse.json({error:'Empty transcript'},{status:400,headers});
  try {
    const visitor=getVisitor(request);
    await connectDB();
    if(!await checkChatRate(request,visitor.sessionHash,{sessionLimit:24,ipLimit:80})) return NextResponse.json({error:'Too many transcript updates'},{status:429,headers});
    await ChatConversation.findOneAndUpdate({sessionHash:visitor.sessionHash},
      {$push:{messages:{$each:[{role:body.role,text,createdAt:new Date()}],$slice:-100}},$set:{expiresAt:chatExpiry()}},
      {upsert:true,new:true,runValidators:true});
    return NextResponse.json({saved:true},{headers});
  }catch(e){console.error('[academy-chat] transcript save failed:',e?.name);return NextResponse.json({error:'Transcript could not be saved'},{status:503,headers});}
}
