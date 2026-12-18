var $=function(s){return document.querySelector(s)};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var TODAY="2026-12-17";
var LOGO='<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#lg)"/><path d="M14 35V13l20 22V13" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var ICON={dash:"📊",emps:"👥",leaves:"🗓️",att:"⏱️",perf:"⭐",rec:"🎯",pay:"💰",ann:"📣",rep:"📈",eatt:"⏱️",eleave:"🗓️",epay:"💰",eprof:"👤",help:"❓"};
var db={
emps:[
{id:"E1001",name:"Akhil Sharma",dept:"Production",role:"Assembly Technician",pw:"emp123",bal:{Casual:8,Sick:6,Paid:12},sal:42000,rating:4,goal:"Cut line rework by 10%",prog:60,email:"akhil@tjcars.in"},
{id:"E1002",name:"Meera Nair",dept:"Sales",role:"Showroom Executive",pw:"emp123",bal:{Casual:5,Sick:7,Paid:10},sal:38000,rating:3,goal:"Close 24 vehicle sales this quarter",prog:45,email:"meera@tjcars.in"},
{id:"E1003",name:"Rohan Verma",dept:"Service",role:"Service Advisor",pw:"emp123",bal:{Casual:9,Sick:4,Paid:14},sal:46000,rating:5,goal:"Raise service CSAT to 92%",prog:80,email:"rohan@tjcars.in"},
{id:"E1004",name:"Priya Singh",dept:"Finance",role:"Accounts Analyst",pw:"emp123",bal:{Casual:6,Sick:6,Paid:9},sal:52000,rating:4,goal:"Close month-end in 4 days",prog:70,email:"priya@tjcars.in"}],
hr:[
{id:"aditya",name:"Aditya Sharma",role:"Head Human Resource",pw:"hr123",pages:["dash","emps","leaves","att","perf","rec","pay","ann","rep"]},
{id:"saumya",name:"Saumya Jaiswal",role:"Operation Manager",pw:"hr123",pages:["dash","emps","leaves","att","ann"]},
{id:"abhishek",name:"Abhishek Anand",role:"Talent Acquisition Specialist",pw:"hr123",pages:["dash","rec"]},
{id:"director",name:"Vikram Rao",role:"Admin",pw:"hr123",pages:["dash","perf","rep"]}],
leaves:[{id:1,emp:"E1002",type:"Casual",from:"2026-12-22",to:"2026-12-23",days:2,reason:"Family function",status:"Pending"},{id:2,emp:"E1003",type:"Sick",from:"2026-12-10",to:"2026-12-10",days:1,reason:"Fever",status:"Approved"}],
att:{E1001:{i:"09:02",o:null},E1002:{i:"09:10",o:null},E1003:{i:null,o:null},E1004:{i:"08:55",o:null}},
ann:[{t:"Year-end holiday schedule",b:"The plant and showroom close on 25 December. Service desk runs a half day on 24 December.",d:"2026-12-15"},{t:"Performance review window opens",b:"Managers will start Q4 reviews next week. Please update your goal progress.",d:"2026-12-12"}],
cands:[{n:"Kabir Mehta",r:"Quality Inspector",s:0},{n:"Sana Qureshi",r:"Sales Executive",s:1},{n:"Dev Patel",r:"Service Technician",s:2},{n:"Isha Rao",r:"HR Assistant",s:3}],
notifs:[{to:"hr",x:"Meera Nair applied for 2 days of casual leave."},{to:"E1003",x:"Your sick leave for 10 Dec was approved."}]};
var STAGES=["Applied","Screening","Interview","Offer","Hired"];
var DB0=JSON.stringify(db);var S={user:null,kind:"emp",page:"dash",np:false,q:""};
try{var sv=localStorage.getItem("hrnexus");if(sv){var o=JSON.parse(sv);if(o&&o.emps)db=o}}catch(e){}
var RN={"HR Manager":"Head Human Resource","HR Operations":"Operation Manager","Recruiter":"Talent Acquisition Specialist","Senior Management":"Admin"};db.hr.forEach(function(h){if(RN[h.role])h.role=RN[h.role]});
function save(){try{localStorage.setItem("hrnexus",JSON.stringify(db))}catch(e){}}
function toast(m){var t=document.createElement("div");t.className="toast";t.setAttribute("role","status");t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2200)}
function emp(id){return db.emps.filter(function(e){return e.id===id})[0]}
function notify(to,x){db.notifs.unshift({to:to,x:x});save()}
function fmt(n){return "₹"+n.toLocaleString("en-IN")}
function days(a,b){var d=Math.round((new Date(b)-new Date(a))/864e5)+1;return d>0?d:0}
function nowT(){var d=new Date();return ("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)}

/* ---------- login ---------- */
function loginView(){
var emp_=S.kind==="emp";
$("#root").innerHTML='<div class="login"><section class="hero"><div><div class="logo-lg">'+LOGO+'</div><h3 style="color:var(--acc);font-size:22px">TJ Cars Automotives</h3><h1>HR<br>Nexus</h1><p>One secure place for attendance, leave, payslips, performance and hiring. Each person sees only what their role needs.</p></div><ul><li>Employees: self-service in a few taps</li><li>HR staff: approvals, records and reports</li><li>Role-based access on every screen</li></ul></section>'+
'<section class="lbox"><div class="lcard"><h2 style="font-size:34px">Sign in</h2><div class="tabs" role="tablist"><button id="t1" role="tab" aria-selected="'+emp_+'" class="'+(emp_?"on":"")+'">Employee login</button><button id="t2" role="tab" aria-selected="'+!emp_+'" class="'+(!emp_?"on":"")+'">HR staff login</button></div>'+
'<label for="uid">'+(emp_?"Employee ID":"HR username")+'</label><input id="uid" autocomplete="username"><label for="pw">Password</label><input id="pw" type="password" autocomplete="current-password"><div class="err" id="err"></div><button class="btn" id="go" style="width:100%;margin-top:6px">Sign in</button>'+
'<p style="color:var(--mute);font-size:13px;margin-top:16px">Demo accounts (tap to fill):</p><div class="chips">'+
(emp_?db.emps.map(function(e){return '<button class="chip" data-u="'+e.id+'" data-p="emp123">'+e.id+" · "+e.name.split(" ")[0]+'</button>'}).join(""):db.hr.map(function(h){return '<button class="chip" data-u="'+h.id+'" data-p="hr123">'+h.role+'</button>'}).join(""))+
'</div><p style="color:var(--mute);font-size:12px">Passwords: employees emp123, HR staff hr123.</p></div></section></div>';
$("#t1").onclick=function(){S.kind="emp";loginView()};$("#t2").onclick=function(){S.kind="hr";loginView()};
document.querySelectorAll(".chip").forEach(function(c){c.onclick=function(){$("#uid").value=c.dataset.u;$("#pw").value=c.dataset.p}});
function go(){var u=$("#uid").value.trim().toLowerCase(),p=$("#pw").value;
var list=emp_?db.emps:db.hr;var f=list.filter(function(x){return x.id.toLowerCase()===u&&x.pw===p})[0];
if(!f){$("#err").textContent="That ID and password don’t match. Check them or use a demo account.";return}
S.user=f;S.page="dash";S.np=false;try{sessionStorage.setItem("hrn_s",JSON.stringify({k:S.kind,id:f.id}))}catch(e){}history.replaceState(null,"","#dash");render()}
$("#go").onclick=go;$("#pw").onkeydown=function(e){if(e.key==="Enter")go()}}

/* ---------- shell ---------- */
var NAMES={dash:"Dashboard",emps:"Employees",leaves:"Leave approvals",att:"Attendance",perf:"Performance",rec:"Recruitment",pay:"Payroll",ann:"Announcements",rep:"Reports",
eatt:"My attendance",eleave:"My leave",epay:"My payslips",eprof:"My profile",help:"Help center"};
function isEmp(){return S.kind==="emp"}
function allowed(){return isEmp()?["dash","eatt","eleave","epay","eprof","help"]:S.user.pages}
function render(){
if(!S.user){loginView();return}
var pages=allowed();
var mine=db.notifs.filter(function(n){return n.to===(isEmp()?S.user.id:"hr")});
$("#root").innerHTML='<div class="app"><nav class="side"><div class="brand">'+LOGO+'<h2>HR Nexus</h2></div><small>'+(isEmp()?"Employee portal":esc(S.user.role))+'</small>'+
pages.map(function(p){return '<button data-p="'+p+'" class="'+(S.page===p?"on":"")+'"'+(S.page===p?' aria-current="page"':"")+'><span class="ic">'+ICON[p]+'</span>'+NAMES[p]+'</button>'}).join("")+'</nav>'+
'<main class="main"><div class="top"><h2>'+NAMES[S.page]+'</h2><div class="row">'+(!isEmp()&&S.user.role==="Head Human Resource"?'<button class="btn g s" id="rs">Reset demo</button>':"")+'<button class="btn g s" id="th">Theme</button><button class="btn g s" id="bell" aria-expanded="'+S.np+'">Alerts ('+mine.filter(function(n){return!n.r}).length+')</button><span>'+esc(S.user.name)+'</span><button class="btn s" id="out">Sign out</button></div>'+
(S.np?'<div class="card panel"><h3>Notifications</h3>'+(mine.some(function(n){return!n.r})?'<button class="btn g s" id="mr">Mark all read</button>':"")+(mine.length?mine.slice(0,6).map(function(n){return '<p style="margin:6px 0;font-size:13px;font-weight:'+(n.r?400:700)+'">'+esc(n.x)+'</p>'}).join(""):"<p>You’re all caught up.</p>")+'</div>':"")+'</div><div id="view"></div></main></div>';
document.querySelectorAll(".side button").forEach(function(b){b.onclick=function(){S.page=b.dataset.p;S.q="";history.replaceState(null,"","#"+S.page);render()}});
$("#out").onclick=function(){S.user=null;try{sessionStorage.removeItem("hrn_s")}catch(e){}history.replaceState(null,"",location.pathname);loginView()};
$("#bell").onclick=function(){S.np=!S.np;render()};
if($("#mr"))$("#mr").onclick=function(){mine.forEach(function(n){n.r=1});save();render()};
if($("#rs"))$("#rs").onclick=function(){if(confirm("Reset all demo data to its starting state?")){var id=S.user.id;db=JSON.parse(DB0);save();S.user=db.hr.filter(function(h){return h.id===id})[0];S.np=false;toast("Demo data reset");render()}};
$("#th").onclick=function(){var r=document.documentElement,d=r.dataset.theme!=="light";r.dataset.theme=d?"light":"dark";try{localStorage.setItem("hrn_t",r.dataset.theme)}catch(e){}};
var v=V[S.page];$("#view").innerHTML=v();if(AFTER[S.page])AFTER[S.page]()}

function kpi(n,l,ic,t){return '<div class="card kpi">'+(ic?'<i class="kic '+(t||"")+'">'+ic+'</i>':"")+'<b>'+n+'</b><span>'+l+'</span></div>'}
function bars(items,max){return items.map(function(i){return '<div class="bl"><span>'+esc(i[0])+'</span><div class="bar"><i style="width:'+Math.round(i[1]/max*100)+'%"></i></div><b>'+i[1]+'</b></div>'}).join("")}
function annList(){return db.ann.map(function(a){return '<div style="margin-bottom:10px"><b>'+esc(a.t)+'</b> <small style="color:var(--mute)">'+a.d+'</small><div>'+esc(a.b)+'</div></div>'}).join("")}
function leaveRows(list,hr){return '<div class="tw"><table><tr><th>'+(hr?"Employee</th><th>":"")+'Type</th><th>Dates</th><th>Days</th><th>Reason</th><th>Status</th>'+(hr?"<th></th>":"")+'</tr>'+
list.map(function(l){var e=emp(l.emp);return '<tr>'+(hr?'<td>'+esc(e?e.name:l.emp)+'</td>':"")+'<td>'+l.type+'</td><td>'+l.from+' to '+l.to+'</td><td>'+l.days+'</td><td>'+esc(l.reason)+'</td><td><span class="tag '+l.status+'">'+l.status+'</span></td>'+
(hr?'<td>'+(l.status==="Pending"?'<button class="btn ok s" data-a="Approved" data-l="'+l.id+'">Approve</button> <button class="btn no s" data-a="Rejected" data-l="'+l.id+'">Reject</button>':"")+'</td>':"")+'</tr>'}).join("")+(list.length?"":'<tr><td colspan="7">No requests yet.</td></tr>')+'</table></div>'}
function slip(e,m){var b=Math.round(e.sal*.6),h=Math.round(e.sal*.2),a=e.sal-b-h,pf=Math.round(b*.12),tx=Math.round(e.sal*.05);return{b:b,h:h,a:a,pf:pf,tx:tx,net:e.sal-pf-tx}}
function decide(){document.querySelectorAll("[data-l]").forEach(function(b){b.onclick=function(){var l=db.leaves.filter(function(x){return x.id==b.dataset.l})[0];l.status=b.dataset.a;
if(l.status==="Approved"){var e=emp(l.emp);e.bal[l.type]=Math.max(0,e.bal[l.type]-l.days)}
notify(l.emp,"Your "+l.type.toLowerCase()+" leave ("+l.from+") was "+l.status.toLowerCase()+".");toast("Leave "+l.status.toLowerCase());render()}})}

function csv(name,rows){var t=rows.map(function(x){return x.map(function(c){c=String(c);if(/^[=+\-@]/.test(c))c="'"+c;return /[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c}).join(",")}).join("\n");var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/csv"}));a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},500)}
var V={},AFTER={};
V.dash=function(){
var hh=new Date().getHours(),g=hh<12?"Good morning":hh<17?"Good afternoon":"Good evening",first=S.user.name.split(" ")[0],
dt=new Date(TODAY).toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
function wel(sub,b){return '<div class="welcome"><div><h2>'+g+', '+esc(first)+'</h2><p>'+sub+'</p></div><div class="row">'+(b||"")+'</div></div>'}
function go(p,t,c){return '<button class="btn'+(c||"")+'" data-go="'+p+'">'+t+'</button>'}
if(isEmp()){var e=S.user,a=db.att[e.id]||{},my=db.leaves.filter(function(l){return l.emp===e.id}),mx={Casual:10,Sick:8,Paid:15};
return wel(dt+" · "+esc(e.role)+", "+esc(e.dept),go("eleave","Apply for leave")+go("epay","View payslip"," g"))+
'<div class="grid">'+kpi(e.bal.Casual+e.bal.Sick+e.bal.Paid,"leave days left","🌴","a")+kpi(a.i||"—","checked in today","⏱️","g")+kpi(my.filter(function(l){return l.status==="Pending"}).length,"requests pending","🗓️")+kpi(e.prog+"%","goal progress","🎯","a")+'</div>'+
'<div class="grid"><div class="card"><h3>Today</h3><div class="big">'+(a.i?(a.o?"Day complete":"Working"):"Not checked in")+'</div><p>'+(a.i?"In at "+a.i+(a.o?", out at "+a.o:"."):"Start your day with a quick check in.")+'</p><button class="btn" id="ci">'+(!a.i?"Check in":(a.o?"Done for today":"Check out"))+'</button></div>'+
'<div class="card"><h3>Leave balance</h3><div class="rings">'+Object.keys(e.bal).map(function(k){return '<div><div class="ring" style="--p:'+Math.min(100,Math.round(e.bal[k]/Math.max(e.bal[k],mx[k]||10)*100))+'"><b>'+e.bal[k]+'</b></div>'+k+'</div>'}).join("")+'</div></div>'+
'<div class="card"><h3>My goal</h3><p>'+esc(e.goal)+'</p><div class="bar"><i style="width:'+e.prog+'%"></i></div><p style="color:var(--mute);font-size:13px">'+e.prog+'% complete · latest rating '+e.rating+' / 5</p></div></div>'+
'<div class="card"><h3>Announcements</h3>'+annList()+'</div>'}
var P=S.user.pages,has=function(p){return P.indexOf(p)>-1},
pend=db.leaves.filter(function(l){return l.status==="Pending"}),
pres=Object.keys(db.att).filter(function(k){return db.att[k].i}).length,n=db.emps.length,pct=n?Math.round(pres/n*100):0,
open=db.cands.filter(function(c){return c.s<4}).length,
avg=(db.emps.reduce(function(s,e){return s+e.rating},0)/(n||1)).toFixed(1),
act=db.notifs.filter(function(x){return x.to==="hr"}).slice(0,5),dp=depts();
return wel(dt+" · "+esc(S.user.role),(has("leaves")?go("leaves","Review leave ("+pend.length+")"):"")+(has("emps")?go("emps","Employees"," g"):has("rec")?go("rec","Open pipeline"," g"):""))+
'<div class="grid">'+kpi(n,"employees","👥","a")+kpi(pres+"/"+n,"present today","✅","g")+kpi(pend.length,"leave requests pending","⏳",pend.length?"r":"")+kpi(open,"open candidates","🎯")+'</div>'+
'<div class="grid">'+(has("att")?'<div class="card"><h3>Attendance today</h3><div class="row" style="gap:18px"><div class="donut" style="--p:'+pct+'"><b>'+pct+'%</b></div><div><p style="margin:0"><b>'+pres+'</b> present</p><p style="margin:0;color:var(--mute)">'+(n-pres)+' not in yet</p></div></div></div>':"")+
'<div class="card"><h3>Headcount by department</h3>'+bars(dp,Math.max(1,Math.max.apply(null,dp.map(function(d){return d[1]}))))+'</div>'+
(has("rec")||has("rep")?'<div class="card"><h3>Hiring pipeline</h3>'+bars(STAGES.map(function(s,i){return[s,db.cands.filter(function(c){return c.s===i}).length]}),Math.max(1,db.cands.length))+'</div>':"")+
(has("perf")?'<div class="card"><h3>Performance</h3><div class="big">'+avg+' <small style="font-size:16px;color:var(--mute)">/ 5 average rating</small></div></div>':"")+'</div>'+
'<div class="grid">'+(has("leaves")&&pend.length?'<div class="card" style="grid-column:1/-1"><h3>Waiting for you</h3>'+leaveRows(pend,true)+'</div>':"")+'<div class="card"><h3>Recent activity</h3><div class="act">'+(act.length?act.map(function(x){return '<p>'+esc(x.x)+'</p>'}).join(""):"<p>No activity yet.</p>")+'</div></div><div class="card"><h3>Announcements</h3>'+annList()+'</div></div>'};
AFTER.dash=function(){document.querySelectorAll("[data-go]").forEach(function(b){b.onclick=function(){S.page=b.dataset.go;history.replaceState(null,"","#"+S.page);render()}});var c=$("#ci");if(c)c.onclick=function(){var a=db.att[S.user.id]=db.att[S.user.id]||{};if(!a.i){a.i=nowT();toast("Checked in")}else if(!a.o){a.o=nowT();toast("Checked out")}save();render()};decide()};
function depts(){var m={};db.emps.forEach(function(e){m[e.dept]=(m[e.dept]||0)+1});return Object.keys(m).map(function(k){return[k,m[k]]})}

V.eatt=function(){var a=db.att[S.user.id]||{},rows="";
["16","15","14","11","10"].forEach(function(d,i){rows+='<tr><td>2026-12-'+d+'</td><td>09:0'+i+'</td><td>18:0'+(5-i)+'</td><td><span class="tag Present">Present</span></td></tr>'});
return '<div class="card"><h3>Today</h3><p>'+(a.i?"In "+a.i+(a.o?" · Out "+a.o:""):"Not checked in")+'</p><button class="btn" id="ci">'+(!a.i?"Check in":(a.o?"Done for today":"Check out"))+'</button></div><div class="card tw" style="margin-top:14px"><h3>Recent days</h3><table><tr><th>Date</th><th>In</th><th>Out</th><th>Status</th></tr>'+rows+'</table></div>'};
AFTER.eatt=AFTER.dash;
V.eleave=function(){var e=S.user;
return '<div class="grid">'+Object.keys(e.bal).map(function(k){return kpi(e.bal[k],k+" leave days left")}).join("")+'</div><div class="grid"><div class="card"><h3>Apply for leave</h3><label>Type</label><select id="lt">'+Object.keys(e.bal).map(function(k){return "<option>"+k+"</option>"}).join("")+'</select><label>From</label><input type="date" id="lf" value="'+TODAY+'"><label>To</label><input type="date" id="ltt" value="'+TODAY+'"><label>Reason</label><textarea id="lr" rows="2"></textarea><div class="err" id="le"></div><button class="btn" id="ls">Send request</button></div><div class="card"><h3>Request history</h3>'+leaveRows(db.leaves.filter(function(l){return l.emp===e.id}),false)+'</div></div>'};
AFTER.eleave=function(){$("#ls").onclick=function(){var f=$("#lf").value,t=$("#ltt").value,d=days(f,t),ty=$("#lt").value,r=$("#lr").value.trim();
if(!d){$("#le").textContent="The end date must be on or after the start date.";return}
if(d>S.user.bal[ty]){$("#le").textContent="You only have "+S.user.bal[ty]+" "+ty.toLowerCase()+" days left.";return}
if(db.leaves.some(function(l){return l.emp===S.user.id&&l.status!=="Rejected"&&f<=l.to&&t>=l.from})){$("#le").textContent="You already have a leave request that overlaps these dates.";return}if(!r){$("#le").textContent="Add a short reason so HR can review it.";return}
db.leaves.push({id:Date.now(),emp:S.user.id,type:ty,from:f,to:t,days:d,reason:r,status:"Pending"});notify("hr",S.user.name+" applied for "+d+" day(s) of "+ty.toLowerCase()+" leave.");toast("Leave request sent");render()}};
V.epay=function(){var e=S.user,s=slip(e);return '<div class="card tw"><h3>Payslips</h3><table><tr><th>Month</th><th>Gross</th><th>Deductions</th><th>Net pay</th><th></th></tr>'+["November 2026","October 2026","September 2026"].map(function(m,i){return '<tr><td>'+m+'</td><td>'+fmt(e.sal)+'</td><td>'+fmt(s.pf+s.tx)+'</td><td><b>'+fmt(s.net)+'</b></td><td><button class="btn g s" data-m="'+i+'">View</button></td></tr>'}).join("")+'</table></div><div id="slip"></div>'};
AFTER.epay=function(){document.querySelectorAll("[data-m]").forEach(function(b){b.onclick=function(){var e=S.user,s=slip(e);$("#slip").innerHTML='<div class="card" style="margin-top:14px"><h3>Pay breakdown</h3><table><tr><td>Basic</td><td>'+fmt(s.b)+'</td></tr><tr><td>House rent allowance</td><td>'+fmt(s.h)+'</td></tr><tr><td>Other allowances</td><td>'+fmt(s.a)+'</td></tr><tr><td>Provident fund</td><td>−'+fmt(s.pf)+'</td></tr><tr><td>Income tax</td><td>−'+fmt(s.tx)+'</td></tr><tr><td><b>Net pay</b></td><td><b>'+fmt(s.net)+'</b></td></tr></table><button class="btn g s" id="pr" style="margin-top:10px">Print / save as PDF</button></div>';$("#pr").onclick=function(){window.print()}}})};
V.eprof=function(){var e=S.user;return '<div class="grid"><div class="card"><h3>Personal details</h3><p><b>'+esc(e.name)+'</b><br>'+e.id+' · '+esc(e.role)+'<br>'+esc(e.dept)+' department<br>'+esc(e.email)+'</p></div><div class="card"><h3>My performance</h3><p>Goal: '+esc(e.goal)+'</p><div class="bar"><i style="width:'+e.prog+'%"></i></div><p>Latest rating: '+e.rating+" / 5</p><label>Update goal progress ("+e.prog+'%)</label><input type="range" id="gp" min="0" max="100" value="'+e.prog+'"><button class="btn s" id="gs" style="margin-top:8px">Save progress</button></div></div>'};
AFTER.eprof=function(){$("#gs").onclick=function(){S.user.prog=+$("#gp").value;save();toast("Progress saved");render()}};
V.help=function(){var q=[["How do I apply for leave?","Open My leave, choose the type and dates, add a reason and send. You’ll see the status change here and get an alert when HR decides."],["Where do I find my payslip?","Open My payslips and tap View on any month."],["I forgot to check out.","Use Check out on your dashboard the next morning and tell Operation Manager so the time can be corrected."],["Who can see my salary?","Only you and the Head Human Resource. Other HR staff and managers can’t open payroll."]];
return '<div class="card">'+q.map(function(x){return '<details><summary>'+x[0]+'</summary><p>'+x[1]+'</p></details>'}).join("")+'</div>'};

/* HR pages */
V.emps=function(){var q=S.q.toLowerCase(),l=db.emps.filter(function(e){return (e.name+e.dept+e.role+e.id).toLowerCase().indexOf(q)>-1});
return '<div class="card"><div class="row" style="margin-bottom:10px"><input id="sq" placeholder="Search by name, department or ID" value="'+esc(S.q)+'"><button class="btn g" id="ex">Export CSV</button></div><div class="tw"><table><tr><th>ID</th><th>Name</th><th>Department</th><th>Role</th><th>Email</th></tr>'+l.map(function(e){return '<tr><td>'+e.id+'</td><td>'+esc(e.name)+'</td><td>'+esc(e.dept)+'</td><td>'+esc(e.role)+'</td><td>'+esc(e.email)+'</td></tr>'}).join("")+'</table></div></div>'+
'<div class="card" style="margin-top:14px"><h3>Add employee</h3><div class="grid"><div><label>Name</label><input id="an"></div><div><label>Department</label><input id="ad"></div><div><label>Job title</label><input id="ar"></div></div><div class="err" id="ae"></div><button class="btn" id="aa">Add employee</button></div>'};
AFTER.emps=function(){$("#ex").onclick=function(){csv("employees.csv",[["ID","Name","Department","Role","Email"]].concat(db.emps.map(function(e){return[e.id,e.name,e.dept,e.role,e.email]})))};$("#sq").oninput=function(){S.q=this.value;render();var s=$("#sq");s.focus();s.setSelectionRange(s.value.length,s.value.length)};
$("#aa").onclick=function(){var n=$("#an").value.trim(),d=$("#ad").value.trim(),r=$("#ar").value.trim();if(!n||!d||!r){$("#ae").textContent="Fill in name, department and job title.";return}
var id="E"+(1001+db.emps.length);db.emps.push({id:id,name:n,dept:d,role:r,pw:"emp123",bal:{Casual:8,Sick:6,Paid:12},sal:35000,rating:3,goal:"Set with manager",prog:0,email:n.toLowerCase().replace(/[^a-z0-9]+/g,".").replace(/^\.+|\.+$/g,"")+"@tjcars.in"});save();toast("Added "+n+" as "+id);render()}};
V.leaves=function(){return '<div class="card">'+leaveRows(db.leaves.slice().reverse(),true)+'</div>'};AFTER.leaves=decide;
V.att=function(){return '<div class="card tw"><table><tr><th>Employee</th><th>Department</th><th>In</th><th>Out</th><th>Status</th></tr>'+db.emps.map(function(e){var a=db.att[e.id]||{};return '<tr><td>'+esc(e.name)+'</td><td>'+esc(e.dept)+'</td><td>'+(a.i||"—")+'</td><td>'+(a.o||"—")+'</td><td><span class="tag '+(a.i?"Present":"Pending")+'">'+(a.i?"Present":"Not in yet")+'</span></td></tr>'}).join("")+'</table></div>'};
V.perf=function(){var canEdit=S.user.role==="Head Human Resource";return '<div class="card tw"><table><tr><th>Employee</th><th>Goal</th><th style="min-width:140px">Progress</th><th>Rating</th></tr>'+db.emps.map(function(e,i){return '<tr><td>'+esc(e.name)+'</td><td>'+esc(e.goal)+'</td><td><div class="bar"><i style="width:'+e.prog+'%"></i></div></td><td>'+(canEdit?'<select data-r="'+i+'" style="width:70px">'+[1,2,3,4,5].map(function(n){return '<option'+(n===e.rating?" selected":"")+'>'+n+'</option>'}).join("")+'</select>':e.rating+" / 5")+'</td></tr>'}).join("")+'</table></div>'};
AFTER.perf=function(){document.querySelectorAll("[data-r]").forEach(function(s){s.onchange=function(){db.emps[+s.dataset.r].rating=+s.value;save();toast("Rating saved")}})};
V.rec=function(){return '<div class="kan">'+STAGES.map(function(s,si){return '<div class="col"><h3>'+s+'</h3>'+db.cands.map(function(c,ci){return c.s===si?'<div class="cand"><b>'+esc(c.n)+'</b><br>'+esc(c.r)+'<div class="row" style="margin-top:6px">'+(si>0?'<button class="btn g s" data-c="'+ci+'" data-d="-1">Back</button>':"")+(si<4?'<button class="btn s" data-c="'+ci+'" data-d="1">Next</button>':"")+'</div></div>':""}).join("")+'</div>'}).join("")+'</div>'+
'<div class="card" style="margin-top:14px"><h3>Add candidate</h3><div class="grid"><div><label>Name</label><input id="cn"></div><div><label>Applying for</label><input id="cr"></div></div><button class="btn" id="ca">Add candidate</button></div>'};
AFTER.rec=function(){document.querySelectorAll("[data-c]").forEach(function(b){b.onclick=function(){var c=db.cands[+b.dataset.c];c.s+=+b.dataset.d;if(c.s===4)toast(c.n+" is hired and handed to onboarding");save();render()}});
$("#ca").onclick=function(){var n=$("#cn").value.trim(),r=$("#cr").value.trim();if(!n||!r){toast("Enter a name and role");return}db.cands.push({n:n,r:r,s:0});save();render()}};
V.pay=function(){var t=0;return '<div class="card tw"><table><tr><th>Employee</th><th>Gross</th><th>Provident fund</th><th>Tax</th><th>Net pay</th></tr>'+db.emps.map(function(e){var s=slip(e);t+=s.net;return '<tr><td>'+esc(e.name)+'</td><td>'+fmt(e.sal)+'</td><td>'+fmt(s.pf)+'</td><td>'+fmt(s.tx)+'</td><td><b>'+fmt(s.net)+'</b></td></tr>'}).join("")+'</table><p>Total net payout: <b>'+fmt(t)+'</b></p><button class="btn" id="rp">'+((db.paid||{})["2026-12"]?"December payroll run ✓":"Run December payroll")+'</button> <button class="btn g" id="px">Export CSV</button></div>'};
AFTER.pay=function(){$("#px").onclick=function(){csv("payroll-2026-12.csv",[["ID","Name","Gross","Provident fund","Tax","Net"]].concat(db.emps.map(function(e){var s=slip(e);return[e.id,e.name,e.sal,s.pf,s.tx,s.net]})))};
$("#rp").onclick=function(){db.paid=db.paid||{};if(db.paid["2026-12"]){toast("December payroll was already run");return}db.paid["2026-12"]=1;db.emps.forEach(function(e){notify(e.id,"Your December payslip is ready.")});toast("Payroll run. Employees notified")}};
V.ann=function(){return '<div class="grid"><div class="card"><h3>New announcement</h3><label>Title</label><input id="nt"><label>Message</label><textarea id="nb" rows="3"></textarea><button class="btn" id="np" style="margin-top:10px">Publish</button></div><div class="card"><h3>Published</h3>'+annList()+'</div></div>'};
AFTER.ann=function(){$("#np").onclick=function(){var t=$("#nt").value.trim(),b=$("#nb").value.trim();if(!t||!b){toast("Add a title and message");return}db.ann.unshift({t:t,b:b,d:TODAY});db.emps.forEach(function(e){notify(e.id,"New announcement: "+t)});toast("Published");render()}};
V.rep=function(){var avg=(db.emps.reduce(function(a,e){return a+e.rating},0)/db.emps.length).toFixed(1),st=["Pending","Approved","Rejected"].map(function(s){return[s,db.leaves.filter(function(l){return l.status===s}).length]}),pres=Object.keys(db.att).filter(function(k){return db.att[k].i}).length;
return '<div class="grid">'+kpi(avg,"average rating")+kpi(Math.round(pres/db.emps.length*100)+"%","attendance today")+kpi(Math.round(db.emps.reduce(function(a,e){return a+e.prog},0)/db.emps.length)+"%","average goal progress")+'</div><div class="grid"><div class="card"><h3>Headcount by department</h3>'+bars(depts(),4)+'</div><div class="card"><h3>Leave requests</h3>'+bars(st,4)+'</div><div class="card"><h3>Hiring pipeline</h3>'+bars(STAGES.map(function(s,i){return[s,db.cands.filter(function(c){return c.s===i}).length]}),4)+'</div></div>'};
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&S.np){S.np=false;render()}});
(function(){try{var t=localStorage.getItem("hrn_t");if(t)document.documentElement.dataset.theme=t}catch(e){}
try{var s=JSON.parse(sessionStorage.getItem("hrn_s")||"null");if(s){S.kind=s.k;var u=(s.k==="emp"?db.emps:db.hr).filter(function(x){return x.id===s.id})[0];if(u){S.user=u;var h=location.hash.slice(1);S.page=(h&&NAMES[h]&&allowed().indexOf(h)>-1)?h:"dash"}}}catch(e){}
render()})();
