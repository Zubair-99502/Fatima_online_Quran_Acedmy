import {NextResponse} from 'next/server';

// Free daily market reference rates, never used to set actual tuition or Stripe checkout amounts.
// Primary + independent mirror are supported by the exchange-api publisher.
const SOURCES = [
  'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json',
  'https://latest.currency-api.pages.dev/v1/currencies/usd.min.json',
];
const REQUIRED = ['usd','gbp','cad','aed','aud','pkr','eur','ngn','myr','sar','idr','php','inr'];

export async function GET(){
  for (const source of SOURCES){
    try {
      const response = await fetch(source, {next:{revalidate:43200},signal:AbortSignal.timeout(5500)});
      if (!response.ok) continue;
      const data = await response.json();
      if (!data || typeof data.date !== 'string' || !data.usd ||
          REQUIRED.some(code => !Number.isFinite(data.usd[code]) || data.usd[code] <= 0)) continue;
      const rates = Object.fromEntries(REQUIRED.map(code => [code.toUpperCase(),data.usd[code]]));
      return NextResponse.json({base:'USD',date:data.date,rates,source:'exchange-api'},
        {headers:{'Cache-Control':'public, max-age=3600, s-maxage=43200'}});
    } catch (_) { /* try mirror */ }
  }
  return NextResponse.json({error:'Exchange rates are temporarily unavailable.'},
    {status:503,headers:{'Cache-Control':'no-store'}});
}
