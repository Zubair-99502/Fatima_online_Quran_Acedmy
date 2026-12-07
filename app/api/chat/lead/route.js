import {NextResponse} from 'next/server';
import {connectDB} from '../../../../lib/db';
import {getVisitor,setVisitorCookie,chatExpiry,checkChatRate,safeText,validSameOrigin} from '../../../../lib/chatSession';
import ChatConversation from '../../../../models/ChatConversation';
import Inquiry from '../../../../models/Inquiry';

export const runtime='nodejs';
const reject=(message,status=400)=>NextResponse.json({error:message},{status});
export async function POST(request) {
  if (!validSameOrigin(request)) return reject('Invalid request origin.',403);
  if (Number(request.headers.get('content-length')||0)>6000) return reject('Inquiry is too long.',413);
  let body;
  try{body=await request.json();}catch{return reject('Invalid inquiry.');}
  const name=safeText(body?.name,100);
  const whatsapp=safeText(body?.whatsapp,35);
  const details=safeText(body?.details,1200);
  if(name.length<2||!/^\+?[\d\s().-]{8,25}$/.test(whatsapp)||whatsapp.replace(/\D/g,'').length<8||whatsapp.replace(/\D/g,'').length>15||details.length<8||body?.consent!==true)
    return reject('Please provide your name, a valid WhatsApp number, inquiry details and consent.');
  try{
    const visitor=getVisitor(request);
    await connectDB();
    if (!await checkChatRate(request,visitor.sessionHash,{sessionLimit:6,ipLimit:18})) return reject('Too many requests. Please try again later.',429);
    const previous=await ChatConversation.findOne({sessionHash:visitor.sessionHash}).lean();
    if(previous?.lead?.inquiryId) return reject('Your inquiry has already been saved. You can contact us on WhatsApp for updates.',409);
    const item=await Inquiry.create({
      parentName:name,phone:whatsapp,country:'Not provided',course:'General inquiry',
      message:details,type:'Course & Fee Inquiry',source:'Chatbot',chatSessionHash:visitor.sessionHash
    });
    try {
      await ChatConversation.findOneAndUpdate({sessionHash:visitor.sessionHash},
      {$set:{lead:{name,whatsapp,details,inquiryId:item._id},expiresAt:chatExpiry()},$push:{messages:{$each:[{role:'system',text:'Inquiry saved for the academy team.',createdAt:new Date()}],$slice:-100}}},
      {upsert:true,new:true,runValidators:true,setDefaultsOnInsert:false}
      );
    } catch (chatError) {
      // The lead already exists in the protected Inquiry collection; never claim it was lost.
      console.error('Lead saved but transcript linkage failed:',chatError.message);
    }
    const response=NextResponse.json({success:true,id:String(item._id),message:'Thank you! Your inquiry was saved for the academy team.'},{status:201,headers:{'Cache-Control':'no-store'}});
    return setVisitorCookie(response,visitor);
  }catch(error){if(error?.code===11000)return reject('This inquiry has already been saved.',409);console.error('Chat inquiry save failed:',error.message);return reject('Your inquiry could not be saved right now. Please contact the academy on WhatsApp.',503);}
}
