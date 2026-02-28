"use client"
import React, { useState } from 'react';
import { useGuessstore } from './store';

const Guess = () => {

   

    let randomshot =[0,3,2,5];

    // const [randomIndex,setrandomindex]=useState(0);
     const randomind = useGuessstore((state) => state.randomindex);
     const setrandomind = useGuessstore((state) => state.setrandomindex);
    // const [options, setoptions] = useState(randomshot);
    const optionzust = useGuessstore((state)=> state.options);
    const setoptionzust = useGuessstore((state)=>state.setOptions);

    const scorezust = useGuessstore((state)=>state.score);
    const setscorezust = useGuessstore((state)=>state.setscore);
    // const [score, setscore] = useState(0);
    // const[count,setcount] = useState(1);
    const countzust = useGuessstore((state)=>state.count);
     const setcountzust = useGuessstore((state)=>state.setcount);
   

    function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));

    // swap
    [arr[i], arr[randomIndex]] = [arr[randomIndex], arr[i]];
  }
  return arr;
}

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
  { name: "Gray", hex: "#A4A3A5" },
  { name: "Olive", hex: "#808000" },
  { name: "Maroon", hex: "#800000" },
  { name: "Navy", hex: "#000080" },
];

const colorchangerr =(colorname,answer)=>{

    // console.log(colorname);
    // console.log(answer);

    setoptionzust([]);
   
   const numbers = Array.from({ length: 19 }, (_, i) => i + 1);

// shuffle
numbers.sort(() => Math.random() - 0.5);

// first 4 unique numbers
const randomFour = numbers.slice(0, 4);



// console.log(randomFour);
const indexnum= randomFour[0];
setrandomind(indexnum);

shuffleArray(randomFour);

setoptionzust(prev => [...prev, ...randomFour]);
// console.log(options);

// console.log(randomFour);


// console.log(typeof indexnum);

scorecounter(colorname,answer);





    // setrandomindex(index);
    // console.log("it's working")
}

const scorecounter=(colorname,answer)=>{
    console.log(colorname,answer);

     if(countzust==13){
        return;
    }
    setcountzust(prev=> prev+1);

   

    if(colorname==answer){
        setscorezust(prev=>prev+1);
    }
}

if (countzust == 13) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-500 via-indigo-600 to-purple-700">
      
      <div className="bg-white/10 backdrop-blur-lg p-12 rounded-3xl shadow-2xl text-center w-[450px] border border-white/20">
        
        <h1 className="text-4xl font-extrabold text-white leading-snug mb-6">
          You didn’t just guess… <br /> you felt the colors.
        </h1>

        <p className="text-2xl text-yellow-300 font-semibold mb-4">
          Your Score
        </p>

        <p className="text-5xl font-bold text-white mb-8">
          {scorezust} <span className="text-2xl font-medium">/ 12</span>
        </p>

           <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-xl shadow-lg transition-all duration-300 active:scale-95"
        >
          🔄 Play Again
        </button>

      </div>

    </div>
  );
}



const colorClass = "bg-blue-500";
    return (
  <div className="flex items-center justify-center min-h-screen">
    <section>
      <div 
        className="w-[400px] h-[400px] mb-5" 
        style={{ backgroundColor: colors[randomind].hex }}
      >
      </div>

      {/* <button
    //   onClick={colorchangerr}
        className="
          mt-5
          mb-5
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
        Next
      </button> */}
      {/* <p>{colors[randomIndex].name}</p> */}

      <div className='flex flex-col'>

              {
        optionzust?.map((opt,index)=>{
            return(
                <button key={index}
                 onClick={()=>colorchangerr(colors[randomind].name,colors[opt].name)}
                >
                         <div
 
  className="flex items-center p-4 mb-2 shadow-md rounded-lg bg-sky-600 hover:bg-black transition-colors duration-200 cursor-pointer relative font-bold"
>
  {/* Left: Option number */}
  <p className="font-bold text-lg text-gray-700">{index + 1}</p>

  {/* Center: Color name */}
  <p
    className="absolute left-1/2 transform -translate-x-1/2 text-lg font-medium text-amber-300"
    
  >
    {colors[opt]?.name}
  </p>
</div>
                    
                </button>
          
            )
        })
      }

      </div>

    
    
    </section>
  </div>
);
};

export default Guess;