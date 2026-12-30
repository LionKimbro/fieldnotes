// Run from repo root with Node. The report itself needs no server or dependencies.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
process.chdir(path.join(__dirname,'../reports/havana-2026'))
const {events,people,groups,certainty,splitClaim,S,photos,photoURLs,released}=vm.runInNewContext(['sources','events','photos'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n')+'\n;({events,people,groups,certainty,splitClaim,S,photos,photoURLs,released})')
function cited(t){
 return t.replace(/\[([a-z ]+)\]/g,(_,keys)=>' '+keys.split(' ').map(k=>'['+S[k][0]+']('+S[k][3]+')').join(' · '))
}
const labeled=c=>{const {level,who,text}=splitClaim(c);return (level?'**'+certainty[level][0]+(who?' · '+who:'')+'.** ':'')+cited(text)}
let md='# Research ledger · 29 December 2026\n\nReporting cutoff: 29 December 2026, end of day for statements, talks and the Security Council; 13:11 UTC for other entries. Claim labels are defined in events.js. Read alongside HANDOFF.md. Timed entries use Havana local time. Untimed events on one date have no asserted order. Dates marked Reporting or Analysis identify publication or assessment. Cross-links are editorial.\n'
for(const e of events){
 if(e.image&&(!photos[e.image]||!fs.existsSync('assets/'+e.image+'.webp')))throw Error(e.image)
 md+='\n## '+e.date+' '+e.clock+' — '+e.title+'\n\n'+e.status+' · '+e.track+' · '+e.id+'\n\n'+e.copy.map(labeled).join('\n\n')+'\n\n'
 for(let [id,why] of Object.entries(e.links)){
 let target=events.find(x=>x.id===id)
 md+='- '+why+' → '+target.date+' / '+target.title+'\n'
 }
}
md+='\n## Roles\n'
for(let [who,role,t] of Object.values(people))md+='\n**'+who+'** · '+role+'\n\n'+cited(t)+'\n'
md+='\n## Organizations\n'
for(let [name,kind,t] of Object.values(groups))md+='\n**'+name+'** · '+kind+'\n\n'+cited(t)+'\n'
md+='\n## Source index\n'
Object.entries(S).forEach(([id,[org,t,n,url]],i)=>md+='\n'+(i+1)+'. '+org+' · ['+t+']('+url+') — '+n+' ('+id+')\n')
for(const id of Object.keys(released))if(!photos[id]||!photoURLs[id]||!fs.existsSync('assets/'+id+'.webp'))throw Error(id)
md+='\n## Media ledger\n\nResized WebP with CSS crops. No strike footage.\n'
for(let [id,[t,a,l,note]] of Object.entries(photos))md+='\n- ['+t+']('+photoURLs[id]+') · '+a+' · '+(l==='cc0'?'[CC0](https://creativecommons.org/publicdomain/zero/1.0/)':l==='gov'?'U.S. government release, author unknown':l?'[CC '+l+'](https://creativecommons.org/licenses/'+l+'/)':'Public domain')+(note?'\n  '+note:'')+(released[id]?'\n  '+cited(released[id].join(' ')):'')+'\n'
fs.writeFileSync('research/LEDGER.md',md)
console.log(events.length+' events, '+Object.keys(S).length+' sources')
