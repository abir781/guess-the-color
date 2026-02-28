import { create } from "zustand";

export const useGuessstore= create((set)=>({
     
    randomindex: 3,
    options: [0,3,2,5],
    score:0,
    
    count:1,

    setrandomindex: (value)=> set({randomindex:value}),
    setOptions: (updater) =>
    set((state) => ({
      options: typeof updater === "function" ? updater(state.options) : updater
    })),
    setscore:(updater)=>
        set((state)=>({

            score:typeof updater==="function" ? updater(state.score):updater

        })),
    setcount: (updater) =>
  set((state) => ({
    count: typeof updater === "function" ? updater(state.count) : updater
  }))

}))