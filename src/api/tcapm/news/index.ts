import request from '@/config/axios'

export interface NewsSaveReqVO {
  id: number
  name: string
  publishTime: Date
  layout: string
  linkUrl: string
  image: string
  createTime: Date
}

// 查询短信渠道列表
export const getSmsChannelPage = (params: PageParam) => {
  return request.get({ url: '/system/sms-channel/page', params, headers: { isEncrypt: true } })
}

// 获得短信渠道精简列表
export function getSimpleSmsChannelList() {
  return request.get({ url: '/system/sms-channel/simple-list', headers: { isEncrypt: true } })
}

// 查询短信渠道详情
export const getSmsChannel = (id: number) => {
  return request.get({ url: '/system/sms-channel/get?id=' + id, headers: { isEncrypt: true } })
}

// 新增短信渠道
export const createSmsChannel = (data: NewsSaveReqVO) => {
  return request.post({ url: '/system/sms-channel/create', data, headers: { isEncrypt: true } })
}

// 修改短信渠道
export const updateSmsChannel = (data: NewsSaveReqVO) => {
  return request.put({ url: '/system/sms-channel/update', data, headers: { isEncrypt: true } })
}

// 删除短信渠道
export const deleteSmsChannel = (id: number) => {
  return request.delete({
    url: '/system/sms-channel/delete?id=' + id,
    headers: { isEncrypt: true }
  })
}
