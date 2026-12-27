// Heuristic: flags quiz questions whose correct answer's key words are mostly absent from the question's own topic. Review each flag by hand.
// For each quiz question, how many key words of the correct answer appear in its own topic's text.
global.window={};global.FFA=window.FFA={modules:[],topics:{},quizzes:{},qa:{},errors:{},glossary:[],insights:[],flows:[]};
eval(require('fs').readFileSync(require('path').join(__dirname,'../site/content/bundle.js'),'utf8'));
const strip=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/g,' ').toLowerCase();
const STOP=new Set('with that this from they them then than when what which into only your have does each also both their there will would should could about after before other these those must first last same more most less just over under onto upon been were being some none nothing every once'.split(' '));
const words=x=>[...new Set(strip(x).match(/[a-z0-9][a-z0-9'-]{3,}/g)||[])].filter(w=>!STOP.has(w));
const text={};for(const[id,t]of Object.entries(FFA.topics))text[id]=strip(Object.values(t).filter(v=>typeof v=='string').join(' ')+' '+JSON.stringify(t.screens||'')+' '+JSON.stringify(t.fields||''));
const stem=w=>w.replace(/(ing|ed|es|s)$/,'');
const out=[];let n=0;
for(const[k,qs]of Object.entries(FFA.quizzes))for(const q of qs){n++;const T=text[q.topic]||'';const ans=words(q.options[q.answer]);if(!ans.length)continue;
 const hit=ans.filter(w=>T.includes(stem(w)));const r=hit.length/ans.length;if(r<0.5)out.push({k,id:q.id,topic:q.topic,r:+r.toFixed(2),q:strip(q.q).slice(0,110),a:strip(q.options[q.answer]).slice(0,80),miss:ans.filter(w=>!T.includes(stem(w))).join(',')});}
if(process.argv[2])require('fs').writeFileSync(process.argv[2],JSON.stringify(out,null,1));
console.log('questions',n,'weak',out.length);const by={};out.forEach(o=>by[o.k.split('/')[0]]=(by[o.k.split('/')[0]]||0)+1);console.log(by);
