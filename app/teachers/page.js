import SiteLayout from '../../components/SiteLayout';
import TeacherCatalog from '../../components/TeacherCatalog';
export const metadata={title:'Teachers | Fatima Online Quran Academy'};
export default function Teachers(){return <SiteLayout><main className="ref-site shot-page">
 <section className="shot-teacher-hero"><div className="container"><div className="shot-breadcrumb">Home &nbsp; / &nbsp; <span>Teachers</span></div><span className="ref-mini">OUR SCHOLARS</span><h1>Meet the <em>Teachers</em></h1><p>Find the right online Quran teacher for your learning level, age group, course and language preferences.</p></div></section>
 <section className="shot-section ref-pattern shot-teacher-list"><div className="container"><TeacherCatalog/></div></section>
 </main></SiteLayout>}
