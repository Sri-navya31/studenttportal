
import CoursePage from './pages/courses'
import {Routes,Route} from 'react-router-dom'
import './App.css'
import HomePage from './pages/home'
import ContactPage from './pages/contact'
import ProfilePage from './pages/profile'
import Navbarr from './pages/navbar'
import CourseDetails from './pages/CourseDetails'

function App() {
  

  return (
    <>
      <Navbarr/>
    
      <Routes>
        <Route path='/courses/:courseName' element={<CourseDetails/>}/>


        <Route path='*' element={<h1>404 Page Not Found</h1>}/>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/contact' element={<ContactPage/>}/>
        <Route path='/courses' element={<CoursePage/>}/>
        <Route path='/profile' element={<ProfilePage/>}/>

      </Routes>
      

    </>
  )
}

export default App
