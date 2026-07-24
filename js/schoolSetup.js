const SchoolSetup = {

load(){

let data = JSON.parse(localStorage.getItem("schoolConfig"));

if(data){
CONFIG.school = data;
}

},

save(){

localStorage.setItem(
"schoolConfig",
JSON.stringify(CONFIG.school)
);

},

setName(name){
CONFIG.school.name = name;
this.save();
},

setCode(code){
CONFIG.school.code = code;
this.save();
},

setBoard(board){
CONFIG.school.board = board;
this.save();
},

setAcademicYear(year){
CONFIG.school.academicYear = year;
this.save();
}

};

SchoolSetup.load();

window.SchoolSetup = SchoolSetup;
