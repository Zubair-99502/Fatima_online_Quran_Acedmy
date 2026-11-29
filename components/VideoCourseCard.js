import Link from 'next/link';
export default function VideoCourseCard({course,index=0}){
 const arabic=['ن','ت','ح','ع','ف','د'];
 const category=course.category || 'BEGINNER';
 return <article className="shot-course-card" id={course.id}>
  <div className="shot-course-image"><span className="shot-course-flag">{course.badge||'COURSE'}</span><div className="shot-course-medallion" aria-hidden="true">{arabic[index%arabic.length]}</div><span className="shot-course-level">{course.level||'BEGINNER'}</span></div>
  <div className="shot-course-body"><span className="shot-eyebrow">{category}</span><h3>{course.title}</h3><span className="shot-course-arabic" lang="ar">القرآن الكريم</span><p>{course.description}</p><div className="shot-course-instructor">📖 &nbsp; Online Quran teacher</div><div className="shot-course-footer"><span>Live guided lessons</span><Link href={'/free-trial?course='+encodeURIComponent(course.title)}>View Course →</Link></div></div>
 </article>
}
