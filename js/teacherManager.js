const TeacherManager={

teachers:[],

load(){

const data=localStorage.getItem("teachers");

if(data){
this.teachers=JSON.parse(data);
}

},

save(){

localStorage.setItem(
"teachers",
JSON.stringify(this.teachers)
);

},

addTeacher(teacher){

teacher.id=Date.now();

teacher.assignedPeriods=0;

this.teachers.push(teacher);

this.save();

},

removeTeacher(id){

this.teachers=this.teachers.filter(
t=>t.id!==id
);

this.save();

},

findBySubject(subject){

return this.teachers.filter(t=>

t.mainSubject===subject ||

(t.additionalSubjects||[]).includes(subject)

);

},

findByCategory(category){

return this.teachers.filter(

t=>t.category===category

);

},

findByClass(className){

return this.teachers.filter(

t=>(t.allowedClasses||[]).includes(className)

);

}

};

TeacherManager.load();

window.TeacherManager=TeacherManager;
