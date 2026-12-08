# 国联资产租赁业务平台

英文名称：Guolian Leasing Business Platform

本仓库是国联资产租赁业务平台的**项目上下文与跨仓库协作仓库**，不是前后端源码的统一代码仓库。

## 一、项目背景

当前系统由多个独立的前后端 Git 仓库组成：

- 后端按租赁核心、租金、融资、流程、档案和国联资产等职责拆分；
- 前端单独维护，使用 Umi、React、Ant Design 和 Dva；
- 不同服务之间通过 Spring Cloud、OpenFeign、Nacos 等能力协作；
- 业务代码中同时存在关系型数据库、MongoDB、MyBatis、JPA、流程、文件、凭证和外部接口等复杂边界。

这些代码仓库需要放在同一个本地工作目录中，便于跨模块分析和联调，但不适合把所有源码合并到一个 Git 仓库中。合并会模糊模块边界，也会影响现有依赖、分支、发布和部署流程。

## 二、为什么建立本仓库

本仓库的核心目的，是为团队建立一套统一的 AI 原生开发上下文和协作约束。

传统方式通常是：

```text
开发人员指定文件或接口
  -> AI 直接生成代码
  -> 人工检查局部结果
```

这种方式容易导致：

- 没有先确认业务目标就开始修改代码；
- 把开发人员猜测的模块边界当成事实；
- 重复实现已有能力；
- 忽略跨仓库调用、权限、事务和数据影响；
- 只验证代码能编译，没有验证业务结果；
- 需求、代码、测试和验收之间缺少可追踪关系。

本方案希望建立以下协作方式：

```text
开发人员描述业务目标和期望结果
  -> AI 阅读项目上下文并探索现有代码
  -> AI 识别涉及的仓库、调用链和影响范围
  -> AI 提出方案、风险和验收方式
  -> 团队确认方案
  -> AI 小步实现并执行测试
  -> 根据测试证据修正问题
  -> 各代码仓库独立提交
```

AI 不是简单的代码生成器，而是参与需求理解、方案分析、实现、测试和审查的开发协作者。开发人员仍然负责业务目标、优先级、约束、验收和最终决策。

## 三、仓库职责

根目录文档仓库的远程名称为：

```text
guolian-leasing-context
```

根仓库是 teamai 团队 harness 仓库，管理：

- `README.md`：项目背景和整体使用说明；
- `AGENTS.md`：团队级 AI 原生协作规则（指针，指向 `claudemd/team.md`）；
- `claudemd/`：核心 AI 开发规则（teamai 分发为每个工具的共享指令）；
- `rules/`：开发细则规则（Sonar、后端、前端、接口、测试、Git，按触发条件加载）；
- `skills/`：可复用工作流，其中 `guolian-test-workflow` 自带完整的跨仓库验收测试工程；
- `env/`：测试环境变量（teamai 自动注入成员环境）；
- `docs/`：架构、业务规则、接口约定、工作项和决策记录；
- `guolian-leasing-workspace.code-workspace`：VS Code 多根工作区配置。

前后端代码继续由各自子仓库管理：

```text
base-service-starter
sddm-archive
leasing-core
leasing-rent-common
leasing-rent
leasing-financing
leasing-financing-flow
leasing-flow
leasing-guolianzc-core
leasing-guolianzc-flow
leasing-frontend
```

根仓库不会管理这些子仓库中的源码，也不会替代它们的分支、测试和提交历史。

## 四、如何使用

### 1. 打开统一开发工作区

使用 VS Code 打开：

```text
guolian-leasing-workspace.code-workspace
```

该配置会把项目文档和各个代码子仓库作为独立目录加载，使开发人员可以在一个窗口中搜索、阅读和协作，同时保持各仓库的 Git 边界。

### 2. 开始一个功能

先在以下目录创建跨仓库工作项：

```text
docs/work-items/
```

使用模板：

```text
docs/work-items/TEMPLATE.md
```

工作项应记录：

- 业务目标；
- 当前问题；
- 期望结果；
- 验收标准；
- 涉及仓库；
- 接口和数据影响；
- 权限、事务和幂等要求；
- 测试命令和验证结果；
- 各子仓库的开发基线与提交记录。

### 3. 向 AI 提出需求

优先描述业务目标，不要一开始就把实现方式当成需求：

```text
【业务目标】
业务人员需要按合同查看完整租金计划。

【期望结果】
能够查看租金明细、现金流和收益信息。

【验收标准】
- 合同存在时显示完整租金计划；
- 合同不存在时给出明确提示；
- 无权限用户不能查看；
- 不改变现有租金计算结果。

请先分析现有系统是否已有相关能力，确认涉及哪些仓库和调用链，
再提出最小修改方案。
```

以下内容可以作为线索，但不能替代业务目标：

```text
请在 leasing-rent 新增一个查询接口。
```

如果需求表达偏向直接指定文件、接口或技术实现，AI 应先给出偏离提醒，再将其作为实现线索继续分析；涉及高风险业务或信息不足时，应要求补充验收标准和业务规则。

### 4. 执行和提交

推荐顺序：

```text
分析目标
  -> 确认方案
  -> 修改最小范围代码
  -> 运行模块测试
  -> 运行接口或浏览器验收测试
  -> 检查 git diff
  -> 更新工作项和文档
  -> 各子仓库独立提交
```

每个代码子仓库单独执行：

```powershell
git -C <模块目录> status --short
```

根目录只提交项目上下文、测试能力和协作文档。

## 五、测试体系

测试按照风险分层：

| 测试层级 | 位置 | 作用 |
| --- | --- | --- |
| 单元测试 | 各代码子仓库 | 验证计算、状态、校验、Service 和工具函数 |
| 模块测试 | 各代码子仓库 | 验证 Controller、Service、Mapper 和局部集成 |
| 接口测试 | `guolian-test-workflow` skill 内 `tests/api/` | 验证 HTTP 契约、权限、错误响应和跨服务调用 |
| 浏览器测试 | `guolian-test-workflow` skill 内 `tests/e2e/` | 验证真实用户操作和页面可观察结果 |
| 人工验收 | 工作项 | 验证复杂视觉、报表和无法稳定自动化的业务判断 |

跨仓库验收测试工程随 `guolian-test-workflow` skill 由 teamai 分发到每个成员工作区的 `.claude/skills/guolian-test-workflow/`（及各 AI 工具对应 skills 目录），在 skill 目录内运行：

```powershell
cd .claude/skills/guolian-test-workflow
npm install
npm run test:install-browser
Copy-Item .env.example .env.test   # 填写 TEST_BASE_URL 等
npm run test:list                  # 测试发现检查
npm run test:smoke                 # 冒烟测试
```

或使用脚本（自动按需安装依赖）：

```powershell
.\scripts\test-smoke.ps1 -BaseUrl http://测试环境地址 -Headed
.\scripts\test-all.ps1  -BaseUrl http://测试环境地址
```

测试环境变量由 teamai 的 `env/env.yaml` 自动注入（TEST_BASE_URL 等），也可用 `.env.test` 覆盖。

测试账号、密码、令牌、认证状态、测试报告和截图不得提交到 Git。浏览器测试失败时，应分析截图、录像、Trace、控制台和网络请求，并区分代码缺陷、测试缺陷、数据问题和环境阻塞。

详细规则见：

- `docs/testing-strategy.md`
- `docs/test-environments.md`
- `skills/guolian-test-workflow/SKILL.md`

## 六、重要文档导航

| 文档 | 用途 |
| --- | --- |
| `AGENTS.md` | AI 和团队成员必须遵守的项目级协作规则 |
| `docs/project-identity.md` | 项目、工作区和文档仓库命名 |
| `docs/architecture.md` | 当前代码确认的系统结构 |
| `docs/business-rules.md` | 业务域索引和待确认规则 |
| `docs/api-conventions.md` | 接口现状、兼容行为和新增接口建议 |
| `docs/workspace-manifest.md` | 子仓库清单和工作区边界 |
| `docs/work-items/` | 跨仓库功能开发记录 |
| `docs/decisions/` | 架构、兼容性和协作决策 |
| `skills/` | 可复用开发和测试工作流（含跨仓库验收测试工程） |

## 七、基本原则

1. 先说清楚要解决什么问题，再讨论修改什么代码。
2. AI 必须阅读现有上下文，不能只根据文件名或接口名猜测。
3. 成员指定的模块、文件和技术方案默认是线索，不是未经验证的最终方案。
4. 业务规则不明确时不猜测，记录待确认事项。
5. 代码、测试、文档和验收结果必须能够相互追踪。
6. 高风险写操作必须使用隔离测试环境和可清理数据。
7. 根仓库管理协作上下文，子仓库管理具体代码。
