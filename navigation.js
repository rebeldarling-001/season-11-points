/*
=========================================
FREEFIREXIPL
NAVIGATION ENGINE
=========================================
*/

const Navigation={

drawer:null,

overlay:null,

menuBtn:null,

bottomNav:null,

init(){

this.drawer=document.getElementById("drawer");

this.overlay=document.getElementById("drawerOverlay");

this.menuBtn=document.getElementById("menuBtn");

this.bottomNav=document.getElementById("bottomNav");

this.bindEvents();

},

/* =====================================
   EVENTS
===================================== */

bindEvents(){

if(this.menuBtn){

this.menuBtn.addEventListener(

"click",

()=>this.openDrawer()

);

}

if(this.overlay){

this.overlay.addEventListener(

"click",

()=>this.closeDrawer()

);

}

document.addEventListener(

"keydown",

(e)=>{

if(e.key==="Escape"){

this.closeDrawer();

}

}

);

},

/* =====================================
   DRAWER
===================================== */

openDrawer(){

this.drawer.classList.add("active");

this.overlay.classList.add("active");

document.body.style.overflow="hidden";

},

closeDrawer(){

this.drawer.classList.remove("active");

this.overlay.classList.remove("active");

document.body.style.overflow="";

},

toggleDrawer(){

if(this.drawer.classList.contains("active")){

this.closeDrawer();

}else{

this.openDrawer();

}

}

};

/* =====================================
AUTO START
===================================== */

document.addEventListener(

"DOMContentLoaded",

()=>{

Navigation.init();

}
);

/*
=========================================
BOTTOM NAVIGATION
=========================================
*/

Navigation.bindBottomNav=function(){

const buttons=document.querySelectorAll(

"#bottomNav button"

);

buttons.forEach((button,index)=>{

button.addEventListener("click",()=>{

buttons.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

const pages=[

"home",

"league",

"matches",

"teams",

"profile"

];

App.currentPage=pages[index];

if(typeof Router!=="undefined"){

Router.load(pages[index]);

}

});

});

};

/*
=========================================
DRAWER LINKS
=========================================
*/

Navigation.bindDrawerLinks=function(){

const links=document.querySelectorAll(

"#drawer nav a"

);

links.forEach(link=>{

link.addEventListener("click",(e)=>{

e.preventDefault();

links.forEach(item=>item.classList.remove("active"));

link.classList.add("active");

const page=link.textContent

.trim()

.toLowerCase()

.replace(/\s+/g,"");

App.currentPage=page;

this.closeDrawer();

if(typeof Router!=="undefined"){

Router.load(page);

}

});

});

};

/*
=========================================
ACTIVE PAGE
=========================================
*/

Navigation.setActivePage=function(page){

const buttons=document.querySelectorAll(

"#bottomNav button"

);

buttons.forEach(btn=>btn.classList.remove("active"));

const map={

home:0,

league:1,

matches:2,

teams:3,

profile:4

};

if(map[page]!==undefined){

buttons[map[page]].classList.add("active");

}

};

/*
=========================================
ROLE BASED MENU
=========================================
*/

Navigation.updateRoleMenu=function(){

const role=App.getRole();

const links=document.querySelectorAll("#drawer nav a");

links.forEach(link=>{

const text=link.textContent.trim().toLowerCase();

if(text==="admin panel"){

link.style.display=role==="ADMIN"?"flex":"none";

}

if(text==="captain dashboard"){

link.style.display=role==="CAPTAIN"?"flex":"none";

}

});

};

/*
=========================================
AUTO CLOSE DRAWER
=========================================
*/

Navigation.navigate=function(page){

App.currentPage=page;

this.closeDrawer();

this.setActivePage(page);

if(typeof Router!=="undefined"){

Router.load(page);

}

};

/*
=========================================
REFRESH
=========================================
*/

Navigation.refresh=function(){

this.bindBottomNav();

this.bindDrawerLinks();

this.updateRoleMenu();

this.setActivePage(App.currentPage);

};

/*
=========================================
SWIPE TO CLOSE
=========================================
*/

Navigation.enableSwipe=function(){

let startX=0;

this.drawer.addEventListener("touchstart",(e)=>{

startX=e.touches[0].clientX;

});

this.drawer.addEventListener("touchmove",(e)=>{

const currentX=e.touches[0].clientX;

if(startX-currentX>80){

this.closeDrawer();

}

});

};

/*
=========================================
INITIALIZE
=========================================
*/

Navigation.start=function(){

this.init();

this.bindBottomNav();

this.bindDrawerLinks();

this.enableSwipe();

this.updateRoleMenu();

this.setActivePage(App.currentPage);

};

document.addEventListener("DOMContentLoaded",()=>{

Navigation.start();

});

window.Navigation=Navigation;

