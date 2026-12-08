# 项目身份

## 正式名称

国联资产租赁业务平台

## 英文名称

Guolian Leasing Business Platform

## 工作区名称

```text
guolian-leasing-workspace
```

工作区是多个前后端代码仓库和一套项目文档的统一本地目录。

## 根目录文档仓库名称

```text
guolian-leasing-context
```

根目录 Git 仓库只管理项目文档和 AI 开发上下文，不管理前后端源码。

## 命名边界

以下名称暂时保持不变：

- Maven `artifactId`；
- 前后端子仓库目录；
- 子仓库远程地址；
- 服务注册中心中的服务名；
- API 路径和前端构建包名。

这些名称已经被依赖、构建脚本、部署配置或服务间调用使用，修改需要单独评估。

## 名称使用规则

- 面向业务人员、需求文档和产品说明：使用“国联资产租赁业务平台”。
- 面向开发工作区：使用 `guolian-leasing-workspace`。
- 面向根目录文档仓库：使用 `guolian-leasing-context`。
- 面向具体服务：继续使用现有模块名称，例如 `leasing-rent`、`leasing-flow`。
