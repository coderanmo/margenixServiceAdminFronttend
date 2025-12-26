import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { RiDeleteBinLine } from 'react-icons/ri'
import { useNavigate, useParams } from 'react-router'
import { toast, ToastContainer } from 'react-toastify'

export default function AddProducts() {
    let { id } = useParams()

    let [image, setImage] = useState('https://img.freepik.com/premium-vector/preview-watermark-vector-illustration_875240-2029.jpg')
    let apiBaseUrlAdmin = import.meta.env.VITE_APIBASEURLADMIN
    let [singleServicesData, setSingleServicesData] = useState({
        servicesName: '',
        servicesPrice: '',
        servicesOrder: '',
        servicesDescription: ''
    })
    let navigate = useNavigate()
    let saveService = (e) => {
        e.preventDefault()
        let formValue = new FormData(e.target)
        if (id) {
            axios.put(`${apiBaseUrlAdmin}services/update/${id}`, formValue)
                .then((resApi) => resApi.data)
                .then((resFinal) => {
                    if (resFinal.status == 1) {
                        toast.success(resFinal.msg)
                        setSingleServicesData({
                            servicesName: '',
                            servicesPrice: '',
                            servicesOrder: '',
                            servicesDescription: ''
                        })
                        setImage('https://img.freepik.com/premium-vector/preview-watermark-vector-illustration_875240-2029.jpg')
                        setTimeout(() => {
                            navigate('/view-products')
                        }, 2500)
                    }
                    else {
                        toast.error(resFinal.msg)
                    }
                })
        }
        else {
            axios.post(`${apiBaseUrlAdmin}services/create`, formValue)
                .then((resApi) => resApi.data)
                .then((resFinal) => {
                    if (resFinal.status == 1) {
                        toast.success(resFinal.msg)
                        setSingleServicesData({
                            servicesName: '',
                            servicesPrice: '',
                            servicesOrder: '',
                            servicesDescription: ''
                        })
                        setImage('https://img.freepik.com/premium-vector/preview-watermark-vector-illustration_875240-2029.jpg')
                    }
                    else {
                        toast.error(resFinal.msg)
                    }
                })
        }
    }

    let getOrSetFormValue = (e) => {
        let obj = { ...singleServicesData }
        let inputName = e.target.name
        let inputValue = e.target.value
        obj[inputName] = inputValue
        setSingleServicesData(obj)
    }

    useEffect(() => {
        if (id) {
            axios.get(`${apiBaseUrlAdmin}services/single-view/${id}`)
                .then((resApi) => resApi.data)
                .then((resFinal) => {
                    let { servicesImage, servicesName, servicesPrice, servicesDescription, servicesOrder } = resFinal.data
                    console.log(servicesImage)
                    setSingleServicesData({
                        servicesName,
                        servicesPrice,
                        servicesDescription,
                        servicesOrder
                    })
                    setImage(resFinal.staticPath + servicesImage)
                })
        }
    }, [id])



    return (
        <div className='px-3 sm:px-6 lg:px-10'>
            <ToastContainer />
            <div className='mt-5 border border-gray-300 rounded-lg'>


                {/* Content */}
                <div className='p-4 sm:p-6'>

                    <form onSubmit={saveService} >
                        <div className='grid grid-cols-1 md:grid-cols-[35%_65%] gap-6'>
                            {/* Image Upload */}
                            <div>
                                <div className="flex items-center justify-center w-full">
                                    <label
                                        htmlFor="dropzone-file"
                                        className="p-4 flex flex-col items-center justify-center w-full min-h-[200px] sm:min-h-[230px] md:min-h-[260px] border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
                                    >
                                        <img
                                            src={image}
                                            alt="image"
                                            className='w-full max-w-sm h-[160px] sm:h-[190px] md:h-[220px] object-cover rounded-md'
                                        />
                                        <input
                                            name='servicesImage'
                                            onChange={(e) => setImage(URL.createObjectURL(e.target.files[0]))}
                                            id="dropzone-file"
                                            type="file"
                                            className="hidden"
                                        />
                                    </label>
                                </div>

                                <div className='flex justify-center mt-3'>
                                    <RiDeleteBinLine
                                        className='text-2xl text-gray-600 cursor-pointer hover:text-red-600 duration-200'
                                        onClick={() =>
                                            setImage('https://img.freepik.com/premium-vector/preview-watermark-vector-illustration_875240-2029.jpg')
                                        }
                                    />
                                </div>
                            </div>

                            {/* Inputs */}
                            <div className='w-full'>
                                <h3 className='my-2 font-medium text-sm'>Name</h3>
                                <input
                                    type='text'
                                    name='servicesName'
                                    onChange={getOrSetFormValue}
                                    value={singleServicesData.servicesName}
                                    placeholder='Title'
                                    className='w-full p-2 rounded-lg border border-gray-400 text-sm'
                                />

                                <h3 className='my-2 font-medium text-sm'>Price</h3>
                                <input
                                    type='number'
                                    name='servicesPrice'
                                    onChange={getOrSetFormValue}
                                    value={singleServicesData.servicesPrice}
                                    placeholder='Order'
                                    className='w-full p-2 rounded-lg border border-gray-400 text-sm'
                                />


                                <h3 className='my-2 font-medium text-sm'>Order</h3>
                                <input
                                    type='number'
                                    name='servicesOrder'
                                    onChange={getOrSetFormValue}
                                    value={singleServicesData.servicesOrder}
                                    placeholder='Order'
                                    className='w-full p-2 rounded-lg border border-gray-400 text-sm'
                                />

                                <h3 className='my-2 font-medium text-sm'>Message</h3>
                                <textarea
                                    type='number'
                                    name='servicesDescription'
                                    value={singleServicesData.servicesDescription}
                                    onChange={getOrSetFormValue}
                                    placeholder='Order'
                                    className='w-full p-2 rounded-lg border border-gray-400 text-sm'
                                ></textarea>

                                <button type='submit'
                                    className='cursor-pointer mt-6 w-full sm:w-auto px-6 py-2 rounded-lg text-white text-base font-serif bg-sky-500 hover:bg-black hover:border hover:border-red-500 duration-200'
                                >
                                    {id ? 'Edit services' : 'Add Service'}
                                </button>
                            </div>

                        </div>
                    </form>

                </div>
            </div>
        </div>

    )
}
