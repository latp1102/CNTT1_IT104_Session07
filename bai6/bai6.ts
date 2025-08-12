class Account {
    id: number;
    userName: string;
    password: string;
    isLogin: boolean;
    role: string;

    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string){
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    login(userName: string, password: string): void {
        if(this.userName === userName && this.password === password){
            this.isLogin = true;
            console.log("đăng nhập thành công");
        }
    }
    logout():void {
        if(this.isLogin){
            this.isLogin = false;
            console.log("đăng xuất thành công");
        }
    }
}

class userAcc extends Account {
    status: string;
    constructor(id: number, userName: string, password: string, role: string){
        super(id, userName, password, role);
        this.status = "active";
    }
}

class AdminAcc extends Account {
    constructor(id: number, userName: string, password: string){
        super(id, userName, password, false, "Admin");
    }
    banUser(user: userAcc): void {
        user.status = "banned";
        console.log(` người dùng: ${user.userName} đã bị cấm`);
    }
}

const user_1 = new userAcc(1, "Nguyễn A", "123", "user");
const admin = new AdminAcc(2, "Trần B", "123");

console.log(user_1.status);
admin.banUser(user_1);
console.log(user_1.status);



