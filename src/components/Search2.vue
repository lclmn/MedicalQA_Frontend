<template>
  <div class="search-container">
    <div class="search-header">
      <div class="header-content">
        <h1 class="page-title">疾病信息查询</h1>
        <p class="page-description">快速检索疾病信息，获取详细的症状、治疗方案等全面医疗知识</p>
      </div>
      
      <div class="search-box">
        <div class="search-input-container">
          <el-input 
            v-model="ill" 
            placeholder="请输入疾病名称、症状或关键词进行查询..."
            size="large"
            class="search-input"
            clearable
            @keyup.enter.native="getIllInfo(ill)"
            prefix-icon="el-icon-search">
          </el-input>
          <el-button 
            @click="getIllInfo(ill)" 
            type="primary" 
            size="large"
            class="search-button"
            :loading="isLoading"
            icon="el-icon-search">
            {{ isLoading ? '查询中' : '查询' }}
          </el-button>
        </div>
        
        <div class="search-suggestions">
          <span class="suggestion-label">热门搜索：</span>
          <el-tag 
            v-for="suggestion in hotSearches" 
            :key="suggestion"
            size="small" 
            class="suggestion-tag"
            @click="searchSuggestion(suggestion)">
            {{ suggestion }}
          </el-tag>
        </div>
      </div>
    </div>

    <div class="search-results">
      <div v-if="tableData.length > 0" class="results-container">
        <div class="results-header">
          <h3>
            <i class="el-icon-document"></i>
            搜索结果 ({{ tableData.length }}条)
          </h3>
        </div>
        
        <div class="disease-grid">
          <div 
            v-for="(item, index) in tableData" 
            :key="index"
            class="disease-card"
            @click="showDetails(item)">
            <div class="card-header">
              <div class="disease-name">{{ item.data.name }}</div>
              <div class="card-actions">
                <el-button 
                  type="text" 
                  size="mini" 
                  icon="el-icon-view"
                  class="detail-btn">
                  查看详情
                </el-button>
              </div>
            </div>
            
            <div class="card-content">
              <div class="classification">
                <div class="class-item">
                  <span class="class-label">一级分类：</span>
                  <el-tag size="mini" type="primary">{{ item.data.class1 || '暂无' }}</el-tag>
                </div>
                <div class="class-item">
                  <span class="class-label">二级分类：</span>
                  <el-tag size="mini" type="success">{{ item.data.class2 || '暂无' }}</el-tag>
                </div>
              </div>
              
              <div class="preview-info">
                <div class="info-item">
                  <i class="el-icon-warning"></i>
                  <span>症状：{{ getPreviewText(item.data.symptom) }}</span>
                </div>
                <div class="info-item">
                  <i class="el-icon-s-tools"></i>
                  <span>治疗：{{ getPreviewText(item.data.cure_method) }}</span>
                </div>
              </div>
            </div>
            
            <div class="card-footer">
              <div class="meta-info">
                <span class="meta-item">
                  <i class="el-icon-user"></i>
                  {{ item.data.easy_ill_people || '暂无信息' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else-if="hasSearched && !isLoading" class="no-results">
        <div class="no-results-icon">
          <i class="el-icon-search"></i>
        </div>
        <h3>未找到相关疾病信息</h3>
        <p>请尝试使用其他关键词搜索，或检查输入的内容是否正确</p>
        <div class="suggestion-actions">
          <el-button type="text" @click="clearSearch">清空搜索</el-button>
          <el-button type="primary" @click="$router.push('/chat')">前往智能问答</el-button>
        </div>
      </div>

      <div v-else-if="!hasSearched" class="search-tips">
        <div class="tips-content">
          <div class="tip-icon">
            <i class="el-icon-info"></i>
          </div>
          <h3>搜索提示</h3>
          <ul class="tips-list">
            <li>输入疾病名称，如："感冒"、"高血压"</li>
            <li>输入症状描述，如："头痛"、"发烧"</li>
            <li>支持模糊匹配，系统会智能识别相关疾病</li>
            <li>点击热门搜索标签快速查询常见疾病</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- 疾病详情弹窗 -->
    <el-dialog 
      :visible.sync="showPopup" 
      :title="selectedData.data ? selectedData.data.name : '疾病详情'" 
      width="800px"
      class="disease-dialog"
      :before-close="handleDialogClose">
      
      <div v-if="selectedData.data" class="dialog-content">
        <div class="detail-header">
          <div class="disease-title">
            <h2>{{ selectedData.data.name }}</h2>
            <div class="disease-tags">
              <el-tag type="primary">{{ selectedData.data.class1 || '暂无分类' }}</el-tag>
              <el-tag type="success">{{ selectedData.data.class2 || '暂无分类' }}</el-tag>
            </div>
          </div>
        </div>

        <div class="detail-body">
          <div class="info-sections">
            <div class="info-section">
              <div class="section-header">
                <i class="el-icon-warning"></i>
                <h4>症状表现</h4>
              </div>
              <div class="section-content">
                {{ selectedData.data.symptom || '暂无症状信息' }}
              </div>
            </div>

            <div class="info-section">
              <div class="section-header">
                <i class="el-icon-s-tools"></i>
                <h4>治疗方法</h4>
              </div>
              <div class="section-content">
                {{ selectedData.data.cure_method || '暂无治疗信息' }}
              </div>
            </div>

            <div class="info-section">
              <div class="section-header">
                <i class="el-icon-user"></i>
                <h4>易感人群</h4>
              </div>
              <div class="section-content">
                {{ selectedData.data.easy_ill_people || '暂无人群信息' }}
              </div>
            </div>

            <div class="info-section">
              <div class="section-header">
                <i class="el-icon-money"></i>
                <h4>治疗费用</h4>
              </div>
              <div class="section-content">
                {{ selectedData.data.cure_cost || '暂无费用信息' }}
              </div>
            </div>

            <div class="info-section">
              <div class="section-header">
                <i class="el-icon-time"></i>
                <h4>治疗周期</h4>
              </div>
              <div class="section-content">
                {{ selectedData.data.healing_cycle || '暂无周期信息' }}
              </div>
            </div>

            <div class="info-section">
              <div class="section-header">
                <i class="el-icon-data-line"></i>
                <h4>治愈几率</h4>
              </div>
              <div class="section-content">
                {{ selectedData.data.cure_rate || '暂无治愈率信息' }}
              </div>
            </div>

            <div class="info-section">
              <div class="section-header">
                <i class="el-icon-connection"></i>
                <h4>传染性</h4>
              </div>
              <div class="section-content">
                <el-tag 
                  :type="selectedData.data.if_infect === '是' ? 'danger' : 'success'" 
                  size="small">
                  {{ selectedData.data.if_infect || '暂无传染信息' }}
                </el-tag>
              </div>
            </div>

            <div class="info-section">
              <div class="section-header">
                <i class="el-icon-pie-chart"></i>
                <h4>发病率</h4>
              </div>
              <div class="section-content">
                {{ selectedData.data.ill_proportion || '暂无发病率信息' }}
              </div>
            </div>
          </div>

          <div v-if="selectedData.data.source_link && selectedData.data.source_link !== '暂无信息'" class="source-section">
            <div class="section-header">
              <i class="el-icon-link"></i>
              <h4>参考来源</h4>
            </div>
            <div class="section-content">
              <el-link 
                :href="selectedData.data.source_link" 
                target="_blank" 
                type="primary"
                icon="el-icon-top-right">
                查看详细资料
              </el-link>
            </div>
          </div>
        </div>
      </div>

      <div slot="footer" class="dialog-footer">
        <el-button @click="showPopup = false">关闭</el-button>
        <el-button type="primary" @click="goToGraph">查看知识图谱</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getDiseaseInfo } from '@/api'

export default {
  name: 'Search2',
  data() {
    return {
      tableData: [],
      ill: '',
      selectedData: {},
      showPopup: false,
      isLoading: false,
      hasSearched: false,
      hotSearches: ['感冒', '高血压', '糖尿病', '冠心病', '肺炎', '胃炎']
    };
  },
  methods: {
    async getIllInfo(ill) {
      if (!ill || !ill.trim()) {
        this.$message.warning('请输入搜索关键词')
        return
      }
      
      this.isLoading = true
      this.hasSearched = true
      
      try {
        const response = await getDiseaseInfo(ill.trim())
        
        this.tableData = response || []
        console.log(this.tableData)
        
        if (this.tableData.length === 0) {
          this.$message.info("未找到相关疾病信息，请尝试其他关键词")
        } else {
          this.$message.success(`找到 ${this.tableData.length} 条相关疾病信息`)
        }
        
        this.$store.commit("setSearchEntity", ill)
      } catch (error) {
        console.error('搜索错误:', error)
        
        let errorMessage = '搜索过程中出现错误，请稍后重试'
        
        if (error.response) {
          switch (error.response.status) {
            case 400:
              errorMessage = error.response.data.error || '疾病名称格式不正确'
              break
            case 500:
              errorMessage = '服务器错误，请稍后重试'
              break
          }
        }
        
        this.$message.error(errorMessage)
        this.tableData = []
      } finally {
        this.isLoading = false
      }
    },
    
    searchSuggestion(suggestion) {
      this.ill = suggestion
      this.getIllInfo(suggestion)
    },
    
    showDetails(row) {
      this.selectedData = row
      this.showPopup = true
    },
    
    handleDialogClose(done) {
      this.selectedData = {}
      done()
    },
    
    clearSearch() {
      this.ill = ''
      this.tableData = []
      this.hasSearched = false
    },
    
    goToGraph() {
      if (this.selectedData.data && this.selectedData.data.name) {
        this.$router.push({
          path: '/graph',
          query: { search: this.selectedData.data.name }
        })
      }
    },
    
    getPreviewText(text) {
      if (!text || text === '暂无信息') return '暂无信息'
      return text.length > 50 ? text.substring(0, 50) + '...' : text
    }
  }
};
</script>

<style scoped>
.search-container {
  min-height: 100%;
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%);
}

.search-header {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  padding: 40px;
  border-radius: 16px;
  margin-bottom: 30px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.header-content {
  text-align: center;
  margin-bottom: 30px;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0 0 15px 0;
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-description {
  font-size: 1.1rem;
  color: #718096;
  margin: 0;
  line-height: 1.6;
}

.search-box {
  max-width: 800px;
  margin: 0 auto;
}

.search-input-container {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.search-input {
  flex: 1;
}

.search-input ::v-deep .el-input__inner {
  border: 2px solid rgba(79, 172, 254, 0.2);
  border-radius: 12px;
  padding: 15px 15px 15px 50px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.8);
}

.search-input ::v-deep .el-input__inner:focus {
  border-color: #4facfe;
  box-shadow: 0 0 0 3px rgba(79, 172, 254, 0.1);
  background: rgba(255, 255, 255, 0.95);
}

.search-input ::v-deep .el-input__prefix {
  color: #4facfe;
  left: 15px;
  font-size: 18px;
}

.search-button {
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border: none;
  border-radius: 12px;
  padding: 15px 30px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.search-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(79, 172, 254, 0.3);
}

.search-suggestions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.suggestion-label {
  color: #718096;
  font-size: 14px;
  font-weight: 500;
}

.suggestion-tag {
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(79, 172, 254, 0.1);
  color: #4facfe;
  border: 1px solid rgba(79, 172, 254, 0.2);
}

.suggestion-tag:hover {
  background: rgba(79, 172, 254, 0.2);
  transform: translateY(-1px);
}

.search-results {
  margin-top: 20px;
}

.results-container {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.results-header {
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 2px solid rgba(79, 172, 254, 0.1);
}

.results-header h3 {
  margin: 0;
  color: #2d3748;
  font-size: 1.5rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
}

.results-header i {
  color: #4facfe;
}

.disease-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 20px;
}

.disease-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.disease-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 30px rgba(79, 172, 254, 0.2);
  border-color: rgba(79, 172, 254, 0.3);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(79, 172, 254, 0.1);
}

.disease-name {
  font-size: 1.3rem;
  font-weight: 700;
  color: #2d3748;
}

.detail-btn {
  color: #4facfe;
  font-weight: 500;
  transition: all 0.3s ease;
}

.detail-btn:hover {
  color: #00f2fe;
}

.card-content {
  margin-bottom: 15px;
}

.classification {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 15px;
}

.class-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.class-label {
  font-size: 14px;
  color: #718096;
  min-width: 80px;
}

.preview-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  color: #4a5568;
  line-height: 1.4;
}

.info-item i {
  color: #4facfe;
  margin-top: 2px;
  flex-shrink: 0;
}

.card-footer {
  padding-top: 12px;
  border-top: 1px solid rgba(79, 172, 254, 0.1);
}

.meta-info {
  display: flex;
  align-items: center;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: #a0aec0;
}

.meta-item i {
  color: #4facfe;
}

.no-results {
  text-align: center;
  padding: 60px 20px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.no-results-icon {
  font-size: 4rem;
  color: #cbd5e0;
  margin-bottom: 20px;
}

.no-results h3 {
  color: #4a5568;
  font-size: 1.5rem;
  margin: 0 0 10px 0;
}

.no-results p {
  color: #718096;
  margin: 0 0 20px 0;
}

.suggestion-actions {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.search-tips {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.tips-content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.tip-icon {
  font-size: 3rem;
  color: #4facfe;
  margin-bottom: 20px;
}

.tips-content h3 {
  color: #2d3748;
  font-size: 1.5rem;
  margin: 0 0 20px 0;
}

.tips-list {
  text-align: left;
  color: #718096;
  line-height: 1.8;
  list-style: none;
  padding: 0;
}

.tips-list li {
  position: relative;
  padding-left: 20px;
  margin-bottom: 8px;
}

.tips-list li::before {
  content: '•';
  color: #4facfe;
  position: absolute;
  left: 0;
  font-weight: bold;
}

/* 弹窗样式 */
.disease-dialog ::v-deep .el-dialog {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.disease-dialog.no-backdrop ::v-deep .v-modal {
  background-color: transparent !important;
  pointer-events: none;
}
.disease-dialog ::v-deep .el-dialog__header {
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  padding: 20px 30px;
}

.disease-dialog ::v-deep .el-dialog__title {
  color: white;
  font-weight: 600;
  font-size: 1.3rem;
}

.disease-dialog ::v-deep .el-dialog__headerbtn .el-dialog__close {
  color: white;
  font-size: 18px;
}

.dialog-content {
  padding: 0;
}

.detail-header {
  padding: 25px 30px;
  background: rgba(79, 172, 254, 0.05);
  border-bottom: 1px solid rgba(79, 172, 254, 0.1);
}

.disease-title h2 {
  margin: 0 0 15px 0;
  color: #2d3748;
  font-size: 1.8rem;
  font-weight: 700;
}

.disease-tags {
  display: flex;
  gap: 10px;
}

.detail-body {
  padding: 30px;
}

.info-sections {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 25px;
}

.info-section {
  background: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  padding: 20px;
  border: 1px solid rgba(79, 172, 254, 0.1);
  transition: all 0.3s ease;
}

.info-section:hover {
  box-shadow: 0 4px 15px rgba(79, 172, 254, 0.1);
}

.section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(79, 172, 254, 0.1);
}

.section-header i {
  color: #4facfe;
  font-size: 16px;
}

.section-header h4 {
  margin: 0;
  color: #2d3748;
  font-size: 1rem;
  font-weight: 600;
}

.section-content {
  color: #4a5568;
  line-height: 1.6;
  font-size: 14px;
}

.source-section {
  margin-top: 25px;
  padding: 20px;
  background: rgba(79, 172, 254, 0.05);
  border-radius: 12px;
  border: 1px solid rgba(79, 172, 254, 0.2);
}

.dialog-footer {
  padding: 20px 30px;
  background: rgba(79, 172, 254, 0.05);
  border-top: 1px solid rgba(79, 172, 254, 0.1);
  text-align: right;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .search-header {
    padding: 25px 20px;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .search-input-container {
    flex-direction: column;
    gap: 10px;
  }
  
  .search-button {
    width: 100%;
  }
  
  .search-suggestions {
    justify-content: center;
  }
  
  .disease-grid {
    grid-template-columns: 1fr;
  }
  
  .results-container {
    padding: 20px;
  }
  
  .info-sections {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .disease-dialog ::v-deep .el-dialog {
    width: 95% !important;
    margin: 0 auto;
  }
}
</style>