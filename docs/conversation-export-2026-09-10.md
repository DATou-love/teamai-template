# 国联资产租赁业务平台开发对话记录

- 导出日期：2026-09-10
- 导出范围：当前可见的用户与助手对话正文
- 说明：未包含系统指令、开发者指令、工具调用细节和内部推理内容。

## 对话记录

### 1. 用户

我想要开展AI原生开发应该怎么做呢。

### 1. 助手

开展 AI 原生开发，建议先把它理解成两件事：

1. 用 AI 改造研发流程：让 AI 参与需求分析、编码、测试、排错和文档维护。
2. 构建 AI 原生产品：产品的核心流程由模型理解任务、调用工具、获取上下文并完成工作，而不是简单增加一个聊天窗口。

推荐路线：

- 先选一个具体、可验证的业务场景；
- 先做固定工作流，再逐步引入 Agent；
- 把系统拆成模型、工具、知识、状态、权限和评测等层；
- 让模型通过受控工具完成动作，而不只是回答问题；
- 从第一天开始建立真实案例评测集；
- 先做 30 天小范围实践，再逐步扩大范围。

核心原则是：

```text
人负责目标、约束和取舍；
模型负责理解非结构化信息和概率推理；
代码负责权限、业务规则、数据一致性和高风险操作。
```

### 2. 用户

我想用AI原生的方式去写代码。

### 2. 助手

AI 原生写代码不是只让 AI 补几行代码，而是改造整个开发流程：

```text
需求说明
 -> AI 分析项目
 -> AI 输出计划
 -> 小步修改
 -> 自动测试
 -> AI 代码审查
 -> 人工确认
 -> 提交代码
```

推荐做法：

1. 先让 AI 阅读项目结构和现有规范；
2. 把需求转化为明确的验收标准；
3. 让 AI 先输出实施计划，再修改代码；
4. 每次只完成一个小目标；
5. 修改后立即运行测试、构建并检查 Git diff；
6. 把项目规则写入 `AGENTS.md`；
7. 使用架构文档、业务规则、接口约定和决策记录作为长期上下文。

推荐提示词结构：

```text
我要实现以下需求：

【需求】
...

【限制】
- 不修改无关文件
- 遵循现有项目规范
- 优先复用已有实现
- 不改变现有接口行为

【验收标准】
- ...

请按以下顺序执行：
1. 阅读相关代码并分析现状
2. 输出实施方案
3. 等待确认后修改代码
4. 运行相关测试
5. 检查 git diff
6. 总结修改内容、测试结果和遗留风险
```

### 3. 用户

现在系统中没有 `AGENTS.md`、`docs/architecture.md`、`docs/business-rules.md`、`docs/api-conventions.md`、`docs/decisions/` 这些内容，你先帮我生成下吧。

### 3. 助手

读取项目结构后确认：

- 当前目录是多个独立代码仓库的父目录；
- 包含多个 Maven 后端模块和一个 Umi/React 前端模块；
- 根目录本身不是统一 Git 仓库；
- 后端使用 Spring Boot、Spring Cloud、Feign、Nacos、JPA、MyBatis 和 Mongo 相关能力；
- 接口返回值和业务规则存在历史兼容写法。

随后生成了：

- `AGENTS.md`
- `docs/architecture.md`
- `docs/business-rules.md`
- `docs/api-conventions.md`
- `docs/decisions/README.md`
- `docs/decisions/0001-documentation-baseline.md`

文档中特别区分了已从代码确认的信息和仍待业务确认的信息，并完成了路径引用及敏感信息扫描。

### 4. 用户

你说我是怎么个开发模式好呢，在根目录初始化一个git仓库也不太好，根目录的git仓库我只想管理这些文档，不想管理前后端的代码，但是呢又必须把前后端代码放在一个目录中，方便功能的开发，你有什么好的想法

### 4. 助手

建议采用“文档总仓库 + 代码子仓库 + 统一工作目录”的模式：

```text
source/
├── .git/                         # 只管理文档
├── .gitignore
├── AGENTS.md
├── docs/
├── leasing-frontend/.git/        # 前端独立仓库
├── leasing-rent/.git/            # 后端独立仓库
└── 其他子仓库/
```

根目录 `.gitignore` 使用白名单策略：

```gitignore
/*
!/.gitignore
!/AGENTS.md
!/docs/
!/docs/**
```

跨仓库功能通过 `docs/work-items/` 管理，代码仍由各自仓库管理。各代码仓库可以使用同名功能分支，但分别提交、测试和合并。

推荐开发顺序：

```text
创建工作项
 -> 明确涉及仓库
 -> 分析现有实现
 -> 确认接口契约
 -> 修改后端
 -> 修改调用方
 -> 修改前端
 -> 分别测试
 -> 更新文档
 -> 分别提交
```

### 5. 用户

帮我创建下吧。

### 5. 助手

完成了以下工作：

- 初始化根目录 Git 仓库；
- 创建 `.gitignore`，只允许根文档文件进入根仓库；
- 创建 `docs/workspace-manifest.md`；
- 创建 `docs/work-items/README.md`；
- 创建 `docs/work-items/TEMPLATE.md`；
- 更新 `AGENTS.md` 的 Git 管理规则；
- 创建初始提交：

```text
6b8a194 docs: initialize workspace documentation repository
```

验证确认：

- 根仓库只跟踪文档；
- 前后端代码仍由子仓库管理；
- 各子仓库没有被根仓库加入。

### 6. 用户

这个项目你觉得起个什么名字比较好

### 6. 助手

建议使用：

```text
产品名称：国联资产租赁业务平台
英文名称：Guolian Leasing Business Platform
工作区名称：guolian-leasing-workspace
文档仓库名称：guolian-leasing-context
```

现有 Maven artifactId、子仓库目录、服务注册名和 API 路径暂时不改，避免影响依赖、构建脚本和部署配置。

### 7. 用户

可以改下吧

### 7. 助手

完成了项目命名统一：

- 新增 `docs/project-identity.md`；
- 更新 `AGENTS.md`；
- 更新 `docs/architecture.md`；
- 更新 `docs/workspace-manifest.md`；
- 新增 `docs/decisions/0002-project-naming.md`；
- 提交：

```text
7d820c8 docs: standardize project naming
```

### 8. 用户

文档仓库名称在哪看

### 8. 助手

检查发现根目录 Git 尚未配置远程仓库：

```text
本地文档仓库约定名称：guolian-leasing-context
远程仓库：尚未创建或尚未配置
```

真正的远程仓库名称和地址需要通过 GitLab、GitHub 或公司 Git 平台创建后，再通过以下命令查看：

```powershell
git remote -v
git config --get remote.origin.url
```

### 9. 用户

是不是得把当前文件夹改个名字，然后push到远程仓库上去

### 9. 助手

不需要修改当前文件夹名称。

```text
本地文件夹：source
本地工作区概念名：guolian-leasing-workspace
远程文档仓库名：guolian-leasing-context
```

Git 推送不要求本地目录名和远程仓库名一致。只需要在 GitLab 创建远程仓库，然后执行：

```powershell
git remote add origin <远程仓库地址>
git push -u origin main
```

### 10. 用户

我在gitlab创建仓库了 `http://10.71.35.5:30080/integrated_platform/guolian-leasing-context`

### 10. 助手

完成了远程仓库配置和推送：

```text
origin: http://10.71.35.5:30080/integrated_platform/guolian-leasing-context
分支：main
最新提交：7d820c8
状态：本地与远程一致
```

根目录远程仓库只包含：

```text
AGENTS.md
.gitignore
docs/
```

前后端代码没有被加入或推送。

### 11. 用户

我看 AGENTS.md 中提到了一个本地绝对路径，这是我本地的目录不应该提交上去。

### 11. 助手

确认问题后移除了文档中的本地绝对路径：

- `AGENTS.md`
- `docs/architecture.md`

替换为“当前工作区根目录”等通用描述，并完成提交和推送：

```text
a33ae71 docs: remove local filesystem paths
```

扫描确认没有残留 Windows 或 Unix 本地绝对路径。

### 12. 用户

我看接口约定文档中有个 xcom 前缀，这是啥呀

### 12. 助手

追踪代码后发现：

1. 前端 `src/utils/request.js` 中存在：

```javascript
if (ctx.req.url.startsWith('/xcom')) {
  let code = ctx.res.code
  ctx.res = ctx.res.data
}
```

2. 多个流程模块的 Maven 依赖中存在：

```xml
<artifactId>leasing-xcom-starter</artifactId>
<artifactId>leasing-xcom-taskguide</artifactId>
```

因此推断 `xcom` 可能是内部公共组件或流程扩展组件。但进一步扫描后没有发现明确启用的 `/xcom/...` Controller 或业务调用。

更准确的结论是：

> `xcom` 是代码中出现的内部公共依赖名称，前端保留了对 `/xcom` 响应格式的历史兼容处理，但当前源码不足以证明 `/xcom` 是正在使用的业务接口前缀。

### 13. 用户

你先不用去改，先告诉我你为什么会添加 xcom 这个内容。

### 13. 助手

说明了添加 `xcom` 的依据：

- 前端请求工具中存在 `/xcom` 响应处理分支；
- Maven 配置中存在 `leasing-xcom-starter` 和 `leasing-xcom-taskguide`；
- 代码扫描未发现明确的 `/xcom` Controller、业务调用、服务地址或完整定义。

同时说明：当时把它写成“当前接口前缀”是过度推断。修正已经在本地提交，但当时尚未推送。

### 14. 用户

好的明白了，再改下吧

### 14. 助手

完成并推送了 `xcom` 文档修正：

```text
f35ffe3 docs: clarify xcom compatibility behavior
```

文档现在明确：

- `xcom` 不是当前已确认的业务接口前缀；
- 前端只是保留历史响应兼容逻辑；
- `leasing-xcom-starter` 和 `leasing-xcom-taskguide` 是内部公共依赖；
- 新功能不得仅凭依赖名称自行创建 `/xcom` 接口。

### 15. 用户

为啥我现在用 vscode 打开当前 source 项目，使用 ctrl+p 搜索某个子项目中的文件检索不到呢

### 15. 助手

主要原因是根目录 `.gitignore` 中的：

```gitignore
/*
```

这会忽略根目录下所有一级子目录，包括前端和后端子项目。VS Code 的搜索和索引会参考忽略规则，因此从根目录打开时可能检索不到子项目文件。

推荐使用 VS Code 多根工作区，将根文档目录和所有子仓库分别加入工作区。这样：

- 根 Git 仍只管理文档；
- 子仓库仍保持独立 Git；
- VS Code 可以在一个窗口中搜索所有代码；
- `Ctrl+P` 可以搜索子项目文件。

### 16. 用户

你说的这个最适合的方案 AGENTS.md 以及 `/docs` 怎么托管呢

### 16. 助手

说明了托管关系：

```text
guolian-leasing-context
├── AGENTS.md
├── docs/
├── .gitignore
└── guolian-leasing-workspace.code-workspace

各子仓库
├── leasing-frontend/.git
├── leasing-rent/.git
├── leasing-core/.git
└── 其他子仓库/.git
```

其中：

- `AGENTS.md`、`docs/` 和 `.code-workspace` 由根目录文档仓库托管；
- 前后端代码继续由各自子仓库托管；
- 不需要复制文档到每个子仓库；
- 不需要合并 Git 仓库。

### 17. 用户

没懂啥意思

### 17. 助手

进一步简化说明：

> Git 仍然各管各的，只用一个 VS Code 工作区文件把它们统一打开。

不需要移动文件、修改目录名或合并 Git。只需要打开：

```text
guolian-leasing-workspace.code-workspace
```

### 18. 用户

你实现下，我看看

### 18. 助手

完成了 VS Code 多根工作区配置：

- 新增 `guolian-leasing-workspace.code-workspace`；
- 加入项目文档和 11 个独立子仓库；
- 更新 `.gitignore`，允许根仓库跟踪工作区文件；
- 更新 `docs/workspace-manifest.md`；
- 验证所有工作区路径存在；
- 验证前后端源码仍被根仓库忽略；
- 提交并推送：

```text
df0e468 chore: add vscode multi-root workspace
```

打开方式：

1. 用 VS Code 打开该 `.code-workspace` 文件；
2. 使用 `Ctrl+P` 搜索各子项目文件。

### 19. 用户

可以了效果还挺好

### 19. 助手

确认当前工作区结构已经清晰：

- 根仓库管理 `AGENTS.md`、`docs/` 和工作区配置；
- 前后端代码由各自子仓库管理；
- VS Code 在同一个窗口中展示和搜索全部子项目；
- Git 提交边界保持独立。

### 20. 用户

跟仓库是不是还得添加一些额外的文件夹，现在只有 docs，其他的还需要添加嘛，比如说 skill 啥的。

### 20. 助手

建议不要为了完整而创建大量空目录。当前根仓库已经足够，推荐后续按需考虑：

- `scripts/`：工作区状态检查、创建工作项等辅助脚本；
- `docs/templates/`：模板较多时再整理；
- `.gitlab-ci.yml`：需要自动检查文档时再添加；
- `.agents/skills/`：只有形成稳定的项目专属流程后再添加；
- 个人安装的 Skill 不建议提交到项目仓库。

### 21. 用户

另外，当前 `AGENTS.md` 中写着根仓库只管理 `AGENTS.md`、`.gitignore` 和 `docs/`，但实际上已经管理了 `.code-workspace` 文件。这个描述后续应该补上吧。

### 21. 助手

同意并准备将 `guolian-leasing-workspace.code-workspace` 补充到 `AGENTS.md` 的根仓库管理范围。

### 22. 用户

这个补上吧。

### 22. 助手

完成了 `AGENTS.md` 修改：

```text
根目录 Git 只管理 AGENTS.md、.gitignore、docs/ 和 guolian-leasing-workspace.code-workspace
```

提交：

```text
a247c81 docs: include vscode workspace in root scope
```

首次推送因网络连接失败，之后重新推送成功，且本地与远程分支一致。

### 23. 用户

我觉得 skill 的目录也先创建起来吧，可以先空着

### 23. 助手

完成了项目级 Skill 目录初始化：

```text
.agents/
└── skills/
    └── .gitkeep
```

同步更新：

- `.gitignore`；
- `AGENTS.md`；
- `docs/workspace-manifest.md`。

提交并推送：

```text
65d4df6 chore: initialize project skills directory
```

### 24. 用户

（用户重新提供了完整的 `AGENTS.md` 规则，并声明其替换之前的 AGENTS.md 指令。原消息中的本地路径已脱敏。）

### 24. 助手

已按新的项目级规则继续工作。当前规则重点包括：

- 所有文章类输入输出使用中文；
- 根目录是多个独立 Git 仓库的父目录；
- 根仓库只管理文档、工作区配置和 `.agents/skills/`；
- 代码修改前要读取相关模块结构；
- 不得猜测业务规则；
- 前后端代码继续由各自子仓库管理。

### 25. 用户

可以了效果还挺好

### 25. 助手

确认当前工作区方案已经完成：

- 根仓库管理项目上下文；
- 子仓库管理具体代码；
- VS Code 多根工作区统一展示和搜索；
- Git 管理边界清晰。

### 26. 用户

导出当前对话内容到一个文件中。

### 26. 助手

正在将当前可见对话导出为 Markdown 文件，保存到根文档仓库的 `docs/` 目录中。不包含系统指令、开发者指令、工具调用细节和内部推理内容。
