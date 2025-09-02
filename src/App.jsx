import { Route, Routes } from "react-router-dom";
import Home from "./Home.jsx";
import Director from "./Directory.jsx";
import "./index.css"
import Logo from "./assets/logo.png";
import Signup from "./Signup.jsx";
import Login  from "./Login.jsx";
import { Explore } from "./Explore.jsx";
import MyLearning from "./MyLearning.jsx";


export default function App() {
  return (
    <>
      <div className="flex p-5 space-x-12 justify-center    ">
        <img  src= {Logo} ></img>
        <Director />
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Explore" element={<Explore />} />
        <Route path="/MyLearning" element={<MyLearning />} />


      </Routes>
    </>
  );
}




