/*
=====================================
FREEFIREXIPL STORAGE ENGINE
Version 1.0
=====================================
*/

const Storage={

KEY:"FREEFIREXIPL_DB",

db:null,

/* ================================
   INIT
================================ */

init(){

const saved=localStorage.getItem(this.KEY);

if(saved){

this.db=JSON.parse(saved);

}else{

this.db=this.defaultDatabase();

this.save();

}

},

/* ================================
   SAVE
================================ */

save(){

localStorage.setItem(

this.KEY,

JSON.stringify(this.db)

);

},

/* ================================
   RESET
================================ */

reset(){

localStorage.removeItem(this.KEY);

this.db=this.defaultDatabase();

this.save();

},

/* ================================
   DATABASE
================================ */

defaultDatabase(){

return{

season:CONFIG.app.season,

created:new Date().toISOString(),

lastUpdated:new Date().toISOString(),

users:[],

teams:[],

matches:[],

standings:[],

announcements:[],

notifications:[],

gallery:[],

activity:[],

settings:{},

session:null

};

}

};

/*
=====================================
DEFAULT ADMIN
=====================================
*/

const DEFAULT_ADMIN={

id:1,

name:"Administrator",

username:"admin",

password:"admin123",

role:"ADMIN",

status:"ACTIVE"

};

/*
=====================================
INITIALIZE DATABASE
=====================================
*/

Storage.createDefaultData=function(){

/* Prevent duplicate initialization */

if(this.db.teams.length>0){

return;

}

/* ===============================
   ADMIN
================================ */

this.db.users.push(DEFAULT_ADMIN);

/* ===============================
   TEAMS
================================ */

TEAMS.forEach(team=>{

this.db.teams.push({

id:team.id,

short:team.short,

name:team.name,

captain:team.captain,

captainValue:team.value,

titles:team.titles,

color:team.color,

players:[],

played:0,

wins:0,

losses:0,

kills:0,

points:0,

rank:0

});

});

/* ===============================
   STANDINGS
================================ */

this.db.teams.forEach(team=>{

this.db.standings.push({

teamId:team.id,

team:team.short,

played:0,

wins:0,

losses:0,

kills:0,

points:0,

rank:0

});

});

/* ===============================
   LEAGUE SETTINGS
================================ */

this.db.settings={

season:CONFIG.app.season,

registrationOpen:true,

matchSubmissionOpen:true,

maintenance:false,

lastBackup:null

};

/* ===============================
   DEFAULT ANNOUNCEMENT
================================ */

this.db.announcements.push({

id:1,

title:"Season 11 Started",

message:"Welcome to FREEFIREXIPL Season 11. Registration is now open.",

date:new Date().toLocaleString(),

author:"ADMIN"

});

/* ===============================
   ACTIVITY
================================ */

this.db.activity.push({

id:1,

type:"SYSTEM",

message:"League database initialized.",

time:new Date().toLocaleString()

});

this.save();

};

/*
=====================================
AUTO INITIALIZE
=====================================
*/

Storage.init();

Storage.createDefaultData();

/*
=====================================
USER FUNCTIONS
=====================================
*/

Storage.getUsers=function(){

return this.db.users;

};

Storage.getUserById=function(id){

return this.db.users.find(user=>user.id===id);

};

Storage.getUserByUsername=function(username){

return this.db.users.find(

user=>user.username===username

);

};

Storage.addUser=function(user){

user.id=Date.now();

this.db.users.push(user);

this.save();

return user;

};

Storage.updateUser=function(id,data){

const user=this.getUserById(id);

if(!user) return false;

Object.assign(user,data);

this.db.lastUpdated=new Date().toISOString();

this.save();

return true;

};

Storage.deleteUser=function(id){

this.db.users=this.db.users.filter(

user=>user.id!==id

);

this.save();

};

/*
=====================================
TEAM FUNCTIONS
=====================================
*/

Storage.getTeams=function(){

return this.db.teams;

};

Storage.getTeam=function(id){

return this.db.teams.find(

team=>team.id===id

);

};

Storage.getTeamByShort=function(short){

return this.db.teams.find(

team=>team.short===short

);

};

Storage.updateTeam=function(id,data){

const team=this.getTeam(id);

if(!team) return false;

Object.assign(team,data);

this.db.lastUpdated=new Date().toISOString();

this.save();

return true;

};

/*
=====================================
STANDINGS
=====================================
*/

Storage.getStandings=function(){

return this.db.standings.sort(

(a,b)=>{

if(b.points!==a.points){

return b.points-a.points;

}

return b.kills-a.kills;

}

);

};

Storage.saveStandings=function(){

this.save();

};

/*
=====================================
MATCH FUNCTIONS
=====================================
*/

Storage.getMatches=function(){

return this.db.matches;

};

Storage.addMatch=function(match){

match.id=Date.now();

match.status="PENDING";

match.createdAt=new Date().toISOString();

this.db.matches.push(match);

this.save();

return match;

};

Storage.updateMatch=function(id,data){

const match=this.db.matches.find(

m=>m.id===id

);

if(!match) return false;

Object.assign(match,data);

this.db.lastUpdated=new Date().toISOString();

this.save();

return true;

};

/*
=====================================
ANNOUNCEMENTS
=====================================
*/

Storage.getAnnouncements=function(){

return this.db.announcements;

};

Storage.addAnnouncement=function(item){

item.id=Date.now();

item.date=new Date().toLocaleString();

this.db.announcements.unshift(item);

this.save();

};

/*
=====================================
NOTIFICATIONS
=====================================
*/

Storage.getNotifications=function(){

return this.db.notifications;

};

Storage.addNotification=function(item){

item.id=Date.now();

item.read=false;

item.time=new Date().toLocaleString();

this.db.notifications.unshift(item);

this.save();

};

Storage.markNotificationRead=function(id){

const notify=this.db.notifications.find(

n=>n.id===id

);

if(!notify) return;

notify.read=true;

this.save();

};

/*
=====================================
ACTIVITY LOG
=====================================
*/

Storage.getActivity=function(){

return this.db.activity;

};

Storage.addActivity=function(type,message){

this.db.activity.unshift({

id:Date.now(),

type:type,

message:message,

time:new Date().toLocaleString()

});

this.save();

};

/*
=====================================
SESSION
=====================================
*/

Storage.login=function(user){

this.db.session={

userId:user.id,

name:user.name,

role:user.role,

loginTime:new Date().toISOString()

};

this.save();

};

Storage.logout=function(){

this.db.session=null;

this.save();

};

Storage.getSession=function(){

return this.db.session;

};

Storage.isLoggedIn=function(){

return this.db.session!==null;

};

/*
=====================================
DATABASE HELPERS
=====================================
*/

Storage.backup=function(){

return JSON.stringify(this.db);

};

Storage.restore=function(json){

this.db=JSON.parse(json);

this.save();

};

Storage.updateTimestamp=function(){

this.db.lastUpdated=new Date().toISOString();

this.save();

};

console.log(

"FREEFIREXIPL Storage Engine Ready"

);

