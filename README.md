# test-project

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Lints and fixes files
```
npm run lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).

```
MedicalQA
├─ .gitignore           // 上传git时的忽略文件,不需要可以删除
├─ README.md            // 说明文件
├─ babel.config.js      // vue脚手架文件
├─ jsconfig.json        // vue脚手架文件
├─ package.json         // 项目使用的包信息
├─ public               // 资源文件 也没什么用 但不建议删除
│  ├─ favicon.ico
│  └─ index.html
├─ src
│  ├─ App.vue           // 页面主文件 但没有内容 通过vue-router展示页面
│  ├─ assets            // chatbot资源文件
│  │  ├─ bot.png
│  │  └─ logo.png
│  ├─ components
│  │  └─ Medical.vue    // 组件文件 通过vue-router导入主文件
│  ├─ main.js           // Vue主文件 从这里导入element-ui等包
│  ├─ router
│  │  └─ index.js       // vue-router文件 设置路由跳转等信息(目前只有一个组件放在根目录下)
│  └─ store
│     └─ index.js       // vue-x 保存一些全局信息(可以理解为全局变量,但本项目没用到)
└─ vue.config.js        // vue设置文件 端口号 转发等都在这里设置 没有特殊需求就不要改

```