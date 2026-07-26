const ConstraintSolver = {

    canAssign(schedule, item) {

        if (!schedule || !item) return false;

        if (schedule.some(slot =>
            slot.day === item.day &&
            slot.period === item.period &&
            slot.teacherId === item.teacherId
        )) return false;

        if (schedule.some(slot =>
            slot.day === item.day &&
            slot.period === item.period &&
            slot.className === item.className &&
            slot.section === item.section
        )) return false;

        return true;
    },

    validateRoutine(schedule) {
        return [];
    }

};

window.ConstraintSolver = ConstraintSolver;
