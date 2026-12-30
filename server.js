const express=require('express');
const fs=require('fs');
const app=express();
app.use(express.json());
let models=[];
try{models=JSON.parse(fs.readFileSync('models.json'))}catch(e){}
const brands={tecno:[190,185,175,165,90,100],infinix:[188,182,172,162,88,100],itel:[195,190,180,170,95,100],samsung:[185,180,170,160,85,95],iphone:[175,170,165,155,80,90],redmi:[186,181,171,161,86,98],xiaomi:[186,181,171,161,86,98],oppo:[184,179,169,159,84,96],vivo:[184,179,169,159,84,96],realme:[187,182,172,162,87,98],huawei:[183,178,168,158,83,95],nokia:[192,187,177,167,92,100],oneplus:[180,176,168,158,82,94],pixel:[178,174,166,156,81,92],motorola:[189,184,174,164,89,99],poco:[186,181,171,161,86,98],honor:[183,178,168,158,83,95],lg:[188,183,173,163,88,98],sony:[179,175,167,157,82,93],asus:[182,178,170,160,84,95],zte:[190,185,175,165,90,100],tcl:[191,186,176,166,91,100],meizu:[185,180,170,160,85,96],nothing:[179,175,167,157,82,93]};
function addModel(name){
 if(models.some(m=>m.name.toLowerCase()===name.toLowerCase()))return;
 let brand=name.split(' ')[0].toLowerCase();
 let base=brands[brand]||[188,183,173,163,88,98];
 let v=[...name].reduce((a,c)=>a+c.charCodeAt(0),0)%9-4;
 models.push({name,general:base[0]+v,redDot:base[1]+v,scope2:base[2]+v,scope4:base[3]+v,sniper:base[4]+Math.abs(v),freeLook:base[5]});
}
function series(brand,seriesName,from,to,suffixes=['']){
 for(let i=from;i<=to;i++)for(let s of suffixes)addModel(brand+' '+seriesName+i+s);
}
series('Tecno','Spark ',5,30,['',' Pro',' C',' Plus']);
series('Tecno','Camon ',12,40,['',' Pro',' Premier']);
series('Tecno','Pop ',2,10,['',' Pro']);series('Tecno','Pova ',2,8,['',' Pro',' Neo']);
series('Infinix','Hot ',8,60,['','i',' Pro',' Play']);
series('Infinix','Note ',7,50,['',' Pro','i']);series('Infinix','Smart ',2,10,['',' HD',' Plus']);
series('Infinix','Zero ',20,50,['',' Pro',' Ultra']);series('Infinix','GT ',10,30,['',' Pro']);
series('Itel','A',20,100);series('Itel','P',30,80,['',' Pro']);series('Itel','S',15,35,['',' Pro']);
for(let i=1;i<=99;i++){let n=String(i).padStart(2,'0');addModel('Samsung A'+n);addModel('Samsung M'+n);addModel('Samsung F'+n);}
series('Samsung','S',10,26,['',' Plus',' Ultra',' FE','e']);
series('Samsung','Note ',10,21,['',' Ultra']);series('Samsung','Z Flip ',3,7);series('Samsung','Z Fold ',3,7);
series('iPhone','',5,17,['',' Plus',' Pro',' Pro Max',' Mini','e']);
['iPhone X','iPhone XR','iPhone XS','iPhone XS Max','iPhone SE'].forEach(addModel);
series('Redmi','Note ',7,16,['',' Pro',' Pro Plus','S','T']);
series('Redmi','',8,16,['','A','C',' Prime']);
series('Xiaomi','',11,16,['',' Pro',' Ultra','T','T Pro',' Lite']);
series('Poco','X',3,8,['',' Pro',' GT']);series('Poco','F',3,8,['',' Pro']);series('Poco','M',3,8,['',' Pro']);series('Poco','C',40,80);
series('Oppo','A',12,100);series('Oppo','Reno ',5,15,['',' Pro',' F',' Z']);
series('Vivo','Y',1,100,['','s','t']);series('Vivo','V',20,45,['',' Pro','e']);series('Vivo','X',60,210,['',' Pro',' Ultra']);
series('Realme','C',10,80,['','s','x']);series('Realme','',8,15,['',' Pro',' Pro Plus','x','i']);series('Realme','GT ',1,8,['',' Pro',' Neo']);
series('Huawei','Nova ',5,14,['',' Pro','i',' SE']);series('Huawei','P',30,70,['',' Pro',' Lite']);series('Huawei','Mate ',30,70,['',' Pro']);
series('Honor','X',5,10,['','a','b',' Pro']);series('Honor','',50,300,['',' Pro',' Lite']);
series('Nokia','C',1,40);series('Nokia','G',10,50);
series('OnePlus','Nord ',1,5,['',' CE']);series('OnePlus','',8,14,['',' Pro','R','T']);
series('Pixel','',4,10,['','a',' Pro',' Pro XL']);
series('Motorola','G',10,99,['',' Power',' Play']);series('Motorola','Edge ',20,60,['',' Pro',' Fusion']);
series('Sony','Xperia ',1,10);series('Asus','ROG Phone ',5,10,['',' Pro']);
series('Nothing','Phone ',1,4,['','a',' Pro']);
try{fs.writeFileSync('models.json',JSON.stringify(models,null,2));}catch(e){}
console.log('Models loaded:',models.length);
let queue=[],current=null;
function show(item){queue.push(item);next();}
function next(){if(current||!queue.length)return;current=queue.shift();setTimeout(()=>{current=null;next();},12000);}
function findModel(text){
 let t=(text||'').toLowerCase().replace(/\s+/g,' ').trim();
 let found=models.filter(m=>t.includes(m.name.toLowerCase())).sort((a,b)=>b.name.length-a.name.length)[0];
 if(found)return found;
 let partial=models.filter(m=>{
  let parts=m.name.toLowerCase().split(' ');
  return parts.length>1&&t.includes(parts.slice(1).join(' '));
 }).sort((a,b)=>b.name.length-a.name.length)[0];
 if(partial&&t.length>3)return partial;
 for(let b in brands){if(t.includes(b)){
  let clean=text.replace(/sensi|sensitivity|pls|please|for|my|phone|give|me/gi,'').trim();
  let base=brands[b];
  return {name:clean||b,general:base[0],redDot:base[1],scope2:base[2],scope4:base[3],sniper:base[4],freeLook:base[5]};
 }}
 return null;
}
app.get('/api/current',(req,res)=>res.json(current));
app.get('/api/models',(req,res)=>res.json(models));
app.post('/api/test',(req,res)=>{let m=findModel(req.body.text);if(m)show({user:req.body.user||'Test',model:m});res.json({found:!!m,model:m});});
let conn=null;
app.post('/api/connect',async(req,res)=>{
 try{
  const {TikTokLiveConnection,WebcastEvent}=require('tiktok-live-connector');
  if(conn)try{conn.disconnect()}catch(e){}
  conn=new TikTokLiveConnection(req.body.username.replace('@',''));
  conn.on(WebcastEvent.CHAT,data=>{
   console.log('CHAT:',JSON.stringify(data));
   let comment=data.comment||data.content||'';
   let m=findModel(comment);
   let user=(data.user&&data.user.uniqueId)||data.uniqueId||'Viewer';
   if(m)show({user,model:m});
  });
  await conn.connect();res.json({ok:true});
 }catch(e){console.log('CONNECT ERROR:',e.message);res.json({ok:false,error:e.message});}
});
app.get('/overlay',(req,res)=>res.send(`<!doctype html><head><style>
body{zoom:1.15;font-family:Arial Black,Arial;background:transparent;overflow:hidden}
#idle{margin:60px auto;width:560px;text-align:center;color:white;background:linear-gradient(135deg,#12002e,#001a1a);border:3px solid #00ffcc;border-radius:24px;padding:28px;box-shadow:0 0 35px #00ffcc;animation:float 2s ease-in-out infinite}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
.glow{color:#00ffcc;text-shadow:0 0 18px #00ffcc;font-size:34px}
.pulse{animation:pulse 1s infinite;color:#ffcc00;font-size:26px}
@keyframes pulse{50%{transform:scale(1.07)}}
#card{display:none;margin:45px auto;width:580px;color:white;background:linear-gradient(160deg,#1a0033,#000,#002b22);border:3px solid #00ffcc;border-radius:26px;padding:24px 30px;box-shadow:0 0 45px #00ffcc,0 0 90px #ff00aa;animation:pop .55s cubic-bezier(.2,1.6,.4,1)}
@keyframes pop{from{transform:scale(.5) rotate(-4deg);opacity:0}to{transform:scale(1) rotate(0);opacity:1}}
.row{display:flex;align-items:center;gap:12px;margin:13px 0;font-size:21px}
.label{width:145px;text-align:right}.bar{flex:1;height:18px;background:#333;border-radius:20px;overflow:hidden}
.fill{height:100%;background:linear-gradient(90deg,#00ffcc,#ffcc00,#ff0055);border-radius:20px;transition:width 1s}
.val{width:55px;color:#ffcc00}
#timer{height:6px;background:#ff0055;border-radius:10px;animation:shrink 12s linear forwards}
@keyframes shrink{from{width:100%}to{width:0}}
</style></head><body>
<div id="idle"><div class="glow">SKHELEONS FF SENSI</div>
<p class="pulse">COMMENT YOUR PHONE MODEL 👇</p>
<p style="font-size:21px">Example: Tecno Spark 20<br>Samsung A15 • iPhone 11 • Infinix Hot 40</p>
<p>🎯 HEADSHOT SENSI INSTANT 🎯</p></div>
<div id="card"><div class="glow" style="text-align:center;font-size:27px">SKHELEONS FF SENSI</div>
<div id="user" style="text-align:center;color:#ffcc00;margin-top:8px"></div>
<h1 id="name" style="text-align:center;margin:8px;font-size:40px"></h1>
<div id="rows"></div><div id="timer"></div></div>
<script>
let last='';
function row(label,val){let p=Math.min(100,val/200*100);
return '<div class="row"><div class="label">'+label+'</div><div class="bar"><div class="fill" style="width:'+p+'%"></div></div><div class="val">'+val+'</div></div>';}
setInterval(async()=>{
 let d=await (await fetch('/api/current')).json();
 let idle=document.getElementById('idle'),card=document.getElementById('card');
 if(!d){idle.style.display='block';card.style.display='none';last='';return;}
 idle.style.display='none';card.style.display='block';
 if(last===d.user+d.model.name)return;last=d.user+d.model.name;
 card.style.animation='none';void card.offsetWidth;card.style.animation='';
 let tm=document.getElementById('timer');tm.style.animation='none';void tm.offsetWidth;tm.style.animation='';
 document.getElementById('user').textContent='🔥 For @'+d.user+' 🔥';
 document.getElementById('name').textContent=d.model.name.toUpperCase();
 let m=d.model;
 document.getElementById('rows').innerHTML=row('General',m.general)+row('Red Dot',m.redDot)+row('2x Scope',m.scope2)+row('4x Scope',m.scope4)+row('Sniper',m.sniper)+row('Free Look',m.freeLook);
},400);
</script></body>`));
app.get('/',(req,res)=>res.send(`<!doctype html><body style="font-family:Arial;background:#111;color:white;padding:25px">
<h1 style="color:#00ffcc">SKHELEONS FF SENSI</h1><p>Models loaded: <b id="countEl"></b></p>
<h3>Connect TikTok Live</h3><input id="usernameEl" placeholder="@yourusername" style="padding:10px;width:250px">
<button onclick="connectLive()" style="padding:10px">Connect</button> <span id="statusEl"></span>
<h3>Test a phone</h3><input id="testEl" placeholder="Tecno Spark 20" style="padding:10px;width:250px">
<button onclick="testPhone()" style="padding:10px">Show on Overlay</button> <span id="testStatus"></span>
<p>Overlay link: <b>/overlay</b></p>
<script>
fetch('/api/models').then(r=>r.json()).then(d=>document.getElementById('countEl').textContent=d.length);
async function connectLive(){let s=document.getElementById('statusEl');s.textContent='Connecting...';
let r=await fetch('/api/connect',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:document.getElementById('usernameEl').value})});
let d=await r.json();s.textContent=d.ok?'Connected!':'Error: '+d.error;}
async function testPhone(){let r=await fetch('/api/test',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:document.getElementById('testEl').value,user:'SKHELEON'})});
let d=await r.json();document.getElementById('testStatus').textContent=d.found?'Showing: '+d.model.name:'Not found';}
</script></body>`));
const PORT=process.env.PORT||3000;
app.listen(PORT,()=>console.log('SKHELEONS FF SENSI running on '+PORT));