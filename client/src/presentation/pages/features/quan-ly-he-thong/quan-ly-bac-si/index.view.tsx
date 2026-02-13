import AntTable from '@/presentation/components/ui/table/ant-table'
import { useIsMobile } from '@/presentation/hooks/useMobile'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import AddBacSiPage from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-bac-si/add-bac-si/index.page'
import EditBacSiContainer from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-bac-si/edit-bac-si/index.container'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons'
import { Button, Modal, Pagination, Select, Space, Splitter, Typography, type TableProps } from 'antd'
import { useEffect, useState } from 'react'

const { Title } = Typography

interface Props {
  centerData?: any[]
  doctorData?: {
    centerId: number
    page: number
    limit: number
    total: number
    totalPages: number
    doctors: any[]
  }
  onPageChange?: (page: number) => void
  onDeleteDoctor?: (doctorId: number) => void
  isPendingDelete?: boolean
}

const QuanLyBacSiView = (props: Props) => {
  const isMobile = useIsMobile()
  const [, { getParam, setParams }] = useQueryParams()

  const [openEdit, setOpenEdit] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState<any>(null)

  const centerIdFromUrl = getParam('centerId')
  const selectedCenterId = centerIdFromUrl ? Number(centerIdFromUrl) : null

  useEffect(() => {
    if (props.centerData && props.centerData.length > 0 && !centerIdFromUrl) {
      setParams({ centerId: props.centerData[0].CenterID, page: 1 })
    }
  }, [props.centerData, centerIdFromUrl])

  const handleSelectCenter = (centerId: number) => {
    setParams({ centerId, page: 1 })
  }

  const handleEdit = (doctor: any) => {
    setEditingDoctor(doctor)
    setOpenEdit(true)
  }

  const confirmDelete = (doctor: any) => {
    Modal.confirm({
      title: 'Xác nhận xóa bác sĩ',
      content: (
        <div className='mt-2'>
          <p>Bạn có chắc chắn muốn xóa bác sĩ:</p>
          <p className='font-semibold text-red-600'>{doctor.fullName}</p>
          <p className='text-gray-500 text-sm'>Thao tác này không thể hoàn tác.</p>
        </div>
      ),
      okText: 'Xóa',
      cancelText: 'Hủy',
      okButtonProps: { danger: true, loading: props.isPendingDelete },
      centered: true,
      onOk: () => props.onDeleteDoctor?.(doctor.doctorId)
    })
  }

  const columns: TableProps['columns'] = [
    { title: 'Mã bác sĩ', dataIndex: 'doctorCode', width: 150 },
    { title: 'Họ tên', dataIndex: 'fullName', width: 250 },
    { title: 'SĐT', dataIndex: 'phone', width: 120 },
    { title: 'Email', dataIndex: 'email', width: 300 },
    {
      title: 'Thao tác',
      key: 'action',
      width: 80,
      render: (_, record: any) => (
        <Space>
          <Button type='link' size='small' icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          <Button type='link' danger size='small' icon={<DeleteOutlined />} onClick={() => confirmDelete(record)} />
        </Space>
      )
    }
  ]

  return (
    <>
      {isMobile ? (
        <div className='px-3 py-3 space-y-3'>
          <div className='flex flex-col gap-2'>
            <Title level={4} className='!m-0'>
              Quản lý bác sĩ
            </Title>
            <AddBacSiPage />
          </div>

          <Select
            value={selectedCenterId ?? undefined}
            onChange={(value) => handleSelectCenter(value)}
            showSearch={{
              filterOption: (input, option) =>
                (option?.label ?? '').toString().toLowerCase().includes(input.toLowerCase())
            }}
            placeholder='Chọn trung tâm'
            className='w-full'
            options={props.centerData?.map((c) => ({
              value: c.CenterID,
              label: c.CenterName
            }))}
          />

          {selectedCenterId ? (
            <>
              <div className='space-y-3'>
                {props.doctorData?.doctors.map((doctor) => (
                  <div key={doctor.doctorId} className='border rounded-xl p-3 bg-white shadow-sm'>
                    <div className='flex items-start justify-between'>
                      <div className='flex-1'>
                        <div className='font-semibold text-base'>{doctor.fullName}</div>
                        <div className='text-xs text-gray-500'>{doctor.doctorCode}</div>
                        <div className='mt-2 text-sm'>📞 {doctor.phone || '—'}</div>
                        <div className='text-sm'>✉️ {doctor.email || '—'}</div>
                      </div>

                      <Space direction='vertical' size='small'>
                        <Button
                          type='link'
                          size='small'
                          icon={<EditOutlined />}
                          className='!p-1'
                          onClick={() => handleEdit(doctor)}
                        />
                        <Button
                          type='link'
                          danger
                          size='small'
                          icon={<DeleteOutlined />}
                          className='!p-1'
                          onClick={() => confirmDelete(doctor)}
                        />
                      </Space>
                    </div>
                  </div>
                ))}
              </div>

              {props.doctorData && (
                <Pagination
                  className='mt-4 flex justify-center'
                  current={props.doctorData.page}
                  total={props.doctorData.total}
                  pageSize={props.doctorData.limit}
                  onChange={props.onPageChange}
                  size='small'
                  showSizeChanger={false}
                />
              )}
            </>
          ) : (
            <div className='text-center text-gray-400 mt-10'>Vui lòng chọn trung tâm</div>
          )}
        </div>
      ) : (
        <div className='px-4 py-4'>
          <div className='flex items-center justify-between'>
            <Title level={3} className='!p-0 !m-0'>
              Quản lý bác sĩ
            </Title>
            <AddBacSiPage />
          </div>

          <div className='h-[calc(100vh-150px)] mt-2'>
            <Splitter>
              <Splitter.Panel defaultSize='20%' min='20%'>
                <div className='h-full overflow-y-auto'>
                  <div className='border-b bg-white'>
                    <h3 className='text-sm font-semibold text-gray-700 px-2 py-2'>Danh sách trung tâm</h3>
                  </div>
                  <div className='mt-2 mr-2'>
                    {props.centerData?.map((center) => (
                      <div
                        key={center.CenterID}
                        onClick={() => handleSelectCenter(center.CenterID)}
                        className={`px-4 py-3 mb-1.5 rounded-lg cursor-pointer transition-all ${
                          selectedCenterId === center.CenterID
                            ? 'bg-blue-500 text-white shadow-md'
                            : 'bg-white hover:bg-gray-100 border'
                        }`}
                      >
                        <div className='font-medium text-sm'>{center.CenterName}</div>
                        <div
                          className={`text-xs mt-1 ${
                            selectedCenterId === center.CenterID ? 'text-blue-100' : 'text-gray-400'
                          }`}
                        >
                          {center.ProvinceName} - {center.DistrictName}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Splitter.Panel>

              <Splitter.Panel min='50%'>
                <div className='h-full flex flex-col bg-white'>
                  {selectedCenterId ? (
                    <>
                      <div className='border-b'>
                        <h3 className='text-sm font-semibold text-gray-700 px-2 py-2'>
                          Danh sách bác sĩ –{' '}
                          {props.centerData?.find((c) => c.CenterID === selectedCenterId)?.CenterName}
                        </h3>
                      </div>

                      <div className='flex-1 overflow-auto p-2'>
                        <AntTable
                          size='small'
                          columns={columns}
                          dataSource={props.doctorData?.doctors || []}
                          rowKey='doctorId'
                          pagination={false}
                          loading={!props.doctorData}
                        />
                      </div>

                      {props.doctorData && (
                        <div className='p-4 border-t flex justify-end'>
                          <Pagination
                            size='small'
                            current={props.doctorData.page}
                            total={props.doctorData.total}
                            pageSize={props.doctorData.limit}
                            onChange={props.onPageChange}
                            showSizeChanger={false}
                            showTotal={(t) => `Tổng ${t} bác sĩ`}
                          />
                        </div>
                      )}
                    </>
                  ) : (
                    <div className='flex items-center justify-center h-full text-gray-400'>Vui lòng chọn trung tâm</div>
                  )}
                </div>
              </Splitter.Panel>
            </Splitter>
          </div>
        </div>
      )}

      <EditBacSiContainer open={openEdit} onClose={() => setOpenEdit(false)} selectedDoctor={editingDoctor} />
    </>
  )
}

export default QuanLyBacSiView
