const SchedulerCore={

generate(){

WorkloadManager.reset();

const timetable=[];

Classes.list.forEach(cls=>{

cls.sections.forEach(section=>{

const classSubjects=
SubjectManager.getByClass(cls.name);

classSubjects.forEach(sub=>{

for(let i=1;i<=sub.periods;i++){

const teacher=
ConstraintSolver.assignTeacher(
cls.name,
sub.subject
);

if(!teacher) continue;

timetable.push({

className:cls.name,

section:section,

subject:sub.subject,

teacherId:teacher.id,

teacherName:teacher.name,

lesson:i,

day:null,

period:null

});

}

});

});

});

return timetable;

}

};

window.SchedulerCore=SchedulerCore;
