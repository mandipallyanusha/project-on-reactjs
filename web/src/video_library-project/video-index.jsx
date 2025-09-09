import '../video_library-project/video-index.css';
import {BrowserRouter, Routes,Route, Link, } from 'react-router-dom'
import { AdminLogin } from './admin-login';
import { AbminDashbord } from './admin-dashboard';
import { UserLogin } from './user-login';
import { VideoHome } from './video-home';
import { AddVideo } from './add-video';
import { DeleteVideo } from './delete';
import { Editvideo } from './edit';
import { UserDashbord } from './userDashboard';
import {UserRegister} from './user-register'


export function VideoIndex(){

    return(

        <div className="bg-banner">
          <BrowserRouter>
        
          <header className="text-center p-2 text-white">
            
            <div className='fs-1 fw-bold'><Link to="/" className='btn btn-light'><span className='bi bi-house-door'></span></Link> Video podcast</div>
            <div> [ Java,NET, React]</div>
          </header>
          <section  className='p-5'>
            <Routes>
             <Route path='/' element={<VideoHome />}/>
              <Route path='admin-login' element={<AdminLogin />}/>
              <Route path='admin-dashboard' element={<AbminDashbord/>}/>
              <Route path='add-Video' element={ <AddVideo />}/>
              <Route path='delete-Video/:id' element={<DeleteVideo/>} />
               <Route path='edit-Video/:id' element={<Editvideo/>}/>
             <Route path='user-login' element={< UserLogin/>}/>
             <Route path='user-register' element={<UserRegister/>}/>
             <Route path='user-dashboard' element={<UserDashbord/>}/>
            </Routes>
          </section>
          </BrowserRouter>
       
       
        </div>  
    )
    }