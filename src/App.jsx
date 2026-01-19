import { useEffect, useState } from "react";
import Background from "./Components/Background/Background";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero"; // ✅ Important
import './App.css';

const App = () => {
  let heroData = [
  { text1: "Dive into", text2: "what you love", img: "/assets/img1.jpg" },
  { text1: "Discover", text2: "new adventures", img: "/assets/img2.jpg" },
  { text1: "Experience", text2: "the magic of learning", img: "/assets/img3.jpg" },
];

useEffect(()=>{
  setInterval(()=>{
    setHeroCount((count)=>{return count===2?0:count+1})
  },4000);
},[])

  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);

  return (
    <div className="app-container">
      <Background playStatus={playStatus} heroCount={heroCount} />
      <Navbar />
      <Hero
        setPlayStatus={setPlayStatus}
        heroData={heroData[heroCount]}
        heroCount={heroCount}
        setHeroCount={setHeroCount}
        playStatus={playStatus}
      />
    </div>
  );
};

export default App;
