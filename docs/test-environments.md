# 测试环境规范

> 创建日期：2026-09-10

## 1. 环境变量

根测试工程通过环境变量连接测试环境。参考根目录 `.env.example` 创建本地 `.env.test`：

```text
TEST_BASE_URL
TEST_HEALTH_PATH
TEST_STORAGE_STATE
TEST_IGNORE_HTTPS_ERRORS
```

`.env.test`、认证状态和测试报告均不得提交 Git。

## 2. 环境要求

执行跨仓库验收测试前，应确认：

- 前端页面可以访问；
- 网关、认证和目标业务服务已经启动；
- 测试账号属于明确的组织和角色；
- 测试数据与生产数据隔离；
- 写操作产生的数据可以清理；
- 外部系统调用已使用测试端点或安全替身；
- 系统时间、业务日期和会计期间满足用例前置条件。

## 3. 环境安全

- 禁止对生产环境执行自动化写操作。
- 禁止把账号、密码、Token、Cookie 或 `storageState` 放入代码、文档和日志。
- 流程提交、凭证生成、消息发送、文件删除、批量更新等测试必须经过环境确认。
- 测试失败后不得遗留锁定、处理中或重复业务数据。

## 4. 本地运行

安装根测试工程依赖：

```powershell
npm install
npm run test:install-browser
```

创建本地测试配置：

```powershell
Copy-Item .env.example .env.test
```

执行有界面的浏览器冒烟测试：

```powershell
npm run test:e2e:headed
```

只列出测试、不访问环境：

```powershell
npm run test:list
```

## 5. 已登录状态

需要登录后测试时，使用专用测试账号在隔离环境生成 Playwright `storageState`，建议保存到：

```text
tests/.auth/user.json
```

然后在 `.env.test` 中配置：

```text
TEST_STORAGE_STATE=tests/.auth/user.json
```

验证码、短信验证码和第三方单点登录不得通过修改生产代码的方式绕过。
