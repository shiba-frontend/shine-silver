import { Outlet, Navigate } from 'react-router-dom'

const privateRoute = () => {
    const token = localStorage.getItem('access_token');
  return (
    token  ? <Navigate  to="/dashboard"/> : <Outlet/>
  )
}

export default privateRoute