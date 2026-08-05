<template>
  <Dialog v-model="dialogVisible" :title="dialogTitle">
    <el-form
      ref="formRef"
      v-loading="formLoading"
      :model="formData"
      :rules="formRules"
      label-width="130px"
    >
      <el-form-item label="发布媒体名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入发布媒体名称" />
      </el-form-item>
      <el-form-item label="稿件发布时间" prop="publishTime">
        <el-date-picker
          v-model="formData.publishTime"
          clearable
          placeholder="请选择稿件发布时间"
          type="date"
          value-format="x"
        />
      </el-form-item>
      <el-form-item label="稿件发布版面" prop="layout">
        <el-input v-model="formData.layout" placeholder="请输入稿件发布版面" />
      </el-form-item>
      <el-form-item label="链接地址" prop="linkUrl">
        <el-input v-model="formData.linkUrl" placeholder="请输入链接地址" />
      </el-form-item>
      <el-form-item label="截图" prop="image">
        <UploadImg v-model="formData.image" :limit="1" height="64px" width="64px" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button :disabled="formLoading" type="primary" @click="submitForm">确 定</el-button>
      <el-button @click="dialogVisible = false">取 消</el-button>
    </template>
  </Dialog>
</template>
<script lang="ts" setup>
import * as newsApi from '@/api/tcapm/news'
import { CommonStatusEnum } from '@/utils/constants'

defineOptions({ name: 'TcapmNewslForm' })

const { t } = useI18n() // 国际化
const message = useMessage() // 消息弹窗

const dialogVisible = ref(false) // 弹窗的是否展示
const dialogTitle = ref('') // 弹窗的标题
const formLoading = ref(false) // 表单的加载中：1）修改时的数据加载；2）提交的按钮禁用
const formType = ref('') // 表单的类型：create - 新增；update - 修改
const formData = ref({
  id: undefined,
  name: '',
  publishTime: '',
  layout: '',
  linkUrl: '',
  image: ''
})
const formRules = reactive({
  name: [{ required: true, message: '发布媒体名称不能为空', trigger: 'blur' }],
  publishTime: [{ required: true, message: '稿件发布时间不能为空', trigger: 'blur' }],
  layout: [{ required: true, message: '稿件发布版面不能为空', trigger: 'blur' }],
  linkUrl: [{ required: true, message: '链接地址不能为空', trigger: 'blur' }]
})
const formRef = ref() // 表单 Ref

/** 打开弹窗 */
const open = async (type: string, id?: number) => {
  dialogVisible.value = true
  dialogTitle.value = t('action.' + type)
  formType.value = type
  resetForm()
  // 修改时，设置数据
  if (id) {
    formLoading.value = true
    try {
      formData.value = await SmsChannelApi.getSmsChannel(id)
      console.log(formData)
    } finally {
      formLoading.value = false
    }
  }
}
defineExpose({ open }) // 提供 open 方法，用于打开弹窗

/** 提交表单 */
const emit = defineEmits(['success']) // 定义 success 事件，用于操作成功后的回调
const submitForm = async () => {
  // 校验表单
  if (!formRef) return
  const valid = await formRef.value.validate()
  if (!valid) return
  // 提交请求
  formLoading.value = true
  try {
    const data = formData.value as unknown as SmsChannelApi.SmsChannelVO
    if (formType.value === 'create') {
      await SmsChannelApi.createSmsChannel(data)
      message.success(t('common.createSuccess'))
    } else {
      await SmsChannelApi.updateSmsChannel(data)
      message.success(t('common.updateSuccess'))
    }
    dialogVisible.value = false
    // 发送操作成功的事件
    emit('success')
  } finally {
    formLoading.value = false
  }
}

/** 重置表单 */
const resetForm = () => {
  formData.value = {
    id: undefined,
    signature: '',
    code: '',
    status: CommonStatusEnum.ENABLE,
    remark: '',
    apiKey: '',
    apiSecret: '',
    callbackUrl: ''
  }
  formRef.value?.resetFields()
}
</script>
