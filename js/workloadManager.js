const WorkloadManager={

workload:{},

reset(){

this.workload={};

},

getLoad(teacherId){

return this.workload[teacherId]||0;

},

canAssign(teacherId){

const teacher=TeacherManager.teachers.find(
t=>t.id===teacherId
);

if(!teacher) return false;

return this.getLoad(teacherId)<teacher.maxWeeklyPeriods;

},

assign(teacherId){

if(!this.workload[teacherId]){

this.workload[teacherId]=0;

}

this.workload[teacherId]++;

},

release(teacherId){

if(this.workload[teacherId]){

this.workload[teacherId]--;

if(this.workload[teacherId]<0){

this.workload[teacherId]=0;

}

}

},

report(){

return this.workload;

}

};

window.WorkloadManager=WorkloadManager;
