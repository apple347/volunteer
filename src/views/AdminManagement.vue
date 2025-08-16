<template>
  <div class="admin-management">
    <div class="toolbar">
      <div class="search-section">
        <el-input
          v-model="searchUsername"
          placeholder="请输入管理员用户名搜索"
          style="width: 300px"
          clearable
          @input="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>
      <div class="action-section">
        <el-button type="primary" @click="showAddDialog">
          <el-icon><Plus /></el-icon>
          新增管理员
        </el-button>
      </div>
    </div>

    <el-card class="table-card">
      <el-table
        :data="filteredAdminList"
        style="width: 100%"
        border
        stripe
        v-loading="loading"
        size="small"
      >
        <el-table-column prop="id" label="ID" width="70" />
        <el-table-column prop="username" label="用户名" width="110" />
        <el-table-column prop="passwordOne" label="一级密码" width="110" show-overflow-tooltip />
        <el-table-column prop="passwordTwo" label="二级密码" width="110" show-overflow-tooltip />
        <el-table-column prop="phone" label="联系方式" width="120" />
        <el-table-column prop="email" label="邮箱" width="160" show-overflow-tooltip />
        <el-table-column prop="role" label="角色" width="90" />
        <el-table-column label="头像" width="70">
          <template #default="scope">
            <el-avatar
              :size="35"
              :src="scope.row.avatar || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'"
            />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="130" fixed="right">
          <template #default="scope">
            <div class="action-buttons">
              <el-button size="small" type="primary" @click="editAdmin(scope.row)">
                编辑
              </el-button>
              <el-button size="small" type="danger" @click="deleteAdmin(scope.row)">
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="600px"
      @close="resetForm"
    >
      <el-form
        ref="adminFormRef"
        :model="adminForm"
        :rules="adminRules"
        label-width="100px"
      >
        <el-form-item label="用户名" prop="username">
          <el-input v-model="adminForm.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="一级密码" prop="passwordOne">
          <el-input
            v-model="adminForm.passwordOne"
            type="password"
            placeholder="请输入一级密码"
            show-password
          />
        </el-form-item>
        <el-form-item label="二级密码" prop="passwordTwo">
          <el-input
            v-model="adminForm.passwordTwo"
            type="password"
            placeholder="请输入二级密码"
            show-password
          />
        </el-form-item>
        <el-form-item label="联系方式" prop="phone">
          <el-input v-model="adminForm.phone" placeholder="请输入电话号码" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="adminForm.email" placeholder="请输入邮箱地址" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="adminForm.role" placeholder="请选择角色" style="width: 100%">
            <el-option label="超级管理员" value="SUPER_ADMIN" />
            <el-option label="管理员" value="ADMIN" />
            <el-option label="普通用户" value="USER" />
          </el-select>
        </el-form-item>
        <el-form-item label="头像" prop="avatar">
          <el-input v-model="adminForm.avatar" placeholder="请输入头像URL地址" />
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
// import { adminAPI } from '@/api'

export default {
  name: 'AdminManagement',
  setup() {
    const loading = ref(false)
    const searchUsername = ref('')
    const dialogVisible = ref(false)
    const isEdit = ref(false)
    const adminFormRef = ref(null)
    
         const adminList = ref([
       {
         id: 1,
         username: 'admin001',
         passwordOne: 'password123',
         passwordTwo: 'password456',
         phone: '13800138001',
         email: 'admin001@example.com',
         role: '超级管理员',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
       },
       {
         id: 2,
         username: 'admin002',
         passwordOne: 'password789',
         passwordTwo: 'password012',
         phone: '13800138002',
         email: 'admin002@example.com',
         role: '管理员',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
       },
       {
         id: 3,
         username: 'admin003',
         passwordOne: 'admin123',
         passwordTwo: 'admin456',
         phone: '13800138003',
         email: 'admin003@example.com',
         role: '管理员',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
       },
       {
         id: 4,
         username: 'admin004',
         passwordOne: 'super123',
         passwordTwo: 'super456',
         phone: '13800138004',
         email: 'admin004@example.com',
         role: '普通用户',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
       },
       {
         id: 5,
         username: 'admin005',
         passwordOne: 'user123',
         passwordTwo: 'user456',
         phone: '13800138005',
         email: 'admin005@example.com',
         role: '普通用户',
         avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
       }
     ])

    const adminForm = reactive({
      id: null,
      username: '',
      passwordOne: '',
      passwordTwo: '',
      phone: '',
      email: '',
      role: '',
      avatar: ''
    })

    const adminRules = {
      username: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
      ],
      passwordOne: [
        { required: true, message: '请输入一级密码', trigger: 'blur' },
        { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
      ],
      passwordTwo: [
        { required: true, message: '请输入二级密码', trigger: 'blur' },
        { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
      ],
      phone: [
        { required: true, message: '请输入联系方式', trigger: 'blur' },
        { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
      ],
      email: [
        { required: true, message: '请输入邮箱地址', trigger: 'blur' },
        { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
      ],
      role: [
        { required: true, message: '请选择角色', trigger: 'change' }
      ]
    }

    const filteredAdminList = computed(() => {
      if (!searchUsername.value) {
        return adminList.value
      }
      return adminList.value.filter(admin => 
        admin.username.toLowerCase().includes(searchUsername.value.toLowerCase())
      )
    })

    const dialogTitle = computed(() => {
      return isEdit.value ? '编辑管理员' : '新增管理员'
    })

    const handleSearch = () => {
      // 搜索逻辑已在计算属性中实现
    }

    const showAddDialog = () => {
      isEdit.value = false
      dialogVisible.value = true
    }

    const editAdmin = (row) => {
      isEdit.value = true
      Object.assign(adminForm, row)
      dialogVisible.value = true
    }

    const deleteAdmin = (row) => {
      ElMessageBox.confirm(
        `确定要删除管理员 "${row.username}" 吗？`,
        '警告',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }
      ).then(async () => {
        try {
          loading.value = true
          // await adminAPI.deleteAdmin(row.id)
          const index = adminList.value.findIndex(item => item.id === row.id)
          if (index > -1) {
            adminList.value.splice(index, 1)
          }
          ElMessage.success('删除成功')
        } catch (error) {
          ElMessage.error('删除失败：' + (error.message || '未知错误'))
        } finally {
          loading.value = false
        }
      }).catch(() => {
        // 用户取消删除
      })
    }

    const submitForm = async () => {
      if (!adminFormRef.value) return
      
      try {
        await adminFormRef.value.validate()
        loading.value = true
        
        if (isEdit.value) {
          // 编辑管理员
          // await adminAPI.updateAdmin(adminForm.id, adminForm)
          const index = adminList.value.findIndex(item => item.id === adminForm.id)
          if (index > -1) {
            Object.assign(adminList.value[index], { ...adminForm })
          }
          ElMessage.success('编辑成功')
        } else {
          // 新增管理员
          // const response = await adminAPI.createAdmin(adminForm)
          const newAdmin = {
            ...adminForm,
            id: Date.now()
          }
          adminList.value.push(newAdmin)
          ElMessage.success('新增成功')
        }
        
        dialogVisible.value = false
        resetForm()
      } catch (error) {
        ElMessage.error('操作失败：' + (error.message || '未知错误'))
      } finally {
        loading.value = false
      }
    }

    const resetForm = () => {
      if (adminFormRef.value) {
        adminFormRef.value.resetFields()
      }
      Object.assign(adminForm, {
        id: null,
        username: '',
        passwordOne: '',
        passwordTwo: '',
        phone: '',
        email: '',
        role: '',
        avatar: ''
      })
    }

    onMounted(() => {
      // await loadAdminList()
    })

    // 加载管理员列表
    const loadAdminList = async () => {
      try {
        loading.value = true
        // const response = await adminAPI.getAdminList()
        // adminList.value = response.data || []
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
        isEdit,
        adminFormRef,
        adminList,
        adminForm,
        adminRules,
        filteredAdminList,
        dialogTitle,
        handleSearch,
        showAddDialog,
        editAdmin,
        deleteAdmin,
        submitForm,
        resetForm,
        loadAdminList
      }
  }
}
</script>

<style scoped>
.admin-management {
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

.action-section {
  display: flex;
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

.table-card {
  overflow-x: auto;
}

.table-card .el-table {
  width: 100%;
  min-width: 820px;
}

.action-buttons {
  display: flex;
  gap: 5px;
  align-items: center;
}

.action-buttons .el-button {
  flex: 1;
  min-width: 50px;
}
</style>
