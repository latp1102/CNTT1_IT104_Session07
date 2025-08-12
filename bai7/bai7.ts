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

class SavingAccount extends Account {
    private interestRate: number;
    constructor(accountNumber: string, balance: number, interestRate: number){
        super(accountNumber, balance, "active");
        this.interestRate = interestRate;
    }
    withdraw(amount: number): void {
        if(amount > 0 && amount <= this.balance){
            this.balance -= amount;
            this.history.push(`rút tiền: ${amount}, số dư: ${this.balance}`);
        } else {
            this.history.push(`rút tiền ko được: ${amount}, số dư: ${this.balance}`);
        }
    }
}

const account1 = new SavingAccount("12345", 100, 0.05);
account1.deposit(50);
account1.withdraw(30);
account1.withdraw(200);
account1.showHistory();