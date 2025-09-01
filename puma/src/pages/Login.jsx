import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast, ToastContainer, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  const isMobile = window.innerWidth <= 640; 

  const baseToastStyle = {
    color: '#fff',
    fontSize: isMobile ? '13px' : '15px',
    fontWeight: 500,
    borderRadius: '6px',
    textAlign: 'center',
    padding: isMobile ? '8px 10px' : '12px 15px',
    maxWidth: isMobile ? '90%' : '400px',
    margin: '0 auto',
    marginTop: isMobile ? '70px' : '70px', 
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const matchedUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (matchedUser) {
      localStorage.setItem('currentUser', JSON.stringify(matchedUser));
      toast.success('Successfully logged in', {
        position: 'top-center',
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        transition: Slide,
        style: {
          ...baseToastStyle,
          backgroundColor: '#222',
        },
      });
      setTimeout(() => navigate('/'), 2000);
    } else {
      toast.error('Invalid email or password', {
        position: 'top-center',
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        transition: Slide,
        style: {
          ...baseToastStyle,
          backgroundColor: '#b91c1c',
        },
      });
    }
  };

  return (
    <div>
      <ToastContainer
        transition={Slide}
        toastStyle={{
          maxWidth: isMobile ? '90%' : '400px',
          marginTop: isMobile ? '70px' : '100px',
        }}
      />

      <h1 className="text-3xl sm:text-[48px] font-bold container mx-auto px-4 sm:px-20 mt-30 sm:mt-[90px]">
        My account
      </h1>

      <div className="w-full max-w-md mx-auto mt-10 px-4 sm:px-6">
        <div className="flex justify-between border-b mb-8 text-sm sm:text-base">
          <button className="py-2 px-10 sm:px-[72px] border-b-2 border-black cursor-pointer font-semibold">
            Login
          </button>
          <button
            className="py-2 px-10 sm:px-[72px] cursor-pointer text-gray-500"
            onClick={() => navigate('/register')}
          >
            Join Us
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block font-semibold mb-1 text-sm">
              EMAIL <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              className="w-full h-[50px] border px-3 py-2"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-1 text-sm">
              PASSWORD <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                className="w-full h-[50px] border px-3 py-2"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span
                onClick={() => setShowPass(!showPass)}
                className="absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer text-sm text-gray-500"
              >
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-black cursor-pointer text-white py-3 font-semibold"
          >
            LOGIN
          </button>
        </form>

        <p className="text-xs text-gray-600 mt-4 text-center">
          By continuing, I confirm that I have read and accept the{' '}
          <span className="underline cursor-pointer text-black">Terms and Conditions</span> and the{' '}
          <span className="underline cursor-pointer text-black">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};

export default Login;
