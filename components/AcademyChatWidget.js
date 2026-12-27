'use client';

import {useEffect,useRef,useState} from 'react';
import {Bot,Check,ChevronDown,Headphones,MessageCircle,Send,Trash2,X,ArrowUpRight,ShieldCheck,UserRound,LoaderCircle,Mic,MicOff} from 'lucide-react';

const WELCOME={id:'welcome',role:'assistant',text:'Assalamu alaikum! Welcome to Fatima Online Quran Academy. Ask me about courses, class timings, trial lessons or fees.',createdAt:null};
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
  // The existing widget owns the same message list in both voice and text modes.
  const [voiceState,setVoiceState]=useState('off');
  const voiceRef=useRef(null);
  const voiceStartingRef=useRef(false);
  const voiceTimerRef=useRef(null);
  const voiceTranscriptIdsRef=useRef(new Set());
  const transcriptQueueRef=useRef(Promise.resolve());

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
  // A closed chat, lead form, or removed component must release the microphone.
  useEffect(()=>{if(!open||showLead)stopVoice();},[open,showLead]);
  useEffect(()=>()=>stopVoice(),[]);

  function stopVoice(){
    clearTimeout(voiceTimerRef.current);
    voiceTimerRef.current=null;
    voiceStartingRef.current=false;
    const session=voiceRef.current;
    voiceRef.current=null;
    try{session?.channel?.close();}catch(_){}
    try{session?.pc?.close();}catch(_){}
    try{session?.stream?.getTracks().forEach(track=>track.stop());}catch(_){}
    try{if(session?.audio){session.audio.pause();session.audio.srcObject=null;}}catch(_){}
    setVoiceState('off');
  }

  function addVoiceTranscript(role,text,itemId){
    const clean=typeof text==='string'?text.trim().slice(0,900):'';
    if(!clean)return;
    const id=`voice-${role}-${itemId||Date.now()}`;
    if(voiceTranscriptIdsRef.current.has(id))return;
    voiceTranscriptIdsRef.current.add(id);
    setMessages(old=>[...old,{id,role,text:clean,createdAt:new Date().toISOString()}]);
    // Same MongoDB chat collection, same visitor cookie. On failure, retain on-screen
    // transcript and explicitly warn that refresh may not preserve it.
    transcriptQueueRef.current=transcriptQueueRef.current.catch(()=>{}).then(async()=>{
      const response=await fetch('/api/chat/voice/transcript',{
        method:'POST',credentials:'same-origin',cache:'no-store',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({role,text:clean})
      });
      if(!response.ok)throw new Error('Voice transcript not saved');
    }).catch(()=>setWarning('Voice transcript is visible here but could not be saved.'));
  }

  function handleVoiceEvent(raw){
    let event;
    try{event=JSON.parse(raw);}catch{return;}
    if(event.type==='error'){
      setError(event.error?.message||'Voice service encountered an error.');
      return;
    }
    if(event.type==='conversation.item.input_audio_transcription.completed'){
      addVoiceTranscript('user',event.transcript,event.item_id);
    }
    if(event.type==='response.output_audio_transcript.done'){
      addVoiceTranscript('assistant',event.transcript,`${event.item_id||event.response_id}-${event.content_index??0}`);
    }
  }

  async function startVoice(){
    if(voiceStartingRef.current||voiceRef.current||!loaded||sending||showLead)return;
    voiceStartingRef.current=true;
    setVoiceState('connecting');setError('');
    let stream,pc,audio,channel;
    try{
      if(!navigator.mediaDevices?.getUserMedia||typeof RTCPeerConnection==='undefined')
        throw new Error('Voice requires a supported browser with microphone access over HTTPS or localhost.');
      stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
      if(!voiceStartingRef.current){stream.getTracks().forEach(t=>t.stop());return;}
      pc=new RTCPeerConnection();
      audio=document.createElement('audio');audio.autoplay=true;audio.playsInline=true;
      pc.ontrack=e=>{audio.srcObject=e.streams[0];audio.play().catch(()=>setError('Audio playback was blocked. Check browser sound permissions.'));};
      stream.getTracks().forEach(track=>pc.addTrack(track,stream));
      channel=pc.createDataChannel('oai-events');
      channel.onmessage=e=>handleVoiceEvent(e.data);
      channel.onopen=()=>{if(voiceRef.current?.pc===pc)setVoiceState('active');};
      channel.onclose=()=>{if(voiceRef.current?.pc===pc)stopVoice();};
      pc.onconnectionstatechange=()=>{if(['failed','disconnected','closed'].includes(pc.connectionState)&&voiceRef.current?.pc===pc)stopVoice();};
      voiceRef.current={stream,pc,audio,channel};
      const offer=await pc.createOffer();
      await pc.setLocalDescription(offer);
      const reply=await fetch('/api/chat/voice',{
        method:'POST',credentials:'same-origin',cache:'no-store',
        headers:{'Content-Type':'application/sdp'},body:offer.sdp
      });
      if(!reply.ok){
        const body=await reply.json().catch(()=>({}));
        throw new Error(body.error||'Unable to start voice conversation.');
      }
      const sdp=await reply.text();
      if(voiceRef.current?.pc!==pc)return;
      await pc.setRemoteDescription({type:'answer',sdp});
      // Client-side safeguard against accidentally leaving a long, billable session open.
      voiceTimerRef.current=setTimeout(()=>{setWarning('Voice session ended after 3 minutes. Tap the mic to start another.');stopVoice();},180000);
    }catch(err){
      if(voiceStartingRef.current)setError(err?.message||'Microphone could not start.');
      if(voiceRef.current?.pc===pc)stopVoice();
      else {try{stream?.getTracks().forEach(t=>t.stop());pc?.close();}catch(_){}}
    }finally{voiceStartingRef.current=false;}
  }

  function toggleVoice(){if(voiceState!=='off'||voiceRef.current||voiceStartingRef.current)stopVoice();else startVoice();}


  async function sendMessage(text){
    if(voiceRef.current)stopVoice();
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
    stopVoice();setClearing(true);setError('');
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
          <div className="academy-chat-bubble"><span dir="auto">{m.text}</span>{m.createdAt&&<time>{new Date(m.createdAt).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</time>}</div>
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
        {voiceState!=='off'&&<div className="academy-chat-voice-indicator" role="status">{voiceState==='active'?'Listening • Speak English, Urdu or Arabic':'Connecting microphone…'} <span>Tap mic to stop</span></div>}
        <label className="academy-chat-input-wrap"><span className="sr-only">Type your message</span><input ref={inputRef} autoComplete="off" aria-label="Type a chat message" maxLength={900} placeholder="Type your message here..." value={draft} onChange={e=>setDraft(e.target.value)} disabled={!loaded||sending}/><button type="button" className={`academy-chat-mic ${voiceState!=='off'?'academy-chat-mic--active':''}`} onClick={toggleVoice} disabled={!loaded||sending} aria-label={voiceState==='off'?'Start voice chat':'Stop voice chat'} title={voiceState==='off'?'Speak in English, Urdu or Arabic':'Stop voice chat'}>{voiceState==='connecting'?<LoaderCircle size={18} className="academy-chat-spin"/>:voiceState==='active'?<MicOff size={18}/>:<Mic size={18}/>}</button><button type="submit" disabled={!draft.trim()||!loaded||sending} aria-label="Send message"><Send size={20}/></button></label>
      </form>}
      {error&&<div className="academy-chat-error" role="alert">{error}</div>}
      <div className="academy-chat-footnote"><ShieldCheck size={12}/><span>{storageAvailable?'Chats can be saved up to 180 days. Do not share sensitive data.':'Chat not saved. Please use WhatsApp for inquiries.'}</span><a href={WA} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={12}/></a></div>
    </section>}
    <button type="button" className="academy-chat-launcher" aria-expanded={open} aria-label={open?'Close academy chat':'Open academy chat'} onClick={()=>setOpen(p=>!p)}>
      {open?<X size={24}/>:<><span className="academy-chat-launcher-icon"><MessageCircle size={22}/><i/></span><span>Chat with us</span></>}
    </button>
  </div>;
}
