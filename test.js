const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');let code=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0];const ctx=vm.createContext({console,localStorage:{getItem:()=>null,setItem(){}},window:{addEventListener(){}},location:{pathname:'/',protocol:'file:',search:''},URLSearchParams,document:{getElementById:()=>null,body:{classList:{toggle(){}}}},confirm:()=>true,alert:()=>{},setInterval:()=>{},setTimeout:()=>{}});code=code.replace('if(PUBLIC)tv=true;','if(PUBLIC)tv=true;').replace(/if\(CLOUD\)\{document\.getElementById[\s\S]*?else\{schedule\(\);save\(\);render\(\);\}/,'render=()=>{};');vm.runInContext(code,ctx);
vm.runInContext(`
function test(ok,msg){if(!ok)throw Error(msg);}
let total=0;
for(let n=4;n<=40;n++)for(const format of ['groups-ab','groups-double','groups-single','groups-only','double','single']){
 S=fresh();S.config.format=format;S.players=Array.from({length:n},(_,i)=>({id:'P'+(i+1),name:'J'+(i+1)}));S.config.machines=4;
 start(false);let safety=0;
 while(S.phase==='groups'&&!groupsDone()){let m=Object.values(S.assign).map(match)[0];test(m,'Blocage poule '+n);result(m.id,2,Math.random()<.5?0:1);test(++safety<3000,'boucle');}
 if(S.phase==='groups'&&format!=='groups-only')beginPlayoffs();
 if(S.phase==='playoffs'){
 if(n===16&&format==='groups-ab')for(const [cat,ix] of [['A',0],['B',2]]){let b=S.brackets[cat];for(let i=0;i<4;i++){let p=standings(S.groups[i])[ix].id,q=standings(S.groups[3-i])[ix+1].id;let got=sides(match(b.upper[0][i]));test(got[0]===p&&got[1]===q,'Croisement '+cat+' '+i);}}
 while(!Object.values(S.brackets).every(b=>champion(b))){let m=Object.values(S.assign).map(match)[0];test(m,'Blocage tableau '+n+' '+format);let g=goal(m);Math.random()<.5?result(m.id,g,0):result(m.id,0,g);test(++safety<3000,'boucle');}
 for(let br of Object.values(S.brackets)){let champ=champion(br),loss={};for(const m of S.matches.filter(m=>m.phase===br.cat&&m.score&&!m.auto)){loss[m.loser]=(loss[m.loser]||0)+1;}
 for(let p of br.entries){test((loss[p]||0)===(p===champ?(br.single?0:(loss[p]||0)):br.single?1:2),'Défaites incorrectes '+n+' '+format+' '+p+' '+loss[p]);if(p===champ)test((loss[p]||0)<=1,'Champion éliminé');}}
 }
 total++;
}
console.log(total+' simulations terminées ; croisements exacts A/B vérifiés.');`,ctx);
