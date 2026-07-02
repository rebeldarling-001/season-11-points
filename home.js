/*
=========================================
FREEFIREXIPL
HOME PAGE
=========================================
*/

const Home={

render(container){

const standings=Storage.getStandings().slice(0,3);

const announcements=Storage.getAnnouncements().slice(0,2);

const activity=Storage.getActivity().slice(0,4);

const teams=Storage.getTeams();

container.innerHTML=`

<!-- HERO -->

<section class="heroCard slideUp">

<div class="heroBadge">

SEASON ${CONFIG.app.season}

</div>

<h1 class="heroTitle">

FREEFIREXIPL

</h1>

<p class="heroSubtitle">

Franchise Based Free Fire MAX League

</p>

<div class="heroButtons">

<button class="btn btnPrimary">

Live League

</button>

<button class="btn btnSecondary">

Teams

</button>

</div>

</section>

<!-- NEWS -->

<section class="ticker">

<div class="tickerText">

🏆 Season ${CONFIG.app.season} Live • RR vs SRH Featured Rivalry • Registrations Open

</div>

</section>

<!-- STATS -->

<section class="section">

<div class="sectionHeader">

<h3>League Stats</h3>

</div>

<div class="statsGrid">

<div class="statCard">

<div class="statValue">

${teams.length}

</div>

<div class="statLabel">

Teams

</div>

</div>

<div class="statCard">

<div class="statValue">

${Storage.getUsers().length}

</div>

<div class="statLabel">

Players

</div>

</div>

<div class="statCard">

<div class="statValue">

${CONFIG.app.season}

</div>

<div class="statLabel">

Season

</div>

</div>

<div class="statCard">

<div class="statValue">

${Storage.getMatches().length}

</div>

<div class="statLabel">

Matches

</div>

</div>

</div>

</section>

`;

this.renderStandings(container,standings);

this.renderFeatured(container);

this.renderAnnouncements(container,announcements);

this.renderActivity(container,activity);

}

};

/*
=========================================
TOP STANDINGS
=========================================
*/

Home.renderStandings=function(container,standings){

let html=`

<section class="section">

<div class="sectionHeader">

<h3>Top Standings</h3>

<button class="textButton"
onclick="Router.navigate('standings')">

View All

</button>

</div>

`;

standings.forEach((team,index)=>{

const info=Storage.getTeamByShort(team.team);

html+=`

<div class="leaderCard slideUp">

<div class="rankBox">

#${index+1}

</div>

<div class="leaderInfo">

<h4>

${info.short}

</h4>

<p>

${info.name}

</p>

</div>

<div class="leaderScore">

${team.points}

</div>

</div>

`;

});

html+=`

</section>

`;

container.insertAdjacentHTML(

"beforeend",

html

);

};

/*
=========================================
FEATURED RIVALRY
=========================================
*/

Home.renderFeatured=function(container){

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

Featured Rivalry

</h3>

</div>

<div class="heroCard glow">

<div class="heroBadge">

LIVE

</div>

<h2 class="heroTitle">

RR

<span style="color:var(--gold)">

vs

</span>

SRH

</h2>

<p class="heroSubtitle">

Dynasty Champions

vs

Highest Auction Captain

</p>

<div class="heroButtons">

<button

class="btn btnPrimary"

onclick="Router.navigate('matches')">

View Match

</button>

<button

class="btn btnSecondary"

onclick="Router.navigate('teams')">

Teams

</button>

</div>

</div>

</section>

`;

container.insertAdjacentHTML(

"beforeend",

html

);

};

/*
=========================================
ANNOUNCEMENTS
=========================================
*/

Home.renderAnnouncements=function(

container,

announcements

){

let html=`

<section class="section">

<div class="sectionHeader">

<h3>

Latest Announcements

</h3>

<button

class="textButton"

onclick="Router.navigate('announcements')">

View All

</button>

</div>

`;

if(announcements.length===0){

html+=`

<div class="emptyState">

<h3>

No Announcements

</h3>

<p>

Nothing to display.

</p>

</div>

`;

}else{

announcements.forEach(item=>{

html+=`

<div class="announcementCard slideUp">

<div class="announcementTitle">

${item.title}

</div>

<div class="announcementText">

${item.message}

</div>

<div class="announcementTime">

${item.date}

</div>

</div>

`;

});

}

html+=`

</section>

`;

container.insertAdjacentHTML(

"beforeend",

html

);

};

/*
=========================================
ACTIVITY FEED
=========================================
*/

Home.renderActivity=function(

container,

activity

){

let html=`

<section class="section">

<div class="sectionHeader">

<h3>

Live Activity

</h3>

<button

class="textButton"

onclick="Router.navigate('activity')">

View All

</button>

</div>

`;

if(activity.length===0){

html+=`

<div class="emptyState">

<h3>

No Activity

</h3>

<p>

Activity will appear here.

</p>

</div>

`;

}else{

activity.forEach(log=>{

html+=`

<div class="activityCard slideUp">

<div class="activityIcon">

⚡

</div>

<div class="activityInfo">

<div class="activityTitle">

${log.message}

</div>

<div class="activityTime">

${log.time}

</div>

</div>

</div>

`;

});

}

html+=`

</section>

`;

container.insertAdjacentHTML(

"beforeend",

html

);

};

/*
=========================================
HALL OF FAME PREVIEW
=========================================
*/

Home.renderHallOfFame=function(container){

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

Hall of Fame

</h3>

<button

class="textButton"

onclick="Router.navigate('halloffame')">

View All

</button>

</div>

<div class="teamCard slideUp">

<div class="teamLogo">

🏆

</div>

<div class="teamInfo">

<div class="teamName">

RR Dynasty

</div>

<div class="teamCaptain">

6 Championship Titles

</div>

</div>

<div class="teamRight">

<div class="teamPoints">

#1

</div>

<div class="teamRank">

All Time

</div>

</div>

</div>

<div class="teamCard slideUp">

<div class="teamLogo">

👑

</div>

<div class="teamInfo">

<div class="teamName">

Pavan Gamer

</div>

<div class="teamCaptain">

Most Successful Captain

</div>

</div>

<div class="teamRight">

<div class="teamPoints">

6

</div>

<div class="teamRank">

Titles

</div>

</div>

</div>

</section>

`;

container.insertAdjacentHTML(

"beforeend",

html

);

};

/*
=========================================
LEAGUE RECORDS
=========================================
*/

Home.renderRecords=function(container){

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

League Records

</h3>

</div>

<div class="statsGrid">

<div class="statCard">

<div class="statValue">

6

</div>

<div class="statLabel">

RR Titles

</div>

</div>

<div class="statCard">

<div class="statValue">

300

</div>

<div class="statLabel">

Highest Bid

</div>

</div>

<div class="statCard">

<div class="statValue">

11

</div>

<div class="statLabel">

Seasons

</div>

</div>

<div class="statCard">

<div class="statValue">

955

</div>

<div class="statLabel">

Market Value

</div>

</div>

</div>

</section>

`;

container.insertAdjacentHTML(

"beforeend",

html

);

};

/*
=========================================
SEASON SUMMARY
=========================================
*/

Home.renderSeasonSummary=function(container){

const totalTeams=Storage.getTeams().length;

const totalPlayers=Storage.getUsers().filter(

user=>user.role==="PLAYER"

).length;

const totalMatches=Storage.getMatches().length;

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

Season Summary

</h3>

</div>

<div class="card slideUp">

<div class="row">

<span>Total Teams</span>

<strong>${totalTeams}</strong>

</div>

<div class="row">

<span>Registered Players</span>

<strong>${totalPlayers}</strong>

</div>

<div class="row">

<span>Completed Matches</span>

<strong>${totalMatches}</strong>

</div>

<div class="row">

<span>Current Season</span>

<strong>${CONFIG.app.season}</strong>

</div>

</div>

</section>

`;

container.insertAdjacentHTML(

"beforeend",

html

);

};

/*
=========================================
QUICK ACTIONS
=========================================
*/

Home.renderQuickActions=function(container){

const role=App.getRole();

let actions=[];

if(role==="ADMIN"){

actions=[

{
label:"Admin Panel",
page:"admin",
icon:"🛠️"
},

{
label:"Approvals",
page:"approvals",
icon:"✅"
},

{
label:"Announcements",
page:"announcements",
icon:"📢"
}

];

}else if(role==="CAPTAIN"){

actions=[

{
label:"Submit Match",
page:"captain",
icon:"🎮"
},

{
label:"My Team",
page:"teams",
icon:"👥"
},

{
label:"Schedule",
page:"matches",
icon:"📅"
}

];

}else{

actions=[

{
label:"Leaderboard",
page:"standings",
icon:"🏆"
},

{
label:"Teams",
page:"teams",
icon:"🛡️"
},

{
label:"Profile",
page:"profile",
icon:"👤"
}

];

}

let html=`

<section class="section">

<div class="sectionHeader">

<h3>

Quick Actions

</h3>

</div>

<div class="statsGrid">

`;

actions.forEach(action=>{

html+=`

<button
class="statCard"
onclick="Router.navigate('${action.page}')">

<div class="statValue">

${action.icon}

</div>

<div class="statLabel">

${action.label}

</div>

</button>

`;

});

html+=`

</div>

</section>

`;

container.insertAdjacentHTML(

"beforeend",

html

);

};

/*
=========================================
REFRESH
=========================================
*/

Home.refresh=function(){

const container=document.getElementById(

"pageContainer"

);

if(container){

this.render(container);

}

};

/*
=========================================
EVENTS
=========================================
*/

Home.bindEvents=function(){

App.on(

"routeChange",

(event)=>{

if(event.detail.page==="home"){

this.refresh();

}

}

);

};

/*
=========================================
INITIALIZE
=========================================
*/

Home.init=function(){

this.bindEvents();

};

document.addEventListener(

"DOMContentLoaded",

()=>{

Home.init();

}

);

window.Home=Home;

