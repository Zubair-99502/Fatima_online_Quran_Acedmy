'use client';

import {useEffect, useMemo, useState} from 'react';
import Link from 'next/link';
import CurrencyRateInfo from './CurrencyRateInfo';
import {ArrowRight, CalendarDays, Check, Clock3, Globe2, Minus, Plus, ShieldCheck, Users} from 'lucide-react';

const weeklyOptions = [
  {label:'2 days', value:2},
  {label:'3 days', value:3},
  {label:'5 days', value:5},
];
const durationOptions=[30,60];
const currencyNames={USD:'United States · USD',GBP:'United Kingdom · GBP',CAD:'Canada · CAD',AED:'UAE · AED',AUD:'Australia · AUD',PKR:'Pakistan · PKR',EUR:'Europe / Germany · EUR',NGN:'Nigeria · NGN',MYR:'Malaysia · MYR',SAR:'Saudi Arabia · SAR',IDR:'Indonesia · IDR',PHP:'Philippines · PHP',INR:'India · INR'};

function usePreferredCurrency(){
  const [currency,setCurrency]=useState('USD');
  useEffect(()=>{
    try {
      const saved=window.localStorage.getItem('fatima-currency');
      if(currencyNames[saved]) setCurrency(saved);
    } catch(_error) { /* Storage may be disabled; PKR is the fallback. */ }
    const changed=(event)=>{
      if(currencyNames[event.detail]) setCurrency(event.detail);
    };
    window.addEventListener('fatima:currency-change',changed);
    return ()=>window.removeEventListener('fatima:currency-change',changed);
  },[]);
  return currency;
}

export function PricingCurrencyBadge(){
  const currency=usePreferredCurrency();
  return <span className="pricing-hero-currency" aria-label={`Selected quote currency: ${currency}`}>
    <Globe2 size={14} aria-hidden="true" /> {currencyNames[currency] || currencyNames.PKR}
    <span className="pricing-currency-chevron" aria-hidden="true">⌄</span>
  </span>;
}

export default function PricingBuilder(){
  const [days,setDays]=useState(3);
  const [minutes,setMinutes]=useState(30);
  const [students,setStudents]=useState(1);
  const currency=usePreferredCurrency();
  const trialLink=useMemo(()=>{
    const note=`I would like a tuition quote for ${students} ${students===1?'student':'students'}, ${days} days per week, with ${minutes}-minute lessons. Preferred currency: ${currency}.`;
    const params=new URLSearchParams({frequency:`${days} days per week`,message:note});
    return `/free-trial?${params.toString()}`;
  },[days,minutes,students,currency]);

  return <div className="shot-pricing-builder pricing-builder">
    <div className="shot-pricing-options pricing-options" aria-label="Personalise your learning plan">
      <div className="pricing-control">
        <label htmlFor="pricing-days">SELECT FREQUENCY</label>
        <select id="pricing-days" className="pricing-select" value={days} onChange={e=>setDays(Number(e.target.value))}>
          {weeklyOptions.map(item=><option key={item.value} value={item.value}>{item.label} per week</option>)}
        </select>
      </div>
      <div className="pricing-control">
        <span className="pricing-control-label" id="pricing-duration-label">CLASS DURATION</span>
        <div className="pricing-duration-group" role="group" aria-labelledby="pricing-duration-label">
          {durationOptions.map(value=><button type="button" key={value} onClick={()=>setMinutes(value)} aria-pressed={minutes===value}>{value} Minutes</button>)}
        </div>
      </div>
      <div className="pricing-control">
        <span className="pricing-control-label" id="pricing-students-label">NUMBER OF STUDENTS</span>
        <div className="pricing-stepper" role="group" aria-labelledby="pricing-students-label">
          <button type="button" aria-label="Remove a student" disabled={students<=1} onClick={()=>setStudents(n=>Math.max(1,n-1))}><Minus size={17}/></button>
          <output aria-live="polite" aria-atomic="true">{students}</output>
          <button type="button" aria-label="Add a student" disabled={students>=6} onClick={()=>setStudents(n=>Math.min(6,n+1))}><Plus size={17}/></button>
        </div>
      </div>
      <p className="pricing-control-note">Choose the schedule that suits your family. We will confirm teacher availability and the exact monthly tuition before enrollment. Changing the currency in the navbar updates your quote preference.</p>
    </div>

    <div className="pricing-package-wrap">
      <div className="pricing-most-popular">YOUR LEARNING PLAN</div>
      <div className="shot-quote-card pricing-package">
        <div className="pricing-package-header">
          <span className="pricing-package-icon"><Users size={25} aria-hidden="true"/></span>
          <div>
            <span className="shot-eyebrow">FLEXIBLE ONLINE LEARNING</span>
            <h3>Personal Quran Classes</h3>
            <p>{students} {students===1?'student':'students'} · {days} days/week · {minutes} min/session</p>
          </div>
        </div>
        <div className="pricing-package-total" aria-live="polite">
          <small>MONTHLY TUITION</small>
          <strong>Custom Quote</strong>
          <span>Quoted in {currency} after your schedule is confirmed</span>
        </div>
        <h4>YOUR PLAN INCLUDES</h4>
        <ul className="pricing-package-benefits">
          <li><Check size={16}/> Live online Quran lessons</li>
          <li><Check size={16}/> {days} days of lessons each week</li>
          <li><Clock3 size={16}/> {minutes}-minute class duration</li>
          <li><Users size={16}/> {students} {students===1?'learner':'learners'} in your request</li>
          <li><CalendarDays size={16}/> Schedule discussed with the academy</li>
          <li><ShieldCheck size={16}/> Fees confirmed before enrollment</li>
        </ul>
        <Link className="ref-goldbtn pricing-package-cta" href={trialLink}>Start Free Trial <ArrowRight size={16} aria-hidden="true"/></Link>
        <p className="pricing-package-fineprint">A confirmed tuition amount is required before a currency-specific price can be calculated.</p>
        <CurrencyRateInfo/>
      </div>
    </div>
    <p className="pricing-builder-help">Have a different schedule in mind? <a href="https://wa.me/923030535615" target="_blank" rel="noopener noreferrer">Ask about a custom plan on WhatsApp →</a></p>
  </div>;
}
