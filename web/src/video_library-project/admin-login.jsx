
import axios from "axios";
import { useFormik } from "formik";
import { Link, useNavigate } from "react-router-dom";

export function AdminLogin(){

    let navigate=useNavigate();


    const formik=useFormik({
        initialValues:{
            "admin_id":"",
            "password":""
        },
        onSubmit:(admin)=>{
            axios.get('http://localhost:3000/admin')
            .then(response=>{
                            console.log(response.data,"dataaaaaaaaa")

                var result= response.data.find(user=> user.admin_id === admin.admin_id);
                console.log(result, "finddddddd")

                  if(result){
                    if(admin.password===result.password){
                        window.sessionStorage.setItem('uname',result.admin_id);
                   navigate("/admin-dashboard");
                    }else{
                        alert('invalid password');
                    }

                  }else{
                    alert('Invalid User Id');
                  }
            })
          
        }
    })
    return(

        <div className="bg-light p-4 w-25">

            <h3> AdminLogin</h3>
            <form onSubmit={formik.handleSubmit} >
           <dl>
            <dt>admin_id</dt>
            <dd><input type="text"onChange={formik.handleChange}  name="admin_id"/></dd>
             <dt>password</dt>
             <dd>< input type="password"onChange={formik.handleChange} name="password"  /></dd>
                
                    
         </dl>
              <button type="submit" className="btn btn-warning">Login </button>

              <Link to="/"className="btn btn-danger mx-2">cancle
              </Link>
            </form>
        </div>
    )

}