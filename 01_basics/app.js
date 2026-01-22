"use strict";
// use tsc -init to create a tsconfig.json file with default values
// primitive & reference types--that use brackets
Object.defineProperty(exports, "__esModule", { value: true });
let a = 10;
let arr = [1, 2, "akash"];
let arr1 = [1, 2, 3];
//tuple
let tuple = [1, "akash"]; // order should be maintained
//enum -- enumerations  -- //used most in backends to define such properties under a same name
var UserRoles;
(function (UserRoles) {
    UserRoles["ADMIN"] = "admin";
    UserRoles["USER"] = "user";
})(UserRoles || (UserRoles = {}));
UserRoles.ADMIN;
// Any type -- to avoid type checking || default when you declare a variable but don1t assign a value or a type
let variableName;
//# sourceMappingURL=app.js.map