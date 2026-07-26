function renderSchoolModule() {
  const content = document.getElementById("content");
  if (!content) return;

  content.innerHTML = `
    <h2>School Setup</h2>

    <label>School Name</label><br>
    <input id="schoolName" type="text"><br><br>

    <label>School Code</label><br>
    <input id="schoolCode" type="text"><br><br>

    <label>Board</label><br>
    <select id="schoolBoard">
      <option>WBBSE</option>
      <option>WBCHSE</option>
    </select><br><br>

    <label>Academic Year</label><br>
    <input id="academicYear" type="text"><br><br>

    <button onclick="saveSchool()">Save</button>

    <hr>

    <div id="schoolInfo"></div>
  `;

  loadSchool();
}

function saveSchool() {
  SchoolSetup.setName(document.getElementById("schoolName").value);
  SchoolSetup.setCode(document.getElementById("schoolCode").value);
  SchoolSetup.setBoard(document.getElementById("schoolBoard").value);
  SchoolSetup.setAcademicYear(document.getElementById("academicYear").value);
  loadSchool();
}

function loadSchool() {
  document.getElementById("schoolName").value = CONFIG.school.name || "";
  document.getElementById("schoolCode").value = CONFIG.school.code || "";
  document.getElementById("schoolBoard").value = CONFIG.school.board || "WBBSE";
  document.getElementById("academicYear").value = CONFIG.school.academicYear || "";

  document.getElementById("schoolInfo").innerHTML = `
    <h3>Current Configuration</h3>
    <p><b>${CONFIG.school.name}</b></p>
    <p>Code: ${CONFIG.school.code}</p>
    <p>Board: ${CONFIG.school.board}</p>
    <p>Academic Year: ${CONFIG.school.academicYear}</p>
  `;
}

window.renderSchoolModule = renderSchoolModule;
