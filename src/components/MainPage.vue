<template>
  <div class="layout-container">
    <el-container>
      <el-aside width="220px">
        <div class="sidebar">
          <div class="sidebar-header">
                    <div class="logo">
          <div class="logo-icon">
            <i class="el-icon-cpu"></i>
          </div>
          <div class="logo-text">
            <div class="logo-title">医疗知识图谱</div>
          </div>
        </div>
          </div>
          
          <el-menu
            default-active="1"
            class="sidebar-menu"
            @select="handleSelect"
            background-color="transparent"
            text-color="rgba(255, 255, 255, 0.8)"
            active-text-color="#00f2fe">
            
            <el-menu-item index="1" class="menu-item">
              <div class="menu-icon">
                <i class="el-icon-house"></i>
              </div>
              <span class="menu-text">主页</span>
            </el-menu-item>
            
            <el-menu-item index="2" class="menu-item">
              <div class="menu-icon">
                <i class="el-icon-share"></i>
              </div>
              <span class="menu-text">知识图谱</span>
            </el-menu-item>
            
            <el-menu-item index="3" class="menu-item">
              <div class="menu-icon">
                <i class="el-icon-search"></i>
              </div>
              <span class="menu-text">疾病查询</span>
            </el-menu-item>
            
            <el-menu-item index="4" class="menu-item">
              <div class="menu-icon">
                <i class="el-icon-chat-line-round"></i>
              </div>
              <span class="menu-text">智能问答</span>
            </el-menu-item>
            
            <el-menu-item index="5" class="menu-item">
              <div class="menu-icon">
                <i class="el-icon-data-analysis"></i>
              </div>
              <span class="menu-text">数据分析</span>
            </el-menu-item>
          </el-menu>
          
          <div class="sidebar-footer">
            <div class="medical-pattern">
              <i class="pattern-icon">⚕️</i>
              <i class="pattern-icon">🧬</i>
              <i class="pattern-icon">💊</i>
            </div>
          </div>
        </div>
      </el-aside>
      
      <el-container>
        <el-header class="main-header">
          <div class="header-content">
            <div class="page-title">
              <h2>医疗知识信息问答系统</h2>
            </div>
            <div class="header-actions">
              <el-button 
                type="primary" 
                @click="logout" 
                class="logout-button"
                icon="el-icon-switch-button">
                安全退出
              </el-button>
            </div>
          </div>
        </el-header>
        
        <el-main class="main-content">
          <div class="content-wrapper">
            <router-view/>
          </div>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script>
export default {
  data(){
    return {}
  },
  methods: {
    handleSelect(key){
      let keyMapping = {
        '1':'homePage',
        '2':'graph',
        '3':'IllSearch',
        '4':'chat',
        '5':'analysis'
      }
      if(this.$router.currentRoute.fullPath.split("/")[1]!= keyMapping[key]){
        this.$router.push("/"+keyMapping[key])
      }
    },
    logout() {
      this.$router.push('/login');
    }
  },
  mounted(){
    document.title = "MedicalQA"
    if (!this.$store.state.userInfo) {
      this.$router.push('/login')
    }else{
      this.$router.push('/homePage')
    }
  }
}
</script>

<style scoped>
.layout-container {
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.el-container {
  height: 100%;
}

.el-aside {
  background: transparent;
  overflow: hidden;
}

.sidebar {
  height: 100%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border-right: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  padding: 30px 20px 20px 20px;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;
  margin-bottom: 0;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.logo-icon i {
  font-size: 20px;
  color: white;
}

.logo-text {
  flex: 1;
}

.logo-title {
  color: white;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 2px;
}

.logo-desc {
  color: rgba(255, 255, 255, 0.7);
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
}

.sidebar-menu {
  border: none;
  flex: 1;
  padding: 20px 0;
}

.sidebar-menu ::v-deep .el-menu-item {
  height: 60px;
  line-height: 60px;
  margin: 8px 16px;
  border-radius: 12px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.sidebar-menu ::v-deep .el-menu-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.sidebar-menu ::v-deep .el-menu-item:hover::before,
.sidebar-menu ::v-deep .el-menu-item.is-active::before {
  opacity: 1;
}

.sidebar-menu ::v-deep .el-menu-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
  color: #00f2fe;
  transform: translateX(5px);
}

.sidebar-menu ::v-deep .el-menu-item.is-active {
  background: linear-gradient(45deg, rgba(79, 172, 254, 0.2) 0%, rgba(0, 242, 254, 0.2) 100%);
  color: #00f2fe;
  border-left: 3px solid #00f2fe;
}

.menu-item {
  display: flex;
  align-items: center;
  position: relative;
  z-index: 1;
}

.menu-icon {
  width: 20px;
  margin-right: 15px;
  text-align: center;
}

.menu-icon i {
  font-size: 18px;
}

.menu-text {
  font-size: 15px;
  font-weight: 500;
}

.sidebar-footer {
  padding: 20px;
  text-align: center;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.medical-pattern {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.pattern-icon {
  font-size: 20px;
  opacity: 0.3;
  animation: pulse 3s ease-in-out infinite;
}

.pattern-icon:nth-child(2) {
  animation-delay: 1s;
}

.pattern-icon:nth-child(3) {
  animation-delay: 2s;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.1);
  }
}

.main-header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
  padding: 0;
}

.header-content {
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30px;
}

.page-title h2 {
  margin: 0;
  color: #2c3e50;
  font-size: 24px;
  font-weight: 700;
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-subtitle {
  margin: 5px 0 0 0;
  color: #7f8c8d;
  font-size: 13px;
  font-weight: 500;
}

.header-actions {
  display: flex;
  align-items: center;
}

.logout-button {
  background: linear-gradient(45deg, #ff6b6b 0%, #ee5a24 100%);
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: 600;
  padding: 12px 20px;
  transition: all 0.3s ease;
}

.logout-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 15px rgba(238, 90, 36, 0.3);
}

.main-content {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 0;
  overflow-y: auto;
}

.content-wrapper {
  min-height: 100%;
  padding: 30px;
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .el-aside {
    width: 180px !important;
  }
  
  .sidebar-header {
    padding: 20px 15px 15px 15px;
  }
  
  .logo {
    font-size: 16px;
  }
  
  .menu-text {
    font-size: 14px;
  }
  
  .header-content {
    padding: 0 20px;
  }
  
  .page-title h2 {
    font-size: 20px;
  }
  
  .content-wrapper {
    padding: 20px;
  }
}
</style>