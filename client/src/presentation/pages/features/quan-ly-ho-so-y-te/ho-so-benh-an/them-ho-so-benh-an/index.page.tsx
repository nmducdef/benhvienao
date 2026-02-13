import ThemHoSoBenhAnContainer from '@/presentation/pages/features/quan-ly-ho-so-y-te/ho-so-benh-an/them-ho-so-benh-an/index.container'

interface Props {
  open: boolean
  onClose: () => void
}

const ThemHoSoBenhAnPage = ({ open, onClose }: Props) => {
  return (
    <div>
      <ThemHoSoBenhAnContainer open={open} onClose={onClose} />
    </div>
  )
}

export default ThemHoSoBenhAnPage
