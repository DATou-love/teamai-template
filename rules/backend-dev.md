---
paths:
  - "**/*.java"
  - "**/pom.xml"
---

# 后端开发规则

- 后端主要使用 Java 8、Spring Boot、Spring Cloud、Spring Data JPA、Mongo 相关能力和 MyBatis。
- 各服务通过 Spring Cloud OpenFeign 按服务名互相调用；新增跨服务调用前先搜索已有 Feign 接口。
- 事务管理同时存在关系型数据库事务和 MongoDB 事务。涉及多数据源时必须确认使用的事务管理器，不能只凭方法名判断。
- Controller 层通常位于 `controller` 包，业务逻辑位于 `service` 包，持久化接口位于 `repository` 或 `repository.mapper` 包。
- 不要为了“统一风格”批量改造已有接口返回值、路径、参数名或错误码。现有前端依赖这些兼容行为。
- 新增写操作必须考虑权限、幂等性、事务边界、重复调用和异常回滚。
- 不得把 SQL、数据库连接、令牌、密码、私钥或第三方密钥写入新增代码、日志或文档。
