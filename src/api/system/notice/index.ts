import request from '@/config/axios'
import { url } from 'inspector'

export interface NoticeVO {
  id: number | undefined
  title: string
  type: number
  content: string
  deptId: number
  deptName: string
  status: number
  remark: string
  creator: string
  createTime: Date
  top: boolean
}

// 查询公告列表
export const getNoticePage = (params: PageParam) => {
  return request.get({ url: '/system/notice/page', params, headers: { isEncrypt: true } })
}

// 查询公告详情
export const getNotice = (id: number) => {
  return request.get({ url: '/system/notice/get?id=' + id, headers: { isEncrypt: true } })
}

// 新增公告
export const createNotice = (data: NoticeVO) => {
  return request.post({ url: '/system/notice/create', data, headers: { isEncrypt: true } })
}

// 修改公告
export const updateNotice = (data: NoticeVO) => {
  return request.put({ url: '/system/notice/update', data, headers: { isEncrypt: true } })
}

// 删除公告
export const deleteNotice = (id: number) => {
  return request.delete({ url: '/system/notice/delete?id=' + id, headers: { isEncrypt: true } })
}

// 推送公告
export const pushNotice = (id: number) => {
  return request.post({ url: '/system/notice/push?id=' + id, headers: { isEncrypt: true } })
}

//设置置顶
export const updateTop = (id: number) => {
  return request.post({ url: '/system/notice/updateTop?id=' + id, headers: { isEncrypt: true } })
}
