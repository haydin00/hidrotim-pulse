(()=>{
const INK='#1d1d1f',SUB='#6e6e73',OR='#ff6a14',ORT='#c2410c',GRN='#30d158',GRNT='#1a7f37',RED='#ff453a',REDT='#c62828',BLU='#0a84ff',AMB='#ff9f0a',AMBT='#b45309';
const $=s=>document.querySelector(s);
let S;
const KEY='hidrotim-pulse-v1';
const SB={url:'https://wqwgfqaduhpykhpeirnp.supabase.co',key:'sb_publishable_PjkJMIfxysy9XqniPt8mKQ_kEc76_Xe'};
function sbH(){return{apikey:SB.key,Authorization:'Bearer '+SB.key,'Content-Type':'application/json'}}
function qLoad(){try{return JSON.parse(localStorage.getItem(KEY+'-q'))||[]}catch(e){return[]}}
function qSave(q){try{localStorage.setItem(KEY+'-q',JSON.stringify(q))}catch(e){}}
async function flush(){
 let q=qLoad();const rest=[];
 for(const r of q){try{const x=await fetch(SB.url+'/rest/v1/pulse_stops',{method:'POST',headers:Object.assign({Prefer:'return=minimal'},sbH()),body:JSON.stringify(r)});if(!x.ok)rest.push(r)}catch(e){rest.push(r)}}
 qSave(rest);S.pending=rest.length;
 try{const x=await fetch(SB.url+'/rest/v1/pulse_stops?select=id&limit=1000',{headers:sbH()});if(x.ok){S.srv=(await x.json()).length}}catch(e){}
}
function load(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify({lang:S.lang,stops:S.stops,events:S.events,hist:S.batchHist,seq:S.seq}))}catch(e){}}
const pad=n=>String(n).padStart(2,'0');
const nowT=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
const nowTS=()=>{const d=new Date();return nowT()+':'+pad(d.getSeconds())};
const L=()=>S.lang;
const T=(tr,en)=>S.lang==='en'?en:tr;
const nf=n=>Math.round(n).toLocaleString(S.lang==='en'?'en-US':'tr-TR');
const d1=n=>(Math.round(n*10)/10).toFixed(1).replace('.',S.lang==='en'?'.':',');
function dur(sec){sec=Math.round(sec);if(sec<60)return sec+' '+T('sn','s');const m=Math.floor(sec/60),s=sec%60;return m+' '+T('dk','min')+(m<10&&s?' '+s+' '+T('sn','s'):'')}
const REASONS=[['feed',['Kovan bitti, besleme boş','Cases ran out, feed empty'],['Besleme boş','Feed empty']],['jam',['Ürün sıkıştı','Part jammed'],['Ürün sıkıştı','Part jammed']],['gen',['Jeneratör ya da bobin sorunu','Generator or coil problem'],['Jeneratör/bobin','Generator/coil']],['setup',['Ayar ya da değişim','Setup or changeover'],['Ayar/değişim','Setup/changeover']],['break',['Mola','Break'],['Mola','Break']]];
const rLong=k=>{const r=REASONS.find(x=>x[0]===k);return r?r[1][S.lang==='en'?1:0]:k};
const rShort=k=>{const r=REASONS.find(x=>x[0]===k);return r?r[2][S.lang==='en'?1:0]:k};
function init(){
 const sv=load()||{};
 S={lang:sv.lang||'tr',screen:'tezgah',mode:'run',count:3012,target:4000,batchNo:'P-4521',batchStartCount:0,acc:0,power:18.4,speed:36,
  hist:[],tick:0,toast:null,sheet:null,hourBase:572,todayBase:10012,loadedAt:Date.now(),
  seq:sv.seq||4522,batchHist:sv.hist||[['P-4520',4000,'07:30 – 09:40',3],['P-4519',3000,'06:00 – 07:23',3]],reasonSel:'feed',otherText:'Bobin değişimi için ustayı bekliyoruz',lastSaved:null,rej:3,mounted:false};
 for(let m=0;m<60;m++){let v=18.4+0.5*Math.sin(m*1.3);if(m>=11&&m<=13)v=14.1;if(m>=44&&m<=48)v=0.4;S.hist.push(v)}
 S.stops=sv.stops||[
  {t:'11:04',dur:240,key:null,guess:'feed',src:'op'},
  {t:'09:40',dur:480,key:'batch',src:'auto'},
  {t:'08:14',dur:1320,key:'fault',note:'jam',src:'plc'},
  {t:'07:23',dur:420,key:'batch',src:'auto'}];
 S.events=sv.events||[
  ['11:08',['Çalışmaya devam etti','Resumed running'],'','g'],['11:04',['Besleme durdu · 4 dk','Feed stopped · 4 min'],['neden bekliyor','reason pending'],'a'],['10:34',['Güç normale döndü','Power back to normal'],'18,3 kW','g'],['10:31',['Güç düştü · 14,1 kW · 3 dk','Power dropped · 14.1 kW · 3 min'],['uyarı gönderildi','alert sent'],'a'],['09:48',['P-4521 başladı','P-4521 started'],['hedef 4.000','target 4,000'],'b'],['09:40',['P-4520 bitti','P-4520 finished'],['4.000 adet','4,000 pcs'],'b'],['08:36',['Çalışmaya devam etti','Resumed running'],'','g'],['08:14',['Motor hatası · 22 dk','Motor fault · 22 min'],['PLC alarmı · neden: ürün sıkıştı','PLC alarm · reason: part jammed'],'r'],['07:30',['P-4520 başladı','P-4520 started'],['hedef 4.000','target 4,000'],'b']];
 S.open=null;S.disc=false;
}
function ev(tr,en,sub,c){S.events.unshift([nowT(),[tr,en],sub||'',c]);save()}
const ico={clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',card:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18"/>',bars:'<path d="M5 20V10M12 20V4M19 20v-7"/>',wifi:'<path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="1"/>',back:'<path d="M15 5l-7 7 7 7"/>',cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'};
const I=(n,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[n]}</svg>`;
const pill=(t,bg,fg)=>`<span style="display:inline-block;font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px;background:${bg};color:${fg};white-space:nowrap">${t}</span>`;
const top=(a,b)=>`<div style="display:flex;justify-content:space-between;align-items:baseline;padding:22px 20px 0"><div style="font-size:28px;font-weight:700;letter-spacing:-.02em">${a}</div><div style="font-size:12px;color:${SUB}">${b}</div></div>`;
const hero=(l,r,inner,col=INK)=>`<div style="margin:14px 16px 0;background:${col};border-radius:24px"><div style="display:flex;justify-content:space-between;align-items:center;padding:14px 18px;color:#fff;font-size:14px;font-weight:600"><span>${l}</span><span style="font-weight:500;font-size:13px;opacity:.9">${r}</span></div><div style="background:#fff;border-radius:24px">${inner}</div></div>`;
const card=(x,st='')=>`<div style="margin:12px 16px 0;background:#fff;border-radius:24px;${st}">${x}</div>`;
const dot=c=>`<span style="width:10px;height:10px;border-radius:50%;background:${c};display:inline-block;margin-right:8px"></span>`;
const row=(a,b,c=INK,first=false)=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;${first?'':'border-top:1px solid #f0f0f2;'}font-size:14px"><span style="color:${SUB}">${a}</span><span style="font-weight:700;color:${c}">${b}</span></div>`;
const mph=()=>{const si=stateInfo();return `<div class="mph"><div class="c"><span style="width:8px;height:8px;border-radius:50%;background:${si.col};display:inline-block"></span>${si.label}</div><div class="l"><div><div class="m">HD3040</div><div class="s">HİDROTİM DEFENCE · TZ-01</div></div><div class="s" style="text-align:right">${T('Canlı demo','Live demo')}</div></div></div>`};
const foot=()=>`<div style="text-align:center;font-size:12px;color:${SUB};margin:14px 0 0">${S.disc?T('veri eski · bağlantı yok','stale data · no link'):T('veri 1 sn önce · demo','data 1 s ago · demo')}</div>`;
const btn=(t,act,dark=true,st='')=>`<button data-act="${act}" class="press" style="display:flex;align-items:center;justify-content:center;height:52px;border-radius:16px;background:${dark?INK:'#e8e8ed'};color:${dark?'#fff':INK};font-size:16px;font-weight:600;${st}">${t}</button>`;
const back=to=>`<button data-go="${to}" aria-label="${T('Geri','Back')}" style="position:absolute;left:10px;top:calc(10px + env(safe-area-inset-top));width:44px;height:44px;display:flex;align-items:center;justify-content:center">${I('back',24)}</button>`;
const bar=(p,c=OR)=>`<div style="height:10px;border-radius:5px;background:#ececf0"><div style="width:${Math.min(100,p)}%;height:100%;border-radius:5px;background:${c}"></div></div>`;
// derived
const batchCount=()=>S.batchNo?Math.max(0,S.count-S.batchStartCount):0;
const delta=()=>S.count-3012;
const stopOpenSec=()=>S.open?(Date.now()-S.open.start)/1000:0;
function lossMap(){const m={};S.stops.forEach(s=>{const k=s.key==='batch'?'batch':s.key==='fault'?'fault':(s.key||s.guess||'feed');m[k]=(m[k]||0)+s.dur});if(S.open){const k=S.open.key==='fault'?'fault':'feed';m[k]=(m[k]||0)+stopOpenSec()}return m}
const lossName=k=>k==='other'?T('Diğer','Other'):k==='batch'?T('Parti değişimi','Batch changeover'):k==='fault'?T('Motor hatası','Motor fault'):rShort(k);
const lossCol=k=>k==='fault'?RED:k==='batch'?BLU:AMB;
function totals(){const run=16740+Math.max(0,(Date.now()-S.loadedAt)/1000-(S.open?stopOpenSec():0))*(S.mode==='run'||S.mode==='dip'?1:0);const st=Object.values(lossMap()).reduce((a,b)=>a+b,0);return{run,st,avail:run/(run+st)*100}}
function stateInfo(){
 if(S.mode==='fault')return{label:T('Alarm','Alarm'),col:RED,sub:T('İndüksiyon kapalı','Induction off'),hero:'#7a1d17'};
 if(S.mode==='feed')return{label:T('Durdu','Stopped'),col:AMB,sub:T('İndüksiyon kapalı','Induction off'),hero:INK};
 return{label:T('Çalışıyor','Running'),col:GRN,sub:T('İndüksiyon açık','Induction on'),hero:INK};
}
// screens
function tezgah(){
 const si=stateInfo(),bc=batchCount(),pct=bc/S.target*100,remain=Math.max(0,S.target-bc);
 const run=S.mode==='run'||S.mode==='dip';
 const fin=run&&S.batchNo?new Date(Date.now()+remain/ (S.speed/60)*1000):null;
 const finT=fin?pad(fin.getHours())+':'+pad(fin.getMinutes()):'—';
 const pend=S.stops.find(s=>s.key===null)||(S.open&&S.open.key===null?S.open:null);
 let inner;
 if(S.batchNo)inner=`<div style="padding:18px 20px 20px"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:12px;font-weight:600;color:${SUB};letter-spacing:.05em">${T('AĞIZ TAVLAMA','MOUTH ANNEALING')}</div><div style="font-size:19px;font-weight:700;margin-top:2px">${T('Parti','Batch')} ${S.batchNo}</div></div>${S.mode==='fault'?pill(T('Duraklatıldı','Paused'),'#ececf0',SUB):pill('%'.replace('%',T('%','')) + d1(pct)+(S.lang==='en'?'%':''),'#e8f7ed',GRNT)}</div><div style="margin-top:14px;font-size:60px;font-weight:700;letter-spacing:-.04em;line-height:1;${S.mode==='fault'?'color:#aeaeb2':''}">${nf(bc)}<span style="font-size:18px;color:${SUB};font-weight:500;letter-spacing:0"> / ${nf(S.target)} ${T('adet','pcs')}</span></div><div style="margin-top:16px">${bar(pct,S.mode==='fault'?'#c7c7cc':OR)}</div>${S.mode==='fault'?'':`<div style="display:flex;margin-top:18px;padding-top:16px;border-top:1px solid #f0f0f2"><div style="flex:1"><div style="font-size:12px;color:${SUB}">${T('Güç','Power')}</div><div style="font-size:19px;font-weight:700;margin-top:3px">${d1(S.power)} kW</div></div><div style="flex:1"><div style="font-size:12px;color:${SUB}">${T('Hız','Speed')}</div><div style="font-size:19px;font-weight:700;margin-top:3px">${Math.round(S.speed)} /${T('dk','min')}</div></div><div style="flex:1"><div style="font-size:12px;color:${SUB}">${T('Bitiş','Finish')}</div><div style="font-size:19px;font-weight:700;margin-top:3px">${finT}</div></div></div>`}</div>`;
 else inner=`<div style="padding:20px"><div style="border:2px dashed #c7c7cc;border-radius:18px;padding:18px"><div style="font-size:17px;font-weight:700">${T('Parti seçilmedi','No batch selected')}</div><div style="font-size:14px;color:${SUB};margin:6px 0 14px;line-height:1.45">${T('Sayaç çalışıyor ama bir partiye bağlı değil.','The counter is running but is not linked to a batch.')}</div>${btn(T('Parti seç','Choose batch'),'go:parti',true)}</div></div>`;
 let b=top('Hidrotim Pulse',nowTS())+mph()+hero(`<span>${dot(si.col)}TZ-01 · ${si.label}</span>`,si.sub,inner,si.hero);
 if(S.mode==='fault')b+=`<div style="margin:14px 16px 0;background:#fff;border-radius:24px;padding:18px;border:2px solid ${RED}"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:12px;font-weight:700;color:${REDT};letter-spacing:.04em">${T('MOTOR HATASI','MOTOR FAULT')}</div><div style="font-size:20px;font-weight:700">${dur(stopOpenSec())}</div></div><div style="font-size:17px;font-weight:600;margin-top:6px">${T('PLC alarmı','PLC alarm')} 17</div><div style="font-size:14px;color:${SUB};margin-top:4px;line-height:1.45">${T('Neden PLC’den otomatik alındı. Tezgah başında kontrol edin.','Reason taken from the PLC automatically. Check at the machine.')}</div></div>`;
 if(pend||S.mode==='feed'){const st=pend;const tm=S.open&&S.open.key===null?S.open.t:st.t;const du=S.open&&S.open.key===null?stopOpenSec():st.dur;
  b+=`<div style="margin:14px 16px 0;background:#fff;border-radius:24px;overflow:hidden"><button data-act="pend" class="press" style="display:flex;width:100%;justify-content:space-between;align-items:center;background:#fff1e3;padding:15px 18px;min-height:44px"><div><div style="font-size:12px;font-weight:700;color:${AMBT};letter-spacing:.04em">${T('NEDEN BEKLİYOR','WHY IT IS WAITING')}</div><div style="font-size:15px;font-weight:600;margin-top:3px">${tm} · ${T('Besleme durdu','Feed stopped')} · ${dur(du)}</div></div><div style="font-size:15px;font-weight:700;color:${ORT}">${T('Seç','Choose')} ›</div></button><div style="display:flex;justify-content:space-between;align-items:center;padding:15px 18px;font-size:14px"><span style="color:${SUB}">${T('Bugün · 06:00’dan beri','Today · since 06:00')}</span><span style="font-weight:700">${nf(S.todayBase+delta())} ${T('adet','pcs')} · ${Math.round(totals().avail)}%</span></div></div>`}
 else b+=`<div style="margin:14px 16px 0;background:#fff;border-radius:24px;padding:15px 18px;display:flex;justify-content:space-between;font-size:14px"><span style="color:${SUB}">${T('Bugün · 06:00’dan beri','Today · since 06:00')}</span><span style="font-weight:700">${nf(S.todayBase+delta())} ${T('adet','pcs')} · ${Math.round(totals().avail)}%</span></div>`;
 b+=card(`<div style="padding:4px 18px">${row(T('Bobinde ayrılan (bu parti)','Separated from coil (this batch)'),S.rej+' '+T('adet','pcs'),INK,true)}${row(T('Besleme','Feed'),S.mode==='feed'?T('Yok','None'):T('Var','Present'),S.mode==='feed'?AMBT:GRNT)}${row(T('Motor','Motor'),S.mode==='fault'?T('Hata','Fault'):T('Normal','Normal'),S.mode==='fault'?REDT:GRNT)}</div>`);
 return b+foot();
}
function powerChart(){
 const W=Math.min(340,(document.getElementById('app').clientWidth||390)-70),H=150,X=m=>30+m*(W-36)/59,Y=v=>10+(24-Math.min(24,v))/24*112;
 let s=`<rect x="30" y="${Y(20)}" width="${W-36}" height="${Y(17)-Y(20)}" fill="#e8f7ed"/>`;
 [0,10,20].forEach(v=>s+=`<line x1="30" y1="${Y(v)}" x2="${W-6}" y2="${Y(v)}" stroke="#e5e5ea"/><text x="0" y="${Y(v)+4}" font-size="11" fill="${SUB}">${v}</text>`);
 s+=`<polyline points="${S.hist.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
 let mi=-1,mv=99;S.hist.forEach((v,i)=>{if(v>5&&v<17&&v<mv){mv=v;mi=i}});
 if(mi>=0)s+=`<circle cx="${X(mi)}" cy="${Y(mv)}" r="4" fill="${AMB}"/><text x="${X(mi)}" y="${Y(mv)+18}" font-size="11" font-weight="600" fill="${AMBT}" text-anchor="middle">${d1(mv)} kW</text>`;
 const zi=S.hist.findIndex(v=>v<1);if(zi>=0)s+=`<circle cx="${X(zi+1)}" cy="${Y(S.hist[zi])}" r="4" fill="${OR}"/><text x="${Math.min(X(zi+1),W-24)}" y="${Y(S.hist[zi])-9}" font-size="11" font-weight="600" fill="${ORT}" text-anchor="middle">${T('durdu','stopped')}</text>`;
 s+=`<text x="30" y="${H-4}" font-size="11" fill="${SUB}">−60 ${T('dk','min')}</text><text x="${W-6}" y="${H-4}" font-size="11" fill="${SUB}" text-anchor="end">${T('şimdi','now')}</text>`;
 return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="margin-top:10px" role="img" aria-label="${T('Son 60 dakika güç grafiği','Power chart, last 60 minutes')}">${s}</svg>`;
}
function guc(){
 const ok=S.power>=17;
 const inner=`<div style="padding:18px 20px 14px"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:12px;font-weight:600;color:${SUB};letter-spacing:.05em">${T('ANLIK ÇIKIŞ','CURRENT OUTPUT')}</div><div style="font-size:46px;font-weight:700;letter-spacing:-.03em;line-height:1.05;margin-top:2px">${d1(S.power)} kW</div></div>${S.power<1?pill(T('Kapalı','Off'),'#ececf0',SUB):ok?pill(T('Normal aralıkta','In normal range'),'#e8f7ed',GRNT):pill(T('Düşük','Low'),'#fff1e3',AMBT)}</div>${powerChart()}<div style="display:flex;margin-top:12px;padding-top:14px;border-top:1px solid #f0f0f2"><div style="flex:1"><div style="font-size:12px;color:${SUB}">${T('Enerji bugün','Energy today')}</div><div style="font-size:19px;font-weight:700;margin-top:3px">${nf(86+delta()*0.0086)} kWh</div></div><div style="flex:1"><div style="font-size:12px;color:${SUB}">${T('Birim tüketim','Unit energy')}</div><div style="font-size:19px;font-weight:700;margin-top:3px">8${S.lang==='en'?'.':','}6 kWh <span style="font-size:12px;color:${SUB};font-weight:500">/ 1000</span></div></div></div></div>`;
 const on=S.power>1;
 let b=top(T('Güç ve bobin','Power and coil'),nowTS())+hero(`<span>${dot(on?GRN:'#c7c7cc')}${on?T('İndüksiyon Açık','Induction On'):T('İndüksiyon Kapalı','Induction Off')}</span>`,'',inner);
 b+=card(`<div style="padding:0 18px"><div style="display:flex;justify-content:space-between;padding:15px 0;font-size:14px"><span style="color:${SUB}">${T('Bobinde ayrılan (bu parti)','Separated from coil (this batch)')}</span><span style="font-weight:700">${S.rej} ${T('adet','pcs')}</span></div><div style="display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-top:1px solid #f0f0f2"><div><div style="font-size:15px;font-weight:600">${T('Güç uyarısı','Power alert')}</div><div style="font-size:12px;color:${SUB};margin-top:2px">${T('17 kW altı 2 dk sürerse bildir','Notify if below 17 kW for 2 min')}</div></div><div style="width:50px;height:30px;border-radius:15px;background:${GRN};position:relative"><div style="position:absolute;right:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff"></div></div></div></div>`);
 [[T('Bobin sıcaklığı','Coil temperature'),T('Pirometre eklenirse görünür','Shown if a pyrometer is added')],[T('Soğutma suyu akışı ve sıcaklığı','Cooling water flow and temperature'),T('Ek sensörle görünür','Shown with an extra sensor')]].forEach(x=>b+=`<div style="margin:10px 16px 0;border:1.5px dashed #c7c7cc;border-radius:24px;padding:13px 18px;display:flex;justify-content:space-between;align-items:center;gap:10px"><div><div style="font-size:15px;font-weight:700">${x[0]}</div><div style="font-size:12px;color:${SUB};margin-top:2px">${x[1]}</div></div>${pill(T('İsteğe bağlı','Optional'),'#ececf0',SUB)}</div>`);
 return b+foot();
}
function parti(){
 const bc=batchCount(),pct=bc/S.target*100;
 let inner;
 if(S.batchNo)inner=`<div style="padding:14px 20px"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:26px;font-weight:700;letter-spacing:-.02em">${S.batchNo}</div>${pill(T('Devam ediyor','In progress'),'#e8f7ed',GRNT)}</div><div style="margin-top:8px;font-size:44px;font-weight:700;letter-spacing:-.04em;line-height:1">${nf(bc)}<span style="font-size:18px;color:${SUB};font-weight:500;letter-spacing:0"> / ${nf(S.target)} ${T('adet','pcs')}</span></div><div style="margin-top:12px">${bar(pct)}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 14px;margin-top:12px;padding-top:12px;border-top:1px solid #f0f0f2"><div><div style="font-size:12px;color:${SUB}">${T('Başlangıç','Start')}</div><div style="font-size:17px;font-weight:700">${S.batchStartT||'09:48'}</div></div><div><div style="font-size:12px;color:${SUB}">${T('Bobinde ayrılan','Separated from coil')}</div><div style="font-size:17px;font-weight:700">${S.rej} ${T('adet','pcs')}</div></div><div><div style="font-size:12px;color:${SUB}">${T('İyi adet','Good pcs')}</div><div style="font-size:17px;font-weight:700">${nf(Math.max(0,bc-S.rej))}</div></div><div><div style="font-size:12px;color:${SUB}">${T('Kalan','Remaining')}</div><div style="font-size:17px;font-weight:700">${nf(Math.max(0,S.target-bc))}</div></div></div></div>`;
 else inner=`<div style="padding:20px"><div style="font-size:18px;font-weight:700">${T('Parti seçilmedi','No batch selected')}</div><div style="font-size:14px;color:${SUB};margin-top:6px">${T('Aşağıdan yeni partiyi başlatın.','Start a new batch below.')}</div></div>`;
 let b=top(T('Parti','Batch'),'TZ-01 · '+nowT())+hero(T('Boyun tavı','Neck anneal'),T('Reçete R-12.7-A','Recipe R-12.7-A'),inner);
 b+=card(`<div style="padding:12px 18px"><div style="font-size:17px;font-weight:700">${T('Sıradaki parti','Next batch')}</div><div style="display:flex;gap:10px;margin-top:8px"><div style="flex:1"><div style="font-size:12px;color:${SUB};margin-bottom:5px">${T('Parti no','Batch no.')}</div><div style="background:#f5f5f7;border-radius:14px;padding:12px 14px;font-size:16px;font-weight:600">P-${S.seq}</div></div><div style="flex:1"><div style="font-size:12px;color:${SUB};margin-bottom:5px">${T('Hedef adet','Target qty')}</div><div style="background:#f5f5f7;border-radius:14px;padding:12px 14px;font-size:16px;font-weight:600">${nf(4000)}</div></div></div><div style="font-size:12px;color:${SUB};margin-top:8px">${T('Parti, sayaç 4.000’e gelince kendiliğinden kapanır.','The batch closes by itself when the counter reaches 4,000.')}</div><div style="display:flex;gap:10px;margin-top:10px">${btn(T('Partiyi bitir','End batch'),'endb',false,'flex:1')}${btn(T('Yeni parti başlat','Start new batch'),'newb',true,'flex:1.3')}</div></div>`);
 b+=card(`<div style="padding:10px 18px 2px"><div style="font-size:12px;font-weight:700;color:${SUB};letter-spacing:.05em">${T('ÖNCEKİ PARTİLER','PREVIOUS BATCHES')}</div>${S.batchHist.slice(0,4).map(h=>`<div style="display:flex;justify-content:space-between;padding:8px 0;border-top:1px solid #f0f0f2;margin-top:8px"><div><div style="font-size:16px;font-weight:700">${h[0]}</div><div style="font-size:12px;color:${SUB}">${h[2]}</div></div><div style="text-align:right"><div style="font-size:16px;font-weight:700">${nf(h[1])} ${T('adet','pcs')}</div><div style="font-size:12px;color:${SUB}">${T('ayrılan','separated')} ${h[3]}</div></div></div>`).join('')}</div>`);
 return b;
}
function bugun(){
 const cur=S.hourBase+delta(),vals=[2040,2080,1530,1850,1940],hs=['06','07','08','09','10','11'];
 const W=Math.min(340,(document.getElementById('app').clientWidth||390)-70),bh=120,mx=2400,bw=Math.min(40,(W-8)/6-8),gap=(W-6*bw)/6;
 let s='';const all=vals.concat([cur]);
 all.forEach((v,i)=>{const x=gap/2+i*(bw+gap),hh=Math.min(v,mx)/mx*bh,last=i===5,r=v/2160;const col=last?'#c7c7cc':r>=.95?GRN:r>=.8?AMB:RED;s+=`<rect x="${x}" y="${bh-hh+16}" width="${bw}" height="${hh}" rx="7" fill="${col}"/><text x="${x+bw/2}" y="${bh-hh+10}" font-size="11" font-weight="700" fill="${INK}" stroke="#fff" stroke-width="3" paint-order="stroke" text-anchor="middle">${nf(v)}</text><text x="${x+bw/2}" y="${bh+34}" font-size="11" fill="${SUB}" text-anchor="middle">${hs[i]}:00</text>`});
 const ty=bh-2160/mx*bh+16;s+=`<line x1="0" y1="${ty}" x2="${W}" y2="${ty}" stroke="${INK}" stroke-width="1.3" stroke-dasharray="4 4"/>`;
 const t=totals(),lm=lossMap(),ks=Object.keys(lm).sort((a,b)=>lm[b]-lm[a]),mxl=lm[ks[0]]||1;
 const inner=`<div style="padding:18px 20px 12px"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:12px;font-weight:600;color:${SUB};letter-spacing:.05em">${T('TOPLAM ÜRETİM','TOTAL OUTPUT')}</div><div style="font-size:46px;font-weight:700;letter-spacing:-.03em;line-height:1.05;margin-top:2px">${nf(S.todayBase+delta())} <span style="font-size:17px;color:${SUB};font-weight:500;letter-spacing:0">${T('adet','pcs')}</span></div></div>${pill(T('Hazır %','Ready ')+Math.round(t.avail)+(S.lang==='en'?'%':''),'#e8f7ed',GRNT)}</div><div style="display:flex;justify-content:space-between;font-size:12px;color:${SUB};margin-top:14px"><span>${T('Saatlik adet','Pieces per hour')}</span><span>${T('Hedef','Target')}: ${nf(2160)} <span style="color:${INK}">(${T('kesikli çizgi','dashed line')})</span></span></div><svg width="${W}" height="${bh+40}" viewBox="0 0 ${W} ${bh+40}" style="margin-top:6px" role="img" aria-label="${T('Saatlik adet grafiği','Pieces per hour chart')}">${s}</svg><div style="display:flex;gap:14px;font-size:11px;color:${SUB};padding-bottom:4px"><span><span style="color:${GRNT}">●</span> ${T('hedefe yakın','near target')}</span><span><span style="color:${AMBT}">●</span> ${T('düşük','low')}</span><span><span style="color:${REDT}">●</span> ${T('çok düşük','very low')}</span></div></div>`;
 const mins=Math.round(t.run/60),h=Math.floor(mins/60);
 let b=top(T('Bugün','Today'),'06:00 – '+nowT())+hero(T('Vardiya özeti','Shift summary'),`${h}${T('s','h')} ${mins%60}${T('dk','m')} ${T('çalışma','running')} · ${Math.round(t.st/60)} ${T('dk duruş','min stopped')}`,inner);
 b+=card(`<div style="padding:16px 18px 6px"><div style="font-size:17px;font-weight:700">${T('Kayıp dağılımı','Loss breakdown')} · ${Math.round(t.st/60)} ${T('dk','min')}</div>${ks.map(k=>`<div style="margin-top:12px"><div style="display:flex;justify-content:space-between;font-size:14px"><span>${lossName(k)}</span><span style="font-weight:700">${Math.round(lm[k]/60)} ${T('dk','min')}</span></div><div style="height:8px;border-radius:4px;background:#ececf0;margin-top:5px"><div style="width:${lm[k]/mxl*100}%;height:100%;border-radius:4px;background:${lossCol(k)}"></div></div></div>`).join('')}<button data-go="olaylar" style="display:flex;width:100%;justify-content:space-between;align-items:center;margin-top:12px;border-top:1px solid #f0f0f2;font-size:16px;font-weight:700;min-height:52px"><span>${T('Olay günlüğü','Event log')}</span><span style="color:${SUB}">›</span></button><button data-go="kayitlar" style="display:flex;width:100%;justify-content:space-between;align-items:center;border-top:1px solid #f0f0f2;font-size:16px;font-weight:700;min-height:52px"><span>${T('Duruş kayıtları','Stop records')}</span><span style="color:${SUB}">›</span></button></div>`);
 return b+foot();
}
function sistem(){
 const bad=S.disc,nd=(i,t,s,c='#e8f7ed',f=GRNT)=>`<div style="flex:1;text-align:center"><div style="width:42px;height:42px;border-radius:50%;background:${c};color:${f};margin:0 auto;display:flex;align-items:center;justify-content:center">${I(i,20)}</div><div style="font-size:13px;font-weight:700;margin-top:6px">${t}</div><div style="font-size:12px;color:${bad&&t==='PLC'?REDT:SUB}">${s}</div></div>`;
 const inner=`<div style="padding:18px 20px 20px"><div style="display:flex;align-items:center;gap:10px"><span style="width:12px;height:12px;border-radius:50%;background:${bad?RED:GRN};display:inline-block"></span><span style="font-size:22px;font-weight:700;letter-spacing:-.02em">${bad?T('PLC bağlantısı kesildi','PLC connection lost'):T('Her şey yolunda','All good')}</span></div>${bad?`<div style="font-size:14px;color:${SUB};margin-top:6px">${T('Veri eski uyarısı tüm ekranlarda görünür','A stale-data warning shows on all screens')}</div>`:''}<div style="display:flex;align-items:flex-start;margin-top:18px">${bad?nd('cpu','PLC',T('yanıt yok','no response'),'#ffe5e3',REDT)+`<div style="width:34px;border-top:2px dashed ${RED};margin-top:21px"></div>`:nd('cpu','PLC','S7-1200')+''}${nd('cpu','Mini PC',T('açık','on'))}${nd('wifi',T('Telefon','Phone'),'Wi-Fi')}</div></div>`;
 let b=top(T('Bağlantılar','Connections'),bad?T('veri eski','stale'):T('veri 1 sn önce','data 1 s ago'))+mph()+hero(T('Mini PC ve PLC durumu','Mini PC and PLC status'),T('Yerel Wi-Fi','Local Wi-Fi'),inner,bad?'#7a1d17':INK);
 const rows=[[T('Son veri','Last data'),bad?T('2 dk önce','2 min ago'):T('1 sn önce','1 s ago')],[T('Mini PC açık kalma','Mini PC uptime'),T('3 g 4 s','3 d 4 h')],[T('Bekleyen veri','Pending data'),String(S.pending||0)],[T('Girilen veriler','Entered data'),(S.srv==null?'—':S.srv)+' '+T('kayıt · Supabase','records · Supabase')],[T('Sayaç tutarlılığı','Counter consistency'),T('PLC ile uyumlu','Matches the PLC'),GRNT],[T('Disk','Disk'),T('%12 dolu','12% full')],[T('Son yedek','Last backup'),T('Bugün 03:00','Today 03:00')]];
 b+=card(`<div style="padding:2px 18px">${rows.map((r,i)=>row(r[0],r[1],r[2]||INK,i===0)).join('')}<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-top:1px solid #f0f0f2;font-size:14px"><span style="color:${SUB}">${T('Dil','Language')}</span><span style="display:flex;gap:6px"><button data-lang="tr" style="padding:10px 14px;border-radius:999px;font-weight:700;background:${S.lang==='tr'?INK:'#e8e8ed'};color:${S.lang==='tr'?'#fff':INK}">Türkçe</button><button data-lang="en" style="padding:10px 14px;border-radius:999px;font-weight:700;background:${S.lang==='en'?INK:'#e8e8ed'};color:${S.lang==='en'?'#fff':INK}">English</button></span></div></div>`);
 b+=card(`<div style="padding:14px 18px"><div style="font-size:17px;font-weight:700">${T('Bildirimler','Notifications')}</div>${[T('Duruş 3 dk’yı geçerse','If a stop exceeds 3 min'),T('Güç 17 kW altına inerse','If power drops below 17 kW'),T('PLC bağlantısı kesilirse','If the PLC connection drops'),T('Mini PC yeniden başlarsa','If the mini PC restarts')].map(x=>`<div style="display:flex;gap:10px;align-items:center;font-size:14px;margin-top:8px"><span style="width:6px;height:6px;border-radius:50%;background:${OR};flex:none"></span>${x}</div>`).join('')}</div>`);
 b+=`<div style="margin:12px 16px 0">${btn(T('Demo senaryosu','Demo scenario'),'sheet',false)}</div>`;
 return b;
}
function durus(other){
 const sel=S.reasonSel;
 const facts=S.open?[[T('Besleme sensörü','Feed sensor'),T('ürün yok','no part'),AMBT],[T('Motor','Motor'),S.mode==='fault'?T('hata','fault'):T('normal','normal'),S.mode==='fault'?REDT:GRNT],[T('Güç','Power'),d1(S.power)+' kW',INK],[T('Bobinde ayrılan','Separated from coil'),S.rej+' '+T('adet','pcs'),INK]]:[[T('Besleme sensörü','Feed sensor'),T('ürün yok','no part'),AMBT],[T('Motor','Motor'),T('normal','normal'),GRNT],[T('Güç','Power'),'0,4 kW',INK],[T('Bobinde ayrılan','Separated from coil'),S.rej+' '+T('adet','pcs'),INK]];
 const p=S.stops.find(s=>s.key===null)||S.open;
 let b=back('tezgah')+`<div style="padding:60px 20px 0"><div style="font-size:28px;font-weight:700;letter-spacing:-.02em">${T('Neden durdu?','Why did it stop?')}</div><div style="font-size:14px;color:${SUB};margin-top:4px">${p?p.t:'11:04'} · ${dur(p&&p.start?stopOpenSec():(p?p.dur:240))} · TZ-01</div></div>`;
 if(!other)b+=card(`<div style="padding:14px 18px 6px"><div style="font-size:12px;font-weight:700;color:${SUB};letter-spacing:.05em">${T('MAKİNENİN BİLDİKLERİ','WHAT THE MACHINE KNOWS')}</div>${facts.map((f,i)=>`<div style="display:flex;justify-content:space-between;padding:10px 0;${i?'border-top:1px solid #f0f0f2;':'margin-top:4px;'}font-size:14px"><span style="color:${SUB}">${f[0]}</span><span style="font-weight:700;color:${f[2]}">${f[1]}</span></div>`).join('')}</div>`);
 b+=`<div style="margin:12px 16px 0;display:flex;flex-direction:column;gap:8px">`;
 REASONS.forEach((r,i)=>{const on=sel===r[0];b+=`<button data-reason="${r[0]}" style="display:flex;align-items:center;justify-content:space-between;width:100%;min-height:48px;padding:0 18px;border-radius:16px;background:${on?'#fff1e3':'#fff'};border:${on?'2px solid '+OR:'1px solid #e5e5ea'};font-size:16px;font-weight:${on?700:500}"><span>${r[1][S.lang==='en'?1:0]}</span>${i===0?pill(T('Önerilen','Suggested'),'#ffe3c4',ORT):on?'<span style="color:'+ORT+';font-weight:700">✓</span>':''}</button>`});
 if(sel==='other')b+=`<div style="border-radius:16px;background:#fff1e3;border:2px solid ${OR};padding:14px 18px"><div style="font-size:16px;font-weight:700">${T('Diğer','Other')}</div><div style="font-size:12px;color:${SUB};margin:8px 0 6px">${T('Nedeni kısaca yazın','Briefly write the reason')}</div><textarea id="otherTxt" maxlength="120" style="width:100%;border:1px solid #e5e5ea;border-radius:12px;padding:12px 14px;font:16px inherit;min-height:76px;resize:none;font-family:inherit">${S.otherText}</textarea><div style="display:flex;justify-content:space-between;font-size:12px;color:${SUB};margin-top:6px"><span>${T('Bu yazı da kaydedilir ve raporda görünür','This text is also saved and shown in the report')}</span><span id="cnt">${S.otherText.length} / 120</span></div></div>`;
 else b+=`<button data-reason="other" style="display:flex;align-items:center;justify-content:space-between;width:100%;min-height:48px;padding:0 18px;border-radius:16px;background:#fff;border:1px solid #e5e5ea;font-size:16px;font-weight:500"><span>${T('Diğer','Other')}</span><span style="color:${SUB};font-size:20px">›</span></button>`;
 b+=`</div><div style="display:flex;gap:10px;margin:14px 16px 0">${btn(T('Kaydet','Save'),'savestop',true,'flex:2')}${btn(T('Sonra','Later'),'go:tezgah',false,'flex:1')}</div><div style="font-size:12px;color:${SUB};line-height:1.45;text-align:center;margin:12px 20px 0">${T('Seçiminiz mini PC’de saklanır. Motor hatası olsaydı PLC’den otomatik gelir ve sorulmazdı.','Your choice is stored on the mini PC. For a motor fault the reason would come from the PLC automatically and not be asked.')}</div>`;
 return b;
}
function kayit(){
 const r=S.lastSaved||{t:'11:04',dur:240,key:'feed'};
 const rows=[[T('Duruş','Stop'),r.t+' · '+dur(r.dur)],[T('Neden','Reason'),r.key==='other'?(r.text||T('Diğer','Other')):rLong(r.key)],[T('Parti','Batch'),S.batchNo||'—'],[T('Kaydeden','Saved by'),T('Operatör (telefon 2)','Operator (phone 2)')],[T('Kayıt saati','Saved at'),nowTS()]];
 return `<div style="padding:70px 20px 0;text-align:center"><div style="width:72px;height:72px;border-radius:50%;background:#e8f7ed;color:${GRNT};margin:0 auto;display:flex;align-items:center;justify-content:center"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><div style="font-size:28px;font-weight:700;letter-spacing:-.02em;margin-top:16px">${T('Duruş kaydedildi','Stop saved')}</div><div style="font-size:14px;color:${SUB};margin-top:6px">${nowT()} · ${T('mini PC’ye yazıldı','written to the mini PC')}</div></div>`+card(`<div style="padding:2px 18px">${rows.map((x,i)=>row(x[0],x[1],INK,i===0)).join('')}</div>`,'margin-top:22px')+card(`<div style="padding:14px 18px"><div style="font-size:15px;font-weight:700">${T('Girilen veriler nerede?','Where is entered data kept?')}</div><div style="font-size:14px;color:#3a3a3c;line-height:1.55;margin-top:6px">${T('Mini PC’nin diskinde saklanır, internete çıkmaz. Her gece 03:00’te yedeklenir. Sonradan düzeltilirse eski kayıt silinmez, değişiklik geçmişte görünür.','Stored on the mini PC’s disk and never leaves the plant network. Backed up every night at 03:00. If corrected later, the old record is not deleted; the change shows in the history.')}</div></div>`)+`<div style="display:flex;gap:10px;margin:14px 16px 0">${btn(T('Duruş kayıtları','Stop records'),'go:kayitlar',false,'flex:1')}${btn(T('Tezgaha dön','Back to machine'),'go:tezgah',true,'flex:1')}</div>`;
}
function kayitlar(){
 const all=(S.open?[{t:S.open.t,dur:stopOpenSec(),key:S.open.key,src:S.open.key==='fault'?'plc':'op',live:1,note:S.open.note}]:[]).concat(S.stops);
 const tot=all.reduce((a,x)=>a+x.dur,0);
 return back('bugun')+`<div style="padding:60px 20px 0"><div style="font-size:28px;font-weight:700;letter-spacing:-.02em">${T('Duruş kayıtları','Stop records')}</div><div style="font-size:14px;color:${SUB};margin-top:4px">${T('Bugün','Today')} · ${all.length} ${T('duruş','stops')} · ${T('toplam','total')} ${Math.round(tot/60)} ${T('dk','min')}</div></div><div style="margin:14px 16px 0;display:flex;flex-direction:column;gap:10px">`+all.map(x=>{const col=x.key==='fault'?RED:x.key==='batch'?BLU:AMB;const nm=x.key==='batch'?T('Ayar ya da değişim · parti','Setup or changeover · batch'):x.key==='fault'?T('Motor hatası','Motor fault')+(x.note?' · '+rShort(x.note).toLowerCase():''):x.key==='other'?(x.text||T('Diğer','Other')):x.key?rLong(x.key):T('Neden bekliyor','Reason pending');const src=x.src==='auto'?T('Parti değişiminden otomatik','Automatic from batch change'):x.src==='plc'?T('PLC alarmı 17 + operatör notu','PLC alarm 17 + operator note'):x.key===null?T('Neden girilmedi','No reason entered'):T('Operatör girdi','Entered by operator')+' · '+(x.savedAt||'11:21');
  return `<div style="background:#fff;border-radius:20px;padding:14px 18px;display:flex;gap:12px"><div style="width:6px;border-radius:3px;background:${x.key===null?'#c7c7cc':col};flex:none"></div><div style="flex:1"><div style="display:flex;justify-content:space-between;font-size:13px;color:${SUB}"><span>${x.t}${x.live?' · '+T('devam ediyor','ongoing'):''}</span><span style="font-weight:700;color:${INK}">${dur(x.dur)}</span></div><div style="font-size:16px;font-weight:700;margin-top:3px">${nm}</div><div style="font-size:12px;color:${SUB};margin-top:3px">${src}</div></div></div>`}).join('')+`</div><div style="font-size:12px;color:${SUB};text-align:center;margin:14px 28px 0;line-height:1.45">${T('Kayıtlar mini PC’de saklanır. Düzeltme yapılırsa eski değer geçmişte korunur.','Records are kept on the mini PC. If corrected, the old value stays in the history.')}</div>`;
}
function olaylar(){
 const c={g:GRN,a:AMB,b:BLU,r:RED};
 return back('bugun')+`<div style="padding:60px 20px 0"><div style="font-size:28px;font-weight:700;letter-spacing:-.02em">${T('Olay günlüğü','Event log')}</div><div style="font-size:14px;color:${SUB};margin-top:4px">${T('Bugün · TZ-01','Today · TZ-01')}</div></div>`+card(`<div style="padding:4px 18px">${S.events.slice(0,30).map((e,i)=>{const sub=Array.isArray(e[2])?e[2][S.lang==='en'?1:0]:e[2];return `<div style="display:flex;gap:14px;padding:12px 0;${i?'border-top:1px solid #f0f0f2;':''}"><div style="width:44px;font-size:13px;font-weight:700;color:${SUB}">${e[0]}</div><div style="width:12px;height:12px;border-radius:50%;background:${c[e[3]]};margin-top:3px;flex:none"></div><div><div style="font-size:15px;font-weight:700">${e[1][S.lang==='en'?1:0]}</div>${sub?`<div style="font-size:12px;color:${SUB};margin-top:2px">${sub}</div>`:''}</div></div>`}).join('')}</div>`);
}
const MAIN=['tezgah','guc','parti','bugun','sistem'];
function tabbar(){const L5=[['tezgah','clock',T('Tezgah','Machine')],['guc','bolt',T('Güç','Power')],['parti','card',T('Parti','Batch')],['bugun','bars',T('Bugün','Today')],['sistem','wifi',T('Sistem','System')]];return `<div class="tab">${L5.map(x=>`<button data-go="${x[0]}" class="${S.screen===x[0]?'on':''}">${I(x[1])}<span>${x[2]}</span></button>`).join('')}</div>`}
function sheet(){
 const o=[['run',T('Çalışıyor','Running'),T('Normal üretim','Normal production')],['feed',T('Besleme durdu','Feed stopped'),T('Duruş nedeni sorulur','Asks for the stop reason')],['fault',T('Motor hatası','Motor fault'),T('PLC alarmı, neden otomatik','PLC alarm, reason automatic')],['dip',T('Güç düşüşü','Power dip'),T('14,1 kW, uyarı gelir','14.1 kW, alert shown')],['disc',T('PLC bağlantısı koptu','PLC link lost'),T('Veri eski uyarısı','Stale-data warning')]];
 return `<div class="sheet"><div><div style="font-size:20px;font-weight:700;margin-bottom:4px">${T('Demo senaryosu','Demo scenario')}</div><div style="font-size:13px;color:${SUB};margin-bottom:12px">${T('Müşteriye durumları canlı göstermek için.','To show customers the states live.')}</div>${o.map(x=>`<button data-mode="${x[0]}" style="display:flex;width:100%;justify-content:space-between;align-items:center;min-height:56px;padding:0 14px;border-radius:16px;margin-top:8px;background:${(S.mode===x[0]||(x[0]==='disc'&&S.disc))?'#fff1e3':'#f5f5f7'}"><span style="font-weight:700;font-size:16px">${x[1]}</span><span style="font-size:12px;color:${SUB}">${x[2]}</span></button>`).join('')}<div style="margin-top:12px">${btn(T('Kapat','Close'),'closesheet',false)}</div></div></div>`;
}
function render(){
 const app=$('#app');const sc=app.querySelector('.scr');const keep=sc?sc.scrollTop:0;
 const fn={tezgah,guc,parti,bugun,sistem,durus:()=>durus(false),diger:()=>durus(true),kayit,kayitlar,olaylar}[S.screen];
 let body=fn();
 let banner=S.disc?`<div style="background:#ffe5e3;color:${REDT};font-size:13px;font-weight:600;padding:8px 16px;text-align:center">${T('Veri eski · PLC ile bağlantı yok','Stale data · no PLC link')}</div>`:'';
 app.innerHTML=`${banner}<div class="scr" style="position:relative">${body}</div>${MAIN.includes(S.screen)?tabbar():''}${S.toast?`<div class="toast" style="${S.toastSeen?'animation:none':''}"><div style="font-size:12px;opacity:.75;font-weight:600">PULSE · ${S.toast[0]}</div><div style="font-size:16px;font-weight:700;margin-top:2px">${S.toast[1]}</div><div style="font-size:13px;opacity:.9;margin-top:2px">${S.toast[2]}</div></div>`:''}${S.sheet?sheet():''}`;
 const n=app.querySelector('.scr');if(n&&S.keepScroll!==false)n.scrollTop=keep;
 const ta=$('#otherTxt');if(ta){ta.oninput=()=>{S.otherText=ta.value;$('#cnt').textContent=ta.value.length+' / 120'}}
 document.documentElement.lang=S.lang;
}
function go(s){S.screen=s;S.keepScroll=false;render();S.keepScroll=true}
function notify(a,b,c){S.toast=[a,b,c];S.toastSeen=false;render();S.toastSeen=true;clearTimeout(S.tt);S.tt=setTimeout(()=>{S.toast=null;render()},4500)}
function setMode(m){
 S.sheet=false;
 if(m==='disc'){S.disc=true;ev('PLC bağlantısı kesildi','PLC connection lost','','r');notify(T('SİSTEM','SYSTEM'),T('PLC bağlantısı kesildi','PLC connection lost'),T('Veriler yerelde saklanır.','Data is kept locally.'));return}
 S.disc=false;
 if(S.open&&m!=='feed'&&m!=='fault'){closeOpen()}
 if(m==='run'){S.mode='run';S.power=18.4;S.speed=36;ev('Çalışmaya devam etti','Resumed running','','g')}
 if(m==='dip'){S.mode='dip';ev('Güç düştü · 14,1 kW','Power dropped · 14.1 kW',['uyarı gönderildi','alert sent'],'a');notify(T('GÜÇ','POWER'),T('Güç düştü: 14,1 kW','Power dropped: 14.1 kW'),T('Normal aralık 17–20 kW.','Normal range 17–20 kW.'))}
 if(m==='feed'||m==='fault'){if(S.open)closeOpen();S.mode=m;S.power=0.4;S.speed=0;S.open={t:nowT(),start:Date.now(),key:m==='fault'?'fault':null,note:m==='fault'?'jam':undefined};
  if(m==='fault')ev('Motor hatası','Motor fault',['PLC alarmı 17','PLC alarm 17'],'r');else ev('Besleme durdu','Feed stopped',['neden bekliyor','reason pending'],'a');
  notify(T('DURUŞ','STOP'),m==='fault'?T('Motor hatası: PLC alarmı 17','Motor fault: PLC alarm 17'):T('Ağız tavlama durdu','Mouth annealing stopped'),m==='fault'?T('Neden PLC’den otomatik alındı.','Reason taken from the PLC automatically.'):T('Besleme sensörü ürün görmüyor. Nedenini seçmek için dokunun.','Feed sensor sees no part. Tap to choose the reason.'))}
 save();render();
}
function closeOpen(){const o=S.open;if(!o)return;const d=stopOpenSec();const x={t:o.t,dur:Math.max(1,d),key:o.key,guess:o.key===null?'feed':undefined,note:o.note,src:o.key==='fault'?'plc':'op'};S.stops.unshift(x);S.open=null;save()}
function act(a,el){
 if(a==='pend'){const p=S.stops.find(s=>s.key===null);if(S.open&&S.open.key===null){S.reasonSel='feed';go('durus')}else if(p){S.reasonSel='feed';go('durus')}}
 else if(a==='savestop'){
  let tgt=S.stops.find(s=>s.key===null);const open=S.open&&S.open.key===null;
  let k=S.reasonSel,text=k==='other'?(S.otherText||'').trim():'';
  if(open){closeOpen();tgt=S.stops.find(s=>s.key===null);S.mode='run';S.power=18.4;S.speed=36;ev('Çalışmaya devam etti','Resumed running','','g')}
  if(tgt){tgt.key=k;tgt.text=text;tgt.src='op';tgt.savedAt=nowT();S.lastSaved=Object.assign({},tgt)}
  if(tgt){const q=qLoad();q.push({machine:'TZ-01',started_at:tgt.t,duration_s:Math.round(tgt.dur),reason_key:k,reason_text:text||null,source:'operator'});qSave(q);S.pending=q.length;flush().then(()=>{if(S.screen==='sistem')render()})}
  save();go('kayit')}
 else if(a==='newb'){if(S.batchNo)endBatch();S.batchNo='P-'+S.seq;S.seq++;S.batchStartCount=S.count;S.target=4000;S.rej=0;S.batchStartT=nowT();ev(S.batchNo+' başladı',S.batchNo+' started',['hedef 4.000','target 4,000'],'b');save();render()}
 else if(a==='endb'){endBatch();render()}
 else if(a==='sheet'){S.sheet=true;render()}
 else if(a==='closesheet'){S.sheet=false;render()}
 else if(a.startsWith('go:'))go(a.slice(3));
}
function endBatch(){if(!S.batchNo)return;S.batchHist.unshift([S.batchNo,Math.round(batchCount()),(S.batchStartT||'09:48')+' – '+nowT(),S.rej]);ev(S.batchNo+' bitti',S.batchNo+' finished',[nf(batchCount())+' adet',nf(batchCount())+' pcs'],'b');S.batchNo=null;S.rej=0;save()}
document.addEventListener('click',e=>{
 if(e.target.classList&&e.target.classList.contains('sheet')){S.sheet=false;return render()}
 const t=e.target.closest('[data-go],[data-act],[data-reason],[data-mode],[data-lang]');if(!t)return;
 if(t.dataset.go)return go(t.dataset.go);
 if(t.dataset.reason){S.reasonSel=t.dataset.reason;S.screen=t.dataset.reason==='other'?'diger':'durus';render();if(t.dataset.reason==='other'){const ta=$('#otherTxt');if(ta)ta.focus()}return}
 if(t.dataset.mode)return setMode(t.dataset.mode);
 if(t.dataset.lang){S.lang=t.dataset.lang;save();return render()}
 if(t.dataset.act)act(t.dataset.act,t);
});
function tick(){
 S.tick++;
 const run=(S.mode==='run'||S.mode==='dip')&&!S.disc||(S.disc&&(S.mode==='run'||S.mode==='dip'));
 if(S.mode==='run'||S.mode==='dip'){
  S.acc+=S.speed/60;const inc=Math.floor(S.acc);if(inc>0){S.acc-=inc;S.count+=inc}
  S.power=S.mode==='dip'?14.1+Math.sin(S.tick)*.2:18.4+Math.sin(S.tick*.7)*.6;
  S.speed=36+Math.sin(S.tick*.5)*.5;
  if(S.batchNo&&batchCount()>=S.target){endBatch();notify(T('PARTİ','BATCH'),T('Parti tamamlandı','Batch completed'),T('Yeni parti seçilmedi. Şefe uyarı gönderildi.','No new batch chosen. Supervisor alerted.'))}
 }
 if(S.tick%3===0){S.hist.shift();S.hist.push(S.power)}
 if(['tezgah','guc','bugun','sistem','kayitlar'].includes(S.screen)&&!S.sheet)render();
}
function boot(){init();S.pending=qLoad().length;render();flush().then(()=>{if(S.screen==='sistem')render()});setInterval(()=>flush(),30000);setInterval(tick,1000);if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})}
boot();
})();

(function(){try{
 const app=document.getElementById('app');if(!app||window.__sp)return;window.__sp=1;
 const s=document.createElement('div');s.id='splash';
 let lg='tr';try{lg=(JSON.parse(localStorage.getItem(KEY)||'{}').lang)||'tr'}catch(e){}const tr=lg!=='en';
 s.innerHTML=`<div class="ph"></div><div class="gl"></div><div class="sh"></div><div class="top"><span>HİDROTİM DEFENCE</span><span>CE</span></div><div class="tx"><div class="br">PULSE</div><h1>HD3040<br>${tr?'canlı izleme':'live monitoring'}</h1><p>${tr?'Makinenizin üretimi, gücü ve duruşları cebinizde.':'Your machine’s output, power and stops in your pocket.'}</p><div class="go">${tr?'Başla':'Start'} ›</div></div>`;
 document.body.appendChild(s);
 const close=()=>{s.classList.add('out');setTimeout(()=>s.remove(),800)};
 s.onclick=close;setTimeout(close,6000);
}catch(e){}})();
