"use client";
import {useEffect,useState} from 'react';
import {CreditCard,LockKeyhole,ArrowRight} from 'lucide-react';
import {usePreferredCurrency,useExchangeRates,convertMoney,displayMoney} from '../lib/useExchangeRates';

function planLabel(plan,currency,rates){
  if(!Number.isInteger(plan.unitAmount) || !plan.currency)return plan.name;
  // Stripe reports unit_amount in minor units for the supported non-zero-decimal currencies.
  const original=plan.unitAmount/100;
  const amount=displayMoney(original,plan.currency);
  const converted=convertMoney(original,plan.currency,currency,rates);
  const approximation=(converted!==null && currency!==plan.currency)
    ? ` (≈ ${displayMoney(converted,currency)})` : '';
  return `${plan.name} · ${amount}${approximation}`;
}

export default function PaymentCheckout(){
 const [plans,setPlans]=useState([]),[enabled,setEnabled]=useState(false),[plan,setPlan]=useState('');
 const [email,setEmail]=useState(''),[loading,setLoading]=useState(false),[error,setError]=useState('');
 const currency=usePreferredCurrency();
 const {data:fx}=useExchangeRates();
 useEffect(()=>{
   fetch('/api/payments/plans').then(r=>r.json()).then(d=>{
     setPlans(d.plans||[]);setEnabled(!!d.enabled);setPlan(d.plans?.[0]?.id||'');
   }).catch(()=>setError('Could not load payment options.'));
 },[]);
 async function checkout(e){
   e.preventDefault();setLoading(true);setError('');
   try{
     const response=await fetch('/api/payments/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({plan,email})});
     const data=await response.json();
     if(!response.ok||!data.url)throw new Error(data.error||'Could not create payment session.');
     window.location.assign(data.url);
   }catch(e){setError(e.message);setLoading(false);}
 }
 return <div className="card p-7 md:p-9">
   <span className="tag"><LockKeyhole size={13} className="inline mr-1"/> Secure tuition payments</span>
   <h2 className="display text-3xl text-deep mt-4">Pay your class fee</h2>
   <p className="muted mt-3 text-sm leading-7">If your class plan has already been confirmed with our team, you can pay securely online once checkout is enabled.</p>
   {enabled?<form onSubmit={checkout} className="grid gap-4 mt-6">
     <label className="label">Confirmed package
       <select className="input mt-2" value={plan} onChange={e=>setPlan(e.target.value)} required>
         {plans.map(p=><option key={p.id} value={p.id}>{planLabel(p,currency,fx)}</option>)}
       </select>
     </label>
     <label className="label">Email address<input className="input mt-2" type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com" maxLength={254}/></label>
     <button className="btn btn-primary" disabled={loading||!plan}><CreditCard size={18}/>{loading?'Redirecting…':'Continue to secure checkout'}<ArrowRight size={17}/></button>
     <p className="text-xs text-[#829087]">Converted prices are indicative only. Stripe checkout confirms actual currency and amount. We do not store card details.</p>
   </form>:<div className="mt-6 p-4 bg-[#f4f2ed] rounded-xl text-sm leading-7 text-[#53685b]">Online checkout has not been activated yet. Please contact the academy to confirm your course fee and payment options.</div>}
   {error&&<p role="alert" className="login-error mt-4">{error}</p>}
 </div>;
}
