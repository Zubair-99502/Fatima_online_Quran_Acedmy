'use client';
import {useExchangeRates,usePreferredCurrency,displayMoney} from '../lib/useExchangeRates';
export default function CurrencyRateInfo(){
 const currency=usePreferredCurrency();
 const {data,loading,error}=useExchangeRates();
 const rate=data?.rates?.[currency];
 return <p className="fatima-rate-info" role="status">
   {loading ? 'Checking the latest indicative exchange rates…' :
    error ? 'Live exchange rates are unavailable. Request your personalized fee quote.' :
    Number.isFinite(rate) ? <>Reference exchange rate ({data.date}): 1 USD ≈ {displayMoney(rate,currency)}. <span>Currency conversion is indicative only; academy tuition remains a personalized quote.</span></> :
    'This currency is available for a personalized quote.'}
 </p>;
}
