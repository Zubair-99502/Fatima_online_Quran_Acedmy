import { createHmac, createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import ChatRateLimit from '../models/ChatRateLimit';

const NAME = 'fatima_chat_session';
const MAX_AGE = 180 * 24 * 60 * 60;

function secret() {
  const s = process.env.CHAT_SESSION_SECRET || process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error('CHAT_SESSION_SECRET or AUTH_SECRET (32+ characters) is required for chatbot sessions.');
  return s;
}
const mac = id => createHmac('sha256', secret()).update(id).digest('hex');
const hash = id => createHash('sha256').update('fatima-chat:' + id).digest('hex');

export function getVisitor(request) {
  const cookie = request.cookies.get(NAME)?.value || '';
  const [id,tag] = cookie.split('.');
  if (id && /^[a-f0-9]{48}$/.test(id) && /^[a-f0-9]{64}$/.test(tag || '')) {
    const expected = Buffer.from(mac(id), 'hex');
    if (timingSafeEqual(expected, Buffer.from(tag,'hex'))) {
      return { token: cookie, sessionHash: hash(id), isNew: false };
    }
  }
  const newId = randomBytes(24).toString('hex');
  return { token: `${newId}.${mac(newId)}`, sessionHash: hash(newId), isNew: true };
}
export function setVisitorCookie(response, visitor) {
  response.cookies.set(NAME, visitor.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax', path:'/', maxAge: MAX_AGE
  });
  return response;
}
export function clearVisitorCookie(response) {
  response.cookies.set(NAME, '', { httpOnly: true, secure:process.env.NODE_ENV==='production', sameSite:'lax',path:'/',maxAge:0 });
  return response;
}
export function chatExpiry() { return new Date(Date.now() + MAX_AGE*1000); }

export function validSameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const currentHost = new URL(request.url).host;
    const forwardHost = request.headers.get('x-forwarded-host')?.split(',')[0].trim();
    return originHost === currentHost || Boolean(forwardHost && originHost===forwardHost);
  } catch { return false; }
}

export async function checkChatRate(request, sessionHash, {sessionLimit=12, ipLimit=32}={}) {
  const rawIp = (request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim().slice(0,80);
  const ipHash = createHmac('sha256',secret()).update(rawIp).digest('hex');
  const windowId = Math.floor(Date.now()/60000);
  const expiresAt = new Date((windowId+3)*60000);
  for (const [part,limit] of [[`s:${sessionHash}`,sessionLimit],[`i:${ipHash}`,ipLimit]]) {
    const record=await ChatRateLimit.findOneAndUpdate(
      {key:`${part}:${windowId}`},
      {$inc:{count:1},$setOnInsert:{expiresAt}},
      {upsert:true,new:true,setDefaultsOnInsert:true}
    );
    if (record.count > limit) return false;
  }
  return true;
}

export function safeText(raw,max=900) {
  return typeof raw==='string' ? raw.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max) : '';
}
