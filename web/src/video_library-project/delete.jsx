import axios from "axios";
import { useEffect, useState } from "react";
import { Link,  useNavigate, useParams } from "react-router-dom"

export function DeleteVideo(){
 let params =useParams();
 let navigate =useNavigate();

 const[ video, setVideos]=useState({  id:0,
            video_id:0,
            tittle:"",
            url:"",
            description:"",
            category_id:0,
            like:0,
            view:0,
            dislikes:0,
            commit:""

 })
   
      useEffect(()=>{
       axios.get(`http://localhost:3000/videos/${params.id}`)
       .then(response=>{
     setVideos(response.data);

       }
        
       )
      },[])
      function handleyesClick(){
        axios.delete(`http://localhost:3000/videos/${params.id}`)
        .then(()=>{

            console.log('delete');
        })
        alert('Delected Successfully..')
        navigate('/admin-dashboard')
      }

    return(
        <div className="bg-light p-2">
            <h3>Delete Video</h3>

            <p> Are you sure? want to delete?</p>
            <dl>
                <dt>Title</dt>
                <dd>{video.tittle}</dd>
                <dt>preview</dt>
                <dd>
                    <iframe width="200" height="100" src={video.url}></iframe>
                </dd>
                
            </dl>
            <button onClick={handleyesClick} className="btn btn-danger">yes</button>
            <Link to="/admin-dashboard" className="btn btn-warning mx-2">No</Link>
        </div>


    )
}