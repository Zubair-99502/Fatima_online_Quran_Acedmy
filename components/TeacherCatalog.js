'use client';
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import {BookOpen,Languages,Users,MapPin,ArrowUpRight} from 'lucide-react';
import {siteImages} from '../lib/siteImages';
const tutorTypes=[
 {title:'Female Quran Teacher',gender:'Female',ages:'Children',speciality:'Noorani Qaida',language:'Urdu / English',image:siteImages.teachers[1].image,skills:['QAIDA','BEGINNER'],description:'Gentle introduction to letters, pronunciation and daily practice.'},
 {title:'Male Quran Teacher',gender:'Male',ages:'All ages',speciality:'Quran Recitation & Tajweed',language:'Urdu / English',image:siteImages.teachers[0].image,skills:['TAJWEED','RECITATION'],description:'Guided Quran reading with attention to proper pronunciation.'},
 {title:'Female Tutor for Families',gender:'Female',ages:'All ages',speciality:'Islamic Studies',language:'Urdu / English',image:siteImages.teachers[3].image,skills:['ISLAMIC STUDIES','KIDS'],description:'Approachable lessons for learners with different levels and goals.'},
 {title:'Quran Learning for Kids',gender:'Male',ages:'Children',speciality:'Noorani Qaida',language:'Urdu / English',image:siteImages.teachers[2].image,skills:['KIDS','QAIDA'],description:'Age-appropriate Quran learning with parent communication.'},
 {title:'Hifz & Revision Support',gender:'Female',ages:'All ages',speciality:'Hifz',language:'Urdu / English',image:siteImages.teachers[1].image,skills:['HIFZ','REVISION'],description:'A regular memorization and revision routine tailored to the learner.'},
 {title:'Arabic Language Tutor',gender:'Male',ages:'All ages',speciality:'Arabic Language',language:'Urdu / English',image:siteImages.teachers[0].image,skills:['ARABIC','LANGUAGE'],description:'Foundations of Arabic reading, vocabulary and understanding.'},
];
export default function TeacherCatalog({featured=false}){
 const [gender,setGender]=useState('All'),[age,setAge]=useState('All'),[course,setCourse]=useState('All'),[language,setLanguage]=useState('All');
 useEffect(()=>{const g=new URLSearchParams(window.location.search).get('gender');if(g==='Male'||g==='Female')setGender(g);},[]);
 const shown=useMemo(()=>tutorTypes.filter(x=>(gender==='All'||x.gender===gender)&&(age==='All'||x.ages==='All ages'||x.ages===age)&&(course==='All'||x.speciality===course)&&(language==='All'||x.language.includes(language))),[gender,age,course,language]);
 return <>
  {!featured && <div className="shot-filterbar" id="teacher-filters" aria-label="Choose a teacher preference">
    <label><span className="sr-only">Teacher gender</span><select value={gender} onChange={e=>setGender(e.target.value)}><option value="All">Looking for anyone</option><option value="Male">Male teacher</option><option value="Female">Female teacher</option></select></label>
    <label><span className="sr-only">Student age</span><select value={age} onChange={e=>setAge(e.target.value)}><option value="All">All age groups</option><option value="Children">Children</option><option value="Adults">Adults</option></select></label>
    <label><span className="sr-only">Preferred course</span><select value={course} onChange={e=>setCourse(e.target.value)}><option value="All">Any course</option>{['Noorani Qaida','Quran Recitation & Tajweed','Islamic Studies','Hifz','Arabic Language'].map(x=><option key={x}>{x}</option>)}</select></label>
    <label><span className="sr-only">Teaching language</span><select value={language} onChange={e=>setLanguage(e.target.value)}><option value="All">All languages</option><option value="Urdu">Urdu</option><option value="English">English</option></select></label>
    <span className="shot-filter-count" role="status">Showing {shown.length} learning options</span>
  </div>}
  <div className="shot-teacher-grid">{(featured ? tutorTypes.slice(0,3) : shown).map((t,i)=>{
   const href=`/free-trial?teacherPreference=${encodeURIComponent(t.gender+' teacher')}&course=${encodeURIComponent(t.speciality)}&message=${encodeURIComponent('I would like to discuss '+t.title.toLowerCase()+' availability.')}`;
   return <article key={i} className="shot-tutor-card"><div className="shot-tutor-photo"><img src={t.image} alt={`Illustrative photo for ${t.title}`} loading="lazy"/><span className="shot-gender-tag">{t.gender==='Male'?'♂':'♀'} {t.gender.toUpperCase()} TEACHER</span></div>
    <div className="shot-tutor-info"><h3>{t.title}</h3><strong>{t.speciality}</strong><p>{t.description}</p><div className="shot-skill-row">{t.skills.map(s=><span key={s}>{s}</span>)}</div>
    <div className="shot-tutor-details"><span><BookOpen size={14}/> Live personal guidance</span><span><Languages size={14}/> {t.language}</span><span><Users size={14}/> {t.ages}</span><span><MapPin size={14}/> Online classes worldwide</span></div>
    <div className="shot-tutor-actions"><Link className="ref-outline" href={href}>View Details</Link><Link className="ref-goldbtn" href={href}>Request Teacher <ArrowUpRight size={13}/></Link></div></div></article>
  })}</div>
  {!featured&&shown.length===0&&<div className="shot-empty">No example matches all selected preferences. <Link href="/contact">Ask us about availability →</Link></div>}
  <p className="shot-illustration-note">Images illustrate learning options and are not verified portraits of available staff. Teacher names, qualifications and availability are confirmed by the academy before booking.</p>
 </>;
}
