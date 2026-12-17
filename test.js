const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');for(const file of ['index.html','v3.html']){
console.log(file);
let code=file==='v3.html'
 ? JSON.parse(fs.readFileSync(__dirname+'/v3.html','utf8').split('const code=')[1].split(';const m=document')[0])
 : fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0];const ctx=vm.createContext({console,localStorage:{getItem:()=>null,setItem(){}},window:{addEventListener(){}},location:{pathname:'/',protocol:'file:',search:''},URLSearchParams,document:{getElementById:()=>null,body:{classList:{toggle(){}}}},confirm:()=>true,alert:()=>{},setInterval:()=>{},setTimeout:()=>{}});code=code.replace('if(PUBLIC)tv=true;','if(PUBLIC)tv=true;').replace(/if\(CLOUD\)\{document\.getElementById[\s\S]*?else\{schedule\(\);save\(\);render\(\);\}/,'render=()=>{};');vm.runInContext(code,ctx);
vm.runInContext(`
function test(ok,msg){if(!ok)throw Error(msg);}
S=fresh();
Object.assign(S.config,{finalBo:3,grandBo:4});
S=upgrade(JSON.parse(JSON.stringify(S)));
test(goal({id:'M1',phase:'B',lane:'L'})===3&&goal({id:'M1',phase:'B',lane:'F'})===4,'Ancienne sauvegarde');
const fields={bo:2,fbo:3,finalBoB:2,grandBo:5,grandBoB:4};
for(const id in fields)test(setup().includes('id="'+id+'"'),'Champ absent '+id);
document.getElementById=id=>({value:String(fields[id]??({gsize:4,gcount:0})[id]??S.config[id]??''),checked:true});
readSetup();
document.getElementById=()=>null;
const config=upgrade(JSON.parse(JSON.stringify(S))).config;
test(config.bo===2&&config.finalBo===3&&config.finalBoB===2&&config.grandBo===5&&config.grandBoB===4,'Réglages');
let total=0,resets=new Set();
for(let n=4;n<=40;n++)for(const format of ['groups-ab','groups-double','groups-single','groups-only','double','single']){
 S=fresh();if(format==='groups-ab')Object.assign(S.config,config);
 S.config.format=format;S.players=Array.from({length:n},(_,i)=>({id:'P'+(i+1),name:'J'+(i+1)}));S.config.machines=4;
 start(false);let safety=0;
 while(S.phase==='groups'&&!groupsDone()){let m=Object.values(S.assign).map(match)[0];test(m,'Blocage poule '+n);result(m.id,2,Math.random()<.5?0:1);test(++safety<3000,'boucle');}
 if(S.phase==='groups'&&format!=='groups-only')beginPlayoffs();
 if(S.phase==='playoffs'){
 if(n===16&&format==='groups-ab')for(const [cat,ix] of [['A',0],['B',2]]){let b=S.brackets[cat];for(let i=0;i<4;i++){let p=standings(S.groups[i])[ix].id,q=standings(S.groups[3-i])[ix+1].id;let got=sides(match(b.upper[0][i]));test(got[0]===p&&got[1]===q,'Croisement '+cat+' '+i);}}
 while(!Object.values(S.brackets).every(b=>champion(b))){let m=Object.values(S.assign).map(match)[0];test(m,'Blocage tableau '+n+' '+format);let g=goal(m);
 if(format==='groups-ab'){
  let br=S.brackets[m.phase],a=m.phase==='A';
  if(m.id===br.reset)resets.add(m.phase);
  test(g===([br.final,br.reset].includes(m.id)?(a?5:4):(a?3:2)),'Objectif '+m.id);
  result(m.id,g-1,0);test(!m.score,'Score insuffisant accepté');
  if(m.id===br.final){result(m.id,0,g);continue;}
 }
 Math.random()<.5?result(m.id,g,0):result(m.id,0,g);test(++safety<3000,'boucle');}
 for(let br of Object.values(S.brackets)){let champ=champion(br),loss={};for(const m of S.matches.filter(m=>m.phase===br.cat&&m.score&&!m.auto)){loss[m.loser]=(loss[m.loser]||0)+1;}
 for(let p of br.entries){test((loss[p]||0)===(p===champ?(br.single?0:(loss[p]||0)):br.single?1:2),'Défaites incorrectes '+n+' '+format+' '+p+' '+loss[p]);if(p===champ)test((loss[p]||0)<=1,'Champion éliminé');}}
 }
 total++;
}
for(const format of ['groups-ab','double','single','groups-single']){
 for(const count of [1,2,3])for(const n of [12,16,19,24]){
  S=fresh();
  Object.assign(S.config,{format,categories:count,finalBoC:3,grandBoC:5});
  const html=setup();
  test(html.includes('id="categories"')&&html.includes('id="finalBoC"')===(count===3)&&html.includes('id="grandBoB"')===(count>=2),'Sélecteurs');
  S.players=Array.from({length:n},(_,i)=>({id:'P'+i,name:'J'+i}));
  start(false);
  while(S.phase==='groups'&&!groupsDone()){
   const m=match(Object.values(S.assign)[0]);test(m,'Poule bloquée');result(m.id,2,0);
  }
  if(S.phase==='groups')beginPlayoffs();
  test(Object.keys(S.brackets).join('')==='ABC'.slice(0,count),'Tableaux');
  const ids=Object.values(S.brackets).flatMap(b=>b.entries);
  test(ids.length===new Set(ids).size&&ids.length===(count===1&&format==='groups-single'?S.groups.length*2:n),'Participants');
  if(n===16&&count===3)for(const group of S.groups)standings(group).forEach((p,i)=>test(S.brackets['AABC'[i]].entries.includes(p.id),'Répartition'));
  let limit=200;
  while(!Object.values(S.brackets).every(champion)){
   const m=match(Object.values(S.assign)[0]);test(m&&--limit,'Tableau bloqué '+format+count+n);
   const b=S.brackets[m.phase],g=goal(m);
   if(m.phase==='C')test(g===([b.final,b.reset].includes(m.id)?5:3),'Manches C');
   result(m.id,0,g);
  }
  for(const cat of categories())test(bracketView(cat).includes('Catégorie '+cat)&&docs().includes('Tableau '+cat)&&resultsView().includes('Catégorie '+cat),'Affichage');
  total++;
 }
}
test(resets.size===2,'Finales décisives A/B');
console.log(total+' simulations terminées ; croisements exacts A/B vérifiés.');`,ctx);
}
