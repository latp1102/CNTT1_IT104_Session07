abstract class Person {
    name: string;
    constructor(name: string){
        this.name = name;
    }
    displayInfo(): void {
        console.log(` tên: ${this.name}`);
    }
}

class Student extends Person {
    id: number;
    constructor(name: string, id: number){
        super(name);
        this.id = id;
    }
    displayInfo(): void {
        console.log(` tên: ${this.name}, id: ${this.id}`);
    }
}

class Teacher extends Person {
    subject: string;
    constructor(name: string, subject: string){
        super(name);
        this.subject = subject;
    }
    displayInfo(): void {
        console.log(` tên: ${this.name}, môn học: ${this.subject}`);
    }
}

const student = new Student("Nguyễn A", 1);
student.displayInfo();
const teacher = new Teacher("Trần B", "Math");
teacher.displayInfo();
