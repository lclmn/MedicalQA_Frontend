<template>
  <div class="analysis-container">
    <div class="analysis-header">
      <div class="header-content">
        <h1 class="page-title">数据分析中心</h1>
        <p class="page-description">挖掘医疗数据价值，提供多维度统计分析和可视化展示</p>
      </div>
      
      <div class="stats-overview" v-if="analysisData.node_counts.length > 0">
        <div class="overview-card">
          <div class="card-icon">
            <i class="el-icon-pie-chart"></i>
          </div>
          <div class="card-content">
            <h3>{{ getTotalNodes() }}</h3>
            <p>医疗实体总数</p>
          </div>
        </div>
        
        <div class="overview-card">
          <div class="card-icon">
            <i class="el-icon-data-line"></i>
          </div>
          <div class="card-content">
            <h3>{{ analysisData.class1_ill_counts.length }}</h3>
            <p>疾病分类数</p>
          </div>
        </div>
        
        <div class="overview-card">
          <div class="card-icon">
            <i class="el-icon-warning"></i>
          </div>
          <div class="card-content">
            <h3>{{ getInfectiousCount() }}</h3>
            <p>传染性疾病</p>
          </div>
        </div>
        
        <div class="overview-card">
          <div class="card-icon">
            <i class="el-icon-time"></i>
          </div>
          <div class="card-content">
            <h3>{{ analysisData.healing_cycle_counts.length }}</h3>
            <p>治疗周期类型</p>
          </div>
        </div>
      </div>
    </div>

    <div v-if="isLoading" class="loading-section">
      <div class="loading-content">
        <div class="loading-animation">
          <div class="loading-spinner"></div>
        </div>
        <p>正在加载数据分析...</p>
      </div>
    </div>

    <div v-else-if="analysisData.node_counts.length > 0" class="charts-section">
      <div class="charts-grid">
        <div class="chart-card">
          <div class="chart-header">
            <div class="chart-title">
              <i class="el-icon-pie-chart"></i>
              <span>各类节点数量统计</span>
            </div>
            <div class="chart-actions">
              <el-button 
                size="mini" 
                icon="el-icon-download" 
                circle
                @click="exportChart('node-counts-chart')">
              </el-button>
            </div>
          </div>
          <div class="chart-container" id="node-counts-chart"></div>
        </div>

        <div class="chart-card">
          <div class="chart-header">
            <div class="chart-title">
              <i class="el-icon-data-line"></i>
              <span>一级分类下的疾病数量</span>
            </div>
            <div class="chart-actions">
              <el-button 
                size="mini" 
                icon="el-icon-download" 
                circle
                @click="exportChart('class1-ill-counts-chart')">
              </el-button>
            </div>
          </div>
          <div class="chart-container" id="class1-ill-counts-chart"></div>
        </div>

        <div class="chart-card">
          <div class="chart-header">
            <div class="chart-title">
              <i class="el-icon-warning"></i>
              <span>传染性疾病比例</span>
            </div>
            <div class="chart-actions">
              <el-button 
                size="mini" 
                icon="el-icon-download" 
                circle
                @click="exportChart('infectious-counts-chart')">
              </el-button>
            </div>
          </div>
          <div class="chart-container" id="infectious-counts-chart"></div>
        </div>

        <div class="chart-card">
          <div class="chart-header">
            <div class="chart-title">
              <i class="el-icon-time"></i>
              <span>治疗周期分布</span>
            </div>
            <div class="chart-actions">
              <el-button 
                size="mini" 
                icon="el-icon-download" 
                circle
                @click="exportChart('healing-cycle-counts-chart')">
              </el-button>
            </div>
          </div>
          <div class="chart-container" id="healing-cycle-counts-chart"></div>
        </div>
      </div>

      <div class="insights-section">
        <div class="insights-header">
          <h3>
            <i class="el-icon-light-rain"></i>
            数据洞察
          </h3>
        </div>
        
        <div class="insights-grid">
          <div class="insight-card">
            <div class="insight-icon">
              <i class="el-icon-trophy"></i>
            </div>
            <div class="insight-content">
              <h4>最大疾病分类</h4>
              <p>{{ getLargestCategory() }}</p>
            </div>
          </div>
          
          <div class="insight-card">
            <div class="insight-icon">
              <i class="el-icon-warning"></i>
            </div>
            <div class="insight-content">
              <h4>传染病占比</h4>
              <p>{{ getInfectiousPercentage() }}%</p>
            </div>
          </div>
          
          <div class="insight-card">
            <div class="insight-icon">
              <i class="el-icon-time"></i>
            </div>
            <div class="insight-content">
              <h4>常见治疗周期</h4>
              <p>{{ getCommonCycle() }}</p>
            </div>
          </div>
          
          <div class="insight-card">
            <div class="insight-icon">
              <i class="el-icon-data-analysis"></i>
            </div>
            <div class="insight-content">
              <h4>数据完整度</h4>
              <p>{{ getDataCompleteness() }}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="empty-analysis">
      <div class="empty-icon">
        <i class="el-icon-data-analysis"></i>
      </div>
      <h3>暂无分析数据</h3>
      <p>系统正在收集数据，请稍后查看分析结果</p>
      <el-button type="primary" @click="fetchAnalysisData" icon="el-icon-refresh">
        刷新数据
      </el-button>
    </div>
  </div>
</template>

<script>
import { getAnalysisData } from '@/api'

export default {
  name: 'AnalysisPage',
  data() {
    return {
      analysisData: {
        node_counts: [],
        class1_ill_counts: [],
        infectious_counts: [],
        healing_cycle_counts: [],
      },
      isLoading: false,
      charts: {}
    };
  },
  mounted() {
    this.fetchAnalysisData()
  },
  methods: {
    async fetchAnalysisData() {
      this.isLoading = true
      try {
        const response = await getAnalysisData()
        this.analysisData = response.data || response
        
        this.$nextTick(() => {
          this.initCharts()
        })
        
        this.$message.success('数据分析加载完成')
      } catch (error) {
        console.error('分析数据错误:', error)
        this.$message.error('加载分析数据时出现错误')
      } finally {
        this.isLoading = false
      }
    },
    
    initCharts() {
      if (this.analysisData.node_counts && this.analysisData.node_counts.length > 0) {
        this.initPieChart(
          "node-counts-chart",
          "各类节点数量统计",
          this.analysisData.node_counts
        )
      }
      
      if (this.analysisData.class1_ill_counts && this.analysisData.class1_ill_counts.length > 0) {
        this.initBarChart(
          "class1-ill-counts-chart",
          "一级分类下的疾病数量",
          this.analysisData.class1_ill_counts
        )
      }
      
      if (this.analysisData.infectious_counts && this.analysisData.infectious_counts.length > 0) {
        this.initPieChart(
          "infectious-counts-chart",
          "传染性疾病比例",
          this.analysisData.infectious_counts
        )
      }
      
      if (this.analysisData.healing_cycle_counts && this.analysisData.healing_cycle_counts.length > 0) {
        this.initBarChart(
          "healing-cycle-counts-chart",
          "治疗周期分布",
          this.analysisData.healing_cycle_counts
        )
      }
    },
    
    initPieChart(elementId, title, data) {
      const chartDom = document.getElementById(elementId)
      if (!chartDom) return
      
      const chart = this.$echarts.init(chartDom)
      this.charts[elementId] = chart
      
      const colors = ['#4facfe', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeaa7', '#dda0dd', '#98d8c8']
      
      const option = {
        title: {
          text: title,
          left: 'center',
          top: 20,
          textStyle: {
            fontSize: 16,
            fontWeight: 600,
            color: '#2d3748'
          }
        },
        tooltip: {
          trigger: "item",
          formatter: "{a} <br/>{b} : {c} ({d}%)",
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          borderColor: '#4facfe',
          borderWidth: 1,
          textStyle: {
            color: '#2d3748'
          }
        },
        legend: {
          orient: "vertical",
          left: "left",
          top: "middle",
          data: data.map((item) => item.name),
          textStyle: {
            color: '#4a5568'
          }
        },
        series: [
          {
            name: title,
            type: "pie",
            radius: ["40%", "70%"],
            center: ["60%", "55%"],
            data: data.map((item, index) => ({
              ...item,
              itemStyle: {
                color: colors[index % colors.length]
              }
            })),
            emphasis: {
              itemStyle: {
                shadowBlur: 20,
                shadowOffsetX: 0,
                shadowColor: "rgba(0, 0, 0, 0.3)",
              },
            },
            label: {
              show: true,
              formatter: '{b}\n{d}%',
              fontSize: 12,
              color: '#4a5568'
            },
            labelLine: {
              show: true,
              lineStyle: {
                color: '#4facfe'
              }
            }
          },
        ],
        color: colors
      }
      
      chart.setOption(option)
    },
    
    initBarChart(elementId, title, data) {
      const chartDom = document.getElementById(elementId)
      if (!chartDom) return
      
      const chart = this.$echarts.init(chartDom)
      this.charts[elementId] = chart
      
      const option = {
        title: {
          text: title,
          left: 'center',
          top: 20,
          textStyle: {
            fontSize: 16,
            fontWeight: 600,
            color: '#2d3748'
          }
        },
        tooltip: {
          trigger: "axis",
          axisPointer: {
            type: "shadow",
          },
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          borderColor: '#4facfe',
          borderWidth: 1,
          textStyle: {
            color: '#2d3748'
          }
        },
        grid: {
          top: 80,
          left: 60,
          right: 30,
          bottom: 80
        },
        xAxis: {
          type: "category",
          data: data.map((item) => item.name),
          axisLabel: {
            interval: 0,
            rotate: 30,
            color: '#4a5568',
            fontSize: 12
          },
          axisLine: {
            lineStyle: {
              color: '#cbd5e0'
            }
          }
        },
        yAxis: {
          type: "value",
          axisLabel: {
            color: '#4a5568'
          },
          axisLine: {
            lineStyle: {
              color: '#cbd5e0'
            }
          },
          splitLine: {
            lineStyle: {
              color: '#e2e8f0'
            }
          }
        },
        series: [
          {
            data: data.map((item) => ({
              value: item.value,
              itemStyle: {
                color: new this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: '#4facfe' },
                  { offset: 1, color: '#00f2fe' }
                ])
              }
            })),
            type: "bar",
            barWidth: '60%',
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowColor: 'rgba(79, 172, 254, 0.3)'
              }
            }
          },
        ],
      }
      
      chart.setOption(option)
    },
    
    exportChart(chartId) {
      const chart = this.charts[chartId]
      if (chart) {
        const url = chart.getDataURL({
          type: 'png',
          backgroundColor: '#fff'
        })
        const link = document.createElement('a')
        link.download = `${chartId}_${new Date().getTime()}.png`
        link.href = url
        link.click()
        this.$message.success('图表已导出')
      }
    },
    
    getTotalNodes() {
      if (!this.analysisData.node_counts) return 0
      return this.analysisData.node_counts.reduce((sum, item) => sum + item.value, 0)
    },
    
    getInfectiousCount() {
      if (!this.analysisData.infectious_counts) return 0
      const infectious = this.analysisData.infectious_counts.find(item => 
        item.name === '是' || item.name === '传染'
      )
      return infectious ? infectious.value : 0
    },
    
    getInfectiousPercentage() {
      if (!this.analysisData.infectious_counts || this.analysisData.infectious_counts.length === 0) return 0
      const total = this.analysisData.infectious_counts.reduce((sum, item) => sum + item.value, 0)
      const infectious = this.getInfectiousCount()
      return total > 0 ? Math.round((infectious / total) * 100) : 0
    },
    
    getLargestCategory() {
      if (!this.analysisData.class1_ill_counts || this.analysisData.class1_ill_counts.length === 0) {
        return '暂无数据'
      }
      const largest = this.analysisData.class1_ill_counts.reduce((prev, current) => 
        prev.value > current.value ? prev : current
      )
      return `${largest.name} (${largest.value}个)`
    },
    
    getCommonCycle() {
      if (!this.analysisData.healing_cycle_counts || this.analysisData.healing_cycle_counts.length === 0) {
        return '暂无数据'
      }
      const common = this.analysisData.healing_cycle_counts[0]
      return common ? common.name : '暂无数据'
    },
    
    getDataCompleteness() {
      // 简单的数据完整度计算
      const totalFields = 4 // 四个主要数据字段
      const completedFields = [
        this.analysisData.node_counts && this.analysisData.node_counts.length > 0,
        this.analysisData.class1_ill_counts && this.analysisData.class1_ill_counts.length > 0,
        this.analysisData.infectious_counts && this.analysisData.infectious_counts.length > 0,
        this.analysisData.healing_cycle_counts && this.analysisData.healing_cycle_counts.length > 0
      ].filter(Boolean).length
      
      return Math.round((completedFields / totalFields) * 100)
    }
  },
};
</script>

<style scoped>
.analysis-container {
  min-height: 100%;
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.05) 0%, rgba(0, 242, 254, 0.05) 100%);
}

.analysis-header {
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
  margin-bottom: 40px;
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

.stats-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.overview-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 25px;
  display: flex;
  align-items: center;
  gap: 20px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.overview-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(79, 172, 254, 0.2);
}

.card-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  flex-shrink: 0;
}

.card-content h3 {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  margin: 0 0 5px 0;
  line-height: 1;
}

.card-content p {
  color: #718096;
  margin: 0;
  font-size: 14px;
}

.loading-section {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.loading-content {
  text-align: center;
  color: #718096;
}

.loading-animation {
  margin-bottom: 20px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(79, 172, 254, 0.2);
  border-top: 4px solid #4facfe;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.charts-section {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
  gap: 25px;
}

.chart-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
}

.chart-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 35px rgba(79, 172, 254, 0.15);
}

.chart-header {
  padding: 20px 25px;
  background: rgba(79, 172, 254, 0.05);
  border-bottom: 1px solid rgba(79, 172, 254, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chart-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  color: #2d3748;
}

.chart-title i {
  color: #4facfe;
  font-size: 16px;
}

.chart-actions {
  display: flex;
  gap: 5px;
}

.chart-container {
  width: 100%;
  height: 400px;
  padding: 20px;
}

.insights-section {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.insights-header {
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 2px solid rgba(79, 172, 254, 0.1);
}

.insights-header h3 {
  margin: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.5rem;
  font-weight: 600;
  color: #2d3748;
}

.insights-header i {
  color: #4facfe;
}

.insights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.insight-card {
  background: rgba(79, 172, 254, 0.05);
  border-radius: 12px;
  padding: 20px;
  border: 1px solid rgba(79, 172, 254, 0.1);
  transition: all 0.3s ease;
}

.insight-card:hover {
  background: rgba(79, 172, 254, 0.08);
  transform: translateY(-2px);
}

.insight-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(45deg, #4facfe 0%, #00f2fe 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  margin-bottom: 15px;
}

.insight-content h4 {
  margin: 0 0 8px 0;
  color: #2d3748;
  font-size: 1rem;
  font-weight: 600;
}

.insight-content p {
  margin: 0;
  color: #4facfe;
  font-size: 1.2rem;
  font-weight: 700;
}

.empty-analysis {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 60px 20px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  text-align: center;
}

.empty-icon {
  font-size: 4rem;
  color: #cbd5e0;
  margin-bottom: 20px;
}

.empty-analysis h3 {
  color: #4a5568;
  font-size: 1.5rem;
  margin: 0 0 10px 0;
}

.empty-analysis p {
  color: #718096;
  margin: 0 0 30px 0;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .analysis-header {
    padding: 25px 20px;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .stats-overview {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 15px;
  }
  
  .overview-card {
    padding: 20px;
    gap: 15px;
  }
  
  .card-icon {
    width: 50px;
    height: 50px;
    font-size: 20px;
  }
  
  .card-content h3 {
    font-size: 1.5rem;
  }
  
  .charts-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .chart-container {
    height: 300px;
    padding: 15px;
  }
  
  .insights-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .insights-section {
    padding: 20px;
  }
}

@media (max-width: 480px) {
  .stats-overview {
    grid-template-columns: 1fr;
  }
  
  .overview-card {
    flex-direction: column;
    text-align: center;
  }
  
  .chart-header {
    padding: 15px 20px;
    flex-direction: column;
    gap: 10px;
    align-items: flex-start;
  }
}
</style>