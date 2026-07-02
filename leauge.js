/*
=========================================
FREEFIREXIPL
LEAGUE PAGE
=========================================
*/

const League={

render(container){

const standings=Storage.getStandings();

const teams=Storage.getTeams();

const matches=Storage.getMatches();

container.innerHTML=`

<section class="heroCard slideUp">

<div class="heroBadge">

SEASON ${CONFIG.app.season}

</div>

<h1 class="heroTitle">

League Dashboard

</h1>

<p class="heroSubtitle">

Official FREEFIREXIPL Tournament Overview

</p>

</section>

<section class="section">

<div class="sectionHeader">

<h3>

League Statistics

</h3>

</div>

<div class="statsGrid">

<div class="statCard">

<div class="statValue">

${teams.length}

</div>

<div class="statLabel">

Franchises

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

${matches.length}

</div>

<div class="statLabel">

Matches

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

</div>

</section>

<section class="section">

<div class="sectionHeader">

<h3>

Current Standings

</h3>

</div>

`;

standings.forEach((team,index)=>{

const info=Storage.getTeamByShort(team.team);

container.innerHTML+=`

<div class="leaderCard">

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

container.innerHTML+=`

</section>

`;

this.renderPointsSystem(container);

this.renderUpcoming(container);

}

};

/*
=========================================
POINTS SYSTEM
=========================================
*/

League.renderPointsSystem=function(container){

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

Points System

</h3>

</div>

<div class="card slideUp">

<div class="row">

<span>🏆 Match Win</span>

<strong>

+${CONFIG.points.win} pts

</strong>

</div>

<div class="row">

<span>💀 Per Kill</span>

<strong>

+${CONFIG.points.kill} pt

</strong>

</div>

<div class="row">

<span>⭐ MVP Bonus</span>

<strong>

+${CONFIG.points.mvp} pts

</strong>

</div>

<div class="row">

<span>📊 Ranking</span>

<strong>

Points → Kills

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
UPCOMING MATCH
=========================================
*/

League.renderUpcoming=function(container){

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

Featured Match

</h3>

</div>

<div class="matchCard slideUp">

<div class="matchTop">

<div class="matchRound">

Season ${CONFIG.app.season}

</div>

<div class="matchStatus">

UPCOMING

</div>

</div>

<div class="matchTeams">

<div class="matchTeam">

RR

</div>

<div class="matchVs">

VS

</div>

<div class="matchTeam">

SRH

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
TOURNAMENT PROGRESS
=========================================
*/

League.renderProgress=function(container){

const totalMatches=20;

const completed=Storage.getMatches().filter(

match=>match.status==="APPROVED"

).length;

const percent=Math.round(

(completed/totalMatches)*100

);

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

Tournament Progress

</h3>

</div>

<div class="card slideUp">

<div class="row">

<span>

Completed Matches

</span>

<strong>

${completed}/${totalMatches}

</strong>

</div>

<div class="progress">

<div class="progressFill"

style="width:${percent}%">

</div>

</div>

<p style="margin-top:8px;font-size:11px;color:var(--text2);">

${percent}% Completed

</p>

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
CHAMPIONS TIMELINE
=========================================
*/

League.renderChampions=function(container){

let html=`

<section class="section">

<div class="sectionHeader">

<h3>

Champions Timeline

</h3>

</div>

`;

CHAMPIONS.forEach(item=>{

html+=`

<div class="activityCard slideUp">

<div class="activityIcon">

🏆

</div>

<div class="activityInfo">

<div class="activityTitle">

Season ${item.season}

</div>

<div class="activityTime">

Champion : ${item.team}

</div>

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
LEAGUE RECORDS
=========================================
*/

League.renderRecords=function(container){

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

8

</div>

<div class="statLabel">

Franchises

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
LEAGUE INSIGHTS
=========================================
*/

League.renderInsights=function(container){

const topTeam=Storage.getStandings()[0];

const html=`

<section class="section">

<div class="sectionHeader">

<h3>

League Insights

</h3>

</div>

<div class="card slideUp">

<div class="row">

<span>

Current Leader

</span>

<strong>

${topTeam ? topTeam.team : "--"}

</strong>

</div>

<div class="row">

<span>

Season

</span>

<strong>

${CONFIG.app.season}

</strong>

</div>

<div class="row">

<span>

League Status

</span>

<strong>

LIVE

</strong>

</div>

<div class="row">

<span>

Registration

</span>

<strong>

${CONFIG.league.registrationOpen ? "OPEN" : "CLOSED"}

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

