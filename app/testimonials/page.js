import Link from 'next/link';
import SiteLayout from '../../components/SiteLayout';
export const metadata={title:'Testimonials | Fatima Online Quran Academy'};
const feedbackTypes=[
 {initial:'P',title:'Parents and Families',summary:'Our goal is to give parents clear communication about lesson plans, teacher matching and the learning process.'},
 {initial:'B',title:'Beginner Learners',summary:'New students can discuss their current level, start with foundational lessons and progress with regular practice.'},
 {initial:'A',title:'Adult Students',summary:'Adult learners can request a class schedule that works with their daily routine and time zone.'},
 {initial:'T',title:'Tajweed Learners',summary:'Teacher-guided practice helps learners work on pronunciation and recitation at a steady pace.'},
 {initial:'H',title:'Hifz Students',summary:'Students interested in memorization can discuss revision needs and a suitable learning plan.'},
 {initial:'F',title:'Families Worldwide',summary:'Online lessons provide an option for learners who cannot easily attend classes in person.'}
];
export default function Testimonials(){return <SiteLayout><main className="ref-site shot-page">
 <section className="shot-testimonial-hero"><div className="container"><div className="shot-breadcrumb">Home &nbsp; / &nbsp; <span>Testimonials</span></div><h1>Student <em>Testimonials</em></h1><p>We look forward to sharing feedback from learners and families of Fatima Online Quran Academy.</p></div></section>
 <section className="shot-review-ground"><div className="container shot-review-grid">{feedbackTypes.map(item=><article className="shot-review-card" key={item.title}><div className="shot-review-symbol">✦ ✦ ✦ ✦ ✦</div><p>{item.summary}</p><div className="shot-review-author"><span>{item.initial}</span><div><strong>{item.title}</strong><small>Our approach to Quran learning</small></div></div></article>)}</div><p className="shot-review-disclaimer">These are service descriptions, not customer testimonials. Verified student reviews will be displayed when permission is obtained.</p></section>
 <section className="shot-review-cta"><div className="container"><h2>Your Story Could <em>Be Next</em></h2><p>Begin Quran lessons with Fatima Online Quran Academy. Ask about a free trial and a suitable learning plan.</p><div className="shot-actions"><Link className="ref-goldbtn" href="/free-trial">Start Free Trial</Link><a href="https://wa.me/923030535615" target="_blank" rel="noreferrer" className="shot-whatsapp">WhatsApp Us</a></div></div></section>
 </main></SiteLayout>}
