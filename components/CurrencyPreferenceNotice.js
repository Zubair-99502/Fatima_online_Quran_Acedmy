'use client';
import {useEffect, useState} from 'react';
const currencies = {USD:'US Dollars',GBP:'British Pounds',CAD:'Canadian Dollars',AED:'UAE Dirhams',AUD:'Australian Dollars',PKR:'Pakistani Rupees',EUR:'Euros',NGN:'Nigerian Naira',MYR:'Malaysian Ringgit',SAR:'Saudi Riyals',IDR:'Indonesian Rupiah',PHP:'Philippine Peso',INR:'Indian Rupees'};
export default function CurrencyPreferenceNotice() {
 const [value,setValue]=useState('USD');
 useEffect(()=>{
  try{const saved=window.localStorage.getItem('fatima-currency'); if(currencies[saved])setValue(saved)}catch(_){}
  function onChange(event){if(currencies[event.detail])setValue(event.detail)}
  window.addEventListener('fatima:currency-change',onChange);
  return ()=>window.removeEventListener('fatima:currency-change',onChange);
 },[]);
 return <p className="ref-fee-currency" role="status">Your selected quote currency: <strong>{value}</strong> ({currencies[value]}). Class fees are confirmed individually by the academy; live reference exchange rates are shown separately when available.</p>;
}
