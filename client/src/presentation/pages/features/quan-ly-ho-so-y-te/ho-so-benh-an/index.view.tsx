// index.view.tsx
import type { GetDocumentByPatientResponse } from '@/domain/model/PatientDocument'
import useQueryParams from '@/presentation/hooks/useSearchParams'
import HoSoChiTietBenhNhanPage from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/ho-so-chi-tiet-benh-nhan/index.page'
import { useHoSoBenhAnContext } from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/index.context'
import ThemHoSoBenhAnPage from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/them-ho-so-benh-an/index.page'
import { MoreOutlined, PlusOutlined, ReloadOutlined, SearchOutlined, SettingFilled } from '@ant-design/icons'
import {
  Button,
  Card,
  Col,
  DatePicker,
  Dropdown,
  Form,
  Input,
  Pagination,
  Row,
  Select,
  Table,
  Typography,
  type MenuProps,
  type TableProps
} from 'antd'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'

const { Title } = Typography
const { RangePicker } = DatePicker

interface Props {
  centerOptions?: any[]
  onSearch: (values: any) => void
  onReset: () => void
  onPatientPageChange: (centerId: number, page: number) => void
  onBatchPageChange: (centerId: number, patientId: number, page: number) => void
  dataDocument?: GetDocumentByPatientResponse
  loading?: boolean
}

const HoSoBenhAnView = ({
  centerOptions,
  onReset,
  onSearch,
  onPatientPageChange,
  onBatchPageChange,
  dataDocument,
  loading
}: Props) => {
  const [form] = Form.useForm()
  const [, { getParam, setParams, clearParams }] = useQueryParams()
  const { setContext, detailPatientDocument } = useHoSoBenhAnContext()

  const [openAddModal, setOpenAddModal] = useState(false)

  useEffect(() => {
    const centerId = getParam('CenterID')
    const patientId = getParam('Patient_ID')
    const fromDate = getParam('fromDate')
    const toDate = getParam('toDate')

    const initialValues: any = {}

    if (centerId) {
      initialValues.CenterID = Number(centerId)
    }
    if (patientId) {
      initialValues.Patient_ID = Number(patientId)
    }
    if (fromDate && toDate) {
      initialValues.DateRange = [dayjs(fromDate), dayjs(toDate)]
    }

    if (Object.keys(initialValues).length > 0) {
      form.setFieldsValue(initialValues)
      onSearch(initialValues)
    }
  }, [])

  const handleCloseDrawer = () => {
    setContext((prev) => ({ ...prev, detailPatientDocument: null }))
  }

  const getMenuItems = (record: any): MenuProps['items'] => [
    {
      key: 'view',
      label: 'Xem',
      onClick: () => {
        setContext((prev) => ({ ...prev, detailPatientDocument: record }))
      }
    },
    {
      key: 'edit',
      label: 'Sửa',
      onClick: () => {
        console.log('Sửa:', record)
      }
    },
    {
      key: 'delete',
      label: 'Xóa',
      danger: true,
      onClick: () => {
        console.log('Xóa:', record)
      }
    }
  ]

  const columns: TableProps['columns'] = [
    {
      key: 'BatchID',
      dataIndex: 'BatchID',
      title: 'Mã lô bệnh án',
      width: 220,
      fixed: 'left',
      render: (text, record) => {
        if (record.children) {
          return {
            children: (
              <div className='flex items-center justify-between'>
                <div className='font-semibold text-sm text-blue-800 flex-shrink-0'>
                  {record.Patient_Name} - {record.Patient_PID}
                </div>
                {record.BatchPagination && record.BatchPagination.TotalPages > 1 && (
                  <Pagination
                    size='small'
                    simple
                    current={record.BatchPagination.CurrentPage}
                    total={record.BatchPagination.TotalBatches}
                    pageSize={record.BatchPagination.Limit}
                    onChange={(page) => onBatchPageChange(record.CenterID, record.Patient_ID, page)}
                    className='!mb-0 flex-shrink-0'
                  />
                )}
              </div>
            ),
            props: { colSpan: 7 }
          }
        }
        return <span className='text-xs'>{text || '-'}</span>
      }
    },
    {
      key: 'Title',
      dataIndex: 'Title',
      title: 'Tiêu đề',
      width: 200,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-xs'>{text}</span>
      }
    },
    {
      key: 'Description',
      dataIndex: 'Description',
      title: 'Mô tả',
      width: 180,
      ellipsis: true,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-xs text-gray-600'>{text || '-'}</span>
      }
    },
    {
      key: 'VisitDate',
      dataIndex: 'VisitDate',
      title: 'Ngày khám',
      width: 100,
      render: (date, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-xs'>{date ? dayjs(date).format('DD/MM/YYYY') : '-'}</span>
      }
    },
    {
      key: 'CreatedAt',
      dataIndex: 'CreatedAt',
      title: 'Ngày tạo',
      width: 120,
      render: (date, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-xs'>{date ? dayjs(date).format('DD/MM/YY HH:mm') : '-'}</span>
      }
    },
    {
      key: 'TotalFiles',
      dataIndex: 'TotalFiles',
      title: 'Files',
      width: 70,
      align: 'center',
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-xs font-medium'>{text}</span>
      }
    },
    {
      key: 'action',
      title: <SettingFilled className='text-xs' />,
      width: 50,
      fixed: 'right',
      align: 'center',
      render: (_, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return (
          <Dropdown menu={{ items: getMenuItems(record) }} trigger={['click']}>
            <Button type='text' size='small' icon={<MoreOutlined className='text-xs' />} className='!p-0 !h-6 !w-6' />
          </Dropdown>
        )
      }
    }
  ]

  const getGroupedData = (centerData: any) => {
    const grouped = centerData.Patients.reduce((acc: Record<string, any>, patient: any) => {
      const patientKey = patient.Patient_ID
      if (!acc[patientKey]) {
        acc[patientKey] = {
          Patient_ID: patient.Patient_ID,
          Patient_Name: patient.Patient_Name,
          Patient_PID: patient.Patient_PID,
          Patient_Telephone: patient.Patient_Telephone,
          BatchPagination: patient.BatchPagination,
          CenterID: centerData.CenterID,
          batches: []
        }
      }
      if (patient.Batches && Array.isArray(patient.Batches)) {
        acc[patientKey].batches.push(...patient.Batches)
      }
      return acc
    }, {})

    return Object.values(grouped).map((group: any) => ({
      key: `patient-${group.Patient_ID}`,
      Patient_ID: group.Patient_ID,
      Patient_Name: group.Patient_Name,
      Patient_PID: group.Patient_PID,
      Patient_Telephone: group.Patient_Telephone,
      BatchPagination: group.BatchPagination,
      CenterID: group.CenterID,
      children: group.batches.map((batch: any) => ({
        key: `batch-${batch.BatchID}`,
        Patient_Name: group.Patient_Name,
        Patient_PID: group.Patient_PID,
        Patient_Telephone: group.Patient_Telephone,
        ...batch
      }))
    }))
  }

  const handleSearch = (values: any) => {
    const params: Record<string, string | number | null> = {
      CenterID: values.CenterID || null,
      Patient_ID: values.Patient_ID || null,
      fromDate: values.DateRange?.[0] ? values.DateRange[0].format('YYYY-MM-DD') : null,
      toDate: values.DateRange?.[1] ? values.DateRange[1].format('YYYY-MM-DD') : null
    }

    setParams(params)
    onSearch(values)
  }

  const handleReset = () => {
    form.resetFields()
    clearParams()
    onReset()
  }

  return (
    <div className='p-4'>
      <div className='flex items-center justify-between mb-2'>
        <Title className='!font-bold !text-[#1B263B] !m-0' level={3}>
          Hồ sơ bệnh án
        </Title>
        <Button
          type='primary'
          size='small'
          onClick={() => setOpenAddModal(true)}
          icon={<PlusOutlined className='text-xs' />}
          className='!h-7 !text-xs'
        >
          Thêm
        </Button>
      </div>

      <Card className='mb-2 !text-xs' size='small'>
        <Form form={form} layout='vertical' onFinish={handleSearch} size='small'>
          <Row gutter={[8, 4]}>
            <Col xs={24} sm={12} md={6}>
              <Form.Item label='Trung tâm' name='CenterID' className='!mb-0'>
                <Select
                  size='small'
                  placeholder='Chọn trung tâm'
                  allowClear
                  options={centerOptions}
                  showSearch
                  filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12} md={5}>
              <Form.Item label='Bệnh nhân' name='Patient_ID' className='!mb-0'>
                <Input size='small' placeholder='Nhập ID bệnh nhân' allowClear type='number' />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item label={<span className='text-xs'>Từ ngày - Đến ngày</span>} name='DateRange' className='!mb-0'>
                <RangePicker
                  size='small'
                  style={{ width: '100%' }}
                  format='DD/MM/YYYY'
                  placeholder={['Từ ngày', 'Đến ngày']}
                />
              </Form.Item>
            </Col>

            <Col xs={24} md={5}>
              <Form.Item label=' ' className='!mb-0'>
                <div className='flex gap-1'>
                  <Button
                    size='small'
                    type='primary'
                    htmlType='submit'
                    icon={<SearchOutlined className='text-xs' />}
                    loading={loading}
                  >
                    Tìm
                  </Button>
                  <Button size='small' icon={<ReloadOutlined className='text-xs' />} onClick={handleReset}>
                    Reset
                  </Button>
                </div>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>

      <div className='space-y-3'>
        {!dataDocument || dataDocument.length === 0 ? (
          <Card size='small'>
            <div className='text-center py-6 text-gray-400 text-xs'>Chưa có dữ liệu</div>
          </Card>
        ) : (
          dataDocument.map((doc, index) => (
            <Card
              key={index}
              size='small'
              className='shadow-sm hover:shadow-md transition-shadow'
              title={
                <div className='flex items-center justify-between'>
                  <div>
                    <div className='font-semibold text-base text-[#1B263B]'>{doc.CenterName}</div>
                    <div className='text-gray-500 text-xs mt-1'>{doc.CenterAddress}</div>
                  </div>
                  <div className='text-xs text-gray-500'>Tổng: {doc.PatientPagination.TotalPatients} bệnh nhân</div>
                </div>
              }
            >
              <Table
                className='
                  [&_.ant-table]:!text-xs
                  [&_.ant-table-thead>tr>th]:!bg-[#2A3A5E] 
                  [&_.ant-table-thead>tr>th]:!text-white 
                 
                '
                columns={columns}
                dataSource={getGroupedData(doc)}
                rowKey='key'
                size='small'
                pagination={false}
                bordered
                scroll={{ x: 'max-content' }}
                expandable={{
                  defaultExpandAllRows: true
                }}
              />

              {doc.PatientPagination.TotalPages > 1 && (
                <div className='flex justify-end mt-3 pt-3 border-t border-gray-200'>
                  <Pagination
                    size='small'
                    current={doc.PatientPagination.CurrentPage}
                    total={doc.PatientPagination.TotalPatients}
                    pageSize={doc.PatientPagination.Limit}
                    onChange={(page) => onPatientPageChange(doc.CenterID, page)}
                    showSizeChanger={false}
                    showTotal={(total, range) => `${range[0]}-${range[1]} / ${total} bệnh nhân`}
                  />
                </div>
              )}
            </Card>
          ))
        )}
      </div>

      <HoSoChiTietBenhNhanPage open={!!detailPatientDocument} onClose={handleCloseDrawer} />

      <ThemHoSoBenhAnPage open={openAddModal} onClose={() => setOpenAddModal(false)} />
    </div>
  )
}

export default HoSoBenhAnView
