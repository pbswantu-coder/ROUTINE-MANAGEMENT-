const Classes = {

list: [

{name:"V",sections:["A","B"]},
{name:"VI",sections:["A","B"]},
{name:"VII",sections:["A"]},
{name:"VIII",sections:["A"]},
{name:"IX",sections:["A","B"]},
{name:"X",sections:["A","B"]},
{name:"XI Science",sections:["A"]},
{name:"XI Arts",sections:["A"]},
{name:"XI Commerce",sections:["A"]},
{name:"XII Science",sections:["A"]},
{name:"XII Arts",sections:["A"]},
{name:"XII Commerce",sections:["A"]}

],

save(){

localStorage.setItem(
"classes",
JSON.stringify(this.list)
);

},

load(){

let data=localStorage.getItem("classes");

if(data){

this.list=JSON.parse(data);

}

},

addClass(name){

this.list.push({
name:name,
sections:["A"]
});

this.save();

},

addSection(className,section){

let c=this.list.find(x=>x.name===className);

if(c && !c.sections.includes(section)){

c.sections.push(section);

this.save();

}

}

};

Classes.load();

window.Classes=Classes;
