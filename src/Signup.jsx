
import { use, useState } from "react"
import { supabase } from "./supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Signup(){
    const navigate=useNavigate();

    const[formData,setFormData] = useState({
        name : "",
        email :  "",
        password : "",
        dob:"",
        education: "",
    });

    const handleChange=(e)=>{
        const{name,value} = e.target;
        setFormData((prev)=>({...prev,[name] : value, }))
    };

    const handleSubmit = async(e)=>{
        e.preventDefault()
        const{error}=await supabase.from("user").insert([formData])
        if(error){
            console.error("error adding task:",error.message)
        }else{
            setFormData({
                name : "",
                email :  "",
                password : "",
                dob:"",
                education: "",
            })
            alert("Signup Complete");
            navigate("/Login")
        }
    };

    return(
        <form onSubmit={handleSubmit}>
            <div className="min-h-screen bg-gradient-to-r from-blue-200 to-blue-400 flex justify-center space-x-10 items-start ">
                <div className="mt-20 px-6 py-6 rounded-lg shadow-md bg-black/30 backdrop-blur-md text-white w-auto text-center">
                    <h1 className="font-mono text-2xl p-4 mb-10 ">Enter Personal Information</h1>
                    <div className="flex flex-col text-left space-y-2 ">
                        <label className="font-medium">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white/50 bg-transparent text-white"
                        />

                        <label className="ml-2 font-medium">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white/50 bg-transparent text-white "
                        />

                        <label className="ml-2 font-medium">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white/50 bg-transparent text-white "
                        />

                        <label className="ml-2 font-medium">Date Of Birthday</label>
                        <input
                            type="date"
                            name="dob"
                            value={formData.dob}
                            onChange={handleChange}
                            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white/50 bg-transparent text-white "
                        />
                        
                    </div>
                </div>
            
                <div className="mt-20 px-6 py-6 rounded-lg shadow-md bg-black/30 bg-white backdrop-blur-md text-black w-auto text-center">

                    <h1 className="font-mono text-2xl mb-10 p-4  ">Enter Academic Background</h1>
                    <div className="flex flex-col text-left space-y-2 ">
                        <label className="font-medium">Highest Education </label>

                            <div className="flex items-center space-x-2">
                            <input type="radio" id="phd" name="education" value="Phd" checked={formData.education === "Phd"}  onChange={handleChange}   className="accent-blue-500 w-5 h-5" />
                            <label htmlFor="phd" className="text-black">PhD</label>
                            </div>

                            <div className="flex items-center space-x-2">
                            <input type="radio" id="masters" name="education" value="Masters" checked={formData.education === "Masters"}  onChange={handleChange} className="accent-blue-500 w-5 h-5" />
                            <label htmlFor="masters" className="text-black">Masters</label>
                            </div>

                            <div className="flex items-center space-x-2">
                            <input type="radio" id="bachelors" name="education" value="Bachelors" checked={formData.education === "Bachelors"}  onChange={handleChange} className="accent-blue-500 w-5 h-5" />
                            <label htmlFor="bachelors" className="text-black">Bachelors</label>
                            </div>

                            <div className="flex items-center space-x-2">
                            <input type="radio" id="spm" name="education" value="Spm" checked={formData.education === "Spm"}  onChange={handleChange} className="accent-blue-500 w-5 h-5" />
                            <label htmlFor="spm" className="text-black">Spm</label>
                            </div>

                            <div className="flex items-center space-x-2">
                            <input type="radio" id="others" name="education" value="Others" checked={formData.education === "Others"}  onChange={handleChange} className="accent-blue-500 w-5 h-5" />
                            <label htmlFor="others" className="text-black">Others</label>
                            </div>
                    </div>
                    <button
                        type="submit"
                        className="bg-green-400 text-white font-semibold rounded-xl 
                                    py-3 px-5 border-0 
                                    transition-all duration-300 ease-in-out 
                                    hover:bg-white hover:text-green-500 hover:shadow-lg hover:scale-105"
                        >
                        Submit
                </button>

                </div>      
                        
            </div>
            
        </form>
        
    )
}