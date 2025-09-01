import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast, ToastContainer, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [lastName, setLastname] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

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
    marginTop: isMobile ? '70px' : '100px',
  };

  const handleRegister = (e) => {
    e.preventDefault();

    const newUser = { email, password, name, lastName };
    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];

    const alreadyExists = existingUsers.find((user) => user.email === email);
    if (alreadyExists) {
      setError("This email is already registered.");
      toast.error("This email is already registered.", {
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
      return;
    }

    const updatedUsers = [...existingUsers, newUser];
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    toast.success("Registration completed successfully!", {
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

    setTimeout(() => navigate('/login'), 2000);
  };

  return (
    <div>
      <ToastContainer
        transition={Slide}
        toastStyle={{
          maxWidth: isMobile ? '90%' : '400px',
          marginTop: isMobile ? '70px' : '70px',
        }}
      />

      <h1 className="text-3xl sm:text-[48px] font-bold container mx-auto px-4 sm:px-20 mt-30 sm:mt-[90px]">
        My account
      </h1>

      <div className="w-full max-w-md mx-auto mt-10 px-4 sm:px-6">
        <div className="flex justify-between border-b mb-8 text-sm sm:text-base">
          <button
            className="py-2 px-10 sm:px-[72px] cursor-pointer text-gray-500"
            onClick={() => navigate('/login')}
          >
            Login
          </button>
          <button className="py-2 px-10 sm:px-[72px] border-b-2 cursor-pointer border-black font-semibold">
            Join Us
          </button>
        </div>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block font-semibold mb-1 text-sm">
              NAME <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full h-[50px] border px-3 py-2"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1 text-sm">
              LAST NAME <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full h-[50px] border px-3 py-2"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastname(e.target.value)}
              required
            />
          </div>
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
            <input
              type="password"
              className="w-full h-[50px] border px-3 py-2"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full cursor-pointer bg-black text-white py-3 font-semibold"
          >
            Create account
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

export default Register;
