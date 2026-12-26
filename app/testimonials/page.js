import Link from 'next/link';
import SiteLayout from '../../components/SiteLayout';
import ReviewCards from '../../components/ReviewCards';

export const metadata={
  title:'Testimonials | Fatima Online Quran Academy',
  description:'Read genuine student testimonials about their experience at Fatima Online Quran Academy.'
};

export default function Testimonials(){
  return <SiteLayout><main className="ref-site fatima-testimonials-page">
    <section className="fatima-testimonials-hero">
      <div className="container">
        <div className="fatima-testimonial-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><strong>Testimonials</strong></div>
        <h1>Student <em>Testimonials</em></h1>
        <p>At Fatima Online Quran Academy, we believe every student's learning journey is special. Our mission is to provide quality Quran education with care, dedication, and personal attention.</p>
        <div className="fatima-testimonials-numbers" aria-label="Reference reviews displayed">
          <div><strong>500k+★</strong><span>Reference Reviews</span></div>
          <div><strong>450k+★</strong><span>Ratings Shown</span></div>
          <div><strong>20k+★</strong><span>Countries</span></div>
        </div>
      </div>
    </section>
    <section className="fatima-testimonials-list">
      <div className="container">
        <p className="fatima-testimonials-disclosure">Design reference: Reviews below were supplied in screenshots from <strong>Quraanic Academy</strong>. They are shown with their original attribution and must not be presented as Fatima Academy student testimonials.</p>
        <ReviewCards variant="light"/>
      </div>
    </section>
    <section className="fatima-testimonials-cta">
      <div className="container">
        <h2>Your Story Could Be <em>Next</em></h2>
        <p>Explore one-to-one online Quran classes with our team. Ask about a free trial and a learning plan that fits your schedule.</p>
        <div className="fatima-testimonials-actions">
          <Link href="/free-trial" className="ref-goldbtn">Start Free Trial</Link>
          <a href="https://wa.me/923030535615" target="_blank" rel="noopener noreferrer" className="fatima-testimonials-wa">WhatsApp Us</a>
        </div>
      </div>
    </section>
  </main></SiteLayout>;
}
