(function(){
var root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var clamp=function(v){return Math.max(0,Math.min(1,v))};
// embers
var cv=document.getElementById('embers'),cx=cv.getContext('2d'),W,H,P=[];
function size(){var r=cv.getBoundingClientRect();W=cv.width=r.width*devicePixelRatio;H=cv.height=r.height*devicePixelRatio}
function spawn(init){return{x:Math.random()*W,y:init?Math.random()*H:H+10,r:(Math.random()*2.2+.6)*devicePixelRatio,v:(Math.random()*.7+.25)*devicePixelRatio,d:Math.random()*6.28,a:Math.random()*.7+.3}}
size();addEventListener('resize',size);for(var i=0;i<90;i++)P.push(spawn(true));
function tick(){cx.clearRect(0,0,W,H);for(var i=0;i<P.length;i++){var p=P[i];p.y-=p.v;p.d+=.02;p.x+=Math.sin(p.d)*.6;p.a-=.0016;if(p.y<-10||p.a<=0)P[i]=spawn(false);
cx.beginPath();cx.fillStyle='rgba(255,'+(110+p.a*90|0)+',40,'+p.a+')';cx.shadowColor='#ff5a1f';cx.shadowBlur=10;cx.arc(p.x,p.y,p.r,0,6.28);cx.fill()}
if(!reduce)requestAnimationFrame(tick)}
tick();
// scroll
var hero=document.querySelector('.hero'),stack=document.getElementById('stack'),plate=document.getElementById('plate'),lis=document.querySelectorAll('#layerlist li'),meter=document.getElementById('meter'),ls=plate.querySelectorAll('.layer');
function onScroll(){
 var y=scrollY,h=innerHeight;
 root.style.setProperty('--p',clamp(y/h));
 var r=stack.getBoundingClientRect(),sp=clamp(-r.top/(r.height-h));
 plate.style.setProperty('--sp',sp);
 var gap=4+clamp(sp*1.6)*(innerWidth<820?34:52);
 plate.style.setProperty('--gap',gap+'px');
 var act=Math.min(5,Math.floor(clamp(sp*1.15)*6));
 lis.forEach(function(l,i){l.classList.toggle('on',i===act)});
 ls.forEach(function(l,i){l.style.filter=i===act?'brightness(1.25) drop-shadow(0 0 18px #ff5a1f)':'brightness(.8)'});
 meter.textContent='0'+(act+1);
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
// counters
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);
 var t=+e.target.dataset.n,s=performance.now();(function f(n){var k=clamp((n-s)/1400);e.target.textContent=Math.round(t*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(s)})},{threshold:.6});
document.querySelectorAll('[data-n]').forEach(function(n){io.observe(n)});
// menu
var M={fire:[['Coal lamb flatbread','Whipped garlic, pickled onion, burnt chili oil','240'],['Oak-grilled ribeye','Bone marrow butter, charred leeks','690'],['Smoked chicken thigh','Pomegranate molasses, sumac, herbs','310'],['Ember kofta','Hand-cut beef, tahini, grilled tomato','280']],
sea:[['Grilled sea bream','Whole fish, lemon, olive oil, salt','520'],['Charred prawns','Chili, garlic, flat bread','420'],['Smoked calamari','Paprika, aioli, lime','290']],
garden:[['Coal-roasted aubergine','Tahini, pomegranate, mint','180'],['Burnt cauliflower','Dukkah, yoghurt, dill','170'],['Wood-fired halloumi','Honey, thyme, black pepper','210']],
sweet:[['Smoked milk pudding','Date syrup, toasted pistachio','150'],['Grilled peach','Burnt honey, labneh, thyme','160'],['Chocolate and embers','Dark chocolate, sea salt, olive oil','175']]};
var ul=document.getElementById('items');
function show(k){ul.innerHTML=M[k].map(function(m,i){return '<li style="animation-delay:'+i*.07+'s"><span class="n">0'+(i+1)+'</span><div><h3>'+m[0]+'</h3><p>'+m[1]+'</p></div><span class="pr">'+m[2]+' EGP</span></li>'}).join('')}
show('fire');
document.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.tabs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');show(b.dataset.t)}});
document.getElementById('rf').addEventListener('submit',function(e){e.preventDefault();document.getElementById('note').textContent='This is a demo design. No seat was booked and nothing was sent.'});
})();
