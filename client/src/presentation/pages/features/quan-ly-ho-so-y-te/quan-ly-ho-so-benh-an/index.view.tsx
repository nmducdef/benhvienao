import { Col, Row, Spin, Typography, Empty, Input, type TableProps, Drawer, Button } from 'antd'
import {
  DeleteOutlined,
  EditOutlined,
  EnvironmentOutlined,
  EyeOutlined,
  PhoneOutlined,
  SearchOutlined
} from '@ant-design/icons'
import { useState, useMemo, useEffect } from 'react'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import AntTable from '@/presentation/components/ui/table/ant-table'
import HoSoBenhAnChiTietContainer from '@/presentation/pages/features/quan-ly-ho-so-y-te/quan-ly-ho-so-benh-an/ho-so-benh-an-chi-tiet/index.container'
import { useIsMobile } from '@/presentation/hooks/useMobile'
import ThemHoSoBenhAnContainer from '@/presentation/pages/features/quan-ly-ho-so-y-te/quan-ly-ho-so-benh-an/them-ho-so-benh-an/index.container'

const { Title, Text } = Typography

interface Props {
  centerData?: any[]
  centerLoading?: boolean
  patientWithDocuments?: any
  patientWithDocumentLoading?: boolean
}

const QuanLyHoSoBenhAnView = ({
  centerData = [],
  centerLoading = false,
  patientWithDocuments,
  patientWithDocumentLoading
}: Props) => {
  const isMobile = useIsMobile()
  const [, { getParam, setParams }] = useQueryParams()
  const [searchText, setSearchText] = useState('')
  const [drawerVisible, setDrawerVisible] = useState(false)
  const [openDetail, setOpenDetail] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<any[]>([])
  const [selectedPatient, setSelectedPatient] = useState<any | null>(null)
  const [selectedBatchId, setSelectedBatchId] = useState<string | null>(null)

  const centerIdFromUrl = getParam('centerId')
  const pageFromUrl = getParam('page')
  const defaultCenterId = centerData?.[0]?.CenterID ?? null
  const selectedCenterId = centerIdFromUrl ? Number(centerIdFromUrl) : defaultCenterId
  const currentPage = pageFromUrl ? Number(pageFromUrl) : 1

  useEffect(() => {
    if (!centerIdFromUrl && defaultCenterId !== null) {
      setParams({ centerId: defaultCenterId, page: 1 })
    }
  }, [centerIdFromUrl, defaultCenterId, setParams])

  const handleSelectCenter = (centerId: number) => {
    setParams({ centerId, page: 1 })
    if (isMobile) setDrawerVisible(false)
  }

  const handleChangePage = (page: number) => {
    if (centerIdFromUrl) {
      setParams({ centerId: centerIdFromUrl, page })
    }
  }

  const filteredCenters = useMemo(() => {
    if (!searchText.trim()) return centerData
    const searchLower = searchText.toLowerCase().trim()
    return centerData.filter(
      (c) =>
        c.CenterName?.toLowerCase().includes(searchLower) ||
        c.Address?.toLowerCase().includes(searchLower) ||
        c.Phone?.includes(searchText) ||
        c.ProvinceName?.toLowerCase().includes(searchLower)
    )
  }, [centerData, searchText])

  const tableData = useMemo(() => {
    const patients = patientWithDocuments?.Patients || []
    return patients.map((p: any) => ({
      key: `patient-${p.Patient_ID}`,
      Title: p.Patient_Name,
      isPatient: true,
      children:
        p.Batches?.map((b: any) => ({
          key: `batch-${b.BatchID}`,
          Title: b.Title,
          Description: b.Description,
          VisitDate: b.VisitDate,
          CreatedAt: b.CreatedAt,
          TotalFiles: b.TotalFiles,
          Files: b.Files,
          PatientInfo: p
        })) || []
    }))
  }, [patientWithDocuments])

  const expandedKeys = useMemo(() => tableData.map((i: any) => i.key), [tableData])

  const handleView = (record: any) => {
    setSelectedFiles(record.Files || [])
    setSelectedPatient(record.PatientInfo || null)
    setSelectedBatchId(record.key?.replace('batch-', '') || record.BatchID)
    setOpenDetail(true)
  }

  const columns: TableProps['columns'] = [
    {
      key: 'title',
      title: 'Title',
      dataIndex: 'Title',
      width: isMobile ? 150 : 260,
      render: (text, record: any) =>
        record.isPatient ? (
          <Text strong className='text-blue-600'>
            {text}
          </Text>
        ) : (
          <Text>{text}</Text>
        )
    },
    {
      key: 'description',
      title: 'Mô tả',
      dataIndex: 'Description',
      width: isMobile ? 120 : 260
    },
    {
      key: 'visitDate',
      title: 'Ngày khám',
      dataIndex: 'VisitDate',
      width: isMobile ? 100 : 180,
      render: (v) => (v ? new Date(v).toLocaleDateString('vi-VN') : '')
    },
    {
      key: 'createdAt',
      title: 'Ngày tạo',
      dataIndex: 'CreatedAt',
      width: isMobile ? 100 : 180,
      render: (v) => (v ? new Date(v).toLocaleDateString('vi-VN') : '')
    },
    {
      key: 'totalFiles',
      title: 'Số file',
      dataIndex: 'TotalFiles',
      width: isMobile ? 80 : 120,
      align: 'center'
    },
    {
      key: 'action',
      title: 'Thao tác',
      width: isMobile ? 100 : 120,
      align: 'center',
      render: (_: any, record: any) =>
        record.isPatient ? null : (
          <div className='flex items-center justify-center gap-3'>
            <EyeOutlined className='text-blue-600 cursor-pointer' onClick={() => handleView(record)} />
            <EditOutlined className='text-green-600 cursor-pointer' />
            <DeleteOutlined className='text-red-600 cursor-pointer' />
          </div>
        )
    }
  ]

  const pagination = patientWithDocuments?.Pagination

  const tableKey = expandedKeys.join('|')

  const table = (
    <AntTable
      key={tableKey}
      nonDraggableKeys={['title']}
      nonHideableKeys={['title']}
      columns={columns}
      size='small'
      dataSource={tableData}
      loading={patientWithDocumentLoading}
      expandable={{ defaultExpandedRowKeys: expandedKeys }}
      scroll={{ x: 'max-content' }}
      pagination={
        pagination
          ? {
              current: currentPage,
              pageSize: pagination.Limit,
              total: pagination.TotalPatients,
              showSizeChanger: false,
              onChange: handleChangePage,
              simple: isMobile
            }
          : false
      }
    />
  )

  const centerListContent = (
    <div className={isMobile ? '' : 'bg-white rounded border border-gray-200 p-3'}>
      <Title level={5} className='!mb-3'>
        Danh sách trung tâm
      </Title>
      <Input
        placeholder='Tìm kiếm trung tâm...'
        prefix={<SearchOutlined />}
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        allowClear
        className='mb-3'
      />
      {centerLoading ? (
        <div className='flex justify-center py-8'>
          <Spin />
        </div>
      ) : filteredCenters.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : (
        <div className={`space-y-2 ${isMobile ? 'max-h-[60vh]' : 'max-h-[calc(100vh-250px)]'} overflow-y-auto pr-1`}>
          {filteredCenters.map((center) => (
            <div
              key={center.CenterID}
              onClick={() => handleSelectCenter(center.CenterID)}
              className={`p-3 rounded cursor-pointer border ${
                selectedCenterId === center.CenterID
                  ? 'bg-blue-50 border-blue-400'
                  : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
              }`}
            >
              <Text strong>{center.CenterName}</Text>
              <div className='flex items-start gap-1'>
                <EnvironmentOutlined />
                <Text className='text-xs'>{center.Address}</Text>
              </div>
              <div className='flex items-center gap-1'>
                <PhoneOutlined />
                <Text className='text-xs'>{center.Phone}</Text>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div className='px-4 py-2'>
      <div className='mb-2'>
        <div className='flex flex-col gap-2 md:flex-row md:items-center md:justify-between'>
          <Title level={3} className='!m-0'>
            Quản lý hồ sơ bệnh án
          </Title>

          <div className='flex gap-2 flex-wrap md:flex-nowrap'>
            <ThemHoSoBenhAnContainer />

            {isMobile && (
              <Button
                onClick={() => setDrawerVisible(true)}
                className='bg-[#495470] text-white hover:!bg-[#495470] hover:!text-white rounded whitespace-nowrap'
              >
                Chọn trung tâm
              </Button>
            )}
          </div>
        </div>
      </div>

      {isMobile ? (
        <>
          <Drawer
            title='Danh sách trung tâm'
            placement='left'
            open={drawerVisible}
            onClose={() => setDrawerVisible(false)}
            width='85%'
          >
            {centerListContent}
          </Drawer>
          <div className='bg-white rounded border p-2'>
            {selectedCenterId ? table : <Empty description='Vui lòng chọn trung tâm' />}
          </div>
        </>
      ) : (
        <Row gutter={8}>
          <Col span={6}>{centerListContent}</Col>
          <Col span={18}>
            <div className='bg-white rounded border p-2'>
              {selectedCenterId ? table : <Empty description='Vui lòng chọn trung tâm' />}
            </div>
          </Col>
        </Row>
      )}

      <HoSoBenhAnChiTietContainer
        open={openDetail}
        files={selectedFiles}
        onClose={() => setOpenDetail(false)}
        patientInfo={selectedPatient}
        batchId={selectedBatchId ?? ''}
      />
    </div>
  )
}

export default QuanLyHoSoBenhAnView
