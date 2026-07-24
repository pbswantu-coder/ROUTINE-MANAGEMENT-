const ConstraintSolver={

findEligibleTeachers(className,subject){

return TeacherManager.teachers.filter(t=>{

if(!(t.allowedClasses||[]).includes(className))
return false;

if(
t.mainSubject!==subject &&
!(t.additionalSubjects||[]).includes(subject)
)
return false;

if(!WorkloadManager.canAssign(t.id))
return false;

return true;

});

},

assignTeacher(className,subject){

const teachers=this.findEligibleTeachers(
className,
subject
);

if(teachers.length===0)
return null;

const teacher=teachers[0];

WorkloadManager.assign(teacher.id);

return teacher;

}

};

window.ConstraintSolver=ConstraintSolver;
