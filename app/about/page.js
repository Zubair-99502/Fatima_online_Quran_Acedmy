import Link from 'next/link';
import SiteLayout from '../../components/SiteLayout';
export const metadata={title:'About Us | Fatima Online Quran Academy'};
const points=[['Personal Quran Guidance','Learn through lessons focused on your current level.'],['One-to-One Lessons','Individual attention during your online classes.'],['Flexible Scheduling','Discuss class times that work for your time zone.'],['Male & Female Teacher Preferences','Tell us your preference before enrollment.'],['Free Trial Inquiry','Find out about a learning plan before making a commitment.']];
export default function About(){return <SiteLayout><main className="ref-site shot-page">
 <section className="shot-about-hero"><div className="container"><div className="shot-breadcrumb">Home &nbsp; / &nbsp; <span>About Us</span></div><h1>About <em>Fatima Online Quran Academy</em></h1><p>Dedicated to accessible Quran learning for students and families everywhere.</p></div></section>
 <section className="shot-about-content ref-pattern"><div className="container shot-about-copy"><h2>Our Mission</h2><p>Fatima Online Quran Academy aims to make Quran learning accessible and welcoming for Muslims around the world. We connect students with online guidance and support at their own level.</p><p>We provide courses in Noorani Qaida, Quran reading, Tajweed, Hifz, Arabic and Islamic Studies. Our team works with families to discuss suitable lessons, scheduling and available teaching support.</p>
 <h2>Why Choose Us</h2><ul>{points.map(([h,p])=><li key={h}><span>✓</span><p><strong>{h}:</strong> {p}</p></li>)}</ul>
 <h2>Contact Us</h2><p><strong>WhatsApp:</strong> <a href="https://wa.me/923030535615" target="_blank" rel="noreferrer">+92 303 0535615</a><br/><strong>Classes:</strong> Online, worldwide</p>
 <div className="shot-about-action"><Link className="ref-goldbtn" href="/free-trial">Start Your Free Trial</Link></div></div></section>
 </main></SiteLayout>}
