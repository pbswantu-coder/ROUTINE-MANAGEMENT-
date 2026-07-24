const SlotAllocator={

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

allocate(routine){

let dayIndex=0;
let period=1;

routine.forEach(item=>{

const day=this.days[dayIndex];

item.day=day;
item.period=period;

period++;

if(period>this.periods[day]){

period=1;
dayIndex++;

if(dayIndex>=this.days.length){
dayIndex=0;
}

}

});

return routine;

},

print(){

return TimetableEngine.getRoutine();

}

};

window.SlotAllocator=SlotAllocator;
