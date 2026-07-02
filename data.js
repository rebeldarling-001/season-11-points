/*=========================================
FREEFIREXIPL S11
DEFAULT DATA
=========================================*/

// Create default data only once

if (!localStorage.getItem("teams")) {

const teams = [

{
id:1,
team:"SRH",
played:0,
wins:0,
loss:0,
wwcd:0,
points:0
},

{
id:2,
team:"RR",
played:0,
wins:0,
loss:0,
wwcd:0,
points:0
},

{
id:3,
team:"CSK",
played:0,
wins:0,
loss:0,
wwcd:0,
points:0
},

{
id:4,
team:"RCB",
played:0,
wins:0,
loss:0,
wwcd:0,
points:0
},

{
id:5,
team:"MI",
played:0,
wins:0,
loss:0,
wwcd:0,
points:0
},

{
id:6,
team:"DC",
played:0,
wins:0,
loss:0,
wwcd:0,
points:0
},

{
id:7,
team:"KKR",
played:0,
wins:0,
loss:0,
wwcd:0,
points:0
},

{
id:8,
team:"PBKS",
played:0,
wins:0,
loss:0,
wwcd:0,
points:0
}

];

localStorage.setItem("teams", JSON.stringify(teams));

}

/*=========================================*/

if (!localStorage.getItem("players")) {

const players = [

{
id:1,
name:"Player 1",
team:"SRH",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:2,
name:"Player 2",
team:"RR",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:3,
name:"Player 3",
team:"CSK",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:4,
name:"Player 4",
team:"RCB",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:5,
name:"Player 5",
team:"MI",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:6,
name:"Player 6",
team:"DC",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:7,
name:"Player 7",
team:"KKR",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:8,
name:"Player 8",
team:"PBKS",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:9,
name:"Player 9",
team:"SRH",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:10,
name:"Player 10",
team:"RR",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:11,
name:"Player 11",
team:"CSK",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:12,
name:"Player 12",
team:"RCB",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:13,
name:"Player 13",
team:"MI",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:14,
name:"Player 14",
team:"DC",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
},

{
id:15,
name:"Player 15",
team:"KKR",
matches:0,
kills:0,
damage:0,
kd:0,
mvp:0
}

];

localStorage.setItem("players", JSON.stringify(players));

}

