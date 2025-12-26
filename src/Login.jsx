import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { toast, ToastContainer } from 'react-toastify'

export default function Login() {
    let navigate = useNavigate()
    let apiBaseUrlAdmin = import.meta.env.VITE_APIBASEURLADMIN
    let [formValue, setFormValue] = useState({
        adminEmail: '',
        adminPassword: ''
    })
    let getOrSetFormValue = (e) => {
        let obj = {...formValue}
        let inputName = e.target.name
        let inputValue = e.target.value
        obj[inputName] = inputValue
        setFormValue(obj)
    }

    let loginAccount = (e) => {
        e.preventDefault()
        axios.post(`${apiBaseUrlAdmin}adminauth/login`, formValue)
            .then((resApi) => resApi.data)
            .then((resFinal) => {
                if (resFinal.status == 1) {
                    toast.success(resFinal.msg)
                    navigate('/home')
                }
                else {
                    toast.error(resFinal.msg)
                }
            })
    }


    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 p-4">
            <ToastContainer />
            <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl space-y-6">

                <h2 className="text-2xl font-bold text-center text-gray-800">
                    Admin Login
                </h2>
                <form onSubmit={loginAccount} className='space-y-6'>
                    <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                            Email
                        </label>
                        <input
                            type="email"
                            name='adminEmail'
                            onChange={getOrSetFormValue}
                            value={formValue.adminEmail}
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 border-2 rounded-xl
            focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200
            outline-none transition"
                        />
                    </div>

                    <div>
                        <label className="text-sm text-gray-600 mb-1 block">
                            Password
                        </label>
                        <input
                            type="password"
                            name='adminPassword'
                            onChange={getOrSetFormValue}
                            value={formValue.adminPassword}
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 border-2 rounded-xl
            focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200
            outline-none transition"
                        />
                    </div>

                    <div className="text-right">
                        <a href="#" className="text-sm text-indigo-600 hover:underline">
                            Forgot password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="cursor-pointer w-full bg-indigo-600 hover:bg-indigo-700
          text-white font-semibold py-3 rounded-xl transition"
                    >
                        Login
                    </button>
                </form>


            </div>
        </div>

    )
}
