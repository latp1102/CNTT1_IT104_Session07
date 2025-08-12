class Employee {
    name: string;
    protected company: string;
    private phone: string;
    constructor(name: string, company: string, phone: string){
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo(): void {
        console.log(`ten nv: ${this.name}, ten ct: ${this.company}, sdt: ${this.phone}`);
    }
}

class Manager extends Employee {
    teamSize: number;
    constructor(name: string, company: string, phone: string, teamSize: number){
        super(name, company, phone);
        this.teamSize = teamSize;
    }
    printInfo(): void {
        console.log(`kich thuoc: ${this.teamSize}`);
    }
}

const employee = new Employee("Ngyễn A", "Ri", "0123456789");
employee.printInfo();
const manager = new Manager("Trần B", "Rikkei", "0987654321", 2)
manager.printInfo();
