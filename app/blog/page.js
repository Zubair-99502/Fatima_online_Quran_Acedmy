import Link from 'next/link';
import SiteLayout from '../../components/SiteLayout';
import {articles} from '../../lib/blogContent';
export const metadata={title:'Blog | Fatima Online Quran Academy'};
export default function Blog(){return <SiteLayout><main className="ref-site shot-page">
 <section className="shot-blog-hero"><div className="container"><div className="shot-breadcrumb">Home &nbsp; / &nbsp; <span>Blog</span></div><span className="ref-mini">QURAN LEARNING RESOURCES</span><h1>Quran Learning <em>Blog</em></h1><p>Practical reading and learning resources for Quran students, beginners and families.</p></div></section>
 <section className="shot-section ref-pattern"><div className="container shot-blog-grid">{articles.map((a,i)=><article key={a.slug} className="shot-blog-card"><div className="shot-blog-art"><span>{['ب','ق','ت','ع','ن','ح'][i%6]}</span></div><div className="shot-blog-copy"><span className="shot-eyebrow">{a.category} · {a.readTime}</span><h2>{a.title}</h2><p>{a.summary}</p><Link href={'/blog/'+a.slug}>Read Article →</Link></div></article>)}</div></section>
 </main></SiteLayout>}
