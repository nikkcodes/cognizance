const API = "http://127.0.0.1:5000";

let currentSession = JSON.parse(localStorage.getItem("cognizance_session"));
let skills = [];

/* ---------------- LOGIN ---------------- */

function login() {

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

fetch(API + "/login", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({ email, password })
})
.then(res => res.json())
.then(data => {

if (data.success) {

localStorage.setItem(
"cognizance_session",
JSON.stringify({
id: data.user.id,
name: data.user.name
})
);

window.location = "index.html";

} else {
document.getElementById("msg").innerText = "Login failed";
}

});

}

/* ---------------- REGISTER ---------------- */

function register() {

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

fetch(API + "/register", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({ name, email, password })
})
.then(res => res.json())
.then(() => {

document.getElementById("msg").innerText = "Registered. Now login.";

});

}

/* ---------------- LOGOUT ---------------- */

function logout() {

localStorage.removeItem("cognizance_session");
window.location = "login.html";

}

/* ---------------- LOAD SKILLS ---------------- */

function loadSkills() {

if (!currentSession) return;

fetch(API + "/skills/" + currentSession.id)
.then(res => res.json())
.then(data => {

skills = data;
renderSkills();

});

}

/* ---------------- RENDER SKILLS ---------------- */

function renderSkills() {

const container = document.getElementById("skillsContainer");

if (!container) return;

container.innerHTML = "";

skills.forEach(skill => {

const div = document.createElement("div");
div.className = "skill-card";

div.innerHTML = `
<h3>${skill.name}</h3>
<p>Retention Score: ${skill.retentionScore}</p>
<button onclick="practiceSkill(${skill.id})">Practice</button>
`;

container.appendChild(div);

});

}

/* ---------------- ADD SKILL ---------------- */

function addSkill() {

const name = document.getElementById("skillName").value;

if (!name) return;

fetch(API + "/skills", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
user_id: currentSession.id,
name: name
})
})
.then(res => res.json())
.then(() => {

document.getElementById("skillName").value = "";
loadSkills();

});

}

/* ---------------- PRACTICE SKILL ---------------- */

function practiceSkill(id) {

let skill = skills.find(s => s.id === id);

if (!skill) return;

skill.retentionScore = Math.min(100, skill.retentionScore + 5);

fetch(API + "/updateSkill", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
skill_id: id,
retentionScore: skill.retentionScore,
sessions: skill.sessions
})
})
.then(() => loadSkills());

}

/* ---------------- PAGE LOAD CONTROL ---------------- */
window.onload = function () {

const page = window.location.pathname.split("/").pop();
currentSession = JSON.parse(localStorage.getItem("cognizance_session"));

if(page === "index.html"){

if(!currentSession){
window.location = "login.html";
return;
}

loadSkills();

}

};