import { useState } from "react";
import "./App.css";
import Home from "./home/Home";
import Course from "./components/Course";
import { Routes, Route } from "react-router-dom";
import Courses from "./courses/Courses";
import Signup from "./components/Signup";
import Contact from "./contact/Contact";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
    <div className="dark:bg-slate-900 dark:text-white">
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/course" element={<Courses/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/contact' element={<Contact/>}/>
     </Routes>
     </div>
    </>
  );
}

export default App;
