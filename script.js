let applications =
JSON.parse(
localStorage.getItem("applications")
) || [];

function saveApplications(){

localStorage.setItem(
"applications",
JSON.stringify(applications)
);

}

function addApplication(){

const company =
document.getElementById("company").value;

const role =
document.getElementById("role").value;

const date =
document.getElementById("dateApplied").value;

const status =
document.getElementById("status").value;

if(
company.trim()==="" ||
role.trim()===""
){
alert("Please fill all fields");
return;
}

applications.push({
company,
role,
date,
status
});

saveApplications();

renderApplications();

document.getElementById("company").value="";
document.getElementById("role").value="";
document.getElementById("dateApplied").value="";
}

function deleteApplication(index){

applications.splice(index,1);

saveApplications();

renderApplications();
}

function renderApplications(){

const search =
document.getElementById("search")
.value
.toLowerCase();

const tbody =
document.getElementById("applicationList");

tbody.innerHTML="";

let interviewCount=0;
let selectedCount=0;

applications.forEach((app,index)=>{

if(
!app.company.toLowerCase()
.includes(search)
){
return;
}

if(app.status==="Interview"){
interviewCount++;
}

if(app.status==="Selected"){
selectedCount++;
}

const row=
document.createElement("tr");

row.innerHTML=`
<td>${app.company}</td>
<td>${app.role}</td>
<td>${app.date}</td>
<td>${app.status}</td>
<td>
<button
onclick="deleteApplication(${index})">
❌
</button>
</td>
`;

tbody.appendChild(row);

});

document.getElementById("totalApps")
.textContent =
applications.length;

document.getElementById("interviewApps")
.textContent =
interviewCount;

document.getElementById("selectedApps")
.textContent =
selectedCount;
}

function toggleDarkMode(){

document.body.classList.toggle(
"dark-mode"
);

localStorage.setItem(
"darkModeTracker",
document.body.classList.contains(
"dark-mode"
)
);
}

window.onload=()=>{

if(
localStorage.getItem(
"darkModeTracker"
)==="true"
){
document.body.classList.add(
"dark-mode"
);
}

renderApplications();
};