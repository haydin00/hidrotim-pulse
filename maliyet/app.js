/* Hidrotim Maliyet (mobil). Motor: HT.calc (v2 ile ayni, degistirilmedi). Copyright (c) 2026 Hidrotim. All rights reserved. */
(function(){
'use strict';
var HT=window.HT,calc=HT.calc,KEY='hidrotim.mobil.v1';
var D={
 cost:['Maliyet','Cost'],items:['Kalemler','Items'],market:['Piyasa','Market'],prod:['Üretim','Production'],cmp:['Kıyas','Compare'],
 unitCost:['1 adet maliyeti','Cost per round'],per1000:['1.000 adet','1,000 rounds'],annual:['Yıllık','Annual'],annualPcs:['Yıllık adet','Annual rounds'],annualCost:['Yıllık maliyet','Annual cost'],
 case:['Kovan','Case'],bullet:['Çekirdek','Bullet'],powder:['Barut','Powder'],primer:['Kapsül','Primer'],load:['Dolum','Loading'],
 scope:['Üretimimizde olanlar','What we make'],scopeNote:['Seçilmeyen kalem maliyete girmez.','Unselected parts are excluded.'],
 cut:['Kesit','Cutaway'],audit:['Hesap denetimi','Calculation audit'],auditOk:['Tüm denetimler uygun','All checks passed'],auditBad:['Denetim uyumsuz','Audit mismatch'],
 gross:['Hammadde (brüt)','Raw material (gross)'],credit:['Hurda kredisi','Scrap credit'],tools:['Takım payı','Tooling share'],jacket:['Gömlek','Jacket'],solid:['Tam pirinç gövde','Solid brass body'],steel:['Çelik çekirdek','Steel core'],tung:['Tungsten çekirdek','Tungsten core'],lead:['Kurşun','Lead'],pyro:['İz / yakıcı','Tracer / incendiary'],
 total:['Toplam','Total'],shr:['pay','share'],
 lmeCu:['Bakır (LME)','Copper (LME)'],lmeZn:['Çinko (LME)','Zinc (LME)'],lmePb:['Kurşun (LME)','Lead (LME)'],p70:['Şerit MS70 primi','Strip MS70 premium'],p90:['Şerit MS90 primi','Strip MS90 premium'],c70:['Kap MS70 primi','Cup MS70 premium'],c90:['Kap MS90 primi','Cup MS90 premium'],
 stl:['Çelik','Steel'],tgs:['Tungsten','Tungsten'],pow:['Barut fiyatı','Powder price'],trc:['İz maddesi','Tracer'],inc:['Yakıcı','Incendiary'],rec:['Hurda geri kazanım','Scrap recovery'],
 supply:['Tedarik şekli','Supply mode'],strip:['Şerit','Strip'],cup:['Hazır kap','Ready cup'],preset:['Fiyat seti','Price set'],
 fx:['Kur','Exchange rate'],fxEur:['EUR / USD','EUR / USD'],fxTry:['TRY / USD','TRY / USD'],
 ppm:['Hız (adet/dk)','Speed (rds/min)'],sh:['Vardiya saati','Shift hours'],spd:['Günlük vardiya','Shifts per day'],wd:['Çalışma günü / yıl','Working days / year'],oee:['OEE','OEE'],
 netH:['Net adet / saat','Net rds / hour'],netD:['Net adet / gün','Net rds / day'],tonnes:['Yıllık malzeme','Annual material'],ms70:['MS70 (t)','MS70 (t)'],ms90:['MS90 (t)','MS90 (t)'],stlT:['Çelik (t)','Steel (t)'],pbT:['Kurşun (t)','Lead (t)'],powT:['Barut (t)','Powder (t)'],scrapT:['Hurda (t)','Scrap (t)'],
 reset:['Varsayılana dön','Reset to default'],save:['Senaryoyu kaydet','Save scenario'],share:['Özeti paylaş','Share summary'],saved:['Kayıtlı senaryolar','Saved scenarios'],none:['Henüz senaryo yok. Ayarlarınızı yapıp kaydedin.','No scenarios yet. Set up and save one.'],
 pick2:['Karşılaştırmak için iki senaryo seçin.','Pick two scenarios to compare.'],diff:['Fark','Difference'],del:['Sil','Delete'],
 unit1:['1 adet','1 round'],unit1k:['1.000 adet','1,000 rds'],
 fine:['Maliyetler, girdiğiniz fiyat ve varsayımlarla hesaplanan tahminlerdir; teklif ve sözleşme öncesi doğrulanmalıdır. © Hidrotim, tüm hakları saklıdır.','Costs are estimates computed from the prices and assumptions you enter; verify before quoting. © Hidrotim, all rights reserved.'],
 copied:['Panoya kopyalandı','Copied to clipboard'],
 inputs:['Girdiler','Inputs'],cur:['Para birimi','Currency'],shr0:['Özeti paylaş','Share summary'],output:['Çıktı','Output'],subPrice:['Fiyatlar','Prices'],subPart:['Parça','Parts'],subProd:['Üretim','Production'],grpCase:['Kovan','Case'],grpBullet:['Çekirdek','Bullet'],grpLoad:['Dolum','Loading'],grpTools:['Takım payları (%)','Tooling shares (%)'],
 pCaseCupG:['Kovan kap ağırlığı','Case cup weight'],pCaseCupScrapPct:['Kovan kap hurdası','Case cup scrap'],pCaseDrawScrapPct:['Kovan çekme hurdası','Case draw scrap'],pBulletCupG:['Gömlek kap ağırlığı','Jacket cup weight'],pBulletCupScrapPct:['Gömlek kap hurdası','Jacket cup scrap'],pBulletDrawScrapPct:['Gömlek çekme hurdası','Jacket draw scrap'],pSteelG:['Çelik/tungsten çekirdek','Steel/tungsten core'],pSteelScrapPct:['Çekirdek hurdası','Core scrap'],pLeadG:['Kurşun','Lead'],pLeadScrapPct:['Kurşun hurdası','Lead scrap'],pTracerG:['İz maddesi','Tracer'],pIncendiaryG:['Yakıcı madde','Incendiary'],pPowderG:['Barut','Powder'],pPrimerPer1000:['Kapsül (1.000 adet fiyatı)','Primer (price per 1,000)'],
 tCaseCup:['Kovan kap takımı','Case cup tooling'],tCaseForm:['Kovan şekillendirme','Case forming'],tBulletCup:['Gömlek kap takımı','Jacket cup tooling'],tBulletForm:['Çekirdek şekillendirme','Bullet forming'],tLoading:['Dolum takımı','Loading tooling'],
 repT:['Maliyet raporu','Cost report'],poT:['Satınalma','Purchasing'],prevPdf:['PDF önizleme','PDF preview'],printPdf:['PDF / Yazdır','PDF / Print'],close:['Kapat','Close'],repNote:['Rapor iki sayfadır: sonuçlar ve girdi/varsayımlar.','Two pages: results and inputs/assumptions.'],
 perWeek:['Hafta','Week'],perMonth:['Ay','Month'],per3m:['3 ay','3 mo'],per6m:['6 ay','6 mo'],perYear:['Yıl','Year'],poQty:['Sipariş adedi (0 = kapasiteden)','Round quantity (0 = from capacity)'],poSafe:['Emniyet payı','Safety margin'],poBy:['İstenen teslim tarihi','Need-by date'],poStock:['Eldeki stok','Stock on hand'],poShare:['Metni paylaş','Share text'],
 poItem:['Kalem','Item'],poGross:['İhtiyaç','Need'],poOrder:['Sipariş','Order'],poPrice:['Birim fiyat','Unit price'],poAmt:['Tutar','Amount'],poOrderBy:['Son sipariş','Order by'],poTotal:['Toplam satınalma','Total purchase'],poCat1:['Metal ve yarı mamul','Metals and semi-finished'],poCat2:['Sarf malzeme','Consumables'],
 poStrip:['şerit','strip'],poCup:['hazır kap','ready cup'],poTitle:['Satınalma talep formu','Purchase requisition'],poNo:['Talep no','Request no'],poCart:['Kalibre / tip','Caliber / type'],poPeriod:['Dönem','Period'],poRounds:['Adet','Rounds'],poPrep:['Hazırlayan','Prepared by'],poAppr:['Onaylayan','Approved by'],poBuy:['Satınalma','Purchasing'],poFine:['Birim fiyatlar girdiğiniz piyasa değerlerine göre tahmindir; sipariş öncesi tedarikçi teklifiyle doğrulanır.','Unit prices are estimates from your market inputs; confirm with supplier quotes before ordering.'],
 assump:['Girdiler ve varsayımlar','Inputs and assumptions'],srcs:['Kaynaklar','Sources'],rItem:['Kalem','Item'],rUnit:['1 adet','1 round'],rK:['1.000 adet','1,000 rds'],rShare:['Pay','Share'],rCap:['Kapasite ve malzeme','Capacity and material'],pKg:['kg','kg'],pPc:['adet','pcs'],noStock:['Seçili kapsamda stok girilecek kalem yok.','No items in scope.'],
 w_bm:['Çekirdek kütlesi şartnameden sapıyor','Bullet mass deviates from spec']
};
var S={lang:'tr',tab:'cost',sub:'price',osub:'rep',cal:'9x19',code:null,mat:{},ov:{},cur:'USD',unit:1,scn:[],cmp:[],po:{}};var PV=null;
function load(){try{var j=JSON.parse(localStorage.getItem(KEY)||'null');if(j)for(var k in j)S[k]=j[k]}catch(e){} S.po=Object.assign({per:'month',pcs:0,safe:5,by:'',stock:{}},S.po||{});if(!S.po.by){var dd=new Date();dd.setDate(dd.getDate()+60);S.po.by=dd.toISOString().slice(0,10)} if(['cost','items','inputs','output','cmp'].indexOf(S.tab)<0){S.sub=S.tab==='prod'?'prod':'price';S.tab=S.tab==='prod'||S.tab==='market'?'inputs':'cost'} if(['price','part','prod'].indexOf(S.sub)<0)S.sub='price';if(['rep','po'].indexOf(S.osub)<0)S.osub='rep';if(!HT.CAL[S.cal])S.cal='9x19'; if(!S.code||!HT.CAL[S.cal].variants.some(function(v){return v.code===S.code}))S.code=HT.CAL[S.cal].defaultVariant}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function t(k){var d=D[k];return d?d[S.lang==='en'?1:0]:k}
function TT(k,v){var m=HT.I18N[S.lang]||HT.I18N.tr,s=m[k]||k;if(v)for(var x in v)s=s.replace('{'+x+'}',v[x]);return s}
TT.num=function(n,d){return Number(n).toLocaleString(loc(),{minimumFractionDigits:d,maximumFractionDigits:d})};
TT.loc=function(){return loc()};
TT.money=function(usd,d){var m=matObj(),v=calc.toCurrency(usd,m),s=calc.symbol(m.currency);return (v<0?'\u2212':'')+s+TT.num(Math.abs(v),d==null?3:d)};
Object.defineProperty(TT,'lang',{get:function(){return S.lang}});
function nm(o){return o&&(o[S.lang]||o.tr)||''}
function matObj(){var m=Object.assign({},HT.MATERIALS,S.mat);m.currency=S.cur;return m}
function ovKey(){return S.cal+'|'+S.code}
function ovOf(){return S.ov[ovKey()]||{}}
function run(){return calc.calculate(matObj(),S.cal,S.code,ovOf())}
var loc=function(){return S.lang==='en'?'en-US':'tr-TR'};
function money(usd,dec){var m=matObj(),v=calc.toCurrency(usd,m),s=calc.symbol(m.currency);var d=dec==null?(Math.abs(v)<10?3:Math.abs(v)<1000?2:0):dec;return v.toLocaleString(loc(),{minimumFractionDigits:d,maximumFractionDigits:d})+' '+s}
function nf(v,d){return Number(v).toLocaleString(loc(),{maximumFractionDigits:d==null?0:d,minimumFractionDigits:d==null?0:d})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var IC={cost:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.5 0-2.5.8-2.5 2 0 3 5 1.5 5 4.200 0 1.200-1.100 2-2.500 2-1.100 0-2-.5-2.600-1.300M12 6.500V8M12 16v1.500"/>',items:'<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',inputs:'<path d="M3 17l5-6 4 3 8-9"/><path d="M15 5h5v5"/>',output:'<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z"/>',_prod:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',cmp:'<path d="M7 4v16M17 4v16M3 8l4-4 4 4M13 16l4 4 4-4"/>'};
function setHtml(id,h){var e=document.getElementById(id);if(e)e.innerHTML=h}
function chips(res){var o=['case','bullet','powder','primer'],sc=res.scope;return '<div class="chips">'+o.map(function(k){return '<button data-scope="'+k+'" class="'+(sc[k]?'on':'')+'">'+t(k)+'</button>'}).join('')+'</div>'}

function topBar(res){
 return '<div class="top"><div style="min-width:0"><div class="brand"><b>HİDROTİM</b> MALİYET</div><div class="live num" id="topLive">'+liveTxt(res)+'</div></div>'+
 '<div style="display:flex;gap:6px;flex:none"><div class="seg" id="curSeg">'+['USD','EUR','TRY'].map(function(c){return '<button data-cur="'+c+'" class="'+(S.cur===c?'on':'')+'">'+c+'</button>'}).join('')+'</div><div class="seg"><button data-lang="tr" class="'+(S.lang==='tr'?'on':'')+'">TR</button><button data-lang="en" class="'+(S.lang==='en'?'on':'')+'">EN</button></div></div></div>';
}
function liveTxt(res){return money(res.u.total)+' <small>'+esc(res.cal.short||res.cal.name)+' · '+esc(res.v.code)+'</small>'}
function tabBar(){var T=['cost','items','inputs','output','cmp'];return '<div class="tabs">'+T.map(function(k){return '<button data-tab="'+k+'" class="'+(S.tab===k?'on':'')+'"><svg viewBox="0 0 24 24">'+IC[k]+'</svg>'+t(k)+'</button>'}).join('')+'</div>'}

function calPicker(){
 var h='<div class="cals" id="cals">'+HT.ORDER.map(function(id){var c=HT.CAL[id];var mini='';try{mini=HT.art.mini(id,c.defaultVariant,100,26)}catch(e){}return '<button class="cal '+(id===S.cal?'on':'')+'" data-cal="'+id+'"><span class="m">'+mini+'</span><b>'+esc(c.name)+'</b><small>'+c.variants.length+' '+(S.lang==='en'?'variants':'tip')+'</small></button>'}).join('')+'</div>';
 var c=HT.CAL[S.cal];
 if(c.variants.length>1)h+='<div class="vars">'+c.variants.map(function(v){return '<button data-code="'+esc(v.code)+'" class="'+(v.code===S.code?'on':'')+'">'+esc(v.code)+'</button>'}).join('')+'</div>';
 return h;
}
function vCost(res){
 var u=res.u,tot=u.total||1,pc=[['case',u.caseTotal,'var(--case)'],['bullet',u.bulletTotal,'var(--bul)'],['load',u.loadTotal,'var(--load)']];
 var h=calPicker();
 h+='<div class="card hero"><div class="sub" style="margin:0 0 8px">'+esc(res.cal.name)+' · '+esc(nm(res.v.name))+'</div><div class="big num" id="heroBig">'+money(u.total)+'</div><div class="sub">'+t('unitCost')+'</div>'+
  '<div class="stack">'+pc.map(function(p){return '<i style="width:'+(p[1]/tot*100).toFixed(2)+'%;background:'+p[2]+'"></i>'}).join('')+'</div>'+
  '<div class="leg">'+pc.map(function(p){return '<span style="--c:'+p[2]+'">'+t(p[0])+' '+(p[1]/tot*100).toFixed(0)+'%</span>'}).join('')+'</div>'+
  '<div class="k"><div><b class="num">'+money(res.per1000.total,0)+'</b>'+t('per1000')+'</div><div><b class="num">'+money(res.annual.total,0)+'</b>'+t('annual')+'</div></div></div>';
 h+='<div class="card"><h3>'+t('scope')+'</h3>'+chips(res)+'<div class="lead" style="padding:10px 0 0;font-size:12px">'+t('scopeNote')+'</div></div>';
 var cut='';try{cut=HT.art.cutaway(res,TT).svg}catch(e){}
 if(cut)h+='<div class="card"><h3>'+t('cut')+'</h3><div class="cut">'+cut+'</div></div>';
 h+='<div class="card"><h3>'+t('annual')+'</h3><div class="row"><span>'+t('annualPcs')+'</span><b class="num">'+nf(res.annual.pcs)+'</b></div><div class="row"><span>'+t('annualCost')+'</span><b class="num">'+money(res.annual.total,0)+'</b></div></div>';
 h+='<div class="card"><h3>'+t('audit')+'</h3><div class="row"><span>'+(res.audit.allOk?t('auditOk'):t('auditBad'))+'</span><b class="'+(res.audit.allOk?'ok':'up')+'">'+(res.audit.allOk?'✓':'!')+'</b></div>'+
  res.warnings.map(function(w){return '<div class="warn">'+esc(TT(w.k,w))+'</div>'}).join('')+'</div>';
 return h;
}
function vItems(res){
 var u=res.u,f=S.unit,sc=res.scope,v=res.v;
 function r(l,x,cls){return x?'<div class="row sm"><span>'+l+'</span><b class="num '+(cls||'')+'">'+(cls==='neg'?'−':'')+money(Math.abs(x)*f)+'</b></div>':''}
 function sec(nameK,total,body){var p=u.total?total/u.total*100:0;return '<div class="card"><div class="item" style="padding-top:0"><div class="h"><span>'+t(nameK)+'</span><b class="num">'+money(total*f)+'</b></div><div class="bar"><i style="width:'+p.toFixed(1)+'%"></i></div><div class="h" style="margin-top:6px"><em>%'+p.toFixed(1)+' '+t('shr')+'</em></div></div>'+body+'</div>'}
 var h='<h1>'+t('items')+'</h1><div class="lead">'+esc(res.cal.name+' · '+v.code)+'</div><div style="padding:12px 16px 0"><div class="seg"><button data-unit="1" class="'+(f===1?'on':'')+'">'+t('unit1')+'</button><button data-unit="1000" class="'+(f===1000?'on':'')+'">'+t('unit1k')+'</button></div></div>';
 if(sc.case)h+=sec('case',u.caseTotal,r(t('gross'),u.caseGross)+r(t('credit'),u.caseCredit,'neg')+r(t('tools'),u.caseTool));
 if(sc.bullet)h+=sec('bullet',u.bulletTotal,r(v.solidBrass?t('solid'):t('jacket'),u.jacketGross)+r(v.tungsten?t('tung'):t('steel'),u.steelGross)+r(t('lead'),u.leadGross)+r(t('pyro'),u.pyro)+r(t('credit'),u.bulletCredit,'neg')+r(t('tools'),u.bulletTool));
 if(sc.powder||sc.primer)h+=sec('load',u.loadTotal,r(t('powder'),u.powder)+r(t('primer'),u.primer)+r(t('tools'),u.loadTool));
 h+='<div class="card"><div class="row"><span><b>'+t('total')+'</b></span><b class="num" style="font-size:22px">'+money(u.total*f)+'</b></div></div>';
 return h;
}
var MC=[['lmeCopper','lmeCu',6000,20000,10,'$/t'],['lmeZinc','lmeZn',1500,6000,10,'$/t'],['lmeLead','lmePb',1000,4000,10,'$/t'],['stripMS70Premium','p70',0,4000,25,'$/t'],['stripMS90Premium','p90',0,4000,25,'$/t'],['cupMS70Premium','c70',0,8000,50,'$/t'],['cupMS90Premium','c90',0,8000,50,'$/t'],['steelPrice','stl',500,8000,50,'$/t'],['tungstenPrice','tgs',20000,90000,500,'$/t'],['powderPrice','pow',5,60,0.5,'$/kg'],['tracerPrice','trc',5,80,0.5,'$/kg'],['incendiaryPrice','inc',5,80,0.5,'$/kg'],['scrapRecoveryPct','rec',0,95,1,'%']];
function ctl(g,k,lab,lo,hi,st,val,unit,dec){dec=dec||0;var sh=+(+val).toFixed(Math.max(dec,2));return '<div class="ctl"><div class="h"><span>'+lab+'</span><span class="nw"><input class="nin num" type="number" inputmode="decimal" step="any" data-g="'+g+'" data-k="'+k+'" value="'+sh+'"><small>'+unit+'</small></span></div><input type="range" data-g="'+g+'" data-k="'+k+'" min="'+lo+'" max="'+Math.max(hi,val)+'" step="'+st+'" value="'+val+'"></div>'}
function liveBox(res){return '<div class="row"><span>'+t('unitCost')+'</span><b class="num" style="font-size:20px;color:var(--or)">'+money(res.u.total)+'</b></div><div class="row sm"><span>'+t('per1000')+'</span><b class="num">'+money(res.per1000.total,0)+'</b></div><div class="row sm"><span>'+t('annualCost')+'</span><b class="num">'+money(res.annual.total,0)+'</b></div>'}
function priceBody(res){
 var m=matObj();
 var h='<div style="padding:12px 16px 0"><div class="chips">'+Object.keys(HT.PRESETS).map(function(k){return '<button data-preset="'+k+'">'+k+'</button>'}).join('')+'</div></div>';
 h+='<div class="card"><h3>'+t('supply')+'</h3><div class="seg"><button data-supply="strip" class="'+(m.supplyMode==='strip'?'on':'')+'">'+t('strip')+'</button><button data-supply="cup" class="'+(m.supplyMode==='cup'?'on':'')+'">'+t('cup')+'</button></div></div>';
 h+='<div class="card">'+MC.map(function(c){return ctl('m',c[0],t(c[1]),c[2],c[3],c[4],m[c[0]],c[5],c[4]<1?1:0)}).join('')+'</div>';
 if(m.currency!=='USD')h+='<div class="card"><h3>'+t('fx')+'</h3>'+ctl('m','fxEUR',t('fxEur'),0.5,1.5,0.001,m.fxEUR,'',3)+ctl('m','fxTRY',t('fxTry'),20,100,0.1,m.fxTRY,'',1)+'</div>';
 return h;
}
function prodBody(res){
 var p=res.p,a=res.annual;
 var h='';
 h+='<div class="card">'+ctl('o','ppm',t('ppm'),1,Math.max(60,Math.ceil(p.ppm*3/10)*10),1,p.ppm,'')+ctl('o','shiftHours',t('sh'),1,12,0.5,p.shiftHours,'',1)+ctl('o','shiftsPerDay',t('spd'),1,3,1,p.shiftsPerDay,'')+ctl('o','workingDays',t('wd'),50,365,1,p.workingDays,'')+ctl('o','oeePct',t('oee'),10,100,1,p.oeePct,'%')+'</div>';
 h+='<div class="card" id="capBox">'+capBox(res)+'</div>';
 return h;
}
function capBox(res){var a=res.annual;function r(l,v,d){return '<div class="row"><span>'+l+'</span><b class="num">'+nf(v,d)+'</b></div>'}
 return '<h3>'+t('annual')+'</h3>'+r(t('netH'),a.netPerHour)+r(t('netD'),a.netPerDay)+r(t('annualPcs'),a.pcs)+'<h3 style="margin-top:14px">'+t('tonnes')+'</h3>'+r(t('ms70'),a.ms70Tonnes,1)+(a.ms90Tonnes?r(t('ms90'),a.ms90Tonnes,1):'')+(a.steelTonnes?r(t('stlT'),a.steelTonnes,1):'')+r(t('pbT'),a.leadTonnes,1)+r(t('powT'),a.powderTonnes,1)+r(t('scrapT'),a.scrapTonnes,1)}
function snapshot(){var res=run();return{id:Date.now(),name:res.cal.name+' · '+res.v.code,t:new Date().toLocaleString(loc(),{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}),cal:S.cal,code:S.code,mat:JSON.parse(JSON.stringify(S.mat)),ov:JSON.parse(JSON.stringify(ovOf())),cur:S.cur,unit:res.u.total,k:res.per1000.total,ann:res.annual.total,pcs:res.annual.pcs}}
function vCmp(res){
 var h='<h1>'+t('cmp')+'</h1><div class="lead">'+t('saved')+'</div><div style="padding:12px 16px 0"><button class="btn" data-save="1" style="margin-top:0">'+t('save')+'</button><button class="btn g" data-share="1">'+t('share')+'</button></div>';
 if(!S.scn.length)h+='<div class="card"><div class="lead" style="padding:0">'+t('none')+'</div></div>';
 else{h+='<div class="card">'+S.scn.map(function(s){var on=S.cmp.indexOf(s.id)>=0;return '<div class="sc"><button class="sel '+(on?'on':'')+'" data-sel="'+s.id+'">'+(on?'✓':'')+'</button><div class="n"><b>'+esc(s.name)+'</b><small>'+esc(s.t)+'</small></div><b class="num">'+money(s.unit)+'</b><button data-del="'+s.id+'" style="color:var(--sub);font-size:20px;padding:0 4px">×</button></div>'}).join('')+'</div>';
  if(S.cmp.length===2){var a=S.scn.filter(function(x){return x.id===S.cmp[0]})[0],b=S.scn.filter(function(x){return x.id===S.cmp[1]})[0];if(a&&b){
   function dr(l,x,y,d){var df=y-x,p=x?df/x*100:0;return '<div class="row"><span>'+l+'</span><b class="num d '+(df>0?'up':df<0?'dn':'')+'">'+(df>0?'+':df<0?'−':'')+money(Math.abs(df),d)+' ('+(p>0?'+':'')+p.toFixed(1)+'%)</b></div>'}
   h+='<div class="card"><h3>'+t('diff')+'</h3><div class="row sm"><span>'+esc(a.name)+'</span><b>A</b></div><div class="row sm"><span>'+esc(b.name)+'</span><b>B</b></div>'+dr(t('unitCost'),a.unit,b.unit)+dr(t('per1000'),a.k,b.k,0)+dr(t('annualCost'),a.ann,b.ann,0)+'</div>'}}
  else h+='<div class="lead" style="padding:12px 24px 0;font-size:12px">'+t('pick2')+'</div>'}
 return h;
}
function subSeg(cur,attr,list){return '<div style="padding:12px 16px 0"><div class="seg">'+list.map(function(x){return '<button data-'+attr+'="'+x[0]+'" class="'+(cur===x[0]?'on':'')+'">'+t(x[1])+'</button>'}).join('')+'</div></div>'}
function partBody(res){
 var p=res.p,sc=res.scope,v=res.v,h='';
 function g(k,lab,lo,hi,st,unit,dec){return ctl('o',k,t(lab),lo,hi,st,p[k],unit,dec)}
 function gt(k,lab){return ctl('t',k,t(lab),0,100,0.5,p.tools[k],'%',1)}
 if(sc.case)h+='<div class="card"><h3>'+t('grpCase')+'</h3>'+g('caseCupG','pCaseCupG',1,60,0.1,'g',2)+g('caseCupScrapPct','pCaseCupScrapPct',0,60,0.5,'%',1)+g('caseDrawScrapPct','pCaseDrawScrapPct',0,30,0.1,'%',1)+'</div>';
 if(sc.bullet)h+='<div class="card"><h3>'+t('grpBullet')+'</h3>'+g('bulletCupG','pBulletCupG',0,100,0.1,'g',2)+g('bulletCupScrapPct','pBulletCupScrapPct',0,60,0.5,'%',1)+g('bulletDrawScrapPct','pBulletDrawScrapPct',0,30,0.1,'%',1)+g('steelG','pSteelG',0,80,0.1,'g',2)+g('steelScrapPct','pSteelScrapPct',0,40,0.5,'%',1)+g('leadG','pLeadG',0,80,0.1,'g',2)+g('leadScrapPct','pLeadScrapPct',0,40,0.5,'%',1)+g('tracerG','pTracerG',0,5,0.05,'g',2)+g('incendiaryG','pIncendiaryG',0,5,0.05,'g',2)+'</div>';
 if(sc.powder||sc.primer)h+='<div class="card"><h3>'+t('grpLoad')+'</h3>'+(sc.powder?g('powderG','pPowderG',0,30,0.05,'g',2):'')+(sc.primer?g('primerPer1000','pPrimerPer1000',0,400,1,'$',0):'')+'</div>';
 h+='<div class="card"><h3>'+t('grpTools')+'</h3>'+gt('caseCup','tCaseCup')+gt('caseForm','tCaseForm')+gt('bulletCup','tBulletCup')+gt('bulletForm','tBulletForm')+gt('loading','tLoading')+'</div>';
 return h;
}
function vInputs(res){
 var h='<h1>'+t('inputs')+'</h1><div class="lead">'+esc(res.cal.name+' · '+res.v.code)+'</div>'+subSeg(S.sub,'sub',[['price','subPrice'],['part','subPart'],['prod','subProd']]);
 h+='<div style="padding:12px 16px 0"><div class="card" id="liveBox" style="position:sticky;top:64px;z-index:5;margin:0">'+liveBox(res)+'</div></div>';
 h+=S.sub==='part'?partBody(res):S.sub==='prod'?prodBody(res):priceBody(res);
 h+='<div style="padding:12px 16px 0"><button class="btn g" data-resetov="1">'+t('reset')+'</button></div>';
 return h;
}
/* ---- report ---- */
function cc(x){return money(x)}
function reportHtml(res){
 var u=res.u,p=res.p,m=matObj(),a=res.annual,d=new Date().toLocaleDateString(loc()),f=S.unit;
 function tr(l,x,cls){return x?'<tr><td>'+l+'</td><td class="n">'+money(Math.abs(x)*(cls==='neg'?-1:1))+'</td><td class="n">'+money(Math.abs(x)*1000*(cls==='neg'?-1:1),2)+'</td><td class="n">'+(u.total?(Math.abs(x)/u.total*100).toFixed(1):'0')+'%</td></tr>':''}
 var sc=res.scope,v=res.v;
 var rows=(sc.case?tr(t('case')+' · '+t('gross'),u.caseGross)+tr(t('credit'),u.caseCredit,'neg')+tr(t('tools'),u.caseTool):'')+
  (sc.bullet?tr(v.solidBrass?t('solid'):t('jacket'),u.jacketGross)+tr(v.tungsten?t('tung'):t('steel'),u.steelGross)+tr(t('lead'),u.leadGross)+tr(t('pyro'),u.pyro)+tr(t('credit'),u.bulletCredit,'neg')+tr(t('tools')+' ('+t('bullet')+')',u.bulletTool):'')+
  (sc.powder?tr(t('powder'),u.powder):'')+(sc.primer?tr(t('primer'),u.primer):'')+((sc.powder||sc.primer)?tr(t('tools')+' ('+t('load')+')',u.loadTool):'');
 var cut='';try{cut=HT.art.cutaway(res,TT).svg}catch(e){}
 function kv(l,x){return '<tr><td>'+l+'</td><td class="n">'+x+'</td></tr>'}
 var mats=MC.map(function(c){return kv(t(c[1]),nf(m[c[0]],c[4]<1?1:0)+' '+c[5])}).join('');
 var par=kv(t('pCaseCupG'),nf(p.caseCupG,2)+' g')+kv(t('pCaseCupScrapPct'),nf(p.caseCupScrapPct,1)+' %')+kv(t('pCaseDrawScrapPct'),nf(p.caseDrawScrapPct,1)+' %')+kv(t('pBulletCupG'),nf(p.bulletCupG,2)+' g')+kv(t('pSteelG'),nf(p.steelG,2)+' g')+kv(t('pLeadG'),nf(p.leadG,2)+' g')+kv(t('pPowderG'),nf(p.powderG,2)+' g')+kv(t('pPrimerPer1000'),money(p.primerPer1000,2))+
  kv(t('ppm'),nf(p.ppm)+'')+kv(t('sh'),nf(p.shiftHours,1))+kv(t('spd'),nf(p.shiftsPerDay))+kv(t('annualPcs'),nf(a.pcs));
 var h='<section class="pg"><header><div><b class="lg">HİDROTİM</b><small>'+t('repT')+'</small></div><div class="rm">'+d+'<br>'+esc(res.cal.name+' · '+v.code)+'</div></header>'+
  '<div class="big2">'+money(u.total)+'</div><div class="sb">'+t('unitCost')+' · '+esc(nm(v.name))+'</div>'+
  '<div class="kk"><div><b>'+money(res.per1000.total,0)+'</b>'+t('per1000')+'</div><div><b>'+money(a.total,0)+'</b>'+t('annual')+'</div><div><b>'+nf(a.pcs)+'</b>'+t('annualPcs')+'</div></div>'+
  '<h4>'+t('items')+'</h4><table><thead><tr><th>'+t('rItem')+'</th><th>'+t('rUnit')+'</th><th>'+t('rK')+'</th><th>'+t('rShare')+'</th></tr></thead><tbody>'+rows+'<tr class="tt"><td>'+t('total')+'</td><td class="n">'+money(u.total)+'</td><td class="n">'+money(u.total*1000,2)+'</td><td class="n">100%</td></tr></tbody></table>'+
  '<footer>© Hidrotim · '+t('fine')+'</footer></section>'+
  '<section class="pg"><header><div><b class="lg">HİDROTİM</b><small>'+t('assump')+'</small></div><div class="rm">'+d+'</div></header>'+
  '<h4>'+t('subPrice')+'</h4><table><tbody>'+mats+kv(t('supply'),m.supplyMode==='strip'?t('strip'):t('cup'))+kv(t('cur'),m.currency)+'</tbody></table>'+
  '<h4>'+t('subPart')+' / '+t('subProd')+'</h4><table><tbody>'+par+'</tbody></table>'+
  '<h4>'+t('audit')+'</h4><p class="pt">'+(res.audit.allOk?t('auditOk'):t('auditBad'))+'</p>'+res.warnings.map(function(w){return '<p class="pt">! '+esc(TT(w.k,w))+'</p>'}).join('')+
  '<footer>© Hidrotim · '+t('fine')+'</footer></section>';
 return h;
}
/* ---- purchasing ---- */
var PER=[['week','perWeek',1/52],['month','perMonth',1/12],['q','per3m',1/4],['h','per6m',1/2],['year','perYear',1]];
function poBuild(res){
 var po=S.po,sc=res.scope,w=res.w,r=res.rates,mm=matObj(),p=res.p,a=res.annual,strip=res.flags.strip;
 var per=PER.filter(function(x){return x[0]===po.per})[0]||PER[1];
 var pcs=po.pcs>0?Math.round(po.pcs):Math.round(a.pcs*per[2]),safe=Math.max(0,+po.safe||0)/100,lines=[],sup=t(strip?'poStrip':'poCup');
 function line(key,cat,name,spec,per1,unit,price,pu,pack,lead){
  var gross=unit==='pcs'?pcs*per1:pcs*per1/1000;if(!(gross>0))return;
  var stock=Math.max(0,+po.stock[key]||0),net=Math.max(0,gross*(1+safe)-stock),packs=Math.ceil(net/pack-1e-9),qty=packs*pack,up=pu==='1000'||pu==='t'?price/1000:price;
  lines.push({key:key,cat:cat,name:name,spec:spec,unit:unit,gross:gross,stock:stock,net:net,pack:pack,qty:qty,price:up,amount:qty*up,lead:lead})}
 var jn=res.flags.solid?'CuZn30 (MS70)':'CuZn10 (MS90)';
 if(sc.case)line('case','m',t('case'),'CuZn30 (MS70) · '+sup,w.caseStripG,'kg',r.caseRate,'t',strip?500:250,strip?45:30);
 if(sc.bullet){line('jacket','m',t('jacket'),jn+' · '+sup,w.bStripG,'kg',r.bulletRate,'t',strip?500:250,strip?45:30);
  line('steel','m',res.v.tungsten?t('tung'):t('steel'),res.v.tungsten?'W-Fe':'St 1018 / 1050',w.steelInG,'kg',r.steelPrice,'t',1000,40);
  line('lead','m',t('lead'),'Pb-Sb 2-4%',w.leadInG,'kg',mm.lmeLead,'t',1000,14);
  line('tracer','c',t('pTracerG'),'',w.tracerG,'kg',mm.tracerPrice,'kg',5,30);
  line('inc','c',t('pIncendiaryG'),'',w.incendiaryG,'kg',mm.incendiaryPrice,'kg',5,30)}
 if(sc.powder)line('powder','c',t('powder'),'',w.powderG,'kg',mm.powderPrice,'kg',25,60);
 if(sc.primer)line('primer','c',t('primer'),res.cal.primerType?res.cal.primerType[S.lang]:'',1,'pcs',p.primerPer1000,'1000',5000,60);
 var nb=new Date(po.by+'T00:00:00'),tot=0;lines.forEach(function(l){var d=new Date(nb);d.setDate(d.getDate()-l.lead);l.by=isNaN(d)?'':d.toLocaleDateString(loc());tot+=l.amount});
 return{lines:lines,total:tot,pcs:pcs,per:per};
}
function poNo(res){var d=new Date(),z=function(n){return n<10?'0'+n:n};return 'HT-PO-'+d.getFullYear()+z(d.getMonth()+1)+z(d.getDate())+'-'+String(res.cal.short||res.cal.name).replace(/[^A-Za-z0-9]/g,'').slice(0,6).toUpperCase()}
function qf(l,v){return nf(v,l.unit==='pcs'?0:(v<100?1:0))+' '+l.unit}
function poHtml(res){
 var o=poBuild(res),d=new Date().toLocaleDateString(loc());
 function blk(c,title){var ls=o.lines.filter(function(l){return l.cat===c});if(!ls.length)return '';var s=0;ls.forEach(function(l){s+=l.amount});
  return '<h4>'+t(title)+'</h4><table class="po"><thead><tr><th>'+t('poItem')+'</th><th>'+t('poGross')+'</th><th>'+t('poOrder')+'</th><th>'+t('poPrice')+'</th><th>'+t('poAmt')+'</th><th>'+t('poOrderBy')+'</th></tr></thead><tbody>'+
  ls.map(function(l){return '<tr><td>'+esc(l.name)+(l.spec?'<small>'+esc(l.spec)+'</small>':'')+'</td><td class="n">'+qf(l,l.gross)+(l.stock?'<small>−'+qf(l,l.stock)+'</small>':'')+'</td><td class="n"><b>'+qf(l,l.qty)+'</b><small>'+nf(l.pack)+' '+l.unit+'</small></td><td class="n">'+money(l.price,3)+'/'+l.unit+'</td><td class="n">'+money(l.amount,0)+'</td><td class="n">'+l.by+'</td></tr>'}).join('')+
  '<tr class="tt"><td colspan="4"></td><td class="n">'+money(s,0)+'</td><td></td></tr></tbody></table>'}
 return '<section class="pg"><header><div><b class="lg">HİDROTİM</b><small>'+t('poTitle')+'</small></div><div class="rm">'+d+'<br>'+t('poNo')+': '+poNo(res)+'</div></header>'+
  '<div class="kk"><div><b>'+esc(res.cal.name+' / '+res.v.code)+'</b>'+t('poCart')+'</div><div><b>'+t(o.per[1])+(S.po.pcs>0?' *':'')+'</b>'+t('poPeriod')+'</div><div><b>'+nf(o.pcs)+'</b>'+t('poRounds')+'</div></div>'+
  (o.lines.length?blk('m','poCat1')+blk('c','poCat2')+'<div class="gt"><span>'+t('poTotal')+'</span><b>'+money(o.total,0)+'</b></div>':'<p class="pt">'+t('noStock')+'</p>')+
  '<div class="sg"><div>'+t('poPrep')+'</div><div>'+t('poBuy')+'</div><div>'+t('poAppr')+'</div></div><footer>© Hidrotim · '+t('poFine')+'</footer></section>';
}
function poText(res){var o=poBuild(res);return t('poTitle')+' '+poNo(res)+'\n'+res.cal.name+' / '+res.v.code+' · '+nf(o.pcs)+'\n'+o.lines.map(function(l){return '- '+l.name+': '+qf(l,l.qty)+' · '+money(l.amount,0)+' · '+l.by}).join('\n')+'\n'+t('poTotal')+': '+money(o.total,0)}
function poCtl(res){
 var po=S.po,o=poBuild(res);
 var h='<div class="card"><h3>'+t('poT')+'</h3><div class="seg" style="display:flex;overflow-x:auto">'+PER.map(function(x){return '<button data-per="'+x[0]+'" class="'+(po.per===x[0]?'on':'')+'">'+t(x[1])+'</button>'}).join('')+'</div>'+
  '<div class="ctl"><div class="h"><span>'+t('poQty')+'</span><span class="nw"><input class="nin num" type="number" inputmode="numeric" min="0" data-po="pcs" value="'+(po.pcs||0)+'"></span></div></div>'+
  '<div class="ctl"><div class="h"><span>'+t('poSafe')+'</span><span class="nw"><input class="nin num" type="number" inputmode="decimal" min="0" data-po="safe" value="'+po.safe+'"><small>%</small></span></div></div>'+
  '<div class="ctl"><div class="h"><span>'+t('poBy')+'</span><span class="nw"><input class="nin" style="width:140px;text-align:right" type="date" data-po="by" value="'+po.by+'"></span></div></div></div>';
 h+='<div class="card"><h3>'+t('poStock')+'</h3>'+o.lines.map(function(l){return '<div class="ctl"><div class="h"><span>'+esc(l.name)+'</span><span class="nw"><input class="nin num" type="number" inputmode="decimal" min="0" data-po="stock" data-key="'+l.key+'" value="'+(S.po.stock[l.key]||0)+'"><small>'+l.unit+'</small></span></div></div>'}).join('')+'</div>';
 return h;
}
function vOutput(res){
 var h='<h1>'+t('output')+'</h1><div class="lead">'+esc(res.cal.name+' · '+res.v.code)+'</div>'+subSeg(S.osub,'osub',[['rep','repT'],['po','poT']]);
 if(S.osub==='po'){
  h+='<div id="poCtl">'+poCtl(res)+'</div><div class="card" id="poSum">'+poSum(res)+'</div>';
  h+='<div style="padding:12px 16px 0"><button class="btn" data-preview="po">'+t('prevPdf')+'</button><button class="btn g" data-poshare="1">'+t('poShare')+'</button></div>';
 }else{
  h+='<div class="card"><div class="row"><span>'+t('unitCost')+'</span><b class="num">'+money(res.u.total)+'</b></div><div class="row sm"><span>'+t('per1000')+'</span><b class="num">'+money(res.per1000.total,0)+'</b></div><div class="row sm"><span>'+t('annual')+'</span><b class="num">'+money(res.annual.total,0)+'</b></div><div class="lead" style="padding:8px 0 0;font-size:12px">'+t('repNote')+'</div></div>';
  h+='<div style="padding:12px 16px 0"><button class="btn" data-preview="rep">'+t('prevPdf')+'</button><button class="btn g" data-share="1">'+t('shr0')+'</button></div>';
 }
 return h;
}
function poSum(res){var o=poBuild(res);return '<div class="row"><span>'+t('poRounds')+'</span><b class="num">'+nf(o.pcs)+'</b></div>'+o.lines.map(function(l){return '<div class="row sm"><span>'+esc(l.name)+'</span><b class="num">'+qf(l,l.qty)+' · '+money(l.amount,0)+'</b></div>'}).join('')+'<div class="row"><span><b>'+t('poTotal')+'</b></span><b class="num" style="color:var(--or);font-size:18px">'+money(o.total,0)+'</b></div>'}
function openPreview(kind){
 PV=kind;var res=run(),el=document.getElementById('pv');if(!el){el=document.createElement('div');el.id='pv';document.body.appendChild(el)}
 el.innerHTML='<div class="pvbar"><button data-pvclose="1">'+t('close')+'</button><b>'+t('prevPdf')+'</b><button class="or" data-pvprint="1">'+t('printPdf')+'</button></div><div class="pvwrap" id="pvwrap"><div class="pvdoc" id="pvdoc">'+(kind==='po'?poHtml(res):reportHtml(res))+'</div></div>';
 el.className='on';document.body.classList.add('pvopen');fitPv();
}
function fitPv(){var w=document.getElementById('pvwrap'),d=document.getElementById('pvdoc');if(!w||!d)return;var s=Math.min(1,(w.clientWidth-16)/794);d.style.transform='scale('+s+')';d.style.transformOrigin='top left';d.style.width='794px';w.style.height='';var h=d.scrollHeight*s;d.parentNode.style.setProperty('--ph',h+'px')}
function closePreview(){var el=document.getElementById('pv');if(el){el.className='';el.innerHTML=''}document.body.classList.remove('pvopen');PV=null}
window.addEventListener('resize',fitPv);

var VIEW={cost:vCost,items:vItems,inputs:vInputs,output:vOutput,cmp:vCmp};
function render(keepScroll){
 var y=window.scrollY,res=run();
 var cs=document.getElementById('cals'),csl=cs?cs.scrollLeft:0;
 document.getElementById('app').innerHTML=topBar(res)+'<div id="view">'+VIEW[S.tab](res)+'</div><div class="fine">'+t('fine')+'</div>'+tabBar();
 var c2=document.getElementById('cals');if(c2){if(keepScroll)c2.scrollLeft=csl;else{var on=c2.querySelector('.on');if(on)c2.scrollLeft=on.offsetLeft-16}}
 if(keepScroll)window.scrollTo(0,y);else window.scrollTo(0,0);
 document.documentElement.lang=S.lang;
}
function liveUpdate(){var res=run();setHtml('topLive',liveTxt(res));setHtml('liveBox',liveBox(res));setHtml('capBox',capBox(res))}
function shareText(res){return TT('sumLine',{cal:res.cal.name,code:res.v.code,cart:money(res.u.total),c:money(res.u.caseTotal),b:money(res.u.bulletTotal),l:money(res.u.loadTotal),k:money(res.per1000.total,0),pcs:nf(res.annual.pcs),ann:money(res.annual.total,0)})}
document.addEventListener('input',function(e){var el=e.target;if(!el.dataset)return;
 if(el.dataset.po){var pk=el.dataset.po,pv=el.type==='date'?el.value:parseFloat(el.value);if(el.type!=='date'&&isNaN(pv))pv=0;if(pk==='stock')S.po.stock[el.dataset.key]=pv;else S.po[pk]=pv;save();var rs=run();setHtml('poSum',poSum(rs));return}
 if(!el.dataset.k)return;var v=parseFloat(el.value);if(isNaN(v))return;var g=el.dataset.g,k=el.dataset.k;
 if(g==='m')S.mat[k]=v;else{var key=ovKey(),o=S.ov[key]=S.ov[key]||{};if(g==='t'){o.tools=o.tools||{};o.tools[k]=v}else o[k]=v}
 var q=document.querySelectorAll('input[data-g="'+g+'"][data-k="'+k+'"]');for(var n=0;n<q.length;n++)if(q[n]!==el)q[n].value=el.type==='range'?(+v.toFixed(3)):q[n].value;
 if(el.type==='range'){var nn=document.querySelector('input.nin[data-g="'+g+'"][data-k="'+k+'"]');if(nn)nn.value=+v.toFixed(3)}else{var rg=document.querySelector('input[type=range][data-g="'+g+'"][data-k="'+k+'"]');if(rg){if(v>+rg.max)rg.max=v;rg.value=v}}
 liveUpdate();save()});
document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset;
 if(d.tab){S.tab=d.tab;save();render();return}
 if(d.cal){S.cal=d.cal;S.code=HT.CAL[d.cal].defaultVariant;save();render(true);return}
 if(d.code){S.code=d.code;save();render(true);return}
 if(d.cur){S.cur=d.cur;save();render(true);return}
 if(d.lang){S.lang=d.lang;save();render(true);return}
 if(d.unit){S.unit=+d.unit;save();render(true);return}
 if(d.scope){var sc=calc.scopeObj(S.mat.scope||HT.MATERIALS.scope);sc[d.scope]=!sc[d.scope];var arr=calc.SCOPE_KEYS.filter(function(k){return sc[k]});if(!arr.length)return;S.mat.scope=arr.join(',');save();render(true);return}
 if(d.preset){var p=HT.PRESETS[d.preset];if(p&&p.patch){Object.assign(S.mat,p.patch);save();render(true)}return}
 if(d.supply){S.mat.supplyMode=d.supply;save();render(true);return}
 if(d.resetov){delete S.ov[ovKey()];save();render(true);return}
 if(d.sub){S.sub=d.sub;save();render();return}
 if(d.osub){S.osub=d.osub;save();render();return}
 if(d.per){S.po.per=d.per;S.po.pcs=0;save();render(true);return}
 if(d.preview){openPreview(d.preview);return}
 if(d.pvclose){closePreview();return}
 if(d.pvprint){window.print();return}
 if(d.poshare){var pt=poText(run());if(navigator.share){navigator.share({title:'Hidrotim',text:pt}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(pt).then(function(){b.textContent=t('copied')})}return}
 if(d.save){S.scn.unshift(snapshot());S.scn=S.scn.slice(0,30);save();render(true);return}
 if(d.sel){var id=+d.sel,i=S.cmp.indexOf(id);if(i>=0)S.cmp.splice(i,1);else{S.cmp.push(id);if(S.cmp.length>2)S.cmp.shift()}save();render(true);return}
 if(d.del){var di=+d.del;S.scn=S.scn.filter(function(x){return x.id!==di});S.cmp=S.cmp.filter(function(x){return x!==di});save();render(true);return}
 if(d.share){var tx=shareText(run());if(navigator.share){navigator.share({title:'Hidrotim Maliyet',text:tx}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(tx).then(function(){b.textContent=t('copied')})}return}
});
load();render();
})();
