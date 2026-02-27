"use client"
import React, { useState } from 'react';

const Guess = () => {

    const [randomIndex,setrandomindex]=useState(0);

    const colors = [
  { name: "Red", hex: "#FF0000" },
  { name: "Green", hex: "#00FF00" },
  { name: "Blue", hex: "#0000FF" },
  { name: "Yellow", hex: "#FFFF00" },
  { name: "Orange", hex: "#FFA500" },
  { name: "Purple", hex: "#800080" },
  { name: "Pink", hex: "#FFC0CB" },
  { name: "Cyan", hex: "#00FFFF" },
  { name: "Magenta", hex: "#FF00FF" },
  { name: "Lime", hex: "#00FF00" },
  { name: "Teal", hex: "#008080" },
  { name: "Indigo", hex: "#4B0082" },
  { name: "Violet", hex: "#EE82EE" },
  { name: "Brown", hex: "#A52A2A" },
  { name: "Gray", hex: "#808080" },
  { name: "Black", hex: "#000000" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Olive", hex: "#808000" },
  { name: "Maroon", hex: "#800000" },
  { name: "Navy", hex: "#000080" },
];

const colorchangerr =()=>{
    const index = Math.floor(Math.random() * colors.length);
    setrandomindex(index);
    // console.log("it's working")
}



const colorClass = "bg-blue-500";
    return (
  <div className="flex items-center justify-center min-h-screen">
    <section>
      <div 
        className="w-[400px] h-[400px]" 
        style={{ backgroundColor: colors[randomIndex].hex }}
      >
      </div>

      <button
      onClick={colorchangerr}
        className="
          mt-5
          block
          mx-auto
          px-6 py-3
          bg-blue-500
          text-white
          font-semibold
          rounded-lg
          shadow-lg
          hover:bg-blue-600
          active:scale-95
          transition-transform
          duration-200
        "
      >
        Change The Color
      </button>
    </section>
  </div>
);
};

export default Guess;