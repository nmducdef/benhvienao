import { cn } from '@/shared/utils'
import { Outlet } from 'react-router-dom'

const AuthLayout = () => {
  return (
    <div className='grid min-h-screen grid-cols-1 lg:grid-cols-5'>
      <div className='flex items-center justify-center lg:col-span-2'>
        <div className={cn('w-full max-w-sm px-6 py-10')}>
          <Outlet />
          <div className='mt-6 text-center text-[11px] text-gray-400'>© 2026 TOBO IT. All rights reserved.</div>
        </div>
      </div>

      <div className='relative hidden lg:flex lg:col-span-3 items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50'>
        <div className='w-full max-w-3xl px-10'>
          <div className='relative'>
            <img
              src='/assets/images/virtual-hospital.jpg'
              alt='Autism Center'
              className='w-full h-[360px] object-cover rounded-2xl shadow-xl'
            />
            <div className='absolute inset-0 rounded-2xl bg-gradient-to-t from-black/25 to-transparent' />
          </div>

          <div className='mt-6 text-center'>
            <h2 className='font-bold text-gray-800 text-[clamp(20px,2vw,26px)]'>Bệnh Viện Ảo – Nền Tảng Y Tế Số</h2>

            <p className='mt-3 mx-auto max-w-xl text-gray-600 text-[clamp(13px,1.1vw,15px)] leading-relaxed'>
              Hệ thống bệnh viện ảo giúp số hóa toàn diện quy trình khám chữa bệnh, quản lý hồ sơ bệnh án điện tử và kết
              nối hiệu quả giữa bác sĩ, nhân viên y tế và bệnh nhân trong một nền tảng thống nhất.
            </p>

            <div className='mt-6 grid grid-cols-3 gap-4'>
              <div className='rounded-xl bg-white/80 p-3 text-center shadow'>
                <div className='mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500'>
                  <svg className='h-5 w-5 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
                    />
                  </svg>
                </div>
                <p className='text-xs font-semibold text-gray-700'>Chuẩn Y Tế</p>
              </div>

              <div className='rounded-xl bg-white/80 p-3 text-center shadow'>
                <div className='mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500'>
                  <svg className='h-5 w-5 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'
                    />
                  </svg>
                </div>
                <p className='text-xs font-semibold text-gray-700'>Hồ Sơ Điện Tử</p>
              </div>

              <div className='rounded-xl bg-white/80 p-3 text-center shadow'>
                <div className='mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-pink-500'>
                  <svg className='h-5 w-5 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
                    />
                  </svg>
                </div>
                <p className='text-xs font-semibold text-gray-700'>Kết Nối Thông Minh</p>
              </div>
            </div>
          </div>
        </div>

        <div className='absolute top-12 right-16 h-24 w-24 rounded-full bg-blue-200 blur-3xl opacity-50' />
        <div className='absolute bottom-16 left-20 h-28 w-28 rounded-full bg-purple-200 blur-3xl opacity-50' />
      </div>
    </div>
  )
}

export default AuthLayout
