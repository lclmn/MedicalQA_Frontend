# 医疗问答系统 - 快速开始指南

## 🎯 项目简介

这是一个基于Vue.js的医疗智能问答系统前端，集成了AI聊天、知识图谱可视化、疾病搜索和数据分析等功能。

## ⚡ 快速启动

### 1. 环境准备

确保已安装：
- Node.js (推荐 v14+)
- npm 或 yarn

### 2. 安装依赖

```bash
npm install
```

### 3. 配置后端

确保后端服务运行在 `http://127.0.0.1:5001`

如果没有后端，可以参考 `API_DOCUMENTATION.md` 搭建后端服务。

### 4. 启动开发服务器

```bash
npm run serve
```

访问：http://localhost:8081

### 5. 生产构建

```bash
npm run build
```

## 🔑 默认账号

### 管理员账号
- 用户名：`admin`
- 密码：`admin`

### 测试用户
需要先注册一个新用户，或使用管理员后台添加。

## 📱 功能模块

### 1. 智能问答 (ChatPage)
- 路径：`/chat`
- 功能：与AI医疗助手对话
- 特点：支持自然语言提问，快速响应

### 2. 知识图谱 (EchartGraph)
- 路径：`/graph`
- 功能：可视化医疗知识网络
- 特点：交互式图表，节点拖拽

### 3. 疾病搜索 (Search2)
- 路径：`/IllSearch`
- 功能：查询疾病详细信息
- 特点：模糊匹配，多维度信息

### 4. 数据分析 (AnalysisPage)
- 路径：`/analysis`
- 功能：统计图表展示
- 特点：饼图、柱状图，数据导出

### 5. 管理员后台 (Admin)
- 路径：`/Admin`
- 功能：用户管理
- 特点：增删改查，权限控制

## 💡 使用示例

### 智能问答
```
问：感冒有哪些症状？
答：感冒的常见症状包括流鼻涕、咳嗽、喉咙痛...
```

### 疾病搜索
```
搜索：高血压
结果：显示高血压的详细信息，包括症状、治疗、费用等
```

### 知识图谱
```
搜索：糖尿病
结果：显示糖尿病相关的节点和关系图谱
```

## 🔧 API调用示例

### 在组件中使用API

```javascript
import { askQuestion, getDiseaseInfo } from '@/api'

export default {
  methods: {
    async askAI() {
      try {
        const response = await askQuestion('感冒怎么办？')
        console.log(response.answer)
      } catch (error) {
        console.error('问答失败:', error)
      }
    },
    
    async searchDisease() {
      try {
        const diseases = await getDiseaseInfo('感冒')
        console.log(diseases)
      } catch (error) {
        console.error('搜索失败:', error)
      }
    }
  }
}
```

### 用户认证

```javascript
import { login, register, logout } from '@/api'

// 登录
const result = await login({
  username: 'testuser',
  password: 'Password123'
})

if (result.success) {
  console.log('Token:', result.user.token)
}

// 注册
await register({
  username: 'newuser',
  password: 'Password123',
  age: 25,
  gender: 'male'
})

// 登出
logout()
```

## 📋 开发规范

### 1. 统一使用API封装

```javascript
// ✅ 推荐
import { getUsers } from '@/api'
const users = await getUsers()

// ❌ 不推荐
this.$axios.get('/get_users')
```

### 2. 完善的错误处理

```javascript
try {
  await apiCall()
} catch (error) {
  if (error.response?.status === 401) {
    this.$message.error('登录已过期')
  } else {
    this.$message.error('操作失败')
  }
}
```

### 3. Loading状态管理

```javascript
data() {
  return {
    isLoading: false
  }
},
methods: {
  async fetchData() {
    this.isLoading = true
    try {
      await apiCall()
    } finally {
      this.isLoading = false
    }
  }
}
```

## 🐛 常见问题

### Q1: 启动时提示端口被占用？
A: 修改 `vue.config.js` 中的 `port` 配置，或关闭占用8081端口的程序。

### Q2: API请求失败？
A: 检查后端服务是否运行在 `http://127.0.0.1:5001`

### Q3: 登录后跳转失败？
A: 清除浏览器缓存和localStorage，重新登录。

### Q4: Token过期如何处理？
A: 系统会自动检测并跳转到登录页，重新登录即可。

### Q5: 图表不显示？
A: 确保ECharts正确加载，检查控制台是否有错误。

## 📚 相关文档

- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - 后端API文档
- [IMPROVEMENTS.md](./IMPROVEMENTS.md) - 改进说明
- [README.md](./README.md) - 项目说明

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

## 📄 许可证

本项目仅供学习和研究使用。

---

**祝您使用愉快！** 🎉
