function startEngine(){

const routine=generateRoutine();

const conflicts=checkConflicts(routine);

document.getElementById("status").innerHTML=
"Routine Generated<br><br>"+
JSON.stringify(routine,null,2)+
"<br><br>"+
conflicts.join("<br>");

}

if("serviceWorker" in navigator){
navigator.serviceWorker.register("sw.js");
}
