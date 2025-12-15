import React from "react";
import list from "../../public/list.json";
import Cards from "./Cards";
import { Link } from "react-router-dom";
function Course() {
  console.log(list);
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div className="mt-28 items-center justify-center text-center">
          <h1 className="text-2xl font-semibold md:text-4xl">
            We are really happy to have you{" "}
            <span className="text-purple-500">Here :)</span>
          </h1>
          <p className="mt-12">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eaque
            animi minus modi blanditiis molestias repellendus fuga, maxime totam
            quia veritatis officiis adipisci magnam quas aut harum atque
            expedita, amet unde ex maiores, nam nobis praesentium!
            Exercitationem, rerum consequuntur! Expedita, molestias labore
            voluptatem sequi distinctio impedit saepe, fugit explicabo tenetur
            nam cumque tempora sint amet perspiciatis laboriosam!
          </p>
          <Link to='/'>
            <button className="mt-6  bg-purple-500 text-white px-4 py-2 rounded-md hover:bg-purple-700 duration-300">
              Back
            </button>
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4">
          {list.map((item) => (
            <Cards item={item} key={item.id} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Course;
