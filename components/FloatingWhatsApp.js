const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP || '923030535615';
const PREFILLED_MESSAGE = 'Assalamualaikum, I would like to know more about Fatima Online Quran Academy classes.';

/** Brand-style WhatsApp glyph rather than a generic chat-bubble icon. */
function WhatsAppMark() {
  return <svg className="fatima-whatsapp-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.966-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.058-.173-.297-.018-.458.13-.606.133-.132.297-.347.446-.52.149-.174.198-.298.297-.496.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.371-.273.297-1.04 1.015-1.04 2.478s1.065 2.874 1.213 3.072c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 7.403h-.004a9.65 9.65 0 0 1-4.918-1.347l-.353-.21-3.657.96.976-3.564-.23-.365A9.64 9.64 0 0 1 2.386 12.1c.002-5.33 4.339-9.667 9.674-9.667a9.618 9.618 0 0 1 6.843 2.835 9.615 9.615 0 0 1 2.83 6.85c-.002 5.33-4.34 9.667-9.682 9.667zm8.23-18.023A11.73 11.73 0 0 0 12.05.35C5.518.35.2 5.667.197 12.2a11.8 11.8 0 0 0 1.58 5.91L.1 24.25l6.28-1.647a11.82 11.82 0 0 0 5.664 1.444h.005c6.532 0 11.85-5.317 11.853-11.85a11.77 11.77 0 0 0-3.62-8.435z"/>
  </svg>;
}

export default function FloatingWhatsApp(){
  const url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PREFILLED_MESSAGE)}`;
  return <a className="floating-whatsapp fatima-wa-circle" href={url}
    target="_blank" rel="noopener noreferrer"
    aria-label="Chat with Fatima Online Quran Academy on WhatsApp"
    title="Chat with us on WhatsApp">
    <WhatsAppMark />
  </a>;
}
