import axios from 'axios'

/**
 * 医疗问答系统API封装
 * 基于后端API文档 v1.0
 */

// ==================== 医疗问答模块 ====================

/**
 * 智能医疗问答
 * @param {string} question - 医疗相关问题（2-500字符）
 * @returns {Promise} 返回AI回答
 */
export const askQuestion = (question) => {
  return axios.get('/question', {
    params: { question }
  }).then(response => response.data)
}

// ==================== 知识图谱模块 ====================

/**
 * 获取知识图谱数据
 * @param {string} ill - 疾病名称（可选，为空则返回全部图谱）
 * @returns {Promise} 返回图谱数据
 */
export const getGraphData = (ill = '') => {
  return axios.get('/get_graph', {
    params: { ill }
  }).then(response => response.data)
}

/**
 * 获取疾病详细信息
 * @param {string} ill - 疾病名称（支持模糊匹配）
 * @returns {Promise} 返回疾病信息列表
 */
export const getDiseaseInfo = (ill) => {
  return axios.get('/get_ill_info', {
    params: { ill }
  }).then(response => response.data)
}

/**
 * 获取统计分析数据
 * @returns {Promise} 返回统计数据
 */
export const getAnalysisData = () => {
  return axios.get('/get_analysis_data')
    .then(response => response.data)
}

// ==================== 用户管理模块 ====================

/**
 * 用户注册
 * @param {Object} userData - 用户数据
 * @param {string} userData.username - 用户名（3-50字符）
 * @param {string} userData.password - 密码（8-128字符，需包含大小写字母和数字）
 * @param {number} userData.age - 年龄（1-150）
 * @param {string} userData.gender - 性别（male/female/other/男/女/其他）
 * @returns {Promise} 返回注册结果
 */
export const register = (userData) => {
  return axios.post('/register', userData)
    .then(response => response.data)
}

/**
 * 用户登录
 * @param {Object} credentials - 登录凭证
 * @param {string} credentials.username - 用户名
 * @param {string} credentials.password - 密码
 * @returns {Promise} 返回用户信息和Token
 */
export const login = (credentials) => {
  return axios.post('/login', credentials)
    .then(response => {
      if (response.data.success && response.data.user) {
        // 保存Token到localStorage
        localStorage.setItem('access_token', response.data.user.token)
        localStorage.removeItem('is_admin')
      }
      return response.data
    })
}

/**
 * 管理员登录
 * @param {Object} credentials - 登录凭证
 * @param {string} credentials.username - 管理员账号
 * @param {string} credentials.password - 管理员密码
 * @returns {Promise} 返回管理员信息和Token
 */
export const adminLogin = (credentials) => {
  return axios.post('/Adminlogin', credentials)
    .then(response => {
      if (response.data.success && response.data.user) {
        // 保存Token和管理员标识
        localStorage.setItem('access_token', response.data.user.token)
        localStorage.setItem('is_admin', 'true')
      }
      return response.data
    })
}

/**
 * 获取所有用户列表（管理员功能）
 * @returns {Promise} 返回用户列表
 */
export const getUsers = () => {
  return axios.get('/get_users')
    .then(response => {
      if (response.data.success) {
        return response.data.users
      }
      return []
    })
}

/**
 * 添加用户（管理员功能）
 * @param {Object} userData - 用户数据
 * @returns {Promise} 返回操作结果
 */
export const addUser = (userData) => {
  return axios.post('/add_users', userData)
    .then(response => response.data)
}

/**
 * 更新用户信息
 * @param {Object} userData - 用户数据（必须包含id）
 * @returns {Promise} 返回操作结果
 */
export const updateUser = (userData) => {
  return axios.post('/update_user', userData)
    .then(response => response.data)
}

/**
 * 删除用户
 * @param {number} userId - 用户ID
 * @returns {Promise} 返回操作结果
 */
export const deleteUser = (userId) => {
  return axios.post('/delete_user', { id: userId })
    .then(response => response.data)
}

/**
 * 登出
 */
export const logout = () => {
  localStorage.removeItem('access_token')
  localStorage.removeItem('is_admin')
}

/**
 * 检查是否已登录
 * @returns {boolean}
 */
export const isLoggedIn = () => {
  return !!localStorage.getItem('access_token')
}

/**
 * 检查是否是管理员
 * @returns {boolean}
 */
export const isAdmin = () => {
  return localStorage.getItem('is_admin') === 'true'
}

// 导出所有API方法
export default {
  // 医疗问答
  askQuestion,
  
  // 知识图谱
  getGraphData,
  getDiseaseInfo,
  getAnalysisData,
  
  // 用户管理
  register,
  login,
  adminLogin,
  getUsers,
  addUser,
  updateUser,
  deleteUser,
  logout,
  isLoggedIn,
  isAdmin
}
