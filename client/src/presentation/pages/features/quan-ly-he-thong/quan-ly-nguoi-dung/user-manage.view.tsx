import type { UsersResponse } from '@/domain/model/User'
import AntTable from '@/presentation/components/ui/table/ant-table'
import { useIsMobile } from '@/presentation/hooks/useMobile'
import AddUserPage from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-dung/add-user/add-user.page'
import EditUserPage from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-dung/edit-user/index.page'
import { useUserManageContext } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-dung/user-manage.context'
import { DeleteOutlined, EditOutlined, MoreOutlined, ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import {
  Button,
  Card,
  Col,
  Dropdown,
  Form,
  Input,
  Row,
  Select,
  Tag,
  Grid,
  Typography,
  type MenuProps,
  type TableProps
} from 'antd'
import dayjs from 'dayjs'
import { useEffect, useMemo, useState } from 'react'

const { Title } = Typography

interface Props {
  data?: UsersResponse
  isLoading?: boolean
  onFilter?: (values: { username?: string; fullName?: string; phone?: string; status?: string }) => void
  onTableChange?: (pagination: any) => void
  onRefetch?: () => void
  pagination?: {
    current: number
    pageSize: number
    total: number
  }
}

const UserManageView = ({ data, isLoading, onFilter, onTableChange, pagination, onRefetch }: Props) => {
  const [form] = Form.useForm()
  const { setContext } = useUserManageContext()

  const screens = Grid.useBreakpoint()

  const isMobile = useIsMobile()

  const [expandedRowKeys, setExpandedRowKeys] = useState<React.Key[]>([])

  useEffect(() => {
    if (pagination) {
      const urlParams = new URLSearchParams(window.location.search)
      form.setFieldsValue({
        username: urlParams.get('username') || '',
        fullName: urlParams.get('fullName') || '',
        phone: urlParams.get('phone') || '',
        status: urlParams.get('status') || ''
      })
    }
  }, [])

  const groupedData = useMemo(() => {
    if (!data?.data?.length) return []

    const grouped = data.data.reduce((acc: Record<string, any>, user: any) => {
      const centerKey = user.CenterID || 'no-center'
      const centerName = user.CenterName || 'Không có trung tâm'

      if (!acc[centerKey]) {
        acc[centerKey] = {
          centerName,
          users: []
        }
      }
      acc[centerKey].users.push(user)
      return acc
    }, {})

    return Object.entries(grouped).map(([centerId, groupData]: [string, any]) => ({
      key: `center-${centerId}`,
      CenterID: centerId,
      CenterName: groupData.centerName,
      children: groupData.users.map((user: any, userIndex: number) => ({
        key: `${centerId}-${user.UserID}`,
        stt: userIndex + 1,
        ...user
      }))
    }))
  }, [data])

  const parentRowKeys = useMemo(() => groupedData.map((item) => item.key), [groupedData])
  useEffect(() => {
    if (parentRowKeys.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setExpandedRowKeys(parentRowKeys)
    }
  }, [parentRowKeys])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key.toLowerCase() === 'e') {
        e.preventDefault()

        setExpandedRowKeys((prev) => (prev.length === parentRowKeys.length ? [] : parentRowKeys))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [parentRowKeys])

  const handleFilter = (values: any) => {
    onFilter?.(values)
  }

  const handleReset = () => {
    form.resetFields()
    onFilter?.({ username: '', fullName: '', phone: '', status: '' })
  }

  const getMenuItems = (record: any): MenuProps['items'] => [
    {
      key: 'edit',
      label: 'Sửa',
      icon: <EditOutlined />,
      onClick: () => {
        setContext((prev) => ({ ...prev, selectUserIdEdit: record.UserID }))
      }
    },
    {
      key: 'delete',
      label: 'Xóa',
      icon: <DeleteOutlined />,
      danger: true,
      onClick: () => {
        setContext((prev) => ({ ...prev, selectUserIdDelete: record.UserID }))
      }
    }
  ]

  const columns: TableProps<any>['columns'] = [
    {
      key: 'Username',
      title: 'Tên đăng nhập',
      dataIndex: 'Username',
      width: 200,
      fixed: screens.lg ? 'right' : undefined,
      render: (text, record) => {
        if (record.children) {
          return {
            children: (
              <div className='font-bold text-blue-700 '>
                {record.CenterName} ({record.children.length} người dùng)
              </div>
            ),
            props: { colSpan: isMobile ? 3 : 6 }
          }
        }
        return <span className='font-medium text-gray-800'>{text}</span>
      }
    },
    {
      key: 'FullName',
      title: 'Họ và tên',
      dataIndex: 'FullName',
      width: 250,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-gray-700'>{text}</span>
      }
    },
    {
      key: 'Phone',
      title: 'Số điện thoại',
      dataIndex: 'Phone',
      width: 150,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-gray-600 font-mono'>{text}</span>
      }
    },
    {
      key: 'Email',
      title: 'Email',
      dataIndex: 'Email',
      width: 250,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-blue-600 text-sm'>{text}</span>
      }
    },
    {
      key: 'CenterID',
      title: 'Tên trung tâm',
      dataIndex: 'CenterName',
      width: 180,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-gray-700 font-medium'>{text}</span>
      }
    },
    {
      key: 'WorkProvinceID',
      title: 'Tỉnh/Thành làm việc',
      dataIndex: 'WorkProvinceName',
      width: 180,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-gray-600'>{text}</span>
      }
    },
    {
      key: 'WorkDistrictID',
      title: 'Xã/Phường làm việc',
      dataIndex: 'WorkDistrictName',
      width: 180,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-gray-600'>{text}</span>
      }
    },
    {
      key: 'WorkAddress',
      title: 'Địa chỉ cụ thể',
      width: 200,
      dataIndex: 'WorkAddress',
      ellipsis: true,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-gray-600 text-sm'>{text}</span>
      }
    },
    {
      key: 'Status',
      title: 'Trạng thái',
      dataIndex: 'Status',
      width: 130,
      align: 'center',
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return (
          <Tag color={text === 'ACTIVE' ? 'success' : 'error'} className='font-medium'>
            {text === 'ACTIVE' ? 'Hoạt động' : 'Tạm dừng'}
          </Tag>
        )
      }
    },
    {
      key: 'CreatedAt',
      title: 'Ngày tạo',
      dataIndex: 'CreatedAt',
      width: 160,
      align: 'center',
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-gray-600 font-mono text-sm'>{dayjs(text).format('DD/MM/YYYY HH:mm')}</span>
      }
    },
    {
      key: 'action',
      title: 'Thao tác',
      width: 60,
      fixed: screens.lg ? 'right' : undefined,

      align: 'center',
      render: (_, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return (
          <Dropdown menu={{ items: getMenuItems(record) }} trigger={['click']}>
            <Button type='text' icon={<MoreOutlined />} className='hover:bg-blue-50' />
          </Dropdown>
        )
      }
    }
  ]

  return (
    <div className='px-4 py-4'>
      <div className='flex items-center justify-between mb-4'>
        <Title className='!font-semibold !text-[#2A3A5E] !m-0' level={3}>
          Quản lý người dùng
        </Title>

        <div>
          <AddUserPage onRefetch={onRefetch} />
        </div>
      </div>

      <Card size='small' className='shadow-[0_4px_12px_rgba(0,0,0,0.12)]'>
        <div className='bg-white rounded-lg shadow-sm mb-4'>
          <Form form={form} onFinish={handleFilter}>
            <Row gutter={[16, 16]} align='bottom'>
              <Col xs={24} sm={12} md={5}>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Tên đăng nhập</label>
                <Form.Item name='username' className='!mb-0'>
                  <Input placeholder='Nhập tên đăng nhập' allowClear />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={5}>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Họ và tên</label>
                <Form.Item name='fullName' className='!mb-0'>
                  <Input placeholder='Nhập họ và tên' allowClear />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={5}>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Số điện thoại</label>
                <Form.Item name='phone' className='!mb-0'>
                  <Input placeholder='Nhập số điện thoại' allowClear />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={5}>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Trạng thái</label>
                <Form.Item name='status' className='!mb-0'>
                  <Select placeholder='Chọn trạng thái' allowClear>
                    <Select.Option value='ACTIVE'>Hoạt động</Select.Option>
                    <Select.Option value='INACTIVE'>Không hoạt động</Select.Option>
                  </Select>
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={4}>
                <div className='flex gap-2'>
                  <Button
                    type='primary'
                    icon={<SearchOutlined />}
                    htmlType='submit'
                    loading={isLoading}
                    className='bg-[#2A3A5E] hover:!bg-[#2A3A5E] flex-1'
                  >
                    Tìm kiếm
                  </Button>
                  <Button icon={<ReloadOutlined />} onClick={handleReset}>
                    Đặt lại
                  </Button>
                </div>
              </Col>
            </Row>
          </Form>
        </div>

        <div className='flex-1 bg-white rounded-lg shadow-sm overflow-hidden'>
          <AntTable
            nonHideableKeys={['Username']}
            size='small'
            columns={columns}
            dataSource={groupedData}
            loading={isLoading}
            scroll={{ x: 'max-content', y: 'calc(100vh - 330px)' }}
            bordered
            expandable={{
              expandedRowKeys,
              onExpandedRowsChange: (keys) => setExpandedRowKeys(keys as React.Key[])
            }}
            pagination={{
              current: pagination?.current || 1,
              pageSize: pagination?.pageSize || 10,
              total: pagination?.total || 0,
              showSizeChanger: true,
              showTotal: (total) => `Tổng số ${total} người dùng`,
              pageSizeOptions: ['10', '20', '50', '100']
            }}
            onChange={onTableChange}
            rowKey='key'
          />
        </div>
      </Card>

      <EditUserPage onRefetch={onRefetch} />
    </div>
  )
}

export default UserManageView
