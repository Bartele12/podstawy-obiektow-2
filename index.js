const student={
    firstName:`Robert`,
    lastName:`Kubica`,
    studentId:67,
    grades:{
        matematyka:3,
        fizyka:4,
        geografia:5
    },
    showInfo:function(){
        console.log(this.firstName +" "+ this.lastName);
    },
    averageGrade:function(){
        console.log(`Obliczam srednia `+ (this.grades.matematyka+this.grades.fizyka+this.grades.geografia)/3);
    }
}
student.showInfo();
student.averageGrade();