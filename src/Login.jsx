import { supabase } from "./supabaseClient"
import { useState } from "react"
import { useNavigate } from "react-router-dom";

export default function Login(){
    const [errorMsg, setErrorMsg] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate=useNavigate();

    const[formData,setFormData] =useState({
        email:"",
        password:"",
    });

    const handleChange = (e) =>{
        const{name,value}=e.target;
        setFormData((prev)=>({...prev,[name]:value,}));
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMsg("");
    
        // Query your "User" table directly
        const { data, error } = await supabase
          .from("user")
          .select("*")
          .eq("email", formData.email)
          .single();
    
        if (error || !data) {
          setErrorMsg("User not found!");
        } else if (data.password !== formData.password) {
          // ⚠️ NOTE: This is plain-text password check (not secure).
          setErrorMsg("Invalid password!");
        } else {
          console.log("Logged in as:", data.name);
          localStorage.setItem("user",JSON.stringify({
            name:data.name,
            email:data.email,
            user_id:data.user_id,
          }));
          navigate("/Explore");
        }
    
        setLoading(false);
    }



    return(
        <div className="min-h-screen bg-gradient-to-r from-blue-200 to-blue-400 flex justify-center item-center">
            <div className="mt-20 mb-auto bg-white/40 max-w-sm w-full rounded-2xl px-8 py-10 border-dotted border-white border-5 ">
            <form onSubmit={handleSubmit}>
                <h1 className="font-bold text-2xl text-center"> Login Information </h1>
                <div className="mt-5">
                    <label className="block">Email</label>
                    <input type="email" value={formData.email} onChange={handleChange} name="email" className="mt-3 border-2 border-white bg-white w-full rounded-2xl"></input>
                </div>
                <div className="mt-5">
                    <label className="block">Password</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} className="mt-3 border-2 border-white bg-white w-full rounded-2xl"></input>
                </div>
                    {errorMsg && (
                        <p className="text-red-600 mt-3 text-center">{errorMsg}</p>
                    )}
                <button type="submit"  className="mt-6 w-full bg-white rounded-2xl px-2 py-2 hover:bg-blue-600 transition">{loading ? "Logging in..." : "Login"}</button>

            </form>
                
            </div>


        </div>
    )
}