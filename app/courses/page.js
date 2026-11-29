import Link from 'next/link';
import SiteLayout from '../../components/SiteLayout';
import VideoPageHeading from '../../components/VideoPageHeading';
import CourseCatalog from '../../components/CourseCatalog';
import ReferenceFAQ from '../../components/ReferenceFAQ';
import {courses} from '../../lib/videoContent';
export const metadata={title:'Courses | Fatima Online Quran Academy'};
const courseFaq=[
 ['Do I need any prior knowledge to enroll?','No. Beginners can start with Arabic letters and Noorani Qaida. Other learners can begin at a level suited to their abilities.'],
 ['How do the live lessons work?','Lessons take place online with a teacher. The class schedule and platform are confirmed when you register.'],
 ['Can I choose my class time?','Share your time zone and preferred hours in the trial form. We will confirm available options.'],
 ['Are the teachers qualified?','The academy will explain the qualifications of the available teacher before enrollment.'],
 ['Is there a free trial?','You can submit a free trial inquiry to discuss the learning plan and available introductory lesson.'],
 ['Are there courses for children?','Yes. Parents can discuss their child’s age, starting level and preferred teacher with our team.']
];
export default function Courses(){return <SiteLayout><main className="ref-site shot-page">
 <VideoPageHeading eyebrow="ALL COURSES" title={<>Your Path to <em>Quran Mastery</em></>} description="Learn the Quran with a personal teacher from the comfort of your home. Choose a learning path that suits your level and goals."/>
 <section className="shot-section ref-pattern shot-course-intro"><div className="container shot-features">
  <article><span aria-hidden="true">🎓</span><h3>Qualified Quran Teachers</h3><p>Personal guidance with a teacher matched to your starting level.</p></article>
  <article><span aria-hidden="true">🌍</span><h3>Learn Anywhere, Anytime</h3><p>Learn from home with flexible class times and supportive guidance.</p></article>
  <article><span aria-hidden="true">🏫</span><h3>Structured Curriculum</h3><p>Build your skills step by step with appropriate courses and revision.</p></article>
 </div></section>
 <section className="shot-section ref-pattern shot-course-list"><div className="container"><CourseCatalog courses={courses}/></div></section>
 <ReferenceFAQ title={<>Frequently Asked <em>Questions</em></>} subtitle="Everything you need to know about our courses" items={courseFaq}/>
 <section className="shot-section ref-pattern shot-course-end"><div className="container shot-narrow"><h2>Start Your Quran Learning Journey Today</h2><p>Fatima Online Quran Academy offers online learning support for children, beginners and adults. Choose a course above or ask our team for guidance before you begin.</p><p>Each learning plan can be discussed around the student's level and preferred schedule, with clear next steps before enrollment.</p><Link href="/free-trial" className="ref-goldbtn">Book Free Trial</Link></div></section>
 <section className="shot-bottom-band"><div className="container"><h2>Not sure where to start?</h2><p>Book a free trial inquiry and let us help you choose the right course for your level.</p><Link className="ref-goldbtn" href="/free-trial">Book Free Trial</Link></div></section>
 </main></SiteLayout>}
