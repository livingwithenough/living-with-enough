import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getAuditResult } from '../src/lib/audit';
import { auditServices, visibleAuditServices } from '../src/data/audit-services';
import type { AuditAnswers } from '../src/types/audit';

const base: AuditAnswers = { concern:'unused', item:'records', lastUsed:'over-year', futureUse:'probably-not', lettingGo:'sell' };
test('棚卸しの主要な結果分岐',()=>{
  assert.equal(getAuditResult(base).kind,'sell');
  assert.equal(getAuditResult({...base,lettingGo:'store',futureUse:'probably'}).kind,'store');
  assert.equal(getAuditResult({...base,lastUsed:'often',futureUse:'clear',lettingGo:'keep'}).kind,'keep');
  assert.equal(getAuditResult({...base,concern:'cleaning'}).kind,'outsource');
});
test('購入案内は整理後の補助結果に限る',()=>{
  const result=getAuditResult({...base,concern:'want-to-organize',lastUsed:'often',futureUse:'clear',lettingGo:'keep'});
  assert.equal(result.kind,'keep');
  assert.equal(result.showBuyLater,true);
});
test('審査中またはURL未設定の案件は表示しない',()=>{
  assert.deepEqual(visibleAuditServices('sell','records'),[]);
  assert.deepEqual(visibleAuditServices('store','seasonal'),[]);
});
test('承認済みUNI SOUND案件は対象カテゴリのSELLにだけ表示する',()=>{
  assert.deepEqual(visibleAuditServices('sell','instruments').map(service=>service.programId),['s00000027408001']);
  assert.deepEqual(visibleAuditServices('sell','audio').map(service=>service.programId),['s00000027408002']);
  assert.deepEqual(visibleAuditServices('sell','books'),[]);
  assert.deepEqual(visibleAuditServices('store','instruments'),[]);
});
test('承認済みユアマイスター案件はOUTSOURCEにだけ表示する',()=>{
  assert.deepEqual(visibleAuditServices('outsource','other').map(service=>service.programId),['s00000020962001']);
  assert.deepEqual(visibleAuditServices('outsource','audio').map(service=>service.trackingCategory),['cleaning']);
  assert.deepEqual(visibleAuditServices('sell','other'),[]);
  assert.deepEqual(visibleAuditServices('store','other'),[]);
});
test('ブランドオフだけをブランド品SELLの主導線にする',()=>{
  assert.deepEqual(visibleAuditServices('sell','clothes-bags').map(service=>service.programId),['s00000024224001']);
  assert.deepEqual(visibleAuditServices('store','clothes-bags').map(service=>service.id),['moclean-storage']);
  const brandear = auditServices.find(service=>service.id==='brandear');
  assert.equal(brandear?.isPublished,false);
  const brandOff = auditServices.find(service=>service.id==='brand-off');
  assert.equal(brandOff?.status,'approved');
  assert.equal(brandOff?.isPublished,true);
});

test('リネット保管は非公開で、将来の候補も衣類カテゴリのSTOREに限定する',()=>{
  const service = auditServices.find(service=>service.id==='lenet-storage');
  assert.ok(service);
  assert.equal(service.isPublished,false);
  assert.ok(!visibleAuditServices('store','clothes-bags').some(service=>service.id==='lenet-storage'));
  // 公開条件が整った将来も、seasonalやSELLへ広がらないことを検証する。
  service.isPublished = true;
  try {
    assert.deepEqual(visibleAuditServices('store','clothes-bags').map(service=>service.id),['moclean-storage','lenet-storage']);
    assert.deepEqual(visibleAuditServices('store','seasonal'),[]);
    assert.deepEqual(visibleAuditServices('store','books'),[]);
    assert.ok(!visibleAuditServices('sell','clothes-bags').some(service=>service.id==='lenet-storage'));
    assert.ok(!visibleAuditServices('outsource','clothes-bags').some(service=>service.id==='lenet-storage'));
  } finally {
    service.isPublished = false;
  }
});

test('モクリンは衣類のSTOREだけに表示し、正式なA8原文と計測画像を保持する',()=>{
  const service=auditServices.find(service=>service.id==='moclean-storage');
  assert.ok(service);
  assert.equal(service.isPublished,true);
  assert.equal(service.status,'approved');
  assert.deepEqual(service.itemTypes,['clothes-bags']);
  assert.match(service.headline!,/衣類の場合/);
  assert.match(service.description!,/バッグの保管サービスではありません/);
  assert.equal(service.affiliateUrl,'https://px.a8.net/svt/ejp?a8mat=4BEJHG+DEUKDU+526M+5YJRM');
  assert.ok(service.a8TextHtml?.includes(`href="${service.affiliateUrl}"`));
  assert.ok(service.a8TextHtml?.includes(`src="${service.trackingPixelUrl}"`));
  for(const item of ['kimono','books','records','instruments','audio','electronics','tableware','hobbies','seasonal','furniture','other'] as const){
    assert.ok(!visibleAuditServices('store',item).some(s=>s.id===service.id));
  }
  for(const category of ['sell','outsource'] as const)assert.ok(!visibleAuditServices(category,'clothes-bags').some(s=>s.id===service.id));
});
