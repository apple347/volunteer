<template>
  <div class="statistics">
    <div class="stats-header">
      <h2>志愿者权限分布统计</h2>
      <p>实时统计有发布权限和无发布权限的志愿者用户数量</p>
    </div>

    <div class="stats-content">
      <!-- 统计卡片 -->
      <div class="stats-cards">
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-number">{{ totalVolunteers }}</div>
            <div class="stat-label">总志愿者数</div>
          </div>
        </el-card>
        
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-number has-authority">{{ hasAuthorityCount }}</div>
            <div class="stat-label">有发布权限</div>
          </div>
        </el-card>
        
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-number no-authority">{{ noAuthorityCount }}</div>
            <div class="stat-label">无发布权限</div>
          </div>
        </el-card>
        
        <el-card class="stat-card">
          <div class="stat-item">
            <div class="stat-number percentage">{{ authorityPercentage }}%</div>
            <div class="stat-label">权限覆盖率</div>
          </div>
        </el-card>
      </div>

      <!-- 饼状图 -->
      <el-card class="chart-card">
        <template #header>
          <div class="chart-header">
            <span>权限分布饼状图</span>
            <el-button size="small" @click="refreshData">
              <el-icon><Refresh /></el-icon>
              刷新数据
            </el-button>
          </div>
        </template>
        <div class="chart-container">
          <v-chart 
            :option="chartOption" 
            :style="{ height: '400px', width: '100%' }"
            autoresize
          />
        </div>
      </el-card>

      <!-- 详细数据表格 -->
      <el-card class="table-card">
        <template #header>
          <span>详细统计数据</span>
        </template>
        <el-table :data="statisticsData" border stripe>
          <el-table-column prop="category" label="分类" width="200" />
          <el-table-column prop="count" label="数量" width="150" />
          <el-table-column prop="percentage" label="占比" width="150">
            <template #default="scope">
              <el-progress 
                :percentage="scope.row.percentage" 
                :color="scope.row.color"
                :stroke-width="20"
              />
            </template>
          </el-table-column>
          <el-table-column prop="description" label="说明" />
        </el-table>
      </el-card>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { ElMessage } from 'element-plus'
// import { statisticsAPI } from '@/api'

// 注册 ECharts 组件
use([
  CanvasRenderer,
  PieChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent
])

export default {
  name: 'Statistics',
  components: {
    VChart
  },
  setup() {
         // 模拟志愿者数据（实际项目中应该从API获取）
     const volunteerData = ref([
       { id: 1, username: 'volunteer001', authority: 'YES' },
       { id: 2, username: 'volunteer002', authority: 'NO' },
       { id: 3, username: 'volunteer003', authority: 'YES' },
       { id: 4, username: 'volunteer004', authority: 'NO' },
       { id: 5, username: 'volunteer005', authority: 'YES' },
       { id: 6, username: 'volunteer006', authority: 'YES' },
       { id: 7, username: 'volunteer007', authority: 'NO' },
       { id: 8, username: 'volunteer008', authority: 'YES' },
       { id: 9, username: 'volunteer009', authority: 'YES' },
       { id: 10, username: 'volunteer010', authority: 'NO' },
       { id: 11, username: 'volunteer011', authority: 'YES' },
       { id: 12, username: 'volunteer012', authority: 'YES' },
       { id: 13, username: 'volunteer013', authority: 'NO' },
       { id: 14, username: 'volunteer014', authority: 'YES' },
       { id: 15, username: 'volunteer015', authority: 'NO' }
     ])

    // 计算统计数据
    const totalVolunteers = computed(() => volunteerData.value.length)
    
    const hasAuthorityCount = computed(() => 
      volunteerData.value.filter(v => v.authority === 'YES').length
    )
    
    const noAuthorityCount = computed(() => 
      volunteerData.value.filter(v => v.authority === 'NO').length
    )
    
    const authorityPercentage = computed(() => 
      totalVolunteers.value > 0 
        ? Math.round((hasAuthorityCount.value / totalVolunteers.value) * 100)
        : 0
    )

    // 图表配置
    const chartOption = computed(() => ({
      title: {
        text: '志愿者权限分布',
        left: 'center',
        textStyle: {
          fontSize: 18,
          fontWeight: 'bold'
        }
      },
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)'
      },
      legend: {
        orient: 'vertical',
        left: 'left',
        data: ['有发布权限', '无发布权限']
      },
      series: [
        {
          name: '权限分布',
          type: 'pie',
          radius: ['40%', '70%'],
          center: ['50%', '60%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: '18',
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: [
            {
              value: hasAuthorityCount.value,
              name: '有发布权限',
              itemStyle: { color: '#67C23A' }
            },
            {
              value: noAuthorityCount.value,
              name: '无发布权限',
              itemStyle: { color: '#E6A23C' }
            }
          ]
        }
      ]
    }))

    // 详细统计数据
    const statisticsData = computed(() => [
      {
        category: '有发布权限',
        count: hasAuthorityCount.value,
        percentage: authorityPercentage.value,
        color: '#67C23A',
        description: '可以发布活动的志愿者用户'
      },
      {
        category: '无发布权限',
        count: noAuthorityCount.value,
        percentage: 100 - authorityPercentage.value,
        color: '#E6A23C',
        description: '不能发布活动的志愿者用户'
      }
    ])

    // 刷新数据
    const refreshData = () => {
      // 模拟数据刷新
      ElMessage.success('数据已刷新')
    }

    onMounted(() => {
      // 可以在这里从API加载数据
    })

    // 加载统计数据
    const loadStatisticsData = async () => {
      try {
        // const response = await statisticsAPI.getAuthorityStatistics()
        // if (response.data) {
        //   // 更新志愿者数据
        //   volunteerData.value = response.data.volunteers || volunteerData.value
        // }
      } catch (error) {
        ElMessage.error('加载统计数据失败：' + (error.message || '未知错误'))
      }
    }

          return {
        totalVolunteers,
        hasAuthorityCount,
        noAuthorityCount,
        authorityPercentage,
        chartOption,
        statisticsData,
        refreshData,
        loadStatisticsData
      }
  }
}
</script>

<style scoped>
.statistics {
  height: 100%;
}

.stats-header {
  text-align: center;
  margin-bottom: 30px;
  padding: 20px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.stats-header h2 {
  color: #303133;
  margin-bottom: 10px;
}

.stats-header p {
  color: #606266;
  margin: 0;
}

.stats-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.stat-card {
  text-align: center;
}

.stat-item {
  padding: 20px;
}

.stat-number {
  font-size: 36px;
  font-weight: bold;
  margin-bottom: 10px;
}

.stat-number.has-authority {
  color: #67C23A;
}

.stat-number.no-authority {
  color: #E6A23C;
}

.stat-number.percentage {
  color: #409EFF;
}

.stat-label {
  color: #606266;
  font-size: 14px;
}

.chart-card {
  margin-bottom: 20px;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chart-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

.table-card {
  margin-bottom: 20px;
}
</style>
