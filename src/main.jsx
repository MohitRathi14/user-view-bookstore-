import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './NavBar.jsx'
import App from './App.jsx'
import HomeCard from './HomeCard.jsx'
import BookDetail from './BookDetail.jsx'
import './index.css'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <NavBar></NavBar>
    <Routes>
      <Route path='/' element={<HomeCard></HomeCard>}></Route>
      <Route path='/book/detail/:id' element={<BookDetail></BookDetail>}></Route>
    </Routes>
  </BrowserRouter>
)
