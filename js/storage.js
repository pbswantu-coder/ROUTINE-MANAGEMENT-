let routine=[];

function saveRoutine(data){
routine=data;
localStorage.setItem(
"schoolRoutine",
JSON.stringify(routine)
);
}

function loadRoutine(){
return JSON.parse(
localStorage.getItem("schoolRoutine")
)||[];
}

window.saveRoutine=saveRoutine;
window.loadRoutine=loadRoutine;
