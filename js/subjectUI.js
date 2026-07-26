function renderSubjectModule(){

const content=document.getElementById("content");

content.innerHTML=`
<h2>Subject Management</h2>

<input id="className" placeholder="Class (e.g. VIII)"><br><br>

<input id="subjectName" placeholder="Subject"><br><br>

<input id="weeklyPeriods" type="number" placeholder="Weekly Periods"><br><br>

<select id="subjectType">
<option>Theory</option>
<option>Practical</option>
</select><br><br>

<input id="labName" placeholder="Lab (optional)"><br><br>

<button onclick="saveSubject()">Add Subject</button>

<hr>

<div id="subjectList"></div>
`;

refreshSubjectList();

}

function saveSubject(){

SubjectManager.addSubject({

className:document.getElementById("className").value,

subject:document.getElementById("subjectName").value,

periods:Number(document.getElementById("weeklyPeriods").value),

type:document.getElementById("subjectType").value,

lab:document.getElementById("labName").value

});

refreshSubjectList();

}

function refreshSubjectList(){

const div=document.getElementById("subjectList");

if(!div) return;

let html="<h3>Subjects</h3>";

SubjectManager.subjects.forEach(s=>{

html+=`
<div style="border:1px solid #ccc;padding:10px;margin:5px;">
<b>${s.className}</b><br>
${s.subject}<br>
${s.periods} periods/week<br>
${s.type}
</div>
`;

});

div.innerHTML=html;

}

window.renderSubjectModule=renderSubjectModule;
