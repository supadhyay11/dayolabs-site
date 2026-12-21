const values={
kindness:"Help set the table together — a small daily act of kindness and responsibility.",
wellbeing:"Go for a family walk after dinner — practice health and wellbeing.",
growth:"Read a book for 15 minutes — practice curiosity and growth.",
connection:"Plan a family game night — practice connection and joy."
};
document.querySelectorAll('[data-value]').forEach(button=>button.addEventListener('click',()=>{
document.querySelectorAll('[data-value]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
document.getElementById('value-nudge').textContent=values[button.dataset.value];
}));
const row=(icon,color,title,sub,end='')=>'<div class="app-row"><span class="app-symbol '+color+'">'+icon+'</span><div><b>'+title+'</b><small>'+sub+'</small></div><span class="row-end">'+end+'</span></div>';
const banner=(title,sub)=>'<div class="app-banner"><strong>'+title+'</strong><small>'+sub+'</small></div>';
const header='<div class="app-brand">kul<span class="avatar">F</span></div>';
const screens={
today:{label:"THE FAMILY DAY",heading:"A little less<br>guesswork.",copy:"Know what's happening, who's doing what, and what comes next — all in one shared view.",color:"#ebe2f7",nav:0,html:header+banner("Good morning!","A little better, together.")+'<div class="app-title">Today’s path <span>2 of 4 done</span></div>'+row('✓','mint','Morning routine','7:30 AM','✓')+row('✓','lav','School drop-off','8:15 AM','✓')+row('⚽','yellow','Soccer practice','4:00 PM','')+row('♡','pink','Family dinner','6:30 PM','')+'<div class="app-mini"><strong>A little moment</strong>Ask about the best part of their day.</div>'},
home:{label:"SHARED HOMEBOARD",heading:"Share the<br>mental load.",copy:"Keep everyday jobs and household needs in one place so everyone can pitch in.",color:"#e5eee2",nav:0,html:header+banner("Homeboard","The little things we do together.")+'<div class="app-title">To do <span>3 open</span></div>'+row('✓','mint','Take out recycling','Alex','✓')+row('□','lav','Book school appointment','Jamie')+row('□','yellow','Pick up groceries','Alex')+row('□','pink','Plan birthday dinner','Together')+'<div class="app-mini"><strong>Groceries</strong>Milk, strawberries, eggs and bread.</div>'},
kids:{label:"KIDS & ROUTINES",heading:"Little tasks. Big life lessons.",copy:"Give kids a clear path through their day. Tie routines to your shared family values, celebrate their effort with stars, and help them work toward meaningful goals and rewards.",color:"#f6e8c9",nav:1,html:""},
weekend:{label:"WEEKEND TOGETHER",heading:"Make time<br>for joy.",copy:"Plan family adventures, discover ideas for the kids, and turn free time into real quality time.",color:"#f4e0e8",nav:2,html:header+banner("This weekend","Good things are ahead.")+'<div class="app-title">Our plans <span>Sat – Sun</span></div>'+row('☀','yellow','Saturday park picnic','Sat · 11:00 AM')+row('♡','pink','Family movie night','Sat · 7:00 PM')+'<div class="app-title">Make time for</div>'+row('✳','mint','Outdoor adventures','Get moving together')+row('✦','lav','Something new','Explore with the kids')+'<div class="app-mini"><strong>One meaningful moment</strong>Let the kids choose an activity.</div>'},
goals:{label:"FAMILY GOALS",heading:"Grow in the<br>same direction.",copy:"Set goals that matter to your family. Track progress together, one small step at a time.",color:"#e4e8f4",nav:3,html:header+banner("Our goals","Small steps, taken together.")+'<div class="app-title">This season <span>2 goals</span></div><div class="app-row"><span class="app-symbol mint">☀</span><div style="flex:1"><b>More time outdoors</b><div class="app-progress"><i style="width:66%"></i></div><small>4 of 6 family walks</small></div></div><div class="app-row"><span class="app-symbol yellow">✦</span><div style="flex:1"><b>Read together</b><div class="app-progress"><i style="width:55%"></i></div><small>5 of 9 books</small></div></div><div class="app-title">The long game</div>'+row('♡','pink','Family adventures','Make memories')+row('◎','lav','Save for our trip','Shared goal')+'<div class="app-mini"><strong>Our values</strong>Connection · Growth · Wellbeing</div>'}
};
function showFeature(key){
const data=screens[key];if(!data)return;
document.querySelectorAll('[data-tab]').forEach(b=>{const active=b.dataset.tab===key;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});
const stage=document.getElementById('feature-preview');stage.style.background=data.color;stage.setAttribute('aria-labelledby','tab-'+key);
const isKids=key==='kids';
stage.classList.toggle('kids-stage',isKids);
stage.querySelector('.phone').hidden=isKids;
stage.querySelector('.kids-real').hidden=!isKids;
document.getElementById('stage-caption').textContent=isKids?'Illustrative light-mode Kids preview':'Illustrative app preview';

document.getElementById('stage-label').textContent=data.label;document.getElementById('stage-heading').innerHTML=data.heading;document.getElementById('stage-copy').textContent=data.copy;document.getElementById('phone-content').innerHTML=data.html;
document.querySelectorAll('.phone-nav>span').forEach((el,i)=>el.classList.toggle('current',i===data.nav));
}
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>showFeature(b.dataset.tab)));
document.querySelector('.feature-menu').addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const tabs=[...document.querySelectorAll('[data-tab]')],i=tabs.indexOf(document.activeElement);if(i<0)return;e.preventDefault();let next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length;tabs[next].focus();showFeature(tabs[next].dataset.tab);});showFeature('today');
document.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-plan]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const annual=b.dataset.plan==='year';document.getElementById('price').textContent=annual?'$39.99':'$4.99';document.getElementById('period').textContent=annual?'/ year':'/ month';}));
const menu=document.querySelector('.menu'),nav=document.querySelector('.navlinks');menu.addEventListener('click',()=>{const open=nav.classList.toggle('show');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('show');menu.setAttribute('aria-expanded','false');}));
