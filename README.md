# 医疗知识图谱问答系统 - 前端

## 📖 项目简介

这是一个基于Vue.js的医疗智能问答系统前端，提供AI医疗咨询、知识图谱可视化、疾病信息查询和数据分析等功能。

**最新版本**: v2.0 (API集成版)  
**最后更新**: 2026-04-13

## ✨ 主要功能

- 🤖 **智能医疗问答** - 基于LLM的AI医疗助手，支持自然语言提问
- 🕸️ **知识图谱可视化** - 交互式医疗知识网络展示
- 🔍 **疾病信息搜索** - 快速查询疾病症状、治疗、费用等详细信息
- 📊 **数据分析中心** - 多维度统计图表展示
- 👥 **用户管理系统** - 注册、登录、权限管理
- 🔐 **JWT认证** - 安全的Token认证机制

## 🚀 快速开始

详细的使用指南请查看 [QUICKSTART.md](./QUICKSTART.md)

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

## 📋 改进说明

本次更新基于后端API文档进行了全面优化：

### 核心改进
1. ✅ **统一API封装层** - 创建 `src/api/index.js`，规范所有接口调用
2. ✅ **JWT Token认证** - 自动Token管理和过期处理
3. ✅ **完善错误处理** - 统一的错误提示和异常处理
4. ✅ **表单验证增强** - 严格的输入验证规则
5. ✅ **代码质量提升** - 模块化、可维护性增强

详细改进内容请查看 [IMPROVEMENTS.md](./IMPROVEMENTS.md)

## 📁 项目结构

```
MedicalQA_Frontend/
├── public/                  # 静态资源
│   └── index.html
├── src/
│   ├── api/                # 🆕 API封装层
│   │   └── index.js        # 统一API接口
│   ├── components/         # Vue组件
│   │   ├── Login.vue       # 登录/注册（已改进）
│   │   ├── ChatPage.vue    # 智能问答（已改进）
│   │   ├── Admin.vue       # 管理员后台（已改进）
│   │   ├── AnalysisPage.vue # 数据分析（已改进）
│   │   ├── Search2.vue     # 疾病搜索（已改进）
│   │   ├── EchartGraph.vue # 知识图谱（已改进）
│   │   ├── MainPage.vue    # 主页面
│   │   └── homePage.vue    # 首页
│   ├── router/             # 路由配置
│   │   └── index.js
│   ├── store/              # Vuex状态管理
│   │   └── index.js
│   ├── App.vue             # 根组件
│   └── main.js             # 入口文件（已添加拦截器）
├── API_DOCUMENTATION.md    # 后端API文档
├── IMPROVEMENTS.md         # 🆕 改进说明
├── QUICKSTART.md           # 🆕 快速开始指南
├── package.json            # 项目依赖
├── vue.config.js           # Vue配置
└── README.md               # 本文件
```

## 🔧 技术栈

- **核心框架**: Vue.js 2.x
- **UI组件库**: Element UI 2.15
- **HTTP客户端**: Axios 1.1+
- **路由管理**: Vue Router 3.x
- **状态管理**: Vuex 3.x + vuex-persistedstate
- **数据可视化**: ECharts 4.9 + echarts-wordcloud
- **聊天界面**: vue-bot-ui 0.2
- **构建工具**: Vue CLI 5.x

## 🔑 默认账号

### 管理员
- 用户名: `admin`
- 密码: `admin`

⚠️ **注意**: 生产环境请务必修改默认密码！

## 📝 API对接

### 后端服务
确保后端运行在: `http://127.0.0.1:5001`

### 代理配置
开发环境通过 `vue.config.js` 配置代理：
```javascript
proxy: {
  '/api': {
    target: "http://127.0.0.1:5001",
    changeOrigin: true,
    pathRewrite: { '^/api': '' }
  }
}
```

### API使用示例
```javascript
import { askQuestion, getDiseaseInfo } from '@/api'

// 智能问答
const response = await askQuestion('感冒有哪些症状？')
console.log(response.answer)

// 疾病查询
const diseases = await getDiseaseInfo('感冒')
console.log(diseases)
```

更多API使用方法请参考 [IMPROVEMENTS.md](./IMPROVEMENTS.md)

## 🔐 安全特性

1. **JWT Token认证**
   - 自动Token管理
   - Token过期自动处理
   - 管理员权限验证

2. **输入验证**
   - 用户名: 3-50字符，支持中文
   - 密码: 8-128字符，需包含大小写字母和数字
   - 年龄: 1-150整数

3. **错误处理**
   - 统一错误提示
   - 敏感信息保护
   - 友好的用户体验

## 📊 性能优化

- ✅ 图表懒加载
- ✅ 请求防抖处理
- ✅ Token持久化
- ✅ 按需加载组件

## 🐛 常见问题

### Q: Token过期怎么办？
A: 系统会自动检测401错误，清除本地Token并跳转到登录页。

### Q: API请求失败？
A: 检查后端服务是否运行在 `http://127.0.0.1:5001`

### Q: 如何测试API？
A: 参考 [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) 使用Postman或curl测试。

## 📚 相关文档

- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - 后端API完整文档
- [IMPROVEMENTS.md](./IMPROVEMENTS.md) - 前端改进详细说明
- [QUICKSTART.md](./QUICKSTART.md) - 快速开始指南

## 🤝 贡献指南

欢迎提交Issue和Pull Request来帮助改进项目！

## 📄 许可证

本项目仅供学习和研究使用。

---

**开发团队**: Medical QA Team  
**联系方式**: [your-email@example.com]  
**最后更新**: 2026-04-13
