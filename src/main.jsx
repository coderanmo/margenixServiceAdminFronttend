
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router'

import Layout from './common/Layout.jsx'
import Login from './Login.jsx'
import Helper from './pages/Helper.jsx'
import AddProducts from './pages/products/AddProducts.jsx'
import ViewProducts from './pages/products/ViewProducts.jsx'
import UserAccount from './pages/useraccount/UserAccount.jsx'
import CompleteWork from './pages/workrequest/CompleteWork.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path='/home' element={<Helper/>} />
        <Route path='/add-products' element={<AddProducts/>}/>
        <Route path='/edit-products/:id' element={<AddProducts/>}/>
        <Route path='/view-products' element={<ViewProducts/>}/>
        <Route path='/user-account' element={<UserAccount/>}/>
        <Route path='/comlete-work' element={<CompleteWork/>}/>
      </Route>
      <Route path='/' element={<Login />} />
    </Routes>
  </BrowserRouter>
)
