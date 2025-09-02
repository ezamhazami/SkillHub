import { Link } from "react-router-dom";
import { useEffect,useState } from "react";

export default function Director(){
    const [user,setUser]=useState(null);
  
    useEffect(()=>{
    const savedUser=localStorage.getItem("user");
    if(savedUser){setUser(JSON.parse(savedUser))}
    
    },[]);

    const handleLogout =()=>{
        localStorage.removeItem("user");
        setUser(null);
    }
    return(
        <nav className="flex space-x-6 ">
            <Link to="/">Home</Link>
            <Link to="/Explore">Explore</Link>
            <Link to="/MyLearning">MyLearning</Link>
            <div className="ml-180">
                {user ? (
                    <>
                        <span >Welcome back, {user.name}!</span>
                        <button onClick={handleLogout} className="ml-10 hover:bg-blue-600 transition border-1 rounded-lg px-3 py-1 ">Logout</button>
                </>            
                ) : (
                    <p></p>
                )}

            </div>
           

        </nav>
    )
}