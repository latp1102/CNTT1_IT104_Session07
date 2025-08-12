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
    function Account(id, userName, password, isLogin, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    Account.prototype.login = function (userName, password) {
        if (this.userName === userName && this.password === password) {
            this.isLogin = true;
            console.log("đăng nhập thành công");
        }
    };
    Account.prototype.logout = function () {
        if (this.isLogin) {
            this.isLogin = false;
            console.log("đăng xuất thành công");
        }
    };
    return Account;
}());
var userAcc = /** @class */ (function (_super) {
    __extends(userAcc, _super);
    function userAcc(id, userName, password, role, status) {
        var _this = _super.call(this, id, userName, password, role) || this;
        _this.status = status;
        return _this;
    }
    userAcc.prototype.login = function (userName, password) {
        if (this.status === "banned") {
            console.log("tài khoản đã bị khóa");
            return;
        }
        if (this.userName === userName && this.password === password) {
            this.isLogin = true;
            console.log("đăng nhập thành công");
        }
    };
    return userAcc;
}(Account));
var account_1 = new userAcc(1, "Nguyễn A", "123", "user", "active");
var account_2 = new userAcc(2, "Trần C", "456", "user", "banned");
account_1.login("Nguyễn A", "123");
account_1.logout();
account_2.login("Trần C", "456");
