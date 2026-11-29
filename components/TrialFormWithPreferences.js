'use client';
import {useSearchParams} from 'next/navigation';
import InquiryForm from './InquiryForm';
export default function TrialFormWithPreferences(){
 const params=useSearchParams();
 const supported=['Noorani Qaida','Quran Reading (Nazra)','Quran with Tajweed','Hifz-ul-Quran','Basic Islamic Studies','Arabic Language','Not sure – need guidance'];
 let course=params.get('course')||'Noorani Qaida';
 const mapping={'Quran Reading & Tajweed':'Quran with Tajweed','Islamic Studies':'Basic Islamic Studies','Hifz':'Hifz-ul-Quran','Quran Recitation':'Quran Reading (Nazra)'};
 course=mapping[course]||course;if(!supported.includes(course))course='Not sure – need guidance';
 const frequency=params.get('frequency')||'Not sure';
 return <InquiryForm key={params.toString()} initialValues={{learningFor:params.get('learningFor')||'Child',course,teacherPreference:params.get('teacherPreference')||'No preference',frequency,message:params.get('message')||''}}/>;
}
