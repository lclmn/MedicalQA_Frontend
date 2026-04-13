<template>
  <div class="graph-container">
    <div class="graph-header">
      <div class="header-content">
        <h1 class="page-title">医疗知识图谱</h1>
        <p class="page-description">
          可视化医疗知识网络，直观展示医疗实体间的复杂关联关系。<br>
          <span class="performance-tip">提示：为保证浏览器性能和流畅体验，默认仅展示部分关键节点和关系。</span>
        </p>
      </div>
      
      <div class="search-section">
        <div class="search-box">
          <el-input
            v-model="searchEntity"
            placeholder="请输入疾病名称、症状或实体名称进行关系图谱查询..."
            size="large"
            class="search-input"
            clearable
            @keyup.enter.native="getGraph"
            prefix-icon="el-icon-share">
          </el-input>
          <el-button
            @click="getGraph"
            type="primary"
            size="large"
            class="search-button"
            :loading="isLoading"
            icon="el-icon-search">
            {{ isLoading ? '构建中' : '构建图谱' }}
          </el-button>
        </div>
        
        <div class="graph-stats" v-if="graphData.length > 0">
          <div class="stat-item">
            <div class="stat-icon">
              <i class="el-icon-connection"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ graphData.length }}</span>
              <span class="stat-label">节点数量</span>
            </div>
          </div>
          
          <div class="stat-item">
            <div class="stat-icon">
              <i class="el-icon-share"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ links.length }}</span>
              <span class="stat-label">关系数量</span>
            </div>
          </div>
          
          <div class="stat-item">
            <div class="stat-icon">
              <i class="el-icon-menu"></i>
            </div>
            <div class="stat-content">
              <span class="stat-value">{{ labels.length }}</span>
              <span class="stat-label">实体类型</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="graph-content">
      <div class="graph-panel">
        <div class="panel-header">
          <div class="panel-title">
            <i class="el-icon-share"></i>
            <span>知识图谱可视化</span>
          </div>
          
          <div class="panel-controls">
            <el-tooltip content="全屏显示" placement="top">
              <el-button
                size="mini"
                icon="el-icon-full-screen"
                circle
                @click="toggleFullscreen">
              </el-button>
            </el-tooltip>
            
            <el-tooltip content="重置视图" placement="top">
              <el-button
                size="mini"
                icon="el-icon-refresh"
                circle
                @click="resetGraph">
              </el-button>
            </el-tooltip>
            
            <el-tooltip content="导出图片" placement="top">
              <el-button
                size="mini"
                icon="el-icon-download"
                circle
                @click="exportGraph">
              </el-button>
            </el-tooltip>
          </div>
        </div>
        
        <div class="graph-main" :class="{ 'fullscreen': isFullscreen }">
          <div id="main" class="main_container" ref="graphContainer"></div>
          
          <div v-if="graphData.length === 0 && !isLoading" class="empty-graph">
            <div class="empty-icon">
              <i class="el-icon-share"></i>
            </div>
            <h3>暂无图谱数据</h3>
            <p>请输入搜索关键词构建知识图谱，或尝试以下常见搜索：</p>
            <div class="quick-search">
              <el-tag
                v-for="item in quickSearches"
                :key="item"
                size="small"
                class="quick-tag"
                @click="quickSearch(item)">
                {{ item }}
              </el-tag>
            </div>
          </div>
          
          <div v-if="isLoading" class="loading-graph">
            <div class="loading-animation">
              <div class="loading-circle"></div>
              <div class="loading-circle"></div>
              <div class="loading-circle"></div>
            </div>
            <p>正在构建知识图谱...</p>
          </div>
        </div>
      </div>
      
      <div class="graph-sidebar" v-if="labels.length > 0">
        <div class="sidebar-header">
          <h3>
            <i class="el-icon-menu"></i>
            实体类型
          </h3>
        </div>
        
        <div class="entity-legend">
          <div
            v-for="label in labels"
            :key="label.name"
            class="legend-item"
            :style="{ '--legend-color': getColorByCategory(label.name) }">
            <div class="legend-color"></div>
            <span class="legend-name">{{ getChineseLabel(label.name) }}</span>
          </div>
        </div>
        
        <div class="sidebar-footer">
          <el-button
            type="text"
            size="small"
            icon="el-icon-info"
            @click="showGraphInfo = true">
            图谱说明
          </el-button>
        </div>
      </div>
    </div>

    <!-- 图谱说明弹窗 -->
    <el-dialog
      :visible.sync="showGraphInfo"
      title="知识图谱说明"
      width="600px"
      class="info-dialog">
      <div class="info-content">
        <h4>操作指南</h4>
        <ul class="operation-list">
          <li><strong>鼠标拖拽：</strong>移动整个图谱视图</li>
          <li><strong>鼠标滚轮：</strong>缩放图谱大小</li>
          <li><strong>点击节点：</strong>查看节点详细信息</li>
          <li><strong>拖拽节点：</strong>调整节点位置</li>
        </ul>
        
        <h4>图谱说明</h4>
        <ul class="description-list">
          <li>节点代表医疗实体（疾病、症状、治疗方法等）</li>
          <li>连线代表实体间的关系</li>
          <li>不同颜色表示不同类型的实体</li>
          <li>节点大小反映实体的重要程度</li>
        </ul>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getGraphData } from '@/api'

export default {
  name: 'EchartGraph',
  data() {
    return {
      graphData: [],
      links: [],
      labels: [],
      searchEntity: '',
      isLoading: false,
      isFullscreen: false,
      showGraphInfo: false,
      quickSearches: ['感冒', '高血压', '糖尿病', '心脏病', '肺炎'],
      myChart: null,
      entityNameMap: {
        'ill': '疾病',
        'symptom': '症状',
        'department': '科室',
        'cure_method': '治疗方法',
        'drug': '药物',
        'easy_ill_people': '易感人群',
        'cure_cost': '治疗费用',
        'if_infect': '传染性',
        'ill_proportion': '患病比例',
        'cure_rate': '治愈率',
        'healing_cycle': '治疗周期',
      },
    }
  },
  mounted() {
    this.getGraph()
    this.initCharts()
  },
  methods: {
    initCharts() {
      // 初始化echarts实例
      this.myChart = this.$echarts.init(document.getElementById("main"))
      
      // 绑定点击事件
      this.myChart.on('click', (params) => {
        if (params.dataType === 'node') {
          this.handleNodeClick(params.data)
        }
      })
      
      this.renderChart()
    },
    
    renderChart() {
      if (!this.myChart) return
      
      const self = this
      const categories = this.labels
      const option = {
        // 提示框的配置
        tooltip: {
          trigger: 'item',
          formatter: function (params) {
            if (params.dataType === 'node') {
              const categoryName = self.getChineseLabel(params.data.category)
              return `<div style="padding: 10px;">
                        <div style="font-weight: bold; margin-bottom: 5px;">${params.data.name}</div>
                        <div style="color: #666;">类型: ${categoryName}</div>
                      </div>`
            } else if (params.dataType === 'edge') {
              return `<div style="padding: 10px;">
                        <div style="font-weight: bold;">${params.data.name}</div>
                        <div style="color: #666;">${params.data.source} → ${params.data.target}</div>
                      </div>`
            }
          }
        },
        // 工具箱
        toolbox: {
          show: true,
          feature: {
            restore: {
              show: true,
              title: '还原'
            },
            saveAsImage: {
              show: true,
              title: '保存为图片'
            }
          },
          right: 20,
          top: 20
        },
        legend: {
          show: false
        },
        series: [{
          type: 'graph',
          layout: 'force',
          symbolSize: (value, params) => {
            return Math.max(30, Math.min(80, params.data.symbolSize || 50))
          },
          roam: true,
          edgeSymbol: ['circle', 'arrow'],
          edgeSymbolSize: [4, 10],
          force: {
            repulsion: 3000,
            edgeLength: [50, 200],
            gravity: 0.1
          },
          draggable: true,
          lineStyle: {
            color: '#4facfe',
            width: 2,
            opacity: 0.6,
            curveness: 0.1
          },
          edgeLabel: {
            show: true,
            formatter: function (params) {
              return params.data.name
            },
            fontSize: 10,
            color: '#666'
          },
          label: {
            show: true,
            position: 'inside',
            fontSize: 10,
            fontWeight: 'bold',
            color: '#fff'
          },
          itemStyle: {
            borderColor: '#fff',
            borderWidth: 2,
            shadowBlur: 10,
            shadowColor: 'rgba(0, 0, 0, 0.3)'
          },
          emphasis: {
            focus: 'adjacency',
            lineStyle: {
              width: 4,
              opacity: 0.9
            },
            itemStyle: {
              shadowBlur: 20,
              shadowColor: 'rgba(79, 172, 254, 0.5)'
            }
          },
          data: this.graphData.map((item, index) => ({
            ...item,
            itemStyle: {
              color: this.getColorByCategory(item.category)
            }
          })),
          links: this.links,
          categories: categories.map(item => ({
            name: item.name,
            itemStyle: {
              color: this.getColorByCategory(item.name)
            }
          }))
        }]
      }
      
      this.myChart.setOption(option, true)
    },
    
    async getGraph() {
      console.log("EG is called")
      this.isLoading = true
      
      try {
        const response = await getGraphData(this.searchEntity)
        
        this.graphData = response.graph_data || []
        this.links = response.links || []
        
        // 去重并过滤标签
        const uniqueLabels = []
        const labelNames = new Set()
        
        if (response.labels) {
          response.labels.forEach(label => {
            if (label.name && !labelNames.has(label.name) && label.name !== '一级分类' && label.name !== '二级分类') {
              labelNames.add(label.name)
              uniqueLabels.push(label)
            }
          })
        }
        
        this.labels = uniqueLabels
        
        if (this.graphData.length === 0 && this.searchEntity) {
          this.$message.info('未找到相关的知识图谱数据')
        }
        
        this.renderChart()
      } catch (error) {
        console.error('图谱错误:', error)
        
        let errorMessage = '构建知识图谱时出现错误'
        
        if (error.response && error.response.status === 500) {
          errorMessage = '服务器错误，请稍后重试'
        }
        
        this.$message.error(errorMessage)
      } finally {
        this.isLoading = false
      }
    },
    
    quickSearch(item) {
      this.searchEntity = item
      this.getGraph()
    },
    
    getChineseLabel(name) {
      return this.entityNameMap[name] || name
    },

    handleNodeClick(nodeData) {
      this.$message.info(`点击了节点: ${nodeData.name}`)
      // 可以在这里添加更多的节点点击处理逻辑
    },
    
    toggleFullscreen() {
      this.isFullscreen = !this.isFullscreen
      this.$nextTick(() => {
        if (this.myChart) {
          this.myChart.resize()
        }
      })
    },
    
    resetGraph() {
      if (this.myChart) {
        this.myChart.dispatchAction({
          type: 'restore'
        })
      }
    },
    
    exportGraph() {
      if (this.myChart) {
        const url = this.myChart.getDataURL({
          type: 'png',
          backgroundColor: '#fff'
        })
        const link = document.createElement('a')
        link.download = `医疗知识图谱_${new Date().getTime()}.png`
        link.href = url
        link.click()
        this.$message.success('图谱已导出')
      }
    },
    
    getColorByCategory(category) {
      const colors = {
        'ill': '#087EE1',               // 疾病 - blue
        'department': '#E14F4F',         // 科室 - red
        'symptom': '#42C98C',          // 症状 - green
        'class1': '#24C4C4',             // 一级分类 - cyan
        'class2': '#8BC924',             // 二级分类 - light green
        'easy_ill_people': '#E6C92C',  // 易感人群 - yellow
        'cure_method': '#D651D6',        // 治疗方法 - magenta
        'cure_cost': '#62D6B3',          // 治疗费用 - teal
        'if_infect': '#E6983C',         // 传染性 - orange
        'ill_proportion': '#D94545',    // 患病比例 - red
        'cure_rate': '#42C942',          // 治愈率 - bright green
        'healing_cycle': '#9342D9',      // 治疗周期 - purple
        'drug': '#ffeaa7',               // 药物 - fallback yellow
      }
      return colors[category] || '#4facfe' // Fallback color
    },
  }
}
</script>

<style scoped>
.graph-container {
  min-height: 100%;
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%);
}

.graph-header {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  padding: 40px;
  border-radius: 16px;
  margin-bottom: 20px;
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

.performance-tip {
  display: inline-block;
  margin-top: 10px;
  font-size: 0.9rem;
  color: #a0aec0;
  background-color: rgba(160, 174, 192, 0.1);
  padding: 5px 10px;
  border-radius: 6px;
}

.search-section {
  max-width: 800px;
  margin: 0 auto;
}

.search-box {
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
}

.search-input {
  flex: 1;
}

.search-input ::v-deep .el-input__inner {
  border: 2px solid rgba(79, 172, 254, 0.2);
  border-radius: 12px;
  padding: 15px 45px 15px 15px;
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

.graph-stats {
  display: flex;
  justify-content: center;
  gap: 30px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 20px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 12px;
  border: 1px solid rgba(79, 172, 254, 0.2);
}

.stat-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 16px;
}

.stat-content {
  text-align: left;
}

.stat-value {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3748;
  line-height: 1;
}

.stat-label {
  display: block;
  font-size: 12px;
  color: #718096;
  margin-top: 2px;
}

.graph-content {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 20px;
}

.graph-panel {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.panel-header {
  padding: 20px 25px;
  background: rgba(79, 172, 254, 0.05);
  border-bottom: 1px solid rgba(79, 172, 254, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.panel-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.2rem;
  font-weight: 600;
  color: #2d3748;
}

.panel-title i {
  color: #4facfe;
  font-size: 18px;
}

.panel-controls {
  display: flex;
  gap: 8px;
}

.graph-main {
  position: relative;
  height: 600px;
}

.graph-main.fullscreen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  background: white;
  height: 100vh;
}

.main_container {
  width: 100%;
  height: 100%;
}

.empty-graph {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: #718096;
}

.empty-icon {
  font-size: 4rem;
  color: #cbd5e0;
  margin-bottom: 20px;
}

.empty-graph h3 {
  color: #4a5568;
  margin: 0 0 10px 0;
}

.empty-graph p {
  margin: 0 0 20px 0;
}

.quick-search {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
}

.quick-tag {
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(79, 172, 254, 0.1);
  color: #4facfe;
  border: 1px solid rgba(79, 172, 254, 0.2);
}

.quick-tag:hover {
  background: rgba(79, 172, 254, 0.2);
  transform: translateY(-1px);
}

.loading-graph {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.loading-animation {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 20px;
}

.loading-circle {
  width: 12px;
  height: 12px;
  background: #4facfe;
  border-radius: 50%;
  animation: loading 1.4s infinite ease-in-out;
}

.loading-circle:nth-child(1) { animation-delay: 0s; }
.loading-circle:nth-child(2) { animation-delay: 0.2s; }
.loading-circle:nth-child(3) { animation-delay: 0.4s; }

@keyframes loading {
  0%, 60%, 100% {
    transform: scale(0.8);
    opacity: 0.5;
  }
  30% {
    transform: scale(1.2);
    opacity: 1;
  }
}

.graph-sidebar {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 0;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  padding: 20px 25px;
  background: rgba(79, 172, 254, 0.05);
  border-bottom: 1px solid rgba(79, 172, 254, 0.1);
}

.sidebar-header h3 {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
}

.sidebar-header i {
  color: #4facfe;
}

.entity-legend {
  padding: 20px 25px;
  flex: 1;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid rgba(79, 172, 254, 0.05);
}

.legend-item:last-child {
  border-bottom: none;
}

.legend-color {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--legend-color);
  border: 2px solid white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.legend-name {
  font-size: 14px;
  color: #4a5568;
  font-weight: 500;
}

.sidebar-footer {
  padding: 20px 25px;
  border-top: 1px solid rgba(79, 172, 254, 0.1);
  text-align: center;
}

/* 弹窗样式 */
.info-dialog ::v-deep .el-dialog {
  border-radius: 16px;
}

.info-dialog ::v-deep .el-dialog__header {
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  padding: 20px 30px;
}

.info-dialog ::v-deep .el-dialog__title {
  color: white;
  font-weight: 600;
}

.info-content {
  padding: 20px 30px;
}

.info-content h4 {
  color: #2d3748;
  margin: 0 0 15px 0;
  font-size: 1.1rem;
}

.operation-list,
.description-list {
  margin: 0 0 20px 0;
  padding-left: 20px;
  color: #4a5568;
  line-height: 1.6;
}

.operation-list li,
.description-list li {
  margin-bottom: 8px;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .graph-content {
    grid-template-columns: 1fr;
  }
  
  .graph-sidebar {
    order: -1;
  }
  
  .graph-stats {
    flex-direction: column;
    align-items: center;
    gap: 15px;
  }
}

@media (max-width: 768px) {
  .graph-header {
    padding: 25px 20px;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .search-box {
    flex-direction: column;
    gap: 10px;
  }
  
  .search-button {
    width: 100%;
  }
  
  .graph-main {
    height: 400px;
  }
  
  .panel-header {
    padding: 15px 20px;
  }
  
  .panel-controls {
    flex-wrap: wrap;
  }
}
</style>