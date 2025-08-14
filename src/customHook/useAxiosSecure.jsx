import axios from "axios";
import { useEffect } from "react";
import useAuth from "./useAuth";
import { useNavigate } from "react-router-dom";


const axiosSecure=axios.create({
    baseURL:'https://car-doctor-server-mu-murex.vercel.app',
    withCredentials:true
})
const useAxiosSecure = () => {
    const{logOut}=useAuth()
    const navigate=useNavigate()
    useEffect(()=>{
        axiosSecure.interceptors.response.use(res=>{
            return res
        },error=>{
            console.log('Error Tracked in the interceptor :',error.response)
            if(error.response.status===401||error.response.status===403){
               // console.log('Logout the User')
                 logOut()
        .then(() =>{
            navigate('/login')
        })
        .catch( error => console.log(error))
            }
        }
    )
    },[])
    return axiosSecure
};

export default useAxiosSecure;