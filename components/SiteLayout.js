import AcademyChatWidget from './AcademyChatWidget';
import Header from './Header';
import Footer from './Footer';
import FloatingWhatsApp from './FloatingWhatsApp';
import ScrollAnimations from './ScrollAnimations';
import BackToTop from './BackToTop';

export default function SiteLayout({children}) {
  return <>
    <Header/>
    <ScrollAnimations/>
    {children}
    <Footer/>
    <FloatingWhatsApp/>
    <BackToTop/>
    <AcademyChatWidget/>
  </>;
}
