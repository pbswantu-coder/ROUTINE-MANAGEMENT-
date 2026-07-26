const ConstraintSolver = {

assignTeacher(className, subject){

    const teachers = TeacherManager.teachers.filter(t=>{

        if(!(t.allowedClasses || []).includes(className))
            return false;

        if(
            t.mainSubject !== subject &&
            !(t.additionalSubjects || []).includes(subject)
        )
            return false;

        if(window.WorkloadManager &&
           !WorkloadManager.canAssign(t.id))
            return false;

        return true;
    });


    if(teachers.length === 0)
        return null;


    return teachers[0];
},


canAssign(schedule,item){

    if(!schedule || !item)
        return false;

    return !schedule.some(slot =>
        slot.day===item.day &&
        slot.period===item.period &&
        (
          slot.teacherId===item.teacherId ||
          (
            slot.className===item.className &&
            slot.section===item.section
          )
        )
    );
},


validateRoutine(schedule){
    return [];
}

};


window.ConstraintSolver=ConstraintSolver;
