const TeacherPreferenceManager={

preferences:{},

load(){

const data=localStorage.getItem("teacherPreferences");

if(data){
this.preferences=JSON.parse(data);
}

},

save(){

localStorage.setItem(
"teacherPreferences",
JSON.stringify(this.preferences)
);

},

setPreference(teacherId,config){

this.preferences[teacherId]={
preferredClasses:config.preferredClasses||[],
preferredSubjects:config.preferredSubjects||[],
preferredDays:config.preferredDays||[],
preferredPeriods:config.preferredPeriods||[]
};

this.save();

},

getPreference(teacherId){

return this.preferences[teacherId]||{
preferredClasses:[],
preferredSubjects:[],
preferredDays:[],
preferredPeriods:[]
};

},

isPreferredClass(teacherId,className){

const p=this.getPreference(teacherId);

return p.preferredClasses.includes(className);

},

isPreferredSubject(teacherId,subject){

const p=this.getPreference(teacherId);

return p.preferredSubjects.includes(subject);

},

isPreferredPeriod(teacherId,day,period){

const p=this.getPreference(teacherId);

if(
p.preferredDays.length===0 &&
p.preferredPeriods.length===0
) return true;

return (
p.preferredDays.includes(day) &&
p.preferredPeriods.includes(period)
);

}

};

TeacherPreferenceManager.load();

window.TeacherPreferenceManager=TeacherPreferenceManager;
