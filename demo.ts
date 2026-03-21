// demo.ts

// 定义一个类型
type User = {
  id: number;
  name: string;
  isAdmin?: boolean; // 可选字段
};

// 一个带类型的函数
function greet(user: User): string {
  const role = user.isAdmin ? "管理员" : "普通用户";
  return `你好，${user.name}（${role}，ID: ${user.id}）`;
}

// 模拟一些数据
const users: User[] = [
  { id: 1, name: "Alice", isAdmin: true },
  { id: 2, name: "Bob" },
];

// 主入口
function main(): void {
  for (const u of users) {
    console.log(greet(u));
  }
}

// 真正执行
main();

//# 在 openclaw 仓库根目录执行：
