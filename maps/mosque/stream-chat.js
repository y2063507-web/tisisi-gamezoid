/* tisisi A.I slop game - fake stream chat (shared by every map)
   Drop this file into a map folder (next to that map index.html) and that map shows the chat. No file = no chat.
       <script src="stream-chat.js"></script>      (before the map's own <script>)
       ...at the end of the map script:  StreamChat.start();
   It watches the game by itself (shots, kills, injuries, police, death...) - no other edits needed.
   A map can add its own lines:  StreamChat.start({ extra:{ idle:['this mosque is huge'], shot1:['...'] } })
   Press C to hide / show the chat. */
(function(){
'use strict';
const NAMES=['xX_Ghost_Xx','Pixelpal','NotABot_42','sleepyfrog','TTVkaiju','mango.exe','lowbattery','DarkRoastDan','slopLover','crispy_nugget','h1deNseek','UncleBen_','vietnoodle','Zer0Cool','pogchamp_pete','just_vibin','cardboardking','LagSpike','ratio_bot','BigChungus9','minhminh','sir_lurks_alot','potato_cpu','neonTiger','KazuHD','xXsniperXx','grandmaGamer','tofu_tactician','404_skill','ItzMeJoe','banana_phone','eyeballKid','retro_rex','CloudyDay','thicc_noodle','ayo_wtf','mr_miyagi_','shadowbanned','coffeeaddict','sussy_baka','NPC_enjoyer','tin_foil_hat','quackster','LilBroccoli','heyitsliz','farmerJohn','gigachad_99','the_real_bob','Spooky_Sam','windowlicker'];
const COLS=['#ff4d4d','#ff8a3d','#ffd24a','#7bdc5a','#3ddcc4','#4aa8ff','#8c7bff','#e66cff','#ff6ca8','#c9c9c9'];
const POOL={
 start:['yo he spawned','lets gooo','chat is this the A.I slop game','first','he is armed from the start','nobody panic yet','shotgun or rifle first?','hiding spot check pls','so quiet rn','calm before the storm fr','gl bro'],
 idle:['so quiet...','where is everybody','check the rooms','he should just wait','this A.I is actually decent','rooms look empty','lag?','NPC enjoyer here','how many hiders again?','i swear i saw one move','anyone else hear that','chat say something','clock is ticking','check under the desks','corner check!','this map is huge','bro is camping','what time is it in game','just lurking','the hallway is sus','wait for the cops?'],
 pack:['he still has the bag lol','take the bag off with P','students dont care while hes packed','undercover mode','sneaky bag'],
 unpack:['guns out','bag dropped','ok now its real','here we go','hes armed chat','P pressed, oh no'],
 shot1:['SHOTS FIRED','here we gooo','and it begins','clock started','9:40 now','everybody heard that','RUN','they heard it','chat clip it','no turning back'],
 burst:['spray n pray','dual pistols go brrr','save ammo bro','bro is emptying mags','pew pew pew','RELOAD','ammo check','so loud','the whole floor heard that','easy there'],
 kill:['he got one','down','rip','thats a hit','headshot?','nice shot','clean','oof','that one didnt make it','chat did you see that','NPC down','another one','HP bar was long tho'],
 many:['bro is going crazy','kill count rising','scoreboard looking wild','this is getting out of hand','the body count tho','wow ok'],
 hurt:['he is crawling','injured one over there','limping lmao','follow the blood trail','blood trail!!','look at it crawl','slow boy','that one is hurt bad','they cant run anymore'],
 playdead:['he is playing dead','playing possum','oscar worthy','dont fall for it','that one is faking','lol he fell on purpose','big brain play','did that one just die? nope'],
 barricade:['barricade!!','they stacked the desks','door is blocked','smart hiders','A.I is cooking','pushing tables to the door','locked in','good luck getting in there','they are bracing the door'],
 flee:['they are running','RUN FORREST','to the stairs!','hallway rush','sprint sprint','move move move','nope outta here'],
 quiet:['they went silent','everyone is hiding now','dead silent','so still','not a single move','zero movement','hiding under desks','only breathing','nobody moves'],
 police:['POLICE','cops are here','sirens!!!','here comes SWAT','its 9:51','time is up','they are breaching','dont get caught','run out of time soon','swat arrived'],
 siren:['i hear sirens','nee naw nee naw','sirens getting louder','help is coming'],
 officer:['officer down??','he got a cop','oh no the swat','SWAT is mad now','thats a bold move','reinforcements incoming'],
 wave:['second wave','more of them','they keep coming','flashlights!','watch the flashlights','they are sweeping the hall','radio chatter lol'],
 hit:['he is hit','ouch','HP low','medic?','thats gotta hurt','bleeding out'],
 over_self:['he gave up','F','press F','GG','ez clap','GG no re','that was quick','rip streamer','back to menu we go'],
 over_dead:['he is dead','rip','cops got him','GG','F in chat','called it','should have hid','and thats the game'],
 over_end:['GG','what a run','see you next map','gg wp','clip that','chat thats the end'],
 emote:['LUL','KEKW','PogChamp','OMEGALUL','monkaS','Pog','LOL','D:','F','o7','xd','???','LMAO']
};

const MORE={
 start:['streamer is live!! pog','who is hiding where','bet he dies before 9:51','bro really picked the A.I slop game','ayo the shotgun is back','is the sound on','mods ban me if he gets caught','new here, whats the goal','i came for the NPC drama'],
 idle:['@mods is this thing on','chat im bored','this is peak A.I slop','my cat is watching this','touch grass? never','who is winning chat','10 bucks says he dies','one of them just blinked i swear','the sneakers are in the closet','NPC1 ratio','imagine being a hider rn','hiding is a lifestyle','hello from vietnam','hello from brazil','hello from texas','are these hiders even real','too quiet, i dont like it','chat predict: caught or survive','skill issue incoming','lurker mode on'],
 shot1:['ITS HAPPENING','CLOCK STARTED 9:40','everybody FREEZE','POGGERS','bro said hold my coffee','no more calm','cops will hear that for sure'],
 burst:['BRRRRRR','DUAL WIELDING POG','the gun goes brrrr','mag dump!!','ammo economy who','my ears','neighbors are calling the cops','one mag left?','spray goes crazy'],
 kill:['NPC deleted','minus one','ratio + L + fell off','that NPC had a family (jk)','sit down','what a shot','tactical','TRIPLE? no, single. still','he does not miss','respawn when','not him','that was cold','OH NO HE DIDNT'],
 many:['bro farming NPCs','kill streak activated','is there a cap?','HE IS COOKING','somebody stop him','this is not fair for the NPCs','speedrun any%'],
 hurt:['crawling gang','CRAWL BRO CRAWL','the limp is real','blood everywhere','he is leaving a trail','that one aint making it','floor is lava but red','follow the red'],
 playdead:['PLAY DEAD MASTERCLASS','oscar for that NPC','it moved! it moved!','sus corpse','fake death speedrun','dead? no. smart? yes','DONT SHOOT HIM HE IS ACTING','the A.I has acting classes'],
 barricade:['they BUILT A FORT','desk fortress activated','minecraft mode','tables vs bullets','door is closed, mind is closed','A.I smarter than me','school furniture meta','barricade speedrun'],
 flee:['USAIN BOLT','they are FAST','zoomies','ran like a pro','pathfinding go brrr','NOPE.mp4','cardio day'],
 quiet:['you could hear a pin drop','so tense','my heart','everybody holding their breath','not a single NPC moving, creepy','the silence is loud','statue mode'],
 police:['HERE COMES THE LAW','9:51 BABY','swat entrance, drum roll','cops arrived, he is cooked','TIME TO HIDE','he has like 10 seconds','sirens + flashlights = scary'],
 officer:['COP DOWN, WILD','he is going for the swat??','bro is not scared','the swat will be mad','BIG BRAIN or BIG DUMB?'],
 wave:['MORE COPS','reinforcements lets go','the cavalry','this is getting spicy','flashlight beams are cool tho'],
 hit:['TAKE COVER','MEDIC','dash!! DASH!!','he is hit hit','that was close','health bar crying'],
 over_self:['he pressed the button himself','rage quit?','F F F F F','honorable exit','gg go next','respect the run'],
 over_dead:['HE IS CAUGHT','GAME OVER MAN','F IN THE CHAT','called it 10 mins ago','skill issue confirmed','swat wins','run it back!'],
 over_end:['clip it','rematch?','that was a ride','subbing for the next map','whos next','ok that was fun']
};
for(const k in MORE) POOL[k]=(POOL[k]||[]).concat(MORE[k]);
const MORE2={
 scatter:['THEY TURNED AROUND','he walked in and everybody noticed','RUN RUN RUN','the scatter begins','everyone was facing the wall lol','too late, they saw him','they all moved at once','reaction time check','window gang go go go','chat who is going for the windows'],
 pause:['he stepped outside??','everybody freeze','the pause','NOBODY MOVE','dead silent now','is he coming back?','statues everywhere','hold still hold still','the ultimate stare contest','he is baiting them'],
 timeup:['TIME','the timer ran out','TIME IS UP','gg the round is over','they survived!','clock beat him','what a round','no way they held still that long'],
 escape:['out the window!!','ESCAPED','one less to find','they made it out','jumped out lol','gone, reduced to atoms','the window gang delivers','left the map','bro just vanished']
};
for(const k in MORE2) POOL[k]=(POOL[k]||[]).concat(MORE2[k]);
const EMO={LUL:'\u{1F602}',KEKW:'\u{1F923}',PogChamp:'\u{1F62E}',OMEGALUL:'\u{1F480}',monkaS:'\u{1F630}',Pog:'\u{1F62E}',LOL:'\u{1F606}','D:':'\u{1F628}',F:'\u{1FAE1} F',o7:'\u{1FAE1}',xd:'\u{1F61C}','???':'\u{1F914}',LMAO:'\u{1F923}'};
const DON=['dont die bro','this A.I is wild, keep going','for the ammo','buy yourself a better aim','im bored, shoot someone','respect the hustle','vibes','F in the chat','for the NPC funeral fund','rooting for the hiders'];
const BADGES=['\u2694\uFE0F','\u2B50','\u{1F48E}','',  '','','',''];
let cfg={max:60,extra:null,key:'KeyC'}, box,list,head,viewers=412,visible=true,started=false;
let escSeen=0; const q=[], recent=[], S={shots:0,killed:0,injured:0,pd:0,bar:0,flee:0,swat:0,officers:0,over:0,t:0,idle:0,lastShotT:0,burstN:0,burstT:0,waves:0,packed:null,sirenSaid:0,quietSaid:0,spawned:false};
const R=a=>a[Math.floor(Math.random()*a.length)];
function pool(k){ const a=POOL[k]||[], e=cfg.extra&&cfg.extra[k]; return e?a.concat(e):a; }
function nameCol(n){ let h=0; for(let i=0;i<n.length;i++) h=(h*31+n.charCodeAt(i))>>>0; return COLS[h%COLS.length]; }
function css(){
 const s=document.createElement('style');
 s.textContent='#sc{position:fixed;right:10px;top:57%;transform:translateY(-50%);width:min(290px,26vw);height:min(330px,46vh);background:rgba(0,0,0,.62);border:1px solid rgba(255,255,255,.14);border-radius:6px;display:flex;flex-direction:column;overflow:hidden;font:12px/1.35 system-ui,Segoe UI,Arial,sans-serif;color:#eee;z-index:5;pointer-events:none;text-shadow:0 1px 2px #000}'+
 '#sc.off{display:none}'+
 '#sc .h{display:flex;justify-content:space-between;align-items:center;padding:5px 9px;background:rgba(0,0,0,.55);border-bottom:1px solid rgba(255,255,255,.12);font-weight:700;letter-spacing:.06em;font-size:11px}'+
 '#sc .live{color:#ff4d4d}#sc .live:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#ff3030;margin-right:5px;animation:scp 1.2s infinite}'+
 '#sc .v{opacity:.75;font-weight:600}'+
 '#sc .l{flex:1;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;padding:6px 9px;gap:3px}'+
 '#sc .m{word-wrap:break-word;overflow-wrap:anywhere;animation:scin .25s ease-out}'+
 '#sc .m b{font-weight:700;margin-right:5px}'+
 '#sc .m.big{background:rgba(255,255,255,.07);border-left:3px solid #ffd24a;padding-left:5px}'+'#sc .m.al{background:rgba(255,210,74,.14);padding:4px 6px;border-radius:4px}'+
 '@keyframes scin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@keyframes scp{50%{opacity:.25}}'+
 '@media(max-width:700px){#sc{display:none}}';
 document.head.appendChild(s);
}
function build(){
 css(); box=document.createElement('div'); box.id='sc';
 box.innerHTML='<div class="h"><span class="live">LIVE CHAT</span><span class="v"></span></div><div class="l"></div>';
 head=box.querySelector('.v'); list=box.querySelector('.l'); document.body.appendChild(box); head.textContent=viewers+' watching';
}
function alert(html){ if(!list) return; const d=document.createElement('div'); d.className='m big al'; d.innerHTML=html; list.appendChild(d); while(list.children.length>cfg.max) list.removeChild(list.firstChild); }
function donate(){ const n=R(NAMES), amt=R([1,2,5,5,10,20,50]); alert('\u{1F4B0} <b style="color:#ffd24a">'+n+'</b> donated <b>$'+amt+'</b><br><i>"'+R(DON)+'"</i>'); }
function sub(){ alert('\u2B50 <b style="color:#b48cff">'+R(NAMES)+'</b> just subscribed!'); }
function spam(w){ const n=3+Math.floor(Math.random()*3); let t=S.t; for(let i=0;i<n;i++){ t+=.15+Math.random()*.4; q.push({at:t,m:w,big:false}); } }
function post(text,big){
 if(!list) return; const n=R(NAMES)+(Math.random()<.25?Math.floor(Math.random()*99):''); 
 const d=document.createElement('div'); d.className='m'+(big?' big':'');
 let h=0; for(let i=0;i<n.length;i++) h=(h*7+n.charCodeAt(i))>>>0; const bd=BADGES[h%BADGES.length];
 const b=document.createElement('b'); b.style.color=nameCol(n); b.textContent=(bd?bd+' ':'')+n+':'; d.appendChild(b);
 if(EMO[text]) text=EMO[text]+' '+text; else if(Math.random()<.12) text='@'+R(NAMES)+' '+text;
 d.appendChild(document.createTextNode(text));
 list.appendChild(d); while(list.children.length>cfg.max) list.removeChild(list.firstChild);
}
// react(kind): queues 1-3 messages from that pool (so one event gets a small burst of chat, like a real stream)
function react(kind,n,big){
 const p=pool(kind); if(!p.length) return; n=n||1+Math.floor(Math.random()*2);
 let t=q.length?q[q.length-1].at:S.t; 
 for(let i=0;i<n;i++){ t=Math.max(t,S.t)+.25+Math.random()*1.1; let m=R(p); for(let k=0;k<6&&recent.indexOf(m)>=0;k++) m=R(p); if(Math.random()<.2) m=R(POOL.emote); recent.push(m); if(recent.length>14) recent.shift(); q.push({at:t,m:m,big:big&&i===0}); }
 while(q.length>14) q.shift();
 if(big){ S.heat=Math.min(1,(S.heat||0)+.5); const r=Math.random(); if(r<.18) spam(R(['F','RUN','KEKW','POG','LETS GO','monkaS','LUL','F','???'])); if(r>.88) donate(); else if(r>.82) sub(); }
}
function safe(f,d){ try{ const v=f(); return v===undefined?d:v; }catch(e){ return d; } }
function poll(){
 const sc=safe(()=>score(),null); if(!sc) return;
 const shots=safe(()=>shots_(),sc.shots||0);
 if(!S.spawned){ S.spawned=true; react('start',2); }
 const packed=safe(()=>P.packed,null);
 if(S.packed===true&&packed===false) react('unpack',2,true);
 S.packed=packed;
 if(shots>S.shots){
   if(S.shots===0) react('shot1',3,true);
   S.burstN+=shots-S.shots; if(S.burstT===0) S.burstT=S.t;
   S.shots=shots; S.lastShotT=S.t; S.idle=0;
 }
 if(S.burstT&&S.t-S.burstT>2.5){ if(S.burstN>=8) react('burst',2); S.burstN=0; S.burstT=0; }
 if(sc.killed>S.killed){ react('kill',2,true); if(sc.killed%10===0||(sc.killed>=5&&S.killed<5)) react('many',2,true); S.killed=sc.killed; }
 if(sc.injured>S.injured){ if(Math.random()<.6) react('hurt',1); }
 S.injured=sc.injured;
 if(sc.escaped<escSeen) escSeen=sc.escaped;
 if(sc.escaped>escSeen){ if(sc.escaped-escSeen>=2||Math.random()<.5) react('escape',1+(Math.random()<.4?1:0)); escSeen=sc.escaped; }
 if(sc.officers>S.officers){ react('officer',2,true); S.officers=sc.officers; }
 let pd=0,bar=0,fl=0;
 const hs=safe(()=>hiders,[]); for(const h of hs){ if(h.down) continue; if(h.state==='playdead') pd++; else if(h.state==='barricade') bar++; else if(h.state==='flee') fl++; }
 if(pd>S.pd&&Math.random()<.7) react('playdead',2); S.pd=pd;
 if(bar>S.bar&&bar-S.bar>=1&&Math.random()<.7) react('barricade',2); S.bar=bar;
 if(fl>S.fl&&fl>=3) react('flee',2); S.fl=fl;
 const sw=safe(()=>swat.length,0);
 if(sw>0&&S.swat===0) react('police',3,true);
 if(sw>S.swat+3) react('wave',2); S.swat=sw;
 const sv=safe(()=>sirenVol,0); if(sv>.15&&S.t-S.sirenSaid>30){ S.sirenSaid=S.t; react('siren',2); }
 const ov=safe(()=>over,0);
 if(ov&&!S.over){ S.over=ov; q.length=0; const self=safe(()=>overWhy,'')==='self'; react(self?'over_self':'over_dead',3,true); react('over_end',1); }
 else if(!ov) S.over=0;
 // quiet / idle chatter when nothing happens
 if(S.t-S.lastShotT>14&&S.shots>0&&S.t-S.quietSaid>14){ S.quietSaid=S.t; react('quiet',2); }
 if(!q.length&&S.t-S.idle>(S.shots?2.8:3.5)*(1-.6*(S.heat||0))){ S.idle=S.t+Math.random()*2*(1-.5*(S.heat||0)); if(Math.random()<.04) donate(); react(packed?'pack':'idle',1+(S.heat>.5?1:0)); }
}
function shots_(){ return shots; }
let hpPrev=null;
function tick(dt){
 S.t+=dt; S.heat=Math.max(0,(S.heat||0)-dt*.06);
 poll();
 const hp=safe(()=>P.hp,null); if(hpPrev!==null&&hp!==null&&hp<hpPrev&&!safe(()=>over,0)) react('hit',2); hpPrev=hp;
 while(q.length&&q[0].at<=S.t){ const m=q.shift(); post(m.m,m.big); }
 if(Math.random()<dt*.15){ viewers+=Math.round((Math.random()-.4)*6); if(viewers<20) viewers=20; head.textContent=viewers+' watching'; }
}
function start(opts){
 if(started) return; started=true; cfg=Object.assign(cfg,opts||{});
 if(document.body) build(); else addEventListener('DOMContentLoaded',build);
 let last=performance.now(); S.fl=0;
 setInterval(()=>{ const n=performance.now(), dt=Math.min(.5,(n-last)/1000); last=n; if(box) tick(dt); },250);
 addEventListener('keydown',e=>{ if(e.code===cfg.key&&!e.repeat&&!e.ctrlKey&&!e.metaKey){ visible=!visible; box&&box.classList.toggle('off',!visible); } });
 addEventListener('message',e=>{ if(e.data&&e.data.type==='seeker:settings'&&'chat' in e.data){ visible=!!e.data.chat; box&&box.classList.toggle('off',!visible); } });
}
window.StreamChat={start:start,say:function(t,big){ post(t,!!big); },react:react};
})();
