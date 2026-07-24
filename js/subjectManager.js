const SubjectManager={

subjects:[],

load(){

const data=localStorage.getItem("subjects");

if(data){
this.subjects=JSON.parse(data);
}

},

save(){

localStorage.setItem(
"subjects",
JSON.stringify(this.subjects)
);

},

addSubject(subject){

subject.id=Date.now();

this.subjects.push(subject);

this.save();

},

removeSubject(id){

this.subjects=this.subjects.filter(
s=>s.id!==id
);

this.save();

},

getByClass(className){

return this.subjects.filter(
s=>s.className===className
);

},

getTheorySubjects(className){

return this.subjects.filter(
s=>s.className===className &&
s.type==="Theory"
);

},

getPracticalSubjects(className){

return this.subjects.filter(
s=>s.className===className &&
s.type==="Practical"
);

}

};

SubjectManager.load();

window.SubjectManager=SubjectManager;
