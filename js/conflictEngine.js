const ConflictEngine={

check(routine){

const conflicts=[];

const teacherSlots={};
const classSlots={};
const teacherLoad={};

routine.forEach(item=>{

const teacherKey=
`${item.teacherId}-${item.day||"NA"}-${item.period||0}`;

const classKey=
`${item.className}-${item.section}-${item.day||"NA"}-${item.period||0}`;

if(teacherSlots[teacherKey]){
conflicts.push({
type:"Teacher Clash",
message:`${item.teacherName} is assigned twice at the same time.`
});
}else{
teacherSlots[teacherKey]=true;
}

if(classSlots[classKey]){
conflicts.push({
type:"Class Clash",
message:`${item.className}-${item.section} has multiple subjects in the same period.`
});
}else{
classSlots[classKey]=true;
}

teacherLoad[item.teacherId]=(teacherLoad[item.teacherId]||0)+1;

});

TeacherManager.teachers.forEach(t=>{

if(
teacherLoad[t.id] >
(t.maxWeeklyPeriods||0)
){

conflicts.push({
type:"Overload",
message:`${t.name} exceeds maximum weekly workload.`
});

}

});

return conflicts;

}

};

window.ConflictEngine=ConflictEngine;
