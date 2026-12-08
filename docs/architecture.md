# 国联资产租赁业务平台架构说明

> 文档状态：基于代码扫描生成  
> 生成日期：2026-09-09  
> 产品名称：国联资产租赁业务平台
> 工作区名称：`guolian-leasing-workspace`
> 适用范围：当前工作区根目录

## 1. 总体说明

当前目录是一个源码集合，不是统一构建工程，也不是统一 Git 仓库。根目录下包含多个独立 Git 仓库，后端以多个 Maven 模块拆分，前端单独使用 Umi/React 构建。

从启动类、依赖和 Feign 接口可以确认，系统采用以下基本形态：

```text
浏览器
  -> leasing-frontend
      -> 网关或后端服务
          -> leasing-guolianzc-core
          -> leasing-guolianzc-flow
          -> leasing-rent
          -> leasing-flow
          -> 其他基础或外部服务
```

上图表示代码中的主要服务调用方向，不代表完整生产部署拓扑。网关、认证、注册中心和部分外部服务的完整源码或运行配置不在当前目录中。

## 2. 模块清单

| 模块 | Maven 坐标或类型 | 代码中可确认的职责 |
| --- | --- | --- |
| `base-service-starter` | `base-service-starter:0.0.2-SNAPSHOT` | 提供下载和启动基础服务的批处理脚本，并包含预置运行包目录 |
| `sddm-archive` | `sddm-archive:0.0.2-rdbms-POI5` | Schema、Document、档案、文件、参数、会计和关系型数据库执行能力 |
| `leasing-core` | `leasing-core:0.0.2-rdbms-SNAPSHOT` | 依赖 `sddm-archive` 的租赁核心公共模块 |
| `leasing-rent-common` | `leasing-rent-common:0.0.2-rdbms-zjzl-SNAPSHOT` | 租金、报价、摊销、收款、逾期、凭证等公共业务能力 |
| `leasing-rent` | `leasing-rent:0.0.2-rdbms-SNAPSHOT` | 独立租金服务，启动类为 `com.cvicse.rent.RentApplication` |
| `leasing-financing` | `leasing-financing:0.0.2-rdbms-zjzl-SNAPSHOT` | 融资算法、融资领域模型、服务和处理逻辑 |
| `leasing-financing-flow` | `leasing-financing-flow:0.0.2-rdbms-zjzl-SNAPSHOT` | 融资流程扩展，依赖融资模块和流程基础能力 |
| `leasing-flow` | `leasing-flow:0.0.2-rdbms-SNAPSHOT` | 通用流程模块，包含流程服务、监听器和特殊处理 |
| `leasing-guolianzc-core` | `leasing-guolianzc-core:0.0.2-rdbms-SNAPSHOT` | 国联资产业务核心服务，启动类为 `com.cvicse.leasing.LeasingBusinessApplication` |
| `leasing-guolianzc-flow` | `leasing-guolianzc-flow:0.0.2-rdbms-SNAPSHOT` | 国联资产流程服务，启动类为 `com.cvicse.leasing.flow.LeasingFlowApplication` |
| `leasing-frontend` | 前端包 `contract-editor:1.0.0`，Maven 静态包为 `leasing-frontend-client:1.0.5-pre-SNAPSHOT` | Umi/React 企业业务前端 |

## 3. 启动入口

代码中带有可用 `main` 方法和 `@SpringBootApplication` 的主要入口包括：

| 服务 | 启动类 |
| --- | --- |
| 租金服务 | `leasing-rent/src/main/java/com/cvicse/rent/RentApplication.java` |
| 国联资产核心服务 | `leasing-guolianzc-core/src/main/java/com/cvicse/leasing/LeasingBusinessApplication.java` |
| 国联资产流程服务 | `leasing-guolianzc-flow/src/main/java/com/cvicse/leasing/flow/LeasingFlowApplication.java` |
| 档案基础服务 | `sddm-archive/src/main/java/com/cvicse/leasing/SddmArchiveApplication.java` |
| 静态前端服务 | `leasing-frontend/src/main/java/com/example/demo/LeasingStaticApplication.java` |

`leasing-core` 和 `leasing-flow` 中也存在历史启动类，但其 `@SpringBootApplication` 或 `main` 代码目前被注释，不能直接作为当前可运行服务入口使用。

## 4. 后端分层和调用

### 4.1 典型分层

后端目录普遍采用以下分层：

```text
controller
  -> service
      -> repository / repository.mapper
          -> JPA / MyBatis / Mongo / RDBMS 执行器
```

部分模块还包含以下扩展层：

- `feign`：跨服务 HTTP 调用；
- `config`：事务、数据源和框架配置；
- `jobhandler`：批处理或定时任务；
- `javacard`、`specialProcess`：流程节点和特殊业务处理；
- `domain`、`model`、`entity`：请求模型、业务模型和持久化模型。

### 4.2 服务间调用

代码中使用 `@FeignClient` 按服务名调用其他服务，已确认的服务名包括：

- `leasing-rent`
- `leasing-flow`
- `leasing-core`

代表性调用接口位于：

- `leasing-rent-common/src/main/java/com/cvicse/leasing/feign/ParamFeign.java`
- `leasing-guolianzc-core/src/main/java/com/cvicse/leasing/feign/HuiTongRentFeign.java`
- `leasing-guolianzc-flow/src/main/java/com/cvicse/leasing/feign/RentFeign.java`
- `sddm-archive/src/main/java/com/cvicse/leasing/feign/FlowFeign.java`

多个服务启用了 Nacos 服务发现/配置依赖和 Feign 客户端。具体地址由各模块的 `bootstrap.yml`、`application*.yml` 和运行环境决定。

## 5. 数据和事务

代码中同时出现以下数据访问方式：

- Spring Data JPA 和关系型数据库实体；
- MyBatis Mapper；
- MongoDB Document、Template 或 Repository；
- `sddm-archive` 中针对 MySQL、达梦、Oracle、SQL Server 的 RDBMS 执行器；
- 文件、Excel、Word、PDF 和 PageOffice 相关处理。

`leasing-rent` 和 `leasing-guolianzc-core` 中存在事务配置，定义了：

- 默认关系型数据库事务管理器 `JpaTransactionManager`；
- MongoDB 事务管理器 `MongoTransactionManager`；
- 使用 `@Transactional(value = "mongoTransactionManager", ...)` 指定 Mongo 事务的业务方法。

因此，新增或修改跨数据库业务时，必须明确事务管理器和失败回滚边界。不能假设一个 Spring 事务会自动覆盖所有数据源。

## 6. 前端结构

`leasing-frontend` 使用：

- Umi 2；
- React 16；
- Ant Design 3；
- Dva；
- `umi-request` 和项目封装的 `src/utils/request.js`；
- JavaScript/JSX 为主，包含少量 TypeScript 配置和依赖。

前端主要目录包括：

```text
src/
  components/   公共组件
  layouts/      页面布局
  models/       Dva 状态模型
  pages/        页面
  services/     后端接口封装
  utils/        请求、权限、缓存、导入导出等工具
config/
  config.js     路由、插件、代理和构建配置
```

前端开发代理配置中按路径区分普通 API、用户认证、报表、任务和 PageOffice 等后端入口。开发环境地址来自 `config/leasingSettings.js`，其中存在环境专属配置，新增文档不得复制其中的密钥、密码或私密地址。

## 7. 已知边界和风险

以下事项已从代码结构确认，后续开发需要特别注意：

1. 根目录没有统一 `pom.xml`、`package.json` 或统一测试入口，不能在根目录直接假设存在全局构建命令。
2. 各子模块版本和父 POM 版本存在差异，部分依赖来自外部或私有 Maven 仓库。
3. 接口返回结构并不统一，前端对不同 URL 前缀有专门的响应提取逻辑。
4. 部分历史类、接口和注释代码仍保留在源码中，不能仅根据文件存在判断其处于启用状态。
5. 前端配置中发现了环境配置和敏感配置混杂的现象。后续应逐步迁移到环境变量或安全配置中心，并避免新增同类问题。
