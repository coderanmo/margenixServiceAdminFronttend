import React, { useEffect, useState } from 'react'
import { Trash2, Edit } from 'lucide-react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';

export default function Helper() {
    let apiBaseUrlAdmin = import.meta.env.VITE_APIBASEURLADMIN
    const [check, setCheck] = useState(false);
    let [helperData, setHelperData] = useState([])
    let viewHelperAccount = () => {
        axios.get(`${apiBaseUrlAdmin}helper/view`)
            .then((resApi) => resApi.data)
            .then((resFinal) => {
                setHelperData(resFinal.data)
            })
    }
    useEffect(() => {
        viewHelperAccount()
    }, [])

    let [ids, setIds] = useState([])

    let getCheckBoxIds = (e) => {
        if (e.target.checked) {
            if (!ids.includes(e.target.value)) {
                setIds([...ids, e.target.value])
            }
        }
        else {
            let filterIds = ids.filter((items) => items != e.target.value)
            setIds(filterIds)
        }
    }

    let allCheckedBox = (e) => {
        if (e.target.checked) {
            let allIds = helperData.map((items) => items._id)
            setIds(allIds)
        }
        else {
            setIds([])
        }
    }
    useEffect(() => {
        if (ids.length == helperData.length && ids.length >= 1) {
            setCheck(true)
        }
        else {
            setCheck(false)
        }
    }, [ids])

    // update status

    let statusUpdate = () => {
        axios.post(`${apiBaseUrlAdmin}helper/status-update`, { ids })
            .then((resApi) => resApi.data)
            .then((resFinal) => {
                if (resFinal.status == 1) {
                    toast.success(resFinal.msg)
                    viewHelperAccount()
                    setIds([])
                }
                else {
                    toast.error(resFinal.msg)
                }
            })
    }
    let deleteAccount = () => {
        axios.post(`${apiBaseUrlAdmin}helper/muldel-helper`, { ids })
            .then((resApi) => resApi.data)
            .then((resFinal) => {
                if (resFinal.status == 1) {
                    toast.success(resFinal.msg)
                    viewHelperAccount()
                }
                else {
                    toast.error(resFinal.msg)
                }
            })
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4">
            <ToastContainer />
            <div className="max-w-6xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    
                    <div className="p-6 bg-gradient-to-r from-blue-600 to-blue-700 flex lg:flex-row sm:flex-row flex-col gap-[20px]  justify-between ">
                        <h2 className='font-bold text-white font-serif '>Helper Account</h2>
                        <div className='grid grid-cols-2 gap-[20px] items-center'>
                            <button onClick={statusUpdate} className='cursor-pointer p-[5px_12px] rounded-[4px] border border-gray-200 text-white bg-green-400 bg-green-600 lg:text-[16px] sm:text-[14px] text-[12px]'>Update</button>
                            <button onClick={deleteAccount} className='cursor-pointer p-[5px_12px] rounded-[4px] border border-gray-200 text-white bg-red-400 bg-red-600 lg:text-[16px] sm:text-[14px] text-[12px]'>Delete</button>

                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">
                                        <input
                                            type="checkbox"
                                            onChange={allCheckedBox}
                                            checked={check}
                                            className="w-5 h-5 rounded border-gray-300"
                                        />
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Index</th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Name</th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Email</th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Phone</th>
                                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Array.isArray(helperData) &&
                                    helperData.map((items, index) => (
                                        <tr key={items._id || index} className="hover:bg-gray-50 border-b border-gray-200">
                                            <td className="px-4 py-4">
                                                <input
                                                    type="checkbox"
                                                    checked={ids.includes(items._id)}
                                                    onChange={getCheckBoxIds}
                                                    value={items._id}
                                                    className="w-5 h-5 rounded border-gray-300"
                                                />
                                            </td>

                                            <td className="px-4 py-4 text-sm font-medium text-gray-900">
                                                {index + 1}
                                            </td>

                                            <td className="px-4 py-4 text-sm text-gray-900">
                                                {items.helperName}
                                            </td>

                                            <td className="px-4 py-4 text-sm text-gray-900 font-semibold">
                                                {items.helperEmail}
                                            </td>

                                            <td className="px-4 py-4 text-sm text-gray-600">
                                                {items.helperPhone}
                                            </td>

                                            <td className="px-4 py-4">
                                                <div className="flex gap-2">
                                                    <button className={`cursor-pointer px-3 py-2 ${items.helperStatus ? 'bg-blue-500' : 'bg-red-500 '}  text-white rounded hover:bg-blue-600 flex items-center gap-1 text-sm`}>
                                                        {items.helperStatus ? 'Active' : 'deActive'}
                                                    </button>

                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                }


                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
