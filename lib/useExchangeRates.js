'use client';
import {useEffect,useState} from 'react';
const CACHE_KEY='fatima-exchange-rates-v1';
const MAX_AGE_MS=12*60*60*1000;

export function usePreferredCurrency(){
  const [currency,setCurrency]=useState('USD');
  useEffect(()=>{
    function sync(e){
      if(e?.detail && typeof e.detail==='string'){setCurrency(e.detail);return;}
      try {setCurrency(window.localStorage.getItem('fatima-currency')||'USD');}catch(_){}
    }
    sync();window.addEventListener('fatima:currency-change',sync);
    return ()=>window.removeEventListener('fatima:currency-change',sync);
  },[]);
  return currency;
}
export function useExchangeRates(){
  const [data,setData]=useState(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState('');
  useEffect(()=>{
    let alive=true;
    let cached=null;
    try {const raw=window.sessionStorage.getItem(CACHE_KEY);if(raw)cached=JSON.parse(raw);}catch(_){}
    if(cached && Date.now()-cached.savedAt<MAX_AGE_MS && cached.rates){
      setData(cached);setLoading(false);return;
    }
    fetch('/api/currency/rates',{cache:'no-store'})
      .then(async r=>{if(!r.ok)throw new Error('Rates unavailable');return r.json();})
      .then(value=>{
        if(!alive)return;
        const payload={...value,savedAt:Date.now()};setData(payload);setLoading(false);
        try{window.sessionStorage.setItem(CACHE_KEY,JSON.stringify(payload));}catch(_){}
      }).catch(()=>{if(alive){setData(null);setLoading(false);setError('Latest exchange rates unavailable');}});
    return ()=>{alive=false;};
  },[]);
  return {data,loading,error};
}
export function convertMoney(value, from, to, data){
  const rates=data?.rates;
  const baseRate= rates?.[String(from).toUpperCase()];
  const toRate= rates?.[String(to).toUpperCase()];
  if(!Number.isFinite(value)||!Number.isFinite(baseRate)||!Number.isFinite(toRate)||baseRate<=0)return null;
  return value*toRate/baseRate;
}
export function displayMoney(value,currency){
  try {return new Intl.NumberFormat('en-US',{style:'currency',currency,maximumFractionDigits:currency==='IDR'||currency==='PKR'||currency==='NGN'?0:2}).format(value)}
  catch(_){return `${Number(value).toFixed(2)} ${currency}`;}
}
