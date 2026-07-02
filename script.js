/*=========================================
FREEFIREXIPL S11
SCRIPT PART 1
=========================================*/

const splash = document.getElementById("splash");
const progress = document.querySelector(".progress");
const home = document.getElementById("home");

/* Hide Home Until Splash Ends */

if(home){

    home.style.opacity = "0";

}

/* Loading Bar */

let value = 0;

const loader = setInterval(() => {

    value++;

    if(progress){

        progress.style.width = value + "%";

    }

    if(value >= 100){

        clearInterval(loader);

        setTimeout(() => {

            splash.style.opacity = "0";
            splash.style.transform = "scale(1.05)";
            splash.style.transition = "0.8s";

            if(home){

                home.style.transition = "1s";
                home.style.opacity = "1";
            }

            setTimeout(() => {

                splash.style.display = "none";

            },800);

        },300);

    }

},25);

/* Ripple Effect */

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const x=e.clientX-this.getBoundingClientRect().left;

const y=e.clientY-this.getBoundingClientRect().top;

ripple.style.left=x+"px";
ripple.style.top=y+"px";

ripple.className="ripple";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

/* Card Animation */

const cards=document.querySelectorAll(".seasonCard h3");

cards.forEach((card,index)=>{

card.style.opacity="0";

card.style.transform="translateY(30px)";

setTimeout(()=>{

card.style.transition=".6s";

card.style.opacity="1";

card.style.transform="translateY(0px)";

},1200+(index*180));

});

/* Scroll Animation */

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".animate").forEach(el=>{

observer.observe(el);

});

/*=========================================
POINTS TABLE
=========================================*/

const pointsBody = document.getElementById("pointsBody");

if (pointsBody) {

    let teams = JSON.parse(localStorage.getItem("teams")) || [];

    /* Sort Teams */

    teams.sort((a, b) => {

        if (b.points === a.points) {

            return b.wwcd - a.wwcd;

        }

        return b.points - a.points;

    });

    pointsBody.innerHTML = "";

    teams.forEach((team, index) => {

        let topClass = "";

        if (index === 0) topClass = "first";
        if (index === 1) topClass = "second";
        if (index === 2) topClass = "third";

        pointsBody.innerHTML += `

        <div class="tableRow ${topClass}" style="animation-delay:${index * 0.08}s">

            <div class="rank">
                ${index + 1}
            </div>

            <div class="teamName">
                ${team.team}
            </div>

            <div>
                ${team.played}
            </div>

            <div>
                ${team.wins}
            </div>

            <div>
                ${team.loss}
            </div>

            <div>
                ${team.wwcd}
            </div>

            <div>
                <strong>${team.points}</strong>
            </div>

        </div>

        `;

    });

}

/*=========================================
PLAYER STATISTICS
=========================================*/

const playersBody = document.getElementById("playersBody");
const searchPlayer = document.getElementById("searchPlayer");
const teamFilter = document.getElementById("teamFilter");

if (playersBody) {

    let players = JSON.parse(localStorage.getItem("players")) || [];

    function loadPlayers() {

        players = JSON.parse(localStorage.getItem("players")) || [];

        let keyword = "";

        if (searchPlayer) {
            keyword = searchPlayer.value.toLowerCase();
        }

        let team = "ALL";

        if (teamFilter) {
            team = teamFilter.value;
        }

        let filtered = players.filter(player => {

            const nameMatch = player.name.toLowerCase().includes(keyword);

            const teamMatch =
                team === "ALL" || player.team === team;

            return nameMatch && teamMatch;

        });

        /* Sort by Kills */

        filtered.sort((a, b) => b.kills - a.kills);

        playersBody.innerHTML = "";

        filtered.forEach((player, index) => {

            playersBody.innerHTML += `

            <div class="playerRow"
            style="animation-delay:${index * 0.05}s">

                <div class="rank">${index + 1}</div>

                <div class="playerName">
                    ${player.name}
                </div>

                <div>
                    <span class="teamBadge">
                        ${player.team}
                    </span>
                </div>

                <div>${player.matches}</div>

                <div>${player.kills}</div>

                <div>${player.kd}</div>

                <div>
                    <span class="mvpBadge">
                        ${player.mvp}
                    </span>
                </div>

            </div>

            `;

        });

    }

    loadPlayers();

    if (searchPlayer) {

        searchPlayer.addEventListener("input", loadPlayers);

    }

    if (teamFilter) {

        teamFilter.addEventListener("change", loadPlayers);

    }

}

/*=========================================
ADMIN PANEL
=========================================*/

const teamEditor = document.getElementById("teamEditor");
const playerEditor = document.getElementById("playerEditor");
const saveButton = document.getElementById("saveData");

if(teamEditor){

const teams =
JSON.parse(localStorage.getItem("teams")) || [];

teams.forEach((team,index)=>{

teamEditor.innerHTML += `

<div class="editorItem">

<h4>${team.team}</h4>

<div class="editorGrid">

<input
type="number"
placeholder="Played"
value="${team.played}"
class="played">

<input
type="number"
placeholder="Wins"
value="${team.wins}"
class="wins">

<input
type="number"
placeholder="Loss"
value="${team.loss}"
class="loss">

<input
type="number"
placeholder="WWCD"
value="${team.wwcd}"
class="wwcd">

<input
type="number"
placeholder="Points"
value="${team.points}"
class="points">

</div>

</div>

`;

});

}

if(playerEditor){

const players =
JSON.parse(localStorage.getItem("players")) || [];

players.forEach((player,index)=>{

playerEditor.innerHTML += `

<div class="editorItem">

<h4>${player.name}</h4>

<div class="editorGrid">

<input
type="text"
value="${player.name}"
class="playerNameInput">

<select class="playerTeam">

<option ${player.team=="SRH"?"selected":""}>SRH</option>
<option ${player.team=="RR"?"selected":""}>RR</option>
<option ${player.team=="CSK"?"selected":""}>CSK</option>
<option ${player.team=="RCB"?"selected":""}>RCB</option>
<option ${player.team=="MI"?"selected":""}>MI</option>
<option ${player.team=="DC"?"selected":""}>DC</option>
<option ${player.team=="KKR"?"selected":""}>KKR</option>
<option ${player.team=="PBKS"?"selected":""}>PBKS</option>

</select>

<input
type="number"
value="${player.matches}"
placeholder="Matches"
class="matches">

<input
type="number"
value="${player.kills}"
placeholder="Kills"
class="kills">

<input
type="number"
value="${player.kd}"
placeholder="KD"
class="kd">

<input
type="number"
value="${player.mvp}"
placeholder="MVP"
class="mvp">

</div>

</div>

`;

});

}

/* Save */

if(saveButton){

saveButton.onclick=function(){

/*=========================================
SAVE ADMIN DATA
=========================================*/

const teamData = [];
const playerData = [];

/* Teams */

document.querySelectorAll("#teamEditor .editorItem").forEach((card,index)=>{

const title = card.querySelector("h4").innerText;

const inputs = card.querySelectorAll("input");

teamData.push({

id:index+1,

team:title,

played:Number(inputs[0].value),

wins:Number(inputs[1].value),

loss:Number(inputs[2].value),

wwcd:Number(inputs[3].value),

points:Number(inputs[4].value)

});

});

/* Players */

document.querySelectorAll("#playerEditor .editorItem").forEach((card,index)=>{

const name =
card.querySelector(".playerNameInput").value;

const team =
card.querySelector(".playerTeam").value;

const inputs =
card.querySelectorAll("input");

playerData.push({

id:index+1,

name:name,

team:team,

matches:Number(inputs[1].value),

kills:Number(inputs[2].value),

kd:Number(inputs[3].value),

mvp:Number(inputs[4].value),

damage:0

});

});

/* Save */

localStorage.setItem(

"teams",

JSON.stringify(teamData)

);

localStorage.setItem(

"players",

JSON.stringify(playerData)

);

/* Success */

saveButton.innerHTML="✓ SAVED";

saveButton.style.background=

"linear-gradient(135deg,#00b85c,#00d46b)";

setTimeout(()=>{

saveButton.innerHTML="SAVE ALL CHANGES";

saveButton.style.background=

"linear-gradient(135deg,#ff6a00,#ff8c1a)";

},1800);

};

};

/*=========================================
PAGE TRANSITIONS
=========================================*/

document.querySelectorAll("a").forEach(link=>{

const href=link.getAttribute("href");

if(!href || href.startsWith("#")) return;

link.addEventListener("click",function(e){

e.preventDefault();

document.body.style.opacity="0";

document.body.style.transform="scale(.98)";

document.body.style.transition=".35s";

setTimeout(()=>{

window.location=this.href;

},350);

});

});

window.addEventListener("load",()=>{

document.body.style.opacity="1";

document.body.style.transform="scale(1)";

document.body.style.transition=".35s";

});

let tapCount = 0;

document.querySelector(".topLogo")?.addEventListener("click", () => {

    tapCount++;

    if (tapCount >= 7) {

        const password = prompt("Enter Admin Password");

        if (password === "S11ADMIN") {

            window.location.href = "admin.html";

        } else {

            alert("Wrong Password");

        }

        tapCount = 0;

    }

    setTimeout(() => {

        tapCount = 0;

    }, 2000);

});

const first = document.getElementById("team1");
const second = document.getElementById("team2");
const third = document.getElementById("team3");

if(first && teams[0]){

first.querySelector("h2").textContent = teams[0].team;

}

if(second && teams[1]){

second.querySelector("h2").textContent = teams[1].team;

}

if(third && teams[2]){

third.querySelector("h2").textContent = teams[2].team;

}

const mvpPlayer=document.getElementById("mvpPlayer");
const mvpKills=document.getElementById("mvpKills");
const mvpKD=document.getElementById("mvpKD");
const mvpTeam=document.getElementById("mvpTeam");

if(filtered.length>0){

mvpPlayer.textContent=filtered[0].name;

mvpKills.textContent=filtered[0].kills;

mvpKD.textContent=filtered[0].kd;

mvpTeam.textContent=filtered[0].team;

}

