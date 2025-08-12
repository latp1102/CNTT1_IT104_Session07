class Account {
    accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: string;
    constructor(accountNumber: string, balance: number, status: string ){
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = status;
    }
    deposit(amount: number): void {
        this.balance += amount;
        console.log(`nạp tiền: ${amount}, số dư: ${this.balance}`);
    }
    withdraw(amount: number): void {
        this.balance -= amount;
        console.log(` rút tiền: ${amount}, số dư: ${this.balance}`);
    }
    showHistory(): void {
        this.history.forEach(item => {
            console.log(item);
        });
    }
}
class CheckingAccount extends Account {
    overdraftLimit: number;
    constructor(accountNumber: string, balance: number, overdraftLimit: number){
        super(accountNumber, balance, "active");
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(amount: number): void {
        const available = this.balance + this.overdraftLimit;

        if (amount > available) {
            this.history.push(`rút tiền ko được: ${amount}, số dư: ${this.balance}`);
            return;
        }
        this.balance -= amount;
        this.history.push(`rút tiền: ${amount}, số dư: ${this.balance}`);
        console.log(`rút tiền: ${amount}, số dư: ${this.balance}`);
    }
}

const checking = new CheckingAccount("12345", 100, 50);
checking.deposit(50);
checking.withdraw(30);
checking.withdraw(200);
checking.showHistory();