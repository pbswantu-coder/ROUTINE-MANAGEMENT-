function checkConflicts(routine){

let conflicts=[];

let teacherMap={};


routine.forEach(r=>{

if(!teacherMap[r.teacher]){
teacherMap[r.teacher]=[];
}

teacherMap[r.teacher].push(r.class);

});


for(let t in teacherMap){

if(new Set(teacherMap[t]).size
!==teacherMap[t].length){

conflicts.push(
"Teacher clash: "+t
);

}

}


return conflicts;

}

window.checkConflicts=checkConflicts;
