import type { GetAssessmentSubCategoryResponse } from '@/domain/model/Assessment'
import AddDanhMucConContainer from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/danh-muc-con/add-danh-muc-con/index.container'
import { Typography, Tabs, Table, Tag } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import type { SubCategoryLevel } from '@/domain/model/Assessment'

const { Title } = Typography

interface Props {
  subCategoryData?: GetAssessmentSubCategoryResponse[]
  loading?: boolean
}

const DanhMucConView = (props: Props) => {
  const { subCategoryData, loading } = props

  const columns: ColumnsType<SubCategoryLevel> = [
    {
      title: 'STT',
      dataIndex: 'displayOrder',
      key: 'displayOrder',
      width: 60,
      align: 'center',
      render: (order) => <span className='font-medium'>{order}</span>
    },
    {
      title: 'Tên mức độ',
      dataIndex: 'levelName',
      key: 'levelName',
      render: (text, record) => (
        <div className='flex items-center gap-2'>
          {record.colorCode && (
            <div
              className='w-4 h-4 rounded-full border border-gray-300'
              style={{ backgroundColor: record.colorCode }}
            />
          )}
          <span className='font-medium'>{text}</span>
        </div>
      )
    },
    {
      title: 'Tên tiếng Anh',
      dataIndex: 'levelNameEn',
      key: 'levelNameEn',
      render: (text) => <span className='text-gray-600'>{text || '-'}</span>
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      render: (text) => <div className='text-sm text-gray-700 max-w-md'>{text || '-'}</div>
    },
    {
      title: 'Phạm vi điểm',
      key: 'scoreRange',
      width: 150,
      align: 'center',
      render: (_, record) => {
        if (record.minScore === null && record.maxScore === null) {
          return <span className='text-gray-400'>-</span>
        }
        return (
          <Tag color='blue'>
            {record.minScore ?? 0} - {record.maxScore ?? 0}
          </Tag>
        )
      }
    }
  ]

  if (loading) {
    return <div className='text-center text-gray-500 py-4'>Đang tải...</div>
  }

  if (!subCategoryData || subCategoryData.length === 0) {
    return (
      <div>
        <div className='flex items-center justify-between mb-2'>
          <Title level={5} className='!p-0 !m-0'>
            Danh mục con
          </Title>
          <AddDanhMucConContainer />
        </div>
        <div className='text-center text-gray-500 py-8'>Chưa có danh mục con nào</div>
      </div>
    )
  }

  const tabItems = subCategoryData.map((subcategory) => ({
    key: subcategory.subcategoryId.toString(),
    label: (
      <div className='flex items-center gap-2'>
        <span>{subcategory.subcategoryName}</span>
        {subcategory.isActive && <span className='w-2 h-2 rounded-full bg-green-500'></span>}
      </div>
    ),
    children: (
      <div className='space-y-4'>
        <div className='bg-gray-50 rounded-lg px-1'>
          <div className='text-sm text-gray-700'>
            <span className='font-medium'>Mô tả: </span>
            {subcategory.description || 'Chưa có mô tả'}
          </div>
          {subcategory.measurementUnit && (
            <div className='text-sm text-gray-700 mt-1'>
              <span className='font-medium'>Đơn vị đo: </span>
              {subcategory.measurementUnit}
            </div>
          )}
        </div>

        <div>
          <div className='flex items-center justify-between mb-3'>
            <span className='text-sm font-semibold text-gray-700'>
              Các mức độ đánh giá ({subcategory.levels?.length || 0})
            </span>
          </div>

          {subcategory.levels && subcategory.levels.length > 0 ? (
            <Table
              columns={columns}
              dataSource={subcategory.levels}
              rowKey='levelId'
              pagination={false}
              size='small'
              bordered
            />
          ) : (
            <div className='text-center text-gray-400 py-6 border border-dashed border-gray-300 rounded-lg'>
              Chưa có mức độ đánh giá nào
            </div>
          )}
        </div>
      </div>
    )
  }))

  return (
    <div>
      <div className='flex items-center justify-between mb-2'>
        <Title level={5} className='!p-0 !m-0'>
          Danh mục con
        </Title>
        <AddDanhMucConContainer />
      </div>

      <Tabs size='small' type='card' defaultActiveKey={subCategoryData[0]?.subcategoryId.toString()} items={tabItems} />
    </div>
  )
}

export default DanhMucConView
