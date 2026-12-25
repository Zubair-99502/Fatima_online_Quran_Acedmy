'use client';
import {useEffect,useState} from 'react';
import {ChevronUp} from 'lucide-react';

export default function BackToTop(){
  const [visible,setVisible]=useState(false);
  useEffect(()=>{
    const update=()=>setVisible(window.scrollY>340);
    update();
    window.addEventListener('scroll',update,{passive:true});
    return ()=>window.removeEventListener('scroll',update);
  },[]);
  if(!visible)return null;
  function scrollUp(){
    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'});
  }
  return <button type="button" className="fatima-back-to-top" aria-label="Back to top"
    title="Back to top" onClick={scrollUp}><ChevronUp size={20} strokeWidth={1.8}/></button>;
}
