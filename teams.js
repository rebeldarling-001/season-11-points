/*
=========================================
QUICK ACTIONS
=========================================
*/

League.renderQuickActions=function(container){

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

Quick Actions

</h3>

</div>

<div class="statsGrid">

<button
class="statCard"
onclick="Router.navigate('teams')">

<div class="statValue">

🛡️

</div>

<div class="statLabel">

Teams

</div>

</button>

<button
class="statCard"
onclick="Router.navigate('matches')">

<div class="statValue">

🎮

</div>

<div class="statLabel">

Matches

</div>

</button>

<button
class="statCard"
onclick="Router.navigate('players')">

<div class="statValue">

👥

</div>

<div class="statLabel">

Players

</div>

</button>

<button
class="statCard"
onclick="Router.navigate('standings')">

<div class="statValue">

🏆

</div>

<div class="statLabel">

Standings

</div>

</button>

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

League.refresh=function(){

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

League.bindEvents=function(){

App.on(

"routeChange",

(event)=>{

if(event.detail.page==="league"){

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

League.init=function(){

this.bindEvents();

};

document.addEventListener(

"DOMContentLoaded",

()=>{

League.init();

}

);

window.League=League;

/*
=========================================
TEAM DETAILS
=========================================
*/

Teams.open=function(short){

const team=Storage.getTeamByShort(short);

if(!team){

App.error("Team not found.");

return;

}

const container=document.getElementById("pageContainer");

if(!container) return;

container.innerHTML=`

<section class="heroCard slideUp">

<div
class="heroBadge"
style="background:${team.color};color:#000;">

${team.short}

</div>

<h1 class="heroTitle">

${team.name}

</h1>

<p class="heroSubtitle">

Captain • ${team.captain}

</p>

<div class="heroButtons">

<button
class="btn btnSecondary"
onclick="Teams.render(document.getElementById('pageContainer'))">

← Back

</button>

</div>

</section>

`;

this.renderStats(container,team);

this.renderRoster(container,team);

this.renderAchievements(container,team);

};

/*
=========================================
TEAM STATS
=========================================
*/

Teams.renderStats=function(container,team){

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

Team Statistics

</h3>

</div>

<div class="statsGrid">

<div class="statCard">

<div class="statValue">

${team.played}

</div>

<div class="statLabel">

Played

</div>

</div>

<div class="statCard">

<div class="statValue">

${team.wins}

</div>

<div class="statLabel">

Wins

</div>

</div>

<div class="statCard">

<div class="statValue">

${team.kills}

</div>

<div class="statLabel">

Kills

</div>

</div>

<div class="statCard">

<div class="statValue">

${team.points}

</div>

<div class="statLabel">

Points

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
TEAM ROSTER
=========================================
*/

Teams.renderRoster=function(container,team){

const players=Storage.getUsers().filter(user=>

user.team===team.short

);

let html=`

<section class="section">

<div class="sectionHeader">

<h3>

Team Roster

</h3>

</div>

`;

if(players.length===0){

html+=`

<div class="emptyState">

<h3>

No Players

</h3>

<p>

Players will appear after registration.

</p>

</div>

`;

}else{

players.forEach(player=>{

html+=`

<div class="playerCard">

<div class="playerAvatar">

${player.name.charAt(0).toUpperCase()}

</div>

<div class="playerInfo">

<div class="playerName">

${player.name}

</div>

<div class="playerTeam">

${player.role}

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
TEAM ACHIEVEMENTS
=========================================
*/

Teams.renderAchievements=function(container,team){

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

Achievements

</h3>

</div>

<div class="card slideUp">

<div class="row">

<span>

🏆 Championships

</span>

<strong>

${team.titles}

</strong>

</div>

<div class="row">

<span>

👑 Captain

</span>

<strong>

${team.captain}

</strong>

</div>

<div class="row">

<span>

💰 Auction Value

</span>

<strong>

₹${team.captainValue}

</strong>

</div>

<div class="row">

<span>

🎮 Franchise

</span>

<strong>

${team.short}

</strong>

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
RECENT MATCHES
=========================================
*/

Teams.renderRecentMatches=function(container,team){

const matches=Storage.getMatches()

.filter(match=>

match.team1===team.short ||

match.team2===team.short

)

.slice(0,5);

let html=`

<section class="section">

<div class="sectionHeader">

<h3>

Recent Matches

</h3>

</div>

`;

if(matches.length===0){

html+=`

<div class="emptyState">

<h3>

No Matches

</h3>

<p>

Match history will appear here.

</p>

</div>

`;

}else{

matches.forEach(match=>{

html+=`

<div class="matchCard">

<div class="matchTop">

<div>

${match.team1}

vs

${match.team2}

</div>

<div class="matchStatus">

${match.status}

</div>

</div>

<div class="row">

<span>

Winner

</span>

<strong>

${match.winner||"--"}

</strong>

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
TEAM INSIGHTS
=========================================
*/

Teams.renderInsights=function(container,team){

const winRate=team.played

?Math.round((team.wins/team.played)*100)

:0;

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

Performance

</h3>

</div>

<div class="statsGrid">

<div class="statCard">

<div class="statValue">

${winRate}%

</div>

<div class="statLabel">

Win Rate

</div>

</div>

<div class="statCard">

<div class="statValue">

${team.kills}

</div>

<div class="statLabel">

Kills

</div>

</div>

<div class="statCard">

<div class="statValue">

${team.points}

</div>

<div class="statLabel">

Points

</div>

</div>

<div class="statCard">

<div class="statValue">

#${Storage.getStandings().findIndex(t=>t.team===team.short)+1}

</div>

<div class="statLabel">

Rank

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
TEAM ACTIONS
=========================================
*/

Teams.renderActions=function(container,team){

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

Team Actions

</h3>

</div>

<div class="statsGrid">

<button
class="statCard"
onclick="Router.navigate('matches')">

<div class="statValue">

🎮

</div>

<div class="statLabel">

Matches

</div>

</button>

<button
class="statCard"
onclick="Router.navigate('players')">

<div class="statValue">

👥

</div>

<div class="statLabel">

Players

</div>

</button>

<button
class="statCard"
onclick="Teams.viewCaptain('${team.captain}')">

<div class="statValue">

👑

</div>

<div class="statLabel">

Captain

</div>

</button>

<button
class="statCard"
onclick="Router.navigate('standings')">

<div class="statValue">

🏆

</div>

<div class="statLabel">

Standings

</div>

</button>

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
CAPTAIN PROFILE
=========================================
*/

Teams.viewCaptain=function(name){

const player=Storage.getUsers().find(user=>

user.name===name

);

if(!player){

App.warning("Captain profile not found.");

return;

}

App.success(

`Captain: ${player.name}`

);

Router.navigate("players");

};

/*
=========================================
TEAM SUMMARY
=========================================
*/

Teams.renderSummary=function(container,team){

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

Team Summary

</h3>

</div>

<div class="card slideUp">

<div class="row">

<span>

Franchise

</span>

<strong>

${team.name}

</strong>

</div>

<div class="row">

<span>

Captain

</span>

<strong>

${team.captain}

</strong>

</div>

<div class="row">

<span>

Current Rank

</span>

<strong>

#${Storage.getStandings().findIndex(item=>item.team===team.short)+1}

</strong>

</div>

<div class="row">

<span>

League Status

</span>

<strong>

ACTIVE

</strong>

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
TEAM REFRESH
=========================================
*/

Teams.refresh=function(short){

const container=document.getElementById(

"pageContainer"

);

if(!container) return;

if(short){

this.open(short);

}else{

this.render(container);

}

};

/*
=========================================
EVENTS
=========================================
*/

Teams.bindEvents=function(){

App.on(

"routeChange",

(event)=>{

if(event.detail.page==="teams"){

this.render(

document.getElementById(

"pageContainer"

)

);

}

}

);

App.on(

"teamUpdated",

()=>{

if(Router.current==="teams"){

this.refresh();

}

}

);

App.on(

"matchApproved",

()=>{

if(Router.current==="teams"){

this.refresh();

}

}

);

};

/*
=========================================
TEAM SEARCH RESET
=========================================
*/

Teams.resetSearch=function(){

const input=document.getElementById(

"teamSearch"

);

if(input){

input.value="";

}

};

/*
=========================================
INITIALIZE
=========================================
*/

Teams.init=function(){

this.bindEvents();

};

/*
=========================================
AUTO START
=========================================
*/

document.addEventListener(

"DOMContentLoaded",

()=>{

Teams.init();

}

);

/*
=========================================
EXPORT
=========================================
*/

window.Teams=Teams;

