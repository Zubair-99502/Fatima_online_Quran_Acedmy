// Single authoritative set of plan choices used by the Pricing Calculator and chatbot.
// The calculator currently provides Custom Quote, NOT a numeric tuition amount.
export const weeklyOptions = Object.freeze([
  {label:'2 days',value:2},{label:'3 days',value:3},{label:'5 days',value:5}
]);
export const durationOptions = Object.freeze([30,60]);
export const minStudents = 1;
export const maxStudents = 6;
export const currencyNames = Object.freeze({
  USD:'United States · USD',GBP:'United Kingdom · GBP',CAD:'Canada · CAD',
  AED:'UAE · AED',AUD:'Australia · AUD',PKR:'Pakistan · PKR',
  EUR:'Europe / Germany · EUR',NGN:'Nigeria · NGN',MYR:'Malaysia · MYR',
  SAR:'Saudi Arabia · SAR',IDR:'Indonesia · IDR',PHP:'Philippines · PHP',INR:'India · INR'
});
export const tuitionPolicy = 'Custom Quote. The academy confirms monthly tuition after selecting days per week, lesson duration, number of students and preferred currency. No fixed numeric tuition has been published in the calculator.';
export function pricingKnowledge(){
  return `Pricing calculator: ${weeklyOptions.map(x=>x.value).join(', ')} days per week; ${durationOptions.join(' or ')} minutes per lesson; ${minStudents} to ${maxStudents} students. Supported quote currencies: ${Object.keys(currencyNames).join(', ')}. ${tuitionPolicy} The website calculator is the source of truth, not a fixed rate card. The academy confirms fees before enrollment. Link: /pricing.`;
}
