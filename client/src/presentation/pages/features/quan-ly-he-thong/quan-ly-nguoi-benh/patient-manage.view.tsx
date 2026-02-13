import type { PatientsResponse } from '@/domain/model/Patient'
import AntTable from '@/presentation/components/ui/table/ant-table'
import AddPatientPage from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-benh/add-patient/add-patient.container'
import DetailNguoiBenhPage from '@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-benh/detail-nguoi-benh/index.page'
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import { Button, Card, Col, Form, Grid, Input, Modal, Row, Select, Typography, type TableProps } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useMemo, useState } from 'react'
import { FiEdit2, FiTrash2 } from 'react-icons/fi'

const { Title } = Typography

interface Props {
  data?: PatientsResponse
  isLoading?: boolean
  onFilter?: (values: { pid?: string; patientName?: string; sex?: boolean }) => void
  onTableChange?: (pagination: any) => void
  onRefetch?: () => void
  pagination?: {
    current: number
    pageSize: number
    total: number
  }
  onDeletePatient?: (patientId: number) => void
  isPendingDelete?: boolean
}

const PatientManageView = ({
  data,
  isLoading,
  onFilter,
  onTableChange,
  pagination,
  onRefetch,
  onDeletePatient,
  isPendingDelete
}: Props) => {
  const [form] = Form.useForm()
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([])
  const [detailModalOpen, setDetailModalOpen] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<any>(null)

  const screens = Grid.useBreakpoint()

  useEffect(() => {
    if (pagination) {
      const urlParams = new URLSearchParams(window.location.search)
      form.setFieldsValue({
        pid: urlParams.get('pid') || '',
        patientName: urlParams.get('patientName') || '',
        sex: urlParams.get('sex') ? urlParams.get('sex') === 'true' : undefined
      })
    }
  }, [form, pagination])

  const groupedData = useMemo(() => {
    if (!data?.data?.length) return []

    const grouped = data.data.reduce((acc: Record<string, any>, patient: any) => {
      const centerKey = patient.CenterID || 'no-center'
      const centerName = patient.CenterName || 'Không có trung tâm'

      if (!acc[centerKey]) {
        acc[centerKey] = {
          centerName,
          patients: []
        }
      }
      acc[centerKey].patients.push(patient)
      return acc
    }, {})

    return Object.entries(grouped).map(([centerId, groupData]: [string, any]) => ({
      key: `center-${centerId}`,
      CenterID: centerId,
      CenterName: groupData.centerName,
      children: groupData.patients.map((patient: any, index: number) => ({
        key: `${centerId}-${patient.Patient_ID}`,
        stt: index + 1,
        ...patient
      }))
    }))
  }, [data])

  const parentRowKeys = useMemo(() => {
    return groupedData.map((item: any) => item.key)
  }, [groupedData])

  useEffect(() => {
    if (parentRowKeys.length > 0) {
      setExpandedKeys(parentRowKeys)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parentRowKeys.length])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'e') {
        const tag = (e.target as HTMLElement).tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA') return

        e.preventDefault()
        setExpandedKeys((prev) => (prev.length === parentRowKeys.length ? [] : parentRowKeys))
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
    onFilter?.({ pid: '', patientName: '', sex: undefined })
  }

  const handleEdit = (record: any) => {
    setDetailModalOpen(true)
    setSelectedPatient(record)
  }

  const handleExpand = (expanded: boolean, record: any) => {
    setExpandedKeys((prev) => {
      if (expanded) {
        return [...prev, record.key]
      } else {
        return prev.filter((key) => key !== record.key)
      }
    })
  }

  const confirmDelete = (patient: any) => {
    Modal.confirm({
      title: 'Xác nhận xóa người bệnh',
      content: (
        <div className='mt-2 space-y-1'>
          <p>Bạn có chắc chắn muốn xóa người bệnh:</p>
          <p className='font-semibold text-red-600'>{patient.Patient_Name}</p>
          <p className='text-gray-500 text-sm'>Thao tác này không thể hoàn tác.</p>
        </div>
      ),
      okText: 'Xóa',
      cancelText: 'Hủy',
      okButtonProps: { danger: true, loading: isPendingDelete },
      centered: true,
      onOk: () => {
        return onDeletePatient?.(patient.Patient_ID)
      }
    })
  }

  const columns: TableProps<any>['columns'] = [
    {
      key: 'Patient_ID',
      title: 'ID',
      dataIndex: 'Patient_ID',
      fixed: screens.lg ? 'left' : undefined,
      width: 80,
      render: (text, record) => {
        if (record.children) {
          return {
            children: (
              <div className='font-bold text-blue-700'>
                {record.CenterName} ({record.children.length} bệnh nhân)
              </div>
            ),
            props: { colSpan: 6 }
          }
        }
        return <span className='text-gray-700'>{text}</span>
      }
    },
    {
      key: 'PID',
      title: 'Mã BN',
      dataIndex: 'PID',
      width: 120,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='font-medium text-blue-600'>{text}</span>
      }
    },
    {
      key: 'Patient_Name',
      title: 'Tên bệnh nhân',
      dataIndex: 'Patient_Name',
      width: 200,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='font-medium text-gray-800'>{text}</span>
      }
    },
    {
      key: 'Sex',
      title: 'Giới tính',
      dataIndex: 'Sex',
      width: 100,
      align: 'center',
      render: (sex, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className={`font-medium ${sex ? 'text-blue-600' : 'text-pink-600'}`}>{sex ? 'Nam' : 'Nữ'}</span>
      }
    },
    {
      key: 'DOB',
      title: 'Ngày sinh',
      dataIndex: 'DOB',
      width: 120,
      align: 'center',
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-gray-600 font-mono text-sm'>{text ? dayjs(text).format('DD/MM/YYYY') : '-'}</span>
      }
    },
    {
      key: 'Telephone',
      title: 'Số điện thoại',
      dataIndex: 'Telephone',
      width: 130,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-gray-600 font-mono'>{text}</span>
      }
    },
    {
      key: 'Address',
      title: 'Địa chỉ',
      dataIndex: 'Address',
      width: 250,
      ellipsis: true,
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-gray-600 text-sm'>{text}</span>
      }
    },
    {
      key: 'DATEUPDATE',
      title: 'Ngày cập nhật',
      dataIndex: 'DATEUPDATE',
      width: 150,
      align: 'center',
      render: (text, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return <span className='text-gray-600 font-mono text-sm'>{dayjs(text).format('DD/MM/YYYY HH:mm')}</span>
      }
    },
    {
      key: 'action',
      title: 'Thao tác',
      width: 100,
      fixed: screens.lg ? 'right' : undefined,
      align: 'center',
      render: (_, record) => {
        if (record.children) return { props: { colSpan: 0 } }
        return (
          <div className='flex items-center justify-center gap-1'>
            <button
              onClick={() => handleEdit(record)}
              className='p-1.5 rounded hover:bg-blue-50 transition'
              title='Chỉnh sửa'
            >
              <FiEdit2 className='text-blue-600 w-4 h-4' />
            </button>
            <button
              className='p-1.5 rounded hover:bg-red-50 transition'
              title='Xóa'
              onClick={() => confirmDelete(record)}
            >
              <FiTrash2 className='text-red-500 w-4 h-4' />
            </button>
          </div>
        )
      }
    }
  ]

  return (
    <div className='px-4 py-4'>
      <div className='flex items-center justify-between mb-4'>
        <Title className='!font-semibold !text-[#1B263B] !m-0' level={3}>
          Quản lý người bệnh
        </Title>
        <AddPatientPage onRefetch={onRefetch} />
      </div>

      <Card size='small' className='shadow-[0_4px_12px_rgba(0,0,0,0.12)]'>
        <div className='bg-white rounded-lg shadow-sm mb-4'>
          <Form form={form} onFinish={handleFilter}>
            <Row gutter={[16, 16]} align='bottom'>
              <Col xs={24} sm={12} md={6}>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Mã bệnh nhân</label>
                <Form.Item name='pid' className='!mb-0'>
                  <Input allowClear placeholder='Điền mã bệnh nhân' />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Tên bệnh nhân</label>
                <Form.Item name='patientName' className='!mb-0'>
                  <Input allowClear placeholder='Điền tên bệnh nhân' />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <label className='block text-sm font-medium text-gray-700 mb-1'>Giới tính</label>
                <Form.Item name='sex' className='!mb-0'>
                  <Select allowClear placeholder='Chọn giới tính bệnh nhân'>
                    <Select.Option value={true}>Nam</Select.Option>
                    <Select.Option value={false}>Nữ</Select.Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={6}>
                <div className='flex gap-2'>
                  <Button
                    type='primary'
                    icon={<SearchOutlined />}
                    htmlType='submit'
                    loading={isLoading}
                    className='flex-1 bg-[#495470]'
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

        <AntTable
          nonHideableKeys={['Patient_ID']}
          size='small'
          columns={columns}
          dataSource={groupedData}
          loading={isLoading}
          scroll={{ x: 'max-content', y: 'calc(100vh - 330px)' }}
          bordered
          expandable={{
            expandedRowKeys: expandedKeys,
            rowExpandable: (record) => !!record.children,
            onExpand: handleExpand
          }}
          onChange={onTableChange}
          rowKey='key'
        />
      </Card>

      <DetailNguoiBenhPage
        open={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        patientRecord={selectedPatient}
      />
    </div>
  )
}

export default PatientManageView
