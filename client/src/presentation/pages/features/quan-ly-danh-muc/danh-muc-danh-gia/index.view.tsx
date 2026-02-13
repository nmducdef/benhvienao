import { useIsMobile } from '@/presentation/hooks/useMobile'
import DanhMucChaContainer from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/danh-muc-cha/index.container'
import DanhMucConContainer from '@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/danh-muc-con/index.container'
import { Splitter, Typography } from 'antd'

const { Title } = Typography

const DanhMucDanhGiaView = () => {
  const isMobile = useIsMobile()

  return (
    <div className='px-4 py-2 h-[calc(100vh-100px)]'>
      <div>
        <Title className='!p-0 !m-0 !mb-2' level={3}>
          Quản lý danh mục đánh giá
        </Title>
      </div>

      {isMobile ? (
        <div className='flex flex-col h-full gap-4'>
          <div className='flex-1 overflow-auto'>
            <DanhMucChaContainer />
          </div>
          <div className='flex-1 overflow-auto'>
            <DanhMucConContainer />
          </div>
        </div>
      ) : (
        <Splitter>
          <Splitter.Panel defaultSize='20%' min='20%' className='mr-2'>
            <DanhMucChaContainer />
          </Splitter.Panel>
          <Splitter.Panel defaultSize='70%' min='50%' className='ml-2'>
            <DanhMucConContainer />
          </Splitter.Panel>
        </Splitter>
      )}
    </div>
  )
}

export default DanhMucDanhGiaView
