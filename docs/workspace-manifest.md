# 国联资产租赁业务平台工作区清单

> 文档状态：工作区级维护  
> 创建日期：2026-09-09

## 工作区身份

- 产品名称：国联资产租赁业务平台
- 英文名称：Guolian Leasing Business Platform
- 工作区名称：`guolian-leasing-workspace`
- 根目录文档仓库：`guolian-leasing-context`

## 使用说明

当前目录是多个独立代码仓库的统一工作目录。根目录 Git 管理项目文档、AI 开发规则、编辑器工作区配置、项目级 Skill 和跨仓库验收测试，不管理子目录中的前后端源码。

代码变更必须进入对应子仓库处理，并在对应子仓库执行测试、查看 Git 状态和提交。

使用 VS Code 开发时，打开根目录下的 `guolian-leasing-workspace.code-workspace`，不要直接打开整个根目录。该工作区会将文档仓库和各代码仓库作为独立目录加载，使 `Ctrl+P` 能够搜索各子仓库文件。

## 仓库清单

| 仓库目录 | 类型 | 主要职责 | 当前代码依据 |
| --- | --- | --- | --- |
| `base-service-starter` | 基础运行工具 | 基础服务下载和启动脚本、预置运行包 | 目录内批处理脚本和运行包 |
| `sddm-archive` | 后端基础模块 | Schema、Document、档案、文件、参数、会计和数据访问 | Maven 模块、`SddmArchiveApplication` |
| `leasing-core` | 后端公共模块 | 租赁核心公共能力 | Maven 模块 |
| `leasing-rent-common` | 后端公共模块 | 报价、租金、收款、摊销和凭证公共能力 | Maven 模块 |
| `leasing-rent` | 后端服务 | 租金相关服务 | `RentApplication` |
| `leasing-financing` | 后端业务模块 | 融资算法、模型和业务服务 | Maven 模块 |
| `leasing-financing-flow` | 后端流程模块 | 融资流程扩展 | Maven 模块 |
| `leasing-flow` | 后端流程模块 | 通用流程、监听器和特殊处理 | Maven 模块 |
| `leasing-guolianzc-core` | 后端服务 | 国联资产核心业务 | `LeasingBusinessApplication` |
| `leasing-guolianzc-flow` | 后端服务 | 国联资产流程、批处理和任务 | `LeasingFlowApplication` |
| `leasing-frontend` | 前端应用 | Umi/React 企业业务前端 | `package.json`、Umi 配置 |

## 功能开发记录

每个跨仓库功能在 `docs/work-items/` 下建立独立文件，建议使用以下格式：

```text
YYYY-NNN-功能名称.md
```

工作项至少记录：

- 功能目标；
- 涉及仓库；
- 接口契约；
- 数据影响；
- 修改顺序；
- 测试命令；
- 开发开始时的各仓库 commit；
- 联调结果和遗留问题。

模板见 `docs/work-items/TEMPLATE.md`。

## Git 边界

根仓库：

- 管理 `AGENTS.md`；
- 管理 `docs/`；
- 管理根目录 `.gitignore`；
- 管理 `guolian-leasing-workspace.code-workspace`；
- 管理 `.agents/skills/` 下的项目级共享 Skill；
- 管理 `tests/`、`playwright.config.ts`、根目录 `package.json` 和测试辅助脚本；
- 不管理前端和后端源码。

子仓库：

- 管理各自源码；
- 使用各自分支；
- 执行各自测试；
- 独立提交代码。
