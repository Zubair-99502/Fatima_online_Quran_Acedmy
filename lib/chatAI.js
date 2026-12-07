import { verifiedReply, unknownReply, usesRomanUrdu, chatInstructions } from './chatKnowledge';

// Redact likely contact details before sending to an external provider.
function scrub(value) {
  return value.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'[email removed]')
    .replace(/(?:\+?\d[\s().-]?){8,15}\d/g,'[phone removed]')
    .slice(0,900);
}

export async function getChatReply(question, history=[]) {
  const verified=verifiedReply(question);
  // Give all known FAQs instant, deterministic answers. This avoids needless API latency and cost.
  // Unknown questions can still use the AI adapter, restricted to verified academy facts.
  if (verified) return {...verified,mode:'verified'};
  if (!process.env.OPENAI_API_KEY) {
    return { ...(verified || {answer:unknownReply(usesRomanUrdu(question)),needsLead:true}), mode:'verified' };
  }
  const transcript=history.slice(-10).filter(m=>['user','assistant'].includes(m.role)).map(m=>({role:m.role,content:scrub(m.text)}));
  transcript.push({role:'user',content:scrub(question)});
  try {
    const response=await fetch('https://api.openai.com/v1/responses',{
      method:'POST',
      headers:{'Authorization':`Bearer ${process.env.OPENAI_API_KEY}`,'Content-Type':'application/json'},
      body:JSON.stringify({
        model:process.env.OPENAI_MODEL || 'gpt-4.1-mini',
        instructions:chatInstructions(),
        input:transcript,
        store:false,
        max_output_tokens:250,
        text:{format:{type:'json_schema',name:'academy_response',strict:true,schema:{type:'object',additionalProperties:false,properties:{answer:{type:'string'},needsLead:{type:'boolean'}},required:['answer','needsLead']}}}
      }),
      signal:AbortSignal.timeout(11000),
      cache:'no-store'
    });
    if (!response.ok) throw new Error(`AI API returned ${response.status}`);
    const payload=await response.json();
    const output=payload.output_text || payload.output?.flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('');
    const parsed=JSON.parse(output || '{}');
    if (typeof parsed.answer!=='string' || !parsed.answer.trim() || typeof parsed.needsLead!=='boolean') throw new Error('Invalid AI response');
    const answer=parsed.answer.trim().slice(0,1300);
    // An extra guard against unsupported numeric fees / promises in model output.
    if (/[$€£]\s*\d|\b(?:PKR|USD|GBP|AED|EUR|CAD|SAR|AUD)\s*\d|\b\d+\s*(?:rupees?|dollars?|pounds?|free sessions?|trial sessions?)\b|\b(?:guaranteed refunds?|fully accredited)\b/i.test(answer)) {
      return {answer:unknownReply(usesRomanUrdu(question)),needsLead:true,mode:'verified'};
    }
    return {answer,needsLead:parsed.needsLead,mode:'ai'};
  } catch (error) {
    console.warn('Chat AI unavailable; verified response fallback:',error.message);
    return { ...(verified || {answer:unknownReply(usesRomanUrdu(question)),needsLead:true}), mode:'verified' };
  }
}
