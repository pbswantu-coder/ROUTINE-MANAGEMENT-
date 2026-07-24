function checkTeacherRule(teacher,className,subject){

if(
teacher.category==="Para Teacher" &&
["IX","X","XI","XII"].includes(className)
){
return false;
}

if(
teacher.category==="Vocational Teacher" &&
teacher.mainSubject!==subject
){
return false;
}

return true;

}

window.checkTeacherRule=checkTeacherRule;
