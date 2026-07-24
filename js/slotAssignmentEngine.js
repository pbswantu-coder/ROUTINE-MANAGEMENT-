const SlotAssignmentEngine={

days:[
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday",
"Saturday"
],

periods:{
Monday:6,
Tuesday:6,
Wednesday:6,
Thursday:6,
Friday:6,
Saturday:4
},

assign(timetable){

const teacherSlots={};
const classSlots={};

for(const lesson of timetable){

let assigned=false;

for(const day of this.days){

for(let period=1;period<=this.periods[day];period++){

const teacherKey=`${lesson.teacherId}-${day}-${period}`;
const classKey=`${lesson.className}-${lesson.section}-${day}-${period}`;

if(teacherSlots[teacherKey]) continue;
if(classSlots[classKey]) continue;

lesson.day=day;
lesson.period=period;

teacherSlots[teacherKey]=true;
classSlots[classKey]=true;

assigned=true;
break;

}

if(assigned) break;

}

if(!assigned){

lesson.day="UNASSIGNED";
lesson.period=

cat > js/routineGenerator.js <<'EOF'
const RoutineGenerator={

generate(){

console.log("Starting routine generation...");

const lessons=SchedulerCore.generate();

const timetable=SlotAssignmentEngine.assign(lessons);

const conflicts=ConflictEngine.check(timetable);

saveRoutine(timetable);

return{
success:conflicts.length===0,
timetable,
conflicts
};

},

printSummary(result){

console.log("================================");

console.log("Routine Generation Summary");

console.log("Lessons :",result.timetable.length);

console.log("Conflicts :",result.conflicts.length);

if(result.conflicts.length){

console.table(result.conflicts);

}else{

console.log("No conflicts found.");

}

console.log("================================");

}

};

window.RoutineGenerator=RoutineGenerator;
