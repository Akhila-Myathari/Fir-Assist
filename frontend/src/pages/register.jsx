import React, { useState } from 'react'
import {Link} from 'react-router-dom'
import { useNavigate } from 'react-router-dom';
import { ShieldCheck,Bot} from 'lucide-react'
import "tailwindcss";
import {toast} from 'react-toastify'
import axios from 'axios';


const Register = () => {
  const navigate = useNavigate();
  const [username,setUsername] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const onSubmitHandler=async(e)=>{
   try{
      e.preventDefault();
      axios.defaults.withCredentials = true
      const {data} = await axios.post('http://localhost:3000/api/user/register',{username,email,password})
      if(data.success){
        toast.success("successfully SingnedIn")
        setEmail('')
        setPassword('')
        setUsername('')
        navigate('/law')
      }
      else{
        toast.error(data.message)
      }
    }catch(err){
      toast.error(err.message)
    }
  }
  

  return (<>
  <nav className='sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80'>
        <div className='container px-4 mx-auto relative text-sm'>
            <div className='flex justify-between items-center'>
                <div  className='flex items-center flex-shrink-0 gap-2'>
                  <Link to='/'><ShieldCheck className="text-orange-500" /></Link>  
                  <Link to='/'> <span className="text-xl font-bold">FirAssist</span></Link>
                </div>
                <div className='hidden lg:flex justify-center space-x-12 items-center'>
                    <a  href="/" className='bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md'>logout</a>
                </div>
            </div>
        </div>
    </nav>
    <div className="min-h-screen  flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm border border-orange-500 px-6 py-4">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Create your account
            </h2>
          </div>
  
          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form onSubmit={onSubmitHandler} className="space-y-6">
            <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-900 dark:text-gray-200">
                  User name
                </label>
                <div className="mt-2">
                  <input
                    id="username"
                    name="username"
                    type="username"
                    value = {username}
                    required
                    autoComplete="username"
                    onChange={(e)=>setUsername(e.target.value)}
                    className="block w-full rounded-md bg-white dark:bg-gray-800 px-3 py-1.5 text-base text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline outline-1 outline-gray-300 dark:outline-gray-700 focus:outline-2 focus:outline-orange-600"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-900 dark:text-gray-200">
                  Email address
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    required
                    autoComplete="email"
                    onChange={(e)=>setEmail(e.target.value)}
                    className="block w-full rounded-md bg-white dark:bg-gray-800 px-3 py-1.5 text-base text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline outline-1 outline-gray-300 dark:outline-gray-700 focus:outline-2 focus:outline-orange-600"
                  />
                </div>
              </div>
  
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-900 dark:text-gray-200">
                    Password
                  </label>
                </div>
                <div className="mt-2">
                  <input
                    id="password"
                    name="password"
                    type="password"
                    value={password}
                    required
                    autoComplete="current-password"
                    onChange={(e)=>setPassword(e.target.value)}
                    className="block w-full rounded-md bg-white dark:bg-gray-800 px-3 py-1.5 text-base text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline outline-1 outline-gray-300 dark:outline-gray-700 focus:outline-2 focus:outline-orange-600"
                  />
                </div>
              </div>
  
              <div>
                <button 
                  type="submit"
                  className="flex w-full justify-center rounded-md bg-gradient-to-r from-orange-500 to-orange-800 px-3 py-1.5 text-sm font-semibold text-white shadow-xs hover:bg-red-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                >
                Sign up
                </button>
              </div>
            </form>
  
            <p className="mt-10 text-center text-sm text-gray-500 dark:text-gray-400">
              have an account?{' '}
              <Link to="/login" className="font-semibold text-orange-600 hover:text-red-500">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
      </>
  )
}

export default Register
