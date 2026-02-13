import type { PermissionByUserResponse } from '@/domain/model/Permission'
import type { RoleByUser } from '@/domain/model/Role'
import type { User } from '@/domain/model/User'
import EditRolePage from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-phan-quyen/edit-role/index.page'
import { useQuanLyPhanQuyenContext } from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-phan-quyen/index.context'
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import {
  Button,
  Card,
  Checkbox,
  Col,
  Collapse,
  Divider,
  Form,
  Input,
  Row,
  Space,
  Table,
  Tag,
  Typography,
  type TableProps
} from 'antd'

const { Title, Text } = Typography

interface Props {
  users?: User[]
  isLoadingUsers?: boolean
  selectedUserId: number | null
  permissions?: PermissionByUserResponse
  isLoadingPermissions?: boolean
  userRoles?: RoleByUser[]
  isLoadingUserRoles?: boolean
  onFilter?: (values: { username?: string; fullName?: string; phone?: string }) => void
  onSelectUser?: (userId: number) => void
  onTableChange?: (pagination: any) => void
  pagination?: {
    current: number
    pageSize: number
    total: number
  }
}

const QuanLyPhanQuyenView = ({
  users,
  isLoadingUsers,
  selectedUserId,
  permissions,
  isLoadingPermissions,
  userRoles,
  isLoadingUserRoles,
  onFilter,
  onSelectUser,
  onTableChange,
  pagination
}: Props) => {
  const [form] = Form.useForm()
  const { setContext } = useQuanLyPhanQuyenContext()

  const handleFilter = (values: any) => {
    onFilter?.(values)
  }

  const handleReset = () => {
    form.resetFields()
    onFilter?.({ username: '', fullName: '', phone: '' })
  }

  const columns: TableProps<User>['columns'] = [
    {
      key: 'UserID',
      title: 'ID',
      dataIndex: 'UserID',
      width: 60
    },
    {
      key: 'Username',
      title: 'Tên đăng nhập',
      dataIndex: 'Username',
      width: 150
    },
    {
      key: 'FullName',
      title: 'Họ và tên',
      dataIndex: 'FullName',
      width: 200
    }
  ]

  return (
    <div className='p-4'>
      <div className='mb-4'>
        <Title className='!font-bold !text-[#2A3A5E] !m-0' level={3}>
          Quản lý phân quyền
        </Title>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={10} xl={9}>
          <Card className='h-full shadow-sm' size='small'>
            <Title level={5} className='!text-[#2A3A5E] !mb-4'>
              Danh sách người dùng
            </Title>

            <div className='mb-4'>
              <Form form={form} layout='vertical' onFinish={handleFilter}>
                <Form.Item label='Tên đăng nhập' name='username' className='!mb-2'>
                  <Input placeholder='Tìm tên đăng nhập' allowClear />
                </Form.Item>

                <Form.Item label='Họ và tên' name='fullName' className='!mb-2'>
                  <Input placeholder='Tìm họ và tên' allowClear />
                </Form.Item>

                <Form.Item label='Số điện thoại' name='phone' className='!mb-2'>
                  <Input placeholder='Tìm số điện thoại' allowClear />
                </Form.Item>

                <div className='flex gap-2'>
                  <Button
                    type='primary'
                    icon={<SearchOutlined />}
                    htmlType='submit'
                    loading={isLoadingUsers}
                    className='bg-[#2A3A5E] hover:!bg-[#2A3A5E]'
                    size='small'
                  >
                    Tìm kiếm
                  </Button>
                  <Button icon={<ReloadOutlined />} onClick={handleReset} size='small'>
                    Đặt lại
                  </Button>
                </div>
              </Form>
            </div>

            <Table
              className='[&_.ant-table-thead>tr>th]:!bg-[#2A3A5E] [&_.ant-table-thead>tr>th]:!text-white'
              size='small'
              columns={columns}
              dataSource={users}
              loading={isLoadingUsers}
              rowKey='UserID'
              scroll={{ x: 'max-content', y: 'calc(100vh - 520px)' }}
              pagination={{
                current: pagination?.current || 1,
                pageSize: pagination?.pageSize || 20,
                total: pagination?.total || 0,
                showSizeChanger: true,
                showTotal: (total) => `${total} người dùng`,
                pageSizeOptions: ['10', '20', '50'],
                size: 'small'
              }}
              onChange={onTableChange}
              onRow={(record) => ({
                onClick: () => {
                  onSelectUser?.(record.UserID)
                  setContext((prev) => ({ ...prev, userId: record.UserID }))
                },
                className: selectedUserId === record.UserID ? 'bg-blue-50 cursor-pointer' : 'cursor-pointer',
                style: { cursor: 'pointer' }
              })}
              rowClassName={(record) =>
                selectedUserId === record.UserID ? 'ant-table-row-selected' : 'hover:bg-gray-50'
              }
            />
          </Card>
        </Col>

        <Col xs={24} lg={14} xl={15}>
          <Card className='h-full shadow-sm' loading={isLoadingPermissions || isLoadingUserRoles} size='small'>
            <div className='flex items-center justify-between !mb-3'>
              <Title level={5} className='!text-[#2A3A5E] !m-0 !p-0'>
                Phân quyền người dùng
              </Title>

              <div>
                <EditRolePage />
              </div>
            </div>

            {selectedUserId ? (
              <div>
                <div className='mb-4'>
                  <div className='flex items-center justify-between mb-2'>
                    <Text strong>Vai trò hiện tại</Text>
                    <Button type='link' size='small' className='!text-[#008080]' onClick={() => {}}>
                      Chỉnh sửa
                    </Button>
                  </div>

                  {userRoles && userRoles.some((role) => role.HasRole) ? (
                    <Space wrap>
                      {userRoles
                        .filter((role) => role.HasRole)
                        .map((role) => (
                          <Tag key={role.RoleID} color='blue'>
                            {role.RoleName} ({role.RoleCode})
                          </Tag>
                        ))}
                    </Space>
                  ) : (
                    <Text type='secondary'>Chưa có vai trò nào</Text>
                  )}
                </div>

                <Divider />

                <div>
                  <Text strong className='block mb-3'>
                    Quyền chi tiết
                  </Text>

                  {permissions && permissions.length > 0 ? (
                    <Collapse
                      items={permissions.map((func) => ({
                        key: func.functionId,
                        label: (
                          <div className='flex items-center justify-between'>
                            <span className='font-medium'>{func.functionName}</span>
                            <span className='text-xs text-gray-500'>({func.functionCode})</span>
                          </div>
                        ),
                        children: (
                          <div className='space-y-2'>
                            {func.commands.map((cmd) => (
                              <div key={cmd.commandId} className='flex items-center'>
                                <Checkbox checked={cmd.hasPermission} disabled>
                                  <span>{cmd.commandName}</span>
                                  <span className='text-xs text-gray-400 ml-2'>({cmd.commandCode})</span>
                                </Checkbox>
                              </div>
                            ))}
                          </div>
                        )
                      }))}
                    />
                  ) : (
                    <div className='text-center text-gray-400 py-8'>Không có dữ liệu phân quyền</div>
                  )}
                </div>
              </div>
            ) : (
              <div className='flex items-center justify-center h-64'>
                <div className='text-center'>
                  <svg
                    className='mx-auto h-12 w-12 text-gray-400'
                    fill='none'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z'
                    />
                  </svg>
                  <p className='mt-4 text-gray-400'>Vui lòng chọn người dùng để phân quyền</p>
                </div>
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default QuanLyPhanQuyenView
