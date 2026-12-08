# 接口约定

> 文档状态：基于代码扫描生成  
> 生成日期：2026-09-09  
> 说明：本文件先记录现有接口事实，再给出新增接口的推荐约定。推荐约定不代表已有接口已经全部满足。

## 1. 路径前缀

当前代码中主要存在以下路径：

| 前缀 | 用途 |
| --- | --- |
| `/api/...` | 业务、系统管理、流程、租金、档案和外部接口 |
| `/user/...` | 登录、退出、刷新令牌和部分用户操作 |
| `/poserver.zz`、`/posetup.exe`、`/pageoffice.js` | PageOffice 相关资源或代理入口 |

补充说明：前端 `src/utils/request.js` 中保留了 `url.startsWith('/xcom')` 的响应提取分支，会把响应转换为 `ctx.res.data`。当前源码扫描未发现明确启用的 `/xcom/...` Controller 或前端业务调用，因此暂不把 `/xcom` 认定为当前业务接口前缀。它更可能是历史兼容逻辑，或来自未纳入当前源码集合的内部 `xcom` 公共服务。

常见业务前缀包括：

- `/api/rent`
- `/api/customer`
- `/api/archive`
- `/api/taskGuide`
- `/api/contract`
- `/api/rbac`
- `/api/financing`

新增接口应优先使用已有业务域前缀，不要创建同义的新前缀。

## 2. HTTP 方法现状

代码中可观察到的使用倾向：

| 方法 | 常见用途 |
| --- | --- |
| `GET` | 查询、获取详情、运行部分任务 |
| `POST` | 查询条件、创建、计算、导入、流程动作和外部调用 |
| `PUT` | 更新、启用/禁用、密码和状态变更 |
| `DELETE` | 删除用户、Schema 或业务数据 |
| `@RequestMapping` 未指定方法 | 历史接口和文件/页面操作，新增接口不建议继续使用 |

现有代码存在同一类业务同时使用 GET 和 POST 的情况，也存在动作型接口使用 GET 的情况。修改已有接口时必须保持兼容；新增接口应采用语义清晰的 HTTP 方法。

## 3. 参数位置

当前接口混合使用以下参数形式：

- 路径参数：`/{id}`、`/{flowid}`、`/{quotationId}`；
- 查询参数：`collectionName`、`flowType`、`businessType`、分页参数；
- JSON 请求体：`JSONObject`、`Map`、领域对象、列表；
- 文件上传：`MultipartFile`；
- 文件下载或页面渲染：`HttpServletResponse`、`ModelAndView`。

已有接口经常同时使用路径参数、查询参数和 JSON 请求体。新增接口应遵循以下规则：

1. 资源标识放在路径中；
2. 简单过滤条件放在查询参数中；
3. 复杂查询条件使用明确的请求对象；
4. 不要让同一个字段同时出现在路径、查询参数和请求体中；
5. 文件接口明确 `multipart/form-data` 或下载响应，不要伪装成普通 JSON 接口；
6. `collectionName` 等动态数据源参数必须说明允许值和权限边界。

## 4. 返回值现状

当前后端并未统一使用一种返回模型，已观察到：

- 领域对象，例如 `Document`、`RentSchedule`；
- `List<T>`；
- `Page<T>`；
- `Message`；
- `JSONObject`；
- `Map`；
- `void`；
- 文件流；
- `ModelAndView`；
- 部分异常处理返回框架中的 `Response`。

`leasing-rent-common` 中的 `Message` 至少包含：

```text
message
code
response
```

部分业务对象继承 `Message`，因此错误信息可能嵌入业务返回对象，而不是通过 HTTP 4xx/5xx 表示。

前端 `leasing-frontend/src/utils/request.js` 对响应进行特殊处理：

- 大多数 `/api` 接口会提取响应的 `data`；
- `/api/rbac` 和 `/user` 不执行同样的 `data` 提取；
- `/api/param` 有单独的响应处理；
- `/api/webfs`、`/api/fileUpLoad` 和历史 `/xcom` 分支也有特殊处理；
- 401、403、404、5xx 会触发登录或异常页面逻辑。

因此，新增后端接口必须同步检查前端请求拦截器和调用页面，不能只根据 Controller 返回类型决定最终前端拿到的数据结构。

## 5. 错误处理现状

现有代码同时使用：

- `CommonException` 和 `ResponseType`；
- 业务对象中的 `message`；
- 直接返回空对象或空列表；
- 日志记录后返回默认对象；
- `@RestControllerAdvice` 统一处理特定异常。

新增接口推荐：

1. 参数校验失败返回明确的 4xx 或项目统一业务错误；
2. 资源不存在、无权限、重复操作和外部系统失败分别处理；
3. 错误响应中不要泄露 SQL、连接串、令牌、密码或堆栈；
4. 日志保留请求标识和业务主键，但不打印敏感数据；
5. 对导入、计算、流程动作和凭证生成提供可定位的错误信息；
6. 不用返回“空成功对象”掩盖真实失败。

## 6. 关于 XCom

当前 Maven 配置中可以确认以下内部依赖：

- `leasing-xcom-starter`
- `leasing-xcom-taskguide`

它们分别被流程相关模块引用。仅从当前源码无法确认 `XCom` 名称的完整含义、独立服务地址或完整接口清单。新增代码不得因为看到这些依赖就自行创建 `/xcom` 路径；应先查找实际依赖版本的官方内部文档、已编译依赖源码或现有调用方。

## 7. 跨服务调用

跨服务调用主要使用 OpenFeign：

```java
@FeignClient(value = "leasing-rent")
public interface ParamFeign {
}
```

新增 Feign 接口时：

- 服务名必须与注册中心中的服务名一致；
- 路径、HTTP 方法、参数注解和请求体必须与被调 Controller 完全一致；
- 明确超时、重试和失败返回；
- 写操作要考虑幂等；
- 不要通过通用 `Map` 隐藏必填字段；
- 对外部系统调用保留请求和响应审计信息，但脱敏记录。

## 8. 新接口模板

新增接口前先记录：

```markdown
接口名称：
所属服务：
所属业务域：
HTTP 方法：
路径：
认证要求：
权限要求：
路径参数：
查询参数：
请求体：
成功响应：
失败响应：
幂等要求：
事务边界：
调用方：
测试案例：
```

## 9. 兼容性检查清单

- 是否复用了已有路径前缀？
- 是否确认了前端 `request.js` 对该路径的响应提取规则？
- 是否确认了 Feign 调用方？
- 是否确认了 `collectionName`、状态值和业务类型的合法范围？
- 是否覆盖未登录、无权限、参数错误、资源不存在、重复调用和下游失败？
- 是否检查文件下载、导入、异步任务和分页行为？
- 是否检查响应中的敏感字段？
