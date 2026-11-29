import Link from 'next/link';
import {notFound} from 'next/navigation';
import {BookOpen,ArrowLeft} from 'lucide-react';
import SiteLayout from '../../../components/SiteLayout';
import {articles} from '../../../lib/blogContent';
export function generateStaticParams(){return articles.map(x=>({slug:x.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const a=articles.find(x=>x.slug===slug);return {title:a?a.title:'Article Not Found',description:a?.summary||''};}
export default async function Article({params}){const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a)notFound();return <SiteLayout><main className="ref-site">
  <header className="shot-article-hero"><div className="container shot-narrow"><Link href="/blog" className="shot-back-link"><ArrowLeft size={16}/> All Articles</Link><span className="shot-eyebrow">{a.category} · {a.readTime}</span><h1>{a.title}</h1><p>{a.summary}</p></div></header>
  <section className="shot-section ref-pattern"><article className="container shot-article-body"><div className="shot-article-intro"><BookOpen size={21}/><span>Fatima Academy learning guide · General information for students and parents</span></div>{a.sections.map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}<div className="shot-article-cta"><h2>Ready to begin?</h2><p>Tell us about the learner and we will help you choose a suitable online Quran course.</p><Link className="ref-goldbtn" href="/free-trial">Book a Free Trial</Link></div></article></section>
 </main></SiteLayout>}
