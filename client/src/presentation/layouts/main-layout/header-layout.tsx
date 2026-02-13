import LocalStorageServiceImpl from '@/infrastructure/services/LocalStorageServiceImpl'
import { useGetProfile } from '@/presentation/hooks/user/useGetProfile'
import { AppRoutes } from '@/shared/appRoutes'
import { Constants } from '@/shared/constants'
import { LogoutOutlined, MenuOutlined, UserOutlined } from '@ant-design/icons'
import { Avatar, Button, Dropdown, Layout, Space, type MenuProps } from 'antd'
import { useNavigate } from 'react-router-dom'

const { Header: AntHeader } = Layout

interface HeaderLayoutProps {
  isMobile: boolean
  toggleMobileMenu: () => void
}

const HeaderLayout = ({ isMobile, toggleMobileMenu }: HeaderLayoutProps) => {
  const navigate = useNavigate()
  const localStorageService = new LocalStorageServiceImpl()

  const { query: queryProfile } = useGetProfile()

  const handleLogout = () => {
    localStorageService.removeStorage(Constants.API_TOKEN_STORAGE)
    navigate(AppRoutes.PUBLIC.AUTH.LOGIN)
  }

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Thông tin cá nhân'
    },
    {
      type: 'divider'
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Đăng xuất',
      danger: true,
      onClick: handleLogout
    }
  ]

  return (
    <AntHeader className='bg-[#ccc] shadow-sm px-4 flex items-center justify-between h-16 sticky top-0 z-10'>
      <div className='flex items-center gap-4'>
        {isMobile && (
          <Button
            type='text'
            icon={<MenuOutlined />}
            onClick={toggleMobileMenu}
            className='text-lg hover:bg-gray-100'
          />
        )}
        <div className='flex items-center gap-2'>
          <img src='/assets/images/TOBO.png' alt='Logo' className='w-7 h-auto' />
          {!isMobile && (
            <div>
              <h1 className='text-lg font-bold text-[#22577A]'>BỆNH VIỆN ẢO</h1>
              <p className='text-xs text-gray-500 -mt-1'>Hệ thống quản lý</p>
            </div>
          )}
        </div>
      </div>

      <Space size='large'>
        <Dropdown menu={{ items: userMenuItems }} placement='bottomRight' arrow>
          <div className='flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-1 rounded-lg transition-all'>
            <Avatar size={36} icon={<UserOutlined />} className='bg-[#2A3A5E]' />
            {!isMobile && (
              <div className='text-left'>
                <div className='text-sm font-semibold text-gray-800'>{queryProfile.data?.results.FullName}</div>
                <div className='text-xs text-gray-500'>{queryProfile.data?.results.Email}</div>
              </div>
            )}
          </div>
        </Dropdown>
      </Space>
    </AntHeader>
  )
}

export default HeaderLayout
