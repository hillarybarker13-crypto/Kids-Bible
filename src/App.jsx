
import { useState } from "react";

const lessons = [
  {
    verse:"God made everything ✨",
    q:"Who made the world?",
    options:["God","People","Animals"],
    answer:"God",
    reward:"🎀"
  },
  {
    verse:"Be kind 💖",
    q:"What should we be?",
    options:["Kind","Mean","Loud"],
    answer:"Kind",
    reward:"🧢"
  }
];

export default function App(){
  const [screen,setScreen]=useState("path");
  const [i,setI]=useState(0);
  const [feedback,setFeedback]=useState("");
  const [avatar,setAvatar]=useState(["😊"]);
  const [coins,setCoins]=useState(0);

  function playSound(url){
    new Audio(url).play();
  }

  function answer(opt){
    if(opt===lessons[i%lessons.length].answer){
      setFeedback("Yay!! ✨");
      setCoins(c=>c+5);
      setAvatar(a=>[...a,lessons[i%lessons.length].reward]);
      playSound("https://cdn.pixabay.com/audio/2022/03/15/audio_115b9b1d1c.mp3");
    } else {
      setFeedback("Try again 🌈");
      playSound("https://cdn.pixabay.com/audio/2022/03/15/audio_2b3f7e9c26.mp3");
    }
  }

  return(
    <div className="app">

      <div className="top">
        💰 {coins}
      </div>

      {screen==="path" && (
        <div className="path">
          {[1,2,3,4,5].map(n=>(
            <div key={n} className="node" onClick={()=>setScreen("lesson")}></div>
          ))}
        </div>
      )}

      {screen==="lesson" && (
        <div className="card">
          <h2>{lessons[i%lessons.length].verse}</h2>
          <p>{lessons[i%lessons.length].q}</p>

          {lessons[i%lessons.length].options.map(o=>(
            <button className="btn" onClick={()=>answer(o)}>{o}</button>
          ))}

          <div>{feedback}</div>

          {feedback.includes("Yay") && (
            <button className="next" onClick={()=>{
              setI(i+1);
              setScreen("path");
              setFeedback("");
            }}>Next</button>
          )}
        </div>
      )}

      <div className="avatar">
        {avatar.map(a=><span>{a}</span>)}
      </div>

    </div>
  );
}
