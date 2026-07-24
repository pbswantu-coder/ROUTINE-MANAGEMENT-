function generateRoutine(){

let result=[];

subjects.forEach(item=>{

let teacher=
teachers.find(t=>
t.mainSubject===item.subject
&&
checkTeacherRule(
t,
item.className,
item.subject
)
);


if(teacher){

result.push({

class:item.className,
subject:item.subject,
teacher:teacher.name,
periods:item.periods

});

}

});


saveRoutine(result);

return result;

}


window.generateRoutine=generateRoutine;
