<template>
  <div class="chat-container">
    <div class="chat-header">
      <div class="header-info">
        <div class="ai-avatar">
          <i class="el-icon-cpu"></i>
        </div>
        <div class="header-text">
          <h3>AI医疗助手</h3>
          <p class="status">
            <span class="status-dot"></span>
            在线 - 基于LLM模型
          </p>
        </div>
      </div>
      <div class="header-stats">
        <div class="stat">
          <span class="stat-value">{{ messages.length - 1 }}</span>
          <span class="stat-label">对话数</span>
        </div>
      </div>
    </div>

    <div class="chat-messages" ref="messageContainer">
      <div v-for="(message, index) in messages" :key="index" 
           :class="['message', message.agent === 'user' ? 'message-right' : 'message-left']">
        <div class="message-wrapper">
          <div class="avatar">
            <div v-if="message.agent === 'user'" class="user-avatar">
              <i class="el-icon-user"></i>
            </div>
            <div v-else class="bot-avatar">
              <i class="el-icon-cpu"></i>
            </div>
          </div>
          
          <div class="message-content">
            <div class="message-info">
              <span class="sender-name">
                {{ message.agent === 'user' ? '您' : 'AI医疗助手' }}
              </span>
              <span class="message-time">{{ formatTime(new Date()) }}</span>
            </div>
            <div class="message-bubble">
              <div class="message-text">{{ message.text }}</div>
              <div v-if="message.agent === 'bot'" class="message-actions">
                <el-button 
                  size="mini" 
                  type="text" 
                  icon="el-icon-thumb" 
                  class="action-btn">
                  有用
                </el-button>
                <el-button 
                  size="mini" 
                  type="text" 
                  icon="el-icon-copy-document" 
                  class="action-btn"
                  @click="copyMessage(message.text)">
                  复制
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Loading indicator -->
      <div v-if="isLoading" class="message message-left">
        <div class="message-wrapper">
          <div class="avatar">
            <div class="bot-avatar">
              <i class="el-icon-cpu"></i>
            </div>
          </div>
          <div class="message-content">
            <div class="message-bubble loading-bubble">
              <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div class="loading-text">AI正在思考中...</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="chat-input">
      <div class="input-wrapper">
        <div class="quick-questions">
          <el-tag 
            v-for="question in quickQuestions" 
            :key="question"
            size="small" 
            class="quick-question"
            @click="sendQuickQuestion(question)">
            {{ question }}
          </el-tag>
        </div>
        
        <div class="input-area">
          <el-input
            v-model="inputMessage"
            type="textarea"
            :rows="1"
            :autosize="{ minRows: 1, maxRows: 4 }"
            placeholder="请输入您的医疗问题..."
            @keyup.enter.native="handleEnter"
            class="message-input"
            resize="none">
          </el-input>
          
          <div class="input-actions">
            <el-button 
              type="primary" 
              @click="sendMessage" 
              :disabled="!inputMessage.trim() || isLoading"
              class="send-button"
              icon="el-icon-position">
              发送
            </el-button>
          </div>
        </div>
        
        <div class="input-tip">
          <i class="el-icon-info"></i>
          提示：您可以询问疾病症状、治疗方法、用药指导等医疗相关问题
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { askQuestion } from '@/api'

export default {
  name: 'ChatPage',
  data() {
    return {
      messages: [],
      inputMessage: '',
      isLoading: false,
      quickQuestions: [
        '肺结核是否具有传染性？',
        '心肌梗死的典型症状有哪些？',
        '肝硬化的治疗方法有哪些？',
        '甲状腺结节是否会恶变？',
        '普通感冒和流感的区别是什么？',
        '骨质疏松的预防措施有哪些？'
      ]
    }
  },
  methods: {
    async sendMessage() {
      if (!this.inputMessage.trim() || this.isLoading) return
      
      // 验证问题长度
      const question = this.inputMessage.trim()
      if (question.length < 2) {
        this.$message.warning('问题至少需要2个字符')
        return
      }
      if (question.length > 500) {
        this.$message.warning('问题不能超过500个字符')
        return
      }
      
      // 添加用户消息
      this.messages.push({
        agent: 'user',
        text: question
      })

      this.inputMessage = ''
      this.isLoading = true

      // 滚动到底部
      this.$nextTick(() => {
        this.scrollToBottom()
      })

      try {
        // 调用API获取回答
        const response = await askQuestion(question)
        
        // 添加机器人回复
        this.messages.push({
          agent: 'bot',
          text: response.answer || '抱歉，我无法回答这个问题'
        })

      } catch (error) {
        console.error('问答错误:', error)
        
        let errorMessage = '抱歉，系统暂时无法处理您的问题，请稍后重试。'
        
        if (error.response) {
          switch (error.response.status) {
            case 400:
              errorMessage = error.response.data.error || '问题格式不正确'
              break
            case 429:
              errorMessage = '请求过于频繁，请稍后再试（每分钟最多30次）'
              break
            case 500:
              errorMessage = '服务器错误，请稍后重试'
              break
          }
        }
        
        this.messages.push({
          agent: 'bot',
          text: errorMessage
        })
      } finally {
        this.isLoading = false
        // 滚动到底部
        this.$nextTick(() => {
          this.scrollToBottom()
        })
      }
    },
    
    sendQuickQuestion(question) {
      this.inputMessage = question
      this.sendMessage()
    },
    
    handleEnter(event) {
      if (!event.shiftKey) {
        event.preventDefault()
        this.sendMessage()
      }
    },
    
    copyMessage(text) {
      navigator.clipboard.writeText(text).then(() => {
        this.$message.success('已复制到剪贴板')
      }).catch(() => {
        this.$message.error('复制失败')
      })
    },
    
    formatTime(date) {
      return date.toLocaleTimeString('zh-CN', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    },
    
    scrollToBottom() {
      const container = this.$refs.messageContainer
      if (container) {
        container.scrollTop = container.scrollHeight
      }
    }
  },
  mounted() {
    // 添加欢迎消息
    this.messages.push({
      agent: 'bot',
      text: '您好！我是AI医疗助手，我拥有丰富的医疗知识库，包含内科、心血管内科等多个科室的疾病信息。我可以为您提供疾病症状、治疗方法、挂号科室、治疗费用等专业咨询。请注意，我的建议仅供参考，如有严重症状请及时就医。请问您有什么医疗相关的问题吗？'
    })
    
    // 滚动到底部
    this.$nextTick(() => {
      this.scrollToBottom()
    })
  }
}
</script>

<style scoped>
.chat-container {
  height: calc(100vh - 140px);
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.02) 0%, rgba(0, 242, 254, 0.02) 100%);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.chat-header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 20px 25px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-info {
  display: flex;
  align-items: center;
}

.ai-avatar {
  width: 50px;
  height: 50px;
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  margin-right: 15px;
}

.header-text h3 {
  margin: 0 0 5px 0;
  color: #2d3748;
  font-size: 18px;
  font-weight: 600;
}

.status {
  margin: 0;
  color: #718096;
  font-size: 14px;
  display: flex;
  align-items: center;
}

.status-dot {
  width: 8px;
  height: 8px;
  background: #48bb78;
  border-radius: 50%;
  margin-right: 8px;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(72, 187, 120, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(72, 187, 120, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(72, 187, 120, 0);
  }
}

.header-stats {
  display: flex;
  align-items: center;
}

.stat {
  text-align: center;
  padding: 8px 15px;
  background: rgba(79, 172, 254, 0.1);
  border-radius: 8px;
}

.stat-value {
  display: block;
  font-size: 16px;
  font-weight: 700;
  color: #4facfe;
}

.stat-label {
  display: block;
  font-size: 12px;
  color: #718096;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 25px;
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(10px);
}

.message {
  margin-bottom: 25px;
}

.message-wrapper {
  display: flex;
  align-items: flex-start;
}

.message-left .message-wrapper {
  flex-direction: row;
}

.message-right .message-wrapper {
  flex-direction: row-reverse;
}

.avatar {
  margin: 0 12px;
  flex-shrink: 0;
}

.user-avatar,
.bot-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 16px;
}

.user-avatar {
  background: linear-gradient(45deg, #ff6b6b 0%, #ee5a24 100%);
}

.bot-avatar {
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
}

.message-content {
  max-width: 70%;
  min-width: 200px;
}

.message-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.message-right .message-info {
  flex-direction: row-reverse;
}

.sender-name {
  font-size: 14px;
  font-weight: 600;
  color: #4a5568;
}

.message-time {
  font-size: 12px;
  color: #a0aec0;
}

.message-bubble {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 15px 18px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  position: relative;
}

.message-right .message-bubble {
  background: linear-gradient(45deg, rgba(79, 172, 254, 0.9) 0%, rgba(0, 242, 254, 0.9) 100%);
  color: white;
}

.message-right .message-bubble::before {
  content: '';
  position: absolute;
  top: 10px;
  right: -8px;
  width: 0;
  height: 0;
  border-left: 8px solid rgba(79, 172, 254, 0.9);
  border-top: 8px solid transparent;
  border-bottom: 8px solid transparent;
}

.message-left .message-bubble::before {
  content: '';
  position: absolute;
  top: 10px;
  left: -8px;
  width: 0;
  height: 0;
  border-right: 8px solid rgba(255, 255, 255, 0.9);
  border-top: 8px solid transparent;
  border-bottom: 8px solid transparent;
}

.message-text {
  line-height: 1.6;
  word-wrap: break-word;
  margin-bottom: 10px;
}

.message-actions {
  display: flex;
  gap: 10px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.action-btn {
  padding: 4px 8px;
  font-size: 12px;
  color: #718096;
  transition: all 0.3s ease;
}

.action-btn:hover {
  color: #4facfe;
  background: rgba(79, 172, 254, 0.1);
}

.loading-bubble {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(79, 172, 254, 0.2);
}

.typing-indicator {
  display: flex;
  gap: 4px;
  margin-bottom: 8px;
}

.typing-indicator span {
  width: 8px;
  height: 8px;
  background: #4facfe;
  border-radius: 50%;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-indicator span:nth-child(1) { animation-delay: 0s; }
.typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
.typing-indicator span:nth-child(3) { animation-delay: 0.4s; }

@keyframes typing {
  0%, 60%, 100% {
    transform: scale(0.8);
    opacity: 0.5;
  }
  30% {
    transform: scale(1);
    opacity: 1;
  }
}

.loading-text {
  font-size: 14px;
  color: #718096;
  font-style: italic;
}

.chat-input {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding: 20px 25px;
}

.input-wrapper {
  max-width: 100%;
}

.quick-questions {
  margin-bottom: 15px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.quick-question {
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(79, 172, 254, 0.1);
  color: #4facfe;
  border: 1px solid rgba(79, 172, 254, 0.2);
}

.quick-question:hover {
  background: rgba(79, 172, 254, 0.2);
  transform: translateY(-1px);
}

.input-area {
  display: flex;
  gap: 15px;
  align-items: flex-end;
}

.message-input {
  flex: 1;
}

.message-input ::v-deep .el-textarea__inner {
  border: 2px solid rgba(79, 172, 254, 0.2);
  border-radius: 12px;
  padding: 12px 15px;
  font-size: 14px;
  resize: none;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.8);
}

.message-input ::v-deep .el-textarea__inner:focus {
  border-color: #4facfe;
  box-shadow: 0 0 0 3px rgba(79, 172, 254, 0.1);
  background: rgba(255, 255, 255, 0.95);
}

.send-button {
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  border-radius: 10px;
  padding: 12px 20px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.send-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(79, 172, 254, 0.3);
}

.send-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.input-tip {
  margin-top: 10px;
  font-size: 12px;
  color: #a0aec0;
  display: flex;
  align-items: center;
  gap: 5px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .chat-header {
    padding: 15px 20px;
  }
  
  .header-info {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .ai-avatar {
    margin-right: 0;
    margin-bottom: 10px;
  }
  
  .header-stats {
    display: none;
  }
  
  .chat-messages {
    padding: 20px 15px;
  }
  
  .message-content {
    max-width: 85%;
  }
  
  .quick-questions {
    flex-direction: column;
  }
  
  .input-area {
    flex-direction: column;
    gap: 10px;
  }
  
  .send-button {
    width: 100%;
  }
}

/* 滚动条样式 */
.chat-messages::-webkit-scrollbar {
  width: 6px;
}

.chat-messages::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
}

.chat-messages::-webkit-scrollbar-thumb {
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 3px;
}
</style> 