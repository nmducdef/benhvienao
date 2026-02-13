import AntTable from '@/presentation/components/ui/table/ant-table'
import AddDanhMucHuanLuyenContainer from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-huan-luyen/add/index.container'
import { Card, Typography, type TableProps, Image, Tag, Space, Button, Tooltip, Modal } from 'antd'
import { EditOutlined, DeleteOutlined, PictureOutlined } from '@ant-design/icons'
import EditDanhMucHuanLuyenContainer from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-huan-luyen/edit/index.container'
import { useState } from 'react'

const { Title } = Typography

interface Props {
  categoryData?: any[]
  categoryLoading?: boolean
  onDelete?: (id: number) => void
}

const QuanLyDanhMucHuanLuyenView = (props: Props) => {
  const { categoryData, categoryLoading, onDelete } = props
  const [editOpen, setEditOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<number>()

  const handleEdit = (record: any) => {
    setSelectedId(record.categoryId)
    setEditOpen(true)
  }

  const handleDelete = (record: any) => {
    Modal.confirm({
      title: 'Xác nhận xóa danh mục',
      content: (
        <div>
          Bạn có chắc chắn muốn xóa danh mục <b>{record.categoryName}</b> không?
        </div>
      ),
      okText: 'Xóa',
      cancelText: 'Hủy',
      okButtonProps: { danger: true },
      centered: true,
      onOk: () => {
        onDelete?.(record.categoryId)
      }
    })
  }

  const columns: TableProps<any>['columns'] = [
    {
      key: 'image',
      dataIndex: 'imageBase64',
      title: 'Hình ảnh',
      width: 100,
      align: 'center',
      render: (imageBase64: string, record: any) =>
        imageBase64 ? (
          <Image
            src={imageBase64}
            alt={record.categoryName}
            width={64}
            height={64}
            className='rounded-lg object-cover'
            preview={{ mask: 'Xem' }}
            fallback='data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="64" height="64"%3E%3Crect width="64" height="64" fill="%23f0f0f0"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-size="24" fill="%23bfbfbf"%3E%3F%3C/text%3E%3C/svg%3E'
          />
        ) : (
          <div className='w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto'>
            <PictureOutlined className='text-2xl text-gray-400' />
          </div>
        )
    },
    {
      key: 'categoryName',
      dataIndex: 'categoryName',
      title: 'Tên danh mục',
      width: 200,
      render: (text: string, record: any) => (
        <div>
          <div className='font-medium text-gray-900'>{text || '-'}</div>
          {record.categoryNameEn && <div className='text-sm text-gray-500 mt-1'>{record.categoryNameEn}</div>}
        </div>
      )
    },
    {
      key: 'trainingType',
      dataIndex: 'trainingType',
      title: 'Loại',
      width: 120,
      align: 'center',
      render: (type: string) => (
        <Tag color={type === 'BASIC' ? 'blue' : 'purple'} className='px-3 py-1'>
          {type === 'BASIC' ? 'Cơ bản' : 'Chuyên sâu'}
        </Tag>
      )
    },
    {
      key: 'description',
      dataIndex: 'description',
      title: 'Mô tả',
      ellipsis: { showTitle: false },
      render: (text: string) => (
        <Tooltip title={text || 'Không có mô tả'} placement='topLeft'>
          <span className='text-gray-600'>{text || '-'}</span>
        </Tooltip>
      )
    },
    {
      key: 'displayOrder',
      dataIndex: 'displayOrder',
      title: 'Thứ tự',
      width: 80,
      align: 'center',
      render: (order: number) => <span className='font-medium text-gray-700'>{order || '-'}</span>
    },
    {
      key: 'isActive',
      dataIndex: 'isActive',
      title: 'Trạng thái',
      width: 100,
      align: 'center',
      render: (isActive: boolean) => (
        <Tag color={isActive ? 'success' : 'default'}>{isActive ? 'Kích hoạt' : 'Tắt'}</Tag>
      )
    },
    {
      key: 'actions',
      title: 'Thao tác',
      width: 100,
      align: 'center',
      fixed: 'right',
      render: (_, record: any) => (
        <Space size='small'>
          <Tooltip title='Chỉnh sửa'>
            <Button
              type='link'
              size='small'
              icon={<EditOutlined />}
              onClick={() => {
                handleEdit(record)
              }}
            />
          </Tooltip>
          <Tooltip title='Xóa'>
            <Button type='link' danger size='small' icon={<DeleteOutlined />} onClick={() => handleDelete(record)} />
          </Tooltip>
        </Space>
      )
    }
  ]

  return (
    <div className='p-6'>
      <div className='flex items-center justify-between mb-3'>
        <Title level={3} className='!m-0'>
          Danh mục huấn luyện
        </Title>
        <AddDanhMucHuanLuyenContainer />
      </div>

      <Card className='shadow-sm' size='small'>
        <AntTable
          size='small'
          columns={columns}
          dataSource={categoryData}
          loading={categoryLoading}
          rowKey='categoryId'
          scroll={{ x: 1200 }}
          pagination={{
            size: 'small',
            pageSize: 7,
            showSizeChanger: true,
            showTotal: (total) => `Tổng cộng ${total} mục`,
            pageSizeOptions: ['10', '20', '50']
          }}
        />
      </Card>

      <EditDanhMucHuanLuyenContainer open={editOpen} onClose={() => setEditOpen(false)} categoryId={selectedId} />
    </div>
  )
}

export default QuanLyDanhMucHuanLuyenView
