/*
=========================================
FREEFIREXIPL ROUTER
=========================================
*/

const Router={

routes:{},

current:"home",

container:null,

init(){

this.container=document.getElementById("pageContainer");

this.registerRoutes();

},

/* =====================================
REGISTER ROUTES
===================================== */

registerRoutes(){

this.routes={

home:Home,

league:League,

teams:Teams,

players:Players,

matches:Matches,

standings:Standings,

profile:Profile,

settings:Settings,

announcements:Announcements,

gallery:Gallery,

admin:Admin,

captain:Captain

};

},

/* =====================================
LOAD PAGE
===================================== */

load(page){

if(!this.container) return;

App.currentPage=page;

this.current=page;

Navigation.setActivePage(page);

App.showLoading();

setTimeout(()=>{

this.render(page);

},150);

},

/* =====================================
RENDER PAGE
===================================== */

render(page){

this.container.innerHTML="";

const module=this.routes[page];

if(!module){

this.notFound();

return;

}

if(typeof module.render==="function"){

module.render(this.container);

}else{

this.notFound();

}

},

/* =====================================
404
===================================== */

notFound(){

this.container.innerHTML=`

<div class="emptyState">

<h3>404</h3>

<p>Page not found.</p>

</div>

`;

}

};

/* =====================================
AUTO START
===================================== */

document.addEventListener(

"DOMContentLoaded",

()=>{

Router.init();

}

);

window.Router=Router;

/*
=========================================
ROUTE PROTECTION
=========================================
*/

Router.canAccess=function(page){

const role=App.getRole();

const adminPages=[

"admin",

"settings"

];

const captainPages=[

"captain"

];

if(adminPages.includes(page)){

if(role!=="ADMIN"){

App.warning("Admin access required.");

return false;

}

}

if(captainPages.includes(page)){

if(role!=="CAPTAIN" && role!=="ADMIN"){

App.warning("Captain access required.");

return false;

}

}

return true;

};

/*
=========================================
PAGE TRANSITION
=========================================
*/

Router.transition=function(){

if(!this.container) return;

this.container.classList.remove("fadeIn");

void this.container.offsetWidth;

this.container.classList.add("fadeIn");

};

/*
=========================================
PAGE TITLE
=========================================
*/

Router.setPageTitle=function(page){

const title=

page.charAt(0).toUpperCase()+

page.slice(1);

App.setTitle(title);

};

/*
=========================================
NAVIGATE
=========================================
*/

Router.navigate=function(page){

if(!this.canAccess(page)){

return;

}

history.pushState(

{

page

},

"",

"#"+page

);

this.load(page);

};

/*
=========================================
BROWSER HISTORY
=========================================
*/

window.addEventListener(

"popstate",

(event)=>{

const page=

event.state?.page ||

location.hash.replace("#","") ||

"home";

Router.load(page);

}

);

/*
=========================================
LOAD WITH EFFECTS
=========================================
*/

const originalLoad=Router.load;

Router.load=function(page){

if(!this.canAccess(page)){

return;

}

originalLoad.call(this,page);

this.setPageTitle(page);

this.transition();

App.emit("routeChange",{

page

});

};
/*
=========================================
DEFAULT ROUTE
=========================================
*/

Router.getInitialRoute=function(){

const hash=location.hash.replace("#","").trim();

if(hash && this.routes[hash]){

return hash;

}

return "home";

};

/*
=========================================
REFRESH CURRENT PAGE
=========================================
*/

Router.refresh=function(){

this.load(this.current);

};

/*
=========================================
HOOKS
=========================================
*/

Router.beforeEach=function(page){

console.log("Navigating to:",page);

return true;

};

Router.afterEach=function(page){

Navigation.setActivePage(page);

App.updateNotificationBadge();

console.log("Route Loaded:",page);

};

/*
=========================================
OVERRIDE LOAD
=========================================
*/

const routerLoad=Router.load;

Router.load=function(page){

if(!this.beforeEach(page)){

return;

}

routerLoad.call(this,page);

this.afterEach(page);

};

/*
=========================================
START ROUTER
=========================================
*/

Router.start=function(){

this.init();

const firstPage=this.getInitialRoute();

this.current=firstPage;

this.load(firstPage);

};

/*
=========================================
AUTO START
=========================================
*/

document.addEventListener(

"DOMContentLoaded",

()=>{

Router.start();

}

);

window.Router=Router;


