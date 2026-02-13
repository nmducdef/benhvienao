// left-menu.tsx (updated với mobile support)
import LocalStorageServiceImpl from '@/infrastructure/services/LocalStorageServiceImpl'
import { AppRoutes } from '@/shared/appRoutes'
import { Constants } from '@/shared/constants'
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons'
import { Drawer, Layout, Menu, type MenuProps } from 'antd'
import { useEffect, useState } from 'react'
import { BiSolidCategory } from 'react-icons/bi'
import { BsJournalMedical } from 'react-icons/bs'
import { FaUsersViewfinder } from 'react-icons/fa6'
import { GoDot } from 'react-icons/go'
import { GrScheduleNew } from 'react-icons/gr'
import { TbReport } from 'react-icons/tb'
import { useLocation, useNavigate } from 'react-router-dom'

const { Sider } = Layout

interface TabItem {
  id: string
  key: string
  label: string
  path: string
  timestamp: number
}

interface Props {
  isMobile: boolean
  mobileMenuVisible: boolean
  toggleMobileMenu: () => void
}

const LeftMenu = ({ isMobile, mobileMenuVisible, toggleMobileMenu }: Props) => {
  const localStorageService = new LocalStorageServiceImpl()
  const [collapsed, setCollapsed] = useState(() => {
    return localStorageService.readStorage('menu-collapsed') === 'true'
  })

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key.toLowerCase() === 'b') {
        e.preventDefault()

        if (isMobile) {
          toggleMobileMenu()
        } else {
          setCollapsed((prev) => {
            const next = !prev
            localStorageService.setStorage('menu-collapsed', String(next))
            return next
          })
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMobile, toggleMobileMenu])

  const navigate = useNavigate()
  const location = useLocation()

  const addTabToStorage = (path: string, label: string) => {
    try {
      const existingTabsJson = localStorageService.readStorage(Constants.TAB_STORAGE)
      let tabs: TabItem[] = []

      if (existingTabsJson) {
        tabs = JSON.parse(existingTabsJson)
      }

      const existingTabIndex = tabs.findIndex((tab) => tab.path === path)

      if (existingTabIndex === -1) {
        const newTab: TabItem = {
          id: `tab-${Date.now()}`,
          key: path,
          label: label,
          path: path,
          timestamp: Date.now()
        }
        tabs.push(newTab)
      } else {
        tabs[existingTabIndex].timestamp = Date.now()
      }
      if (tabs.length > 10) {
        tabs = tabs.sort((a, b) => b.timestamp - a.timestamp).slice(0, 10)
      }
      localStorageService.setStorage(Constants.TAB_STORAGE, JSON.stringify(tabs))
      window.dispatchEvent(new CustomEvent('tabs-updated'))
    } catch (error) {
      console.error('Error adding tab:', error)
    }
  }

  const handleMenuClick = (path: string, label: string) => {
    addTabToStorage(path, label)
    if (location.pathname !== path) {
      navigate(path)
    }
    if (isMobile) {
      toggleMobileMenu()
    }
  }

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev
      localStorageService.setStorage('menu-collapsed', String(next))
      return next
    })
  }

  const menuItems: MenuProps['items'] = [
    {
      key: 'Quản lý hệ thống',
      icon: <FaUsersViewfinder size={20} />,
      label: 'Quản lý hệ thống',
      children: [
        {
          key: AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_NGUOI_DUNG,
          label: 'Quản lý người dùng',
          icon: <GoDot />,
          onClick: () => handleMenuClick(AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_NGUOI_DUNG, 'Quản lý người dùng')
        },
        {
          key: AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_BENH_NHAN,
          label: 'Quản lý bệnh nhân',
          icon: <GoDot />,
          onClick: () => handleMenuClick(AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_BENH_NHAN, 'Quản lý bệnh nhân')
        },
        {
          key: AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_TRUNG_TAM,
          label: 'Quản lý trung tâm',
          icon: <GoDot />,
          onClick: () => handleMenuClick(AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_TRUNG_TAM, 'Quản lý trung tâm')
        },
        {
          key: AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_BAC_SI,
          label: 'Quản lý bác sĩ',
          icon: <GoDot />,
          onClick: () => handleMenuClick(AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_BAC_SI, 'Quản lý bác sĩ')
        },
        {
          key: AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_PHAN_QUYEN,
          label: 'Quản lý phân quyền',
          icon: <GoDot />,
          onClick: () => handleMenuClick(AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_PHAN_QUYEN, 'Quản lý phân quyền')
        }
      ]
    },
    {
      key: 'quan-ly-danh-muc',
      icon: <BiSolidCategory size={20} />,
      label: 'Quản lý danh mục',
      children: [
        {
          key: AppRoutes.PRIVATE.QUAN_LY_DANH_MUC.QUAN_LY_DANH_MUC_DANH_GIA,
          label: 'Quản lý danh mục đánh giá',
          icon: <GoDot />,
          onClick: () =>
            handleMenuClick(AppRoutes.PRIVATE.QUAN_LY_DANH_MUC.QUAN_LY_DANH_MUC_DANH_GIA, 'Quản lý danh mục đánh giá')
        },
        {
          key: AppRoutes.PRIVATE.QUAN_LY_DANH_MUC.QUAN_LY_DANH_MUC_HUAN_LUYEN,
          label: 'Quản lý danh mục huấn luyện',
          icon: <GoDot />,
          onClick: () =>
            handleMenuClick(
              AppRoutes.PRIVATE.QUAN_LY_DANH_MUC.QUAN_LY_DANH_MUC_HUAN_LUYEN,
              'Quản lý danh mục huấn luyện'
            )
        }
      ]
    },
    {
      key: 'quan-ly-ho-so-y-te',
      icon: <BsJournalMedical size={20} />,
      label: 'Quản lý hồ sơ y tế',
      children: [
        {
          key: AppRoutes.PRIVATE.QUAN_LY_HO_SO_Y_TE.HO_SO_BENH_AN,
          label: 'Hồ sơ bệnh án',
          icon: <GoDot />,
          onClick: () => handleMenuClick(AppRoutes.PRIVATE.QUAN_LY_HO_SO_Y_TE.HO_SO_BENH_AN, 'Hồ sơ bệnh án')
        }
      ]
    },
    {
      key: 'quan-ly-lich-kham',
      icon: <GrScheduleNew size={20} />,
      label: 'Quản lý lịch khám',
      children: [
        {
          key: AppRoutes.PRIVATE.QUAN_LY_LICH_KHAM.LICH_KHAM_THEO_BAC_SI,
          label: 'Lịch khám theo bác sĩ',
          icon: <GoDot />,
          onClick: () =>
            handleMenuClick(AppRoutes.PRIVATE.QUAN_LY_LICH_KHAM.LICH_KHAM_THEO_BAC_SI, 'Lịch khám theo bác sĩ')
        },
        {
          key: AppRoutes.PRIVATE.QUAN_LY_LICH_KHAM.DAT_KHAM_CHO_NGUOI_BENH,
          label: 'Đặt khám cho người bệnh',
          icon: <GoDot />,
          onClick: () =>
            handleMenuClick(AppRoutes.PRIVATE.QUAN_LY_LICH_KHAM.DAT_KHAM_CHO_NGUOI_BENH, 'Đặt khám cho người bệnh')
        }
      ]
    },
    {
      key: 'quan-ly-bao-cao',
      icon: <TbReport size={20} />,
      label: 'Quản lý báo cáo',
      children: [
        {
          key: AppRoutes.PRIVATE.QUAN_LY_BAO_CAO.BAO_CAO_CHI_PHI,
          label: 'Báo cáo chi phí',
          icon: <GoDot />,
          onClick: () => handleMenuClick(AppRoutes.PRIVATE.QUAN_LY_BAO_CAO.BAO_CAO_CHI_PHI, 'Báo cáo chi phí')
        }
      ]
    }
  ]

  const menuContent = (
    <>
      {!isMobile && (
        <div className='p-1 border-b border-blue-800/50'>
          <button
            onClick={toggleCollapsed}
            className='w-full flex items-center justify-center space-x-2 p-2 text-blue-200 hover:text-white hover:bg-blue-800/30 rounded-lg transition-all duration-200'
          >
            <span className='text-lg'>{collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}</span>
            {!collapsed && <span className='text-sm'>Thu gọn(Ctrl + B)</span>}
          </button>
        </div>
      )}

      <Menu
        mode='inline'
        className={`
        bg-[#1B263B]
    px-[4px]

    [&_.ant-menu-item]:text-[#F5F7FA]
    [&_.ant-menu-item]:rounded-custom-8-20

    [&_.ant-menu-sub_.ant-menu-item]:!pl-3
    [&_.ant-menu-sub_.ant-menu-submenu-title]:!pl-3
    [&_.ant-menu-sub_.ant-menu-sub_.ant-menu-item]:!pl-6

    ${
      collapsed
        ? `
        [&_.ant-menu-item]:!px-0
        [&_.ant-menu-item]:!flex
        [&_.ant-menu-item]:!items-center
        [&_.ant-menu-item]:!justify-center
        [&_.ant-menu-submenu-title]:!px-0
        [&_.ant-menu-submenu-title]:!flex
        [&_.ant-menu-submenu-title]:!items-center
        [&_.ant-menu-submenu-title]:!justify-center
        [&_.ant-menu-item-icon]:!mr-0
        [&_.ant-menu-submenu-arrow]:!hidden
        [&_.ant-menu-title-content]:!hidden
      `
        : `
        [&_.ant-menu-item]:!pl-2
        [&_.ant-menu-submenu-title]:!pl-2
      `
    }

    [&_.ant-menu-submenu-title]:text-[#F5F7FA]

    [&_.ant-menu-item-selected]:bg-[#415A77]
    [&_.ant-menu-item-selected]:rounded-tr-[20px]
    [&_.ant-menu-item-selected]:text-[#E0E1DD]

    [&_.ant-menu-submenu-selected]:text-[#E0E1DD]

    [&.ant-menu-light_.ant-menu-item:not(.ant-menu-item-selected):hover]:bg-[#2A3A5E]
    [&.ant-menu-light_.ant-menu-item:not(.ant-menu-item-selected):hover]:!rounded-tr-[20px]
    [&.ant-menu-light_.ant-menu-item:not(.ant-menu-item-selected):hover]:text-[#F5F7FA]

    [&.ant-menu-light_.ant-menu-submenu-title:hover]:bg-[#2A3A5E]
    [&.ant-menu-light_.ant-menu-submenu-title:hover]:rounded-tr-[20px]
    [&.ant-menu-light_.ant-menu-submenu-title:hover]:text-[#F5F7FA]

    [&.ant-menu-light_.ant-menu-submenu-selected>.ant-menu-submenu-title]:text-[#778DA9]
  `}
        items={menuItems}
        selectedKeys={[location.pathname]}
      />
    </>
  )

  if (isMobile) {
    return (
      <Drawer
        placement='left'
        onClose={toggleMobileMenu}
        open={mobileMenuVisible}
        width={280}
        styles={{
          body: { padding: 0, background: '#1B263B' },
          header: { display: 'none' }
        }}
      >
        {menuContent}
      </Drawer>
    )
  }

  return (
    <Sider className='bg-[#1B263B] overflow-y-auto overflow-x-hidden' width={280} collapsed={collapsed} theme='light'>
      {menuContent}
    </Sider>
  )
}

export default LeftMenu
