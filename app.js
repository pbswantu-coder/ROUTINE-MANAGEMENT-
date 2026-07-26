document.addEventListener("DOMContentLoaded",()=>{

document.body.innerHTML=`

<header style="background:#1565c0;color:white;padding:15px;">
<h2>WBBSE / WBCHSE Smart School Routine Management System</h2>
</header>

<div style="padding:15px;display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:15px;">

<button onclick="openModule('school')">🏫 School Setup</button>

<button onclick="openModule('classes')">🏫 Classes & Sections</button>

<button onclick="openModule('teachers')">👨‍🏫 Teachers</button>

<button onclick="openModule('subjects')">📘 Subjects</button>

<button onclick="openModule('routine')">🗓 Generate Routine</button>

<button onclick="openModule('reports')">📄 Reports</button>

</div>

<div id="content" style="padding:20px;"></div>

`;

});

function openModule(module){

const content=document.getElementById("content");

switch(module){

case "school":

renderSchoolModule();

break;

case "classes":

content.innerHTML="<h3>Class & Section Management</h3><p>Coming next...</p>";

break;

case "teachers":

renderTeacherModule();

break;

case "subjects":

renderSubjectModule();

break;

case "routine":

const result=RoutineGenerator.generate();

content.innerHTML="<h3>Routine Generated</h3><pre>"+JSON.stringify(result,null,2)+"</pre>";

break;

case "reports":

content.innerHTML="<h3>Reports</h3><p>Coming next...</p>";

break;

}

}
