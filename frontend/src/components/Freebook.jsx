import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from "./Cards";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";

function Freebook() {
  const [book,setBook]=useState([]);
    useEffect(()=>{
      const getBook=async()=>{
        try{
          const res= await axios.get("http://localhost:4001/book");
          console.log(res.data);
          setBook(res.data.filter((data)=>data.category==="Free"));
        }
        catch(error){
          console.log(error);
        }
      }
      getBook();
    },[])
  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div>
          <h1 className="font-semibold text-xl pb-2">Free Offered Courses</h1>
          <p>
            At Old Town Bookstore, we believe knowledge should be shared freely.
            We offer a curated collection of classic literature, rare old-town
            chronicles, and essential learning guides—along with a selection of
            free reading resources and introductory courses for curious minds.
            From timeless novels and poetry to beginner-friendly courses on
            literature, writing, and history, our space is designed to inspire
            learning, reflection, and a love for books across generations.
          </p>
        </div>

        <div className="slider-container ">
          <Slider {...settings} >
            {book.map((item) => (
              <Cards item={item} key={item.id}/>
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
}

export default Freebook;
