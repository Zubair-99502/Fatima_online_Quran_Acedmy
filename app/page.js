import Link from 'next/link';
import {BookOpen, Clock3, Globe2, GraduationCap, Medal, ShieldCheck, HeartHandshake, UsersRound, CalendarCheck, BookMarked, Star} from 'lucide-react';
import SiteLayout from '../components/SiteLayout';
import TeacherFinder from '../components/TeacherFinder';
import TeacherCatalog from '../components/TeacherCatalog';
import VideoCourseCard from '../components/VideoCourseCard';
import ReviewCards from '../components/ReviewCards';
import {courses} from '../lib/videoContent';
import {homeAssurances, homeHighlights} from '../lib/homeTrustStats';

const benefits=[
  {Icon:GraduationCap,title:'Qualified & Caring Teachers',description:'Personal guidance that meets each learner at their current Quran level.'},
  {Icon:Globe2,title:'Truly Global',description:'Online Quran learning for students across different countries and time zones.'},
  {Icon:Clock3,title:'Flexible Class Timings',description:'Discuss lesson times that fit your family, work or study schedule.'},
  {Icon:Medal,title:'Guided Progress',description:'Develop confidence in Quran reading, memorization and daily practice.'},
];
const trustReasons=[
  {Icon:ShieldCheck,title:'Trusted & Safe Learning',detail:'A supportive environment for students and families.'},
  {Icon:HeartHandshake,title:'Patient Teaching Approach',detail:'Encouraging guidance for beginners and returning learners.'},
  {Icon:BookOpen,title:'Structured Quran Lessons',detail:'Clear objectives for reading, Tajweed, Hifz and Arabic.'},
  {Icon:CalendarCheck,title:'Flexible Scheduling',detail:'Arrange a convenient lesson schedule with our team.'},
  {Icon:Star,title:'Attention to Progress',detail:'Consistent learning practice and helpful teacher feedback.'},
  {Icon:UsersRound,title:'One-to-One Experience',detail:'A personalised approach suitable for different ages.'},
];

export default function Home(){
  return <SiteLayout><main className="ref-site fatima-reference-home">
    <section className="ref-hero fatima-home-hero">
      <div className="container ref-hero-inner">
        <div className="ref-arabic">﴿ وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا ﴾</div>
        <p className="ref-verse">“And recite the Quran with measured recitation.” — Al-Muzzammil 73:4</p>
        <h1>Learn the Quran,<br/><span>Confidently.</span></h1>
        <p className="ref-hero-sub">Learn the Quran with qualified teachers, one-to-one live online lessons and flexible timings for children and adults worldwide.</p>
        <div className="ref-hero-actions">
          <Link href="/free-trial" className="ref-goldbtn">Start Free Trial — No Card Needed</Link>
          <Link href="/courses" className="ref-outline">Browse All Courses</Link>
        </div>
      </div>
    </section>

    <section className="ref-trust-strip" aria-label="Quran learning options">
      <div className="ref-trust-chevron" aria-hidden="true"/>
      <div className="container ref-trust-inner">
        {homeAssurances.map(item=><div className="ref-trust-item" key={item}><span className="ref-trust-check" aria-hidden="true">✓</span><span>{item}</span></div>)}
      </div>
    </section>
    <section className="ref-stats" aria-label="Academy learning highlights">
      <div className="container ref-stats-inner">
        {homeHighlights.map(({value,label})=><div className="ref-stat" key={label}>
          <strong><span className={value.length>5?'ref-stat-value ref-stat-value--long':'ref-stat-value'}>{value}</span></strong><small>{label}</small>
        </div>)}
      </div>
    </section>

    <section className="ref-section ref-pattern fatima-home-benefits">
      <div className="container">
        <div className="ref-center-heading"><span className="ref-mini">WHY LEARN WITH US</span><h2>A Premium Learning<br/><span>Experience</span></h2><p>Personal Quran education with convenient online learning for every age and level.</p></div>
        <div className="ref-benefits">{benefits.map(({Icon,title,description})=><article className="ref-benefit" key={title}><Icon size={26}/><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div>
    </section>

    <section className="ref-section ref-pattern ref-courses-section fatima-home-courses" id="courses">
      <div className="container">
        <div className="ref-title-row"><div><span className="ref-mini">OUR COURSES</span><h2>Begin Your <span>Journey</span></h2><p>Choose a learning path suited to your interests and abilities.</p></div><Link className="ref-outline" href="/courses">Explore All Courses →</Link></div>
        <div className="fatima-home-course-grid">{courses.slice(0,6).map((course,index)=><VideoCourseCard key={course.id} course={course} index={index}/>)}</div>
      </div>
    </section>

    <section className="ref-section ref-pattern fatima-home-steps">
      <div className="container"><div className="ref-center-heading"><span className="ref-mini">HOW IT WORKS</span><h2>How It <span>Works</span></h2><p>Three simple steps to start your Quran learning journey.</p></div>
        <div className="ref-steps">
          {[['01','Choose Your Course','Explore the courses and select what you want to learn.'],['02','Book a Free Trial','Share your preferences and preferred timing.'],['03','Start Learning','Our team will help arrange the right next step.']].map(([n,title,desc])=><article className="ref-step" key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p></article>)}
        </div>
        <div className="ref-center-action"><Link href="/free-trial" className="ref-goldbtn">Book a Free Trial</Link></div>
      </div>
    </section>

    <section className="ref-section ref-pattern shot-page fatima-home-teachers" id="teachers">
      <div className="container">
        <div className="ref-center-heading"><span className="ref-mini">FIND YOUR TEACHER</span><h2>Find a <span>Suitable Teacher</span></h2><p>Share your preferences, and our team will help you find the right Quran teacher.</p></div>
        <div className="shot-home-tutor-finder"><TeacherFinder/></div>
        <div className="fatima-featured-teacher-heading"><div><span className="ref-mini">OUR TEACHERS</span><h2>Featured <span>Teachers</span></h2><p>Discover personalised learning options for adults and children.</p></div><Link className="ref-outline" href="/teachers">Meet All Teachers →</Link></div>
        <TeacherCatalog featured/>
      </div>
    </section>

    <section className="ref-section ref-pattern fatima-home-trust">
      <div className="container">
        <div className="ref-center-heading"><span className="ref-mini">WHY CHOOSE US</span><h2>Why Families <span>Trust Our Teachers</span></h2><p>Thoughtful learning support for every Quran journey.</p></div>
        <div className="fatima-home-trust-grid">{trustReasons.map(({Icon,title,detail})=><article className="fatima-trust-card" key={title}><Icon size={23} aria-hidden="true"/><h3>{title}</h3><p>{detail}</p></article>)}</div>
      </div>
    </section>

    <section className="ref-section ref-pattern shot-page fatima-home-reviews" id="testimonials">
      <div className="container">
        <div className="ref-center-heading"><span className="ref-mini">TESTIMONIALS DESIGN REFERENCE</span><h2>Voices From <span>Our Community</span></h2><p>Review examples reproduced from the Quraanic Academy reference screenshot; these are not verified Fatima Academy testimonials.</p></div>
        <ReviewCards variant="dark"/>
        <div className="ref-center-action"><Link className="ref-outline fatima-reviews-link" href="/testimonials">See All Testimonials →</Link></div>
      </div>
    </section>

    <section className="ref-section ref-pattern fatima-home-ratings">
      <div className="container">
        <div className="ref-center-heading"><span className="ref-mini">STUDENT FEEDBACK DESIGN</span><h2>Rated Excellent in the <span>Reference</span></h2><p>Six original review examples from Quraanic Academy, shown here for layout comparison only.</p></div>
        <div className="fatima-rating-pills" aria-label="Reference review section features">
          <span><Star size={16}/> Five-star layout</span><span><BookMarked size={16}/> Quran learning stories</span><span><Globe2 size={16}/> International learners</span>
        </div>
        <ReviewCards variant="dark" compact/>
        <div className="ref-center-action"><Link className="ref-goldbtn" href="/testimonials">Review Us →</Link></div>
      </div>
    </section>

    <section className="ref-final fatima-home-final"><div className="container"><span className="ref-mini">YOUR QURAN JOURNEY STARTS HERE</span><h2>Begin Your Journey<br/><span>Today</span></h2><p>Take the first step towards personal Quran learning with flexible online lessons.</p><div className="fatima-home-cta-buttons"><Link className="ref-goldbtn" href="/free-trial">Start Free Trial</Link><Link href="/contact" className="ref-outline">Contact Us</Link></div></div></section>
  </main></SiteLayout>;
}
