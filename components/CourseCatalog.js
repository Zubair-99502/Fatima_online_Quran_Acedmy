'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import VideoCourseCard from './VideoCourseCard';
const filters = ['ALL','BEGINNER','TAJWEED','HIFZ','ARABIC','ISLAMIC STUDIES'];
export default function CourseCatalog({courses}){
  const [filter,setFilter]=useState('ALL');
  const visible=useMemo(()=>courses.filter(c=>filter==='ALL'||(c.category||'').toUpperCase()===filter||(filter==='BEGINNER'&&c.level==='BEGINNER')),[filter,courses]);
  return <><div className="shot-category-row" role="group" aria-label="Filter courses by category">
    {filters.map(label=><button key={label} type="button" aria-pressed={filter===label} className={'shot-chip '+(filter===label?'selected':'')} onClick={()=>setFilter(label)}>{label}</button>)}
  </div>
  <div className="shot-course-grid">{visible.map((c,i)=><VideoCourseCard key={c.id} course={c} index={courses.indexOf(c)}/>)}</div>
  <div className="shot-result-count" role="status">Showing {visible.length} of {courses.length} courses. <Link href="/free-trial">Not sure which course? Ask us →</Link></div></>;
}
