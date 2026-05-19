import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import AuthPage from './pages/Authpage'
import LawAwareProfile from './pages/Profile'
import LawAwareRoleSelection from './pages/Role';
import LawyerDashboard from './pages/Lawyer';
import Home from './pages/Home'
import Law from './pages/Law'

const App = () => {
  return (
    <div>
      <Routes>
        {/* <Route path='/login' element={<Login />}/> */}
        {/* <Route path='/register' element ={<Register />} /> */}
        <Route path='/authpage' element={<AuthPage />} />
        <Route path='/law' element={<Law />}/>
        <Route path='/' element={<Home />} />
        <Route path='/profile' element={<LawAwareProfile />}/>
        <Route path='/role' element={<LawAwareRoleSelection />}/>
        <Route path='/lawyer' element={<LawyerDashboard />}/>
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  )
}

export default App
