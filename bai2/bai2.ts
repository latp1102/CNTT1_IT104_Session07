class Vehicle {
    protected name: string;
    protected speed: number;
    protected id: number;
    constructor(name: string, speed: number, id: number){
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    speedUp(): void {
        this.speed += 10;
        console.log(`${this.name} tăng tốc: ${this.speed}`);
    }
    slowDown(): void {
        if(this.speed >= 6){
            this.speed -= 6;
        }
        console.log(`${this.name} giam tốc: ${this.speed}`);
    }
    showSpeed(): void {
        console.log(` tốc độ hiện tại: ${this.name} ${this.speed}`);
        
    }
}

class Bicycle extends Vehicle {
    private gear: number;
    constructor(name: string, speed: number, id: number, gear: number){
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo(): void {
        console.log(`xe đạp: ${this.name}, id: ${this.id}, số bánh: ${this.gear}`);
        this.showSpeed();
    }
}

const bicycle = new Bicycle("xe đạp", 10, 11, 2);
bicycle.speedUp();
bicycle.speedUp();
bicycle.slowDown();
bicycle.showInfo();


