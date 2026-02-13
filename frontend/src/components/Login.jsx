import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from"axios";
import { toast } from "react-hot-toast";


function Login() {
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = async(data) => {
      const userInfo={
        email: data.email,
        password: data.password,
      }
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4001";
      await axios.post(`${API_URL}/user/login`, userInfo).then((res)=>{
        console.log(res.data);
        if(res.data){
          toast.success('Login successful!');
        }
        document.getElementById('my_modal_3').close();
        setTimeout(() => {
          localStorage.setItem("Users",JSON.stringify(res.data.user));
          window.location.reload();
        }, 2000);
        
      }).catch((err)=>{
       if(err.response){
        console.log(err);
        toast.error("Error :"+err.response.data.message);
        setTimeout(() => {},2000)
       }
      });
    }
  return (
    <div>
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box dark:bg-slate-800 dark:text-white">
          <form onSubmit={handleSubmit(onSubmit)} method="dialog">
            {/* close modal button */}
            <button type="button" aria-label="Close" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={() => document.getElementById('my_modal_3')?.close()}>
              ✕
            </button>
          
            <h3 className="font-bold text-lg dark:text-white">Login to your account</h3>
            <div className="mt-4 space-y-2">
              <span className="dark:text-white">Email</span>
                <br/>
              <input type="email" placeholder="Enter your email" className="w-80 px-3 py-1 border rounded-md outline-none dark:bg-slate-900 dark:text-white dark:border-slate-600" 
                {...register("email", { required: true })} />
                <br/>
                 {errors.email && <span className='text-sm text-red-500'>This field is required</span>}
            </div>
            {/*Password Field*/}
             <div className="mt-4 space-y-2">
              <span className="dark:text-white">Password</span>
                <br/>
              <input type="password" placeholder="Enter your password" className="w-80 px-3 py-1 border rounded-md outline-none dark:bg-slate-900 dark:text-white dark:border-slate-600" 
                {...register("password", { required: true })}/>
                <br/>
                 {errors.password && <span className='text-sm text-red-500'>This field is required</span>}
            </div>
            {/*Button*/}
            <div className="flex justify-around mt-4">        
              <button className="bg-purple-500 text-white rounded-md px-3 py-1 hover:bg-purple-700 duration-200">Login</button>
              <p className="dark:text-white">Do not have an account? <Link to="/signup" className="underline text-green-500 dark:text-green-300 cursor-pointer">Signup</Link></p>
            </div>
            </form>
        </div>
      </dialog>
    </div>
  );
}

export default Login;
