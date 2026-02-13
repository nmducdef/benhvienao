import type { RoleByUser } from '@/domain/model/Role'
import { Button, Checkbox, Modal, Skeleton } from 'antd'
import { Pen } from 'lucide-react'
import { useState } from 'react'

interface Props {
  dataRoleByUser?: RoleByUser[]
  isLoadingData?: boolean
  onAssignRoles?: (roleIds: number[]) => void
  isPendingAssign?: boolean
}

const EditRoleView = ({ dataRoleByUser, isLoadingData, onAssignRoles, isPendingAssign }: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedRoles, setSelectedRoles] = useState<number[]>([])

  const showModal = () => {
    const currentRoleIds = dataRoleByUser?.filter((role) => role.HasRole).map((role) => role.RoleID) || []
    setSelectedRoles(currentRoleIds)
    setIsModalOpen(true)
  }

  const handleOk = () => {
    onAssignRoles?.(selectedRoles)
    setIsModalOpen(false)
  }

  const handleCancel = () => {
    setIsModalOpen(false)
  }

  const handleRoleChange = (roleId: number, checked: boolean) => {
    if (checked) {
      setSelectedRoles([...selectedRoles, roleId])
    } else {
      setSelectedRoles(selectedRoles.filter((id) => id !== roleId))
    }
  }

  return (
    <div>
      <Button
        className='[&_.ant-btn-icon]:!h-[20px] bg-black !border-none text-white hover:!bg-black hover:!text-white'
        size='small'
        icon={<Pen className='!h-[16px] m-0 p-0 flex items-center' />}
        onClick={showModal}
      >
        <span className='hidden sm:inline'>Chỉnh sửa role</span>
      </Button>

      <Modal
        title='Chỉnh sửa vai trò'
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText='Lưu'
        cancelText='Hủy'
        width={600}
        confirmLoading={isPendingAssign}
        okButtonProps={{
          className: 'bg-[#2A3A5E] hover:!bg-[#2A3A5E]',
          disabled: isLoadingData
        }}
      >
        <div className='space-y-3 py-4'>
          {isLoadingData ? (
            <>
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className='flex items-center p-3 border rounded'>
                  <Skeleton.Input active size='small' className='!w-6 !h-6 !min-w-6 mr-3' />
                  <div className='flex-1'>
                    <Skeleton.Input active size='small' className='!w-32 mb-2' />
                    <Skeleton.Input active size='small' className='!w-24 !h-4' />
                  </div>
                </div>
              ))}
            </>
          ) : dataRoleByUser && dataRoleByUser.length > 0 ? (
            dataRoleByUser.map((role) => (
              <div key={role.RoleID} className='flex items-center p-3 border rounded hover:bg-gray-50'>
                <Checkbox
                  checked={selectedRoles.includes(role.RoleID)}
                  onChange={(e) => handleRoleChange(role.RoleID, e.target.checked)}
                >
                  <div>
                    <div className='font-medium text-base'>{role.RoleName}</div>
                    <div className='text-sm text-gray-500'>Mã: {role.RoleCode}</div>
                  </div>
                </Checkbox>
              </div>
            ))
          ) : (
            <div className='text-center text-gray-400 py-8'>Không có vai trò nào</div>
          )}
        </div>
      </Modal>
    </div>
  )
}

export default EditRoleView
