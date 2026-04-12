<template>
  <div class="homepage">
    <div class="hero-section">
      <div class="hero-content">
        <div class="title-section">
          <h1 class="main-title">
            <span class="title-line">医疗知识图谱</span>
            <span class="title-line">智能问答系统</span>
          </h1>
          <p class="subtitle">智能医疗知识服务平台</p>
          <p class="description">
            利用先进的自然语言处理和知识图谱技术，为您提供精准、权威的医疗知识查询和智能问答服务
          </p>
        </div>
        
        <div class="stats-section">
          <div class="stat-item">
            <div class="stat-icon">
              <i class="el-icon-s-data"></i>
            </div>
            <div class="stat-content">
              <h3>1.6万+</h3>
              <p>医疗实体</p>
            </div>
          </div>
          
          <div class="stat-item">
            <div class="stat-icon">
              <i class="el-icon-connection"></i>
            </div>
            <div class="stat-content">
              <h3>7.4万+</h3>
              <p>知识关系</p>
            </div>
          </div>
        </div>
      </div>
      
      <div class="hero-visual">
        <div class="floating-elements">
          <div class="medical-icon medical-icon-1">⚕️</div>
          <div class="medical-icon medical-icon-2">🧬</div>
          <div class="medical-icon medical-icon-3">🔬</div>
          <div class="medical-icon medical-icon-4">💊</div>
          <div class="medical-icon medical-icon-5">🏥</div>
          <div class="medical-icon medical-icon-6">📊</div>
        </div>
        
        <div class="connection-lines">
          <svg viewBox="0 0 400 300" class="connection-svg">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style="stop-color:#4facfe;stop-opacity:0" />
                <stop offset="50%" style="stop-color:#4facfe;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#00f2fe;stop-opacity:0" />
              </linearGradient>
            </defs>
            <path class="connection-line" d="M50 50 Q200 150 350 100" stroke="url(#lineGradient)" stroke-width="2" fill="none"/>
            <path class="connection-line" d="M100 200 Q200 100 300 250" stroke="url(#lineGradient)" stroke-width="2" fill="none"/>
            <path class="connection-line" d="M50 250 Q150 50 350 200" stroke="url(#lineGradient)" stroke-width="2" fill="none"/>
          </svg>
        </div>
      </div>
    </div>
    
    <div class="features-section">
      <h2 class="section-title">核心功能</h2>
      <div class="features-grid">
        <div class="feature-card" @click="navigateTo('graph')">
          <div class="feature-icon">
            <i class="el-icon-share"></i>
          </div>
          <h3>知识图谱</h3>
          <p>可视化医疗知识网络，直观展示疾病、症状、治疗方法等医疗实体间的关联关系</p>
          <div class="feature-arrow">
            <i class="el-icon-arrow-right"></i>
          </div>
        </div>
        
        <div class="feature-card" @click="navigateTo('IllSearch')">
          <div class="feature-icon">
            <i class="el-icon-search"></i>
          </div>
          <h3>疾病查询</h3>
          <p>快速检索疾病信息，获取详细的症状、治疗方案、预后等全面医疗知识</p>
          <div class="feature-arrow">
            <i class="el-icon-arrow-right"></i>
          </div>
        </div>
        
        <div class="feature-card" @click="navigateTo('chat')">
          <div class="feature-icon">
            <i class="el-icon-chat-line-round"></i>
          </div>
          <h3>智能问答</h3>
          <p>专业的医疗知识问答服务，为您提供准确的医疗咨询和建议</p>
          <div class="feature-arrow">
            <i class="el-icon-arrow-right"></i>
          </div>
        </div>
      </div>
    </div>
    
    <div class="tech-section">
      <h2 class="section-title">技术特色</h2>
      <div class="tech-grid">
        <div class="tech-item">
          <div class="tech-icon">🤖</div>
          <h4>智能问答</h4>
          <p>采用先进的BERT模型进行自然语言理解</p>
        </div>
        <div class="tech-item">
          <div class="tech-icon">🕸️</div>
          <h4>知识图谱</h4>
          <p>构建完整的医疗知识网络结构</p>
        </div>
        <div class="tech-item">
          <div class="tech-icon">🎯</div>
          <h4>精准匹配</h4>
          <p>多层次语义理解和智能匹配</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomePage',
  methods: {
    navigateTo(route) {
      this.$router.push('/' + route);
    }
  },
  mounted() {
    // 添加入场动画
    this.$nextTick(() => {
      const elements = document.querySelectorAll('.feature-card, .stat-item, .tech-item');
      elements.forEach((el, index) => {
        setTimeout(() => {
          el.style.transform = 'translateY(0)';
          el.style.opacity = '1';
        }, index * 100);
      });
    });
  }
}
</script>

<style scoped>
.homepage {
  min-height: 100vh;
  padding: 0;
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%);
}

.hero-section {
  padding: 60px 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  min-height: 70vh;
  position: relative;
  overflow: hidden;
}

.hero-content {
  z-index: 2;
}

.title-section {
  margin-bottom: 50px;
}

.main-title {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.2;
  margin: 0 0 20px 0;
  display: flex;
  flex-direction: column;
}

.title-line {
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: textShine 3s ease-in-out infinite;
}

@keyframes textShine {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.subtitle {
  font-size: 1.5rem;
  color: #4a5568;
  font-weight: 600;
  margin: 0 0 15px 0;
}

.description {
  font-size: 1.1rem;
  color: #718096;
  line-height: 1.6;
  margin: 0;
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
}

.stat-item {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 25px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  transform: translateY(20px);
  opacity: 0;
}

.stat-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(79, 172, 254, 0.2);
}

.stat-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 15px auto;
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
}

.stat-content h3 {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0 0 5px 0;
}

.stat-content p {
  color: #718096;
  font-size: 0.9rem;
  margin: 0;
}

.hero-visual {
  position: relative;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.floating-elements {
  position: relative;
  width: 100%;
  height: 100%;
}

.medical-icon {
  position: absolute;
  font-size: 2.5rem;
  opacity: 0.8;
  animation: float 6s ease-in-out infinite;
}

.medical-icon-1 { top: 10%; left: 20%; animation-delay: 0s; }
.medical-icon-2 { top: 20%; right: 15%; animation-delay: 1s; }
.medical-icon-3 { top: 50%; left: 10%; animation-delay: 2s; }
.medical-icon-4 { bottom: 30%; right: 20%; animation-delay: 3s; }
.medical-icon-5 { bottom: 10%; left: 30%; animation-delay: 4s; }
.medical-icon-6 { top: 40%; right: 40%; animation-delay: 5s; }

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-15px) rotate(5deg);
  }
  66% {
    transform: translateY(-5px) rotate(-5deg);
  }
}

.connection-lines {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0.3;
}

.connection-svg {
  width: 100%;
  height: 100%;
}

.connection-line {
  stroke-dasharray: 5, 5;
  animation: dash 4s linear infinite;
}

@keyframes dash {
  to {
    stroke-dashoffset: -20;
  }
}

.features-section {
  padding: 80px 40px;
  background: rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(10px);
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0 0 60px 0;
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.feature-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 35px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transform: translateY(20px);
  opacity: 0;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.feature-card:hover::before {
  opacity: 1;
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(79, 172, 254, 0.2);
}

.feature-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 25px auto;
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 32px;
  position: relative;
  z-index: 1;
}

.feature-card h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0 0 15px 0;
  position: relative;
  z-index: 1;
}

.feature-card p {
  color: #718096;
  line-height: 1.6;
  margin: 0 0 20px 0;
  position: relative;
  z-index: 1;
}

.feature-arrow {
  position: absolute;
  bottom: 20px;
  right: 25px;
  color: #4facfe;
  font-size: 18px;
  opacity: 0;
  transform: translateX(-10px);
  transition: all 0.3s ease;
}

.feature-card:hover .feature-arrow {
  opacity: 1;
  transform: translateX(0);
}

.tech-section {
  padding: 80px 40px;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  max-width: 1000px;
  margin: 0 auto;
}

.tech-item {
  text-align: center;
  padding: 30px;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  transform: translateY(20px);
  opacity: 0;
}

.tech-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
}

.tech-icon {
  font-size: 3rem;
  margin-bottom: 20px;
  display: block;
}

.tech-item h4 {
  font-size: 1.3rem;
  font-weight: 600;
  color: #2d3748;
  margin: 0 0 10px 0;
}

.tech-item p {
  color: #718096;
  line-height: 1.5;
  margin: 0;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .hero-section {
    grid-template-columns: 1fr;
    gap: 40px;
    text-align: center;
  }
  
  .stats-section {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding: 40px 20px;
  }
  
  .main-title {
    font-size: 2.5rem;
  }
  
  .subtitle {
    font-size: 1.2rem;
  }
  
  .features-section,
  .tech-section {
    padding: 60px 20px;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .stats-section {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }
  
  .features-grid,
  .tech-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>