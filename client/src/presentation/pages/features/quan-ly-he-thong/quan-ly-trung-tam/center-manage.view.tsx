import type { CentersResponse } from '@/domain/model/Center'
import AntTable from '@/presentation/components/ui/table/ant-table'
import AddCenterPage from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-trung-tam/add-center/add-center.page'
import EditCenterPage from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-trung-tam/edit-center/index.page'
import { DeleteOutlined, EditOutlined, ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import { Button, Card, Col, Form, Input, Modal, Row, Tag, Typography, type TableProps } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'

const { Title } = Typography

interface Props {
  data?: CentersResponse
  isLoading?: boolean
  onFilter?: (values: { centerName?: string; phone?: string }) => void
  onTableChange?: (pagination: any) => void
  onDeleteCenter?: (centerId: number) => void
  onRefetch?: () => void
  pagination?: {
    current: number
    pageSize: number
    total: number
  }
  isPendingDelete?: boolean
}

const CenterManageView = ({
  data,
  isLoading,
  onFilter,
  onTableChange,
  pagination,
  onRefetch,
  onDeleteCenter,
  isPendingDelete
}: Props) => {
  const [form] = Form.useForm()

  const [openEdit, setOpenEdit] = useState(false)
  const [selectedCenterId, setSelectedCenterId] = useState<number | null>(null)

  useEffect(() => {
    if (pagination) {
      const urlParams = new URLSearchParams(window.location.search)
      form.setFieldsValue({
        centerName: urlParams.get('centerName') || '',
        phone: urlParams.get('phone') || ''
      })
    }
  }, [])

  const handleFilter = (values: any) => {
    onFilter?.(values)
  }

  const handleReset = () => {
    form.resetFields()
    onFilter?.({ centerName: '', phone: '' })
  }

  const handleEdit = (record: any) => {
    setSelectedCenterId(record.CenterID)
    setOpenEdit(true)
  }

  const confirmDeleteCenter = (center: any) => {
    const modal = Modal.confirm({
      title: 'Xác nhận xóa trung tâm',
      content: (
        <div className='mt-2'>
          <p>Bạn có chắc chắn muốn xóa trung tâm:</p>
          <p className='font-semibold text-red-600'>{center.CenterName}</p>
          <p className='text-gray-500 text-sm'>Trung tâm sẽ bị ngưng hoạt động.</p>
        </div>
      ),
      okText: 'Xóa',
      cancelText: 'Hủy',
      okButtonProps: { danger: true },
      centered: true,
      onOk: async () => {
        modal.update({ okButtonProps: { danger: true, loading: isPendingDelete } })
        await onDeleteCenter?.(center.CenterID)
        modal.destroy()
      }
    })
  }

  const columns: TableProps<any>['columns'] = [
    {
      key: 'CenterName',
      title: 'Tên trung tâm',
      dataIndex: 'CenterName',
      width: 300,
      render: (text: string) => <p className='!font-bold'>{text}</p>
    },
    {
      key: 'Phone',
      title: 'Số điện thoại',
      dataIndex: 'Phone',
      width: 120,
      render: (text: string) => <p className='!font-semibold text-blue-600'>{text}</p>
    },
    { key: 'Email', title: 'Email', dataIndex: 'Email', width: 180 },
    { key: 'DistrictName', title: 'Tỉnh/Thành', dataIndex: 'ProvinceName', width: 180 },
    { key: 'DistrictName', title: 'Xã/Phường/Thị trấn', dataIndex: 'DistrictName', width: 180 },
    { key: 'Address', title: 'Địa chỉ', dataIndex: 'Address', width: 700 },
    {
      key: 'Status',
      title: 'Trạng thái',
      dataIndex: 'Status',
      width: 160,
      render: (text) =>
        text === 'ACTIVE' ? (
          <Tag className='bg-green-500 text-white'>Hoạt động</Tag>
        ) : (
          <Tag className='bg-red-500 text-white'>Không hoạt động</Tag>
        )
    },
    {
      key: 'CreatedAt',
      title: 'Ngày tạo',
      dataIndex: 'CreatedAt',
      width: 200,
      render: (text) => dayjs(text).format('DD/MM/YYYY HH:mm')
    },
    {
      key: 'action',
      title: 'T.tác',
      width: 60,
      fixed: 'right',
      align: 'center',
      render: (_, record) => (
        <div className='flex items-center justify-center gap-1'>
          <button onClick={() => handleEdit(record)} className='p-1 rounded hover:bg-blue-50 transition' title='Sửa'>
            <EditOutlined className='text-blue-600 text-sm' />
          </button>

          <button
            onClick={() => confirmDeleteCenter(record)}
            className='p-1 rounded hover:bg-red-50 transition'
            title='Xóa'
          >
            <DeleteOutlined className='text-red-500 text-sm' />
          </button>
        </div>
      )
    }
  ]

  return (
    <div className='px-4 py-4'>
      <div className='flex items-center justify-between mb-4'>
        <Title className='!font-semibold !text-[#1B263B] !m-0' level={3}>
          Quản lý trung tâm
        </Title>

        <div>
          <AddCenterPage onRefetch={onRefetch} />
        </div>
      </div>
      <Card size='small' className='shadow-[0_4px_12px_rgba(0,0,0,0.12)]'>
        <div className='bg-white rounded-lg shadow-sm mb-4 '>
          <Form form={form} onFinish={handleFilter}>
            <Row gutter={[16, 16]} align='bottom'>
              <Col xs={24} sm={12} md={8}>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Tên trung tâm</label>
                <Form.Item name='centerName' className='!mb-0'>
                  <Input placeholder='Nhập tên trung tâm' allowClear />
                </Form.Item>
              </Col>

              <Col xs={24} sm={12} md={8}>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Số điện thoại</label>
                <Form.Item name='phone' className='!mb-0'>
                  <Input placeholder='Nhập số điện thoại' allowClear />
                </Form.Item>
              </Col>

              <Col xs={24} sm={24} md={8}>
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

        <div>
          <AntTable
            className='[&_.ant-table-thead>tr>th]:!bg-[#2A3A5E] [&_.ant-table-thead>tr>th]:!text-white [&_.ant-table-tbody>tr>td]:!py-1'
            size='small'
            columns={columns}
            dataSource={data?.data}
            loading={isLoading}
            rowKey='CenterID'
            scroll={{ x: 'max-content' }}
            pagination={{
              current: pagination?.current || 1,
              pageSize: pagination?.pageSize || 10,
              total: pagination?.total || 0,
              showSizeChanger: true,
              showTotal: (total) => `Tổng số ${total} trung tâm`,
              pageSizeOptions: ['10', '20', '50', '100']
            }}
            onChange={onTableChange}
          />
        </div>
      </Card>

      <EditCenterPage
        open={openEdit}
        centerId={selectedCenterId}
        onClose={() => {
          setOpenEdit(false)
          setSelectedCenterId(null)
        }}
      />
    </div>
  )
}

export default CenterManageView
