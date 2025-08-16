<template>
  <div class="volunteer-management">
    <!-- 搜索栏 -->
    <div class="toolbar">
      <div class="search-section">
        <el-input
          v-model="searchUsername"
          placeholder="请输入志愿者用户名搜索"
          style="width: 300px"
          clearable
          @input="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>
    </div>

    <!-- 志愿者表格 -->
    <el-card class="table-card">
      <el-table
        :data="filteredVolunteerList"
        style="width: 100%"
        border
        stripe
        v-loading="loading"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="username" label="用户名" width="120" />
        <el-table-column prop="password" label="密码" width="120" show-overflow-tooltip />
        <el-table-column prop="role" label="角色" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.role === 'ADMIN' ? 'danger' : 'info'">
              {{ scope.row.role === 'ADMIN' ? '管理员' : '普通用户' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="email" label="邮箱" width="180" show-overflow-tooltip />
        <el-table-column label="头像" width="80">
          <template #default="scope">
            <el-avatar
              :size="40"
              :src="scope.row.avatar || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"
            />
          </template>
        </el-table-column>
        <el-table-column prop="authority" label="发布权限" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.authority === 'YES' ? 'success' : 'warning'">
              {{ scope.row.authority === 'YES' ? '有权限' : '无权限' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <div class="action-buttons">
              <el-button size="small" type="primary" @click="editVolunteer(scope.row)">
                编辑
              </el-button>
              <el-button 
                size="small" 
                :type="scope.row.authority === 'YES' ? 'warning' : 'success'"
                @click="toggleAuthority(scope.row)"
              >
                {{ scope.row.authority === 'YES' ? '取消权限' : '授予权限' }}
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 编辑志愿者对话框 -->
    <el-dialog
      v-model="dialogVisible"
      title="编辑志愿者信息"
      width="500px"
      @close="resetForm"
    >
      <el-form
        ref="volunteerFormRef"
        :model="volunteerForm"
        :rules="volunteerRules"
        label-width="100px"
      >
        <el-form-item label="用户名" prop="username">
          <el-input v-model="volunteerForm.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            v-model="volunteerForm.password"
            type="password"
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="volunteerForm.role" placeholder="请选择角色" style="width: 100%">
            <el-option label="普通用户" value="USER" />
            <el-option label="管理员" value="ADMIN" />
          </el-select>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="volunteerForm.email" placeholder="请输入邮箱地址" />
        </el-form-item>
        <el-form-item label="头像" prop="avatar">
          <el-input v-model="volunteerForm.avatar" placeholder="请输入头像URL地址" />
        </el-form-item>
        <el-form-item label="发布权限" prop="authority">
          <el-radio-group v-model="volunteerForm.authority">
            <el-radio label="YES">有权限</el-radio>
            <el-radio label="NO">无权限</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitForm">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
// import { volunteerAPI } from '@/api'

export default {
  name: 'VolunteerManagement',
  setup() {
    const loading = ref(false)
    const searchUsername = ref('')
    const dialogVisible = ref(false)
    const volunteerFormRef = ref(null)
    
         // 志愿者列表（模拟数据）
     const volunteerList = ref([
       {
         id: 1,
         username: 'volunteer001',
         password: 'password123',
         role: 'USER',
         email: 'volunteer001@example.com',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
         authority: 'YES'
       },
       {
         id: 2,
         username: 'volunteer002',
         password: 'password456',
         role: 'USER',
         email: 'volunteer002@example.com',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
         authority: 'NO'
       },
       {
         id: 3,
         username: 'volunteer003',
         password: 'password789',
         role: 'ADMIN',
         email: 'volunteer003@example.com',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
         authority: 'YES'
       },
       {
         id: 4,
         username: 'volunteer004',
         password: 'password012',
         role: 'USER',
         email: 'volunteer004@example.com',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
         authority: 'NO'
       },
       {
         id: 5,
         username: 'volunteer005',
         password: 'password345',
         role: 'USER',
         email: 'volunteer005@example.com',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
         authority: 'YES'
       },
       {
         id: 6,
         username: 'volunteer006',
         password: 'password678',
         role: 'ADMIN',
         email: 'volunteer006@example.com',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
         authority: 'YES'
       },
       {
         id: 7,
         username: 'volunteer007',
         password: 'password901',
         role: 'USER',
         email: 'volunteer007@example.com',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
         authority: 'NO'
       },
       {
         id: 8,
         username: 'volunteer008',
         password: 'password234',
         role: 'USER',
         email: 'volunteer008@example.com',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
         authority: 'YES'
       }
     ])

    // 表单数据
    const volunteerForm = reactive({
      id: null,
      username: '',
      password: '',
      role: '',
      email: '',
      avatar: '',
      authority: ''
    })

    // 表单验证规则
    const volunteerRules = {
      username: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
      ],
      password: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
      ],
      role: [
        { required: true, message: '请选择角色', trigger: 'change' }
      ],
      email: [
        { required: true, message: '请输入邮箱地址', trigger: 'blur' },
        { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
      ],
      authority: [
        { required: true, message: '请选择发布权限', trigger: 'change' }
      ]
    }

    // 计算属性
    const filteredVolunteerList = computed(() => {
      if (!searchUsername.value) {
        return volunteerList.value
      }
      return volunteerList.value.filter(volunteer => 
        volunteer.username.toLowerCase().includes(searchUsername.value.toLowerCase())
      )
    })

    // 方法
    const handleSearch = () => {
      // 搜索逻辑已在计算属性中实现
    }

    const editVolunteer = (row) => {
      Object.assign(volunteerForm, row)
      dialogVisible.value = true
    }

    const toggleAuthority = (row) => {
      const action = row.authority === 'YES' ? '取消' : '授予'
      const newAuthority = row.authority === 'YES' ? 'NO' : 'YES'
      
      ElMessageBox.confirm(
        `确定要${action}用户 "${row.username}" 的发布权限吗？`,
        '权限变更',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }
      ).then(async () => {
        try {
          loading.value = true
          // await volunteerAPI.toggleAuthority(row.id, newAuthority)
          row.authority = newAuthority
          ElMessage.success(`${action}权限成功`)
        } catch (error) {
          ElMessage.error('权限变更失败：' + (error.message || '未知错误'))
        } finally {
          loading.value = false
        }
      }).catch(() => {
        // 用户取消操作
      })
    }

    const submitForm = async () => {
      if (!volunteerFormRef.value) return
      
      try {
        await volunteerFormRef.value.validate()
        loading.value = true
        
        // await volunteerAPI.updateVolunteer(volunteerForm.id, volunteerForm)
        const index = volunteerList.value.findIndex(item => item.id === volunteerForm.id)
        if (index > -1) {
          Object.assign(volunteerList.value[index], { ...volunteerForm })
        }
        ElMessage.success('编辑成功')
        
        dialogVisible.value = false
        resetForm()
      } catch (error) {
        ElMessage.error('编辑失败：' + (error.message || '未知错误'))
      } finally {
        loading.value = false
      }
    }

    const resetForm = () => {
      if (volunteerFormRef.value) {
        volunteerFormRef.value.resetFields()
      }
      Object.assign(volunteerForm, {
        id: null,
        username: '',
        password: '',
        role: '',
        email: '',
        avatar: '',
        authority: ''
      })
    }

    onMounted(() => {
      // await loadVolunteerList()
    })

    // 加载志愿者列表
    const loadVolunteerList = async () => {
      try {
        loading.value = true
        // const response = await volunteerAPI.getVolunteerList()
        // volunteerList.value = response.data || []
      } catch (error) {
        ElMessage.error('加载数据失败：' + (error.message || '未知错误'))
      } finally {
        loading.value = false
      }
    }

          return {
        loading,
        searchUsername,
        dialogVisible,
        volunteerFormRef,
        volunteerList,
        volunteerForm,
        volunteerRules,
        filteredVolunteerList,
        handleSearch,
        editVolunteer,
        toggleAuthority,
        submitForm,
        resetForm,
        loadVolunteerList
      }
  }
}
</script>

<style scoped>
.volunteer-management {
  height: 100%;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 20px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.search-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.table-card {
  margin-bottom: 20px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.action-buttons {
  display: flex;
  gap: 8px;
  align-items: center;
}

.action-buttons .el-button {
  flex: 1;
  min-width: 80px;
}
</style>
