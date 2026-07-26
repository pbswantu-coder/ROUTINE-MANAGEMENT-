function renderTeacherModule(){

const content=document.getElementById("content");

content.innerHTML=`
<h2>Teacher Management</h2>

<input id="tName" placeholder="Teacher Name"><br><br>

<select id="tCategory">
<option>Permanent Teacher</option>
<option>Para Teacher</option>
<option>Vocational Teacher</option>
<option>Contractual Teacher</option>
<option>Guest Teacher</option>
</select><br><br>

<input id="tSubject" placeholder="Main Subject"><br><br>

<input id="tWorkload" type="number" placeholder="Maximum Weekly Workload"><br><br>

<button onclick="saveTeacher()">Add Teacher</button>

<hr>

<div id="teacherList"></div>
`;

refreshTeacherList();

}

function saveTeacher(){

TeacherManager.addTeacher({

name:document.getElementById("tName").value,

category:document.getElementById("tCategory").value,

mainSubject:document.getElementById("tSubject").value,

additionalSubjects:[],

allowedClasses:[
"V","VI","VII","VIII","IX","X","XI","XII"
],

maxWeeklyPeriods:Number(
document.getElementById("tWorkload").value
)

});

refreshTeacherList();

}

function refreshTeacherList(){

const div=document.getElementById("teacherList");

if(!div) return;

let html="<h3>Teachers</h3>";

TeacherManager.teachers.forEach(t=>{

html+=`
<div style="border:1px solid #ccc;padding:10px;margin:5px;">
<b>${t.name}</b><br>
${t.category}<br>
${t.mainSubject}<br>
Workload : ${t.maxWeeklyPeriods}
</div>
`;

});

div.innerHTML=html;

}

window.renderTeacherModule=renderTeacherModule;
