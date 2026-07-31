import request from '@/config/axios'

export interface DeptVO {
  id?: number
  name: string
  parentId: number
  status: number
  sort: number
  leaderUserId: number
  phone: string
  email: string
  createTime: Date
}

// 查询部门（精简)列表
export const getSimpleDeptList = async (parentId?: number): Promise<DeptVO[]> => {
  if (parentId) {
    return await request.get({
      url: '/system/dept/simple-list?parentId=' + parentId,
      headers: { isEncrypt: true }
    })
  } else {
    return await request.get({ url: '/system/dept/simple-list', headers: { isEncrypt: true } })
  }
}

// 查询部门列表
export const getDeptPage = async (params: PageParam) => {
  return await request.get({ url: '/system/dept/list', params, headers: { isEncrypt: true } })
}

// 查询部门详情
export const getDept = async (id: number) => {
  return await request.get({ url: '/system/dept/get?id=' + id, headers: { isEncrypt: true } })
}

// 新增部门
export const createDept = async (data: DeptVO) => {
  return await request.post({
    url: '/system/dept/create',
    data: data,
    headers: { isEncrypt: true }
  })
}

// 修改部门
export const updateDept = async (params: DeptVO) => {
  return await request.put({
    url: '/system/dept/update',
    data: params,
    headers: { isEncrypt: true }
  })
}

// 删除部门
export const deleteDept = async (id: number) => {
  return await request.delete({ url: '/system/dept/delete?id=' + id, headers: { isEncrypt: true } })
}
