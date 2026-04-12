<template>
  <div class="login-container">
    <div class="login-background">
      <div class="medical-icons">
        <i class="medical-icon">⚕️</i>
        <i class="medical-icon">🧬</i>
        <i class="medical-icon">🔬</i>
        <i class="medical-icon">💊</i>
        <i class="medical-icon">🏥</i>
      </div>
    </div>
    
    <div class="login-card">
      <div class="header">
        <div class="logo">
          <i class="el-icon-s-data"></i>
          <span>医疗知识图谱</span>
        </div>
        <h1>智能问答系统</h1>
        <p class="subtitle">医疗知识服务平台</p>
      </div>

      <el-tabs v-model="activeTab" class="login-tabs">
        <el-tab-pane label="管理员登录" name="admin">
          <el-form class="login-form" label-position="top" @submit.native.prevent>
            <el-form-item label="用户名">
              <el-input 
                v-model="adminUsername" 
                placeholder="请输入管理员用户名"
                prefix-icon="el-icon-user"
                size="large">
              </el-input>
            </el-form-item>
            <el-form-item label="密码">
              <el-input 
                v-model="adminPassword" 
                type="password" 
                placeholder="请输入密码"
                prefix-icon="el-icon-lock"
                size="large"
                show-password>
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="loginAsAdmin" class="login-btn" size="large">
                <i class="el-icon-right"></i>
                管理员登录
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        
        <el-tab-pane label="用户登录" name="user">
          <el-form class="login-form" label-position="top" @submit.native.prevent>
            <el-form-item label="用户名">
              <el-input 
                v-model="userUsername" 
                placeholder="请输入用户名"
                prefix-icon="el-icon-user"
                size="large">
              </el-input>
            </el-form-item>
            <el-form-item label="密码">
              <el-input 
                v-model="userPassword" 
                type="password" 
                placeholder="请输入密码"
                prefix-icon="el-icon-lock"
                size="large"
                show-password>
              </el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="loginAsUser" class="login-btn" size="large">
                <i class="el-icon-right"></i>
                用户登录
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
      
      <el-button 
        type="text" 
        @click="showRegistrationForm" 
        :disabled="activeTab=='admin'"
        class="register-link">
        还没有账号？立即注册 →
      </el-button>
    </div>

    <el-dialog 
      :visible.sync="showRegistration" 
      title="用户注册" 
      width="500px"
      class="register-dialog">
      <el-form label-position="top" class="register-form">
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="用户名">
              <el-input 
                v-model="newUsername" 
                placeholder="请输入用户名"
                prefix-icon="el-icon-user">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="密码">
              <el-input 
                v-model="newPassword" 
                type="password" 
                placeholder="请输入密码"
                prefix-icon="el-icon-lock"
                show-password>
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="确认密码">
              <el-input 
                v-model="confirmPassword" 
                type="password" 
                placeholder="请确认密码"
                prefix-icon="el-icon-lock"
                show-password>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        
        <div v-if="newPassword !== confirmPassword" class="error-message">
          <i class="el-icon-warning"></i> 两次输入的密码不一致
        </div>
        
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="年龄">
              <el-input-number 
                v-model="age" 
                :min="0" 
                placeholder="请输入年龄"
                style="width: 100%">
              </el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别">
              <el-select v-model="gender" placeholder="请选择性别" style="width: 100%">
                <el-option label="男" value="male"></el-option>
                <el-option label="女" value="female"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        
        <el-form-item>
          <el-button 
            :disabled="newPassword !== confirmPassword" 
            type="primary" 
            @click="register"
            class="register-btn"
            size="large">
            <i class="el-icon-check"></i>
            立即注册
          </el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeTab: 'admin',
      adminUsername: '',
      adminPassword: '',
      userUsername: '',
      userPassword: '',
      showRegistration: false,
      newUsername: '',
      newPassword: '',
      confirmPassword: '',
      age: null,
      gender: ''
    };
  },
  methods: {
    async loginAsAdmin() {
      // 执行管理员登录逻辑
      const AdminData = {
        username: this.adminUsername,
        password: this.adminPassword
      };

      await this.$axios.post('/Adminlogin', AdminData)
        .then(response => {

          // 处理登录成功的逻辑
          console.log('登录成功', response.data);
          // 清空表单字段
          this.adminUsername = '';
          this.adminPassword = '';
          // 跳转到管理员页面
          this.$router.push('/admin');
        })
        .catch(error => {
          // 处理登录失败的逻辑
          this.$alert("用户名或密码错误")
          console.error('登录失败', error);
          // 可以显示错误消息或者其他提示
        });

    },
    async loginAsUser() {
      // 执行用户登录逻辑
      const userData = {
        username: this.userUsername,
        password: this.userPassword
      };

      await this.$axios.post('/login', userData)
        .then(response => {
          // 处理登录成功的逻辑
          console.log('登录成功', response.data);
          // 清空表单字段
          this.userUsername = '';
          this.userPassword = '';
          // 跳转到首页
          this.$router.push('/');
          this.$store.state.userInfo = userData
        })
        .catch(error => {
          // 处理登录失败的逻辑
          this.$alert("用户名或密码错误")
          console.error('登录失败', error);
          // 可以显示错误消息或者其他提示
        });
    },
    showRegistrationForm() {
      this.showRegistration = true;
    },
    async register() {
      const userData = {
        username: this.newUsername,
        password: this.newPassword,
        age: this.age,
        gender: this.gender
      };

      await this.$axios.post('/register', userData)
        .then(response => {
          // 处理注册成功的逻辑
          console.log('注册成功', response.data);
          this.$alert('注册成功')
          // 清空表单字段
          this.newUsername = '';
          this.newPassword = '';
          this.confirmPassword = '';
          this.age = null;
          this.gender = '';
          // 隐藏注册窗口
          this.showRegistration = false;
        })
        .catch(error => {
          // 处理注册失败的逻辑
          console.error('注册失败', error);
          this.$alert('注册失败,用户已存在!')
          // 可以显示错误消息或者其他提示
        });
    }
  }
};
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  overflow: hidden;
}

.login-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0.1;
  pointer-events: none;
}

.medical-icons {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.medical-icon {
  position: absolute;
  font-size: 60px;
  color: white;
  animation: float 6s ease-in-out infinite;
}

.medical-icon:nth-child(1) {
  top: 10%;
  left: 15%;
  animation-delay: 0s;
}

.medical-icon:nth-child(2) {
  top: 20%;
  right: 20%;
  animation-delay: 1s;
}

.medical-icon:nth-child(3) {
  bottom: 30%;
  left: 10%;
  animation-delay: 2s;
}

.medical-icon:nth-child(4) {
  bottom: 15%;
  right: 15%;
  animation-delay: 3s;
}

.medical-icon:nth-child(5) {
  top: 50%;
  left: 5%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.login-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 450px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.header {
  text-align: center;
  margin-bottom: 30px;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 15px;
  color: #4facfe;
  font-size: 18px;
  font-weight: 600;
}

.logo i {
  font-size: 24px;
  margin-right: 8px;
}

.header h1 {
  color: #2c3e50;
  font-size: 28px;
  font-weight: 700;
  margin: 0;
  margin-bottom: 8px;
}

.subtitle {
  color: #7f8c8d;
  font-size: 14px;
  margin: 0;
}

.login-tabs {
  margin-bottom: 20px;
}

.login-tabs ::v-deep .el-tabs__header {
  margin: 0 0 30px 0;
}

.login-tabs ::v-deep .el-tabs__nav-wrap::after {
  background-color: #e9ecef;
}

.login-tabs ::v-deep .el-tabs__item {
  font-weight: 500;
  color: #6c757d;
  padding: 0 25px;
}

.login-tabs ::v-deep .el-tabs__item.is-active {
  color: #4facfe;
  font-weight: 600;
}

.login-tabs ::v-deep .el-tabs__active-bar {
  background-color: #4facfe;
}

.login-form {
  margin-bottom: 20px;
}

.login-form ::v-deep .el-form-item__label {
  color: #495057;
  font-weight: 500;
  margin-bottom: 8px;
}

.login-form ::v-deep .el-input__inner {
  border: 2px solid #e9ecef;
  border-radius: 10px;
  padding-left: 45px;
  font-size: 16px;
  transition: all 0.3s ease;
}

.login-form ::v-deep .el-input__inner:focus {
  border-color: #4facfe;
  box-shadow: 0 0 0 3px rgba(79, 172, 254, 0.1);
}

.login-form ::v-deep .el-input__prefix {
  left: 15px;
  color: #6c757d;
}

.login-btn {
  width: 100%;
  height: 50px;
  font-size: 16px;
  font-weight: 600;
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  border-radius: 10px;
  transition: all 0.3s ease;
}

.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(79, 172, 254, 0.3);
}

.register-link {
  color: #4facfe;
  font-size: 14px;
  font-weight: 500;
  margin-top: 15px;
  transition: all 0.3s ease;
}

.register-link:hover {
  color: #00f2fe;
}

.register-dialog ::v-deep .el-dialog {
  border-radius: 15px;
  overflow: hidden;
}

.register-dialog ::v-deep .el-dialog__header {
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  padding: 20px 20px 15px 20px;
}

.register-dialog ::v-deep .el-dialog__title {
  color: white;
  font-weight: 600;
}

.register-form {
  padding: 20px;
}

.register-form ::v-deep .el-form-item__label {
  color: #495057;
  font-weight: 500;
}

.register-form ::v-deep .el-input__inner,
.register-form ::v-deep .el-input-number__decrease,
.register-form ::v-deep .el-input-number__increase {
  border: 2px solid #e9ecef;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.register-form ::v-deep .el-input__inner:focus {
  border-color: #4facfe;
  box-shadow: 0 0 0 3px rgba(79, 172, 254, 0.1);
}

.register-btn {
  width: 100%;
  height: 45px;
  font-size: 16px;
  font-weight: 600;
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  border-radius: 8px;
  margin-top: 10px;
}

.error-message {
  color: #e74c3c;
  font-size: 14px;
  margin: 10px 0;
  padding: 8px 12px;
  background: rgba(231, 76, 60, 0.1);
  border-radius: 6px;
  border: 1px solid rgba(231, 76, 60, 0.2);
}

.error-message i {
  margin-right: 5px;
}
</style>