/* ===== الناقص / البحث / الهيكل (إصدار 15.5.35) ===== */
const MQ={
FN:{'الجراج':'الجراج','GR':'الأرضي','1ST':'الأول','2ND':'الثاني','3RD':'الثالث','4TH':'الرابع','5TH':'الخامس','6TH':'السادس','7TH':'السابع','8TH':'الثامن','9TH':'التاسع','10TH':'العاشر','11TH':'الحادي عشر','12TH':'الثاني عشر','13TH':'الثالث عشر','PODIUM':'البوديوم','البدروم':'البدروم','الخدمات':'الخدمات','الميزانين':'الميزانين','واجهات':'الواجهات','مناور':'المناور'},
ord:i=>i+({1:'ST',2:'ND',3:'RD'}[i]||'TH'),
NAMES:{s22:'صواري – قطعة 22',jac:'جكرندا',s1718:'صواري – قطعة 17 و 18',m37:'مروج – قطعة 37',s35:'صواري – قطعة 35 (النادي)',m40:'مروج – قطعة 40 (النادي)'},
PROJ:['s22','jac','s1718','m37','s35','m40'],
CLUBS:{s35:1,m40:1},NODRAFT:{s35:1,m40:1}
};
MQ.ALLF=['PODIUM','الجراج','البدروم','الميزانين','GR',...Array.from({length:13},(_,i)=>MQ.ord(i+1)),'الخدمات'];
MQ.fidx=f=>{const i=MQ.ALLF.indexOf(f);return f==='واجهات'?100:f==='مناور'?101:i<0?99:i};
MQ.DEF=()=>{const o=MQ.ord,R=(a,b)=>Array.from({length:b-a+1},(_,i)=>o(a+i));
 return{
 s22:{floors:['PODIUM','البدروم','GR','الخدمات',...R(1,12)],res:['GR',...R(1,12)],n:{Z1E:4,Z1D:4,Z2:4,Z3G:4,Z3H:4,Z4:4,Z5A:4,Z5B:4,Z6:4},fac:{Z1:4,Z2:3,Z3:2,Z4:3,Z5:3,Z6:3},lw:{Z1:4,Z2:2,Z3:2,Z4:2,Z5:5,Z6:1},bn:{Z1E:'زون 1 – عمارة E',Z1D:'زون 1 – عمارة D',Z2:'زون 2 (F)',Z3G:'زون 3 – عمارة G',Z3H:'زون 3 – عمارة H',Z4:'زون 4 (I)',Z5A:'زون 5 – عمارة A',Z5B:'زون 5 – عمارة B',Z6:'زون 6 (C)'}},
 jac:{floors:['البدروم','الجراج','GR','الخدمات',...R(1,13)],res:['GR',...R(1,13)],n:{'عمارة A':3,'عمارة B':4,'عمارة C':4,'عمارة D':6,'عمارة E':4,'عمارة F':4,'عمارة G':3,'عمارة H':4,'عمارة I':4,'المول جزء 1':0,'المول جزء 2':0,'المول جزء 3':0,'المول جزء 4':0},fac:{},lw:{},bn:{}},
 s1718:{floors:['PODIUM','البدروم','GR','الخدمات',...R(1,11)],res:['GR',...R(1,11)],n:{B17:6,B18:6},fac:{},lw:{},bn:{B17:'عمارة 17',B18:'عمارة 18'}},
 m37:{floors:['البدروم','GR','الميزانين','الخدمات',...R(2,13)],res:R(2,13),n:{'':7},fac:{},lw:{},bn:{'':'مروج 37'}},
 s35:{floors:[],res:[],n:{},bn:{}},
 m40:{floors:[],res:[],n:{},bn:{}}}};
/* v15.5.44: أي تعديل في الإعدادات بيتسجل وقته ويتبعت للمزامنة */
MQ.put=s=>{localStorage.setItem('rq_struct',s);localStorage.setItem('rq_struct_ts',String(Date.now()));if(window.__syncReady)syncSoon()};
MQ.cfg=()=>{let s={};try{s=JSON.parse(localStorage.getItem('rq_struct')||'{}')}catch(e){}delete s._ch;const d=MQ.DEF();for(const p in d)if(!s[p])s[p]=d[p];else{for(const k in d[p])if(s[p][k]==null)s[p][k]=d[p][k]}
 if(!Array.isArray(s.extra))s.extra=[{id:'ceramic',name:'سيراميك',after:'سيلر',grp:'معماري',on:{}}];
 if(!Array.isArray(s.ind))s.ind=[];
 if(!Array.isArray(s.order)||!s.order.length)s.order=MQ.BASE.slice();
 if(!s.porder||typeof s.porder!=='object'||Array.isArray(s.porder))s.porder={};
 /* v15.5.35: سلاسل المناور والوجهات (بتتحفظ مع إعداد الهيكل) */
 if(!s.chain||typeof s.chain!=='object'||Array.isArray(s.chain))s.chain={};
 ['fac','lw'].forEach(k=>{const c=s.chain[k];
  if(!Array.isArray(c)||!c.length){s.chain[k]=MQ.chainDef(k);return}
  const seen=new Set;
  s.chain[k]=c.filter(x=>x&&x.n).map((x,i)=>({id:String(x.id||k+'x'+(i+1)),n:String(x.n),k:String(x.k||''),a:String(x.a||''),g:String(x.g||''),t:String(x.t||'')})).filter(x=>{const n=x.n.trim();if(!n||seen.has(n))return false;seen.add(n);x.n=n;return true});
  if(!s.chain[k].length)s.chain[k]=MQ.chainDef(k)});
 /* v15.5.33: شيل «بدون زون» من قطعة 22 (من الإعدادات المحفوظة كمان) – باقي المشاريع زي ما هي */
 if(s.s22){['بدون زون','NO ZONE','no zone'].forEach(k=>{if(s.s22.n)delete s.s22.n[k];if(s.s22.bn)delete s.s22.bn[k];if(s.s22.fac)delete s.s22.fac[k];if(s.s22.lw)delete s.s22.lw[k]});
  (s.extra||[]).forEach(x=>{if(x.on&&Array.isArray(x.on.s22))x.on.s22=x.on.s22.filter(b=>!['بدون زون','NO ZONE','no zone'].includes(b))})}
 /* v15.5.43: كل عمارة في زون 1 و3 و5 لوحدها – بيتنقل الإعداد المحفوظ القديم لكل عمارة */
  if(s.s22)for(const z in MQ.SPLIT){const keys=MQ.SPLIT[z].map(l=>z+l);
   {const o=s.s22.n;if(o&&o[z]!=null){keys.forEach(x=>o[x]=o[z]);delete o[z]}}
   /* v15.5.46: الواجهات والمناور بالزون مش بالعمارة */
   ['fac','lw'].forEach(k=>{const o=s.s22[k]=s.s22[k]||{},v=keys.map(x=>o[x]).filter(x=>x!=null);if(v.length)o[z]=Math.max(...v);else if(o[z]==null)o[z]=d.s22[k][z];keys.forEach(x=>delete o[x])});
   const bn=s.s22.bn=s.s22.bn||{};delete bn[z];keys.forEach(x=>{if(!bn[x])bn[x]=d.s22.bn[x]});
   (s.extra||[]).forEach(e=>{const on=e.on&&e.on.s22;if(on&&on.includes(z))e.on.s22=on.filter(x=>x!==z).concat(keys)})}
  return s};
/* عمارات الزونات اللي فيها عمارتين */
MQ.SPLIT={Z1:['E','D'],Z3:['G','H'],Z5:['A','B']};
/* بنود غير إنشائية بتتطلب بالزون برضه */
MQ.ZONEL=['كهرباء السقف','قد المباني','رفع المباني'];
/* صف اللوج تبع أنهي عمارة: لو العمارة مش مكتوبة بيتحسب للاتنين */
MQ.s22b=r=>{const m=/ZONE\s*\((\d)\)/i.exec(String(r.loc||''));if(!m)return{keys:[],unk:false};
 const z='Z'+m[1],ls=MQ.SPLIT[z];if(!ls)return{keys:[z],unk:false};
 const tx=(String(r.raw||'')+' '+String(r.loc||'')).toUpperCase().replace(/ZONE\s*\(\d\)/g,' ');
 const found=new Set,re=/(?:^|[^A-Z0-9_])([A-I])(?![A-Z0-9_])/g;let x;while(x=re.exec(tx))if(ls.includes(x[1]))found.add(x[1]);
 return{keys:(found.size?[...found]:ls).map(l=>z+l),unk:!found.size}};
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
 t=t.replace(/(ال)?(حادي|ثاني|تاني)\s+(?:عاشر|عشر)(?![\u0600-\u06FF])/g,(x,al,w)=>'ال'+(w==='حادي'?'حادي':'ثاني')+' عشر');
 const pick=w=>{for(const[p,n]of MQ.ORDS)if(new RegExp('^(?:'+p+')').test(w))return n;return''};
 let m=/(?:الدور|دور|ادوار)\s+(\S+(?:\s+عشر)?)/.exec(t);if(m){const r=pick(m[1]);if(r)return r}
 m=/(?:سقف|اعمد[ةه]|حوائط|سلالم|مباني)\s+(\S+(?:\s+عشر)?)/.exec(t);if(m){const r=pick(m[1]);if(r)return r}
 if(/ميزانين/.test(t))return'الميزانين';if(/بدروم/.test(t))return'البدروم';if(/الخدمات/.test(t))return'الخدمات';return''};
/* v15.5.48: أرقام شقق العمارة زي ما المستخدم كاتبها: 5,6,7 أو 5-8 */
MQ.aptList=v=>{const o=new Set;for(const m of MQ.dig(String(v||'')).matchAll(/(\d+)(?:\s*-\s*(\d+))?/g)){const a=+m[1],b=m[2]?+m[2]:a;for(let k=Math.min(a,b);k<=Math.max(a,b)&&o.size<40;k++)if(k>0&&k<1000)o.add(k)}return[...o]};
MQ.apts=s=>{const o=new Set;const re=/شق[ةق]\s*(?:رقم)?\s*([\(\)\d\s\-,،و\/]+)/g;let m;while(m=re.exec(s))for(const x of m[1].match(/\d+/g)||[])if(+x<1000)o.add(+x);return o};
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
/* v15.5.33: ترتيب البنود بقى قابل للتعديل من تاب «ترتيب البنود» */
MQ.BASE=MQ.LAB.slice();
MQ.labIdx=l=>{const i=MQ.LAB.indexOf(l);return i<0?999:i};
MQ.reindex=()=>{MQ.LAB=MQ.ITEMS.map(x=>x[0]);MQ.DESC=MQ.LAB.map(l=>[...MQ.desc(l)].map(x=>MQ.LAB.indexOf(x)).filter(i=>i>=0))};
/* ترتيب خاص بمشروع: العلاقات الأصلية بين البنود بتتحفظ، لكن اتجاهها بيتبع الترتيب المخصص (لو بدّلت بندين الإنذار بيتبدّل معاهم) */
MQ.descFor=(p,cfg)=>{const ord=cfg&&cfg.porder&&cfg.porder[p];if(!Array.isArray(ord)||!ord.length)return MQ.DESC;
 const pos={};ord.forEach((l,i)=>pos[l]=i);MQ.LAB.forEach(l=>{if(pos[l]==null)pos[l]=1000+MQ.BASE.indexOf(l)});
 return MQ.LAB.map((l,i)=>{const o=[];MQ.LAB.forEach((l2,j)=>{if(i===j)return;if((MQ.DESC[i].includes(j)||MQ.DESC[j].includes(i))&&pos[l2]>pos[l])o.push(j)});return o})};
MQ.isCustom=(cfg,p)=>{const o=cfg.porder&&cfg.porder[p];return Array.isArray(o)&&o.length>0&&o.join('|')!==MQ.BASE.join('|')};
MQ.setOrder=arr=>{if(!Array.isArray(arr)||!arr.length)return;const by={};MQ.ITEMS.forEach(it=>by[it[0]]=it);
 const seen=new Set(),out=[];arr.forEach(l=>{const it=by[l];if(it&&!seen.has(l)){seen.add(l);out.push(it)}});
 MQ.ITEMS.forEach(it=>{if(!seen.has(it[0]))out.push(it)});
 MQ.ITEMS.splice(0,MQ.ITEMS.length,...out);MQ.reindex()};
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
  else if(p==='s22'){const f=MQ.normfl(r.fl);if(f){const ks=MQ.s22b(r).keys;/* v15.5.45: الإنشائي بالزون كله */const z=ks.length?ks[0].slice(0,2):'';for(const b of MQ.SPLIT[z]?ks.concat(z):ks)res.push(Object.assign({},r,{b,f}))}}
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
MQ.run0=(p,rows,cfg)=>{const DS=MQ.descFor(p,cfg);
 if(MQ.CLUBS[p]){
  const out=[],have=MQ.ITEMS.map(x=>rows.filter(x[3]));
  MQ.ITEMS.forEach((it,i)=>{if(have[i].length)return;
   const later=DS[i].filter(j=>have[j].length).map(j=>MQ.LAB[j]);
   if(later.length)out.push({p,b:'',f:'',lab:it[0],kind:'club',miss:null,grp:it[2],due:'',text:`مفيش ريكوست ${it[0]} في ${MQ.NAMES[p]} مع إن ${later.join(' و')} اتعمل.`});else if(MQ.STRICT)out.push({p,b:'',f:'',lab:it[0],kind:'club',miss:null,grp:it[2],due:'',text:`مفيش ريكوست ${it[0]} في ${MQ.NAMES[p]}.`})});
  return out}
 const ST=cfg[p],fl=new Set(ST.floors),rs=new Set(ST.res),units={};
 for(const r of MQ.prep(p,rows)){if(!fl.has(r.f))continue;const k=r.b+'|'+r.f;(units[k]=units[k]||{b:r.b,f:r.f,rows:[]}).rows.push(r)}
 /* v15.6: في «كل اللي متعملش خالص» الأدوار اللي في النص ومفيهاش ولا صف في اللوج (بين أقل وأعلى دور اتعمل في العمارة) تطلع كمان */
 if(MQ.STRICT){const reg=x=>{const i=MQ.ALLF.indexOf(x);return i>=4&&i<=17},byB={};
  for(const k in units){const u=units[k];if(reg(u.f))(byB[u.b]=byB[u.b]||[]).push(MQ.ALLF.indexOf(u.f))}
  for(const b in byB){const lo=Math.min(...byB[b]),hi=Math.max(...byB[b]),mall=b.startsWith('المول');
   for(let i=lo+1;i<hi;i++){const f=MQ.ALLF[i],k=b+'|'+f;if(!fl.has(f)||units[k])continue;if(mall&&!['الجراج','GR','1ST'].includes(f))continue;units[k]={b,f,rows:[]}}}}
 const out=[];
 for(const k in units){const u=units[k],sp=p==='s22'&&MQ.SPLIT[u.b],bld=p==='s22'&&/^Z\d[A-I]$/.test(u.b),n=sp?ST.n[u.b+sp[0]]:ST.n[u.b];
   const skip=(g,l)=>{const z=g==='إنشائي'||MQ.ZONEL.includes(l);return sp?!z:bld&&z};
  let all=[];if(n&&rs.has(u.f))all=Array.from({length:n},(_,i)=>i+1);
  let have=MQ.ITEMS.map(x=>u.rows.filter(x[3]));
  const nw=(MQ.NOWET[p]||[]).includes(u.f);
  if(nw)have=have.map((h,i)=>MQ.WET.includes(MQ.LAB[i])?[]:h);
  const cov=[],unn=[];
  have.forEach(m=>{const c=new Set;let un=false;for(const r of m){const a=MQ.apts(r.s);if(a.size)a.forEach(x=>c.add(x));else un=true}cov.push(c);unn.push(un)});
  const started=(j,a)=>have[j].length>0&&(MQ.ITEMS[j][1]==='floor'||unn[j]||a==null||cov[j].has(a)||cov[j].size===0);
  const dueDate=(i,a)=>{let d='';for(const j of DS[i])if(started(j,a))for(const r of have[j])if(r.date&&(!d||r.date<d))d=r.date;return d};
  MQ.ITEMS.forEach((it,i)=>{const lab=it[0],lvl=it[1];if(skip(it[2],lab))return;if(nw&&MQ.WET.includes(lab))return;
   const dueA=a=>MQ.STRICT||DS[i].some(j=>started(j,a));
   if(lvl==='floor'||!all.length){if(have[i].length)return;if(dueA(null))out.push({p,b:u.b,f:u.f,lab,kind:lvl==='floor'?'floor':'apts',miss:null,grp:it[2],due:dueDate(i,null)});return}
   if(have[i].length&&unn[i])return;
   const miss=all.filter(a=>!cov[i].has(a)&&dueA(a));
   if(miss.length){let d='';miss.forEach(a=>{const x=dueDate(i,a);if(x&&(!d||x<d))d=x});out.push({p,b:u.b,f:u.f,lab,kind:'apts',miss,grp:it[2],due:d})}
  });
  (cfg.extra||[]).forEach(x=>{if(!x.name)return;const on=x.on&&x.on[p];if(!on||skip(x.grp||'معماري')||!(sp?sp.some(l=>on.includes(u.b+l)):on.includes(u.b)))return;
   const nm=MQ.NORM(x.name);if(!nm)return;const m=u.rows.filter(r=>r.s.includes(nm));
   const cov=new Set;let un=false;for(const r of m){const a=MQ.apts(r.s);if(a.size)a.forEach(y=>cov.add(y));else un=true}
   const aj=MQ.LAB.indexOf(x.after);
   const xdue=a=>MQ.STRICT||(aj<0?true:started(aj,a));
   const grp=x.grp||'معماري';
   if(all.length){if(m.length&&un)return;
    const miss=all.filter(a=>!cov.has(a)&&xdue(a));
    if(miss.length){let d='';if(aj>=0)miss.forEach(a=>{const dd=dueDate(aj,a);if(dd&&(!d||dd<d))d=dd});out.push({p,b:u.b,f:u.f,lab:x.name,kind:'apts',miss,grp,due:d})}}
   else if(!m.length&&xdue(null)){const d=aj>=0?dueDate(aj,null):'';out.push({p,b:u.b,f:u.f,lab:x.name,kind:'apts',miss:null,grp,due:d})}
  })}
 out.forEach(o=>o.text=MQ.sent(o,cfg));
 return out};
/* ===== الواجهات والمناور ===== */
MQ.FAC=[['طرطشة وفايبر',d=>/طرطش|فايبر|فيبر|فبر|تاسيس|تأسيس/.test(d)],['بؤج وأوتار',d=>/بؤج|بوج|اوتار/.test(d)],['ملو المحارة',d=>/ملو|محار/.test(d)],['تركيب GRC',d=>/GRC/i.test(d)&&!/دهان|دهن|معالج/.test(d)],['معالجة GRC',d=>/GRC/i.test(d)&&/معالج/.test(d)],['دهان سيلر',d=>/(دهان|دهن)/.test(d)&&/سيلر/.test(d)],['دهان مادة حوائط وGRC',d=>/(دهان|دهن)/.test(d)&&/مادة|خارج/.test(d)&&!/سيلر/.test(d)],['دهانات GRC',d=>/(دهان|دهن)/.test(d)&&/GRC/i.test(d)&&!/مادة|سيلر/.test(d)],['تركيب طوب سورناجة',d=>/سورناج/.test(d)],['تركيب قرميد السطح',d=>/قرميد/.test(d)]];
MQ.LW=[['طرطشة وفايبر',MQ.FAC[0][1]],['بؤج وأوتار',MQ.FAC[1][1]],['ملو المحارة',MQ.FAC[2][1]],['دهان مادة',d=>/دهان|دهن|مادة/.test(d)]];
MQ.FWORD={'دهان سيلر':'تسليم اعمال دهان سيلر','دهان مادة حوائط وGRC':'تسليم اعمال دهان مادة حوائط وGRC','دهانات GRC':'تسليم اعمال دهانات GRC','دهان مادة':'تسليم اعمال دهان مادة','تركيب GRC':'تسليم اعمال تركيب GRC','معالجة GRC':'تسليم اعمال معالجة GRC','تركيب طوب سورناجة':'تسليم اعمال تركيب طوب سورناجة','تركيب قرميد السطح':'تسليم اعمال تركيب قرميد السطح'};
MQ.FSET={fac:{list:MQ.FAC,wk:'واجهة',f:'واجهات'},lw:{list:MQ.LW,wk:'منور',f:'مناور'}};
/* v15.5.35: سلسلة بنود المناور والوجهات بقت قابلة للتعديل والإضافة زي الشقق، وبتتحفظ مع إعداد الهيكل (rq_struct.chain) */
MQ.chainDef=kind=>{const names=(kind==='fac'?MQ.FAC:MQ.LW).map(x=>x[0]),free=kind==='fac'?['تركيب طوب سورناجة','تركيب قرميد السطح']:[];
 return names.map((n,i)=>({id:kind[0]+(i+1),n,k:'',a:(i===0||free.includes(n))?'':kind[0]+i}))};
MQ.chainOf=(cfg,kind)=>{if(cfg&&cfg._ch&&cfg._ch[kind])return cfg._ch[kind];
 const done=v=>{if(cfg){(cfg._ch=cfg._ch||{})[kind]=v}return v};
 const c=cfg&&cfg.chain&&cfg.chain[kind];
 if(Array.isArray(c)&&c.length){const seen=new Set,out=[];c.forEach((x,i)=>{if(!x||!x.n)return;const n=String(x.n).trim();if(!n||seen.has(n))return;seen.add(n);
  out.push({id:String(x.id||kind[0]+'x'+(i+1)),n:n,k:String(x.k||''),a:String(x.a||''),g:String(x.g||''),t:String(x.t||'')})});
  if(out.length)return done(out)}
 return done(MQ.chainDef(kind))};
MQ.chainMatch=(kind,it,d)=>{
 const kw=String(it.k||'').split(/[,،|]+/).map(x=>MQ.NORM(x.trim())).filter(Boolean);
 if(kw.length)return kw.some(w=>d.includes(w));
 const def=(kind==='fac'?MQ.FAC:MQ.LW).find(x=>x[0]===it.n);
 if(def)return !!def[1](d);
 const nm=MQ.NORM(it.n);return !!nm&&d.includes(nm)};
MQ.chainHit=(cfg,kind,d)=>{const L=MQ.chainOf(cfg,kind);
 return L.map(it=>{try{return MQ.chainMatch(kind,it,d)}catch(e){return false}})};
MQ.chainDesc=(cfg,kind)=>{const L=MQ.chainOf(cfg,kind),ix={};L.forEach((x,i)=>ix[x.id]=i);
 const kids={};L.forEach((x,i)=>{const j=ix[x.a];if(j==null||j===i)return;(kids[j]=kids[j]||[]).push(i)});
 return L.map((x,i)=>{const seen=new Set,st=(kids[i]||[]).slice();while(st.length){const j=st.pop();if(seen.has(j)||j===i)continue;seen.add(j);st.push(...(kids[j]||[]))}return [...seen]})};
MQ.zn=(b,cfg,p)=>/^Z\d[A-I]?$/.test(b)?'زون '+b[1]+(b[2]?' عمارة '+b[2]:''):(MQ.bname(p,b,cfg)||b);
/* صفوف الواجهات/المناور: يرجع {u:[{kind,b,k,r,d}], bad:[{r,why}]} */
MQ.prepFac=(p,rows,cfg)=>{const u=[],bad=[];
 /* v15.5.35: المناور والواجهات بتتحسب في كل المشاريع اللي فيها عدد متسجل في الإعداد (مش قطعة 22 بس) */
 const unit=r=>{
  if(p==='s22')return r._b||'';
  if(p==='s1718'){let l=String(r.loc||'').trim().toUpperCase();if(l==='17'||l==='18')l='B'+l;return l==='B17'||l==='B18'?l:''}
  if(p==='jac'){const bl=MQ.jbs(r.loc);return bl.length===1?bl[0]:''}
  if(p==='m37')return '';
  return ''};
 const RX={fac:/(?:واجه|وجه)[اتةه]*\s*(?:رقم)?\s*\(?\s*(\d+)/,lw:/(?:منور|مناور)[اتةه]*\s*(?:رقم)?\s*\(?\s*(\d+)/};
 const X=p==='s22'?rows.map(r=>{const z=/ZONE\s*\((\d)\)/i.exec(String(r.loc||''));return z?Object.assign({},r,{_b:'Z'+z[1],_o:r}):r}):rows;
  for(const r of X){const fl=MQ.NORM(r.fl).replace(/\s+/g,'');const raw=MQ.dig(String(r.raw||''));
  const flb=fl.replace(/[0-9()]/g,'');
  let kind=/^(ال)?(وجهات|واجهات|وجهة|واجهة|وجه|واجه)$/.test(flb)?'fac':/منور|مناور/.test(flb)?'lw':'';
  if(!kind&&!MQ.normfl(r.fl)&&!fl&&/منور|مناور/.test(MQ.NORM(raw)))kind='lw';
  /* v15.5.60: لوج من غير عمود دور (زي مروج 37): الوجهة من خانة المكان أو من الوصف (وجهة رقم N) */
  if(!kind&&!MQ.normfl(r.fl)&&!fl&&!MQ.descfl(r.raw)&&(/^(ال)?(وجهات|واجهات|وجهة|واجهة)$/.test(MQ.NORM(String(r.loc||'')).replace(/[0-9()\s]/g,''))||/(?:واجه|وجه)[ةه]\s*(?:رقم)?\s*\(?\s*\d/.test(MQ.NORM(raw))))kind='fac';
  if(!kind)continue;
  const wk=MQ.FSET[kind].wk,b=unit(r),d=MQ.NORM(raw);
  const info={r,kind,b,k:0,d};
  const cnt=(b||p==='m37')?((cfg[p][kind]||{})[b]||0):0,free=p==='m37'&&!cnt;
  if(p!=='s22'&&!cnt&&!free)continue;
  if(!b&&p!=='m37'){bad.push(Object.assign(info,{why:'مفيش مكان معروف في خانة المكان (زون/مبنى)'}));continue}
  /* الرقم من الوصف، ولو مش مكتوب فيه ناخده من خانة الدور (منور 2 / واجهة 3 / واجهات 1) */
  const mk=RX[kind].exec(raw),mf=/(\d+)/.exec(fl),k=mk?+mk[1]:(mf?+mf[1]:0);
  info.k=k;
  if(!k){bad.push(Object.assign(info,{why:'مش مكتوب رقم ال'+wk+' (لا في الوصف ولا في خانة الدور)'}));continue}
  if(k>cnt&&!free){bad.push(Object.assign(info,{why:cnt?wk+' رقم '+k+' أكبر من العدد المسجل في الإعداد ('+cnt+')':'مفيش '+wk+'ات مسجلة للمكان ده في الإعداد'}));continue}
  const hit=MQ.chainHit(cfg,kind,d);
  if(!hit.some(Boolean)){bad.push(Object.assign(info,{why:'نوع الشغل مش واضح من الوصف'}));continue}
  u.push(Object.assign(info,{hit}))}
 const ok=new Set(u.map(x=>x.r._o||x.r)),seen=new Set;
  return{u,bad:bad.filter(x=>{const o=x.r._o||x.r;if(x.r._o&&(ok.has(o)||seen.has(o)))return false;seen.add(o);return true})}};
MQ.chainGrp=it=>{if(it.g)return it.g;const n=String(it.n||'');return /صرف|تغذي|سباك|قوايم|تكييف|ميكانيك/.test(n)?'ميكانيكا':/كهرب|انار|إنار|اضاءة|إضاءة/.test(n)?'كهرباء':'معماري'};
MQ.runFac=(p,rows,cfg)=>{const out=[],{u}=MQ.prepFac(p,rows,cfg),G={};
 for(const x of u){const key=x.kind+'|'+x.b+'|'+x.k;(G[key]=G[key]||{x,rs:[]}).rs.push(x)}
 /* v15.5.61: في «كل اللي متعملش خالص» الوجهات/المناور اللي ملهاش أي صف في اللوج (من 1 لحد العدد المسجل) بتطلع كمان */
 if(MQ.STRICT)for(const kind of['fac','lw']){const cn=(cfg[p]&&cfg[p][kind])||{};for(const b in cn){for(let k=1;k<=(+cn[b]||0);k++){const key=kind+'|'+b+'|'+k;if(!G[key])G[key]={x:{kind,b,k},rs:[]}}}}
 for(const key in G){const {x,rs}=G[key],S=MQ.FSET[x.kind],L=MQ.chainOf(cfg,x.kind),D=MQ.chainDesc(cfg,x.kind);
  const have=L.map((it,i)=>rs.filter(q=>q.hit[i]));
  L.forEach((it,i)=>{if(have[i].length)return;const later=D[i].filter(j=>have[j].length),tj=it.t?L.findIndex(y=>y.id===it.t):-1,trig=tj>=0&&tj!==i&&have[tj].length>0;if(!later.length&&!trig&&!MQ.STRICT)return;
   let d='';later.concat(trig?[tj]:[]).forEach(j=>have[j].forEach(q=>{const dt=q.r.date;if(dt&&(!d||dt<d))d=dt}));
   out.push({p,b:x.b,f:S.f,kind:x.kind,wk:S.wk,lab:it.n,miss:[x.k],grp:MQ.chainGrp(it),due:d})})}
 return out};
MQ.facBad=(p,rows,cfg)=>MQ.prepFac(p,rows,cfg).bad;
MQ.runInd=(p,rows,cfg)=>{const out=[];
 (cfg.ind||[]).forEach(e=>{if(e.p!==p||!e.name||!(e.items||[]).length)return;const en=MQ.NORM(e.name);if(!en)return;
  const ers=rows.filter(r=>r.s.includes(en));
  e.items.forEach(it=>{const nm=MQ.NORM(it);if(!nm)return;if(ers.some(r=>r.s.includes(nm)))return;
   out.push({p,b:'',f:'عناصر',lab:it,kind:'ind',ename:e.name,miss:null,grp:e.grp||'ميكانيكا',due:'',text:`${e.name} ملوش ريكوست ${it}.`})})});
 return out};
MQ.run=(p,rows,cfg)=>{const o=MQ.run0(p,rows,cfg);const ind=MQ.runInd(p,rows,cfg);if(MQ.CLUBS[p])return o.concat(ind);const f=MQ.runFac(p,rows,cfg);f.forEach(z=>z.text=MQ.sent(z,cfg));return o.concat(f,ind)};
MQ.bname=(p,b,cfg)=>{if(p==='s22'&&MQ.SPLIT[b])return 'زون '+b[1]+' ('+MQ.SPLIT[b].join(', ')+') – على الزون';const n=(cfg[p].bn||{})[b];if(n)return n;return b};
MQ.floorTxt=f=>f==='واجهات'||f==='مناور'?'':f==='PODIUM'?'البوديوم':f==='الخدمات'?'الخدمات':f==='البدروم'?'البدروم':f==='الجراج'?'الجراج':f==='الميزانين'?'الميزانين':'الدور '+MQ.FN[f];
MQ.sent=(o,cfg)=>{
 if(o.kind==='fac'||o.kind==='lw')return`${MQ.zn(o.b,cfg,o.p)} ${o.wk} رقم ${o.miss[0]} ملهاش ريكوست ${o.lab}.`;
 const bn=o.b?MQ.bname(o.p,o.b,cfg):'';const fn=MQ.floorTxt(o.f);const where=(fn+' '+bn).trim();
 const lab=o.lab;
 if(o.kind==='apts'&&o.miss&&o.miss.length)return o.miss.length===1?`شقة ${o.miss[0]} ${where} ملهاش ريكوست ${lab}.`:`شقق ${o.miss.join(' و')} ${where} ملهمش ريكوست ${lab}.`;
 if(lab.endsWith('السقف'))return`سقف ${where} ملهوش ريكوست ${lab.replace(' السقف','')}.`;
 if(lab.endsWith('الأعمدة'))return`أعمدة ${where} ملهاش ريكوست ${lab.replace(' الأعمدة','')}.`;
 return`${where} ملوش ريكوست ${lab}.`};
/* ===== تحضير الطلب (مسودة للمراجعة، مش بتتحفظ لوحدها) ===== */
MQ.WORD={'نجارة الأعمدة':'تسليم اعمال نجارة اعمدة','حدادة الأعمدة':'تسليم اعمال حدادة اعمدة','إذن صب الأعمدة':'اذن صب اعمدة','نجارة السقف':'تسليم اعمال نجارة سقف','حدادة السقف':'تسليم اعمال حدادة سقف','كهرباء السقف':'تسليم اعمال كهرباء سقف','إذن صب السقف':'اذن صب سقف','قد المباني':'تسليم اعمال قد مباني','رفع المباني':'تسليم اعمال رفع مباني','عزل وجه 1':'تسليم اعمال عزل وجه اول','عزل وجه 2':'تسليم اعمال عزل وجه ثاني','اختبار العزل':'تسليم اعمال اختبار عزل','طرطشة وفايبر':'تسليم اعمال طرطشة وفايبر','بؤج وأوتار':'تسليم اعمال بؤج واوتار','علب ومواسير وشدادات':'تسليم اعمال تاسيس علب ومواسير وشدادات كهرباء','صرف التكييف':'تسليم اعمال تاسيس صرف التكييف','ملو المحارة':'تسليم اعمال ملو محارة','معجون':'تسليم اعمال معجون','سيلر':'تسليم اعمال سيلر','صرف':'تسليم اعمال تاسيس صرف','تغذية':'تسليم اعمال تاسيس تغذية'};
MQ.formFor=(p,o)=>{
 if(MQ.NODRAFT[p])return null;
 const pour=/^إذن صب/.test(o.lab);
 if(p==='m37'){const g=o.grp;return pour?{id:'m37-pour'}:g==='معماري'?{id:'m37-arch'}:g==='كهرباء'?{id:'m37-elec'}:g==='ميكانيكا'?{id:'m37-mech'}:null}
 if(pour)return{id:p+'-pour'};
 const g=o.grp;
 if(g==='إنشائي')return{id:p+'-civil'};
 if(g==='معماري')return{id:p+'-arch'};
 if(p==='jac')return{id:g==='كهرباء'?'jac-elec':'jac-mech'};
 return{id:p+'-mepx',mark:g==='كهرباء'?'elec':'mech'}};
MQ.draft=(o,cfg,logs,ctr)=>{
 const ff=MQ.formFor(o.p,o);if(!ff)return null;
 const f=FORMS.find(x=>x.id===ff.id);if(!f)return null;
 const fac=o.kind==='fac'||o.kind==='lw',fn=MQ.floorTxt(o.f),apt=!fac&&o.miss&&o.miss.length?' شقة رقم ('+o.miss.join('و')+')':'';
 const word=(fac&&MQ.FWORD[o.lab])||MQ.WORD[o.lab]||('تسليم اعمال '+o.lab);
 let init={};const pour=/^إذن صب/.test(o.lab),elem=/السقف/.test(o.lab)?'سقف':'اعمدة';
 const bshort=o.p==='s22'?(o.b[2]?o.b.slice(0,2)+' عمارة '+o.b[2]:o.b):o.p==='jac'?o.b.replace('عمارة ','عمارة (')+(o.b.startsWith('عمارة')?')':''):'';
 /* v15.5.57: صيغة وصف الوجهات والشقق */
 const fwk=o.kind==='fac'?'وجهة':o.wk,floc=o.p==='s22'?'زون '+o.b[1]:o.p==='jac'?bshort:o.p==='s1718'?'عمارة ('+o.b+')':'';
 const ftxt=fac?`${word} ${fwk} رقم (${o.miss[0]}) ${floc}`.replace(/\s+/g,' ').trim():'';
 const dloc=apt&&o.p==='s22'?'زون '+o.b[1]+(o.b[2]?' عمارة ('+o.b[2]+')':''):bshort;
 if(o.p==='s22'){
  if(fac)init={desc:ftxt,loc:'ZONE ('+o.b[1]+')'};
  else if(pour){init={loc:fn+' '+bshort,elem:elem}}
  else init={desc:`${word}${apt} ${fn} ${dloc}`.replace(/\s+/g,' ').trim(),loc:'ZONE ('+o.b[1]+')'}}
 else if(o.p==='jac'){
  if(pour){init={loc:`${fn} ${bshort}`.trim(),elem:elem}}
  else init={desc:`${word}${apt} ${fn} ${bshort}`.replace(/\s+/g,' ').trim()}}
 else if(o.p==='m37'){
  if(pour){const lc=fn.replace(/^(الدور|دور)\s+/,'');init={elem:elem,loc:lc,desc:`${word} ${fn}`.replace(/\s+/g,' ').trim()}}
  else init={desc:`${word}${apt} ${fn}`.replace(/\s+/g,' ').trim()}}
 else{ // s1718
  if(pour)init={loc:fn,elem:elem,desc:'عمارة '+o.b};
  else init={bld:o.b,fl:o.f,desc:`${word}${apt} ${fn}`.replace(/\s+/g,' ').trim()}}
 if(fac&&o.p!=='s22'){init=o.p==='s1718'?{bld:o.b,desc:ftxt}:{desc:ftxt}}
 if(o.kind==='ind'){init={desc:`تسليم اعمال ${o.lab} ${o.ename}`.replace(/\s+/g,' ').trim(),raw:1}}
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
 for(const p of MQ.PROJ)add('الناقص: '+MQ.NAMES[p],MQ.NODRAFT[p]?'تقرير بس (مفيش نماذج)':'تقرير + تحضير الطلبات',()=>go(()=>missingReport(p),'الناقص – '+MQ.NAMES[p]));
 add('تقرير اللي اتعمل','اكتب أي بند وطلّعه PDF',()=>go(doneScreen,'تقرير اللي اتعمل'),'var(--pri)');
  add('بحث في كل المشاريع','دور على أي كلمة في كل اللوجات',()=>go(globalSearch,'بحث'),'var(--ok)');
 add('الطلبات المعلقة','كل الريكوستات اللي حالتها معلّق في كل المشاريع · اختار واطبع PDF واحد',()=>go(pendingScreen,'الطلبات المعلقة'),'var(--warn)');
 add('إعداد الهيكل','الأدوار والشقق وترتيب البنود',()=>go(setupScreen,'إعداد الهيكل'),'var(--mut)');
}

/* ===== سلسلة بنود المناور والوجهات (v15.5.35) ===== */
MQ.chainCard=(cfg,kind)=>{
 const L=MQ.chainOf(cfg,kind),t=kind==='fac'?'الوجهات':'المناور',id=kind==='fac'?'chf':'chl';
 return `<div class="card" id="${id}"><b>سلسلة بنود ${t}</b><div class="hint-s">البند بيبقى «مطلوب» لما البند اللي قبله (أو أي بند بعده في السلسلة) يكون اتعمل. «يطلع لما يتعمل» = بيطلع في الناقص لما البند ده يتعمل في نفس الوحدة، من غير ما يبقى في تسلسل (مثال: قوايم صرف تطلع لما دهان مادة يتعمل). «التخصص» بيحدد التبويب ونموذج الريكوست، وبيتخمّن من الاسم لو سيبته تلقائي. غيّر الاسم، اختار «بعد» مين، رتّب بالأسهم، أو زوّد بند جديد. «مستقل» = بيطلع في الناقص على طول. البند الجديد بيدوّر على كلماته في وصف الريكوست، فاكتب كلمة مميزة (مثال: سيلر).</div>
 <div class="chl" data-k="${kind}">${L.map((x,i)=>`<div class="chr" data-id="${esc(x.id)}"><span class="cn">${i+1}</span><input data-cn value="${esc(x.n)}" placeholder="اسم البند" aria-label="اسم البند"><span class="cw sel"><i>مطلوب بعد</i><select data-ca aria-label="مطلوب بعد"><option value="">مستقل</option>${L.filter(y=>y.id!==x.id).map(y=>`<option value="${esc(y.id)}" ${y.id===x.a?'selected':''}>${esc(y.n)}</option>`).join('')}</select></span><span class="cw sel"><i>يطلع لما يتعمل</i><select data-ct aria-label="يطلع لما يتعمل"><option value="">—</option>${L.filter(y=>y.id!==x.id).map(y=>`<option value="${esc(y.id)}" ${y.id===x.t?'selected':''}>${esc(y.n)}</option>`).join('')}</select></span><span class="cw sel"><i>التخصص</i><select data-cg aria-label="التخصص"><option value="">تلقائي (${esc(MQ.chainGrp(Object.assign({},x,{g:''})))})</option>${['معماري','ميكانيكا','كهرباء','إنشائي'].map(g=>`<option ${g===x.g?'selected':''}>${g}</option>`).join('')}</select></span><span class="cw kw"><i>كلمات المطابقة</i><input data-ck value="${esc(x.k)}" placeholder="اختياري" aria-label="كلمات المطابقة"></span><span class="cx"><button type="button" data-cu ${i===0?'disabled':''} aria-label="طلّع">▲</button><button type="button" data-cd ${i===L.length-1?'disabled':''} aria-label="نزّل">▼</button><button type="button" data-cx aria-label="امسح">✕</button></span></div>`).join('')}</div>
 <button type="button" class="secondary full" data-cadd style="margin-top:8px">+ أضف بند ${kind==='fac'?'للوجهات':'للمناور'}</button></div>`};
MQ.chainSave=(kind,L)=>{const c=MQ.cfg();delete c._ch;c.chain=c.chain||{};c.chain[kind]=L;MQ.put(JSON.stringify(c));return c};
/* ===== كروت المباني في إعداد الهيكل ===== */
MQ.bldHtml=(p,b,name,n,fc,lc,an)=>{
 const own=MQ.aptList(an);if(n!==null&&own.length)n=own.length;
 if(!document.getElementById('bldcss')){const c=document.createElement('style');c.id='bldcss';c.textContent=`
 .hint-s{font-size:13px;color:var(--mut);margin:4px 0 6px;line-height:1.7}
 .bld{border:1px solid var(--line);border-radius:14px;background:var(--card);margin:10px 0;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.06)}
 .bld .bh{display:flex;align-items:center;gap:8px;padding:10px 12px;background:linear-gradient(135deg,var(--pri),var(--pri2));color:#fff}
 .bld .bn{font-weight:800;font-size:16px}.bld .bs{margin-inline-start:auto;font-size:12px;opacity:.9;text-align:left}
 .bld .sx{padding:10px 12px;border-top:1px solid var(--line)}.bld .sx:first-of-type{border-top:0}
 .bld .sh{display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px}
 .bld .sh i{width:10px;height:10px;border-radius:3px;display:inline-block}
 .bld .sh .cnt{background:var(--bg);border-radius:999px;padding:1px 10px;font-size:13px;font-weight:800}
 .bld .sh .sp{margin-inline-start:auto;display:flex;gap:6px}
 .bld .sb{width:36px;height:36px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-size:22px;font-weight:800;line-height:1;cursor:pointer}
 .bld .sb:disabled{opacity:.35}.bld .sb:active{transform:scale(.94)}
 .bld .tls{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}
 .bld .tl{width:48px;border:1.5px solid var(--c);background:color-mix(in srgb,var(--c) 10%,transparent);border-radius:10px;text-align:center;padding:4px 0 5px}
 .bld .tl small{display:block;font-size:10.5px;color:var(--mut);line-height:1.3}.bld .tl b{font-size:18px;color:var(--ink);line-height:1.2}
 .bld .none{font-size:13px;color:var(--mut)}`;document.head.appendChild(c)}
 const sect=(attr,k,n,title,word,col,lim)=>n===null?'':`<div class="sx" style="--c:${col}"><div class="sh"><i style="background:${col}"></i><span>${title}</span><span class="cnt">${n}</span><span class="sp"><button type="button" class="sb" data-step="${k}" data-d="-1" ${n<=0?'disabled':''} aria-label="نقص">−</button><button type="button" class="sb" data-step="${k}" data-d="1" ${n>=lim?'disabled':''} aria-label="زيادة">+</button></span></div><div class="tls">${n?Array.from({length:n},(_,i)=>`<div class="tl"><small>${word}</small><b>${k==='n'&&own.length?own[i]:i+1}</b></div>`).join(''):'<span class="none">مفيش</span>'}</div><input type="hidden" ${attr}="${esc(b)}" value="${n}"></div>`;
 return `<div class="bld" data-bld="${esc(b)}" data-pp="${p}"><div class="bh"><span class="bn">${esc(name)}</span><span class="bs">${[n===null?'':n+' شقة في الدور',fc===null?'':fc+' واجهة',lc===null?'':lc+' منور'].filter(Boolean).join(' · ')}</span></div>`+
  sect('data-b','n',n,'الشقق (في كل دور سكني)','شقة','var(--ok)',40)+sect('data-lc','lc',lc,'المناور','منور','var(--warn)',20)+sect('data-fc','fc',fc,'الواجهات','واجهة','var(--pri2)',30)+'</div>'};
MQ.bldStep=(st)=>{const bx=st.closest('.bld');if(!bx)return;const g=a=>{const i=bx.querySelector('input['+a+']');return i?+i.value||0:null};
 const v={n:g('data-b'),lc:g('data-lc'),fc:g('data-fc')};const lim={n:40,lc:20,fc:30}[st.dataset.step];
 const ai=bx.querySelector('input[data-an]');let an=ai?ai.value:'';
 if(st.dataset.step){v[st.dataset.step]=Math.max(0,Math.min(lim,v[st.dataset.step]+(+st.dataset.d)));
  /* زرار الشقق + و− مع أرقام مكتوبة: يزود الرقم اللي بعده أو يشيل آخر رقم */
  const l=MQ.aptList(an);if(st.dataset.step==='n'&&l.length){if(+st.dataset.d>0)l.push(Math.max(...l)+1);else l.pop();an=l.join(', ');v.n=l.length}}
 const nm=bx.querySelector('.bn').textContent;const tmp=document.createElement('div');tmp.innerHTML=MQ.bldHtml(bx.dataset.pp,bx.dataset.bld,nm,v.n,v.fc,v.lc,an);bx.replaceWith(tmp.firstElementChild)};
MQ.ordScope=MQ.ordScope||'';
MQ.ordList=cfg=>MQ.ordScope?((cfg.porder[MQ.ordScope]&&cfg.porder[MQ.ordScope].length)?cfg.porder[MQ.ordScope]:cfg.order).filter(l=>MQ.LAB.includes(l)).concat(MQ.LAB.filter(l=>!(((cfg.porder[MQ.ordScope]&&cfg.porder[MQ.ordScope].length)?cfg.porder[MQ.ordScope]:cfg.order).includes(l)))):MQ.LAB;
MQ.ordBar=cfg=>`<div class="stb" id="ordsc" style="margin:6px 0"><button type="button" data-os="" class="${MQ.ordScope?'':'on'}">ترتيب العرض (كل المشاريع)</button>${MQ.PROJ.filter(p=>!MQ.CLUBS[p]).map(p=>`<button type="button" data-os="${p}" class="${MQ.ordScope===p?'on':''}">${esc(MQ.NAMES[p])}${MQ.isCustom(cfg,p)?' ●':''}</button>`).join('')}</div>`+(MQ.ordScope?`<div class="hint-s" style="background:var(--warnweak);border-radius:10px;padding:8px 10px;color:var(--ink)">⚠ ترتيب خاص بـ <b>${esc(MQ.NAMES[MQ.ordScope])}</b>: <b>الإنذار والناقص هيتبعوا الترتيب ده</b> للمشروع ده بس. لو بدّلت بندين، البند اللي بقى بعد التاني هيتطلب لما التاني يتعمل. ${MQ.isCustom(cfg,MQ.ordScope)?'(الترتيب متغيّر عن الافتراضي)':'(لسه على الافتراضي)'}</div>`:`<div class="hint-s">ده ترتيب العرض والطباعة بس. عشان تغيّر الإنذار لمشروع معيّن اختار المشروع من فوق.</div>`);
MQ.ordCommit=(c,arr)=>{if(MQ.ordScope){c.porder=c.porder||{};c.porder[MQ.ordScope]=arr}else{c.order=arr}MQ.put(JSON.stringify(c));if(!MQ.ordScope)MQ.setOrder(arr);else toast('غيّرت ترتيب '+MQ.NAMES[MQ.ordScope]+' – الإنذار هيتبع الترتيب الجديد')};
MQ.ordCur=c=>{const o=MQ.ordScope?((c.porder&&c.porder[MQ.ordScope]&&c.porder[MQ.ordScope].length)?c.porder[MQ.ordScope]:c.order):(c.order||MQ.BASE);return MQ.LAB.filter(l=>o.includes(l)).length?o.filter(l=>MQ.LAB.includes(l)).concat(MQ.LAB.filter(l=>!o.includes(l))):MQ.LAB.slice()};
function setupScreen(){
 const cfg=MQ.cfg();let h='';
 h+=`<div class="card"><b>ترتيب البنود</b><div class="hint-s">رتّب البنود زي ما تحب: اضغط ▲ و▼ أو اسحب البند بصباعك. الترتيب بيتحفظ على الجهاز وبيتطبّق على شاشة الناقص وتقرير/طباعة الـ PDF. (سلسلة الشقق «إمتى البند يبقى مطلوب» زي ما هي تحت – التغيير هنا لترتيب العرض والطباعة بس. سلسلة المناور والوجهات بقت تتعدّل من تحت، في كارت «سلسلة بنود الوجهات» و«سلسلة بنود المناور».)</div>${MQ.ordBar(cfg)}<div class="ord" id="ordl">${MQ.ordList(cfg).map((l,i,A)=>`<div class="ordr" draggable="true" data-lab="${esc(l)}"><span class="h">⠿</span><span class="n">${i+1}</span><span class="t">${esc(l)}</span><span class="b"><button type="button" data-mv="up" data-lab="${esc(l)}" ${i===0?'disabled':''} aria-label="طلّع">▲</button><button type="button" data-mv="down" data-lab="${esc(l)}" ${i===A.length-1?'disabled':''} aria-label="نزّل">▼</button></span></div>`).join('')}</div><button type="button" class="secondary full" id="ordrs" style="margin-top:10px">${MQ.ordScope?'رجّع ترتيب المشروع ده للافتراضي':'رجّع الترتيب الأصلي'}</button><details style="margin-top:12px"><summary style="cursor:pointer;font-size:13.5px;font-weight:800;color:var(--pri)">السلسلة (إمتى البند يبقى مطلوب)</summary><div style="font-size:13px;line-height:1.9;margin-top:6px;color:var(--mut)">نجارة / حدادة / إذن صب أعمدة ← السقف ← قد المباني ← رفع المباني ← طرطشة وفايبر ← بؤج وأوتار ← (علب ومواسير وشدادات + صرف التكييف) ← ملو المحارة ← معجون ← سيلر<br><b>سلسلة المياه:</b> تغذية ← عزل وجه 1 ← عزل وجه 2 ← اختبار العزل ← صرف (مستقلة عن المحارة، ومش بتتطلب في البدروم والجراج).<br><b>الواجهات:</b> طرطشة وفايبر ← بؤج وأوتار ← ملو المحارة ← تركيب GRC ← معالجة GRC ← دهان سيلر ← دهان مادة حوائط وGRC ← دهانات GRC (وتركيب طوب سورناجة وقرميد السطح مستقلين). <b>المناور:</b> طرطشة وفايبر ← بؤج وأوتار ← ملو المحارة ← دهان مادة. نفس البنود على كل الواجهات وكل المناور.<br>أي بند بيتحسب ناقص بس لو فيه خطوة بعده في نفس السلسلة اتطلبت.</div></details></div>`;
 h+=MQ.chainCard(cfg,'fac')+MQ.chainCard(cfg,'lw');
 for(const p of MQ.PROJ){const s=cfg[p];
  if(MQ.CLUBS[p]){h+=`<div class="card" data-p="${p}"><b>${MQ.NAMES[p]}</b><div style="font-size:13px;line-height:1.8;margin-top:4px">نادي: مفيش أماكن معرّفة. التقرير بيتابع اللوج كله بنفس ترتيب البنود، وبيطلع أي بند معروف اتنسى وفي بنود بعده اتعملت. أي ريكوست لشغل مش من البنود المعروفة (طرق، أسفلت، نجيل، تنسيق حدائق...) بيتجاهل تماماً.</div></div>`;continue}
  h+=`<div class="card" data-p="${p}"><b>${MQ.NAMES[p]}</b><div class="hint-s">كل مبنى كارت مستقل: المربعات بتوضّح الشقق والمناور والواجهات، وزراري + و− بيزودوا أو بينقصوا من الآخر. (الشقق: عددها في كل دور سكني)</div>`;
  for(const b in s.n){const sp=p==='s22'&&/^Z\d[A-I]$/.test(b);h+=MQ.bldHtml(p,b,MQ.bname(p,b,cfg)||b,s.n[b],sp?null:(s.fac||{})[b]||0,sp?null:(s.lw||{})[b]||0)}
   if(p==='s22')for(const z in MQ.SPLIT)h+=MQ.bldHtml(p,z,'زون '+z[1]+' ('+MQ.SPLIT[z].join(', ')+') – واجهات ومناور',null,(s.fac||{})[z]||0,(s.lw||{})[z]||0);
  h+=`<label>الأدوار الموجودة (اضغط للإيقاف والتشغيل)</label><div class="chips fl">`;
  MQ.ALLF.forEach(f=>{if(f==='الجراج'&&p!=='jac')return;if(f==='الميزانين'&&p!=='m37')return;if(f==='PODIUM'&&(p==='jac'||p==='m37'))return;const on=s.floors.includes(f);h+=`<button type="button" class="chip" data-f="${f}" style="${on?'background:var(--priweak);border-color:var(--pri)':'opacity:.5'}">${MQ.FN[f]}</button>`});
  h+=`</div><label>الأدوار السكنية (فيها شقق)</label><div class="chips rs">`;
  MQ.ALLF.forEach(f=>{if(!s.floors.includes(f)||['PODIUM','الجراج','البدروم','الخدمات','الميزانين'].includes(f))return;const on=s.res.includes(f);h+=`<button type="button" class="chip" data-r="${f}" style="${on?'background:var(--okweak);border-color:var(--ok)':'opacity:.5'}">${MQ.FN[f]}</button>`});
  h+='</div></div>';}
 h+='<div class="card"><b>بنود إضافية (بتضيفها بنفسك)</b><div style="font-size:13px;line-height:1.8;margin-top:4px">اضغط «أضف بند» واكتب اسمه زي ما بيتكتب في اللوج (مثال: سيراميك)، اختار التخصص و«مطلوب بعد» أنهي بند، وعلّم على المباني/الزونات اللي البند ده بيشتغل فيها. التقرير هيطلعلك الشقق اللي البند اللي قبله اتعمل ومفيش لهاش ريكوست للبند ده. مفيش حد لعدد البنود.</div><div id="xl">';
 cfg.extra.forEach(x=>{h+=`<div class="card" data-x="${esc(x.id)}" style="background:var(--bg)"><div class="row" style="flex-wrap:wrap;gap:6px"><input data-xn value="${esc(x.name)}" placeholder="اسم البند (مثال: سيراميك)" style="flex:1;min-width:140px"><select data-xg>${['إنشائي','معماري','كهرباء','ميكانيكا'].map(g=>`<option ${g===x.grp?'selected':''}>${g}</option>`).join('')}</select><select data-xa><option value="">مش مرتبط ببند (يطلع في الناقص على طول)</option><!--x-->${MQ.LAB.map(l=>`<option ${l===x.after?'selected':''}>مطلوب بعد: ${l}</option>`.replace('<option ','<option value="'+l+'" ')).join('')}</select></div>`;
  for(const p of MQ.PROJ){const bs=Object.keys(cfg[p].n);h+=`<div style="margin-top:4px"><small>${MQ.NAMES[p]}</small><div class="chips">`;
   bs.forEach(b=>{const on=x.on&&x.on[p]&&x.on[p].includes(b);h+=`<button type="button" class="chip" data-xb="${p}|${esc(b)}" style="${on?'background:var(--warnweak);border-color:var(--warn)':'opacity:.5'}">${esc(MQ.bname(p,b,cfg)||b)}</button>`});
   h+='</div></div>'}
  h+='<div style="margin-top:6px"><button type="button" class="chip" data-xdel style="color:var(--bad)">مسح البند ده</button></div></div>'});
 h+='</div><button type="button" class="secondary full" id="addx">+ أضف بند</button></div>';

 h+='<div class="card"><b>عناصر مستقلة (خزانات، بطاريات، غرف كهرباء...)</b><div style="font-size:13px;line-height:1.8;margin-top:4px">لشغل ليه عدد قليل في المشروع مش في كل شقة. أضف عنصر (مثال: خزان أرضي) واختار المشروع والتخصص واكتب بنوده، بند في كل سطر. أي بند مالوش ريكوست في اللوج (الوصف فيه اسم العنصر واسم البند) بيطلع في الناقص على طول من غير ما يكون وراه حاجة.</div><div id="il">';
 if(!document.getElementById('indcss')){const c=document.createElement('style');c.id='indcss';c.textContent=`
 .ind{border:1px solid var(--line);border-radius:14px;background:var(--card);margin:10px 0;overflow:hidden;box-shadow:0 1px 4px rgba(0,0,0,.06)}
 .ind .ih{display:flex;align-items:center;gap:8px;padding:10px 12px;background:linear-gradient(135deg,var(--pri),var(--pri2));color:#fff;font-weight:800}
 .ind .ih .ic{margin-inline-start:auto;font-size:12px;font-weight:600;background:rgba(255,255,255,.2);border-radius:999px;padding:2px 10px}
 .ind .ib{padding:10px 12px;display:grid;gap:8px}.ind .ib label{font-size:12px;color:var(--mut);margin:0 0 3px;display:block}
 .ind .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ind input,.ind select,.ind textarea{width:100%;box-sizing:border-box}
 .ind .pv{display:flex;flex-wrap:wrap;gap:5px}.ind .pv span{background:var(--priweak);color:var(--pri);border-radius:999px;padding:2px 10px;font-size:12.5px;font-weight:700}
 .ind .ft{padding:8px 12px;border-top:1px solid var(--line);text-align:left}`;document.head.appendChild(c)}
 cfg.ind.forEach(e=>{const its=e.items||[];h+=`<div class="ind" data-i="${esc(e.id)}"><div class="ih"><span>${esc(e.name||'عنصر جديد')}</span><span class="ic">${its.length} بند</span></div><div class="ib"><div><label>اسم العنصر (زي ما بيتكتب في اللوج)</label><input data-in value="${esc(e.name)}" placeholder="مثال: خزان أرضي"></div><div class="g2"><div><label>المشروع</label><select data-ip>${MQ.PROJ.map(q=>`<option value="${q}" ${q===e.p?'selected':''}>${MQ.NAMES[q]}</option>`).join('')}</select></div><div><label>التخصص</label><select data-ig>${['إنشائي','معماري','كهرباء','ميكانيكا'].map(g=>`<option ${g===e.grp?'selected':''}>${g}</option>`).join('')}</select></div></div><div><label>البنود (بند في كل سطر)</label><textarea data-ii rows="${Math.max(3,its.length+1)}" placeholder="عزل&#10;اختبار تسريب&#10;دهان">${esc(its.join('\n'))}</textarea></div>${its.length?`<div class="pv">${its.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}</div><div class="ft"><button type="button" class="chip" data-idel style="color:var(--bad)">مسح العنصر ده</button></div></div>`});
 h+='</div><button type="button" class="secondary full" id="addi">+ أضف عنصر</button></div>';
 h+='<div class="actions"><button class="primary full" id="sv">حفظ</button><button class="secondary" id="rs">رجوع للقيم الافتراضية</button></div>';
 app.innerHTML=h;
 {const cards=[...app.children].filter(x=>x.classList.contains('card'));
  cards[0].dataset.tab='o';app.querySelectorAll('[data-p]').forEach(d=>d.dataset.tab=d.dataset.p);
  const xc=app.querySelector('#xl'),ic=app.querySelector('#il');if(xc)xc.closest('.card').dataset.tab='x';if(ic)ic.closest('.card').dataset.tab='i';
  ['chf','chl'].forEach(id=>{const el=app.querySelector('#'+id);if(el)el.dataset.tab='o'});
  if(!document.getElementById('chcss')){const c=document.createElement('style');c.id='chcss';c.textContent=`
 .chl{display:grid;gap:7px}
 .chr{display:flex;flex-wrap:wrap;gap:6px;align-items:center;border:1px solid var(--line);border-radius:12px;padding:8px;background:var(--bg)}
 .chr .cn{width:20px;text-align:center;font-weight:800;font-size:13px;color:var(--mut)}
 .chr input[data-cn]{flex:1 1 calc(100% - 32px);min-width:0}
 .chr .cw{display:flex;flex-direction:column;gap:2px;min-width:0}
 .chr .cw>i{font-style:normal;font-size:11px;color:var(--mut);line-height:1.2}
 .chr .cw.sel{flex:1 1 150px}
 .chr .cw.kw{flex:1 1 120px}
 .chr .cw select,.chr .cw input{width:100%;box-sizing:border-box;min-width:0}
 .chr .cx{display:flex;gap:4px;margin-inline-start:0;align-self:flex-end}
 .chr .cx button{width:34px;height:34px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink);font-size:14px;cursor:pointer}
 .chr .cx button:disabled{opacity:.35}
 .chr .cx [data-cx]{color:var(--bad)}
 @media (min-width:700px){.chr{flex-wrap:nowrap}.chr input[data-cn]{flex:1 1 200px}.chr .cw.sel{flex:1 1 220px}.chr .cw.kw{flex:1 1 160px}.chr .cx{margin-inline-start:auto}}`;document.head.appendChild(c)}
  if(!document.getElementById('tabcss')){const c=document.createElement('style');c.id='tabcss';c.textContent=`.stb{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 10px}.stb button{border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:12px;padding:10px 14px;font:inherit;font-weight:700;font-size:14px;cursor:pointer}.stb button.on{background:linear-gradient(135deg,var(--pri),var(--pri2));border-color:var(--pri);color:#fff}.stb .hn{width:100%;font-size:13px;color:var(--ink);background:var(--card);border-radius:10px;padding:8px 10px}`;document.head.appendChild(c)}
  const tabs=[...MQ.PROJ.map(p=>[p,MQ.NAMES[p]]),['x','بنود إضافية'],['i','عناصر مستقلة'],['o','ترتيب البنود والسلاسل']];
  const bar=document.createElement('div');bar.className='stb';
  const show=t=>{MQ.setupTab=t;app.querySelectorAll('[data-tab]').forEach(d=>d.style.display=d.dataset.tab===t?'':'none');bar.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));const hn=bar.querySelector('.hn');if(hn)hn.style.display=t?'none':''};
  bar.innerHTML='<div class="hn">اختار المشروع أو القسم اللي عايز تعدّل فيه:</div>'+tabs.map(t=>`<button type="button" data-t="${t[0]}">${esc(t[1])}</button>`).join('');
  bar.onclick=e=>{const b=e.target.closest('button[data-t]');if(b)show(MQ.setupTab===b.dataset.t?'':b.dataset.t)};
  app.insertBefore(bar,app.firstChild);show(MQ.setupTab||'')}
 const read=()=>{const c=MQ.cfg();document.querySelectorAll('[data-p]').forEach(d=>{const p=d.dataset.p;d.querySelectorAll('input[data-b]').forEach(i=>c[p].n[i.dataset.b]=Math.max(0,+i.value||0));c[p].an=c[p].an||{};d.querySelectorAll('input[data-an]').forEach(i=>{const l=MQ.aptList(i.value);c[p].an[i.dataset.an]=i.value.trim();if(l.length)c[p].n[i.dataset.an]=l.length});c[p].fac=c[p].fac||{};c[p].lw=c[p].lw||{};d.querySelectorAll('input[data-fc]').forEach(i=>c[p].fac[i.dataset.fc]=Math.max(0,+i.value||0));d.querySelectorAll('input[data-lc]').forEach(i=>c[p].lw[i.dataset.lc]=Math.max(0,+i.value||0))});document.querySelectorAll('[data-i]').forEach(d=>{const e=c.ind.find(z=>String(z.id)===d.dataset.i);if(!e)return;e.name=d.querySelector('[data-in]').value.trim();e.p=d.querySelector('[data-ip]').value;e.grp=d.querySelector('[data-ig]').value;e.items=d.querySelector('[data-ii]').value.split('\n').map(s=>s.trim()).filter(Boolean)});return c};
 const xitem=(el,c)=>{const d=el.closest('[data-x]');return d?c.extra.find(z=>String(z.id)===d.dataset.x):null};
 app.onchange=e=>{const t=e.target;if(!t.dataset)return;
  {const cr=t.closest('.chr');if(cr){const box=cr.closest('.chl'),k=box.dataset.k,L=MQ.chainOf(MQ.cfg(),k).map(x=>({id:x.id,n:x.n,k:x.k,a:x.a,g:x.g||'',t:x.t||''})),i=L.findIndex(x=>x.id===cr.dataset.id);
    if(i<0)return;
    if(t.dataset.cn!=null)L[i].n=(t.value||'').trim()||L[i].n;else if(t.dataset.ca!=null)L[i].a=t.value;else if(t.dataset.ct!=null)L[i].t=t.value;else if(t.dataset.cg!=null)L[i].g=t.value;else if(t.dataset.ck!=null)L[i].k=t.value;else return;
    MQ.chainSave(k,L);
    if(t.dataset.cn!=null)box.querySelectorAll('.chr').forEach(r=>r.querySelectorAll('select[data-ca] option,select[data-ct] option').forEach(o=>{if(!o.value)return;const it=L.find(x=>x.id===o.value);if(it)o.textContent=it.n}));
    return}}
  const c=read();if(t.closest('[data-i]')){MQ.put(JSON.stringify(c));const bx=t.closest('[data-i]');const ce=c.ind.find(z=>String(z.id)===bx.dataset.i);if(ce){bx.querySelector('.ih span').textContent=ce.name||'عنصر جديد';bx.querySelector('.ic').textContent=ce.items.length+' بند'}return}const x=xitem(t,c);if(!x)return;
  if(t.dataset.xn!=null)x.name=t.value.trim();else if(t.dataset.xg!=null)x.grp=t.value;else if(t.dataset.xa!=null)x.after=t.value;else return;
  MQ.put(JSON.stringify(c))};
 app.onclick=e=>{
  {const add=e.target.closest('[data-cadd]');
   if(add){const k=add.closest('.card').querySelector('.chl').dataset.k,L=MQ.chainOf(MQ.cfg(),k).map(x=>({id:x.id,n:x.n,k:x.k,a:x.a,g:x.g||'',t:x.t||''}));
    L.push({id:k[0]+'u'+Date.now().toString(36),n:'بند جديد',k:'',a:L.length?L[L.length-1].id:''});
    MQ.chainSave(k,L);setupScreen();return}
   const cr=e.target.closest('.chr');
   if(cr){const box=cr.closest('.chl'),k=box.dataset.k,L=MQ.chainOf(MQ.cfg(),k).map(x=>({id:x.id,n:x.n,k:x.k,a:x.a,g:x.g||'',t:x.t||''})),id=cr.dataset.id,i=L.findIndex(x=>x.id===id);
    if(i<0)return;
    if(e.target.closest('[data-cx]')){const gone=L.splice(i,1)[0];L.forEach(x=>{if(x.a===id)x.a=gone.a||''})}
    else if(e.target.closest('[data-cu]')&&i>0){L.splice(i-1,0,L.splice(i,1)[0])}
    else if(e.target.closest('[data-cd]')&&i<L.length-1){L.splice(i+1,0,L.splice(i,1)[0])}
    else return;
    MQ.chainSave(k,L);setupScreen();return}}
  const osb=e.target.closest('[data-os]');if(osb){MQ.ordScope=osb.dataset.os;setupScreen();return}
  const stp=e.target.closest('[data-step]');if(stp){MQ.bldStep(stp);return}
  const mv=e.target.closest('[data-mv]');
  if(mv){const c=read();const arr=MQ.ordCur(c).slice();const lab=mv.dataset.lab,i=arr.indexOf(lab),j=i+(mv.dataset.mv==='up'?-1:1);
   if(i<0||j<0||j>=arr.length)return;arr.splice(j,0,arr.splice(i,1)[0]);MQ.ordCommit(c,arr);setupScreen();return}
  const ai=e.target.closest('#addi');
  if(ai){const c=read();c.ind.push({id:'i'+Date.now(),name:'',p:MQ.PROJ[0],grp:'ميكانيكا',items:[]});MQ.put(JSON.stringify(c));setupScreen();return}
  const di=e.target.closest('[data-idel]');
  if(di){const c=read();const d=di.closest('[data-i]');c.ind=c.ind.filter(z=>String(z.id)!==d.dataset.i);MQ.put(JSON.stringify(c));setupScreen();return}
  const ax=e.target.closest('#addx');
  if(ax){const c=read();c.extra.push({id:'x'+Date.now(),name:'',after:'سيلر',grp:'معماري',on:{}});MQ.put(JSON.stringify(c));setupScreen();return}
  const del=e.target.closest('[data-xdel]');
  if(del){const c=read();const d=del.closest('[data-x]');c.extra=c.extra.filter(z=>String(z.id)!==d.dataset.x);MQ.put(JSON.stringify(c));setupScreen();return}
  const t=e.target.closest('button.chip');if(!t)return;
  if(t.dataset.xb){const c=read();const x=xitem(t,c);if(!x)return;const[p,b]=t.dataset.xb.split('|');x.on=x.on||{};x.on[p]=x.on[p]||[];const i=x.on[p].indexOf(b);if(i>=0)x.on[p].splice(i,1);else x.on[p].push(b);
   MQ.put(JSON.stringify(c));
   const on=i<0;t.style.background=on?'var(--warnweak)':'';t.style.borderColor=on?'var(--warn)':'';t.style.opacity=on?'':'.5';return}
  const p=t.closest('[data-p]').dataset.p;const c=read();
  if(t.dataset.f){const s=c[p].floors,i=s.indexOf(t.dataset.f);if(i>=0){s.splice(i,1);c[p].res=c[p].res.filter(x=>x!==t.dataset.f)}else s.push(t.dataset.f)}
  else if(t.dataset.r){const s=c[p].res,i=s.indexOf(t.dataset.r);if(i>=0)s.splice(i,1);else s.push(t.dataset.r)}
  MQ.put(JSON.stringify(c));setupScreen()};
 $('#sv').onclick=()=>{MQ.put(JSON.stringify(read()));toast('اتحفظ')};
 {const ors=$('#ordrs');if(ors)ors.onclick=()=>{const c=read();if(MQ.ordScope){delete c.porder[MQ.ordScope];MQ.put(JSON.stringify(c))}else{c.order=MQ.BASE.slice();MQ.put(JSON.stringify(c));MQ.setOrder(c.order)}setupScreen();toast('رجعت الترتيب الأصلي')}}
 const rowOf=t=>t&&t.closest?t.closest('.ordr'):null;
 app.ondragstart=e=>{const r=rowOf(e.target);if(!r)return;MQ._drag=r.dataset.lab;r.classList.add('drag');try{e.dataTransfer.setData('text/plain',r.dataset.lab);e.dataTransfer.effectAllowed='move'}catch(x){}};
 app.ondragend=()=>{MQ._drag=null;app.querySelectorAll('.ordr').forEach(x=>x.classList.remove('drag','over'))};
 app.ondragover=e=>{const r=rowOf(e.target);if(!r||!MQ._drag)return;e.preventDefault();app.querySelectorAll('.ordr').forEach(x=>x.classList.remove('over'));r.classList.add('over')};
 app.ondrop=e=>{const r=rowOf(e.target);if(!r||!MQ._drag)return;e.preventDefault();const from=MQ._drag,to=r.dataset.lab;MQ._drag=null;if(from===to)return;
  const c=read();const arr=MQ.ordCur(c).slice();const i=arr.indexOf(from);if(i<0)return;arr.splice(i,1);const j=arr.indexOf(to);arr.splice(j<0?arr.length:j,0,from);
  MQ.ordCommit(c,arr);setupScreen()};
 $('#rs').onclick=()=>{MQ.put('{}');setupScreen();toast('رجعت للافتراضي')};
}
async function missingReport(p,flt){
 flt=flt||{b:'',f:'',g:''};
 app.innerHTML='<div class="card">بجهّز التقرير...</div>';
 let syncE='';try{const r=await logSyncPull();if(r.pulled.length)toast('اتحدّث لوج: '+r.pulled.join('، '));syncE=r.err||''}catch(e){}
 const cfg=MQ.cfg(),logs=await MQ.load(p);
 if(!logs){app.innerHTML=`<div class="card">مفيش لوج متخزن لـ ${MQ.NAMES[p]} على الجهاز ده.${syncE?'<br><br>'+esc(syncE):'<br>اعمل «نشر» من الكمبيوتر بالنسخة الجديدة وهينزل هنا لوحده.'}</div>`;return}
 MQ.STRICT=flt.m==='all';let all;try{all=MQ.run(p,logs.rows,cfg)}finally{MQ.STRICT=false}const done=MQ.done();
 const items=all.filter(o=>(!flt.b||o.b===flt.b)&&(!flt.f||o.f===flt.f)&&(!flt.g||o.grp===flt.g));
 const bl=[...new Set(all.map(o=>o.b))].filter(Boolean).sort(),fl=[...new Set(all.map(o=>o.f))].filter(Boolean).sort((a,b)=>MQ.fidx(a)-MQ.fidx(b));
 const sel=(id,l,opts,v)=>`<select id="${id}"><option value="">${l}</option>${opts.map(o=>`<option value="${esc(o[0])}" ${o[0]===v?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
 let h=`<div class="card"><b>${MQ.NAMES[p]}</b> · فيه ${items.length} ناقص${items.length!==all.length?' (من '+all.length+')':''}<br><small>اللوج: ${logs.rows.length} صف · ${logs.rows.filter(o=>o.k==='d').length} مقفول · ${logs.rows.filter(o=>o.k==='p').length} معلق · ${(()=>{try{return MQ.unmList(p,'all',logs.rows,cfg).length}catch(e){return 0}})()} مش متطابق. الطلبات الملغية بتتحسب موجودة.</small><div class="row" style="margin-top:6px"><select id="fm"><option value="" ${flt.m!=='all'?'selected':''}>الناقص بالترتيب (زي الأول)</option><option value="all" ${flt.m==='all'?'selected':''}>كل اللي متعملش خالص (بدون ترتيب)</option></select></div><div class="row" style="margin-top:6px">${bl.length>1?sel('fb','كل المباني',bl.map(b=>[b,MQ.bname(p,b,cfg)||b]),flt.b):''}${sel('ff','كل الأدوار',fl.map(f=>[f,MQ.FN[f]||f]),flt.f)}${sel('fg','كل التخصصات',['إنشائي','معماري','كهرباء','ميكانيكا'].map(x=>[x,x]),flt.g)}</div></div>`;
 if(items.length)h+=`<div class="actions">${!MQ.NODRAFT[p]?`<button class="primary full" id="dall">جهّز كل الناقص للمراجعة (${items.filter(o=>!done[[o.p,o.lab,o.b,o.f,(o.miss||[]).join(",")].join("|")]&&MQ.formFor(o.p,o)).length})</button>`:''}${!MQ.NODRAFT[p]?`<button class="primary full" id="bulkall" style="margin-top:6px;background:var(--pri)">كل الناقص مرة واحدة: مشاركة / تحميل / طباعة</button>`:''}</div><div class="actions" style="flex-wrap:wrap"><b style="width:100%">تصدير PDF (ملف منفصل لكل تخصص)</b>${['إنشائي','معماري','كهرباء','ميكانيكا'].filter(g=>all.some(o=>o.grp===g&&(!flt.b||o.b===flt.b)&&(!flt.f||o.f===flt.f))).map(g=>`<button class="secondary" data-pdf="${g}">${g}</button>`).join('')}<button class="primary" data-pdf="*">كل التخصصات (4 ملفات منفصلة)</button></div>`;
 const by={};items.forEach(o=>{const b=MQ.bname(p,o.b,cfg)||MQ.NAMES[p];((by[b]=by[b]||{})[o.grp]=by[b][o.grp]||[]).push(o)});
 for(const b of Object.keys(by).sort()){h+=`<div class="card"><b style="font-size:17px">${esc(b)}</b>`;
  for(const g of['إنشائي','معماري','كهرباء','ميكانيكا']){const L=by[b][g];if(!L)continue;L.sort((a,c)=>MQ.fidx(a.f)-MQ.fidx(c.f)||MQ.labIdx(a.lab)-MQ.labIdx(c.lab));
   h+=`<div style="margin-top:8px;background:var(--bg);padding:3px 8px;border-radius:8px"><b>${g}</b></div><ul style="margin:4px 0;padding:0;list-style:none">`;
   L.forEach(o=>{const k=[o.p,o.lab,o.b,o.f,(o.miss||[]).join(',')].join('|');const i=items.indexOf(o);
    h+=`<li style="padding:5px 0;border-bottom:1px solid var(--line);${done[k]?'opacity:.45':''}">${esc(o.text)}${!MQ.NODRAFT[p]?` <button class="chip" data-d="${i}">جهّز الطلب</button>`:''}</li>`});
   h+='</ul>'}
  h+='</div>'}
 if(!items.length)h+='<div class="card">مفيش ناقص بالفلتر ده.</div>';
 /* v15.5.55: كارت اللي مش متطابق فوق الصفحة ومتقسم بالتخصص */
 {const U=MQ.unmList(p,'all',logs.rows,cfg);if(U.length){const gs=['إنشائي','معماري','كهرباء','ميكانيكا'].map(g=>[g,U.filter(o=>o.grp===g).length]).filter(x=>x[1]);
  h=`<div class="card" style="border:2px solid var(--warn)"><b>مش متطابق (${U.length})</b><div class="actions"><button type="button" class="primary full" data-unm="all">PDF بالكل</button>${gs.map(([g,n])=>`<button type="button" class="primary full" data-unm="all:${g}">${g} (${n})</button>`).join('')}</div><details><summary>اعرض القايمة</summary><ul style="font-size:13px;line-height:1.8">${U.map(o=>`<li>${esc(o.text)}</li>`).join('')}</ul></details></div>`+h}}
 app.innerHTML=h;
 document.querySelectorAll('[data-unm]').forEach(bt=>bt.onclick=async()=>{try{toast('بجهّز الـ PDF...');await MQ.deliverPdf([await MQ.unmPdf(p,bt.dataset.unm,logs.rows,cfg)])}catch(e){toast('مقدرتش أعمل PDF: '+(e.message||''))}});
 const re=()=>missingReport(p,{b:($('#fb')||{}).value||'',f:$('#ff').value,g:$('#fg').value,m:$('#fm').value});
 ['#fb','#ff','#fg','#fm'].forEach(s=>{const e=$(s);if(e)e.onchange=re});
 app.onclick=e=>{const t=e.target.closest('[data-d]');if(!t)return;const o=items[+t.dataset.d],d=MQ.draft(o,cfg,logs,{});if(!d){toast('مفيش نموذج للبند ده');return}go(()=>MQ.openDraft(d),'مراجعة: '+d.o.lab)};
 document.querySelectorAll('[data-pdf]').forEach(bt=>bt.onclick=async()=>{try{toast('بجهّز الـ PDF...');const gs=bt.dataset.pdf==='*'?['إنشائي','معماري','كهرباء','ميكانيكا']:[bt.dataset.pdf];const fs=[];for(const g of gs){const it=items.filter(o=>o.grp===g);if(it.length)fs.push(await MQ.pdf(p,it,cfg,Object.assign({},flt,{g})))}await MQ.deliverPdf(fs)}catch(e){toast('مقدرتش أعمل PDF: '+(e.message||''))}});
 const ba=$('#bulkall');if(ba)ba.onclick=()=>{const ctr={};const L=items.filter(o=>!done[[o.p,o.lab,o.b,o.f,(o.miss||[]).join(',')].join('|')]).map(o=>MQ.draft(o,cfg,logs,ctr)).filter(Boolean);if(!L.length){toast('مفيش حاجة تتجهز (اللي اتعلّم خلص مش بيتحسب)');return}L.sort((x,y)=>String(x.init.date).localeCompare(String(y.init.date)));const jobs=L.map(d=>({f:d.f,v:draftVals(d),fixed:!!d.init.serial,d,g:d.o.grp||'أخرى'}));bulkDialog(jobs,{title:'كل الناقص — '+MQ.NAMES[p],alloc:allocSerials,onDone:js=>{js.forEach(j=>MQ.setDone(j.d.key,true));re()}})};
 const da=$('#dall');if(da)da.onclick=()=>{const ctr={};const L=items.map(o=>MQ.draft(o,cfg,logs,ctr)).filter(Boolean);go(()=>draftList(L,p),'مسودات للمراجعة')};
}
MQ.openDraft=d=>{formScreen(d.f,d.init);const b=document.createElement('p');b.className='card';b.style.fontSize='14px';b.innerHTML=`<label><input type="checkbox" id="dn" ${MQ.done()[d.key]?'checked':''}> علّمت إني خلصت الطلب ده (يطلع باهت في التقرير)</label>${d.back?'<br>الرقم '+esc(d.init.serial)+' رقم فرعي مؤقت (طلب قديم متأخر)، ومش بيغيّر عدّاد الأرقام.':''}`;app.insertBefore(b,app.firstChild);$('#dn').onchange=e=>MQ.setDone(d.key,e.target.checked)};
function draftList(L,p){
 const done=MQ.done();
 let h=`<div class="card"><b>${L.length} مسودة</b><br><small>مفيش حاجة اتحفظت. افتح كل واحدة، راجعها وعدّل وبعدين اعمل PDF. الأرقام اللي فيها شرطة (مثل 315-1) مؤقتة للطلبات المتأخرة.</small></div>`;
 L.forEach((d,i)=>{h+=`<button class="card btn-card" data-i="${i}" style="${done[d.key]?'opacity:.45':''}"><span><b>${esc(d.f.type)}${d.init.serial?' · '+esc(d.init.serial):''}</b><br><small>${esc(d.init.desc||(d.init.loc||'')+' '+(d.init.elem||''))}</small></span><span class="n">${esc(d.init.date)}</span></button>`});
 app.innerHTML=h;app.onclick=e=>{const t=e.target.closest('[data-i]');if(t){const d=L[+t.dataset.i];go(()=>MQ.openDraft(d),'مراجعة: '+d.o.lab)}};
}
const snorm=t=>dnorm(t).replace(/ئ/g,'ي').replace(/ؤ/g,'و').replace(/ثالث/g,'تالت').replace(/ثاني/g,'تاني').replace(/ثامن/g,'تامن').replace(/واجه/g,'وجه');
async function globalSearch(){
 app.innerHTML='<div class="card"><input id="gq" placeholder="اكتب جزء من الوصف أو رقم الشقة أو الدور..." style="width:100%"></div><div id="gr"></div>';
 let syncE='';try{const r=await logSyncPull();if(r.pulled.length)toast('اتحدّث لوج: '+r.pulled.join('، '));syncE=r.err||''}catch(e){}
 const data={};for(const p of MQ.PROJ){const l=await MQ.load(p);if(l)data[p]=l.rows.map(r=>({p,r,t:snorm([r.raw,r.loc,r.fl,r.act].join(' '))}))}
 if(!Object.keys(data).length)$('#gr').innerHTML='<div class="card wa">مفيش لوجات على الجهاز ده. '+(syncE?esc(syncE):'اعمل «نشر» من الكمبيوتر بالنسخة الجديدة واللوجات هتنزل هنا لوحدها.')+'</div>';
 let lim=80;const run=()=>{const q=dtoks($('#gq').value).concat(dnorm($('#gq').value).split(' ').filter(x=>/^\d+$/.test(x)));const qs=[...new Set(snorm($('#gq').value).split(' ').filter(Boolean))];
  if(!qs.length){$('#gr').innerHTML='';return}
  const res=[];for(const p in data)for(const x of data[p])if(qs.every(w=>x.t.includes(w)))res.push(x);
  res.sort((a,b)=>String(b.r.date).localeCompare(String(a.r.date)));
  $('#gr').innerHTML=`<div class="card"><b>${res.length}</b> نتيجة${res.length>lim?' (أول '+lim+')':''}</div>`+res.slice(0,lim).map(x=>`<div class="card" style="font-size:14px"><b>${esc(MQ.NAMES[x.p])}</b> · ${esc(x.r.sheet)} · رقم ${esc(x.r.nu)} · ${esc(x.r.date)}${x.r.k==='x'?' · ملغي':x.r.k==='d'?' · مغلق':' · معلّق'}<br>${esc(x.r.raw)}<br><small>${esc([x.r.loc,x.r.fl].filter(Boolean).join(' · '))}</small></div>`).join('')+(res.length>lim?'<button class="secondary full" id="gmore">عرض الباقي ('+(res.length-lim)+')</button>':'');const mb=$('#gmore');if(mb)mb.onclick=()=>{lim=res.length;run()}};
 let tm;$('#gq').oninput=()=>{lim=80;clearTimeout(tm);tm=setTimeout(run,250)};
}

/* ===== الطلبات المعلقة: شاشة اختيار وطباعة PDF واحد ===== */
const pendT=r=>r.T==='CIVIL'&&/^\s*كهرب/.test(r.act||'')&&!/حداد|نجار|خرسان/.test(r.raw||'')?'ELEC':r.T;
function pendForm(p,r){
 const T=pendT(r),pour=r.sh==='CPR';let id=null;
 if(p==='s22')id=pour?'s22-pour':T==='CIVIL'?'s22-civil':T==='ARCH'?'s22-arch':(T==='ELEC'||T==='MEC')?'s22-mepx':null;
 else if(p==='jac')id=pour?'jac-pour':T==='CIVIL'?'jac-civil':T==='ARCH'?'jac-arch':T==='ELEC'?'jac-elec':T==='MEC'?'jac-mech':null;
 else if(p==='s1718')id=pour?'s1718-pour':T==='CIVIL'?'s1718-civil':T==='ARCH'?'s1718-arch':(T==='ELEC'||T==='MEC')?'s1718-mepx':null;
 else if(p==='s35')id=pour?'s35-pour':T==='CIVIL'?'s35-civil':(T==='ELEC'||T==='MEC')?'s35-mepx':null;
 else if(p==='m40')id=pour?'m40-pour':T==='CIVIL'?'m40-civil':T==='ARCH'?'m40-arch':T==='ELEC'?'m40-elec':T==='MEC'?'m40-mech':null;
 else if(p==='m37')id=pour?'m37-pour':T==='ARCH'?'m37-arch':T==='ELEC'?'m37-elec':T==='MEC'?'m37-mech':null;
 return id?(FORMS.find(x=>x.id===id)||null):null;
}
function pendVals(p,f,r){
 const cl=t=>String(t||'').replace(/\s+/g,' ').trim();
 const v={serial:String(r.nu||''),date:r.date||today()};
 if(p==='m37'){const P={'m37-arch':'AZ-B37-IR-ARCH-','m37-elec':'AZ-B37-IR-ELEC-','m37-mech':'AZ-B37-IR-MEC-','m37-pour':'AZ-B37-CPR-STR-'}[f.id];if(P)v.serial=P+v.serial}
 const fn=MQ.normfl(r.fl),ft=fn?MQ.floorTxt(fn):cl(r.fl);
 if(f.marks)v.mark=pendT(r)==='ELEC'?'elec':'mech';
 if(f.id.endsWith('pour')){
  const base=cl(String(r.raw||'').replace(/^[اأإ]ذن\s*صب\s*/,''));
  if(f.fields.some(x=>x.k==='desc'))v.desc=cl(r.raw);
  v.elem=p==='s1718'?'':(p==='m37'?((/(سقف|اعمدة|أعمدة|حوائط|سلالم|قواعد|ميدة|كمرات|بلاطة|اساسات|أساسات|رامب)/.exec(base)||[])[1]||base):base);
  if(f.fields.some(x=>x.k==='loc'))v.loc=(p==='m37'?ft.replace(/^(الدور|دور)\s+/,''):ft+(p==='s22'||p==='jac'?(r.loc?' '+cl(r.loc):''):'')).trim();
 }else{
  v.desc=cl(r.raw);
  if(f.fields.some(x=>x.k==='loc')){const m=/Z(?:ONE)?\s*\(?\s*(\d)/i.exec(String(r.loc||''));v.loc=m?'ZONE ('+m[1]+')':cl(r.loc)}
  if(p==='m37')v.bld='37';else if(f.fields.some(x=>x.k==='bld')){{const l=cl(String(r.loc||'').toUpperCase());v.bld=/17/.test(l)?'B17':/18/.test(l)?'B18':''}}
  if(f.fields.some(x=>x.k==='fl'))v.fl=p==='m37'?cl(r.fl||r.loc):(fn||cl(r.fl));
 }
 f.fields.filter(x=>x.kind==='text'&&v[x.k]==null).forEach(x=>v[x.k]=x.def_||'');
 return v;
}
async function pendListPages(title,rows){
 const S=2,PW=595,PH=842,M=42,W=(PW-2*M)*S;
 await Promise.all(['400','700'].map(w=>document.fonts.load(w+' 20px NotoA','ابجد 12 ab')));
 const mc=document.createElement('canvas');mc.width=10;mc.height=10;const mx=mc.getContext('2d');mx.direction='rtl';
 const wrap=(t,sz,b,w)=>{mx.font=(b?'700 ':'400 ')+sz*S+'px NotoA,Arial,sans-serif';const L=[];let cur='';for(const x of String(t).split(/\s+/)){if(!x)continue;const tr=cur?cur+' '+x:x;if(cur&&mx.measureText(tr).width>w){L.push(cur);cur=x}else cur=tr}if(cur)L.push(cur);return L};
 const items=rows.map(r=>({t:'#'+r.nu+' · '+(r.date||'')+' · '+String(r.raw||'').replace(/\s+/g,' ').trim()}));
 items.forEach(it=>{it.lines=wrap(it.t,11,false,W-14*S);it.h=it.lines.length*11*1.5+6});
 const pgs=[[]];let y=M+34;const bottom=PH-M-14;
 items.forEach(it=>{if(y+it.h>bottom&&pgs[pgs.length-1].length){pgs.push([]);y=M+16}it.y=y;pgs[pgs.length-1].push(it);y+=it.h});
 const out=[];
 for(let pi=0;pi<pgs.length;pi++){
  const cv=document.createElement('canvas');cv.width=PW*S;cv.height=PH*S;const c=cv.getContext('2d');
  c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.fillStyle='#000';c.textBaseline='top';c.direction='rtl';c.textAlign='right';
  const R=(PW-M)*S;
  if(pi===0){c.font='700 '+15*S+'px NotoA,Arial,sans-serif';c.fillText(title,R,M*S)}
  c.font='400 '+11*S+'px NotoA,Arial,sans-serif';
  for(const it of pgs[pi]){it.lines.forEach((ln,i)=>c.fillText(ln,R-12*S,it.y*S+i*11*1.5*S));
   c.beginPath();c.arc(R-4*S,it.y*S+11*1.5*S/2,2*S,0,7);c.fill()}
  c.font='400 '+9*S+'px NotoA,Arial,sans-serif';c.fillStyle='#666';c.textAlign='center';c.fillText('صفحة '+(pi+1)+' من '+pgs.length,PW*S/2,(PH-M+4)*S);
  const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',.9));
  out.push({jpg:new Uint8Array(await blob.arrayBuffer()),pw:PW,ph:PH,iw:cv.width,ih:cv.height})}
 return out;
}
async function pendingScreen(){
 app.innerHTML='<div class="card">بجهّز الطلبات المعلقة...</div>';
 let syncE='';try{const r=await logSyncPull();if(r.pulled.length)toast('اتحدّث لوج: '+r.pulled.join('، '));syncE=r.err||''}catch(e){}
 const groups=[];let total=0;
 for(const p of MQ.PROJ){const logs=await MQ.load(p).catch(()=>null);if(!logs)continue;
  const rows=logs.rows.filter(x=>x.k==='p');if(!rows.length)continue;
  groups.push({p,rows:rows.map(r=>({p,r,f:pendForm(p,r)}))});total+=rows.length}
 if(!groups.length){app.innerHTML='<div class="card">مفيش طلبات معلقة في اللوجات اللي على الجهاز ده.'+(syncE?'<br><br>'+esc(syncE):'')+'</div>';return}
 groups.forEach(g=>g.rows.forEach(o=>{o.sel=false;const r=o.r;o.cat=r.sh==='CPR'?'pour':({CIVIL:'civil',ARCH:'arch',ELEC:'elec',MEC:'mech'})[pendT(r)]||'other'}));
 const CATS=[['civil','إنشائي'],['arch','معماري'],['elec','كهرباء'],['mech','ميكانيكا'],['pour','إذن صب'],['other','أخرى']];
 let cur=groups.length===1?groups[0].p:'*',tr='*';
 const inP=g=>cur==='*'?groups:groups.filter(x=>x.p===cur);
 const vis=()=>{const o=[];inP().forEach(g=>g.rows.forEach((r,i)=>{if(tr==='*'||r.cat===tr)o.push({o:r,g,i})}));return o};
 const cnt=rs=>rs.filter(x=>x.sel).length;
 const allRows=()=>groups.flatMap(g=>g.rows);
 const view=()=>{
  const V=vis(),all=cnt(allRows()),here=V.filter(x=>x.o.sel).length;
  const chip=(on,attr,txt)=>`<button class="chip" ${attr} style="${on?'background:var(--acc);color:#fff':''}">${txt}</button>`;
  let h=`<div class="card"><b>${total} طلب معلّق</b> في ${groups.length} مشروع<br><small>اختار المشروع وبعدين التخصص، علّم اللي عايز تطبعه (مفيش حاجة معلّمة من الأول). التعليم بيفضل محفوظ لما تنقل بين المشاريع والتخصصات.</small>
  <label style="margin-top:8px">المشروع</label><div class="chips" id="cp">${chip(cur==='*','data-p="*"','كل المشاريع')}`+groups.map(g=>chip(cur===g.p,`data-p="${g.p}"`,`${esc(MQ.NAMES[g.p])} (${cnt(g.rows)}/${g.rows.length})`)).join('')+`</div>
  <label>التخصص</label><div class="chips" id="ct">${chip(tr==='*','data-c="*"','كل التخصصات')}`+CATS.map(([k,n])=>{const rs=inP().flatMap(g=>g.rows.filter(r=>r.cat===k));return rs.length?chip(tr===k,`data-c="${k}"`,`${n} (${cnt(rs)}/${rs.length})`):''}).join('')+`</div>
  <div class="row" style="margin-top:8px"><button class="secondary" id="pa">تحديد الكل في العرض ده (${V.length})</button><button class="secondary" id="pn">إلغاء التحديد في العرض ده</button></div></div>`;
  h+=`<div class="card">`+(V.length?V.map(x=>{const o=x.o;return `<label style="display:flex;gap:8px;align-items:flex-start;padding:5px 0;border-bottom:1px solid var(--line);font-size:14px"><input type="checkbox" data-g="${x.g.p}" data-i="${x.i}" ${o.sel?'checked':''} style="margin-top:3px"><span>${cur==='*'?'<small>'+esc(MQ.NAMES[x.g.p])+'</small><br>':''}<b>#${esc(o.r.nu)}</b> · ${esc(o.r.date||'')} · ${esc(o.r.sheet)}${o.f?'':' <span class="wa">(من غير نموذج)</span>'}<br><small>${esc(String(o.r.raw||'').replace(/\s+/g,' ').trim())}</small></span></label>`}).join(''):'مفيش طلبات في العرض ده.')+'</div>';
  h+=`<div class="actions"><button class="primary full" id="pp1">اطبع المحدد في العرض ده (${here})</button><button class="secondary full" id="pp">اطبع كل المحدد في كل المشاريع (${all})</button></div><div id="pprog" class="note" style="text-align:center"></div>`;
  app.innerHTML=h;
  app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{cur=b.dataset.p;if(tr!=='*'&&!inP().some(g=>g.rows.some(r=>r.cat===tr)))tr='*';view();window.scrollTo(0,0)});
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{tr=b.dataset.c;view();window.scrollTo(0,0)});
  app.querySelectorAll('input[type=checkbox]').forEach(c=>c.onchange=()=>{const g=groups.find(x=>x.p===c.dataset.g);g.rows[+c.dataset.i].sel=c.checked;upd()});
  const upd=()=>{
   app.querySelectorAll('[data-p]').forEach(b=>{const t=b.dataset.p;b.textContent=t==='*'?'كل المشاريع':MQ.NAMES[t]+' ('+cnt(groups.find(g=>g.p===t).rows)+'/'+groups.find(g=>g.p===t).rows.length+')'});
   app.querySelectorAll('[data-c]').forEach(b=>{const k=b.dataset.c;if(k==='*')return;const rs=inP().flatMap(g=>g.rows.filter(r=>r.cat===k));b.textContent=CATS.find(x=>x[0]===k)[1]+' ('+cnt(rs)+'/'+rs.length+')'});
   $('#pp1').textContent='اطبع المحدد في العرض ده ('+vis().filter(x=>x.o.sel).length+')';
   $('#pp').textContent='اطبع كل المحدد في كل المشاريع ('+cnt(allRows())+')'};
  $('#pa').onclick=()=>{V.forEach(x=>x.o.sel=true);view()};
  $('#pn').onclick=()=>{V.forEach(x=>x.o.sel=false);view()};
  const run=async scope=>{
   const prog=$('#pprog');
   try{
    const picked=(scope==='*'?allRows():vis().map(x=>x.o)).filter(o=>o.sel);
    if(!picked.length){prog.textContent='علّم طلب واحد على الأقل';return}
    const pages=[],lists={};let n=0;
    for(const o of picked){n++;prog.textContent=`بجهّز ${n} / ${picked.length} ...`;
     if(o.f)pages.push(await pageJpeg(o.f,pendVals(o.p,o.f,o.r)));
     else (lists[o.p]=lists[o.p]||[]).push(o.r)}
    for(const p of MQ.PROJ)if(lists[p]){const lp=await pendListPages('طلبات معلقة من غير نموذج: '+MQ.NAMES[p],lists[p]);lp.forEach(x=>pages.push(x))}
    const blob=pdfFromPages(pages);
    await MQ.deliverPdf([new File([blob],'pending-'+(scope==='*'?'all':(cur==='*'?'view':cur)+(tr==='*'?'':'-'+tr))+'-'+today()+'.pdf',{type:'application/pdf'})]);
    prog.textContent='';
   }catch(e){prog.textContent='حصل خطأ: '+(e.message||'')}
  };
  $('#pp').onclick=()=>run('*');$('#pp1').onclick=()=>run('v');
 };
 view();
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

/* ===== تقرير اللي اتعمل: أي بند أو كلمة (v15.5.50) ===== */
MQ.doneRows=(rows,q)=>{q=String(q||'').trim();const it=MQ.ITEMS.find(x=>x[0]===q);if(it)return rows.filter(it[3]);
 /* v15.5.51: كلمة الواجهات/المناور تشتغل لوحدها أو مع اسم الشغل (محارة الوجهات) */
 const n=r=>MQ.NORM(String(r.fl||'')+' '+String(r.raw||''));
 const isFac=r=>/واجه|وجهات|وجه[ةه]/.test(n(r))||/^(ال)?وجه$/.test(MQ.NORM(String(r.fl||'')).replace(/[0-9()\s]/g,''));
 const isLw=r=>/منور|مناور/.test(n(r));
 const tests=String(q).split(/\s+/).filter(Boolean).map(x=>{
  if(/^(ال)?([وا]*جه(ات|ة|ه)|واجه[ةه]?)$/.test(x))return isFac;
  if(/^(ال)?(مناور|منور)$/.test(x))return isLw;
  let k=MQ.NORM(x);k=k.length>3?k.replace(/^ال/,''):k;return r=>n(r).includes(k)});
 return tests.length?rows.filter(r=>tests.every(f=>f(r))):[]};
/* v15.5.52: تقرير الريكوستات اللي مش متطابقة */
MQ.unmList=(p,kind,rows,cfg)=>{const[k0,only]=String(kind).split(':');kind=k0;const G={CIVIL:'إنشائي',ARCH:'معماري',ELEC:'كهرباء',MEC:'ميكانيكا'};
 const L=kind==='all'?MQ.unmAll(p,rows,cfg):kind==='fac'?MQ.facBad(p,rows,cfg).map(x=>({r:x.r._o||x.r,why:x.why})):rows.filter(r=>r.T!=='CIVIL'&&r.sh!=='CPR'&&!/منور|مناور|واجه|وجهات/.test(String(r.fl)+' '+String(r.raw))&&!MQ.ITEMS.some(x=>MQ.ZONEL.includes(x[0])&&x[3](r))&&MQ.s22b(r).unk).map(r=>({r,why:'مش مكتوب اسم العمارة'}));
 return L.map(({r,why})=>({b:why,f:MQ.normfl(r.fl),lab:'',grp:G[r.T]||'معماري',text:['ريكوست '+(r.nu||'—'),String(r.raw||'').replace(/\s+/g,' ').trim(),r.loc,r.fl,r.date].filter(Boolean).join(' · ')+' ⟵ السبب: '+(why==='مش متطابق مع أي بند'?'مفيش في الوصف اسم بند من بنود المتابعة'+(r.T?'':' ومفيش تخصص للريكوست'):why)})).filter(o=>!only||o.grp===only)};
/* v15.5.53: أي ريكوست مش متطابق، مع كل الأسباب */
MQ.unmAll=(p,rows,cfg)=>{const out=[],ex=(cfg.extra||[]).map(x=>x.name&&MQ.NORM(x.name)).filter(Boolean),club=!!MQ.CLUBS[p];
 for(const r of rows){const why=[];
  const fc=club?{u:[],bad:[]}:MQ.prepFac(p,[r],cfg);
  if(fc.u.length)continue;
  if(fc.bad.length)why.push(fc.bad[0].why);
  else{const hit=MQ.ITEMS.filter(x=>x[3](r)),extra=ex.some(n=>String(r.s).includes(n));
   if(!hit.length&&!extra)why.push('مش متطابق مع أي بند');
   else if(!club){const pr=MQ.prep(p,[r]);
    if(!pr.length)why.push('المكان أو الدور مش واضح');
    else if(!pr.some(x=>cfg[p].floors.includes(x.f)))why.push('الدور مش متفعّل في الإعدادات');
    else if(hit.length&&hit.every(x=>x[1]==='apt')&&!MQ.apts(r.s).size)why.push('مش مكتوب رقم الشقة (اتحسب لكل الشقق)');
    else if(p==='s22'&&MQ.s22b(r).unk&&r.T!=='CIVIL'&&r.sh!=='CPR'&&hit.length&&hit.every(x=>x[2]!=='إنشائي'&&!MQ.ZONEL.includes(x[0])))why.push('مش مكتوب اسم العمارة (اتحسب للعمارتين)')}}
  if(why.length)out.push({r,why:why[0]})}
 return out};
MQ.unmPdf=(p,kind,rows,cfg)=>{const g=String(kind).split(':')[1]||'';/* كل تخصص باسم ملف وعنوان مختلف */
 return MQ.pdf(p,MQ.unmList(p,kind,rows,cfg),cfg,{title:'ريكوستات مش متطابقة: '+MQ.NAMES[p]+(g?' – '+g:''),file:'unmatched-'+p+'-'+({'إنشائي':'civil','معماري':'arch','كهرباء':'elec','ميكانيكا':'mech'}[g]||(kind==='all'?'all':kind))})};
function doneScreen(){
 const opts=['الواجهات','المناور'].concat(MQ.ITEMS.map(x=>x[0]));
 app.innerHTML=`<div class="card"><b>تقرير اللي اتعمل</b><label>المشروع</label><select id="dp">${MQ.PROJ.map(p=>`<option value="${p}">${MQ.NAMES[p]}</option>`).join('')}</select><label>البند (اختار أو اكتب أي كلمة)</label><input id="dq" list="dl" placeholder="مثال: الواجهات، المناور، ملو المحارة، سيراميك"><datalist id="dl">${opts.map(o=>`<option value="${esc(o)}">`).join('')}</datalist><div class="actions"><button class="primary full" id="dgo">اعرض</button></div></div><div id="dres"></div>`;
 $('#dgo').onclick=async()=>{const p=$('#dp').value,q=$('#dq').value.trim(),box=$('#dres');if(!q){toast('اكتب البند الأول');return}
  try{await logSyncPull()}catch(e){}
  const logs=await MQ.load(p);if(!logs){box.innerHTML='<div class="card">مفيش لوج للمشروع ده على الجهاز.</div>';return}
  const G={CIVIL:'إنشائي',ARCH:'معماري',ELEC:'كهرباء',MEC:'ميكانيكا'};
  const items=MQ.doneRows(logs.rows,q).map(r=>({b:String(r.loc||'').trim()||'بدون مكان',f:MQ.normfl(r.fl),lab:q,grp:G[r.T]||'معماري',text:[r.fl,r.raw,'ريكوست '+(r.nu||'—'),r.date].filter(Boolean).join(' · ')}));
  box.innerHTML=`<div class="card"><b>${items.length} ريكوست</b>${items.length?'<div class="actions"><button class="primary full" id="dsv">حفظ PDF</button><button class="primary full" id="dpr">طباعة</button></div>':''}<ul style="font-size:13px;line-height:1.9">${items.map(o=>`<li><b>${esc(o.b)}</b> – ${esc(o.text)}</li>`).join('')}</ul></div>`;
  if(!items.length)return;const make=()=>MQ.pdf(p,items,MQ.cfg(),{title:'تقرير اللي اتعمل: '+q+' – '+MQ.NAMES[p]});
  $('#dsv').onclick=async()=>MQ.dlFiles([await make()]);$('#dpr').onclick=async()=>MQ.printFiles([await make()])}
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
 const cfgN=b=>flt&&flt.title?b:MQ.bname(p,b,cfg)||MQ.NAMES[p];
 const blocks=[];
 const title=flt&&flt.title?flt.title:'تقرير الناقص: '+MQ.NAMES[p]+(flt&&flt.g?' – '+flt.g:'');
 const d=new Date(),ds=d.toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric'});
 blocks.push({k:'t',text:title,size:20,bold:true,gap:4});
 blocks.push({k:'s',text:'بتاريخ '+ds+' · الإجمالي: '+items.length+(flt&&flt.title?' ريكوست':' ريكوست ناقص')+(flt&&flt.b?' · '+cfgN(flt.b):'')+(flt&&flt.f?' · '+(MQ.FN[flt.f]||flt.f):''),size:11,bold:false,gap:10});
 const by={};items.forEach(o=>{const b=cfgN(o.b);((by[b]=by[b]||{})[o.grp]=by[b][o.grp]||[]).push(o)});
 for(const b of Object.keys(by).sort()){
  const n=Object.values(by[b]).reduce((a,l)=>a+l.length,0);
  blocks.push({k:'b',text:b+' ('+n+')',size:15,bold:true,gap:6,keep:3});
  for(const g of['إنشائي','معماري','كهرباء','ميكانيكا']){const L=by[b][g];if(!L)continue;L.sort((a,c)=>MQ.fidx(a.f)-MQ.fidx(c.f)||MQ.labIdx(a.lab)-MQ.labIdx(c.lab));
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
 const nm=flt&&flt.file?flt.file+'-'+today()+'.pdf':(flt&&flt.title?'done-':'missing-')+p+(flt&&flt.g?'-'+({'إنشائي':'civil','معماري':'arch','كهرباء':'elec','ميكانيكا':'mech'}[flt.g]||''):'')+(flt&&flt.m==='all'?'-all':'')+'-'+today()+'.pdf';
 return new File([pdf],nm,{type:'application/pdf'});
};
MQ.dlFiles=async fs=>{
 for(const f of fs){
  if(window.showSaveFilePicker){try{const h=await showSaveFilePicker({suggestedName:f.name,id:'req-pdf',types:[{description:'PDF',accept:{'application/pdf':['.pdf']}}]});const w=await h.createWritable();await w.write(f);await w.close();continue}catch(e){if(e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);await new Promise(r=>setTimeout(r,400))}
};
MQ.printFiles=async fs=>{
 for(const f of fs){
  const u=URL.createObjectURL(f);
  const fr=document.createElement('iframe');fr.style.cssText='position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0';
  fr.src=u;document.body.appendChild(fr);
  await new Promise(r=>{fr.onload=r;setTimeout(r,3000)});
  try{fr.contentWindow.focus();fr.contentWindow.print()}catch(e){window.open(u,'_blank')}
  setTimeout(()=>{fr.remove();URL.revokeObjectURL(u)},120000);
  await new Promise(r=>setTimeout(r,800))}
};
MQ.deliverPdf=async fs=>{
 if(!fs.length){toast('مفيش ناقص');return}
 const share=async()=>{if(navigator.canShare&&navigator.canShare({files:fs})){try{await navigator.share({files:fs,title:fs[0].name});return}catch(e){if(e.name==='AbortError')return}}await MQ.dlFiles(fs)};
 const ov=document.createElement('div');ov.className='ov';
 const bx=document.createElement('div');bx.style.cssText='background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:18px;padding:18px;width:min(320px,100%);display:flex;flex-direction:column;gap:9px;box-shadow:var(--sh-2)';
 bx.innerHTML='<div style="font-weight:700;text-align:center;margin-bottom:4px">الناقص جاهز ('+fs.length+' ملف)</div>';
 const mk=(t,fn)=>{const b=document.createElement('button');b.textContent=t;b.className='secondary';b.onclick=async()=>{ov.remove();await fn()};bx.appendChild(b)};
 mk('مشاركة',share);mk('تحميل PDF',()=>MQ.dlFiles(fs));mk('طباعة',()=>MQ.printFiles(fs));mk('إلغاء',async()=>{});
 ov.onclick=e=>{if(e.target===ov)ov.remove()};ov.appendChild(bx);document.body.appendChild(ov);
};
/* طبّق ترتيب البنود المحفوظ */
try{MQ.setOrder(MQ.cfg().order)}catch(e){}

/* ===== ملخص الشغل في الصفحة الرئيسية + تذكيرات + تقرير للطباعة ===== */
MQ.sumCompute=async()=>{
 const cfg=MQ.cfg(),done=MQ.done(),today=new Date();today.setHours(0,0,0,0);
 const rows=[],rem=[];
 for(const p of MQ.PROJ){
  let logs=null;try{logs=await MQ.load(p)}catch(e){}
  if(!logs){rows.push({p,name:MQ.NAMES[p],nolog:1});continue}
  let closed=0,pend=0,old=0,oldMax=0;
  logs.rows.forEach(o=>{if(o.k==='d')closed++;else if(o.k==='p'){pend++;const d=o.date&&new Date(o.date);if(d&&!isNaN(d)){const a=Math.floor((today-d)/864e5);if(a>=7){old++;if(a>oldMax)oldMax=a}}}});
  let miss=0;const by={};
  try{MQ.STRICT=false;const its=MQ.run(p,logs.rows,cfg).filter(o=>!done[[o.p,o.lab,o.b,o.f,(o.miss||[]).join(',')].join('|')]);miss=its.length;its.forEach(o=>{const g=o.grp||'أخرى';by[g]=(by[g]||0)+1})}catch(e){}
  rows.push({p,name:MQ.NAMES[p],total:logs.rows.length,closed,pend,old,oldMax,miss,by});
  if(miss)rem.push({t:'miss',p,n:miss,txt:MQ.NAMES[p]+': '+miss+' ريكوست ناقص'});
  if(old)rem.push({t:'old',p,n:old,txt:MQ.NAMES[p]+': '+old+' طلب معلق من أكتر من أسبوع (أقدم واحد '+oldMax+' يوم)'});
 }
 {const nl=rows.filter(r=>r.nolog);if(nl.length)rem.push({t:'nolog',n:nl.length,txt:'مفيش لوج متحمّل لـ'+nl.length+' مشروع ('+nl.map(r=>r.name).join('، ')+') – ارفعه عشان الناقص والمتابعة يشتغلوا'})}
 const o={ts:Date.now(),rows,rem};try{localStorage.setItem('rq_sum',JSON.stringify(o))}catch(e){}
 return o};
MQ.sumHtml=(o,forPrint)=>{
 const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const tm=new Date(o.ts).toLocaleString('ar-EG',{dateStyle:'medium',timeStyle:'short'});
 const T=o.rows.reduce((a,r)=>{a.miss+=r.miss||0;a.pend+=r.pend||0;a.closed+=r.closed||0;return a},{miss:0,pend:0,closed:0});
 const th='padding:7px 8px;text-align:right;font-size:12.5px;background:#0f3d6e;color:#fff',td='padding:7px 8px;border-bottom:1px solid #d9e1ec;font-size:13.5px';
 const tbl=`<table style="width:100%;border-collapse:collapse"><thead><tr><th style="${th}">المشروع</th><th style="${th}">مقفول</th><th style="${th}">معلق</th><th style="${th}">ناقص</th><th style="${th}">ناقص حسب التخصص</th></tr></thead><tbody>`+o.rows.map(r=>r.nolog?`<tr><td style="${td}">${esc2(r.name)}</td><td style="${td};color:#8a95a5" colspan="4">مفيش لوج متحمّل</td></tr>`:`<tr><td style="${td}"><b>${esc2(r.name)}</b></td><td style="${td}">${r.closed}</td><td style="${td};${r.old?'color:#b45309;font-weight:700':''}">${r.pend}${r.old?' ('+r.old+' قديم)':''}</td><td style="${td};${r.miss?'color:#b91c1c;font-weight:800':'color:#15803d'}">${r.miss}</td><td style="${td};font-size:12.5px">${Object.entries(r.by||{}).map(([g,n])=>esc2(g)+' '+n).join(' · ')||'—'}</td></tr>`).join('')+`</tbody></table>`;
 const rl=o.rem.length?'<ul style="margin:8px 0 0;padding:0 18px;line-height:2">'+o.rem.map(x=>`<li style="font-size:14px">${x.t==='miss'?'🔴':x.t==='old'?'🟠':'⚪'} ${esc2(x.txt)}</li>`).join('')+'</ul>':'<div style="margin-top:6px;color:#15803d;font-weight:700">✅ مفيش تذكيرات. كل حاجة تمام.</div>';
 const kp=(l,v,c)=>`<div style="flex:1;min-width:90px;background:${forPrint?'#f1f5f9':'var(--bg)'};border-radius:12px;padding:8px 10px;text-align:center"><div style="font-size:12px;color:${forPrint?'#475569':'var(--mut)'}">${l}</div><div style="font-size:22px;font-weight:800;color:${c}">${v}</div></div>`;
 return {tm,html:`<div style="display:flex;gap:8px;margin:8px 0">${kp('ريكوستات ناقصة',T.miss,'#b91c1c')}${kp('طلبات معلقة',T.pend,'#b45309')}${kp('طلبات مقفولة',T.closed,'#15803d')}</div><div style="overflow-x:auto">${tbl}</div><div style="margin-top:10px"><b>🔔 تذكيرات</b>${rl}</div>`}};
MQ.sumPrint=o=>{
 const {tm,html}=MQ.sumHtml(o,true);
 const fr=document.createElement('iframe');fr.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';document.body.appendChild(fr);
 const d=fr.contentWindow.document;d.open();d.write(`<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>ملخص المشاريع</title><style>@page{size:A4;margin:14mm}body{font-family:Tahoma,Arial,sans-serif;color:#0b1b2f}h1{font-size:20px;margin:0 0 2px;color:#0f3d6e}small{color:#475569}</style></head><body><h1>ProDoc – ملخص المشاريع</h1><small>تقرير بتاريخ ${tm}</small>${html}</body></html>`);d.close();
 setTimeout(()=>{try{fr.contentWindow.focus();fr.contentWindow.print()}catch(e){toast('الطباعة مش متاحة هنا')}setTimeout(()=>fr.remove(),4000)},400)};
MQ.homeCard=async box=>{
 if(!box)return;
 box.innerHTML='<div class="card" id="hsc"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:16px">📋 ملخص الشغل والتذكيرات</b><span id="hst" style="margin-inline-start:auto;font-size:12px;color:var(--mut)"></span></div><div id="hsb" style="margin-top:6px;color:var(--mut)">جاري التحديث...</div><div class="actions" style="margin:10px 0 0" id="hsa"></div></div>';
 const paint=(o,fresh)=>{const x=MQ.sumHtml(o,false);$('#hsb').innerHTML=x.html;$('#hst').textContent=(fresh?'اتحدّث ':'آخر تحديث ')+x.tm;
  $('#hsa').innerHTML='<button class="primary" id="hsp">🖨 طباعة التقرير</button><button class="secondary" id="hsr">↻ تحديث</button>';
  $('#hsp').onclick=()=>MQ.sumPrint(o);$('#hsr').onclick=()=>MQ.homeCard(box)};
 try{const c=JSON.parse(localStorage.getItem('rq_sum')||'null');if(c&&c.rows)paint(c,false)}catch(e){}
 try{const o=await MQ.sumCompute();if(document.body.contains(box))paint(o,true)}catch(e){const b=$('#hsb');if(b&&!localStorage.getItem('rq_sum'))b.textContent='مقدرتش أحسب الملخص: '+(e.message||'')}};
try{const b0=document.querySelector('#hsum');if(b0&&!b0.innerHTML)MQ.homeCard(b0)}catch(e){}
