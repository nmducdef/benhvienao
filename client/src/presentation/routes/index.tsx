import AuthLayout from '@/presentation/layouts/auth-layout'
import MainLayout from '@/presentation/layouts/main-layout'
import ForbiddenPage from '@/presentation/pages/common/403'
import NotFoundPage from '@/presentation/pages/common/404'
import HomeView from '@/presentation/pages/features/home/home.view'
import PrivateRoute from '@/presentation/routes/private-route'
import PublicRoute from '@/presentation/routes/public-route'
import { AppRoutes } from '@/shared/appRoutes'
import { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'

//Auth
const LoginPage = lazy(() => import('@/presentation/pages/auth/login/login.page'))

//QuanLyHeThong
const PatientManagePage = lazy(
  () => import('@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-benh/patient-manage.page')
)
const UserManagePage = lazy(
  () => import('@/presentation/pages/features/quan-ly-he-thong/quan-ly-nguoi-dung/user-manage.page')
)
const CenterManagePage = lazy(
  () => import('@/presentation/pages/features/quan-ly-he-thong/quan-ly-trung-tam/center-manage.page')
)
const QuanLyPhanQuyenPage = lazy(
  () => import('@/presentation/pages/features/quan-ly-he-thong/quan-ly-phan-quyen/index.page')
)
const QuanLyBacSiPage = lazy(() => import('@/presentation/pages/features/quan-ly-he-thong/quan-ly-bac-si/index.page'))

//QuanLyDanhMuc
const QuanLyDanhMucDanhGiaPage = lazy(
  () => import('@/presentation/pages/features/quan-ly-danh-muc/danh-muc-danh-gia/index.page')
)
const QuanLyDanhMucHuanLuyenPage = lazy(
  () => import('@/presentation/pages/features/quan-ly-danh-muc/danh-muc-huan-luyen/index.page')
)

//QuanLyHoSoYTe
// const HoSoBenhAnPage = lazy(() => import('@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/index.page'))
const QuanLyHoSoBenhAnPage = lazy(
  () => import('@/presentation/pages/features/quan-ly-ho-so-y-te/quan-ly-ho-so-benh-an/index.page')
)

//QuanLyLichKham
const LichKhamTheoBacSiPage = lazy(
  () => import('@/presentation/pages/features/quan-ly-lich-kham/lich-kham-theo-bac-si/index.page')
)
const DatKhamChoNguoiBenhPage = lazy(
  () => import('@/presentation/pages/features/quan-ly-lich-kham/dat-kham-cho-nguoi-benh/index.page')
)

//QuanLyBaoCao
const BaoCaoChiPhiPage = lazy(() => import('@/presentation/pages/features/quan-ly-bao-cao/bao-cao-chi-phi/index.page'))

export const RootRouter = createBrowserRouter([
  {
    path: AppRoutes.PUBLIC.AUTH.LOGIN,
    element: (
      <PublicRoute>
        <AuthLayout />
      </PublicRoute>
    ),
    children: [
      {
        index: true,
        element: <LoginPage />
      }
    ]
  },

  {
    path: AppRoutes.ROOT,
    element: (
      <PrivateRoute>
        <MainLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to={AppRoutes.PRIVATE.TRANG_CHU} replace />
      },
      {
        path: AppRoutes.PRIVATE.TRANG_CHU,
        element: <HomeView />
      },

      //Quan ly he thong
      {
        path: AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_BENH_NHAN,
        element: <PatientManagePage />
      },
      {
        path: AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_NGUOI_DUNG,
        element: <UserManagePage />
      },
      {
        path: AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_TRUNG_TAM,
        element: <CenterManagePage />
      },
      {
        path: AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_PHAN_QUYEN,
        element: <QuanLyPhanQuyenPage />
      },
      { path: AppRoutes.PRIVATE.QUAN_LY_HE_THONG.QUAN_LY_BAC_SI, element: <QuanLyBacSiPage /> },

      //Quan ly danh muc
      {
        path: AppRoutes.PRIVATE.QUAN_LY_DANH_MUC.QUAN_LY_DANH_MUC_DANH_GIA,
        element: <QuanLyDanhMucDanhGiaPage />
      },
      {
        path: AppRoutes.PRIVATE.QUAN_LY_DANH_MUC.QUAN_LY_DANH_MUC_HUAN_LUYEN,
        element: <QuanLyDanhMucHuanLuyenPage />
      },

      //Quan ly ho so y te
      {
        path: AppRoutes.PRIVATE.QUAN_LY_HO_SO_Y_TE.HO_SO_BENH_AN,
        element: <QuanLyHoSoBenhAnPage />
      },

      //Quan ly lich kham
      {
        path: AppRoutes.PRIVATE.QUAN_LY_LICH_KHAM.LICH_KHAM_THEO_BAC_SI,
        element: <LichKhamTheoBacSiPage />
      },
      {
        path: AppRoutes.PRIVATE.QUAN_LY_LICH_KHAM.DAT_KHAM_CHO_NGUOI_BENH,
        element: <DatKhamChoNguoiBenhPage />
      },

      //Quan ly bao cao
      {
        path: AppRoutes.PRIVATE.QUAN_LY_BAO_CAO.BAO_CAO_CHI_PHI,
        element: <BaoCaoChiPhiPage />
      }
    ]
  },

  {
    path: AppRoutes.FORBIDDEN_ACCESS,
    element: <ForbiddenPage />
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
])
