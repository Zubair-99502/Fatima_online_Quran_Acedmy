export default function ReferenceFAQ({items,title='Frequently Asked Questions',subtitle='Everything you need to know before getting started.'}) {
  return <section className="shot-section shot-section-soft" aria-label="Frequently asked questions">
    <div className="container shot-narrow">
      <div className="shot-section-title"><h2>{title}</h2><p>{subtitle}</p></div>
      <div className="shot-faq-list">{items.map(([question,answer],i)=><details key={question} className="shot-faq" open={i===0}>
        <summary><span>{question}</span><span className="shot-faq-plus" aria-hidden="true">+</span></summary>
        <div className="shot-faq-answer"><p>{answer}</p></div>
      </details>)}</div>
    </div>
  </section>;
}
