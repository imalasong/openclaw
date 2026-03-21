// demo.ts
// 一个带类型的函数
function greet(user) {
  var role = user.isAdmin ? "管理员" : "普通用户";
  return "\u4F60\u597D\uFF0C"
    .concat(user.name, "\uFF08")
    .concat(role, "\uFF0CID: ")
    .concat(user.id, "\uFF09");
}
// 模拟一些数据
var users = [
  { id: 1, name: "Alice", isAdmin: true },
  { id: 2, name: "Bob" },
];
// 主入口
function main() {
  for (var _i = 0, users_1 = users; _i < users_1.length; _i++) {
    var u = users_1[_i];
    console.log(greet(u));
  }
}
// 真正执行
main();
//# 在 openclaw 仓库根目录执行：
