import { useState, useEffect } from "react";

const lessons = [
  { question: "Which is A?", options: ["A","B","C"], answer: "A" },
  { question: "2 + 2 = ?", options: ["3","4","5"], answer: "4" }
];

const items = [
  { name:"Bow 🎀", price:10 },
  { name:"Hat 🧢", price:15 }
];

export default function App(){
  const [profiles,setProfiles]=useState([]);
  const [active,setActive]=useState(null);
  const [screen,setScreen]=useState("profiles");

  const [xp,setXp]=useState(0);
  const [coins,setCoins]=useState(0);
  const [lessonIndex,setLessonIndex]=useState(0);
  const [feedback,setFeedback]=useState("");

  const [avatar,setAvatar]=useState({h:"👩",f:"😊",o:"👗",a:"🎀"});

  const [q,setQ]=useState({a:1,b:1});
  const [ans,setAns]=useState("");
  const [verified,setVerified]=useState(false);

  useEffect(()=>{
    const saved=JSON.parse(localStorage.getItem("ultimateAll"));
    if(saved){
      setProfiles(saved.profiles||[]);
    }
    genQ();
  },[]);

  useEffect(()=>{
    localStorage.setItem("ultimateAll",JSON.stringify({profiles}));
  },[profiles]);

  function genQ(){
    setQ({a:Math.ceil(Math.random()*5),b:Math.ceil(Math.random()*5)});
  }

  function verify(){
    if(parseInt(ans)===q.a*q.b) setVerified(true);
  }

  function create(name){
    const p={name,coins:0,xp:0,avatar:{h:"👩",f:"😊",o:"👗",a:"🎀"}};
    setProfiles([...profiles,p]);
  }

  function update(p){
    setProfiles(profiles.map(x=>x.name===p.name?p:x));
    setActive(p);
  }

  function earn(){
    const p={...active};
    p.coins+=5;
    p.xp+=10;
    update(p);
  }

  function answer(opt){
    const l=lessons[lessonIndex%lessons.length];
    if(opt===l.answer){
      setFeedback("Yay!! Great job!! ✨💖");
      earn();
    } else {
      setFeedback("Try again 🌈");
    }
  }

  if(!verified){
    return (
      <div className="gate">
        <h2>{q.a} x {q.b} = ?</h2>
        <input onChange={e=>setAns(e.target.value)}/>
        <button onClick={verify}>Enter</button>
      </div>
    );
  }

  if(screen==="profiles"){
    return (
      <div className="screen">
        <h1>Pick Profile 👶</h1>
        {profiles.map(p=>(
          <div className="card" onClick={()=>{setActive(p);setScreen("home");}}>
            {p.name}
          </div>
        ))}
        <button onClick={()=>{let n=prompt("Name");create(n);}}>
          + Add
        </button>
      </div>
    );
  }

  if(!active) return null;

  return (
    <div className="app">
      <h1>{active.name}</h1>

      <div className="topbar">
        ⭐ {active.xp} | 💰 {active.coins}
      </div>

      {screen==="home" && (
        <>
          <div className="avatar">
            {active.avatar.h}{active.avatar.f}{active.avatar.o}{active.avatar.a}
          </div>

          <button onClick={()=>setScreen("path")}>Play 🛤️</button>
          <button onClick={()=>setScreen("avatar")}>Customize 👗</button>
          <button onClick={()=>setScreen("shop")}>Shop 🛍️</button>
        </>
      )}

      {screen==="path" && (
        <div className="path">
          {[1,2,3,4,5].map(n=>(
            <div key={n} className="node" onClick={()=>{setScreen("lesson");}}>
            </div>
          ))}
          <button onClick={()=>setScreen("home")}>Back</button>
        </div>
      )}

      {screen==="lesson" && (
        <div className="lesson">
          <h2>{lessons[lessonIndex%lessons.length].question}</h2>

          {lessons[lessonIndex%lessons.length].options.map(opt=>(
            <button className="option" onClick={()=>answer(opt)}>
              {opt}
            </button>
          ))}

          <div className="feedback">{feedback}</div>

          {feedback.includes("Yay") && (
            <button onClick={()=>{
              setLessonIndex(i=>i+1);
              setScreen("path");
            }}>
              Next ➡️
            </button>
          )}
        </div>
      )}

      {screen==="avatar" && (
        <div className="scroll">
          <button onClick={()=>update({...active,avatar:{...active.avatar,h:"👩‍🦰"}})}>Hair</button>
          <button onClick={()=>update({...active,avatar:{...active.avatar,f:"😎"}})}>Face</button>
          <button onClick={()=>update({...active,avatar:{...active.avatar,o:"🧥"}})}>Outfit</button>
          <button onClick={()=>update({...active,avatar:{...active.avatar,a:"🧢"}})}>Accessory</button>
          <button onClick={()=>setScreen("home")}>Done</button>
        </div>
      )}

      {screen==="shop" && (
        <div className="grid">
          {items.map(it=>(
            <div className="card">
              {it.name} - {it.price}
            </div>
          ))}
          <button onClick={()=>setScreen("home")}>Back</button>
        </div>
      )}
    </div>
  );
}
