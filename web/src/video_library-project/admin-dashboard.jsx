import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"


export function AbminDashbord (){


    const[videos, setVideos]=useState([{
      
             id:0,
            video_id:0,
            tittle:null,
            url:null,
            description:null,
            category_id:0,
            like:0,
            view:0,
            dislikes:0,
            commit:null

    }])
    let navigate=useNavigate();
     
    useEffect(()=>{
        axios.get('http://localhost:3000/videos')
         .then(response=>{
            setVideos(response.data);
         })
    },[])
    function handleSignoutClick(){
        window.sessionStorage.removeItem('uname');
        navigate('/admin-login');
    }
    return(
        <div className="p-4 bg-light">
            <h3 className="d-flext justify-content-between"> {window.sessionStorage.getItem('uname')} -Dashboard <Link  to ="/add-video" className="btn btn-primary bi bi-camera-video"> Add video</Link> <button  onClick={handleSignoutClick}className="btn btn-link">Signout</button></h3>
         <table className="table table-hover">
         <thead>
            <tr>
            <tr>Tittle</tr>
            <th>Preview</th>
            <th>Actions</th>
            </tr>
         </thead>
         <tbody>
         {
            videos.map(video=>
                <tr key={video.id}>
                     <td>{video.tittle}</td>
                     <td>
                          <iframe src={video.url}  width="200"height="100"></iframe>

                     </td>
                     <td>
                        <Link to={`/edit-Video/${video.id}`} className="bi btn btn-warning bi bi-pen-fill"></Link>
                        <Link  to={`/delete-Video/${video.id}`} className="bi bi-trash-fill btn btn-danger mx-2" ></Link>
                     </td>
                </tr>
            )

         }

         </tbody>

         </table>

        
        </div>
    )

}