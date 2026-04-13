# 医疗问答系统前端 - 改进说明

## 📋 改进概述

本次改进基于后端API文档 `API_DOCUMENTATION.md`，对前端框架和代码进行了全面优化，提升了系统的规范性、安全性和用户体验。

## ✨ 主要改进内容

### 1. **统一的API封装层** (`src/api/index.js`)

创建了统一的API接口封装模块，包含：

#### 医疗问答模块
- `askQuestion(question)` - 智能医疗问答

#### 知识图谱模块
- `getGraphData(ill)` - 获取知识图谱数据
- `getDiseaseInfo(ill)` - 获取疾病详细信息
- `getAnalysisData()` - 获取统计分析数据

#### 用户管理模块
- `register(userData)` - 用户注册
- `login(credentials)` - 用户登录
- `adminLogin(credentials)` - 管理员登录
- `getUsers()` - 获取所有用户
- `addUser(userData)` - 添加用户
- `updateUser(userData)` - 更新用户信息
- `deleteUser(userId)` - 删除用户
- `logout()` - 登出
- `isLoggedIn()` - 检查登录状态
- `isAdmin()` - 检查管理员权限

**优势：**
- 统一的接口调用方式
- 自动处理响应格式
- 集中管理API端点
- 便于维护和扩展

### 2. **JWT Token认证机制** (`src/main.js`)

在 `main.js` 中添加了axios拦截器：

#### 请求拦截器
```javascript
// 自动在所有请求头中添加JWT Token
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`
  }
  return config
})
```

#### 响应拦截器
```javascript
// 统一处理错误响应
axios.interceptors.response.use(
  response => response,
  error => {
    // 401: Token过期，自动跳转登录
    // 429: 速率限制提示
    // 500: 服务器错误提示
  }
)
```

**Token管理：**
- 登录后自动保存Token到 `localStorage`
- 管理员登录额外保存 `is_admin` 标识
- Token过期自动清除并跳转登录页
- 所有受保护接口自动携带Token

### 3. **完善的表单验证** (`src/components/Login.vue`)

#### 用户名验证
- 长度：3-50字符
- 允许：字母、数字、下划线、中文
- 正则表达式：`/^[\w\u4e00-\u9fa5]+$/`

#### 密码验证
- 长度：8-128字符
- 必须包含：大写字母、小写字母、数字
- 使用正则表达式分别检测

#### 年龄验证
- 范围：1-150
- 类型：整数

#### 性别验证
- 允许值：male/female/other/男/女/其他

### 4. **统一的错误处理**

所有组件都实现了完善的错误处理：

```javascript
try {
  const response = await apiCall()
  // 处理成功响应
} catch (error) {
  // 根据HTTP状态码显示不同错误消息
  if (error.response) {
    switch (error.response.status) {
      case 400: // 参数错误
      case 401: // 未授权
      case 429: // 速率限制
      case 500: // 服务器错误
    }
  }
}
```

### 5. **改进的组件实现**

#### Login.vue
- ✅ 使用新的API封装
- ✅ 完整的表单验证
- ✅ 友好的错误提示
- ✅ 自动保存用户信息到Store
- ✅ 登录成功后自动跳转

#### ChatPage.vue
- ✅ 使用 `askQuestion` API
- ✅ 问题长度验证（2-500字符）
- ✅ 速率限制处理（429错误）
- ✅ Loading状态管理
- ✅ 友好的错误提示

#### Admin.vue
- ✅ 使用新的用户管理API
- ✅ 管理员权限检查
- ✅ 完整的CRUD操作
- ✅ 表单验证
- ✅ 确认删除对话框

#### AnalysisPage.vue
- ✅ 使用 `getAnalysisData` API
- ✅ 空值安全检查
- ✅ 图表初始化优化
- ✅ 数据导出功能

#### Search2.vue
- ✅ 使用 `getDiseaseInfo` API
- ✅ 搜索关键词验证
- ✅ 搜索结果统计
- ✅ 友好的空结果提示

#### EchartGraph.vue
- ✅ 使用 `getGraphData` API
- ✅ 图谱数据可视化
- ✅ 节点交互功能
- ✅ 图谱导出功能

### 6. **响应格式适配**

根据API文档，统一处理响应格式：

```javascript
// 成功响应
{
  "success": true,
  "data": { ... },
  "message": "操作成功"
}

// 失败响应
{
  "success": false,
  "error": "错误信息",
  "message": "详细描述"
}
```

## 🔧 技术栈

- **核心框架**: Vue.js 2.x
- **UI组件库**: Element UI
- **HTTP客户端**: Axios（带拦截器）
- **路由管理**: Vue Router
- **状态管理**: Vuex + vuex-persistedstate
- **数据可视化**: ECharts
- **聊天界面**: vue-bot-ui

## 📁 项目结构

```
src/
├── api/
│   └── index.js          # 新增：统一API封装
├── components/
│   ├── Login.vue         # 改进：登录/注册
│   ├── ChatPage.vue      # 改进：智能问答
│   ├── Admin.vue         # 改进：管理员后台
│   ├── AnalysisPage.vue  # 改进：数据分析
│   ├── Search2.vue       # 改进：疾病搜索
│   ├── EchartGraph.vue   # 改进：知识图谱
│   └── ...
├── router/
│   └── index.js          # 路由配置
├── store/
│   └── index.js          # Vuex状态管理
├── main.js               # 改进：添加拦截器
└── App.vue
```

## 🚀 使用说明

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run serve
```
访问：http://localhost:8081

### 生产构建
```bash
npm run build
```

## 🔐 安全特性

1. **JWT Token认证**
   - Token自动添加到请求头
   - Token过期自动处理
   - 管理员权限验证

2. **输入验证**
   - 前端表单验证
   - 防止XSS攻击
   - 密码强度要求

3. **错误处理**
   - 统一的错误提示
   - 敏感信息不暴露
   - 友好的用户反馈

## 📝 API对接规范

### 请求示例
```javascript
import { askQuestion, getDiseaseInfo } from '@/api'

// 智能问答
const response = await askQuestion('感冒有哪些症状？')
console.log(response.answer)

// 疾病查询
const diseases = await getDiseaseInfo('感冒')
console.log(diseases)
```

### 错误处理示例
```javascript
try {
  const result = await login({ username, password })
  if (result.success) {
    // 登录成功
  }
} catch (error) {
  if (error.response?.status === 401) {
    // 用户名或密码错误
  }
}
```

## 🎯 最佳实践

1. **始终使用API封装层**
   ```javascript
   // ✅ 推荐
   import { getUsers } from '@/api'
   const users = await getUsers()
   
   // ❌ 不推荐
   this.$axios.get('/get_users')
   ```

2. **完善的错误处理**
   ```javascript
   try {
     await apiCall()
   } catch (error) {
     // 根据错误类型显示不同提示
   }
   ```

3. **表单验证**
   ```javascript
   // 在提交前验证所有字段
   if (!validateForm()) return
   ```

4. **Loading状态**
   ```javascript
   this.isLoading = true
   try {
     await apiCall()
   } finally {
     this.isLoading = false
   }
   ```

## 🔄 与后端的集成

### 代理配置 (`vue.config.js`)
```javascript
devServer: {
  port: 8081,
  proxy: {
    '/api': {
      target: "http://127.0.0.1:5001",
      changeOrigin: true,
      pathRewrite: { '^/api': '' }
    }
  }
}
```

### 环境变量
- 开发环境：`axios.defaults.baseURL = '/api'`
- 生产环境：`axios.defaults.baseURL = ''`

## 📊 性能优化

1. **图表懒加载** - 只在需要时初始化ECharts
2. **防抖处理** - 搜索输入添加防抖
3. **缓存策略** - Token和用户信息持久化
4. **按需加载** - 路由级别的代码分割

## 🐛 常见问题

### Q1: Token过期怎么办？
A: 系统会自动检测401错误，清除本地Token并跳转到登录页。

### Q2: 如何测试API？
A: 确保后端服务运行在 `http://127.0.0.1:5001`，然后启动前端开发服务器。

### Q3: 管理员权限如何验证？
A: 使用 `isAdmin()` 函数检查，或在Admin组件created钩子中自动验证。

## 📞 技术支持

如有问题，请参考：
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - 后端API文档
- [Vue.js官方文档](https://cn.vuejs.org/)
- [Element UI文档](https://element.eleme.cn/)

## 📄 许可证

本项目仅供学习和研究使用。

---

**最后更新**: 2026-04-13  
**版本**: v2.0 (API集成版)
