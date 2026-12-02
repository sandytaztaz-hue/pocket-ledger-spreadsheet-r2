const fs=require('fs'),pt=require('path');
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OU=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const t=e=>{throw e};
const N=v=>{if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v==null)return 0;let s=v.trim();if(/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?%?$/i.test(s))return parseFloat(s)*(s.endsWith('%')?0.01:1);t('#VALUE!')};
const T=v=>v==null?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!=0:(v=v.toLowerCase())=='true'?true:v=='false'?false:t('#VALUE!');
const c=(a,b)=>{if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const K=(o,a,b)=>{if(a==null)a=b==null?0:typeof b=='number'?0:typeof b=='string'?'':false;if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;let x=typeof a=='number'?0:typeof a=='string'?1:2,y=typeof b=='number'?0:typeof b=='string'?1:2,r=x==y?c(a,b):x-y;return o==0?r==0:o==1?r!=0:o==2?r<0:o==3?r>0:o==4?r<=0:r>=0};
const F=x=>isFinite(x)?x:t('#NUM!');
const D=(a,b)=>b==0?t('#DIV/0!'):F(a/b);
const W=(a,b)=>{if(a==0){if(b==0)t('#NUM!');if(b<0)t('#DIV/0!')}let r=Math.pow(a,b);if(isNaN(r)||!isFinite(r))t('#NUM!');return r};
const p=r=>[r.charCodeAt(0)-65,+r.slice(1)];
const rf=(a,b)=>String.fromCharCode(65+a)+b;
const X=a=>{let x=p(a[0]),y=p(a[1]),o=[];for(let r=Math.min(x[1],y[1]);r<=Math.max(x[1],y[1]);r++)for(let q=Math.min(x[0],y[0]);q<=Math.max(x[0],y[0]);q++)o.push(rf(q,r));return o};
const q2=a=>{let x=p(a[0]),y=p(a[1]);return[Math.min(x[0],y[0]),Math.min(x[1],y[1]),Math.abs(x[0]-y[0])+1,Math.abs(x[1]-y[1])+1]};
const lk=(x,rs,y)=>{let b=-1;for(let i=0;i<rs.length;i++){let v;try{v=R(rs[i])}catch(e){continue}if(v==null||typeof v!=typeof x)continue;let d=c(x,v);if(y==0){if(d==0)return i}else if(y==1){if(d<0)break;b=i}else{if(d>0)break;b=i}}return b};
function*U(x){if(x.push)for(let r of X(x)){let v=R(r);if(typeof v=='number')yield v}else yield N(x())}
const S=(m,...a)=>{let s=0,n=0,l=1/0,g=-1/0;for(let x of a)for(let v of U(x)){s+=v;n++;if(v<l)l=v;if(v>g)g=v}if(m<2){if(!isFinite(s))t('#NUM!');return m?(n?s/n:t('#DIV/0!')):s}return m==2?(n?l:0):n?g:0};
const C=(...a)=>{let n=0;for(let x of a){if(x.push)for(let r of X(x)){try{if(typeof R(r)=='number')n++}catch(e){}}else try{let v=x();if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){N(v);n++}}catch(e){}}return n};
const G=(...a)=>{let s='';for(let x of a){if(x.push)for(let r of X(x))s+=T(R(r));else s+=T(x())}return s};
const I=(q,a,b)=>B(q())?a():b?b():false;
const V=(v,b,k,a)=>{let x=v();if(x==null)t('#N/A');if(!b||!b.push)t('#VALUE!');let n=Math.trunc(N(k()));let ap=a?B(a()):true;let y=q2(b);if(n<1)t('#VALUE!');if(n>y[2])t('#REF!');let rs=[];for(let r=0;r<y[3];r++)rs.push(rf(y[0],y[1]+r));let i=lk(x,rs,ap?1:0);if(i<0)t('#N/A');return R(rf(y[0]+n-1,y[1]+i))};
const J=(g,r,q)=>{if(!g||!g.push)t('#VALUE!');let y=q2(g),row,col;if(q===undefined){let k=Math.trunc(N(r()));if(y[3]==1&&y[2]>1){col=k;row=1}else{row=k;col=1}}else{row=Math.trunc(N(r()));col=Math.trunc(N(q()))}if(row<1||col<1)t('#VALUE!');if(row>y[3]||col>y[2])t('#REF!');return R(rf(y[0]+col-1,y[1]+row-1))};
const M=(v,r,y)=>{let x=v();if(x==null)t('#N/A');if(!r||!r.push)t('#VALUE!');let ty=y?Math.trunc(N(y())):1;ty=ty>0?1:ty<0?-1:0;let q=q2(r);if(q[2]>1&&q[3]>1)t('#N/A');let i=lk(x,X(r),ty);if(i<0)t('#N/A');return i+1};
const L=(d,x,n)=>{let s=T(x());let k=n===undefined?1:Math.trunc(N(n()));if(k<0)t('#VALUE!');return d?s.slice(0,k):s.slice(Math.max(0,s.length-k))};
const O=x=>T(x()).length;
const E0=Date.UTC(1899,11,30);
const A=(y,m,d)=>{y=Math.trunc(N(y()));m=Math.trunc(N(m()));d=Math.trunc(N(d()));if(y<1900||y>9999)t('#NUM!');let s=(Date.UTC(y,m-1,d)-E0)/864e5;if(!(s>=61&&s<=2958465))t('#NUM!');return s};
const Z=(k,v)=>{let s=Math.floor(N(v()));if(!(s>=61&&s<=2958465))t('#NUM!');let d=new Date(E0+s*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()};
let d,n,z,f,s,i,g,Y;
function R(r){let v=n[r];if(v!==undefined){if(v&&v.e)throw v.e;return v}if(r in Y){try{v=eval(Y[r])}catch(e){v={e}}n[r]=v;if(v&&v.e)throw v.e;return v}return r in d?d[r]:null}
const w=()=>{while(s.charCodeAt(i)<=32)i++};
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function m(o,l,r){if(o=='+'||o=='-'||o=='*')return'F(N('+l+')'+o+'N('+r+'))';if(o=='/')return'D(N('+l+'),N('+r+'))';if(o=='^')return'W(N('+l+'),N('+r+'))';if(o=='&')return'T('+l+')+T('+r+')';return'K('+(o=='='?0:o=='<>'?1:o=='<'?2:o=='>'?3:o=='<='?4:5)+','+l+','+r+')'}
function E(lv){let a=u(),l=a[0],r=a[1];for(;;){w();let mm=s.slice(i).match(/^(<>|<=|>=|[=&+*/^<>-])/);if(!mm)break;let o=mm[0],pr=PR[o];if(pr<lv)break;i+=o.length;let b=E(pr+1);l=m(o,l,b[0]);r=null}return[l,r]}
function u(){w();let a=s[i];if(a=='-'||a=='+'){i++;let b=u();return[a=='-'?'-N('+b[0]+')':b[0],null]}let b=q(),l=b[0],r=b[1];w();while(s[i]=='%'){i++;l='N('+l+')/100';r=null;w()}return[l,r]}
function q(){w();let a=s[i];if(a=='"'){let mm=s.slice(i).match(/^"((?:[^"]|"")*)"/);i+=mm[0].length;return[JSON.stringify(mm[1].replace(/""/g,'"')),null]}if(a=='('){i++;let b=E(1);w();if(s[i]==')')i++;return['('+b[0]+')',null]}if(/[0-9.]/.test(a)){let mm=s.slice(i).match(/^\d+\.?\d*|^\.\d+/);i+=mm[0].length;return[mm[0],null]}let mm=s.slice(i).match(/^\$?[A-Za-z]\$?\d+/);if(mm){let nx=s[i+mm[0].length];if(!/[A-Za-z0-9_.(]/.test(nx||'')){let r1=mm[0].replace(/\$/g,'').toUpperCase();i+=mm[0].length;if(r1 in f)g.push(r1);w();if(s[i]==':'){i++;w();let m2=s.slice(i).match(/^\$?[A-Za-z]\$?\d+/);let r2=m2[0].replace(/\$/g,'').toUpperCase();i+=m2[0].length;for(let r of X([r1,r2]))if(r in f)g.push(r);return['t("#VALUE!")',[r1,r2]]}return['R("'+r1+'")',[r1,r1]]}}let wm=s.slice(i).match(/^[A-Za-z_][A-Za-z0-9_.]*/);if(wm){let wd=wm[0].toUpperCase();i+=wm[0].length;w();if(wd=='TRUE')return['true',null];if(wd=='FALSE')return['false',null];if(s[i]=='('){i++;let ar=[];w();if(s[i]==')'){i++}else{for(;;){ar.push(E(1));w();if(s[i]==','){i++;continue}break}}if(s[i]==')')i++;return[call(wd,ar),null]}return['t("#NAME?")',null]}return['t("#VALUE!")',null]}
const FN={SUM:['S(0,',0,99,-1],AVERAGE:['S(1,',0,99,-1],MIN:['S(2,',0,99,-1],MAX:['S(3,',0,99,-1],COUNT:['C(',0,99,-1],CONCAT:['G(',0,99,-1],IF:['I(',2,3,0],VLOOKUP:['V(',3,4,2],INDEX:['J(',2,3,1],MATCH:['M(',2,3,2],LEFT:['L(1,',1,2,0],RIGHT:['L(0,',1,2,0],LEN:['O(',1,1,0],DATE:['A(',3,3,0],YEAR:['Z(0,',1,1,0],MONTH:['Z(1,',1,1,0],DAY:['Z(2,',1,1,0]};
function call(nm,a){let e=FN[nm];if(!e)return't("#NAME?")';if(a.length<e[1]||a.length>e[2])return't("#VALUE!")';let o=e[0];for(let j=0;j<a.length;j++){if(j)o+=',';o+=(e[3]>>j&1)&&a[j][1]?'["'+a[j][1][0]+'","'+a[j][1][1]+'"]':'(()=>'+a[j][0]+')'}return o+')'}
function plain(ct){if(ct[0]=="'")return ct.slice(1);if(ct=='TRUE')return true;if(ct=='FALSE')return false;if(/^-?\d+(\.\d+)?$/.test(ct))return Number(ct);return ct}
function fmt(v){if(v==null)return'0';if(typeof v=='number')return String(v);if(typeof v=='string')return JSON.stringify(v);if(typeof v=='boolean')return v?'TRUE':'FALSE';return v.e}
for(let id of fs.readdirSync(IN).sort()){try{
let lines=fs.readFileSync(pt.join(IN,id,'workbook.txt'),'utf8').split('\n');
d={};n={};z={};f={};Y={};let cells=[],order=[];
for(let ln of lines){if(!ln)continue;let k=ln.indexOf('\t'),ref=ln.slice(0,k),ct=ln.slice(k+1);cells.push([ref,ct]);if(ct[0]=='=')f[ref]=1}
for(let cl of cells){let ref=cl[0],ct=cl[1];if(ct[0]!='='){d[ref]=plain(ct);continue}try{g=[];s=ct.slice(1);i=0;let a=E(1);Y[ref]=a[0];z[ref]=g}catch(err){Y[ref]='t("#VALUE!")';z[ref]=[]}order.push(ref)}
let rv={};for(let r in z)for(let x of z[r])(rv[x]=rv[x]||[]).push(r);
let cy=new Set(Object.keys(f)),ch=1;
while(ch){ch=0;for(let r of cy){if(!z[r].some(x=>cy.has(x))||!(rv[r]||[]).some(x=>cy.has(x))){cy.delete(r);ch=1}}}
for(let r of cy)n[r]={e:'#CIRC!'};
let out=[];
for(let ref of order){let v;try{v=R(ref)}catch(e){v={e}}out.push(ref+'\t'+fmt(v))}
fs.mkdirSync(pt.join(OU,id),{recursive:true});
fs.writeFileSync(pt.join(OU,id,'values.txt'),out.join('\n')+'\n');
}catch(e){}}
