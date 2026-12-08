---
paths:
  - "leasing-frontend/**"
---

# 前端开发规则

- 前端使用 Umi 2、React 16、Ant Design 3、Dva 及项目已有工具。
- 页面路由主要配置在 `leasing-frontend/config/config.js`，业务接口封装在 `leasing-frontend/src/services`。
- 优先使用 `src/utils/request.js` 发起请求，保持已有 token、refreshToken、Cookie、错误跳转和响应提取行为。
- 新增页面时同时检查路由、菜单、权限、服务层、模型和测试，不要只创建页面文件。
- 不要把后端地址、账号、密码、密钥或环境专属配置硬编码到新增前端代码中。
- 前端同样受 Sonar 扫描考核（ESLint 规则集），新增代码遵守 `leasing-frontend/.eslintrc.js`；特别避免：未使用的变量和 import（no-unused-vars）、`==`/`!=` 松散比较（用 `===`）、`console.log` 残留、空的 catch 块、组件内未清理的定时器和事件监听。
