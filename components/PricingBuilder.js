'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import {Check,CalendarDays,Clock3,MessageCircle} from 'lucide-react';
const weekly=[{label:'2 Days / Week',days:2},{label:'3 Days / Week',days:3},{label:'5 Days / Week',days:5}];
const lengths=[30,45,60];
export default function PricingBuilder(){
 const [frequency,setFrequency]=useState(3);const [minutes,setMinutes]=useState(30);
 const trial=useMemo(()=>`/free-trial?frequency=${encodeURIComponent(frequency+' days per week')}&message=${encodeURIComponent('I would like a fee quote for '+frequency+' days a week, '+minutes+' minutes per lesson.')}`,[frequency,minutes]);
 return <div className="shot-pricing-builder">
   <div className="shot-pricing-options">
     <div className="shot-control-group"><span>CHOOSE WEEKLY CLASSES</span><div className="shot-toggle-group" role="group" aria-label="Lessons per week">{weekly.map(({label,days})=><button type="button" aria-pressed={frequency===days} key={days} onClick={()=>setFrequency(days)}>{label}</button>)}</div></div>
     <div className="shot-control-group"><span>LESSON DURATION</span><div className="shot-toggle-group" role="group" aria-label="Lesson length">{lengths.map(m=><button type="button" key={m} aria-pressed={minutes===m} onClick={()=>setMinutes(m)}>{m} min</button>)}</div></div>
   </div>
   <div className="shot-quote-card"><span className="shot-eyebrow">YOUR LEARNING PLAN</span><h3>Personal Monthly Plan</h3><p className="shot-quote-lead">A schedule designed around your family's needs</p>
    <div className="shot-quote-price">Custom quote <small>in your preferred currency</small></div>
    <ul><li><Check size={16}/> Live one-to-one sessions</li><li><CalendarDays size={16}/> {frequency} lessons per week</li><li><Clock3 size={16}/> {minutes} minutes per session</li><li><Check size={16}/> Suitable teacher matching</li><li><Check size={16}/> Course guidance and practice</li><li><Check size={16}/> Trial inquiry before enrollment</li></ul>
    <Link href={trial} className="ref-goldbtn">Request This Plan →</Link><span className="shot-quote-note">Exact tuition and teacher availability are confirmed individually.</span>
   </div>
   <div className="shot-pricing-aside"><MessageCircle size={19}/><span>Need a different schedule? <a href="https://wa.me/923030535615" target="_blank" rel="noreferrer">Discuss a custom plan on WhatsApp →</a></span></div>
 </div>;
}
