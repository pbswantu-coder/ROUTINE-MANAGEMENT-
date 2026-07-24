const AvailabilityManager={

availability:{},

load(){

const data=localStorage.getItem("teacherAvailability");

if(data){
this.availability=JSON.parse(data);
}

},

save(){

localStorage.setItem(
"teacherAvailability",
JSON.stringify(this.availability)
);

},

setAvailability(teacherId,day,periods){

if(!this.availability[teacherId]){
this.availability[teacherId]={};
}

this.availability[teacherId][day]=periods;

this.save();

},

getAvailability(teacherId){

return this.availability[teacherId]||{};

},

isAvailable(teacherId,day,period){

const teacher=this.availability[teacherId];

if(!teacher) return true;

const periods=teacher[day];

if(!periods) return true;

return periods.includes(period);

}

};

AvailabilityManager.load();

window.AvailabilityManager=AvailabilityManager;
