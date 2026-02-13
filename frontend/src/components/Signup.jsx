import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-hot-toast";

function Signup() {

  const location=useLocation();
  const from=location.state?.from || "/";
  const navigate=useNavigate();

   const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm()
  
    const onSubmit = async(data) => {
      const userInfo={
        fullname: data.fullname,
        email: data.email,
        password: data.password,
      }
      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4001";
      await axios.post(`${API_URL}/user/signup`, userInfo).then((res)=>{
        console.log(res.data);
        if(res.data){
          toast.success("Signup successful!");
          localStorage.setItem("Users",JSON.stringify(res.data.user));
          navigate(from,{replace:true});
        }
      }).catch((err)=>{
        if(err.response){
          console.log(err);
          toast.error("Error :"+err.response.data.message);
        }
      });
    }
  return (
    <>
      <div className="flex h-screen items-center justify-center bg-base-100 dark:bg-slate-900">
        <div className="border-[2px] shadow-md p-5 rounded-md bg-white dark:bg-slate-800 dark:text-white">
          <form onSubmit={handleSubmit(onSubmit)} >
            {/* if there is a button in form, it will close the modal */}
            <button type="button" aria-label="Close" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={() => window.history.back()}>
              ✕
            </button>

            <h3 className="font-bold text-lg dark:text-white">Signup to explore </h3>
            <div className="mt-4 space-y-2">
              <span className="dark:text-white">Name</span>
              <br />
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-80 px-3 py-1 border rounded-md outline-none dark:bg-slate-900 dark:text-white dark:border-slate-600"
                {...register("fullname", { required: true })}
              />
              <br/>
              {errors.fullname && <span className='text-sm text-red-500'>This field is required</span>}
            </div>
            {/*Email Field*/}
            <div className="mt-4 space-y-2">
              <span className="dark:text-white">Email</span>
              <br />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-80 px-3 py-1 border rounded-md outline-none dark:bg-slate-900 dark:text-white dark:border-slate-600"
                {...register("email", { required: true })}
              />
               <br/>
                 {errors.email && <span className='text-sm text-red-500'>This field is required</span>}
            </div>
            {/*Password Field*/}
            <div className="mt-4 space-y-2">
              <span className="dark:text-white">Password</span>
              <br />
              <input
                type="password"
                placeholder="Enter your password"
                className="w-80 px-3 py-1 border rounded-md outline-none dark:bg-slate-900 dark:text-white dark:border-slate-600"
                 {...register("password", { required: true })}
              />
               <br/>
                 {errors.password && <span className='text-sm text-red-500'>This field is required</span>}
            </div>
            {/*Button*/}
            <div className="flex justify-around mt-4">
              <button type="submit" className="bg-purple-500 text-white rounded-md px-3 py-1 hover:bg-purple-700 duration-200">
                Signup
              </button>
              <p className="text-xl dark:text-white">
                Have an account?{" "}
                <button
                  type="button"
                  className="underline text-green-500 dark:text-green-300 cursor-pointer"
                  onClick={() =>
                    document.getElementById("my_modal_3").showModal()
                  }
                >
                  Login
                </button>{" "}
                <Login />
              </p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Signup;
