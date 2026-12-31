import Link from 'next/link';
import { guideKeys,guideRoutes,readerGuides,guideProducts,editorialCheckedAt,type GuideKey } from '@/data/reader-guides';
import type { Locale } from '@/i18n/routing';
import { localizedPath } from '@/i18n/routing';
import { getApprovedProduct } from '@/lib/products';
import { readerSchema } from '@/lib/reader-seo';
import { furnitureGuide } from '@/data/furniture-guide';
import { ServiceOptions } from './service-options';
import { auditServices } from '@/data/audit-services';
// Official A8 text creatives for the oversized-garbage guide, issued after partnership approval (poimitsu/dottoAr on 2026-12-21, spacePlus on 2026-12-25). Keep the anchor and 1x1 tracking pixel exactly as issued.
const oversizedServiceHtml={
 poimitsu:'<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0A+FP0DV6+5Y1K+5YZ76" rel="nofollow">不用品回収無料一括見積もりの「ぽいみつ」</a><img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BIW0A+FP0DV6+5Y1K+5YZ76" alt="">',
 dottoAr:'<a href="https://px.a8.net/svt/ejp?a8mat=4BIW0A+GHL6WI+3YJ4+5YJRM" rel="nofollow">トランクルームならドッとあ〜るコンテナ</a><img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIW0A+GHL6WI+3YJ4+5YJRM" alt="">',
 spacePlus:'<A href="https://px.a8.net/svt/ejp?a8mat=4BIYD0+C2MGDU+3GJ2+5YJRM" rel="nofollow">『トランクルーム』『コンテナトランク』レンタル収納スペースの<B>スペースプラス</B></A><img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BIYD0+C2MGDU+3GJ2+5YJRM" alt="">'
};
function OversizedServiceLink({locale,service,category,html,note}:{locale:Locale;service:string;category:string;html:string;note?:string}) {
 const en=locale==='en';
 return <div className="reader-services"><p className="small">{en?'PR · Advertising: the following is an external advertising link. We may earn a commission. Confirm the service area and conditions before applying.':'PR・広告：以下は外部サイトへの広告リンクです。当サイトに報酬が発生する場合があります。申込前に対応エリアと条件を確認してください。'}</p>
 {note&&<p>{note}</p>}
 <div data-measure-service={service} data-measure-category={category} data-measure-provider="a8" data-measure-link="guide_service" className="service-purchase"><span dangerouslySetInnerHTML={{__html:html}}/></div></div>;
}
function BrandOffLink({locale}:{locale:Locale}) {
 const en=locale==='en';
 const service=auditServices.find(s=>s.id==='brand-off'&&s.status==='approved'&&s.isPublished!==false);
 if(!service)return null;
 return <div className="reader-services"><p className="small">{en?'PR · Advertising: the following is an external advertising link. We may earn a commission. Confirm the service area and conditions before applying.':'PR・広告：以下は外部サイトへの広告リンクです。当サイトに報酬が発生する場合があります。申込前に対応エリアと条件を確認してください。'}</p>
 <p>{en?'BRAND OFF mail-in buying covers eligible branded bags, small goods, clothing, watches and jewelry only — not furniture or ordinary clothing. English support and foreign-resident conditions are unverified, so confirm the Japanese-language application process, identity documents and bank account requirements before sending anything.':'ブランドオフ宅配買取の対象は、ブランドバッグ・小物、ブランド洋服、ブランド時計、ブランド貴金属などです。家具や一般衣類は対象ではありません。英語対応や外国籍の方の利用条件は未確認のため、申込手続きの言語・本人確認書類・口座条件を事前に確認してください。'}</p>
 <div data-measure-service="brand-off" data-measure-category="sell" data-measure-provider="a8" data-measure-link="guide_service" className="service-purchase"><a href={service.affiliateUrl} target="_blank" rel="sponsored nofollow noopener noreferrer">{en?'Check BRAND OFF mail-in buying conditions →':'ブランドオフ宅配買取の条件を確認する →'}</a></div></div>;
}
export function ReaderGuide({guideKey,locale}:{guideKey:GuideKey;locale:Locale}) {
 const en=locale==='en',c=readerGuides[guideKey][locale],path=(p:string)=>localizedPath(locale,p);
 const ids=guideProducts[guideKey]??[];
 return <article className="reader-guide page-shell"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(readerSchema(guideKey,locale)).replace(/</g,'\u003c')}}/>
 <nav className="breadcrumbs" aria-label={en?'Breadcrumb':'パンくず'}><Link href={path('/')}>{en?'Home':'TOP'}</Link><span>/</span><Link href={path('/guides/')}>{en?'Guides':'ガイド'}</Link><span>/</span><span aria-current="page">{c.title}</span></nav>
 <header><p className="eyebrow">Living with Enough · Practical guide</p><h1>{c.title}</h1><p>{c.lead}</p><p className="small">{en?'By Living with Enough · Information checked: ':'Living with Enough 編集 · 情報確認日：'}<time dateTime={editorialCheckedAt}>{editorialCheckedAt}</time></p><p className="reader-disclosure">{en?'Advertising: links to existing product pages or marked services may lead to affiliate advertising. We may earn a commission. No hands-on testing is claimed.':'広告について：既存商品ページやPR表示のサービスにはアフィリエイト広告が含まれ、当サイトに報酬が発生する場合があります。実使用レビューではありません。'} <Link href={path('/affiliate-disclosure/')}>{en?'Disclosure and analytics settings':'広告・解析設定'}</Link></p></header>
 {guideKey==='moving'&&<section className="reader-route" aria-labelledby="reader-route-title">
 <h2 id="reader-route-title">{en?'Which situation sounds like yours?':'あなたの状況はどれですか？'}</h2>
 <p>{en?'You do not need to decide everything at once. Start with the free or lower-cost route, and compare a paid service only when a deadline, volume or carrying items out makes the simple route difficult.':'全部を一度に決める必要はありません。まずは無料・安い方法から確認し、有料サービスは期限・量・搬出で困る場合の選択肢として比べます。'}</p>
 <nav className="reader-goals" aria-label={en?'Choose your situation':'状況から選ぶ'}>
 {([
  ['#sell',en?'Still useful and may have value':'まだ使える物を売りたい',en?'Check accepted categories first, then ask for a resale valuation.':'楽器・オーディオ・ブランド品など、対象品目を確認して買取へ。'],
  ['#dispose',en?'Municipal oversized garbage may work':'自治体の粗大ごみで間に合いそう',en?'Check the item, size, fee and booking date on your municipality website.':'品目・寸法・手数料・予約日を、住んでいる市区町村の公式案内で確認。'],
  [guideRoutes.oversized[locale],en?'Move-out is near, or there is too much to carry':'退去日が近い・量が多い・搬出できない',en?'If the municipal booking will not make your move-out date, read the deadline guide before comparing estimates.':'自治体の粗大ごみ予約が退去日に間に合わないときの選択肢を、見積り比較の前に確認。'],
  ['#store',en?'You will use it again and want to store it':'また使う物を預けたい',en?'Store only items with a planned use date, after comparing the total cost and return date.':'使う日を決められる物だけ、保管の総額と返却日を比べてから預ける。'],
  ['#help',en?'You want help with cleaning':'掃除を手伝ってほしい',en?'Cleaning is separate from waste collection. Confirm the scope and total price first.':'ごみ回収とは別です。作業範囲と総額を確認してから予約。']
 ] as const).map(([href,title,description])=><a key={title} href={href}><strong>{title}</strong><span>{description}</span></a>)}
 </nav>
 <div className="reader-route-days">
 <p><strong>{en?'Your move-out date changes the order.':'退去日までの日数でも、順番が変わります。'}</strong></p>
 <ul>
 <li><strong>{en?'14 days or more: ':'14日以上ある：'}</strong>{en?'run resale valuations and the municipal booking in parallel.':'買取の査定と、自治体の粗大ごみ予約を並行して進める。'}</li>
 <li><strong>{en?'7 to 13 days: ':'7〜13日：'}</strong>{en?'check municipal availability first and keep a backup if resale does not work out.':'自治体の空きを先に確認し、買取が成立しない場合の代替案を用意する。'}</li>
 <li><strong>{en?'6 days or less: ':'6日以内：'}</strong>{en?'check municipal and retailer take-back options immediately; compare permitted collectors only if those routes cannot meet the date.':'自治体・販売店引取りの可否をすぐ確認し、間に合わない場合だけ許可業者や一括見積りを比較する。'}</li>
 </ul>
 </div>
 </section>}
 <nav className="reader-contents" aria-label={en?'Contents':'目次'}><h2>{en?'In this guide':'このページの内容'}</h2><ul>{c.sections.map(s=><li key={s.id}><a href={'#'+s.id}>{s.title}</a></li>)}{ids.length>0&&<li><a href="#selected-products">{en?'Selected product comparisons':'役割から選ぶ商品候補'}</a></li>}</ul></nav>
 <div className="reader-body">{c.sections.map(s=><section id={s.id} key={s.id}><h2>{s.title}</h2>{s.paragraphs.map(p=><p key={p}>{p}</p>)}{s.bullets.length>0&&<ul>{s.bullets.map(p=><li key={p}>{p}</li>)}</ul>}{s.links.length>0&&<ul className="reader-sources">{s.links.map(l=><li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>}
 {guideKey==='moving'&&s.id==='sell'&&<ServiceOptions locale={locale} kind="sell"/>}
 {guideKey==='moving'&&s.id==='store'&&<ServiceOptions locale={locale} kind="store"/>}
 {guideKey==='moving'&&s.id==='help'&&<ServiceOptions locale={locale} kind="outsource"/>}
 {guideKey==='oversized'&&s.id==='paid-service'&&<OversizedServiceLink locale={locale} service="poimitsu" category="dispose" html={oversizedServiceHtml.poimitsu}/>}
 {guideKey==='oversized'&&s.id==='storage'&&<OversizedServiceLink locale={locale} service="dotto-ar" category="store" html={oversizedServiceHtml.dottoAr}/>}
 {guideKey==='oversized'&&s.id==='storage'&&<OversizedServiceLink locale={locale} service="space-plus" category="store" html={oversizedServiceHtml.spacePlus} note={en?'Space Plus operates around 280 storage locations across Japan, but availability and prices vary by location. Check a nearby location, and whether its Japanese-language application process works for you, before applying.':'スペースプラスは全国に約280店舗ありますが、空き状況や料金は店舗ごとに異なります。申込前に、近くの店舗で利用できるか確認してください。'}/>}
 {guideKey==='leaving'&&s.id==='paid-service'&&<OversizedServiceLink locale={locale} service="poimitsu" category="dispose" html={oversizedServiceHtml.poimitsu}/>}
 {guideKey==='leaving'&&s.id==='storage'&&<OversizedServiceLink locale={locale} service="space-plus" category="store" html={oversizedServiceHtml.spacePlus} note={en?'Space Plus operates around 280 storage locations across Japan, but availability and prices vary by location. Check a nearby location, and whether its Japanese-language application process works for you, before applying.':'スペースプラスは全国に約280店舗ありますが、空き状況や料金は店舗ごとに異なります。申込前に、近くの店舗で利用できるか確認してください。'}/>}
 {guideKey==='storage'&&s.id==='storage-services'&&<OversizedServiceLink locale={locale} service="dotto-ar" category="store" html={oversizedServiceHtml.dottoAr} note={en?'English support is unverified and the application process may be in Japanese. Check the service area, unit size and total cost for your whole period before applying.':'英語対応は未確認で、申込手続きが日本語になる場合があります。対応エリア・区画の大きさ・期間全体の総額を確認してから申し込んでください。'}/>}
 {guideKey==='storage'&&s.id==='storage-services'&&<OversizedServiceLink locale={locale} service="space-plus" category="store" html={oversizedServiceHtml.spacePlus} note={en?'Space Plus operates around 280 storage locations across Japan, but availability and prices vary by location. Check a nearby location, and whether its Japanese-language application process works for you, before applying.':'スペースプラスは全国に約280店舗ありますが、空き状況や料金は店舗ごとに異なります。申込前に、近くの店舗で利用できるか確認してください。'}/>}
 {guideKey==='selling'&&s.id==='brand-buyback'&&<BrandOffLink locale={locale}/>}
 {guideKey==='sofa'&&s.id==='paid-service'&&<OversizedServiceLink locale={locale} service="poimitsu" category="dispose" html={oversizedServiceHtml.poimitsu} note={en?'English support is unverified and the application process may be in Japanese. Confirm the service area, the permit or municipal commission, and the total price including carrying-out before applying.':'英語対応は未確認で、申込手続きが日本語になる場合があります。対応エリア、許可または市区町村の委託、搬出を含めた総額を確認してから申し込んでください。'}/>}
 {guideKey==='inspection'&&s.id==='disposal-storage'&&<OversizedServiceLink locale={locale} service="poimitsu" category="dispose" html={oversizedServiceHtml.poimitsu} note={en?'English support is unverified and the application process may be in Japanese. Confirm the service area, the permit or municipal commission, and the total price including carrying-out before applying.':'英語対応は未確認で、申込手続きが日本語になる場合があります。対応エリア、許可または市区町村の委託、搬出を含めた総額を確認してから申し込んでください。'}/>}
 {guideKey==='inspection'&&s.id==='disposal-storage'&&<OversizedServiceLink locale={locale} service="space-plus" category="store" html={oversizedServiceHtml.spacePlus} note={en?'Space Plus operates around 280 storage locations across Japan, but availability and prices vary by location. Check a nearby location, and whether its Japanese-language application process works for you, before applying.':'スペースプラスは全国に約280店舗ありますが、空き状況や料金は店舗ごとに異なります。申込前に、近くの店舗で利用できるか確認してください。'}/>}
 </section>)}
 {ids.length>0&&<section id="selected-products"><h2>{en?'Compare only what you still need':'必要な役割だけ、候補を比べる'}</h2><p>{en?'These are existing approved products, not a bundle to buy. Prices are dated records, not live quotes. Keep what already works.':'既存の承認済み商品から選んだ候補です。セット購入の推奨ではなく、価格も記録時点の情報です。使える手持ちを先に生かしてください。'}</p>{ids.map(id=>{const p=getApprovedProduct(id,locale);if(!p||p.isSample)return null;return <article key={id} className="reader-product" data-measure-product={p.id} data-measure-category={p.category} data-measure-provider={p.affiliateProvider||'none'}><h3>{p.name}</h3><p>{p.livingBenefit}</p><p className="small">{p.priceLabel||'¥'+p.price.toLocaleString('ja-JP')} · {en?'Checked: ':'価格確認日：'}{p.priceCheckedAt|| (en?'Not recorded':'未記録')}</p><p>{en?'Dimensions: ':'寸法：'}{p.dimensions}</p><ul>{p.caveats.map(n=><li key={n}>{n}</li>)}</ul><Link className="text-link" href={path('/products/'+id+'/')}>{en?'Read dimensions, delivery and purchase notes →':'寸法・配送・購入前の注意を確認する →'}</Link></article>;})}</section>}
 {guideKey==='starting'&&<section><h2>{en?'For the next furniture decision':'次に家具を選ぶときに'}</h2><p>{en?'For retailer comparisons and detailed delivery/return checks, use our furniture buying guide rather than starting another shopping list.':'販売店比較と配送・返品の詳しい確認は、英語の家具購入ガイドへ。買い物リストを増やす前に条件を確かめます。'}</p><Link className="text-link" href={furnitureGuide.path}>Where to Buy Quality Furniture in Japan →</Link></section>}
 {en&&(guideKey==='furnishing'||guideKey==='leaving')&&<section><h2>{guideKey==='furnishing'?'Want this done for your own home?':'Want a plan for your own move-out?'}</h2><p>{guideKey==='furnishing'?'Living with Enough also offers a text-only home setup service: send a floor plan, a few photos, and your budget, and receive a shortlist, a delivery calendar, and step-by-step ordering notes. No phone calls, no video meetings, no one visiting your home.':'Living with Enough also offers a text-only setup and move-out service: a plan for what to sell, store, give away, or dispose of, worked backwards from your move-out date. No phone calls, no video meetings, no one visiting your home.'}</p><Link className="text-link" href="/en/home-setup-service/">See the home setup service →</Link></section>}
 <aside className="reader-related"><h2>{en?'A useful next step':'次の一歩'}</h2><ul>{guideKeys.filter(k=>k!==guideKey).map(k=><li key={k}><Link href={guideRoutes[k][locale]}>{readerGuides[k][locale].title}</Link></li>)}</ul><p><Link className="button" data-measure-catalog="guide_catalog" href={path('/products/')}>{en?'Browse all products':'すべての商品を見る'}</Link></p><p><Link href={path('/audit/')}>{en?'Not sure? The optional five-question review can help.':'迷っているときは、任意の5問診断で見直す。'}</Link></p></aside></div></article>;
}
