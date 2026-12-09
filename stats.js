// Pure statistical functions. Every item has equal weight; each category has equal weight.
export const mean = a => a.length ? a.reduce((s,v)=>s+v,0)/a.length : null;
export const valid = v => Number.isInteger(v)&&v>=1&&v<=5;
export function itemStats(values){
 const a=values.filter(valid).sort((a,b)=>a-b), n=a.length, m=mean(a);
 const counts=[1,2,3,4,5].map(v=>a.filter(x=>x===v).length);
 return {n,mean:m,index:m===null?null:(m-1)*25,median:n?(a[Math.floor((n-1)/2)]+a[Math.floor(n/2)])/2:null,sd:n>1?Math.sqrt(a.reduce((s,v)=>s+(v-m)**2,0)/(n-1)):null,counts,favorable:n?(counts[3]+counts[4])/n*100:null,neutral:n?counts[2]/n*100:null,unfavorable:n?(counts[0]+counts[1])/n*100:null,unsure:values.filter(v=>v===0).length,na:values.filter(v=>v===-1).length,missing:values.filter(v=>!valid(v)&&v!==0&&v!==-1).length};
}
function variance(a){const m=mean(a);return a.reduce((s,v)=>s+(v-m)**2,0)/(a.length-1);}
export function summarize(rows){
 const items=Array.from({length:60},(_,i)=>itemStats(rows.map(r=>r.answers[i])));
 const cats=Array.from({length:10},(_,i)=>{
  const subset=items.slice(i*6,i*6+6), complete=rows.map(r=>r.answers.slice(i*6,i*6+6)).filter(a=>a.every(valid));
  let alpha=null;
  if(complete.length>=30){const total=variance(complete.map(a=>a.reduce((s,v)=>s+v,0)));if(total>0)alpha=6/5*(1-Array.from({length:6},(_,j)=>variance(complete.map(a=>a[j]))).reduce((s,v)=>s+v,0)/total);}
  return {index:subset.every(x=>x.index!==null)?mean(subset.map(x=>x.index)):null,alpha,complete:complete.length,minN:Math.min(...subset.map(x=>x.n))};
 });
 return {n:rows.length,items,cats,overall:cats.every(c=>c.index!==null)?mean(cats.map(c=>c.index)):null};
}
