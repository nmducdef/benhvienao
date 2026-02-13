import type { GetAssessmentCategoryResponse } from '@/domain/model/Assessment'
import AddDanhMucChaContainer from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/danh-muc-cha/add-danh-muc-cha/index.container'
import { Typography, Input } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { useState, useEffect, useRef } from 'react'
import { useDanhMucDanhGiaContext } from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/index.context'

const { Title } = Typography

interface Props {
  assessmentCategoryData?: GetAssessmentCategoryResponse[]
  assessmentCategoryLoading?: boolean
  onSearch?: (keyword: string) => void
  initialKeyword?: string
}

const DanhMucChaView = (props: Props) => {
  const { setContext } = useDanhMucDanhGiaContext()
  const { assessmentCategoryData, assessmentCategoryLoading, onSearch, initialKeyword = '' } = props

  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [keyword, setKeyword] = useState(initialKeyword)
  const debounceTimer = useRef<number | undefined>(undefined)

  const handleSearch = (value: string) => {
    setKeyword(value)

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current)
    }

    debounceTimer.current = setTimeout(() => {
      onSearch?.(value)
    }, 500)
  }

  const handleSelectCategory = (categoryId: number) => {
    setSelectedId(categoryId)
    setContext((prev) => ({ ...prev, selectCategoryId: categoryId }))
  }

  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current)
      }
    }
  }, [])

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <Title level={5} className='!p-0 !m-0'>
          Danh mục cha
        </Title>
        <AddDanhMucChaContainer />
      </div>

      <Input
        placeholder='Nhập từ khóa tìm kiếm'
        prefix={<SearchOutlined className='text-gray-400' />}
        value={keyword}
        onChange={(e) => handleSearch(e.target.value)}
        allowClear
      />

      <div className='border border-gray-200'>
        {assessmentCategoryLoading ? (
          <div className='text-center text-gray-500 py-4'>Đang tải...</div>
        ) : assessmentCategoryData && assessmentCategoryData.length > 0 ? (
          assessmentCategoryData.map((category) => (
            <div
              key={category.categoryId}
              onClick={() => handleSelectCategory(category.categoryId)}
              className={`
                px-4 py-3 border-b border-gray-200 last:border-b-0 cursor-pointer transition-colors
                ${selectedId === category.categoryId ? 'bg-blue-50' : 'bg-white hover:bg-gray-50'}
              `}
            >
              <div className='flex items-center justify-between'>
                <div className='flex-1'>
                  <div className='font-medium text-gray-900'>{category.categoryName}</div>
                  {category.categoryNameEn && (
                    <div className='text-sm text-gray-500 mt-1'>{category.categoryNameEn}</div>
                  )}
                  {category.description && <div className='text-sm text-gray-600 mt-1'>{category.description}</div>}
                </div>
                {category.isActive && <span className='w-2 h-2 rounded-full bg-green-500 ml-4'></span>}
              </div>
            </div>
          ))
        ) : (
          <div className='text-center text-gray-500 py-8'>
            {keyword ? 'Không tìm thấy kết quả phù hợp' : 'Chưa có danh mục nào'}
          </div>
        )}
      </div>
    </div>
  )
}

export default DanhMucChaView
