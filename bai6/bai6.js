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
    function userAcc(id, userName, password, role) {
        var _this = _super.call(this, id, userName, password, role) || this;
        _this.status = "active";
        return _this;
    }
    return userAcc;
}(Account));
var AdminAcc = /** @class */ (function (_super) {
    __extends(AdminAcc, _super);
    function AdminAcc(id, userName, password) {
        return _super.call(this, id, userName, password, false, "Admin") || this;
    }
    AdminAcc.prototype.banUser = function (user) {
        user.status = "banned";
        console.log(" ng\u01B0\u1EDDi d\u00F9ng: ".concat(user.userName, " \u0111\u00E3 b\u1ECB c\u1EA5m"));
    };
    return AdminAcc;
}(Account));
var user_1 = new userAcc(1, "Nguyễn A", "123", "user");
var admin = new AdminAcc(2, "Trần B", "123");
console.log(user_1.status);
admin.banUser(user_1);
console.log(user_1.status);
