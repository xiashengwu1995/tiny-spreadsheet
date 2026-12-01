import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,fl=Math.floor;
const EC=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'],err=i=>({e:EC[i]});
const isErr=v=>v&&typeof v==='object'&&typeof v.e==='string';
const fin=x=>Number.isFinite(x)?x:err(5);
const T0=-2209161600000;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let cur;
function P(s){const t=[];let m;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);let i=0;
const op=v=>t[i]&&t[i][5]===v;
const LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=p=>{let a=un(),q;for(;;){const o=t[i]&&t[i][5];if(o==='%'){i++;a=['p',a]}else if(o&&(q=LV[o])>p){i++;a=['b',o,a,ex(q)]}else break}return a};
const cr=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const prim=()=>{const x=t[i++];if(x[1]!=null)return['l',+x[1]];if(x[2]!=null)return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]!=null){const[p,q=p]=x[3].replaceAll('$','').split(':');const a=cr(p),b=cr(q);if(q===p){cur.push(a);return['r',a[0],a[1]]}const g=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];cur.push(g);return['R',...g]}if(x[4]!=null){const w=x[4].toUpperCase();if(!op('(')){const v={TRUE:true,FALSE:false}[w];return v===undefined?['n',w]:['l',v]}i++;const a=[];if(!op(')')){a.push(ex(0));while(op(',')){i++;a.push(ex(0))}}i++;return['f',w,a]}const e=ex(0);i++;return e};
const un=()=>(op('-')||op('+'))?['u',t[i++][5],un()]:prim();
return ex(0)}
function W(text){const S=new Map,R=[];for(const l of text.split('\n')){if(!l)continue;const[r,s]=l.split('\t');const c=r.charCodeAt(0)-64,n=+r.slice(1),x={c,r:n};if(s[0]==='='){cur=[];x.a=P(s.slice(1));x.n=cur;R.push(r)}else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);S.set(n*32+c,x)}
const Q=[...S.values()].filter(x=>x.a);
for(const f of Q){const o=new Set;for(const q of f.n){if(q.length===2){const y=S.get(q[1]*32+q[0]);if(y&&y.a)o.add(y)}else for(const y of Q)if(y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])o.add(y)}f.d=[...o]}
const K=new Set;
const cyc=(f,t,s)=>{for(const w of f.d){if(w===t)return 1;if(!s.has(w)){s.add(w);if(cyc(w,t,s))return 1}}return 0};
for(const f of Q)if(cyc(f,f,new Set))K.add(f);
const g=(c,r)=>{const x=S.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(K.has(x))return err(6);if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v!=='string')return v===null?0:typeof v==='number'?v:isErr(v)?v:v?1:0;const m=NR.exec(v);return m===null?err(1):m[2]?+m[1]/100:+m[1]};
const NT=n=>''+Number(n.toPrecision(15));
const T=v=>typeof v==='string'?v:v===null?'':isErr(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):NT(v);
const B=v=>{if(typeof v!=='string')return typeof v==='boolean'?v:isErr(v)?v:v===null?false:v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??err(1)};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=(v,t)=>v===null?(typeof t==='number'?0:typeof t==='string'?'':false):v;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rc=n=>n[0]==='R'?n:n[0]==='r'?['R',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(g(c,r));return o};
const wn=a=>{const v=N(ev(a));return isErr(v)?v:Math.trunc(v)};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of co(q)){if(isErr(v))return v;if(typeof v==='number')o.push(v)}}else{const v=N(ev(x));if(isErr(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isErr(x)||isErr(v)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const mx=(a,h)=>{const x=ns(a);if(isErr(x))return x;let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const vw=a=>{const v=ev(a[0]);if(isErr(v))return v;if(v===null)return err(4);const q=rc(a[1]);if(!q)return err(1);return[v,q]};
const C=['=','<>','<','>','<=','>='];
const F={SUM:a=>{const x=ns(a);if(isErr(x))return x;return fin(x.reduce((s,v)=>s+v,0))},AVERAGE:a=>{const x=ns(a);if(isErr(x))return x;if(!x.length)return err(0);return fin(x.reduce((s,v)=>s+v,0)/x.length)},MIN:a=>mx(a,0),MAX:a=>mx(a,1),COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(typeof v==='number')n++;continue}const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!isErr(N(v))?1:0}return n},IF:a=>{if(a.length<2||a.length>3)return err(1);const c=B(ev(a[0]));if(isErr(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false},VLOOKUP:a=>{if(a.length<3||a.length>4)return err(1);const w=vw(a);if(isErr(w))return w;const[v,q]=w;const c=wn(a[2]);if(isErr(c))return c;const p=a.length===4?B(ev(a[3])):true;if(isErr(p))return p;if(c<1)return err(1);if(c>q[3]-q[1]+1)return err(2);const k=lk(v,co(['R',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return err(4);return g(q[1]+c-1,q[2]+k)},INDEX:a=>{if(a.length<2||a.length>3)return err(1);const q=rc(a[0]);if(!q)return err(1);let r=wn(a[1]);if(isErr(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(isErr(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return err(1);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return err(2);return g(q[1]+c-1,q[2]+r-1)},MATCH:a=>{if(a.length<2||a.length>3)return err(1);const w=vw(a);if(isErr(w))return w;const[v,q]=w;let t=1;if(a.length===3){t=wn(a[2]);if(isErr(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return err(4);const k=lk(v,co(q),t);return k<0?err(4):k+1},CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=T(v);if(isErr(t))return t;s+=t}}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(a.length!==1)return err(1);const t=T(ev(a[0]));return isErr(t)?t:t.length},DATE:a=>{if(a.length!==3)return err(1);const p=[];for(const x of a){const v=wn(x);if(isErr(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return err(5);const mo=y*12+m-1,yy=fl(mo/12);const s=(Date.UTC(yy,mo-yy*12,1)+(d-1)*864e5-T0)/864e5;return s>=61&&s<=2958465?s:err(5)},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(a.length<1||a.length>2)return err(1);const t=T(ev(a[0]));if(isErr(t))return t;const n=a.length===2?wn(a[1]):1;if(isErr(n))return n;if(n<0)return err(1);return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(a.length!==1)return err(1);let n=N(ev(a[0]));if(isErr(n))return n;n=fl(n);if(n<61||n>2958465)return err(5);const d=new Date(T0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function bn(op,a,b){if(op==='&'){const s=T(a);if(isErr(s))return s;const t=T(b);return isErr(t)?t:s+t}if(C.includes(op)){if(isErr(a))return a;if(isErr(b))return b;const o=ord(a,b);return[o===0,o!==0,o<0,o>0,o<=0,o>=0][C.indexOf(op)]}const x=N(a);if(isErr(x))return x;const y=N(b);if(isErr(y))return y;if(op==='+')return fin(x+y);if(op==='-')return fin(x-y);if(op==='*')return fin(x*y);if(op==='/')return y===0?err(0):fin(x/y);if(x===0&&y===0)return err(5);if(x===0&&y<0)return err(0);const p=Math.pow(x,y);return Number.isNaN(p)?err(5):fin(p)}
function ev(n){switch(n[0]){case'l':return n[1];case'r':return g(n[1],n[2]);case'R':return err(1);case'n':return err(3);case'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return isErr(x)?x:x===0?0:-x}case'p':{const x=N(ev(n[1]));return isErr(x)?x:x/100}case'f':{const f=F[n[1]];return f===undefined?err(3):f(n[2])}default:return bn(n[1],ev(n[2]),ev(n[3]))}}
const fm=v=>isErr(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):v===null?'0':''+(v||0);
return R.map(r=>`${r}\t${fm(g(r.charCodeAt(0)-64,+r.slice(1)))}\n`).join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
