import React from 'react'
import {fetchImage, fetchVideo, fetchGIF} from './api/mediaApi';
import {Routes, Route} from 'react-router-dom';
import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import Navbar from './components/Navbar'
import {ToastContainer} from 'react-toastify';


const App = () => {
  return (
    <div className='min-h-screen w-full bg-gray-950 text-amber-50'>

      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage/>} />  
        <Route path='/collection' element={<CollectionPage />} /> 
      </Routes>  
      
      <ToastContainer />

    </div>
  )
}

export default App
