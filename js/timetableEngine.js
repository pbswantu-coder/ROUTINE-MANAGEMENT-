const TimetableEngine={

routine:[],

generate(){

this.routine=[];

Classes.list.forEach(cls=>{

cls.sections.forEach(section=>{

const subjects=SubjectManager.getByClass(cls.name);

subjects.forEach(subject=>{

const candidates=TeacherManager.findBySubject(subject.subject)
.filter(t=>
(t.allowedClasses||[]).includes(cls.name)
);

if(candidates.length===0){
return;
}

const teacher=candidates[0];

this.routine.push({

className:cls.name,
section:section,
subject:subject.subject,
teacherId:teacher.id,
teacherName:teacher.name,
weeklyPeriods:subject.periods

});

});

});

});

return this.routine;

},

getRoutine(){

return this.routine;

}

};

window.TimetableEngine=TimetableEngine;
