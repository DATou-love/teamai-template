---
name: guolian-test-workflow
description: 为国联资产租赁业务平台设计、执行和复核测试。当需求涉及验收标准、单元测试、接口测试、浏览器自动化、回归验证、测试报告或失败归因时使用。
---

# 国联项目测试工作流

## 目标

从业务目标和验收标准推导测试，选择合适的测试层级，并留下可复查的证据。不要把“代码能编译”或“页面能打开”当作业务正确。

## 自带的跨仓库验收测试工程

本 skill 目录自带一套可运行的 Playwright 验收测试工程（teamai 会把整个 skill 目录投递到每个 AI 工具的 skills 目录）：

```text
SKILL.md              ← 本文件（工作流约束）
tests/api/            ← HTTP 契约测试
tests/e2e/            ← 浏览器端到端测试
tests/support/        ← 共享测试夹具
playwright.config.ts  ← Playwright 配置
package.json          ← 测试工程依赖（@playwright/test、dotenv）
scripts/              ← test-all.ps1 / test-smoke.ps1 运行脚本
.env.example          ← 测试环境变量模板（复制为同目录 .env.test 后填写）
```

### 首次使用

```powershell
cd .claude/skills/guolian-test-workflow
npm install
npm run test:install-browser
Copy-Item .env.example .env.test   # 填写 TEST_BASE_URL 等
npm run test:list
```

### 运行

```powershell
# 冒烟测试（推荐先跑）
.\scripts\test-smoke.ps1 -BaseUrl http://测试环境地址

# 冒烟 + 可见浏览器
.\scripts\test-smoke.ps1 -BaseUrl http://测试环境地址 -Headed

# 全量验收
.\scripts\test-all.ps1 -BaseUrl http://测试环境地址
```

脚本会自动定位 skill 目录、按需安装依赖和浏览器。也可以进入 skill 目录后直接使用 `npm run test:smoke`、`npm run test:e2e`、`npm run test:report` 等命令。

## 工作方式

1. 读取团队规则（rules 中的「测试与验证」）、`docs/testing-strategy.md` 和相关工作项。
2. 提取业务目标、正常场景、异常场景、权限和关键边界。
3. 判断测试应放在具体代码子仓库，还是本 skill 的 `tests/api/`、`tests/e2e/`。
4. 先执行最小相关测试，再扩大到跨仓库验收。
5. 浏览器测试使用 Playwright，并验证用户可观察结果。
6. 失败时检查断言、页面截图、录像、Trace、控制台和网络请求，区分代码缺陷、用例缺陷、数据问题和环境阻塞。
7. 在工作项中记录命令、环境、结果和证据。

## 约束

- 不得读取、提交或输出真实账号、密码、Token、Cookie 和认证状态。
- 不得对生产环境执行写操作。
- 不得绕过验证码、权限或业务校验来让测试通过。
- 不得使用固定等待、无条件重试或放宽断言掩盖失败。
- 不得根据接口名、页面名或字段名编造业务断言。
- 无法自动验证的内容明确列为人工验收。
- `.env.test`、认证状态、测试报告和截图不得提交到 Git。

## 输出

最终报告区分：

- 通过；
- 失败；
- 未执行；
- 环境阻塞；
- 重试后通过但不稳定。
