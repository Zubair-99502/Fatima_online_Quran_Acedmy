import {NextResponse} from 'next/server';
import {connectDB} from '../../../../lib/db';
import ChatConversation from '../../../../models/ChatConversation';
import {requireAdmin} from '../../../../lib/auth';

export const runtime='nodejs';
export const dynamic='force-dynamic';

export async function GET(request){
  if(!await requireAdmin(request)) return NextResponse.json({error:'Unauthorized'},{status:401});
  try{
    await connectDB();
    const sessions=await ChatConversation.find().sort({updatedAt:-1}).limit(100).lean();
    return NextResponse.json({items:sessions.map(item=>({
      _id:String(item._id),
      createdAt:item.createdAt,
      updatedAt:item.updatedAt,
      lead:item.lead?.inquiryId ? {name:item.lead.name,whatsapp:item.lead.whatsapp,details:item.lead.details,inquiryId:String(item.lead.inquiryId)} : null,
      messages:(item.messages||[]).map(m=>({id:String(m._id),role:m.role,text:m.text,createdAt:m.createdAt}))
    }))},{headers:{'Cache-Control':'no-store'}});
  }catch(error){console.error('Admin chat history failed:',error.message);return NextResponse.json({error:'Could not load chat conversations.'},{status:500});}
}
