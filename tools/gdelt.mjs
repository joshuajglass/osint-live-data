// Reads GDELT 2.0 event files. Source: The GDELT Project, https://www.gdeltproject.org/
import zlib from 'zlib';
export const BASE='https://data.gdeltproject.org/gdeltv2/';
// First file inside a zip, found through its central directory.
export function unzip(b){
 let e=b.length-22;while(e>=0&&b.readUInt32LE(e)!==0x06054b50)e--;if(e<0)throw Error('not a zip');
 const d=b.readUInt32LE(e+16),method=b.readUInt16LE(d+10),size=b.readUInt32LE(d+20),at=b.readUInt32LE(d+42);
 const s=at+30+b.readUInt16LE(at+26)+b.readUInt16LE(at+28),raw=b.subarray(s,s+size);return(method?zlib.inflateRawSync(raw):raw).toString('utf8')}
// Every quarter hour in the last `hours`, newest first, as GDELT names them.
export const stamps=(hours,now=Date.now())=>{const q=9e5,t=Math.floor((now-6e5)/q)*q;return Array.from({length:hours*4},(_,i)=>new Date(t-i*q).toISOString().replace(/\D/g,'').slice(0,14))};
export async function load(list,kind,each){let at=0,ok=0,missing=0,bytes=0;
 await Promise.all(Array.from({length:12},async()=>{while(at<list.length){const s=list[at++];let done=false,rows=[];
  for(let t=0;t<3&&!done;t++)try{const r=await fetch(BASE+s+(kind==='gkg'?'.gkg.csv.zip':'.'+kind+'.CSV.zip'),{signal:AbortSignal.timeout(30000)});if(r.status===404)break;if(!r.ok)throw Error(r.status);
   const b=Buffer.from(await r.arrayBuffer());bytes+=b.length;rows=unzip(b).split('\n');done=true}catch{await new Promise(r=>setTimeout(r,700*(t+1)))}
  for(const l of rows)if(l)each(l.split('\t'));done?ok++:missing++}}));return{ok,missing,bytes}}
// One article from a GKG row: day, site, address, headline.
const un=s=>s.replace(/&#x([0-9a-f]+);/gi,(_,h)=>String.fromCodePoint(parseInt(h,16))).replace(/&#(\d+);/g,(_,d)=>String.fromCodePoint(+d)).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
export const article=f=>{const t=/<PAGE_TITLE>(.*?)<\/PAGE_TITLE>/.exec(f[26]||'');return t&&/^\d{14}$/.test(f[1])?{date:f[1].replace(/^(\d{4})(\d\d)(\d\d).*/,'$1-$2-$3'),site:f[3].toLowerCase(),url:f[4],title:un(t[1]).replace(/\s+/g,' ').trim()}:null};
