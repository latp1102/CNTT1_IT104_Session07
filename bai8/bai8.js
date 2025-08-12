var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Account = /** @class */ (function () {
    function Account(accountNumber, balance, status) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = status;
    }
    Account.prototype.deposit = function (amount) {
        this.balance += amount;
        console.log("n\u1EA1p ti\u1EC1n: ".concat(amount, ", s\u1ED1 d\u01B0: ").concat(this.balance));
    };
    Account.prototype.withdraw = function (amount) {
        this.balance -= amount;
        console.log(" r\u00FAt ti\u1EC1n: ".concat(amount, ", s\u1ED1 d\u01B0: ").concat(this.balance));
    };
    Account.prototype.showHistory = function () {
        this.history.forEach(function (item) {
            console.log(item);
        });
    };
    return Account;
}());
var CheckingAccount = /** @class */ (function (_super) {
    __extends(CheckingAccount, _super);
    function CheckingAccount(accountNumber, balance, overdraftLimit) {
        var _this = _super.call(this, accountNumber, balance, "active") || this;
        _this.overdraftLimit = overdraftLimit;
        return _this;
    }
    CheckingAccount.prototype.withdraw = function (amount) {
        var available = this.balance + this.overdraftLimit;
        if (amount > available) {
            this.history.push("r\u00FAt ti\u1EC1n ko \u0111\u01B0\u1EE3c: ".concat(amount, ", s\u1ED1 d\u01B0: ").concat(this.balance));
            return;
        }
        this.balance -= amount;
        this.history.push("r\u00FAt ti\u1EC1n: ".concat(amount, ", s\u1ED1 d\u01B0: ").concat(this.balance));
        console.log("r\u00FAt ti\u1EC1n: ".concat(amount, ", s\u1ED1 d\u01B0: ").concat(this.balance));
    };
    return CheckingAccount;
}(Account));
var checking = new CheckingAccount("12345", 100, 50);
checking.deposit(50);
checking.withdraw(30);
checking.withdraw(200);
checking.showHistory();
