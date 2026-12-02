/* ===== الناقص / البحث / الهيكل (إصدار 15.5) ===== */
const MQ={
FN:{'الجراج':'الجراج','GR':'الأرضي','1ST':'الأول','2ND':'الثاني','3RD':'الثالث','4TH':'الرابع','5TH':'الخامس','6TH':'السادس','7TH':'السابع','8TH':'الثامن','9TH':'التاسع','10TH':'العاشر','11TH':'الحادي عشر','12TH':'الثاني عشر','13TH':'الثالث عشر','PODIUM':'البوديوم','البدروم':'البدروم','الخدمات':'الخدمات','الميزانين':'الميزانين'},
ord:i=>i+({1:'ST',2:'ND',3:'RD'}[i]||'TH'),
NAMES:{s22:'صواري – قطعة 22',jac:'جكرندا',s1718:'صواري – قطعة 17 و 18',m37:'مروج – قطعة 37'},
PROJ:['s22','jac','s1718','m37']
};
MQ.ALLF=['PODIUM','الجراج','البدروم','الميزانين','GR',...Array.from({length:13},(_,i)=>MQ.ord(i+1)),'الخدمات'];
MQ.fidx=f=>{const i=MQ.ALLF.indexOf(f);return i<0?99:i};
MQ.DEF=()=>{const o=MQ.ord,R=(a,b)=>Array.from({length:b-a+1},(_,i)=>o(a+i));
 return{
 s22:{floors:['PODIUM','البدروم','GR','الخدمات',...R(1,12)],res:['GR',...R(1,12)],n:{Z1:4,Z2:4,Z3:4,Z4:4,Z5:4,Z6:4,'بدون زون':0},bn:{'بدون زون':'من غير زون (NO ZONE)',Z1:'زون 1 (E, D)',Z2:'زون 2 (F)',Z3:'زون 3 (G, H)',Z4:'زون 4 (I)',Z5:'زون 5 (A, B)',Z6:'زون 6 (C)'}},
 jac:{floors:['البدروم','الجراج','GR','الخدمات',...R(1,13)],res:['GR',...R(1,13)],n:{'عمارة A':3,'عمارة B':4,'عمارة C':4,'عمارة D':6,'عمارة E':4,'عمارة F':4,'عمارة G':3,'عمارة H':4,'عمارة I':4,'المول جزء 1':0,'المول جزء 2':0,'المول جزء 3':0,'المول جزء 4':0},bn:{}},
 s1718:{floors:['PODIUM','البدروم','GR','الخدمات',...R(1,11)],res:['GR',...R(1,11)],n:{B17:6,B18:6},bn:{B17:'عمارة 17',B18:'عمارة 18'}},
 m37:{floors:['البدروم','GR','الميزانين','الخدمات',...R(2,13)],res:R(2,13),n:{'':7},bn:{'':'مروج 37'}}}};
MQ.cfg=()=>{let s={};try{s=JSON.parse(localStorage.getItem('rq_struct')||'{}')}catch(e){}const d=MQ.DEF();for(const p in d)if(!s[p])s[p]=d[p];else{for(const k in d[p])if(s[p][k]==null)s[p][k]=d[p][k]}return s};
MQ.NOWET={s22:['PODIUM','البدروم'],s1718:['PODIUM','البدروم'],m37:['البدروم','GR','الميزانين'],jac:['البدروم','الجراج']};
MQ.WET=['تغذية','عزل وجه 1','عزل وجه 2','اختبار العزل','صرف'];
MQ.dig=t=>t.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
MQ.NORM=t=>{t=MQ.dig(String(t||'')).replace(/[إأآ]/g,'ا').replace(/ى/g,'ي').replace(/[\u064b-\u0652\u0640]/g,'');
 t=t.replace(/(.{0,2})ه(?=\s|$|[+\/\-\(])/g,(m,a)=>a.endsWith('وج')?m:a+'ة');
 return t.replace(/حدداة/g,'حدادة').replace(/اععمد/g,'اعمد').replace(/اعمدع/g,'اعمدة').replace(/عمدان/g,'اعمدة')};
MQ.normfl=f=>{f=String(f||'').trim().toUpperCase().replace(/\n/g,' ');if(!f)return'';const m=/^(\d+)(ST|ND|RD|TH)$/.exec(f);if(m)return MQ.ord(+m[1]);return['GR','PODIUM','البدروم','الخدمات','الميزانين'].includes(f)?f:''};
MQ.ORDS=[['الحادي عشر|الحاديعشر','11TH'],['الثاني عشر|الثانيعشر','12TH'],['العاشر','10TH'],['التاسع','9TH'],['الثامن','8TH'],['السابع','7TH'],['السادس','6TH'],['الخامس','5TH'],['الرابع','4TH'],['الثالث','3RD'],['الثاني|ثاني','2ND'],['الاول|الاولي','1ST'],['الارضي|ارضي','GR']];
MQ.descfl=raw=>{let t=MQ.dig(String(raw||'')).replace(/[إأ]/g,'ا').replace(/ى/g,'ي');
 t=t.replace(/(الدور|دور)\s+(?:الدور|دور)(?![\u0600-\u06FF])/g,'$1');
 for(const[a,b]of[['التامن','الثامن'],['الرايع','الرابع'],['التاني','الثاني'],['التالت','الثالث']])t=t.split(a).join(b);
 const pick=w=>{for(const[p,n]of MQ.ORDS)if(new RegExp('^(?:'+p+')').test(w))return n;return''};
 let m=/(?:الدور|دور|ادوار)\s+(\S+(?:\s+عشر)?)/.exec(t);if(m){const r=pick(m[1]);if(r)return r}
 m=/(?:سقف|اعمد[ةه]|حوائط|سلالم|مباني)\s+(\S+(?:\s+عشر)?)/.exec(t);if(m){const r=pick(m[1]);if(r)return r}
 if(/ميزانين/.test(t))return'الميزانين';if(/بدروم/.test(t))return'البدروم';if(/الخدمات/.test(t))return'الخدمات';return''};
MQ.apts=s=>{const o=new Set;const re=/شق[ةق]\s*(?:رقم)?\s*([\(\)\d\s\-,،و\/]+)/g;let m;while(m=re.exec(s))for(const x of m[1].match(/\d+/g)||[])if(+x<30)o.add(+x);return o};
MQ.ITEMS=[
['نجارة الأعمدة','floor','إنشائي',r=>r.T==='CIVIL'&&/نجار/.test(r.s)&&/عمود|اعمدة/.test(r.s)],
['حدادة الأعمدة','floor','إنشائي',r=>r.T==='CIVIL'&&/حداد/.test(r.s)&&/عمود|اعمدة/.test(r.s)],
['إذن صب الأعمدة','floor','إنشائي',r=>r.sh==='CPR'&&/عمود|اعمدة/.test(r.s)],
['نجارة السقف','floor','إنشائي',r=>r.T==='CIVIL'&&/نجار/.test(r.s)&&/سقف/.test(r.s)],
['حدادة السقف','floor','إنشائي',r=>r.T==='CIVIL'&&/حداد/.test(r.s)&&/سقف/.test(r.s)],
['كهرباء السقف','floor','كهرباء',r=>(r.T==='ELEC'||/كهرباء/.test(r.s))&&/سقف|مواسير|خراطيم/.test(r.s)&&!/علب|مخارج/.test(r.s)],
['إذن صب السقف','floor','إنشائي',r=>r.sh==='CPR'&&/سقف/.test(r.s)],
['قد المباني','floor','معماري',r=>/(?:قد|[اإ]د|تجهيز)\s*(?:ال)?مبان|قدمبان|قد\s*\+?\s*رفع/.test(r.s)],
['رفع المباني','floor','معماري',r=>r.act==='رفع مباني'||/رفع\s*(?:ال)?مبان/.test(r.s)||(/مباني/.test(r.s)&&!/قد|تجهيز/.test(r.s)&&r.T==='ARCH')],
['عزل وجه 1','apt','معماري',r=>r.s.includes('عزل')&&!r.s.includes('اختبار')&&/(وجه|وش|وجة)\s*(ال)?(اول|اول|1)/.test(r.s)],
['عزل وجه 2','apt','معماري',r=>r.s.includes('عزل')&&!r.s.includes('اختبار')&&/(وجه|وش|وجة)\s*(ال)?(ثاني|تاني|2)/.test(r.s)],
['اختبار العزل','apt','معماري',r=>r.s.includes('اختبار')&&r.s.includes('عزل')],
['طرطشة وفايبر','apt','معماري',r=>/طرطش|فايبر/.test(r.s)],
['بؤج وأوتار','apt','معماري',r=>/بؤج|بوج|اوتار/.test(r.s)],
['علب ومواسير وشدادات','apt','كهرباء',r=>r.T==='ELEC'&&(/علب|مخارج|شداد|نزلات|مزلات/.test(r.s)||(/تيار\s*(?:خفيف|منخفض|ضعيف)/.test(r.s)&&!/سقف|مواسير|خراطيم/.test(r.s)))],
['صرف التكييف','apt','ميكانيكا',r=>(r.T==='MEC'||r.act==='تاسيس')&&/صرف/.test(r.s)&&/تكييف|تكيف/.test(r.s)&&r.T!=='ELEC'],
['ملو المحارة','apt','معماري',r=>/ملو|محار/.test(r.s)],
['معجون','apt','معماري',r=>/معجون/.test(r.s)],
['سيلر','apt','معماري',r=>/سيلر/.test(r.s)],
['صرف','apt','ميكانيكا',r=>r.T==='MEC'&&/صرف/.test(r.s)&&!/تكييف/.test(r.s)],
['تغذية','apt','ميكانيكا',r=>r.T==='MEC'&&/تغذ/.test(r.s)]
];
MQ.LAB=MQ.ITEMS.map(x=>x[0]);
MQ.SUC={'نجارة الأعمدة':['حدادة الأعمدة'],'حدادة الأعمدة':['إذن صب الأعمدة'],'إذن صب الأعمدة':['نجارة السقف'],'نجارة السقف':['حدادة السقف'],'حدادة السقف':['كهرباء السقف','إذن صب السقف'],'كهرباء السقف':['إذن صب السقف'],'إذن صب السقف':['قد المباني'],'قد المباني':['رفع المباني'],'رفع المباني':['طرطشة وفايبر'],'طرطشة وفايبر':['بؤج وأوتار'],'بؤج وأوتار':['علب ومواسير وشدادات','صرف التكييف'],'علب ومواسير وشدادات':['ملو المحارة'],'صرف التكييف':['ملو المحارة'],'ملو المحارة':['معجون'],'معجون':['سيلر'],'تغذية':['عزل وجه 1','عزل وجه 2'],'عزل وجه 1':['عزل وجه 2'],'عزل وجه 2':['اختبار العزل'],'اختبار العزل':['صرف']};
MQ.desc=(l,seen)=>{seen=seen||new Set;for(const x of MQ.SUC[l]||[])if(!seen.has(x)){seen.add(x);MQ.desc(x,seen)}return seen};
MQ.DESC=MQ.LAB.map(l=>[...MQ.desc(l)].map(x=>MQ.LAB.indexOf(x)).filter(i=>i>=0));
MQ.jbs=loc=>{const l=String(loc||'').toUpperCase().replace(/\n/g,' ').replace(/©/g,'C');const m=/PART\s*(\d)/.exec(l);
 if(/مول/.test(String(loc||''))||/مول/.test(l.toLowerCase()))return m?['المول جزء '+m[1]]:[];
 if(/عمار/.test(String(loc||''))){return(l.match(/(?:^|[^A-Z0-9_\u0600-\u06FF])([A-I])(?![A-Z0-9_\u0600-\u06FF])/g)||[]).map(x=>'عمارة '+x.replace(/[^A-I]/g,''))}return[]};
/* قراءة اللوج من الجهاز */
MQ.load=async p=>{
 const buf=await idb('readonly',p).catch(()=>null);if(!buf)return null;
 const out={rows:[],sheets:{}};
 for(const sh of await pmDetail(buf)){
  const U=sh.n.toUpperCase();if(/SURV|MIR|تكسير/.test(U))continue;
  const H={};sh.cols.forEach((c,i)=>{const u=c.trim().toUpperCase();if(H[u]==null)H[u]=i+1});
  const g=(row,k)=>H[k]!=null?(row[H[k]]||''):'';
  const sl=out.sheets[sh.n]=[];
  for(const row of sh.rows){
   let T=String(g(row,'TRADE')).toUpperCase();for(const t of['ELEC','MEC','ARCH','CIVIL'])if(U.includes(t))T=t;
   const o={sheet:sh.n,sh:U.includes('CPR')?'CPR':U,T,nu:String(g(row,'NU')),date:g(row,'SENDING DATE')||g(row,'DATE')||'',raw:g(row,'DESCRIPTION'),act:String(g(row,'ACTIVITY')).trim(),loc:String(g(row,'LOCATION')),fl:g(row,'FLOOR'),k:row[0]};
   o.s=MQ.NORM(o.raw+' '+o.act);sl.push({nu:o.nu,date:o.date});out.rows.push(o)}
 }
 return out};
/* تحويل الصفوف لوحدات (مبنى + دور) */
MQ.prep=(p,rows)=>{const res=[];
 for(const r of rows){
  if(p==='s1718'){let l=r.loc.trim();if(l==='17'||l==='18')l='B'+l;if(l!=='B17'&&l!=='B18')continue;const f=MQ.normfl(r.fl);if(f)res.push(Object.assign({},r,{b:l,f}))}
  else if(p==='s22'){const m=/ZONE\s*\((\d)\)/i.exec(r.loc);const l=m?'Z'+m[1]:(r.loc.trim()==='NO ZONE'?'بدون زون':'');if(!l)continue;const f=MQ.normfl(r.fl);if(f)res.push(Object.assign({},r,{b:l,f}))}
  else if(p==='jac'){
   let f=MQ.normfl(r.fl)||MQ.descfl(r.raw);
   if(!f){if(/جراج/.test(r.s))f='البدروم';else if(/الارضي|دور ارضي/.test(r.s))f='GR'}
   let bl=MQ.jbs(r.loc);
   const tx=new Set;{const re=/عمار[ةه]\s*(?:\(\s*)?([A-I©])\s*(?:\))?(?!\s*-)/g;let m;const u=String(r.raw).toUpperCase();while(m=re.exec(u))tx.add(m[1]==='©'?'C':m[1])}
   if(tx.size===1&&bl.length&&bl.every(x=>x.startsWith('عمارة'))){const t=[...tx][0];if(new Set(bl.map(x=>x.slice(-1))).size!==1||bl[0].slice(-1)!==t)bl=['عمارة '+t]}
   for(const b of bl){const mall=b.startsWith('المول');let ff=f;if(mall&&(f==='البدروم'||f==='PODIUM'))ff='الجراج';
    if(ff&&(mall?['الجراج','GR','1ST']:MQ.ALLF.filter(x=>x!=='PODIUM'&&x!=='الجراج'&&x!=='الميزانين')).includes(ff))res.push(Object.assign({},r,{b,f:ff}))}}
  else if(p==='m37'){let f=MQ.normfl(r.fl)||MQ.descfl(r.raw);if(f==='PODIUM')f='البدروم';if(f)res.push(Object.assign({},r,{b:'',f}))}
 }
 return res};
MQ.run=(p,rows,cfg)=>{
 const ST=cfg[p],fl=new Set(ST.floors),rs=new Set(ST.res),units={};
 for(const r of MQ.prep(p,rows)){if(!fl.has(r.f))continue;const k=r.b+'|'+r.f;(units[k]=units[k]||{b:r.b,f:r.f,rows:[]}).rows.push(r)}
 const out=[];
 for(const k in units){const u=units[k],n=ST.n[u.b];
  let all=[];if(n&&rs.has(u.f))all=Array.from({length:n},(_,i)=>i+1);
  let have=MQ.ITEMS.map(x=>u.rows.filter(x[3]));
  const nw=(MQ.NOWET[p]||[]).includes(u.f);
  if(nw)have=have.map((h,i)=>MQ.WET.includes(MQ.LAB[i])?[]:h);
  const cov=[],unn=[];
  have.forEach(m=>{const c=new Set;let un=false;for(const r of m){const a=MQ.apts(r.s);if(a.size)a.forEach(x=>c.add(x));else un=true}cov.push(c);unn.push(un)});
  const started=(j,a)=>have[j].length>0&&(MQ.ITEMS[j][1]==='floor'||unn[j]||a==null||cov[j].has(a)||cov[j].size===0);
  const dueDate=(i,a)=>{let d='';for(const j of MQ.DESC[i])if(started(j,a))for(const r of have[j])if(r.date&&(!d||r.date<d))d=r.date;return d};
  MQ.ITEMS.forEach((it,i)=>{const lab=it[0],lvl=it[1];if(nw&&MQ.WET.includes(lab))return;
   const dueA=a=>MQ.DESC[i].some(j=>started(j,a));
   if(lvl==='floor'||!all.length){if(have[i].length)return;if(dueA(null))out.push({p,b:u.b,f:u.f,lab,kind:lvl==='floor'?'floor':'apts',miss:null,grp:it[2],due:dueDate(i,null)});return}
   if(have[i].length&&unn[i])return;
   const miss=all.filter(a=>!cov[i].has(a)&&dueA(a));
   if(miss.length){let d='';miss.forEach(a=>{const x=dueDate(i,a);if(x&&(!d||x<d))d=x});out.push({p,b:u.b,f:u.f,lab,kind:'apts',miss,grp:it[2],due:d})}
  })}
 out.forEach(o=>o.text=MQ.sent(o,cfg));
 return out};
MQ.bname=(p,b,cfg)=>{const n=(cfg[p].bn||{})[b];if(n)return n;return b};
MQ.floorTxt=f=>f==='PODIUM'?'البوديوم':f==='الخدمات'?'الخدمات':f==='البدروم'?'البدروم':f==='الجراج'?'الجراج':f==='الميزانين'?'الميزانين':'الدور '+MQ.FN[f];
MQ.sent=(o,cfg)=>{
 const bn=o.b?MQ.bname(o.p,o.b,cfg):'';const fn=MQ.floorTxt(o.f);const where=(fn+' '+bn).trim();
 const lab=o.lab;
 if(o.kind==='apts'&&o.miss&&o.miss.length)return o.miss.length===1?`شقة ${o.miss[0]} ${where} ملهاش ريكوست ${lab}.`:`شقق ${o.miss.join(' و')} ${where} ملهمش ريكوست ${lab}.`;
 if(lab.endsWith('السقف'))return`سقف ${where} ملهوش ريكوست ${lab.replace(' السقف','')}.`;
 if(lab.endsWith('الأعمدة'))return`أعمدة ${where} ملهاش ريكوست ${lab.replace(' الأعمدة','')}.`;
 return`${where} ملوش ريكوست ${lab}.`};
/* ===== تحضير الطلب (مسودة للمراجعة، مش بتتحفظ لوحدها) ===== */
MQ.WORD={'نجارة الأعمدة':'تسليم اعمال نجارة اعمدة','حدادة الأعمدة':'تسليم اعمال حدادة اعمدة','إذن صب الأعمدة':'اذن صب اعمدة','نجارة السقف':'تسليم اعمال نجارة سقف','حدادة السقف':'تسليم اعمال حدادة سقف','كهرباء السقف':'تسليم اعمال كهرباء سقف','إذن صب السقف':'اذن صب سقف','قد المباني':'تسليم اعمال قد مباني','رفع المباني':'تسليم اعمال رفع مباني','عزل وجه 1':'تسليم اعمال عزل وجه اول','عزل وجه 2':'تسليم اعمال عزل وجه ثاني','اختبار العزل':'تسليم اعمال اختبار عزل','طرطشة وفايبر':'تسليم اعمال طرطشة وفايبر','بؤج وأوتار':'تسليم اعمال بؤج واوتار','علب ومواسير وشدادات':'تسليم اعمال تاسيس علب ومواسير وشدادات كهرباء','صرف التكييف':'تسليم اعمال تاسيس صرف التكييف','ملو المحارة':'تسليم اعمال ملو محارة','معجون':'تسليم اعمال معجون','سيلر':'تسليم اعمال سيلر','صرف':'تسليم اعمال تاسيس صرف','تغذية':'تسليم اعمال تاسيس تغذية'};
MQ.formFor=(p,o)=>{
 if(p==='m37')return null;
 const pour=/^إذن صب/.test(o.lab);
 if(pour)return{id:p+'-pour'};
 const g=o.grp;
 if(g==='إنشائي')return{id:p+'-civil'};
 if(g==='معماري')return{id:p+'-arch'};
 if(p==='jac')return{id:g==='كهرباء'?'jac-elec':'jac-mech'};
 return{id:p+'-mepx',mark:g==='كهرباء'?'elec':'mech'}};
MQ.draft=(o,cfg,logs,ctr)=>{
 const ff=MQ.formFor(o.p,o);if(!ff)return null;
 const f=FORMS.find(x=>x.id===ff.id);if(!f)return null;
 const fn=MQ.floorTxt(o.f),apt=o.miss&&o.miss.length?(o.miss.length>1?' شقق رقم ('+o.miss.join('-')+')':' شقة رقم ('+o.miss[0]+')'):'';
 const word=MQ.WORD[o.lab]||('تسليم اعمال '+o.lab);
 let init={};const pour=/^إذن صب/.test(o.lab),elem=/السقف/.test(o.lab)?'سقف':'اعمدة';
 const bshort=o.p==='s22'?o.b:o.p==='jac'?o.b.replace('عمارة ','عمارة (')+(o.b.startsWith('عمارة')?')':''):'';
 if(o.p==='s22'){
  if(pour){init={loc:fn+' '+o.b,elem:elem}}
  else init={desc:`${word}${apt} ${fn} ${o.b}`.replace(/\s+/g,' ').trim(),loc:'ZONE ('+o.b.slice(1)+')'}}
 else if(o.p==='jac'){
  if(pour){init={loc:`${fn} ${bshort}`.trim(),elem:elem}}
  else init={desc:`${word}${apt} ${fn} ${bshort}`.replace(/\s+/g,' ').trim()}}
 else{ // s1718
  if(pour)init={loc:fn,elem:elem,desc:'عمارة '+o.b};
  else init={bld:o.b,fl:o.f,desc:`${word}${apt} ${fn}`.replace(/\s+/g,' ').trim()}}
 if(ff.mark)init.mark=ff.mark;
 const ex=exTarget(f.id,ff.mark),sheet=ex&&ex.sheet,sl=(logs&&logs.sheets[sheet])||[];
 let date=o.due||today(),serial=null;
 if(sl.length){
  const num=sl.filter(x=>/^\d+$/.test(x.nu)&&x.date);
  const mxd=num.reduce((m,x)=>x.date>m?x.date:m,'');
  if(o.due&&o.due<mxd){
   const before=num.filter(x=>x.date<=o.due);
   if(before.length){const b=before.reduce((m,x)=>x.date>m.date||(x.date===m.date&&+x.nu>+m.nu)?x:m);
    const key=sheet+'|'+b.nu;let k=sl.filter(x=>x.nu.startsWith(b.nu+'-')).length+(st.hist.filter(h=>exTarget(h.id,h.v.mark)&&exTarget(h.id,h.v.mark).sheet===sheet&&String(h.v.serial).startsWith(b.nu+'-')).length)+(ctr[key]||0)+1;
    ctr[key]=(ctr[key]||0)+1;serial=b.nu+'-'+k}}
 }
 if(serial)init.serial=serial;init.date=date;
 return{f,init,key:[o.p,o.lab,o.b,o.f,(o.miss||[]).join(',')].join('|'),o,back:!!serial}};
/* ===== الشاشات ===== */
MQ.done=()=>{try{return JSON.parse(localStorage.getItem('rq_done')||'{}')}catch(e){return{}}};
MQ.setDone=(k,v)=>{const d=MQ.done();if(v)d[k]=1;else delete d[k];localStorage.setItem('rq_done',JSON.stringify(d))};
function missingHome(){
 let h='<div class="crumb">الناقص والبحث</div><div class="grid" id="g"></div>';app.innerHTML=h;
 const add=(t,s,fn,c)=>{const b=document.createElement('button');b.className='card btn-card';if(c)b.style.borderColor=c;b.innerHTML=`<span><b>${t}</b><br><small>${s}</small></span>`;b.onclick=fn;$('#g').appendChild(b)};
 for(const p of MQ.PROJ)add('الناقص: '+MQ.NAMES[p],p==='m37'?'تقرير بس (مفيش نماذج)':'تقرير + تحضير الطلبات',()=>go(()=>missingReport(p),'الناقص – '+MQ.NAMES[p]));
 add('بحث في كل المشاريع','دور على أي كلمة في كل اللوجات',()=>go(globalSearch,'بحث'),'#1d7a4b');
 add('إعداد الهيكل','الأدوار والشقق وترتيب البنود',()=>go(setupScreen,'إعداد الهيكل'),'#6b7280');
}
function setupScreen(){
 const cfg=MQ.cfg();let h='';
 h+=`<div class="card"><b>ترتيب البنود (السلسلة)</b><div style="font-size:13px;line-height:1.9;margin-top:6px">نجارة / حدادة / إذن صب أعمدة ← السقف ← قد المباني ← رفع المباني ← طرطشة وفايبر ← بؤج وأوتار ← (علب ومواسير وشدادات + صرف التكييف) ← ملو المحارة ← معجون ← سيلر<br><b>سلسلة المياه:</b> تغذية ← عزل وجه 1 ← عزل وجه 2 ← اختبار العزل ← صرف (مستقلة عن المحارة، ومش بتتطلب في البدروم والجراج).<br>أي بند بيتحسب ناقص بس لو فيه خطوة بعده في نفس السلسلة اتطلبت.</div></div>`;
 for(const p of MQ.PROJ){const s=cfg[p];
  h+=`<div class="card" data-p="${p}"><b>${MQ.NAMES[p]}</b><label>المباني / الزونات وعدد الشقق في الدور (0 = من غير شقق)</label>`;
  for(const b in s.n)h+=`<div class="row" style="align-items:center"><div>${esc(MQ.bname(p,b,cfg)||b)}</div><div><input type="number" inputmode="numeric" data-b="${esc(b)}" value="${s.n[b]}"></div></div>`;
  h+=`<label>الأدوار الموجودة (اضغط للإيقاف والتشغيل)</label><div class="chips fl">`;
  MQ.ALLF.forEach(f=>{if(f==='الجراج'&&p!=='jac')return;if(f==='الميزانين'&&p!=='m37')return;if(f==='PODIUM'&&(p==='jac'||p==='m37'))return;const on=s.floors.includes(f);h+=`<button type="button" class="chip" data-f="${f}" style="${on?'background:#dbeafe;border-color:#2563eb':'opacity:.5'}">${MQ.FN[f]}</button>`});
  h+=`</div><label>الأدوار السكنية (فيها شقق)</label><div class="chips rs">`;
  MQ.ALLF.forEach(f=>{if(!s.floors.includes(f)||['PODIUM','الجراج','البدروم','الخدمات','الميزانين'].includes(f))return;const on=s.res.includes(f);h+=`<button type="button" class="chip" data-r="${f}" style="${on?'background:#dcfce7;border-color:#1d7a4b':'opacity:.5'}">${MQ.FN[f]}</button>`});
  h+='</div></div>';}
 h+='<div class="actions"><button class="primary full" id="sv">حفظ</button><button class="secondary" id="rs">رجوع للقيم الافتراضية</button></div>';
 app.innerHTML=h;
 const read=()=>{const c=MQ.cfg();document.querySelectorAll('[data-p]').forEach(d=>{const p=d.dataset.p;d.querySelectorAll('input[data-b]').forEach(i=>c[p].n[i.dataset.b]=Math.max(0,+i.value||0))});return c};
 app.onclick=e=>{const t=e.target.closest('button.chip');if(!t)return;const p=t.closest('[data-p]').dataset.p;const c=read();
  if(t.dataset.f){const s=c[p].floors,i=s.indexOf(t.dataset.f);if(i>=0){s.splice(i,1);c[p].res=c[p].res.filter(x=>x!==t.dataset.f)}else s.push(t.dataset.f)}
  else if(t.dataset.r){const s=c[p].res,i=s.indexOf(t.dataset.r);if(i>=0)s.splice(i,1);else s.push(t.dataset.r)}
  localStorage.setItem('rq_struct',JSON.stringify(c));setupScreen()};
 $('#sv').onclick=()=>{localStorage.setItem('rq_struct',JSON.stringify(read()));toast('اتحفظ')};
 $('#rs').onclick=()=>{localStorage.removeItem('rq_struct');setupScreen();toast('رجعت للافتراضي')};
}
async function missingReport(p,flt){
 flt=flt||{b:'',f:'',g:''};
 app.innerHTML='<div class="card">بجهّز التقرير...</div>';
 let syncE='';try{const r=await logSyncPull();if(r.pulled.length)toast('اتحدّث لوج: '+r.pulled.join('، '));syncE=r.err||''}catch(e){}
 const cfg=MQ.cfg(),logs=await MQ.load(p);
 if(!logs){app.innerHTML=`<div class="card">مفيش لوج متخزن لـ ${MQ.NAMES[p]} على الجهاز ده.${syncE?'<br><br>'+esc(syncE):'<br>اعمل «نشر» من الكمبيوتر بالنسخة الجديدة وهينزل هنا لوحده.'}</div>`;return}
 const all=MQ.run(p,logs.rows,cfg),done=MQ.done();
 const items=all.filter(o=>(!flt.b||o.b===flt.b)&&(!flt.f||o.f===flt.f)&&(!flt.g||o.grp===flt.g));
 const bl=[...new Set(all.map(o=>o.b))].sort(),fl=[...new Set(all.map(o=>o.f))].sort((a,b)=>MQ.fidx(a)-MQ.fidx(b));
 const sel=(id,l,opts,v)=>`<select id="${id}"><option value="">${l}</option>${opts.map(o=>`<option value="${esc(o[0])}" ${o[0]===v?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
 let h=`<div class="card"><b>${MQ.NAMES[p]}</b> · فيه ${items.length} ناقص${items.length!==all.length?' (من '+all.length+')':''}<br><small>اللوج: ${logs.rows.length} طلب. الطلبات الملغية بتتحسب موجودة.</small><div class="row" style="margin-top:6px">${bl.length>1||(bl[0]!=='')?sel('fb','كل المباني',bl.map(b=>[b,MQ.bname(p,b,cfg)||b]),flt.b):''}${sel('ff','كل الأدوار',fl.map(f=>[f,MQ.FN[f]||f]),flt.f)}${sel('fg','كل التخصصات',['إنشائي','معماري','كهرباء','ميكانيكا'].map(x=>[x,x]),flt.g)}</div></div>`;
 if(items.length)h+=`<div class="actions">${p!=='m37'?`<button class="primary full" id="dall">جهّز كل الناقص للمراجعة (${items.filter(o=>!done[[o.p,o.lab,o.b,o.f,(o.miss||[]).join(',')].join('|')]).length})</button>`:''}</div><div class="actions" style="flex-wrap:wrap"><b style="width:100%">تصدير PDF (ملف منفصل لكل تخصص)</b>${['إنشائي','معماري','كهرباء','ميكانيكا'].filter(g=>all.some(o=>o.grp===g&&(!flt.b||o.b===flt.b)&&(!flt.f||o.f===flt.f))).map(g=>`<button class="secondary" data-pdf="${g}">${g}</button>`).join('')}<button class="primary" data-pdf="*">كل التخصصات (4 ملفات منفصلة)</button></div>`;
 const by={};items.forEach(o=>{const b=MQ.bname(p,o.b,cfg)||MQ.NAMES[p];((by[b]=by[b]||{})[o.grp]=by[b][o.grp]||[]).push(o)});
 for(const b of Object.keys(by).sort()){h+=`<div class="card"><b style="font-size:17px">${esc(b)}</b>`;
  for(const g of['إنشائي','معماري','كهرباء','ميكانيكا']){const L=by[b][g];if(!L)continue;L.sort((a,c)=>MQ.fidx(a.f)-MQ.fidx(c.f));
   h+=`<div style="margin-top:8px;background:var(--bg);padding:3px 8px;border-radius:8px"><b>${g}</b></div><ul style="margin:4px 0;padding:0;list-style:none">`;
   L.forEach(o=>{const k=[o.p,o.lab,o.b,o.f,(o.miss||[]).join(',')].join('|');const i=items.indexOf(o);
    h+=`<li style="padding:5px 0;border-bottom:1px solid var(--line);${done[k]?'opacity:.45':''}">${esc(o.text)}${p!=='m37'?` <button class="chip" data-d="${i}">جهّز الطلب</button>`:''}</li>`});
   h+='</ul>'}
  h+='</div>'}
 if(!items.length)h+='<div class="card">مفيش ناقص بالفلتر ده.</div>';
 app.innerHTML=h;
 const re=()=>missingReport(p,{b:($('#fb')||{}).value||'',f:$('#ff').value,g:$('#fg').value});
 ['#fb','#ff','#fg'].forEach(s=>{const e=$(s);if(e)e.onchange=re});
 app.onclick=e=>{const t=e.target.closest('[data-d]');if(!t)return;const o=items[+t.dataset.d],d=MQ.draft(o,cfg,logs,{});if(!d){toast('مفيش نموذج للبند ده');return}go(()=>MQ.openDraft(d),'مراجعة: '+d.o.lab)};
 document.querySelectorAll('[data-pdf]').forEach(bt=>bt.onclick=async()=>{try{toast('بجهّز الـ PDF...');const gs=bt.dataset.pdf==='*'?['إنشائي','معماري','كهرباء','ميكانيكا']:[bt.dataset.pdf];const fs=[];for(const g of gs){const it=items.filter(o=>o.grp===g);if(it.length)fs.push(await MQ.pdf(p,it,cfg,Object.assign({},flt,{g})))}await MQ.deliverPdf(fs)}catch(e){toast('مقدرتش أعمل PDF: '+(e.message||''))}});
 const da=$('#dall');if(da)da.onclick=()=>{const ctr={};const L=items.map(o=>MQ.draft(o,cfg,logs,ctr)).filter(Boolean);go(()=>draftList(L,p),'مسودات للمراجعة')};
}
MQ.openDraft=d=>{formScreen(d.f,d.init);const b=document.createElement('p');b.className='card';b.style.fontSize='14px';b.innerHTML=`<label><input type="checkbox" id="dn" ${MQ.done()[d.key]?'checked':''}> علّمت إني خلصت الطلب ده (يطلع باهت في التقرير)</label>${d.back?'<br>الرقم '+esc(d.init.serial)+' رقم فرعي مؤقت (طلب قديم متأخر)، ومش بيغيّر عدّاد الأرقام.':''}`;app.insertBefore(b,app.firstChild);$('#dn').onchange=e=>MQ.setDone(d.key,e.target.checked)};
function draftList(L,p){
 const done=MQ.done();
 let h=`<div class="card"><b>${L.length} مسودة</b><br><small>مفيش حاجة اتحفظت. افتح كل واحدة، راجعها وعدّل وبعدين اعمل PDF. الأرقام اللي فيها شرطة (مثل 315-1) مؤقتة للطلبات المتأخرة.</small></div>`;
 L.forEach((d,i)=>{h+=`<button class="card btn-card" data-i="${i}" style="${done[d.key]?'opacity:.45':''}"><span><b>${esc(d.f.type)}${d.init.serial?' · '+esc(d.init.serial):''}</b><br><small>${esc(d.init.desc||(d.init.loc||'')+' '+(d.init.elem||''))}</small></span><span class="n">${esc(d.init.date)}</span></button>`});
 app.innerHTML=h;app.onclick=e=>{const t=e.target.closest('[data-i]');if(t){const d=L[+t.dataset.i];go(()=>MQ.openDraft(d),'مراجعة: '+d.o.lab)}};
}
async function globalSearch(){
 app.innerHTML='<div class="card"><input id="gq" placeholder="اكتب جزء من الوصف أو رقم الشقة أو الدور..." style="width:100%"></div><div id="gr"></div>';
 let syncE='';try{const r=await logSyncPull();if(r.pulled.length)toast('اتحدّث لوج: '+r.pulled.join('، '));syncE=r.err||''}catch(e){}
 const data={};for(const p of MQ.PROJ){const l=await MQ.load(p);if(l)data[p]=l.rows.map(r=>({p,r,t:dnorm([r.raw,r.loc,r.fl,r.act].join(' '))}))}
 if(!Object.keys(data).length)$('#gr').innerHTML='<div class="card wa">مفيش لوجات على الجهاز ده. '+(syncE?esc(syncE):'اعمل «نشر» من الكمبيوتر بالنسخة الجديدة واللوجات هتنزل هنا لوحدها.')+'</div>';
 const run=()=>{const q=dtoks($('#gq').value).concat(dnorm($('#gq').value).split(' ').filter(x=>/^\d+$/.test(x)));const qs=[...new Set(dnorm($('#gq').value).split(' ').filter(Boolean))];
  if(!qs.length){$('#gr').innerHTML='';return}
  const res=[];for(const p in data)for(const x of data[p])if(qs.every(w=>x.t.includes(w)))res.push(x);
  res.sort((a,b)=>String(b.r.date).localeCompare(String(a.r.date)));
  $('#gr').innerHTML=`<div class="card"><b>${res.length}</b> نتيجة${res.length>80?' (أول 80)':''}</div>`+res.slice(0,80).map(x=>`<div class="card" style="font-size:14px"><b>${esc(MQ.NAMES[x.p])}</b> · ${esc(x.r.sheet)} · رقم ${esc(x.r.nu)} · ${esc(x.r.date)}${x.r.k==='x'?' · ملغي':x.r.k==='d'?' · مغلق':' · معلّق'}<br>${esc(x.r.raw)}<br><small>${esc([x.r.loc,x.r.fl].filter(Boolean).join(' · '))}</small></div>`).join('')};
 let tm;$('#gq').oninput=()=>{clearTimeout(tm);tm=setTimeout(run,250)};
}

/* ===== تصدير اللوج: كل قيمة في عمودها الصح (القيم الافتراضية قبل ما يراجعها) ===== */
function exFix(e,inf){
 const fm=String(e.fm||''),tx=[e.desc||'',e.elem||'',fm].join(' ');
 if(e.p==='s22'||e.p==='s1718'){
  const fc=MQ.normfl(e.floor)||MQ.normfl(e.fl)||MQ.descfl(fm)||MQ.descfl(tx);
  if(fc)e.floor=fc;else if(/^(الدور|دور)/.test(String(e.floor||'')))e.floor='';
 }
 if(e.p==='s22'&&e.cpr){const m=/Z(?:ONE)?\s*\(?\s*(\d)/i.exec(tx);if(m)e.loc='ZONE ('+m[1]+')'}
 if(e.p==='s1718'&&e.cpr){const b=String(e.bl||inf.loc||'').replace(/^B/i,'');if(b)e.loc=b}
 if(e.p==='jac'&&e.cpr){const m=/عمار[ةه]\s*\(?\s*([A-Ia-i])/.exec(tx);if(m)e.loc='عمارة ('+m[1].toUpperCase()+')';e.floor=''}
}

/* ===== تصدير تقرير الناقص PDF (عربي، من المتصفح) ===== */
MQ.pdfMulti=(pages,pw,ph)=>{
 const enc=new TextEncoder(),parts=[],offs=[];let len=0;
 const push=b=>{if(typeof b==='string')b=enc.encode(b);parts.push(b);len+=b.length};
 const N=pages.length;push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
 const obj=(n,body)=>{offs[n]=len;push(n+' 0 obj\n');push(body);push('\nendobj\n')};
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] /Count '+N+' >>');
 pages.forEach((p,i)=>{const o=3+i*3;
  obj(o,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 ${o+1} 0 R >> >> /Contents ${o+2} 0 R >>`);
  offs[o+1]=len;push(`${o+1} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.iw} /Height ${p.ih} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpg.length} >>\nstream\n`);push(p.jpg);push('\nendstream\nendobj\n');
  const cs=`q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;obj(o+2,`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`)});
 const xr=len,T=2+N*3;let x=`xref\n0 ${T+1}\n0000000000 65535 f \n`;
 for(let i=1;i<=T;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
 push(x+`trailer\n<< /Size ${T+1} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
 return new Blob(parts,{type:'application/pdf'})};
MQ.pdf=async(p,items,cfg,flt)=>{
 await Promise.all(['400','700'].map(w=>document.fonts.load(w+' 20px NotoA','ابجد 12 ab')));
 const S=2,PW=595,PH=842,M=42,W=(PW-2*M)*S,FONT=s=>`${s*S}px NotoA,Arial,sans-serif`;
 const mc=document.createElement('canvas');mc.width=10;mc.height=10;const mx=mc.getContext('2d');mx.direction='rtl';
 const wrap=(t,size,bold,width)=>{mx.font=(bold?'700 ':'400 ')+FONT(size);const L=[];let cur='';for(const w of t.split(/\s+/)){const tr=cur?cur+' '+w:w;if(cur&&mx.measureText(tr).width>width){L.push(cur);cur=w}else cur=tr}if(cur)L.push(cur);return L};
 const cfgN=b=>MQ.bname(p,b,cfg)||MQ.NAMES[p];
 const blocks=[];
 const title='تقرير الناقص: '+MQ.NAMES[p]+(flt&&flt.g?' – '+flt.g:'');
 const d=new Date(),ds=d.toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric'});
 blocks.push({k:'t',text:title,size:20,bold:true,gap:4});
 blocks.push({k:'s',text:'بتاريخ '+ds+' · الإجمالي: '+items.length+' ريكوست ناقص'+(flt&&flt.b?' · '+cfgN(flt.b):'')+(flt&&flt.f?' · '+(MQ.FN[flt.f]||flt.f):''),size:11,bold:false,gap:10});
 const by={};items.forEach(o=>{const b=cfgN(o.b);((by[b]=by[b]||{})[o.grp]=by[b][o.grp]||[]).push(o)});
 for(const b of Object.keys(by).sort()){
  const n=Object.values(by[b]).reduce((a,l)=>a+l.length,0);
  blocks.push({k:'b',text:b+' ('+n+')',size:15,bold:true,gap:6,keep:3});
  for(const g of['إنشائي','معماري','كهرباء','ميكانيكا']){const L=by[b][g];if(!L)continue;L.sort((a,c)=>MQ.fidx(a.f)-MQ.fidx(c.f));
   blocks.push({k:'g',text:g+' ('+L.length+')',size:13,bold:true,gap:4,keep:2});
   L.forEach(o=>blocks.push({k:'l',text:o.text,size:12,bold:false,gap:3}))}}
 if(!items.length)blocks.push({k:'s',text:'مفيش ناقص.',size:13,bold:false,gap:4});
 // pagination
 const pgs=[[]];let y=M+18;const LH=1.5,bottom=PH-M-14;
 const heightOf=bl=>{const w=bl.k==='l'?W-18*S:W-(bl.k==='b'||bl.k==='g'?12*S:0);bl.lines=wrap(bl.text,bl.size,bl.bold,w);bl.h=bl.lines.length*bl.size*LH+bl.gap+(bl.k==='b'?8:bl.k==='g'?4:0);return bl.h};
 blocks.forEach((bl,i)=>{heightOf(bl);let need=bl.h;if(bl.keep){for(let j=1;j<bl.keep&&blocks[i+j];j++){if(!blocks[i+j].lines)heightOf(blocks[i+j]);need+=blocks[i+j].h}}
  if(y+need>bottom&&pgs[pgs.length-1].length){pgs.push([]);y=M+18}
  bl.y=y;pgs[pgs.length-1].push(bl);y+=bl.h});
 const pages=[];
 for(let pi=0;pi<pgs.length;pi++){
  const cv=document.createElement('canvas');cv.width=PW*S;cv.height=PH*S;const c=cv.getContext('2d');
  c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='#000';c.textBaseline='top';c.direction='rtl';c.textAlign='right';
  const R=(PW-M)*S;
  for(const bl of pgs[pgs.length?pi:0]){
   let yy=bl.y*S;
   if(bl.k==='b'){c.fillStyle='#cfd8dc';c.fillRect(M*S,yy-2*S,W,bl.size*LH*S+4*S);c.fillStyle='#000'}
   else if(bl.k==='g'){c.fillStyle='#eef2f5';c.fillRect(M*S,yy-1*S,W,bl.size*LH*S+2*S);c.fillStyle='#000'}
   c.font=(bl.bold?'700 ':'400 ')+FONT(bl.size);
   const x=bl.k==='l'?R-12*S:(bl.k==='b'||bl.k==='g')?R-6*S:R;
   bl.lines.forEach((ln,i)=>{c.fillText(ln,x,yy+i*bl.size*LH*S+(bl.k==='b'||bl.k==='g'?1*S:0))});
   if(bl.k==='l'){c.beginPath();c.arc(R-4*S,yy+bl.size*LH*S/2,2*S,0,7);c.fill();c.strokeStyle='#ddd';c.lineWidth=S*.5;c.beginPath();c.moveTo(M*S,yy+bl.h*S-1);c.lineTo(R,yy+bl.h*S-1);c.stroke()}
  }
  c.font='400 '+FONT(9);c.fillStyle='#666';c.textAlign='center';c.fillText('صفحة '+(pi+1)+' من '+pgs.length,PW*S/2,(PH-M+4)*S);
  const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',.9));pages.push({jpg:new Uint8Array(await blob.arrayBuffer()),iw:cv.width,ih:cv.height})}
 const pdf=MQ.pdfMulti(pages,PW,PH);
 MQ.lastPdf=MQ.lastPdf||[];
 const nm='missing-'+p+(flt&&flt.g?'-'+({'إنشائي':'civil','معماري':'arch','كهرباء':'elec','ميكانيكا':'mech'}[flt.g]||''):'')+'-'+today()+'.pdf';
 return new File([pdf],nm,{type:'application/pdf'});
};
MQ.deliverPdf=async fs=>{
 if(!fs.length){toast('مفيش ناقص');return}
 if(navigator.canShare&&navigator.canShare({files:fs})){try{await navigator.share({files:fs,title:fs[0].name});return}catch(e){if(e.name==='AbortError')return}}
 for(const f of fs){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);await new Promise(r=>setTimeout(r,400))}
};
