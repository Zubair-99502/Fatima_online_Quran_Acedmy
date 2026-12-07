'use client';

import {useEffect,useRef,useState} from 'react';
import {Bot,Check,ChevronDown,Headphones,MessageCircle,Send,Trash2,X,ArrowUpRight,ShieldCheck,UserRound,LoaderCircle} from 'lucide-react';

const WELCOME={id:'welcome',role:'assistant',text:'Assalamu alaikum! Welcome to Fatima Online Quran Academy. Ask me about courses, class timings, trial lessons or fees. Roman Urdu bhi chalegi!',createdAt:null};
const SUGGESTIONS=['Courses','Class timings','Free trial','Fees'];
const WA='https://wa.me/923030535615?text='+encodeURIComponent('Assalamualaikum, I would like to ask about Fatima Online Quran Academy classes.');
const requestJSON=async(url,options)=>{
  const response=await fetch(url,{credentials:'same-origin',cache:'no-store',...options});
  const data=await response.json().catch(()=>({}));
  if(!response.ok) throw new Error(data.error||'Connection failed. Please retry.');
  return data;
};

export default function AcademyChatWidget(){
  const [open,setOpen]=useState(false);
  const [loaded,setLoaded]=useState(false);
  const [messages,setMessages]=useState([WELCOME]);
  const [draft,setDraft]=useState('');
  const [sending,setSending]=useState(false);
  const [error,setError]=useState('');
  const [storageAvailable,setStorageAvailable]=useState(true);
  const [warning,setWarning]=useState('');
  const [needsLead,setNeedsLead]=useState(false);
  const [showLead,setShowLead]=useState(false);
  const [leadSaved,setLeadSaved]=useState(false);
  const [leadSending,setLeadSending]=useState(false);
  const [name,setName]=useState('');
  const [whatsapp,setWhatsapp]=useState('');
  const [details,setDetails]=useState('');
  const [consent,setConsent]=useState(false);
  const [clearing,setClearing]=useState(false);
  const scrollRef=useRef(null);
  const inputRef=useRef(null);

  useEffect(()=>{
    if(!open||loaded)return;
    let active=true;
    requestJSON('/api/chat').then(data=>{
      if(!active)return;
      setMessages(old=>data.persisted===false ? old : [WELCOME,...(data.messages||[])]);
      setLeadSaved(Boolean(data.leadSaved));
      setStorageAvailable(data.persisted!==false);
      setWarning(data.warning||'');
      setLoaded(true);
    }).catch(e=>{if(active){setStorageAvailable(false);setWarning('Chat history is unavailable. You can still try a basic question or use WhatsApp.');setLoaded(true);}});
    return ()=>{active=false;};
  },[open,loaded]);
  useEffect(()=>{if(open)scrollRef.current?.scrollTo({top:scrollRef.current.scrollHeight,behavior:'smooth'});},[messages,open,showLead,sending]);
  useEffect(()=>{if(open && !showLead)inputRef.current?.focus();},[open,showLead]);

  async function sendMessage(text){
    const content=(text||draft).trim();
    if(!content||!loaded||sending||showLead||content.length>900)return;
    const temp={id:`pending-${Date.now()}`,role:'user',text:content,createdAt:new Date().toISOString()};
    setMessages(old=>[...old,temp]);setDraft('');setError('');setSending(true);
    try {
      const result=await requestJSON('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:content})});
      setMessages(old=>[...old,result.message]);
      setNeedsLead(Boolean(result.needsLead));
      setStorageAvailable(result.persisted!==false);
      setWarning(result.warning||'');
      if(result.needsLead&&!details) setDetails(content);
    }catch(e){setMessages(old=>old.filter(m=>m.id!==temp.id));setDraft(content);setError(e.message);}
    finally{setSending(false);}
  }
  async function submitLead(e){
    e.preventDefault();setError('');setLeadSending(true);
    try{
      await requestJSON('/api/chat/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,whatsapp,details,consent})});
      setLeadSaved(true);setNeedsLead(false);setShowLead(false);
      setMessages(old=>[...old,{id:'saved-'+Date.now(),role:'system',text:'Thank you! Your inquiry has been saved for the academy team. They can contact you on WhatsApp.',createdAt:new Date().toISOString()}]);
    }catch(e){setError(e.message);}
    finally{setLeadSending(false);}
  }
  async function clearChat(){
    if(clearing||sending||leadSending)return;
    setClearing(true);setError('');
    try{
      if(storageAvailable) await requestJSON('/api/chat',{method:'DELETE'});
      setMessages([WELCOME]);setLeadSaved(false);setNeedsLead(false);setShowLead(false);setDraft('');setDetails('');setName('');setWhatsapp('');setConsent(false);
      if(storageAvailable){setLoaded(false);setWarning('');}
    }catch(e){setError(e.message);}
    finally{setClearing(false);}
  }
  return <div className={`academy-chat ${open?'academy-chat--open':''}`}>
    {open&&<section className="academy-chat-window" role="dialog" aria-label="Fatima Academy live chat">
      <div className="academy-chat-top">
        <span className="academy-chat-bot-mark" aria-hidden="true"><Bot size={25}/></span>
        <div className="academy-chat-heading"><strong>Fatima Academy</strong><small><i/> {storageAvailable?'Academy Chat Assistant':'Basic answers available'}</small></div>
        <button type="button" className="academy-chat-ghost" onClick={clearChat} disabled={clearing} title={storageAvailable?'Clear my saved chat history':'Clear messages shown on this device'} aria-label="Clear chat messages"><Trash2 size={17}/></button>
        <button type="button" className="academy-chat-ghost" onClick={()=>setOpen(false)} aria-label="Minimize chat"><ChevronDown size={21}/></button>
      </div>
      <div className="academy-chat-conversation" ref={scrollRef} aria-live="polite" aria-relevant="additions text">
        <p className="academy-chat-day">Fatima Online Quran Academy · Support</p>
        {warning&&<div className="academy-chat-notice" role="status"><span>{warning}</span><button type="button" onClick={()=>{setLoaded(false);setWarning('');}} title="Retry connection">Retry</button></div>}
        {messages.map(m=><div key={m.id} className={`academy-chat-msg academy-chat-msg--${m.role}`}>
          {m.role==='assistant'&&<span className="academy-chat-avatar" aria-hidden="true"><Bot size={17}/></span>}
          <div className="academy-chat-bubble"><span>{m.text}</span>{m.createdAt&&<time>{new Date(m.createdAt).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</time>}</div>
          {m.role==='user'&&<span className="academy-chat-user" aria-hidden="true"><UserRound size={15}/></span>}
        </div>)}
        {sending&&<div className="academy-chat-msg academy-chat-msg--assistant"><span className="academy-chat-avatar"><Bot size={17}/></span><div className="academy-chat-bubble academy-chat-typing" aria-label="Replying"><span/><span/><span/></div></div>}
      </div>
      {!showLead&&<div className="academy-chat-bottom">
        {!leadSaved&&needsLead&&storageAvailable&&<button type="button" className="academy-chat-lead-cta" onClick={()=>setShowLead(true)}><Headphones size={15}/> Send inquiry to academy <ArrowUpRight size={14}/></button>}
        {!storageAvailable&&needsLead&&<a className="academy-chat-fallback-cta" href={WA} target="_blank" rel="noopener noreferrer">Contact academy on WhatsApp <ArrowUpRight size={13}/></a>}
        <div className="academy-chat-quick" aria-label="Quick questions">{SUGGESTIONS.map(s=><button type="button" key={s} disabled={!loaded||sending} onClick={()=>sendMessage(s)}>{s}</button>)}</div>
      </div>}
      {showLead&&!leadSaved?<form className="academy-chat-lead-form" onSubmit={submitLead}>
        <div className="academy-chat-lead-heading"><b>Send inquiry to our team</b><button type="button" aria-label="Back to chat" onClick={()=>setShowLead(false)}><X size={16}/></button></div>
        <label>Name<input value={name} onChange={e=>setName(e.target.value)} maxLength={100} required minLength={2} placeholder="Your name"/></label>
        <label>WhatsApp number<input type="tel" value={whatsapp} onChange={e=>setWhatsapp(e.target.value)} maxLength={35} required placeholder="+92 3XX XXXXXXX"/></label>
        <label>Inquiry details<textarea value={details} onChange={e=>setDetails(e.target.value)} maxLength={1200} minLength={8} required rows={2} placeholder="Course, timings, questions…"/></label>
        <label className="academy-chat-check"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} required/> I agree to share these details with the academy for a reply.</label>
        <button className="academy-chat-submit" type="submit" disabled={leadSending}>{leadSending?<><LoaderCircle size={16} className="academy-chat-spin"/> Saving...</>:<><Send size={16}/> Submit inquiry</>}</button>
      </form>:<form className="academy-chat-compose" onSubmit={e=>{e.preventDefault();sendMessage(draft);}}>
        <label className="academy-chat-input-wrap"><span className="sr-only">Type your message</span><input ref={inputRef} autoComplete="off" aria-label="Type a chat message" maxLength={900} placeholder="Type your message here..." value={draft} onChange={e=>setDraft(e.target.value)} disabled={!loaded||sending}/><button type="submit" disabled={!draft.trim()||!loaded||sending} aria-label="Send message"><Send size={20}/></button></label>
      </form>}
      {error&&<div className="academy-chat-error" role="alert">{error}</div>}
      <div className="academy-chat-footnote"><ShieldCheck size={12}/><span>{storageAvailable?'Chats can be saved up to 180 days. Do not share sensitive data.':'Chat not saved. Please use WhatsApp for inquiries.'}</span><a href={WA} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={12}/></a></div>
    </section>}
    <button type="button" className="academy-chat-launcher" aria-expanded={open} aria-label={open?'Close academy chat':'Open academy chat'} onClick={()=>setOpen(p=>!p)}>
      {open?<X size={24}/>:<><span className="academy-chat-launcher-icon"><MessageCircle size={22}/><i/></span><span>Chat with us</span></>}
    </button>
  </div>;
}
