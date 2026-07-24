const school = {
    name: "My School",
    board: "WBBSE",
    academicYear: "2026-27",

    classes: [
        {name:"V", sections:["A","B"]},
        {name:"VI", sections:["A","B"]},
        {name:"VII", sections:["A"]},
        {name:"VIII", sections:["A"]},
        {name:"IX", sections:["A","B"]},
        {name:"X", sections:["A","B"]},
        {name:"XI Science", sections:["A"]},
        {name:"XI Arts", sections:["A"]},
        {name:"XII Science", sections:["A"]},
        {name:"XII Arts", sections:["A"]}
    ],

    periods:{
        Monday:6,
        Tuesday:6,
        Wednesday:6,
        Thursday:6,
        Friday:6,
        Saturday:4
    }
};

window.school = school;
