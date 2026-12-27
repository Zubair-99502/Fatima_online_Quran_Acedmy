import {referenceReviews} from '../lib/referenceReviews';
import {customerReviews} from '../lib/customerReviews';

/**
 * Real Fatima reviews take priority when the academy supplies approved content.
 * Until then, the screenshot's Quraanic Academy reviews are clearly attributed.
 */
export default function ReviewCards({variant='dark',compact=false}){
  const own=customerReviews.filter(item=>item?.name&&item?.quote).slice(0,6);
  const refs=referenceReviews.slice(0,Math.max(0,6-own.length)).map(item=>({...item,reference:true}));
  const cards=[...own.map(item=>({...item,reference:false})),...refs];
  return <div className={`fatima-review-grid ${variant==='light'?'fatima-review-grid--light':''} ${compact?'fatima-review-grid--compact':''}`} aria-label="Six review cards">
    {cards.map((item,index)=><article className="fatima-review-card" key={item.id||`${item.name}-${index}`}>
      <div className="fatima-review-stars" aria-label={`${Math.min(5,Math.max(1,Number(item.rating)||5))} out of 5 stars`}>{'★'.repeat(Math.min(5,Math.max(1,Number(item.rating)||5)))}</div>
      <blockquote className="fatima-review-quote">“{item.quote}”</blockquote>
      <div className="fatima-review-footer">
        <span className="fatima-review-flag" aria-hidden="true">{item.flag||'✦'}</span>
        <div className="fatima-review-person"><strong>{item.name}</strong><small>{item.country}{item.service?` · ${item.service}`:''}</small></div>
      </div>
      {item.reference&&<div className="fatima-review-source">Quraanic Academy · Reference review (not a Fatima review)</div>}
    </article>)}
  </div>;
}
