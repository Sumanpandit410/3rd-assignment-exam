import React from 'react'
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom'
import Navber from '../layout/Navber'
import InputPage from '../component/InputPage'
import MatrixPage from '../component/MatrixPage'
import ResultPage from '../component/ResultPage'


const Routing = () => {
   return (
      <Router>
         <Navber />
         <Routes>
            <Route path='/' element={<InputPage />} />
            <Route path='/matrix' element={<MatrixPage />} />
            <Route path='/result' element={<ResultPage />} />
         </Routes>
      </Router>
   )
}

export default Routing