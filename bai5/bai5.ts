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
    constructor(id: number, userName: string, password: string, isLogin: string, role: string, status: string){
        super(id, userName, password, role,);
        this.status = status;
    }
    login(userName: string, password: string): void {
        if(this.status === "banned"){
            console.log("tài khoản đã bị khóa");
            return;
        }
        if(this.userName === userName && this.password === password){
            this.isLogin = true;
            console.log("đăng nhập thành công");
        }
    }
}

const account_1 = new userAcc(1, "Nguyễn A", "123", "user", "active");
const account_2 = new userAcc(2, "Trần C", "456", "user", "banned");
account_1.login("Nguyễn A", "123");
account_1.logout();
account_2.login("Trần C", "456");
