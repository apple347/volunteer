import { createRouter, createWebHistory } from 'vue-router'
import Layout from '../components/Layout.vue'
import AdminManagement from '../views/AdminManagement.vue'
import VolunteerManagement from '../views/VolunteerManagement.vue'
import Statistics from '../views/Statistics.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/admin',
    children: [
      {
        path: '/admin',
        name: 'AdminManagement',
        component: AdminManagement,
        meta: { title: '管理员管理' }
      },
      {
        path: '/volunteer',
        name: 'VolunteerManagement',
        component: VolunteerManagement,
        meta: { title: '志愿者管理' }
      },
      {
        path: '/statistics',
        name: 'Statistics',
        component: Statistics,
        meta: { title: '数据统计' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
