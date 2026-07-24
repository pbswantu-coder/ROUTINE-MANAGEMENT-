const LabManager={

labs:[],

load(){

const data=localStorage.getItem("labs");

if(data){
this.labs=JSON.parse(data);
}

},

save(){

localStorage.setItem(
"labs",
JSON.stringify(this.labs)
);

},

addLab(lab){

lab.id=Date.now();

lab.available=true;

this.labs.push(lab);

this.save();

},

removeLab(id){

this.labs=this.labs.filter(
l=>l.id!==id
);

this.save();

},

findLab(name){

return this.labs.find(
l=>l.name===name
);

},

isAvailable(name){

const lab=this.findLab(name);

if(!lab) return false;

return lab.available===true;

},

setAvailability(name,status){

const lab=this.findLab(name);

if(lab){

lab.available=status;

this.save();

}

}

};

LabManager.load();

window.LabManager=LabManager;
