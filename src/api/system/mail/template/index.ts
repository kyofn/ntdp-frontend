import request from '@/config/axios'

export interface MailTemplateVO {
  id: number
  name: string
  code: string
  accountId: number
  nickname: string
  title: string
  content: string
  params: string
  status: number
  remark: string
}

export interface MailSendReqVO {
  mail: string
  templateCode: string
  templateParams: Map<String, Object>
}

// 查询邮件模版列表
export const getMailTemplatePage = async (params: PageParam) => {
  return await request.get({
    url: '/system/mail-template/page',
    params,
    headers: { isEncrypt: true }
  })
}

// 查询邮件模版详情
export const getMailTemplate = async (id: number) => {
  return await request.get({
    url: '/system/mail-template/get?id=' + id,
    headers: { isEncrypt: true }
  })
}

// 新增邮件模版
export const createMailTemplate = async (data: MailTemplateVO) => {
  return await request.post({
    url: '/system/mail-template/create',
    data,
    headers: { isEncrypt: true }
  })
}

// 修改邮件模版
export const updateMailTemplate = async (data: MailTemplateVO) => {
  return await request.put({
    url: '/system/mail-template/update',
    data,
    headers: { isEncrypt: true }
  })
}

// 删除邮件模版
export const deleteMailTemplate = async (id: number) => {
  return await request.delete({
    url: '/system/mail-template/delete?id=' + id,
    headers: { isEncrypt: true }
  })
}

// 发送邮件
export const sendMail = (data: MailSendReqVO) => {
  return request.post({
    url: '/system/mail-template/send-mail',
    data,
    headers: { isEncrypt: true }
  })
}
