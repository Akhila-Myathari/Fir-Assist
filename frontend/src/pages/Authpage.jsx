import React, { useState,useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import {Link} from 'react-router-dom'
import {ShieldCheck} from 'lucide-react'
import { UserContext } from '../../context';

const AuthPage = () => {
  const navigate = useNavigate();
  const {user,setUser,setIsLoggedin,role} = useContext(UserContext)
  const [isLogin,setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      axios.defaults.withCredentials = true;
      if (isLogin) {
        const { data } = await axios.post('http://localhost:3000/api/user/login', { email, password });
        if (data.success) {
         // localStorage.setItem('UserId',data.id)
       //  console.log(data);
          setIsLoggedin(true);
          setUser(data);
          toast.success('Successfully Logged In');
          resetFields();
          if(role=="lawyer"){
            navigate('/lawyer');
          }
          else{
            navigate('/profile');
          }
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post('http://localhost:3000/api/user/register', { username, email, password });
        if (data.success) {
         // console.log({data})
         //localStorage.setItem('UserId',data.id)
         setIsLoggedin(true);
         setUser(data);
          toast.success('Successfully Signed Up');
          resetFields();
          if(role=="lawyer"){
            navigate('/lawyer');
          }
          else{
            navigate('/profile');
          }
        } else {
          toast.error(data.message);
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  const resetFields = () => {
    setUsername('');
    setEmail('');
    setPassword('');
  };

  return (
    <div className="flex flex-col md:flex-row w-full h-screen">
      {/* Left Panel */}
      <div className="md:w-1/2 w-full bg-gradient-to-r from-orange-500 to-orange-800  flex flex-col justify-center items-center text-white p-8">
        <div  className='flex items-center flex-shrink-0 gap-2 text-xl'>
                 <Link to='/'><ShieldCheck className="text-dark-900 w-30 h-30" /></Link>  
                 <Link to='/'> <span className="text-10xl font-bold">FirAssist</span></Link>
                 <p className="text-sm"> - An AI powered Legal Assisstance.</p>
        </div>
        
      </div>

      {/* Right Panel */}
      <div className="md:w-1/2 w-full flex justify-center items-center p-8 bg-dark-800">
        <div className="w-full max-w-sm bg-dark-800">
          <div className="flex mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-3 font-semibold rounded-l-lg ${
                isLogin ? 'bg-gradient-to-r from-orange-500 to-orange-800 text-white' : 'bg-gray-700 text-gray-800'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-3 font-semibold rounded-r-lg ${
                !isLogin ? 'bg-gradient-to-r from-orange-500 to-orange-800  text-white' : 'bg-gray-700 text-gray-800'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block mb-1 font-medium text-gray-700">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full px-4 py-2  border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            )}
            <div>
              <label className="block mb-1 font-medium text-gray-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"/>
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2  border border-gray-700 rounded-lg  focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
            {isLogin && (
              <div className="text-right text-sm">
                <a href="#" className="text-orange-400 hover:underline">
                  Forgot Password?
                </a>
              </div>
            )}
            <button
              type="submit"
              className="w-full py-2 bg-gradient-to-r from-orange-500 to-orange-800  text-white font-semibold rounded-lg hover:bg-orange-500 transition"
            >
              {isLogin ? 'Login' : 'Sign Up'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
