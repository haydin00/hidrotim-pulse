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
 w_bm:['Çekirdek kütlesi şartnameden sapıyor','Bullet mass deviates from spec']
};
var S={lang:'tr',tab:'cost',cal:'9x19',code:null,mat:{},ov:{},cur:'USD',unit:1,scn:[],cmp:[]};
function load(){try{var j=JSON.parse(localStorage.getItem(KEY)||'null');if(j)for(var k in j)S[k]=j[k]}catch(e){} if(!HT.CAL[S.cal])S.cal='9x19'; if(!S.code||!HT.CAL[S.cal].variants.some(function(v){return v.code===S.code}))S.code=HT.CAL[S.cal].defaultVariant}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function t(k){var d=D[k];return d?d[S.lang==='en'?1:0]:k}
function TT(k,v){var m=HT.I18N[S.lang]||HT.I18N.tr,s=m[k]||k;if(v)for(var x in v)s=s.replace('{'+x+'}',v[x]);return s}
TT.num=function(n,d){return Number(n).toLocaleString(loc(),{minimumFractionDigits:d,maximumFractionDigits:d})};
TT.loc=function(){return loc()};
TT.money=function(usd,d){var m=matObj(),v=calc.toCurrency(usd,m),s=calc.symbol(m.currency);return (v<0?'\u2212':'')+s+TT.num(Math.abs(v),d==null?3:d)};
Object.defineProperty(TT,'lang',{get:function(){return S.lang}});
function nm(o){return o&&(o[S.lang]||o.tr)||''}
function matObj(){var m=Object.assign({},HT.MATERIALS,S.mat);m.currency=S.cur;return m}
function ovOf(){return S.ov[S.cal]||{}}
function run(){return calc.calculate(matObj(),S.cal,S.code,ovOf())}
var loc=function(){return S.lang==='en'?'en-US':'tr-TR'};
function money(usd,dec){var m=matObj(),v=calc.toCurrency(usd,m),s=calc.symbol(m.currency);var d=dec==null?(Math.abs(v)<10?3:Math.abs(v)<1000?2:0):dec;return v.toLocaleString(loc(),{minimumFractionDigits:d,maximumFractionDigits:d})+' '+s}
function nf(v,d){return Number(v).toLocaleString(loc(),{maximumFractionDigits:d==null?0:d,minimumFractionDigits:d==null?0:d})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var IC={cost:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9.2c-.5-.8-1.4-1.2-2.5-1.2-1.5 0-2.5.8-2.5 2 0 3 5 1.5 5 4.200 0 1.200-1.100 2-2.500 2-1.100 0-2-.5-2.600-1.300M12 6.500V8M12 16v1.500"/>',items:'<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',market:'<path d="M3 17l5-6 4 3 8-9"/><path d="M15 5h5v5"/>',prod:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',cmp:'<path d="M7 4v16M17 4v16M3 8l4-4 4 4M13 16l4 4 4-4"/>'};
function setHtml(id,h){var e=document.getElementById(id);if(e)e.innerHTML=h}
function chips(res){var o=['case','bullet','powder','primer'],sc=res.scope;return '<div class="chips">'+o.map(function(k){return '<button data-scope="'+k+'" class="'+(sc[k]?'on':'')+'">'+t(k)+'</button>'}).join('')+'</div>'}

function topBar(res){
 return '<div class="top"><div style="min-width:0"><div class="brand"><b>HİDROTİM</b> MALİYET</div><div class="live num" id="topLive">'+liveTxt(res)+'</div></div>'+
 '<div style="display:flex;gap:6px;flex:none"><div class="seg" id="curSeg">'+['USD','EUR','TRY'].map(function(c){return '<button data-cur="'+c+'" class="'+(S.cur===c?'on':'')+'">'+c+'</button>'}).join('')+'</div><div class="seg"><button data-lang="tr" class="'+(S.lang==='tr'?'on':'')+'">TR</button><button data-lang="en" class="'+(S.lang==='en'?'on':'')+'">EN</button></div></div></div>';
}
function liveTxt(res){return money(res.u.total)+' <small>'+esc(res.cal.short||res.cal.name)+' · '+esc(res.v.code)+'</small>'}
function tabBar(){var T=['cost','items','market','prod','cmp'];return '<div class="tabs">'+T.map(function(k){return '<button data-tab="'+k+'" class="'+(S.tab===k?'on':'')+'"><svg viewBox="0 0 24 24">'+IC[k]+'</svg>'+t(k)+'</button>'}).join('')+'</div>'}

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
function ctl(g,k,lab,lo,hi,st,val,unit,dec){return '<div class="ctl"><div class="h"><span>'+lab+'</span><b class="num" id="v-'+g+'-'+k+'">'+nf(val,dec||0)+' <small style="display:inline">'+unit+'</small></b></div><input type="range" data-g="'+g+'" data-k="'+k+'" data-u="'+unit+'" data-d="'+(dec||0)+'" min="'+lo+'" max="'+hi+'" step="'+st+'" value="'+val+'"></div>'}
function liveBox(res){return '<div class="row"><span>'+t('unitCost')+'</span><b class="num" style="font-size:20px;color:var(--or)">'+money(res.u.total)+'</b></div><div class="row sm"><span>'+t('per1000')+'</span><b class="num">'+money(res.per1000.total,0)+'</b></div><div class="row sm"><span>'+t('annualCost')+'</span><b class="num">'+money(res.annual.total,0)+'</b></div>'}
function vMarket(res){
 var m=matObj();
 var h='<h1>'+t('market')+'</h1><div class="lead">'+t('preset')+'</div><div style="padding:12px 16px 0"><div class="chips">'+Object.keys(HT.PRESETS).map(function(k){return '<button data-preset="'+k+'">'+k+'</button>'}).join('')+'</div></div>';
 h+='<div class="card" id="liveBox" style="position:sticky;top:64px;z-index:5">'+liveBox(res)+'</div>';
 h+='<div class="card"><h3>'+t('supply')+'</h3><div class="seg"><button data-supply="strip" class="'+(m.supplyMode==='strip'?'on':'')+'">'+t('strip')+'</button><button data-supply="cup" class="'+(m.supplyMode==='cup'?'on':'')+'">'+t('cup')+'</button></div></div>';
 h+='<div class="card">'+MC.map(function(c){return ctl('m',c[0],t(c[1]),c[2],c[3],c[4],m[c[0]],c[5],c[4]<1?1:0)}).join('')+'</div>';
 if(m.currency!=='USD')h+='<div class="card"><h3>'+t('fx')+'</h3>'+ctl('m','fxEUR',t('fxEur'),0.5,1.5,0.001,m.fxEUR,'',3)+ctl('m','fxTRY',t('fxTry'),20,100,0.1,m.fxTRY,'',1)+'</div>';
 return h;
}
function vProd(res){
 var p=res.p,a=res.annual;
 var h='<h1>'+t('prod')+'</h1><div class="lead">'+esc(res.cal.name)+'</div>';
 h+='<div class="card" id="liveBox" style="position:sticky;top:64px;z-index:5">'+liveBox(res)+'</div>';
 h+='<div class="card">'+ctl('o','ppm',t('ppm'),1,Math.max(60,Math.ceil(p.ppm*3/10)*10),1,p.ppm,'')+ctl('o','shiftHours',t('sh'),1,12,0.5,p.shiftHours,'',1)+ctl('o','shiftsPerDay',t('spd'),1,3,1,p.shiftsPerDay,'')+ctl('o','workingDays',t('wd'),50,365,1,p.workingDays,'')+ctl('o','oeePct',t('oee'),10,100,1,p.oeePct,'%')+'<button class="btn g" data-resetov="1">'+t('reset')+'</button></div>';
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
var VIEW={cost:vCost,items:vItems,market:vMarket,prod:vProd,cmp:vCmp};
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
document.addEventListener('input',function(e){var el=e.target;if(!el.dataset||!el.dataset.k)return;var v=parseFloat(el.value),g=el.dataset.g,k=el.dataset.k;
 if(g==='m')S.mat[k]=v;else{var o=S.ov[S.cal]=S.ov[S.cal]||{};o[k]=v}
 var l=document.getElementById('v-'+g+'-'+k);if(l)l.innerHTML=nf(v,+el.dataset.d)+' <small style="display:inline">'+el.dataset.u+'</small>';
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
 if(d.resetov){delete S.ov[S.cal];save();render(true);return}
 if(d.save){S.scn.unshift(snapshot());S.scn=S.scn.slice(0,30);save();render(true);return}
 if(d.sel){var id=+d.sel,i=S.cmp.indexOf(id);if(i>=0)S.cmp.splice(i,1);else{S.cmp.push(id);if(S.cmp.length>2)S.cmp.shift()}save();render(true);return}
 if(d.del){var di=+d.del;S.scn=S.scn.filter(function(x){return x.id!==di});S.cmp=S.cmp.filter(function(x){return x!==di});save();render(true);return}
 if(d.share){var tx=shareText(run());if(navigator.share){navigator.share({title:'Hidrotim Maliyet',text:tx}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(tx).then(function(){b.textContent=t('copied')})}return}
});
load();render();
})();
