import axios from 'axios'
import { ElMessage } from 'element-plus'

const baseURL = '/api'

const api = axios.create({
  baseURL,
  timeout: 5000
})

const getErrorMessage = error => {
  if (error.response?.data?.msg) {
    return error.response.data.msg
  }
  if (error.code === 'ECONNABORTED') {
    return '请求超时，请检查网络连接'
  }
  if (error.response) {
    return `服务器错误: ${error.response.status}`
  }
  return '网络错误，请检查后端服务是否启动'
}

// 请求拦截器
api.interceptors.request.use(
  config => config,
  error => {
    ElMessage.error('请求发送失败')
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  response => {
    if (response.data?.code !== 1) {
      const error = new Error(response.data?.msg || '请求失败')
      error.response = response
      ElMessage.error(error.message)
      return Promise.reject(error)
    }
    return response
  },
  error => {
    ElMessage.error(getErrorMessage(error))
    return Promise.reject(error)
  }
)

// 奶龙管理接口
export const dragonApi = {
  // 获取所有奶龙
  getAllDragons() {
    return api.get('/dragons')
  },

  // 获取单个奶龙
  getDragon(id) {
    return api.get(`/dragons/${encodeURIComponent(id)}`)
  },

  // 添加奶龙
  addDragon(data) {
    return api.post('/dragons', data)
  },

  // 更新奶龙
  updateDragon(data) {
    return api.put('/dragons', data)
  },

  // 删除奶龙
  deleteDragon(id) {
    return api.delete(`/dragons/${encodeURIComponent(id)}`)
  },

  // 根据类型查询奶龙
  getDragonsByType(type) {
    return api.get(`/dragons/type/${encodeURIComponent(type)}`)
  },

  // 根据状态查询奶龙
  getDragonsByStatus(status) {
    return api.get(`/dragons/status/${encodeURIComponent(status)}`)
  }
}

// 奶龙类型管理接口
export const dragonTypeApi = {
  // 获取所有奶龙类型
  getAllTypes() {
    return api.get('/dragon-types')
  },

  // 获取单个奶龙类型
  getType(id) {
    return api.get(`/dragon-types/${encodeURIComponent(id)}`)
  },

  // 添加奶龙类型
  addType(data) {
    return api.post('/dragon-types', data)
  },

  // 更新奶龙类型
  updateType(data) {
    return api.put('/dragon-types', data)
  },

  // 删除奶龙类型
  deleteType(id) {
    return api.delete(`/dragon-types/${encodeURIComponent(id)}`)
  },

  // 根据类型名称查询
  getTypeByName(typeName) {
    return api.get(`/dragon-types/name/${encodeURIComponent(typeName)}`)
  }
}
