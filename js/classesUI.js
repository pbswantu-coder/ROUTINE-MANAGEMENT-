function renderClassesModule(){

const content=document.getElementById("content");

content.innerHTML=`
<h2>Classes & Sections Management</h2>

<input id="classInput" placeholder="Class (e.g. VIII)"><br><br>

<input id="sectionInput" placeholder="Section (e.g. A)"><br><br>

<button onclick="addClassUI()">Add Class</button>

<button onclick="addSectionUI()">Add Section</button>

<hr>

<div id="classList"></div>
`;

refreshClassList();

}

function addClassUI(){

const name=document.getElementById("classInput").value.trim();

if(!name) return;

Classes.addClass(name);

refreshClassList();

}

function addSectionUI(){

const cls=document.getElementById("classInput").value.trim();

const sec=document.getElementById("sectionInput").value.trim().toUpperCase();

if(!cls || !sec) return;

Classes.addSection(cls,sec);

refreshClassList();

}

function refreshClassList(){

const div=document.getElementById("classList");

if(!div) return;

let html="<h3>Configured Classes</h3>";

cat > js/schoolUI.js <<'EOF'
function renderSchoolModule(){

const content=document.getElementById("content");

content.innerHTML=`
<h2>School Setup</h2>

<input id="schoolName" placeholder="School Name"><br><br>

<input id="schoolCode" placeholder="School Code"><br><br>

<select id="schoolBoard">
<option>WBBSE</option>
<option>WBCHSE</option>
<option>CBSE</option>
<option>ICSE</option>
</select><br><br>

<input id="academicYear" placeholder="Academic Year (2026-27)"><br><br>

<button onclick="saveSchool()">Save School Details</button>

<hr>

<div id="schoolInfo"></div>
`;

loadSchool();

}

function saveSchool(){

SchoolSetup.setName(document.getElementById("schoolName").value);

SchoolSetup.setCode(document.getElementById("schoolCode").value);

SchoolSetup.setBoard(document.getElementById("schoolBoard").value);

SchoolSetup.setAcademicYear(document.getElementById("academicYear").value);

loadSchool();

}

function loadSchool(){

const div=document.getElementById("schoolInfo");

if(!div) return;

document.getElementById("schoolName").value=CONFIG.school.name||"";
document.getElementById("schoolCode").value=CONFIG.school.code||"";
document.getElementById("schoolBoard").value=CONFIG.school.board||"WBBSE";
document.getElementById("academicYear").value=CONFIG.school.academicYear||"";

div.innerHTML=`
<h3>Current Configuration</h3>
<b>${CONFIG.school.name}</b><br>
Code: ${CONFIG.school.code}<br>
Board: ${CONFIG.school.board}<br>
Academic Year: ${CONFIG.school.academicYear}
`;

}

window.renderSchoolModule=renderSchoolModule;
