import axios from "axios";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";


export function Editvideo()

{
   const[ video, setVideo]=useState({
     initialValues:{
            
            video_id:0,
            tittle:'',
            url:'',
            description:'',
            category_id: 0,
            like:0,
            view:0,
            dislikes:0,
            commit:''

     }
   })

     const formik =useFormik({

        initialValues:{
            
            video_id:video.video_id,
            tittle:video.tittle,
            url:video.url,
            description:video.description,
            category_id: video.categories,
            like:video.likes,
            view:video.view,
            dislikes:video.dislikes,
            commit:video.commit


        },
        onSubmit:(video)=>{
            axios.put(`http://localhost:3000/videos/${params.id}`,video)
              .then(()=>{
                console.log('Updated');

              })
              alert('Video updated successfully');
              navigate('/admin-dashboard');
        },
        enableReinitialize:true
     })
      let navigate =useNavigate();
      let params= useParams();
     const[categories,setCategories ]=useState([{category_id:0,category_name:null }])
     
     function LoadCategories(){
     axios.get(`http://localhost:3000/categories`)
     .then(response=>{
        response.data.unshift({category_id:-1, category_name:'select category'});

        setCategories(response.data);

     })

     }

       useEffect(()=>{
        LoadCategories();
        axios.get(`http://localhost:3000/videos/${params.id}`)
        .then(response=>{
            setVideo(response.data);
        })
     },[])
    return(

        <div className="bg-light p-5 w-50">
            <h3>Edit video</h3>
             <form onSubmit={formik.handleSubmit}>

                <dl className="row">
                    <dt className="col-3">Video Id</dt>
                    <dd className="col-9"><input onChange={formik.handleChange}  value={formik.values.video_id}type="number" name="video_id "/> </dd>
                    <dt className="col-3">Title </dt>
                    <dd className="col-9"><input onChange={formik.handleChange}  value={formik.values.tittle} type="text" name="tittle"/> </dd>
                    <dt className="col-3">Url</dt>
                    <dd className="col-9"><input onChange={formik.handleChange}  value={formik.values.url} type="text" name="url"/> </dd>
                    <dt className="col-3">Description</dt>
                    <dd className="col-9"><input onChange={formik.handleChange}   value={formik.values.description}type="text" name="description"/> </dd>
                    <dt className="col-3">Likes</dt>
                    <dd className="col-9"><input  onChange={formik.handleChange}  value={formik.values.like}type="number" name="like"/> </dd>
                    <dt className="col-3">Dislikes</dt>
                    <dd className="col-9"><input onChange={formik.handleChange}  value={formik.values.dislikes} type="number" name="dislikes"/> </dd>
                    <dt className="col-3" >Views</dt>
                    <dd className="col-9"><input  onChange={formik.handleChange}  value={formik.values.view}type="number" name="view"/> </dd>
                    <dt className="col-3" >Category</dt>
                    <dd className="col-9">
                        <select name ="category_id" value={formik.values.category_id} onChange={formik.handleChange}>
                            {
                             categories.map(category=>
                             <option value={category.category_id}>
                                {category.category_name}
                             </option>
                             ) 
                            }
                        </select>
                            
                    </dd>
                    <dt className="col-3" > Comments</dt>
                    <dd  className="col-9">< input  onChange={formik.handleChange} type="text" name="comments"/></dd>
                </dl>
                <button className="btn btn-success mx-2" >save video</button>
                <Link to="/admin-dashboard" className="btn btn-danger" > Cancle </Link>
            </form>
           
        </div>
    )

}