import {NextResponse} from 'next/server';
import {plans,stripeReady} from '../../../../lib/stripe';

export async function GET(){
  if(!stripeReady()) return NextResponse.json({enabled:false,plans:[]},{headers:{'Cache-Control':'no-store'}});
  const list=await Promise.all(plans.map(async ({id,name,priceId})=>{
    try {
      const response=await fetch(`https://api.stripe.com/v1/prices/${encodeURIComponent(priceId)}`,{
        headers:{Authorization:`Bearer ${process.env.STRIPE_SECRET_KEY}`},cache:'no-store',signal:AbortSignal.timeout(6000)
      });
      if(!response.ok)return {id,name};
      const d=await response.json();
      return {id,name,unitAmount:Number.isInteger(d.unit_amount)?d.unit_amount:null,currency:typeof d.currency==='string'?d.currency.toUpperCase():null};
    } catch(_){return {id,name};}
  }));
  return NextResponse.json({enabled:true,plans:list},{headers:{'Cache-Control':'no-store'}});
}
