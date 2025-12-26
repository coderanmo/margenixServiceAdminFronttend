import axios from "axios";
import React, { useEffect, useState } from "react";
import { RiDeleteBinLine, RiEdit2Line } from "react-icons/ri";
import { Link } from "react-router";
import { toast } from "react-toastify";

export default function ViewProducts() {
    let apiBaseUrlAdmin = import.meta.env.VITE_APIBASEURLADMIN
    let [servicesData, setServicesData] = useState([])
    let [imagePath, setImagePath] = useState('')
    
    let getService = (e) => {
        axios.get(`${apiBaseUrlAdmin}services/view`)
            .then((resApi) => resApi.data)
            .then((resFinal) => {
                setServicesData(resFinal.data)
                setImagePath(resFinal.staticPath)
            })
    }
    useEffect(() => {
        getService()
    }, [])
    
    let deleteService = (delid) => {
        if (delid) {
            axios.delete(`${apiBaseUrlAdmin}services/delete/${delid}`)
                .then((resApi) => resApi.data)
                .then((resFinal) => {
                    if (resFinal.status == 1) {
                        toast.success(resFinal.msg)
                        getService()
                    }
                    else {
                        toast.error(resFinal.msg)
                    }
                })
        }
    }
    return (
        <div className="px-3 sm:px-6 lg:px-10">

            <div className="mt-5 border border-gray-300 rounded-lg">

                {/* Header */}
                <div className="bg-gray-200 p-4 rounded-t-lg">
                    <h2 className="font-bold text-xl font-serif">View Products</h2>
                </div>

                {/* Products grid */}
                <div className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {servicesData.map((item) => (
                            <div key={item._id} className="border border-gray-300 rounded-lg p-4 shadow-sm">
                                <img
                                    src={item.servicesImage ? imagePath + item.servicesImage : 'https://img.freepik.com/premium-vector/preview-watermark-vector-illustration_875240-2029.jpg'} alt={item.servicesName}
                                    className="w-full h-44 object-cover rounded-md"
                                />

                                <div className="mt-4 space-y-1">
                                    <h3 className="font-semibold text-lg">{item.servicesName}</h3>
                                    <p className="text-sm text-gray-600">{item.servicesDescription}</p>
                                    <p className="font-bold text-sky-600">₹ {item.servicesPrice}</p>
                                    <p className="text-sm">Order: {item.servicesOrder}</p>
                                </div>

                                <div className="flex justify-between mt-4">
                                    <Link to={`/edit-products/${item._id}`}>  <button className="cursor-pointer flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded-md text-sm hover:bg-blue-600">
                                        <RiEdit2Line /> Edit
                                    </button>
                                    </Link>
                                    <button   onClick={()=>deleteService(item._id)} className="cursor-pointer flex items-center gap-1 px-3 py-1 bg-red-500 text-white rounded-md text-sm hover:bg-red-600">
                                        <RiDeleteBinLine /> Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

            </div>

        </div>
    );
}
