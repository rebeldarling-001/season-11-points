/*
====================================
FREEFIREXIPL CONFIGURATION
====================================
*/

const CONFIG = {

    app:{

        name:"FREEFIREXIPL",

        season:11,

        version:"1.0.0",

        theme:"amoled"

    },

    league:{

        totalTeams:8,

        maxPlayersPerTeam:8,

        minPlayersPerTeam:5,

        registrationOpen:true,

        matchSubmission:true

    },

    points:{

        win:3,

        kill:1,

        mvp:2

    },

    roles:{

        admin:"ADMIN",

        captain:"CAPTAIN",

        player:"PLAYER"

    },

    permissions:{

        admin:[

            "dashboard",

            "players",

            "teams",

            "schedule",

            "matches",

            "approvals",

            "leaderboard",

            "announcements",

            "gallery",

            "settings"

        ],

        captain:[

            "team",

            "submit_match",

            "view_players",

            "notifications"

        ],

        player:[

            "profile",

            "rankings",

            "schedule",

            "notifications"

        ]

    },

    features:{

        notifications:true,

        search:true,

        gallery:true,

        activityFeed:true,

        leaderboard:true,

        statistics:true

    }

};

/*
====================================
TEAMS
====================================
*/

const TEAMS=[

{
id:1,
short:"RR",
name:"Rajasthan Royals",
captain:"Pavan Gamer",
value:100,
titles:6,
color:"#FF69B4"
},

{
id:2,
short:"RCB",
name:"Royal Challengers Bangalore",
captain:"Naresh",
value:90,
titles:2,
color:"#FF3B30"
},

{
id:3,
short:"MI",
name:"Mumbai Indians",
captain:"Harsha",
value:95,
titles:1,
color:"#3B82F6"
},

{
id:4,
short:"CSK",
name:"Chennai Super Kings",
captain:"Abhi",
value:250,
titles:0,
color:"#FFD60A"
},

{
id:5,
short:"SRH",
name:"Sunrisers Hyderabad",
captain:"Bala",
value:300,
titles:0,
color:"#FF8A00"
},

{
id:6,
short:"KKR",
name:"Kolkata Knight Riders",
captain:"Venu",
value:50,
titles:0,
color:"#7C3AED"
},

{
id:7,
short:"PBKS",
name:"Punjab Kings",
captain:"Loki",
value:50,
titles:0,
color:"#DC2626"
},

{
id:8,
short:"DC",
name:"Delhi Capitals",
captain:"Rafna",
value:20,
titles:1,
color:"#2563EB"
}

];

/*
====================================
SEASON HISTORY
====================================
*/

const CHAMPIONS=[

{season:1,team:"RR"},
{season:2,team:"DC"},
{season:3,team:"RR"},
{season:4,team:"RR"},
{season:5,team:"RR"},
{season:6,team:"MI"},
{season:7,team:"RCB"},
{season:8,team:"RCB"},
{season:9,team:"TBD"},
{season:10,team:"RR"},
{season:11,team:"LIVE"}

];