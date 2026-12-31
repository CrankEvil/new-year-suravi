import { useNavigate } from 'react-router-dom'
import Opening3D from '../components/Opening3D'

export default function OpeningPage() {
  const navigate = useNavigate()
  return <Opening3D onEnter={() => navigate('/envelope')} />
}
