import Link from 'next/link';
import SiteLayout from '../../components/SiteLayout';
import PricingBuilder, {PricingCurrencyBadge} from '../../components/PricingBuilder';
import ReferenceFAQ from '../../components/ReferenceFAQ';

export const metadata={
  title:'Pricing | Fatima Online Quran Academy',
  description:'Explore online Quran lesson schedules, session durations and personalized tuition enquiries at Fatima Online Quran Academy.'
};

const features=[
  {icon:'👩‍🏫',title:'Dedicated Teacher',text:'Individual guidance for your Quran learning goals.'},
  {icon:'💻',title:'Live Online Classes',text:'Learn and ask questions during your live sessions.'},
  {icon:'📖',title:'30 or 60 Minute Lessons',text:'Choose the lesson length that suits your needs.'},
  {icon:'🔁',title:'Practice & Revision',text:'Regular opportunities to practice what you learn.'},
  {icon:'📊',title:'Progress Monitoring',text:'Discuss milestones and the next learning steps.'},
  {icon:'🕒',title:'Flexible Timings',text:'Request a schedule that works in your time zone.'},
  {icon:'💬',title:'Enrollment Support',text:'Get help with your course and enrollment questions.'},
  {icon:'🛡️',title:'Clear Fee Details',text:'Confirm your individual quote before enrollment.'},
];
const faq=[
  ['How much do online Quran classes cost?','The academy provides a personalized quote based on your preferred schedule, session length and number of students.'],
  ['How do I choose the right monthly plan?','Use the frequency, duration and student selectors above, then request a quote for your requirements.'],
  ['Are there any registration fees?','Ask the academy to confirm all applicable fees in writing before enrolling.'],
  ['Is the trial lesson free?','You can submit a free-trial inquiry. The academy will confirm the introductory lesson details and availability.'],
  ['Can I change my class schedule?','Please contact the academy to discuss schedule adjustments and available class times.'],
  ['Can my children learn together?','You can request a plan for more than one learner. Group or individual arrangements are confirmed by the academy.'],
  ['Is there a discount for siblings?','Please ask about family or sibling pricing when you request a quotation.'],
  ['Which currencies are supported?','You can choose your preferred quote currency in the navigation bar. Final payment methods and fees must be confirmed with the academy.'],
  ['What lesson durations can I choose?','You can request 30-minute or 60-minute lessons. The teacher and timetable are confirmed before enrollment.'],
  ['Can I choose a male or female teacher?','You can mention your teacher preference in the enrollment inquiry, subject to availability.'],
  ['How will I know my child is progressing?','Ask the academy about lesson feedback, milestones and learning progress updates.'],
  ['What if I am not satisfied with the classes?','Contact the academy to discuss your concerns. Request the written cancellation and refund terms before paying.'],
];
const comparison=[
  ['Shorter, focused class time','Longer guided study time'],
  ['Suited to younger or beginner learners','Suited to learners seeking extended practice'],
  ['Easy to fit around busy daily routines','More time for reading, questions and revision'],
  ['Discuss pace and goals with the teacher','Discuss course depth and goals with the teacher'],
  ['Less screen time per session','More lesson time per session'],
];
const process=[
  ['Choose your schedule','Select class frequency, duration and the number of students.'],
  ['Send your inquiry','Tell the academy about your Quran-learning goals.'],
  ['Confirm your plan','Review teacher availability, timing and the written fee quote.'],
  ['Arrange your first lesson','Discuss an introductory session with the academy.'],
  ['Begin learning','Start your classes once your enrollment is confirmed.'],
];
const strengths=['One-to-one lesson enquiries','Qualified teacher matching','Flexible lesson times','Noorani Qaida','Quran Reading','Tajweed lessons','Hifz & revision','Arabic learning','Islamic Studies'];
const regions=['United States · USD','United Kingdom · GBP','Canada · CAD','United Arab Emirates · AED','Australia · AUD','Pakistan · PKR','Europe · EUR','Nigeria · NGN','Malaysia · MYR','Germany · EUR','Saudi Arabia · SAR','Indonesia · IDR','Philippines · PHP','India · INR'];

export default function Pricing(){
  return <SiteLayout>
    <main className="ref-site shot-page shot-pricing-page" id="pricing-top">
      <section className="shot-pricing-hero pricing-hero" aria-labelledby="pricing-title">
        <div className="container">
          <span className="ref-mini pricing-pill">OUR PRICING</span>
          <h1 id="pricing-title">Affordable &amp; Transparent Pricing <em>For Everyone</em></h1>
          <p>Choose the learning schedule that works for you and your family. Explore the options below and request a personalized monthly fee quote.</p>
          <div className="pricing-hero-bottom"><a href="#monthly-plans" className="pricing-scroll-link">↓ Explore Plans</a><PricingCurrencyBadge/></div>
        </div>
      </section>

      <section id="monthly-plans" className="shot-section ref-pattern pricing-monthly" aria-labelledby="monthly-title">
        <div className="container">
          <div className="shot-section-title"><span className="ref-mini pricing-pill">FLEXIBLE LEARNING</span><h2 id="monthly-title">Monthly Fee <em>Packages</em></h2><p>Personalize your plan by choosing your schedule, class duration and number of students.</p></div>
          <PricingBuilder/>
        </div>
      </section>

      <section className="shot-section pricing-included" aria-labelledby="included-title">
        <div className="container">
          <div className="shot-section-title"><h2 id="included-title">What's Included in <em>Your Monthly Fee?</em></h2></div>
          <div className="shot-included-grid pricing-feature-grid">{features.map(item=><article key={item.title}><span aria-hidden="true">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        </div>
      </section>

      <section className="shot-section ref-pattern pricing-offer-section" aria-label="Trial and plan support">
        <div className="container pricing-offer-stack">
          <article className="pricing-promo pricing-promo-trial"><span aria-hidden="true" className="pricing-promo-icon">🎁</span><h2>Try Before You Commit</h2><strong>Ask About a Free Trial</strong><p>Discuss an introductory Quran lesson and experience the teaching approach before finalizing your monthly plan.</p><Link className="ref-goldbtn" href="/free-trial">Book Free Trial</Link></article>
          <article className="pricing-promo pricing-promo-care"><span aria-hidden="true" className="pricing-promo-icon">❤️</span><h2>Not Satisfied? Let's Review Your Plan</h2><p>Our team can discuss your concerns, available class adjustments and the applicable written cancellation or refund terms.</p><Link className="ref-outline" href="/contact">Contact Our Team →</Link></article>
        </div>
      </section>

      <section className="shot-section pricing-family-section" aria-labelledby="family-title">
        <div className="container"><div className="pricing-family-content"><span className="pricing-family-icon" aria-hidden="true">👨‍👩‍👧‍👦</span><h2 id="family-title">Have multiple students? Ask About<br/><em>Family Discounts</em></h2><p>Let us know how many family members would like to learn, and we'll discuss a suitable plan.</p><Link href="/contact" className="ref-goldbtn">Ask About Family Plans</Link></div></div>
      </section>

      <section className="shot-section ref-pattern pricing-comparison-section" aria-labelledby="duration-title"><div className="container pricing-content-width"><div className="shot-section-title"><h2 id="duration-title">Which Duration Is <em>Right for Me?</em></h2></div><div className="pricing-comparison-table"><div className="pricing-comparison-head"><h3>30 Minutes</h3><h3>60 Minutes</h3></div>{comparison.map(([short,long])=><div className="pricing-comparison-row" key={short}><span>✓ {short}</span><span>✓ {long}</span></div>)}</div><p className="pricing-comparison-note">Class lengths and availability are confirmed with the academy before enrollment.</p></div></section>

      <section className="shot-section pricing-process-section" aria-labelledby="next-title"><div className="container pricing-content-width"><div className="shot-section-title"><h2 id="next-title">What Happens <em>Next?</em></h2></div><ol className="pricing-steps">{process.map(([title,description],i)=><li key={title}><span className="pricing-step-num" aria-hidden="true">{i+1}</span><div><strong>{title}</strong><p>{description}</p></div></li>)}</ol></div></section>

      <div className="pricing-faq-band"><ReferenceFAQ title={<>Pricing <em>FAQs</em></>} subtitle="Answers to commonly asked questions about lessons and tuition." items={faq}/></div>

      <section className="shot-section ref-pattern pricing-trust-section" aria-label="About learning with Fatima Academy"><div className="container pricing-content-width"><div className="shot-section-title"><h2>Why Families Choose <em>Fatima Academy</em></h2></div><div className="shot-check-grid pricing-trust-grid">{strengths.map(item=><span key={item}><b aria-hidden="true">✓</b>{item}</span>)}</div><p className="pricing-trust-footnote">Course choices, teaching arrangements and schedules are discussed with families individually.</p><div className="pricing-worldwide"><h3>Accepted Worldwide</h3><p>Choose your preferred currency for a quotation. The academy will confirm accepted payment methods before enrollment.</p><div className="pricing-regions">{regions.map(region=><span key={region}>{region}</span>)}</div></div></div></section>

      <section className="shot-bottom-band pricing-teacher-cta"><div className="container"><h2>Are you a qualified Quran teacher?</h2><p>Contact Fatima Online Quran Academy about teaching opportunities.</p><Link href="/contact" className="ref-outline">Apply to Teach →</Link></div></section>
      <section className="shot-section pricing-last-cta"><div className="container"><h2>Still have questions?</h2><p>We're here to answer your questions about our online Quran lessons.</p><div className="shot-actions"><a href="https://wa.me/923030535615" className="ref-outline" target="_blank" rel="noopener noreferrer">WhatsApp Us</a><Link className="ref-goldbtn" href="/free-trial">Start Free Trial</Link><Link className="ref-outline" href="/contact">Contact Us</Link></div></div></section>
    </main>
  </SiteLayout>;
}
