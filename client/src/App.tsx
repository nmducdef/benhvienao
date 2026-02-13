import { RepositoryProvider } from '@/di/RepositoriesProvider'
import { RootRouter } from '@/presentation/routes'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RepositoryProvider>
        <RouterProvider router={RootRouter} />

        <ToastContainer />
      </RepositoryProvider>
    </QueryClientProvider>
  )
}

export default App
