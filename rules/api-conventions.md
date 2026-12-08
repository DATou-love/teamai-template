# 接口规则

- 现有接口主要使用 `/api/...`，登录及部分认证接口使用 `/user/...`。
- 项目存在直接返回对象、列表、分页对象、`Message`、`JSONObject`、`Map`、文件流和统一 `Response` 等多种返回形式。
- 新接口必须先找到同一模块和相邻业务的现有约定，再决定返回结构。
- `collectionName`、`id`、`flowid`、`quotationId` 等参数的语义必须通过调用方和服务实现确认，不得只根据字段名称推断。
- 具体兼容规则见 `docs/api-conventions.md`。
