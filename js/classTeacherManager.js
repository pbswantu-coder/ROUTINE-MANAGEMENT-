const ClassTeacherManager={

assignments:[],

load(){

const data=localStorage.getItem("classTeachers");

if(data){
this.assignments=JSON.parse(data);
}

},

save(){

localStorage.setItem(
"classTeachers",
JSON.stringify(this.assignments)
);

},

assign(className,section,teacherId){

const index=this.assignments.findIndex(a=>

a.className===className &&
a.section===section

);

const record={
className,
section,
teacherId
};

if(index>=0){

this.assignments[index]=record;

}else{

this.assignments.push(record);

}

this.save();

},

getClassTeacher(className,section){

return this.assignments.find(a=>

a.className===className &&
a.section===section

)||null;

},

getTeacherClasses(teacherId){

return this.assignments.filter(a=>

a.teacherId===teacherId

);

},

remove(className,section){

this.assignments=this.assignments.filter(a=>

!(a.className===className &&
a.section===section)

);

this.save();

}

};

ClassTeacherManager.load();

window.ClassTeacherManager=ClassTeacherManager;
