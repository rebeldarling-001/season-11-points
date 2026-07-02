/*
=========================================
FREEFIREXIPL
APPLICATION ENGINE
=========================================
*/

const App={

version:"1.0.0",

currentPage:"home",

started:false,

init(){

console.log("Starting FREEFIREXIPL...");

Storage.init();

Storage.createDefaultData();

this.restoreSession();

this.bindEvents();

this.hideLoader();

this.loadHome();

this.started=true;

console.log("Application Ready");

},

/* =====================================
   LOADER
===================================== */

hideLoader(){

const loader=document.getElementById("loader");

if(!loader) return;

setTimeout(()=>{

loader.style.opacity="0";

loader.style.pointerEvents="none";

setTimeout(()=>{

loader.remove();

},350);

},1200);

},

/* =====================================
   HOME
===================================== */

loadHome(){

if(typeof Home==="undefined") return;

if(typeof Home.render==="function"){

Home.render();

}

},

/* =====================================
   SESSION
===================================== */

restoreSession(){

const session=Storage.getSession();

if(!session){

console.log("Guest Mode");

return;

}

console.log(

"Logged in as:",

session.role

);

},

/* =====================================
   EVENTS
===================================== */

bindEvents(){

window.addEventListener(

"online",

()=>{

console.log("Internet Connected");

}

);

window.addEventListener(

"offline",

()=>{

console.log("Offline Mode");

}

);

}

};

/* =====================================
AUTO START
===================================== */

document.addEventListener(

"DOMContentLoaded",

()=>{

App.init();

}

);

/*
=========================================
UI HELPERS
=========================================
*/

App.setTitle=function(title){

document.title=title+" | FREEFIREXIPL";

};

/*
=========================================
PAGE LOADER
=========================================
*/

App.showLoading=function(){

const page=document.getElementById("pageContainer");

if(!page) return;

page.innerHTML=`

<div class="emptyState">

<h3>Loading...</h3>

<p>Please wait</p>

</div>

`;

};

App.hideLoading=function(){

};

/*
=========================================
TOAST
=========================================
*/

App.toast=function(message,type="success"){

const toast=document.createElement("div");

toast.className="appToast";

toast.innerText=message;

if(type==="error"){

toast.style.borderLeft="4px solid #ff453a";

}

if(type==="warning"){

toast.style.borderLeft="4px solid #ffd60a";

}

if(type==="success"){

toast.style.borderLeft="4px solid #30d158";

}

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("show");

},50);

setTimeout(()=>{

toast.classList.remove("show");

setTimeout(()=>{

toast.remove();

},300);

},2500);

};

/*
=========================================
REFRESH
=========================================
*/

App.refresh=function(){

if(typeof Router==="undefined") return;

Router.load(App.currentPage);

};

/*
=========================================
ERROR
=========================================
*/

App.error=function(message){

console.error(message);

App.toast(message,"error");

};

/*
=========================================
SUCCESS
=========================================
*/

App.success=function(message){

App.toast(message,"success");

};

/*
=========================================
WARNING
=========================================
*/

App.warning=function(message){

App.toast(message,"warning");

};

/*
=========================================
APP STATE
=========================================
*/

App.state={

user:null,

role:"GUEST",

online:navigator.onLine,

notifications:0

};

/*
=========================================
CURRENT USER
=========================================
*/

App.getUser=function(){

const session=Storage.getSession();

if(!session) return null;

return Storage.getUserById(session.userId);

};

App.getRole=function(){

const user=this.getUser();

if(!user){

this.state.role="GUEST";

return "GUEST";

}

this.state.user=user;

this.state.role=user.role;

return user.role;

};

/*
=========================================
NOTIFICATION BADGE
=========================================
*/

App.updateNotificationBadge=function(){

const notifications=Storage.getNotifications();

const unread=notifications.filter(

item=>!item.read

).length;

this.state.notifications=unread;

const bell=document.querySelector(

".headerActions button:nth-child(2)"

);

if(!bell) return;

bell.dataset.count=unread;

};

/*
=========================================
GLOBAL EVENTS
=========================================
*/

App.emit=function(event,data={}){

document.dispatchEvent(

new CustomEvent(event,{

detail:data

})

);

};

App.on=function(event,callback){

document.addEventListener(

event,

callback

);

};

/*
=========================================
APP REFRESH
=========================================
*/

App.reload=function(){

this.updateNotificationBadge();

if(typeof Router!=="undefined"){

Router.load(this.currentPage);

}

};

/*
=========================================
LOGOUT
=========================================
*/

App.logout=function(){

Storage.logout();

this.state.user=null;

this.state.role="GUEST";

App.success("Logged out successfully");

location.href="login.html";

};

/*
=========================================
READY
=========================================
*/

window.App=App;

