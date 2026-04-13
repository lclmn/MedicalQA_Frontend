<template>
  <div class="admin-container">
    <div class="admin-header">
      <div class="header-content">
        <div class="header-left">
          <div class="admin-logo">
            <i class="el-icon-s-custom"></i>
            <span>管理员控制台</span>
          </div>
          <p class="header-subtitle">医疗知识图谱问答系统 - 用户管理中心</p>
        </div>
        <div class="header-actions">
          <el-button 
            type="primary" 
            @click="showAddUserDialog"
            icon="el-icon-plus"
            class="action-btn">
            新增用户
          </el-button>
          <el-button 
            @click="backLogin"
            icon="el-icon-back"
            class="back-btn">
            返回登录
          </el-button>
        </div>
      </div>
    </div>

    <div class="admin-main">
      <div class="users-section">
        <div class="section-header">
          <div class="section-title">
            <i class="el-icon-user"></i>
            <span>用户信息管理</span>
          </div>
          <div class="section-stats">
            <div class="stat-item">
              <span class="stat-value">{{ userData.length }}</span>
              <span class="stat-label">总用户数</span>
            </div>
          </div>
        </div>

        <div class="table-container">
          <el-table 
            :data="userData" 
            style="width: 100%"
            class="admin-table"
            stripe
            border>
            <el-table-column prop="username" label="用户名" min-width="120">
              <template slot-scope="scope">
                <div class="user-info">
                  <el-avatar :size="32" icon="el-icon-user-solid"></el-avatar>
                  <span class="username">{{ scope.row.username }}</span>
                </div>
              </template>
            </el-table-column>
            
            <el-table-column prop="password" label="密码" min-width="120">
              <template slot-scope="scope">
                <span class="password-mask">{{ '•'.repeat(8) }}</span>
              </template>
            </el-table-column>
            
            <el-table-column prop="age" label="年龄" width="80" align="center">
              <template slot-scope="scope">
                <el-tag size="small" type="info">{{ scope.row.age }}岁</el-tag>
              </template>
            </el-table-column>
            
            <el-table-column prop="gender" label="性别" width="80" align="center">
              <template slot-scope="scope">
                <el-tag 
                  size="small" 
                  :type="scope.row.gender === 'male' ? 'primary' : 'success'">
                  {{ scope.row.gender === 'male' ? '男' : '女' }}
                </el-tag>
              </template>
            </el-table-column>
            
            <el-table-column label="操作" width="180" align="center">
              <template slot-scope="scope">
                <el-button 
                  type="primary" 
                  size="mini" 
                  icon="el-icon-edit"
                  @click="editUser(scope.$index, scope.row)"
                  circle>
                </el-button>
                <el-button 
                  type="danger" 
                  size="mini" 
                  icon="el-icon-delete"
                  @click="deleteUser(scope.$index)"
                  circle>
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>

    <!-- 新增用户弹窗 -->
    <el-dialog 
      title="新增用户" 
      :visible.sync="addUserDialogVisible" 
      width="500px"
      class="admin-dialog">
      <el-form 
        ref="addUserForm" 
        :model="addUserForm" 
        label-width="80px"
        class="admin-form">
        <el-form-item label="用户名" prop="username">
          <el-input 
            v-model="addUserForm.username"
            placeholder="请输入用户名"
            prefix-icon="el-icon-user">
          </el-input>
        </el-form-item>
        
        <el-form-item label="密码" prop="password">
          <el-input 
            type="password" 
            v-model="addUserForm.password"
            placeholder="请输入密码"
            prefix-icon="el-icon-lock"
            show-password>
          </el-input>
        </el-form-item>
        
        <el-form-item label="年龄" prop="age">
          <el-input-number 
            v-model="addUserForm.age" 
            :min="1" 
            :max="120"
            placeholder="请输入年龄"
            style="width: 100%">
          </el-input-number>
        </el-form-item>
        
        <el-form-item label="性别" prop="gender">
          <el-select 
            v-model="addUserForm.gender" 
            placeholder="请选择性别"
            style="width: 100%">
            <el-option label="男" value="male">
              <i class="el-icon-male" style="margin-right: 5px;"></i>男
            </el-option>
            <el-option label="女" value="female">
              <i class="el-icon-female" style="margin-right: 5px;"></i>女
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>
      
      <div slot="footer" class="dialog-footer">
        <el-button @click="cancelAddUser">取消</el-button>
        <el-button type="primary" @click="saveUser" icon="el-icon-check">保存</el-button>
      </div>
    </el-dialog>

    <!-- 编辑用户弹窗 -->
    <el-dialog 
      title="编辑用户" 
      :visible.sync="editUserDialogVisible" 
      width="500px"
      class="admin-dialog">
      <el-form 
        ref="editUserForm" 
        :model="editUserForm" 
        label-width="80px"
        class="admin-form">
        <el-form-item label="用户名" prop="username">
          <el-input 
            v-model="editUserForm.username"
            placeholder="请输入用户名"
            prefix-icon="el-icon-user">
          </el-input>
        </el-form-item>
        
        <el-form-item label="密码" prop="password">
          <el-input 
            type="password" 
            v-model="editUserForm.password"
            placeholder="请输入密码"
            prefix-icon="el-icon-lock"
            show-password>
          </el-input>
        </el-form-item>
        
        <el-form-item label="年龄" prop="age">
          <el-input-number 
            v-model="editUserForm.age" 
            :min="1" 
            :max="120"
            placeholder="请输入年龄"
            style="width: 100%">
          </el-input-number>
        </el-form-item>
        
        <el-form-item label="性别" prop="gender">
          <el-select 
            v-model="editUserForm.gender" 
            placeholder="请选择性别"
            style="width: 100%">
            <el-option label="男" value="male">
              <i class="el-icon-male" style="margin-right: 5px;"></i>男
            </el-option>
            <el-option label="女" value="female">
              <i class="el-icon-female" style="margin-right: 5px;"></i>女
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>
      
      <div slot="footer" class="dialog-footer">
        <el-button @click="cancelEditUser">取消</el-button>
        <el-button type="primary" @click="updateUser" icon="el-icon-check">更新</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getUsers, addUser, updateUser, deleteUser, isAdmin } from '@/api';

export default {
  name: 'Admin',
  data() {
    return {
      userData: [],
      addUserDialogVisible: false,
      editUserDialogVisible: false,
      addUserForm: {
        username: '',
        password: '',
        age: '',
        gender: '',
      },
      editUserForm: {
        id: null,
        username: '',
        password: '',
        age: '',
        gender: '',
      },
    };
  },
  created() {
    // 检查管理员权限
    if (!isAdmin()) {
      this.$message.error('需要管理员权限');
      this.$router.push('/Login');
      return;
    }
    this.fetchUserData();
  },
  methods: {
    async fetchUserData() {
      try {
        const users = await getUsers();
        this.userData = users;
        console.log('用户数据:', this.userData);
      } catch (error) {
        console.error('获取用户数据失败:', error);
        this.$message.error('获取用户数据失败');
      }
    },
    
    showAddUserDialog() {
      this.addUserDialogVisible = true;
    },
    
    cancelAddUser() {
      this.addUserDialogVisible = false;
      this.resetAddUserForm();
    },
    
    resetAddUserForm() {
      this.addUserForm = {
        username: '',
        password: '',
        age: '',
        gender: '',
      };
    },
    
    validateUserForm(form) {
      // 验证用户名
      if (!form.username || form.username.length < 3 || form.username.length > 50) {
        this.$message.warning('用户名长度必须在3-50个字符之间');
        return false;
      }
      
      // 验证密码
      if (!form.password || form.password.length < 8) {
        this.$message.warning('密码长度至少为8个字符');
        return false;
      }
      
      // 验证年龄
      if (!form.age || form.age < 1 || form.age > 150) {
        this.$message.warning('年龄必须在1-150之间');
        return false;
      }
      
      // 验证性别
      if (!form.gender) {
        this.$message.warning('请选择性别');
        return false;
      }
      
      return true;
    },
    
    async saveUser() {
      // 验证表单
      if (!this.validateUserForm(this.addUserForm)) {
        return;
      }
      
      try {
        const response = await addUser(this.addUserForm);
        
        if (response.success) {
          this.$message.success('用户添加成功');
          this.addUserDialogVisible = false;
          this.resetAddUserForm();
          this.fetchUserData();
        } else {
          this.$message.error(response.message || '添加用户失败');
        }
      } catch (error) {
        console.error('添加用户失败:', error);
        if (error.response && error.response.data) {
          this.$message.error(error.response.data.message || '添加用户失败，用户名可能已存在');
        } else {
          this.$message.error('添加用户失败，请稍后重试');
        }
      }
    },
    
    editUser(index, row) {
      this.editUserForm = {
        id: row.id,
        username: row.username,
        password: '',  // 不显示原密码
        age: row.age,
        gender: row.gender
      };
      this.editUserDialogVisible = true;
    },
    
    cancelEditUser() {
      this.editUserDialogVisible = false;
      this.editUserForm = {
        id: null,
        username: '',
        password: '',
        age: '',
        gender: '',
      };
    },
    
    async updateUser() {
      // 验证表单
      if (!this.editUserForm.username || this.editUserForm.username.length < 3) {
        this.$message.warning('用户名长度必须在3-50个字符之间');
        return;
      }
      
      if (!this.editUserForm.age || this.editUserForm.age < 1 || this.editUserForm.age > 150) {
        this.$message.warning('年龄必须在1-150之间');
        return;
      }
      
      if (!this.editUserForm.gender) {
        this.$message.warning('请选择性别');
        return;
      }
      
      try {
        const response = await updateUser(this.editUserForm);
        
        if (response.success) {
          this.$message.success('用户更新成功');
          this.editUserDialogVisible = false;
          this.cancelEditUser();
          this.fetchUserData();
        } else {
          this.$message.error(response.message || '更新用户失败');
        }
      } catch (error) {
        console.error('更新用户失败:', error);
        this.$message.error('更新用户失败，请稍后重试');
      }
    },
    
    deleteUser(index) {
      const user = this.userData[index];
      this.$confirm(`确定要删除用户 "${user.username}" 吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          const response = await deleteUser(user.id);
          
          if (response.success) {
            this.$message.success('用户删除成功');
            this.fetchUserData();
          } else {
            this.$message.error(response.message || '删除用户失败');
          }
        } catch (error) {
          console.error('删除用户失败:', error);
          this.$message.error('删除用户失败，请稍后重试');
        }
      }).catch(() => {
        this.$message.info('已取消删除');
      });
    },
    
    backLogin() {
      this.$router.push('/Login');
    }
  },
};
</script>

<style scoped>
.admin-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.admin-header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 30px 40px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.admin-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 8px;
}

.admin-logo i {
  font-size: 2rem;
  color: #4facfe;
}

.header-subtitle {
  color: #718096;
  margin: 0;
  font-size: 14px;
}

.header-actions {
  display: flex;
  gap: 15px;
}

.action-btn {
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  padding: 12px 20px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(79, 172, 254, 0.3);
}

.back-btn {
  border: 2px solid #e2e8f0;
  color: #4a5568;
  background: white;
  padding: 12px 20px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.back-btn:hover {
  border-color: #4facfe;
  color: #4facfe;
}

.admin-main {
  padding: 30px 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.users-section {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.section-header {
  padding: 25px 30px;
  background: rgba(79, 172, 254, 0.05);
  border-bottom: 1px solid rgba(79, 172, 254, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.3rem;
  font-weight: 600;
  color: #2d3748;
}

.section-title i {
  color: #4facfe;
  font-size: 1.5rem;
}

.section-stats {
  display: flex;
  gap: 20px;
}

.stat-item {
  text-align: center;
  padding: 12px 20px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 8px;
  border: 1px solid rgba(79, 172, 254, 0.2);
}

.stat-value {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: #4facfe;
  line-height: 1;
}

.stat-label {
  display: block;
  font-size: 12px;
  color: #718096;
  margin-top: 4px;
}

.table-container {
  padding: 30px;
}

.admin-table {
  border-radius: 8px;
  overflow: hidden;
}

.admin-table ::v-deep .el-table__header {
  background: rgba(79, 172, 254, 0.05);
}

.admin-table ::v-deep .el-table__header th {
  background: rgba(79, 172, 254, 0.05);
  color: #2d3748;
  font-weight: 600;
  border-bottom: 2px solid rgba(79, 172, 254, 0.1);
}

.admin-table ::v-deep .el-table__row:hover {
  background: rgba(79, 172, 254, 0.02);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.username {
  font-weight: 600;
  color: #2d3748;
}

.password-mask {
  color: #a0aec0;
  font-family: monospace;
}

.admin-dialog ::v-deep .el-dialog {
  border-radius: 16px;
  overflow: hidden;
}

.admin-dialog ::v-deep .el-dialog__header {
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  padding: 20px 30px;
}

.admin-dialog ::v-deep .el-dialog__title {
  color: white;
  font-weight: 600;
  font-size: 1.2rem;
}

.admin-dialog ::v-deep .el-dialog__headerbtn .el-dialog__close {
  color: white;
  font-size: 18px;
}

.admin-form {
  padding: 30px;
}

.admin-form ::v-deep .el-form-item__label {
  color: #4a5568;
  font-weight: 600;
}

.admin-form ::v-deep .el-input__inner {
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.admin-form ::v-deep .el-input__inner:focus {
  border-color: #4facfe;
  box-shadow: 0 0 0 3px rgba(79, 172, 254, 0.1);
}

.dialog-footer {
  padding: 20px 30px;
  background: rgba(79, 172, 254, 0.05);
  border-top: 1px solid rgba(79, 172, 254, 0.1);
  text-align: right;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .admin-header,
  .admin-main {
    padding: 20px;
  }
  
  .header-content {
    flex-direction: column;
    gap: 20px;
    align-items: flex-start;
  }
  
  .header-actions {
    width: 100%;
    justify-content: space-between;
  }
  
  .section-header {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }
  
  .table-container {
    padding: 20px;
    overflow-x: auto;
  }
  
  .admin-dialog ::v-deep .el-dialog {
    width: 95% !important;
    margin: 0 auto;
  }
}
</style>