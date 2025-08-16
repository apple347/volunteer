import axios from 'axios'

// 创建axios实例
const api = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL || '/api', // 可以通过环境变量配置
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器 - 可以在这里添加token等认证信息
api.interceptors.request.use(
  config => {
    // 从localStorage获取token
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器 - 统一处理响应和错误
api.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    if (error.response) {
      // 服务器返回错误状态码
      switch (error.response.status) {
        case 401:
          // 未授权，跳转到登录页
          console.error('未授权，请重新登录')
          break
        case 403:
          console.error('权限不足')
          break
        case 404:
          console.error('请求的资源不存在')
          break
        case 500:
          console.error('服务器内部错误')
          break
        default:
          console.error('请求失败')
      }
    } else if (error.request) {
      // 请求已发出但没有收到响应
      console.error('网络错误，请检查网络连接')
    } else {
      // 其他错误
      console.error('请求配置错误')
    }
    return Promise.reject(error)
  }
)

// 管理员相关接口
export const adminAPI = {
  // 获取管理员列表
  getAdminList: (params) => api.get('/admin/list', { params }),
  
  // 根据用户名搜索管理员
  searchAdminByUsername: (username) => api.get(`/admin/search?username=${username}`),
  
  // 新增管理员
  createAdmin: (data) => api.post('/admin/create', data),
  
  // 更新管理员信息
  updateAdmin: (id, data) => api.put(`/admin/update/${id}`, data),
  
  // 删除管理员
  deleteAdmin: (id) => api.delete(`/admin/delete/${id}`),
  
  // 获取管理员详情
  getAdminDetail: (id) => api.get(`/admin/detail/${id}`)
}

// 志愿者相关接口
export const volunteerAPI = {
  // 获取志愿者列表
  getVolunteerList: (params) => api.get('/volunteer/list', { params }),
  
  // 根据用户名搜索志愿者
  searchVolunteerByUsername: (username) => api.get(`/volunteer/search?username=${username}`),
  
  // 更新志愿者信息
  updateVolunteer: (id, data) => api.put(`/volunteer/update/${id}`, data),
  
  // 切换志愿者发布权限
  toggleAuthority: (id, authority) => api.put(`/volunteer/authority/${id}`, { authority }),
  
  // 获取志愿者详情
  getVolunteerDetail: (id) => api.get(`/volunteer/detail/${id}`)
}

// 统计相关接口
export const statisticsAPI = {
  // 获取志愿者权限分布统计
  getAuthorityStatistics: () => api.get('/statistics/authority'),
  
  // 获取志愿者总数统计
  getVolunteerCount: () => api.get('/statistics/volunteer-count'),
  
  // 获取管理员总数统计
  getAdminCount: () => api.get('/statistics/admin-count'),
  
  // 获取系统整体统计
  getSystemStatistics: () => api.get('/statistics/system')
}

export default api
