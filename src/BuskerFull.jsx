import { db } from "./firebase"; // 아까 만든 설정파일 연결
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

import { useState, useEffect, useRef } from "react";
import {
  subscribePosts,
  addPost as fbAddPost,
  toggleLike as fbToggleLike,
  addRating as fbAddRating,
  addReport as fbAddReport,
  subscribeReports,
  signInAnon,
  onAuthChange,
} from "./firebase";

const savePost = async () => {
  try {
    await addDoc(collection(db, "posts"), {
      title: "첫 게시글!",
      content: "버스기사 커뮤니티 테스트입니다.",
      createdAt: serverTimestamp(),
    });
    alert("데이터가 Firebase에 저장되었습니다!");
  } catch (e) {
    console.error("에러 발생: ", e);
  }
};

const firebaseConfig = {
  apiKey: "AIzaSyBtFW5ssMOyunTY4dbZ8elyb6Rw2xQms6w",
  authDomain: "busker-542c1.firebaseapp.com",
  projectId: "busker-542c1",
  storageBucket: "busker-542c1.firebasestorage.app",
  messagingSenderId: "50967892233",
  appId: "1:50967892233:web:d4f2e6ea012edca728c3d8",
  measurementId: "G-6W1CV5NW4M"
};

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBtFW5ssMOyunTY4dbZ8elyb6Rw2xQms6w",
  authDomain: "busker-542c1.firebaseapp.com",
  projectId: "busker-542c1",
  storageBucket: "busker-542c1.firebasestorage.app",
  messagingSenderId: "50967892233",
  appId: "1:50967892233:web:d4f2e6ea012edca728c3d8",
  measurementId: "G-6W1CV5NW4M"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ─────────────────────────────────────────────────────────
// API 키 (나중에 여기 채우세요)
// ─────────────────────────────────────────────────────────
// const API_KEY = "8d8e0fa4-f262-49c6-b14e-0b3d46158fb2";
// eslint-disable-next-line no-unused-vars
const SEOUL_BUS_API_KEY = "";
// eslint-disable-next-line no-unused-vars
const KAKAO_KEY = "ba1d42508b72afe8f8ff767a30eb488d";

// ─────────────────────────────────────────────────────────
// 공통 CSS
// ─────────────────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Noto+Sans+KR:wght@400;500;700;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #F0F4F8; }

  @keyframes busRide {
    0%   { transform: translateX(-180px); }
    55%  { transform: translateX(calc(50vw - 60px)); }
    75%  { transform: translateX(calc(50vw - 60px)); }
    100% { transform: translateX(110vw); }
  }
  @keyframes roadScroll {
    0%   { background-position: 0 0; }
    100% { background-position: -200px 0; }
  }
  @keyframes busFloat {
    0%,100% { transform: translateY(0px); }
    50%      { transform: translateY(-5px); }
  }
  @keyframes wheelSpin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes exhaustPuff {
    0%   { opacity:.7; transform:translateX(0) scale(1); }
    100% { opacity:0;  transform:translateX(-28px) scale(2.2); }
  }
  @keyframes fadeInUp {
    from { opacity:0; transform:translateY(20px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes progressFill {
    0%   { width:0%; }
    100% { width:100%; }
  }
  @keyframes starTwinkle {
    0%,100% { opacity:.15; transform:scale(.8); }
    50%      { opacity:1;  transform:scale(1.3); }
  }
  @keyframes citySlide {
    0%   { transform:translateX(0); }
    100% { transform:translateX(-50%); }
  }
  @keyframes fadeOut {
    from { opacity:1; transform:scale(1); }
    to   { opacity:0; transform:scale(1.04); }
  }
  @keyframes fadeIn {
    from { opacity:0; transform:scale(.97); }
    to   { opacity:1; transform:scale(1); }
  }
  @keyframes glowPulse {
    0%,100% { text-shadow:0 0 20px rgba(46,204,113,.3); }
    50%      { text-shadow:0 0 40px rgba(46,204,113,.8),0 0 60px rgba(46,204,113,.3); }
  }
  @keyframes cardPop {
    0%   { opacity:0; transform:translateY(30px) scale(.95); }
    100% { opacity:1; transform:translateY(0) scale(1); }
  }
  @keyframes pulseRing {
    0%   { transform:scale(1);   opacity:.8; }
    100% { transform:scale(2.5); opacity:0; }
  }
  @keyframes spin {
    to { transform:rotate(360deg); }
  }
  @keyframes blinkRed {
    0%,100% { opacity:1; }
    50%      { opacity:.4; }
  }
  @keyframes slideUp {
    from { opacity:0; transform:translateY(16px); }
    to   { opacity:1; transform:translateY(0); }
  }

  .wheel-spin {
    animation: wheelSpin .38s linear infinite;
    transform-box: fill-box;
    transform-origin: center;
  }
  @keyframes cloudDrift {
    0%   { transform: translateX(-120px) scale(var(--s,1)); }
    100% { transform: translateX(110vw)  scale(var(--s,1)); }
  }
  @keyframes shootingStar {
    0%,100% { opacity:0; transform: rotate(-25deg) translateX(0); }
    10%,30% { opacity:1; transform: rotate(-25deg) translateX(80px); }
    40%      { opacity:0; transform: rotate(-25deg) translateX(160px); }
  }
  @keyframes cloudFloat {
    0%   { transform: translateX(-160px); }
    100% { transform: translateX(110vw); }
  }
  @keyframes sunRayPulse {
    0%,100% { opacity:.5; transform: translateX(-50%) rotate(var(--r,0deg)) translateY(44px) scaleY(1); }
    50%      { opacity:.9; transform: translateX(-50%) rotate(var(--r,0deg)) translateY(44px) scaleY(1.18); }
  }
  @keyframes sunGlow {
    0%,100% { box-shadow: 0 0 50px 18px rgba(255,200,0,.35), 0 0 100px 40px rgba(255,170,0,.15); }
    50%      { box-shadow: 0 0 70px 28px rgba(255,210,0,.5),  0 0 140px 60px rgba(255,180,0,.2); }
  }
`;

// ─────────────────────────────────────────────────────────
// 스플래시 — 버스 SVG
// ─────────────────────────────────────────────────────────
function BusSVG({ isDay }) {
  return (
    <svg width="130" height="68" viewBox="0 0 130 68" fill="none">
      <defs>
        <linearGradient id="bb" x1="10" y1="6" x2="10" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3EDA7F"/><stop offset="100%" stopColor="#27AE60"/>
        </linearGradient>
        <linearGradient id="bs" x1="10" y1="6" x2="10" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff" stopOpacity=".35"/><stop offset="100%" stopColor="#fff" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="wg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDay ? "#CBF0FF" : "#1A2F4A"}/><stop offset="100%" stopColor={isDay ? "#8ECFEF" : "#0D1F33"}/>
        </linearGradient>
        <filter id="bsh"><feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000" floodOpacity=".35"/></filter>
      </defs>
      <ellipse cx="65" cy="67" rx="52" ry="5" fill="#000" opacity=".25"/>
      <rect x="8" y="6" width="112" height="48" rx="11" fill="url(#bb)" filter="url(#bsh)"/>
      <rect x="8" y="6" width="112" height="48" rx="11" fill="url(#bs)"/>
      <rect x="12" y="6" width="104" height="7" rx="6" fill="#2ECC71" opacity=".5"/>
      <rect x="14" y="13" width="22" height="17" rx="5" fill="url(#wg)" opacity=".92"/>
      <rect x="42" y="13" width="22" height="17" rx="5" fill="url(#wg)" opacity=".92"/>
      <rect x="70" y="13" width="22" height="17" rx="5" fill="url(#wg)" opacity=".92"/>
      <rect x="99" y="12" width="17" height="20" rx="5" fill="url(#wg)" opacity=".88"/>
      <rect x="16" y="15" width="6" height="5" rx="2" fill="#fff" opacity=".4"/>
      <rect x="44" y="15" width="6" height="5" rx="2" fill="#fff" opacity=".4"/>
      <rect x="72" y="15" width="6" height="5" rx="2" fill="#fff" opacity=".4"/>
      <rect x="117" y="30" width="8" height="10" rx="3" fill={isDay ? "#DDD" : "#FFE566"}/>
      <rect x="116" y="42" width="10" height="8" rx="3" fill="#1E8449"/>
      <rect x="16" y="34" width="16" height="18" rx="4" fill="#1E8449" stroke="#17703E" strokeWidth="1"/>
      <circle cx="29" cy="43" r="2" fill="#fff" opacity=".5"/>
      <rect x="8" y="43" width="112" height="5" fill="#1E8449" opacity=".7"/>
      <rect x="46" y="35" width="56" height="12" rx="3" fill="#1A6B38" opacity=".6"/>
      <text x="74" y="45" textAnchor="middle" fill="#A9F5C5" fontSize="7.5" fontWeight="900" fontFamily="Arial Black" letterSpacing="2.5">BUSKER</text>
      <rect x="8" y="30" width="5" height="8" rx="2" fill="#E74C3C" opacity=".9"/>
      <g className="wheel-spin">
        <circle cx="30" cy="62" r="11" fill="#1A252F"/><circle cx="30" cy="62" r="7" fill="#253545"/>
        <circle cx="30" cy="62" r="3" fill="#95A5A6"/>
        <line x1="30" y1="55" x2="30" y2="69" stroke="#455A64" strokeWidth="2"/>
        <line x1="23" y1="62" x2="37" y2="62" stroke="#455A64" strokeWidth="2"/>
        <line x1="25" y1="57" x2="35" y2="67" stroke="#455A64" strokeWidth="1.5"/>
        <line x1="35" y1="57" x2="25" y2="67" stroke="#455A64" strokeWidth="1.5"/>
      </g>
      <g className="wheel-spin">
        <circle cx="96" cy="62" r="11" fill="#1A252F"/><circle cx="96" cy="62" r="7" fill="#253545"/>
        <circle cx="96" cy="62" r="3" fill="#95A5A6"/>
        <line x1="96" y1="55" x2="96" y2="69" stroke="#455A64" strokeWidth="2"/>
        <line x1="89" y1="62" x2="103" y2="62" stroke="#455A64" strokeWidth="2"/>
        <line x1="91" y1="57" x2="101" y2="67" stroke="#455A64" strokeWidth="1.5"/>
        <line x1="101" y1="57" x2="91" y2="67" stroke="#455A64" strokeWidth="1.5"/>
      </g>
    </svg>
  );
}

// ── 낮 배경: 태양 + 구름
function DayBackground() {
  const rays = Array.from({length:16}, (_,i) => i);
  return (
    <>
      {/* 태양 광선 */}
      {rays.map(i => {
        const angle = i * (360/16);
        return (
          <div key={i} style={{
            position:"absolute", top:"18%", left:"50%",
            width:2, height:55,
            background:"linear-gradient(to bottom, rgba(255,210,0,.7), transparent)",
            transformOrigin:"50% 0%",
            transform:`translateX(-50%) rotate(${angle}deg) translateY(44px)`,
            animation:`sunRayPulse 3s ease-in-out ${(i*0.12).toFixed(2)}s infinite`,
            borderRadius:99,
          }}/>
        );
      })}
      {/* 태양 본체 */}
      <div style={{
        position:"absolute", top:"18%", left:"50%",
        transform:"translate(-50%,-50%)",
        width:86, height:86, borderRadius:"50%",
        background:"radial-gradient(circle at 38% 38%, #FFF9C4, #FFD600 55%, #FFA000)",
        animation:"sunGlow 3s ease-in-out infinite",
      }}/>
      {/* 구름 1 */}
      <div style={{position:"absolute",top:"13%",left:"-10%",animation:"cloudFloat 20s linear 0s infinite"}}>
        <svg width="150" height="70" viewBox="0 0 150 70"><ellipse cx="65" cy="52" rx="50" ry="26" fill="#fff" opacity=".96"/><ellipse cx="46" cy="43" rx="34" ry="24" fill="#fff" opacity=".96"/><ellipse cx="90" cy="46" rx="30" ry="20" fill="#fff" opacity=".95"/><ellipse cx="112" cy="54" rx="24" ry="16" fill="#fff" opacity=".9"/></svg>
      </div>
      {/* 구름 2 */}
      <div style={{position:"absolute",top:"6%",left:"-18%",animation:"cloudFloat 30s linear 8s infinite",opacity:.88}}>
        <svg width="110" height="56" viewBox="0 0 110 56"><ellipse cx="48" cy="42" rx="38" ry="20" fill="#fff"/><ellipse cx="34" cy="35" rx="26" ry="18" fill="#fff"/><ellipse cx="70" cy="37" rx="24" ry="16" fill="#fff"/></svg>
      </div>
      {/* 구름 3 */}
      <div style={{position:"absolute",top:"28%",left:"-12%",animation:"cloudFloat 38s linear 15s infinite",opacity:.75}}>
        <svg width="95" height="48" viewBox="0 0 95 48"><ellipse cx="42" cy="36" rx="32" ry="16" fill="#fff"/><ellipse cx="28" cy="30" rx="22" ry="15" fill="#fff"/><ellipse cx="62" cy="32" rx="20" ry="13" fill="#fff"/></svg>
      </div>
      {/* 구름 4 (작은 것) */}
      <div style={{position:"absolute",top:"38%",left:"-6%",animation:"cloudFloat 24s linear 4s infinite",opacity:.6}}>
        <svg width="70" height="36" viewBox="0 0 70 36"><ellipse cx="30" cy="26" rx="24" ry="12" fill="#fff"/><ellipse cx="20" cy="22" rx="16" ry="11" fill="#fff"/><ellipse cx="46" cy="23" rx="14" ry="9" fill="#fff"/></svg>
      </div>
    </>
  );
}

// ── 밤 배경: 별 + 은하수 + 달 + 별똥별
const NIGHT_STARS = Array.from({length:80},(_,i)=>({
  id:i,
  left:`${Math.random()*100}%`,
  top:`${Math.random()*68}%`,
  delay:`${(Math.random()*5).toFixed(2)}s`,
  dur:`${(1.5+Math.random()*3).toFixed(2)}s`,
  size: Math.random()>.85 ? 3.2 : Math.random()>.6 ? 2 : 1.2,
  gold: Math.random()>.88,
}));
const MILKY = Array.from({length:150},(_,i)=>({
  id:i,
  left:`${10+Math.random()*80}%`,
  top:`${5+Math.random()*60}%`,
  size: Math.random()>.92 ? 1.8 : 1,
  op: (Math.random()*.5+.08).toFixed(2),
  delay:`${(Math.random()*6).toFixed(2)}s`,
}));

function NightBackground() {
  return (
    <>
      {/* 은하수 글로우 */}
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 65% 35% at 58% 32%, rgba(90,110,200,.13) 0%, transparent 70%)",pointerEvents:"none"}}/>
      {/* 은하수 먼지 */}
      {MILKY.map(s=>(
        <div key={`m${s.id}`} style={{position:"absolute",left:s.left,top:s.top,width:s.size,height:s.size,borderRadius:"50%",background:"#fff",opacity:s.op,animation:`starTwinkle ${3+Math.random()*3}s ease-in-out ${s.delay} infinite`}}/>
      ))}
      {/* 별 */}
      {NIGHT_STARS.map(s=>(
        <div key={s.id} style={{
          position:"absolute",left:s.left,top:s.top,
          width:s.size,height:s.size,borderRadius:"50%",
          background: s.gold ? "#FFE57A" : "#fff",
          boxShadow: s.size>2.5 ? `0 0 ${s.size*2.5}px ${s.gold?"rgba(255,229,102,.9)":"rgba(255,255,255,.8)"}` : undefined,
          animation:`starTwinkle ${s.dur} ease-in-out ${s.delay} infinite`,
        }}/>
      ))}
      {/* 달 */}
      <div style={{position:"absolute",top:"10%",left:"70%"}}>
        <div style={{width:58,height:58,borderRadius:"50%",background:"radial-gradient(circle at 38% 38%,#FFFDE7,#FFF9C4 50%,#F5DEB3)",boxShadow:"0 0 28px rgba(255,245,180,.7), 0 0 60px rgba(255,230,100,.2)",animation:"glowPulse 4s ease-in-out infinite"}}/>
        <div style={{position:"absolute",top:13,left:9,width:11,height:11,borderRadius:"50%",background:"rgba(0,0,0,.07)"}}/>
        <div style={{position:"absolute",top:28,left:31,width:8,height:8,borderRadius:"50%",background:"rgba(0,0,0,.06)"}}/>
        <div style={{position:"absolute",top:20,left:22,width:5,height:5,borderRadius:"50%",background:"rgba(0,0,0,.05)"}}/>
      </div>
      {/* 별똥별 */}
      <div style={{position:"absolute",top:"7%",left:"15%",width:90,height:2,borderRadius:99,background:"linear-gradient(to right,transparent,rgba(255,255,255,.95),transparent)",transform:"rotate(-28deg)",animation:"shootingStar 5s ease-in-out 1.8s infinite"}}/>
      <div style={{position:"absolute",top:"20%",left:"50%",width:65,height:1.5,borderRadius:99,background:"linear-gradient(to right,transparent,rgba(255,240,150,.9),transparent)",transform:"rotate(-22deg)",animation:"shootingStar 5s ease-in-out 3.5s infinite"}}/>
    </>
  );
}

function CitySkyline({ isDay }) {
  const b = [[0,50,28,70],[32,25,22,95],[58,55,32,65],[94,18,24,102],[122,38,38,82],[164,12,26,108],[194,42,24,78],[222,28,32,92],[258,52,28,68],[290,22,22,98],[316,40,36,80],[356,10,28,110],[388,32,28,88],[420,50,22,70],[446,20,32,100],[482,38,26,82],[512,24,20,96],[536,48,36,72],[576,14,28,106],[608,36,24,84],[636,50,22,70],[662,22,38,98],[704,36,26,84],[734,18,16,102],[754,42,24,78],[782,10,18,110]];
  return (
    <svg width="800" height="130" viewBox="0 0 800 130" fill="none">
      {b.map(([x,y,w,h],i) => <rect key={i} x={x} y={y} width={w} height={h} fill={isDay ? "#C5D8E8" : "#fff"}/>)}
      {b.filter((_,i)=>i%3===0).map(([x,y],i) => (
        <rect key={`w${i}`} x={x+4} y={y+8} width={6} height={6} fill={isDay ? "rgba(80,140,200,.5)" : "#FFE566"} opacity=".8"/>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────
// 스플래시
// ─────────────────────────────────────────────────────────
function Splash({ onDone }) {
  const [fading, setFading] = useState(false);
  const hour = new Date().getHours();
  const isDay = hour >= 6 && hour < 19;

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 4000);
    const t2 = setTimeout(() => onDone(), 4650);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);

  const bg = isDay
    ? "linear-gradient(180deg,#5BB8F5 0%,#87CEEB 30%,#B8E4F9 60%,#D9F0FF 100%)"
    : "linear-gradient(180deg,#020810 0%,#060D18 40%,#0B1D2E 70%,#0F2640 100%)";

  return (
    <div style={{
      position:"fixed", inset:0, zIndex:9999, overflow:"hidden",
      background: bg,
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      animation: fading ? "fadeOut .65s ease forwards" : "none",
    }}>
      {/* 낮/밤 배경 요소 */}
      {isDay ? <DayBackground/> : <NightBackground/>}

      {/* 도시 실루엣 */}
      <div style={{position:"absolute",bottom:108,width:"200%",display:"flex",animation:"citySlide 14s linear infinite",opacity:isDay?.14:.12}}>
        <CitySkyline isDay={isDay}/><CitySkyline isDay={isDay}/>
      </div>

      {/* 도로 */}
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:108,background:isDay?"#7A6A50":"#111E2B",borderTop:`3px solid ${isDay?"#6B5C44":"#1A2E40"}`}}>
        <div style={{position:"absolute",top:40,left:0,right:0,height:8,background:"repeating-linear-gradient(to right,#F5C518 0,#F5C518 44px,transparent 44px,transparent 90px)",animation:"roadScroll .45s linear infinite",opacity:.8}}/>
        <div style={{position:"absolute",bottom:0,left:0,right:0,height:20,background:isDay?"#5A7A3D":"#1E3045",borderTop:`2px solid ${isDay?"#4A6A2D":"#253A50"}`}}/>
      </div>

      {/* 버스 */}
      <div style={{position:"absolute",bottom:58,animation:"busRide 3.4s cubic-bezier(.33,1,.68,1) forwards"}}>
        <div style={{position:"absolute",left:-4,top:22}}>
          {[0,1,2].map(i=><div key={i} style={{position:"absolute",width:14,height:14,background:"rgba(200,220,200,.3)",borderRadius:"50%",animation:`exhaustPuff .75s ease-out ${i*.25}s infinite`,top:i*9,left:i%2===1?-4:2}}/>)}
        </div>
        <div style={{animation:"busFloat .5s ease-in-out infinite"}}><BusSVG isDay={isDay}/></div>
      </div>

      {/* 로고 */}
      <div style={{position:"absolute",bottom:200,textAlign:"center",animation:"fadeInUp .9s ease 1.9s both"}}>
        <div style={{fontFamily:"'Black Han Sans',sans-serif",fontSize:52,color:isDay?"#1A3A2A":"#fff",letterSpacing:4,animation:"glowPulse 2.5s ease 2.8s infinite",textShadow:isDay?"0 2px 16px rgba(255,255,255,.6)":undefined}}>
          버스커<span style={{color:"#2ECC71"}}>.</span>
        </div>
        <div style={{fontSize:12,color:isDay?"#1A6B38":"#4DB87A",letterSpacing:5,marginTop:8,fontWeight:700}}>BUS COMMUNITY</div>
      </div>

      {/* 프로그레스 바 */}
      <div style={{position:"absolute",bottom:44,width:220,animation:"fadeInUp .6s ease 2.1s both"}}>
        <div style={{width:"100%",height:4,background:isDay?"rgba(0,0,0,.12)":"rgba(255,255,255,.08)",borderRadius:99,overflow:"hidden"}}>
          <div style={{height:"100%",background:"linear-gradient(to right,#27AE60,#2ECC71,#58D68D)",borderRadius:99,animation:"progressFill 1.6s cubic-bezier(.4,0,.2,1) 2.1s both"}}/>
        </div>
        <div style={{textAlign:"center",fontSize:11,color:isDay?"rgba(0,0,0,.3)":"rgba(255,255,255,.3)",marginTop:10,letterSpacing:2}}>출발합니다 🚌</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 역할 선택 화면
// ─────────────────────────────────────────────────────────
function RoleSelect({ onSelect }) {
  return (
    <div style={{
      minHeight:"100vh", background:"linear-gradient(160deg,#0B1D2E 0%,#0F3460 100%)",
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      padding:32, animation:"fadeIn .5s ease",
    }}>
      <div style={{marginBottom:8,fontSize:40}}>🚌</div>
      <div style={{fontFamily:"'Black Han Sans',sans-serif",fontSize:36,color:"#fff",letterSpacing:3,marginBottom:6}}>
        버스커<span style={{color:"#2ECC71"}}>.</span>
      </div>
      <div style={{fontSize:13,color:"#8892A4",letterSpacing:2,marginBottom:48}}>누구로 시작할까요?</div>

      {/* 기사 버튼 */}
      <button
        onClick={() => onSelect("driver")}
        style={{
          width:"100%", maxWidth:340, padding:"28px 24px", marginBottom:16,
          background:"linear-gradient(135deg,#1A1A2E,#0F3460)",
          border:"2px solid rgba(46,204,113,.3)", borderRadius:20,
          cursor:"pointer", textAlign:"left", animation:"cardPop .5s ease .1s both",
          transition:"transform .2s, box-shadow .2s",
          boxShadow:"0 8px 32px rgba(0,0,0,.4)",
        }}
        onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 16px 40px rgba(0,0,0,.5)";}}
        onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,.4)";}}
      >
        <div style={{display:"flex",alignItems:"center",gap:16}}>
          <div style={{width:60,height:60,background:"rgba(46,204,113,.15)",borderRadius:16,display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,border:"2px solid rgba(46,204,113,.3)"}}>🧑‍✈️</div>
          <div>
            <div style={{color:"#fff",fontWeight:900,fontSize:20,marginBottom:4}}>버스 기사님</div>
            <div style={{color:"#8892A4",fontSize:13,lineHeight:1.5}}>커뮤니티 · 노선 · 일정 · 익명 제보</div>
          </div>
          <div style={{marginLeft:"auto",color:"#2ECC71",fontSize:22}}>→</div>
        </div>
        <div style={{marginTop:16,display:"flex",gap:8,flexWrap:"wrap"}}>
          {["수다방","노선공유","근무일정","익명제보"].map(t=>(
            <span key={t} style={{background:"rgba(46,204,113,.1)",color:"#2ECC71",fontSize:11,padding:"3px 10px",borderRadius:20,fontWeight:700}}>{t}</span>
          ))}
        </div>
      </button>

      {/* 승객 버튼 */}
      <button
        onClick={() => onSelect("passenger")}
        style={{
          width:"100%", maxWidth:340, padding:"28px 24px",
          background:"linear-gradient(135deg,#1A1A2E,#16213E)",
          border:"2px solid rgba(233,69,96,.3)", borderRadius:20,
          cursor:"pointer", textAlign:"left", animation:"cardPop .5s ease .2s both",
          transition:"transform .2s, box-shadow .2s",
          boxShadow:"0 8px 32px rgba(0,0,0,.4)",
        }}
        onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 16px 40px rgba(0,0,0,.5)";}}
        onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,.4)";}}
      >
        <div style={{display:"flex",alignItems:"center",gap:16}}>
          <div style={{width:60,height:60,background:"rgba(233,69,96,.12)",borderRadius:16,display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,border:"2px solid rgba(233,69,96,.3)"}}>🧍</div>
          <div>
            <div style={{color:"#fff",fontWeight:900,fontSize:20,marginBottom:4}}>승객</div>
            <div style={{color:"#8892A4",fontSize:13,lineHeight:1.5}}>위치 기반 버스 검색 · 실시간 도착 정보</div>
          </div>
          <div style={{marginLeft:"auto",color:"#E94560",fontSize:22}}>→</div>
        </div>
        <div style={{marginTop:16,display:"flex",gap:8,flexWrap:"wrap"}}>
          {["내위치검색","도착예정","혼잡도","노선안내"].map(t=>(
            <span key={t} style={{background:"rgba(233,69,96,.1)",color:"#E94560",fontSize:11,padding:"3px 10px",borderRadius:20,fontWeight:700}}>{t}</span>
          ))}
        </div>
      </button>

      {/* 구직 버튼 */}
      <button
        onClick={() => onSelect("jobs")}
        style={{
          width:"100%", maxWidth:340, padding:"20px 24px", marginTop:16,
          background:"linear-gradient(135deg,#1A1A2E,#1A2A1A)",
          border:"2px solid rgba(245,166,35,.3)", borderRadius:20,
          cursor:"pointer", textAlign:"left", animation:"cardPop .5s ease .3s both",
          transition:"transform .2s, box-shadow .2s",
          boxShadow:"0 8px 32px rgba(0,0,0,.4)",
        }}
        onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 16px 40px rgba(0,0,0,.5)";}}
        onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,.4)";}}
      >
        <div style={{display:"flex",alignItems:"center",gap:16}}>
          <div style={{width:50,height:50,background:"rgba(245,166,35,.12)",borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,border:"2px solid rgba(245,166,35,.3)"}}>💼</div>
          <div>
            <div style={{color:"#fff",fontWeight:900,fontSize:18,marginBottom:3}}>버스 기사 취업 정보</div>
            <div style={{color:"#8892A4",fontSize:12,lineHeight:1.5}}>워크넷 · 사람인 · 잡코리아 채용공고</div>
          </div>
          <div style={{marginLeft:"auto",color:"#F5A623",fontSize:22}}>→</div>
        </div>
      </button>

      <div style={{marginTop:28,fontSize:11,color:"rgba(255,255,255,.2)",letterSpacing:1}}>BUSKER v1.0 · 서울 버스 커뮤니티</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 🔑 소셜 로그인 키 (나중에 여기 채우세요)
// ─────────────────────────────────────────────────────────
const GOOGLE_CLIENT_ID  = ""; // Google Cloud Console
const KAKAO_JS_KEY      = ""; // 카카오 개발자센터
const NAVER_CLIENT_ID   = ""; // 네이버 개발자센터

// ─────────────────────────────────────────────────────────
// 기사님 로그인 화면
// ─────────────────────────────────────────────────────────
function DriverLogin({ onBack, onLogin }) {
  const [step, setStep] = useState("method"); // method | profile | loading
  const [provider, setProvider] = useState(null);
  const [mockName, setMockName] = useState("");
  const [error, setError] = useState("");

  // 실제 소셜 로그인 함수들 (키 등록 후 주석 해제)
  const loginWithGoogle = () => {
    if (!GOOGLE_CLIENT_ID) { mockLogin("google"); return; }
    // window.google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: handleGoogleResponse });
    // window.google.accounts.id.prompt();
  };
  const loginWithKakao = () => {
    if (!KAKAO_JS_KEY) { mockLogin("kakao"); return; }
    // Kakao.Auth.login({ success: (authObj) => { ... }, fail: console.error });
  };
  const loginWithNaver = () => {
    if (!NAVER_CLIENT_ID) { mockLogin("naver"); return; }
    // const naverLogin = new naver.LoginWithNaverId({ ... });
    // naverLogin.init();
  };

  // 키 없을 때 목업 로그인
  const mockLogin = (prov) => {
    setProvider(prov);
    setStep("profile");
  };

  const handleConfirm = () => {
    if (!mockName.trim()) { setError("닉네임을 입력해주세요."); return; }
    setStep("loading");
    setTimeout(() => {
      onLogin({
        name: mockName,
        provider,
        avatar: provider === "kakao" ? "🟡" : provider === "naver" ? "🟢" : "🔵",
      });
    }, 1200);
  };

  const providerInfo = {
    google: { label: "구글", color: "#fff", bg: "#fff", border: "#E2E8F0", textColor: "#333", icon: (
      <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
    )},
    kakao: { label: "카카오", color: "#181600", bg: "#FEE500", border: "#FEE500", textColor: "#181600", icon: (
      <svg width="20" height="20" viewBox="0 0 40 40"><path fill="#181600" d="M20 4C11.163 4 4 9.82 4 17c0 4.637 2.913 8.72 7.324 11.12L9.5 34.5l7.02-4.63C17.65 30.28 18.81 30.4 20 30.4c8.837 0 16-5.82 16-13.4S28.837 4 20 4z"/></svg>
    )},
    naver: { label: "네이버", color: "#fff", bg: "#03C75A", border: "#03C75A", textColor: "#fff", icon: (
      <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#fff" d="M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727z"/></svg>
    )},
  };

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(160deg,#0B1D2E 0%,#0F3460 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:32,animation:"fadeIn .4s ease"}}>

      {/* 로딩 */}
      {step === "loading" && (
        <div style={{textAlign:"center"}}>
          <div style={{width:52,height:52,border:"4px solid rgba(255,255,255,.1)",borderTopColor:"#2ECC71",borderRadius:"50%",animation:"spin .8s linear infinite",margin:"0 auto 20px"}}/>
          <div style={{color:"#fff",fontWeight:700,fontSize:16}}>로그인 중...</div>
          <div style={{color:"#8892A4",fontSize:13,marginTop:6}}>잠시만 기다려주세요</div>
        </div>
      )}

      {/* 닉네임 입력 (목업용) */}
      {step === "profile" && (
        <div style={{width:"100%",maxWidth:340,animation:"fadeIn .3s ease"}}>
          <button onClick={()=>setStep("method")} style={{background:"rgba(255,255,255,.1)",border:"none",borderRadius:8,color:"#fff",padding:"6px 12px",cursor:"pointer",fontSize:13,marginBottom:24}}>← 뒤로</button>
          <div style={{textAlign:"center",marginBottom:32}}>
            <div style={{fontSize:48,marginBottom:12}}>{provider==="kakao"?"🟡":provider==="naver"?"🟢":"🔵"}</div>
            <div style={{color:"#fff",fontWeight:900,fontSize:20,marginBottom:6}}>{providerInfo[provider]?.label} 계정으로 가입</div>
            <div style={{color:"#8892A4",fontSize:13}}>커뮤니티에서 사용할 닉네임을 정해주세요</div>
          </div>
          <input
            value={mockName}
            onChange={e=>{setMockName(e.target.value);setError("");}}
            placeholder="닉네임 (예: 서울23번기사)"
            maxLength={12}
            style={{width:"100%",padding:"14px 16px",border:`2px solid ${error?"#E94560":"rgba(255,255,255,.15)"}`,borderRadius:14,background:"rgba(255,255,255,.08)",color:"#fff",fontFamily:"inherit",fontSize:15,outline:"none",marginBottom:4}}
          />
          {error && <div style={{color:"#E94560",fontSize:12,marginBottom:8,paddingLeft:4}}>{error}</div>}
          <div style={{color:"#8892A4",fontSize:11,marginBottom:20,paddingLeft:4}}>{mockName.length}/12자</div>
          <button onClick={handleConfirm} style={{width:"100%",padding:"15px",borderRadius:14,border:"none",background:"linear-gradient(135deg,#27AE60,#2ECC71)",color:"#fff",fontFamily:"inherit",fontSize:16,fontWeight:900,cursor:"pointer",boxShadow:"0 4px 20px rgba(46,204,113,.4)"}}>
            버스커 시작하기 🚌
          </button>
        </div>
      )}

      {/* 로그인 방법 선택 */}
      {step === "method" && (
        <div style={{width:"100%",maxWidth:340,animation:"fadeIn .3s ease"}}>
          <button onClick={onBack} style={{background:"rgba(255,255,255,.1)",border:"none",borderRadius:8,color:"#fff",padding:"6px 12px",cursor:"pointer",fontSize:13,marginBottom:28}}>← 뒤로</button>

          <div style={{textAlign:"center",marginBottom:36}}>
            <div style={{width:72,height:72,background:"rgba(46,204,113,.15)",borderRadius:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,margin:"0 auto 16px",border:"2px solid rgba(46,204,113,.3)"}}>🧑‍✈️</div>
            <div style={{fontFamily:"'Black Han Sans',sans-serif",color:"#fff",fontSize:26,letterSpacing:2,marginBottom:6}}>기사님 로그인</div>
            <div style={{color:"#8892A4",fontSize:13,lineHeight:1.6}}>소셜 계정으로 간편하게 가입하고<br/>커뮤니티에 참여하세요</div>
          </div>

          {/* 소셜 버튼들 */}
          <div style={{display:"flex",flexDirection:"column",gap:12,marginBottom:28}}>
            {[
              { key:"google",  label:"구글로 계속하기",  fn: loginWithGoogle },
              { key:"kakao",   label:"카카오로 계속하기", fn: loginWithKakao },
              { key:"naver",   label:"네이버로 계속하기", fn: loginWithNaver },
            ].map(({key,label,fn},i)=>{
              const p = providerInfo[key];
              return (
                <button
                  key={key}
                  onClick={fn}
                  style={{
                    width:"100%", padding:"15px 20px",
                    background: p.bg, border: `2px solid ${p.border}`,
                    borderRadius:14, cursor:"pointer",
                    display:"flex", alignItems:"center", gap:14,
                    fontFamily:"inherit", fontSize:15, fontWeight:700,
                    color: p.textColor,
                    boxShadow:"0 4px 16px rgba(0,0,0,.2)",
                    transition:"transform .15s, box-shadow .15s",
                    animation:`cardPop .4s ease ${i*.1}s both`,
                  }}
                  onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,.3)";}}
                  onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 4px 16px rgba(0,0,0,.2)";}}
                >
                  <div style={{width:24,height:24,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{p.icon}</div>
                  <span style={{flex:1,textAlign:"center"}}>{label}</span>
                </button>
              );
            })}
          </div>

          <div style={{textAlign:"center",padding:"16px",background:"rgba(255,255,255,.05)",borderRadius:12,border:"1px solid rgba(255,255,255,.08)"}}>
            <div style={{color:"#8892A4",fontSize:11,lineHeight:1.7}}>
              ⚠️ 현재 <strong style={{color:"#FFC107"}}>UI 미리보기</strong> 상태예요.<br/>
              실제 로그인은 각 플랫폼 앱 키 등록 후 활성화돼요.
            </div>
          </div>

          <div style={{marginTop:20,textAlign:"center",fontSize:11,color:"rgba(255,255,255,.2)",lineHeight:1.8}}>
            로그인 시 <span style={{color:"rgba(255,255,255,.4)"}}>서비스 이용약관</span> 및<br/>
            <span style={{color:"rgba(255,255,255,.4)"}}>개인정보처리방침</span>에 동의하게 됩니다.
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 구직 데이터 (API 키 연동 전 목업)
// ─────────────────────────────────────────────────────────
const JOB_LIST = [
  {
    id:1, company:"서울 한성버스",  region:"서울", district:"은평구",
    title:"시내버스 기사 모집 (정규직)", career:"경력 1년 이상",
    salary:"월 320~380만원", salaryType:"월급",
    welfare:["4대보험","퇴직금","명절상여금","식대제공","제복지급","정기건강검진"],
    deadline:"2026-03-31", posted:"3일 전", urgent:true,
    desc:"서울 시내버스 운전 기사를 모집합니다. 대형 1종 면허 소지자 우대.",
    license:"대형 1종 보통 이상", shift:"격일제",
    source:"워크넷", url:"https://www.work.go.kr",
  },
  {
    id:2, company:"경기 대원버스",  region:"경기", district:"수원시",
    title:"버스 운전기사 신입 채용", career:"신입 가능",
    salary:"월 280~340만원", salaryType:"월급",
    welfare:["4대보험","퇴직금","주택자금대출","자녀학자금","사내식당","장기근속포상"],
    deadline:"2026-04-15", posted:"1일 전", urgent:false,
    desc:"수원 권역 시내버스 신입 기사를 채용합니다. 입사 후 자격 취득 지원 가능.",
    license:"대형 1종 보통 (입사 후 취득 지원)", shift:"주간/야간 선택",
    source:"사람인", url:"https://www.saramin.co.kr",
  },
  {
    id:3, company:"부산 태화버스", region:"부산", district:"해운대구",
    title:"시내버스 기사 경력직 우대", career:"경력 3년 이상",
    salary:"월 360~420만원", salaryType:"월급",
    welfare:["4대보험","퇴직금","성과급","콘도이용","동호회지원","유류비지원"],
    deadline:"2026-04-05", posted:"오늘", urgent:true,
    desc:"해운대·센텀 노선 경력 기사를 모집합니다. 무사고 경력자 우대.",
    license:"대형 1종 보통 이상", shift:"격일제",
    source:"워크넷", url:"https://www.work.go.kr",
  },
  {
    id:4, company:"인천 선진버스", region:"인천", district:"남동구",
    title:"광역버스 기사 모집", career:"경력 2년 이상",
    salary:"월 340~400만원", salaryType:"월급",
    welfare:["4대보험","퇴직금","명절상여금","경조사지원","단체보험","건강검진"],
    deadline:"2026-04-20", posted:"5일 전", urgent:false,
    desc:"인천~서울 광역버스 노선 운행 기사를 모집합니다. 광역면허 소지자 우대.",
    license:"대형 1종 보통 이상", shift:"주간제",
    source:"잡코리아", url:"https://www.jobkorea.co.kr",
  },
  {
    id:5, company:"대전 한밭버스", region:"대전", district:"유성구",
    title:"마을버스 기사 (파트타임 가능)", career:"신입 가능",
    salary:"시급 13,500원~", salaryType:"시급",
    welfare:["4대보험","퇴직금","교통비지원","식대제공"],
    deadline:"2026-03-28", posted:"2일 전", urgent:true,
    desc:"유성구 마을버스 기사를 모집합니다. 파트타임·풀타임 모두 가능.",
    license:"1종 보통 이상", shift:"자유 선택",
    source:"워크넷", url:"https://www.work.go.kr",
  },
  {
    id:6, company:"경기 KD운송그룹", region:"경기", district:"성남시",
    title:"직행좌석버스 기사 정규직", career:"경력 2년 이상",
    salary:"월 380~450만원", salaryType:"월급",
    welfare:["4대보험","퇴직금","성과급","사택제공","자녀학자금","의료비지원","장기근속포상"],
    deadline:"2026-04-30", posted:"오늘", urgent:false,
    desc:"성남~서울 직행좌석버스 정규직 기사를 채용합니다. 복리후생 업계 최고 수준.",
    license:"대형 1종 보통 이상", shift:"격일제",
    source:"사람인", url:"https://www.saramin.co.kr",
  },
];

const REGIONS = ["전체","서울","경기","부산","인천","대전","대구","광주"];
const CAREER_OPTS = ["전체","신입 가능","경력 1년+","경력 2년+","경력 3년+"];
const SOURCE_COLORS = { 워크넷:{bg:"#E3F2FD",text:"#1565C0"}, 사람인:{bg:"#FCE4EC",text:"#C62828"}, 잡코리아:{bg:"#E8F5E9",text:"#2E7D32"} };
const WELFARE_ICONS = { "4대보험":"🛡️", 퇴직금:"💰", 명절상여금:"🎁", 식대제공:"🍱", 제복지급:"👔", 정기건강검진:"🏥", 주택자금대출:"🏠", 자녀학자금:"📚", 사내식당:"🍽️", 장기근속포상:"🏆", 성과급:"💵", 콘도이용:"🏖️", 동호회지원:"⚽", 유류비지원:"⛽", 경조사지원:"💐", 단체보험:"📋", 건강검진:"💊", 교통비지원:"🚌", 의료비지원:"🏨", 사택제공:"🏡" };

// ─────────────────────────────────────────────────────────
// 구직 게시판
// ─────────────────────────────────────────────────────────
function JobBoard({ onBack }) {
  const [region, setRegion] = useState("전체");
  const [career, setCareer] = useState("전체");
  const [selected, setSelected] = useState(null);
  const [applied, setApplied] = useState([]);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applyTarget, setApplyTarget] = useState(null);

  const filtered = JOB_LIST.filter(j => {
    if (region !== "전체" && j.region !== region) return false;
    if (career === "신입 가능" && !j.career.includes("신입")) return false;
    if (career === "경력 1년+" && !j.career.match(/경력 [1-9]/)) return false;
    if (career === "경력 2년+" && !j.career.match(/경력 [2-9]/)) return false;
    if (career === "경력 3년+" && !j.career.match(/경력 [3-9]/)) return false;
    return true;
  });

  const handleApply = (job) => {
    setApplyTarget(job);
    setShowApplyModal(true);
  };

  const confirmApply = () => {
    setApplied([...applied, applyTarget.id]);
    setShowApplyModal(false);
    setApplyTarget(null);
  };

  if (selected) {
    const job = JOB_LIST.find(j => j.id === selected);
    const isApplied = applied.includes(job.id);
    return (
      <div style={{fontFamily:"'Noto Sans KR',sans-serif",background:"#F0F4F8",minHeight:"100vh",maxWidth:480,margin:"0 auto",animation:"fadeIn .3s ease"}}>
        <div style={{background:"linear-gradient(135deg,#1A1A2E,#0F3460)",padding:"16px 20px",position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 16px rgba(0,0,0,.3)"}}>
          <button onClick={()=>setSelected(null)} style={{background:"rgba(255,255,255,.1)",border:"none",borderRadius:8,color:"#fff",padding:"7px 14px",cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>← 목록으로</button>
        </div>
        <div style={{padding:16}}>
          {/* 공고 헤더 */}
          <div style={{background:"#fff",borderRadius:20,padding:20,marginBottom:14,boxShadow:"0 2px 12px rgba(0,0,0,.08)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
              <div style={{flex:1}}>
                {job.urgent && <span style={{background:"#FFE8EC",color:"#E94560",fontSize:11,fontWeight:700,padding:"3px 8px",borderRadius:6,marginBottom:8,display:"inline-block"}}>🔥 급구</span>}
                <div style={{fontWeight:900,fontSize:18,color:"#1A1A2E",lineHeight:1.3,marginBottom:6}}>{job.title}</div>
                <div style={{fontWeight:700,fontSize:15,color:"#2D3748",marginBottom:4}}>{job.company}</div>
                <div style={{color:"#999",fontSize:13}}>📍 {job.region} {job.district}</div>
              </div>
              <span style={{background:SOURCE_COLORS[job.source]?.bg,color:SOURCE_COLORS[job.source]?.text,fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:20,flexShrink:0,marginLeft:8}}>{job.source}</span>
            </div>
            <div style={{background:"#F8FFF8",borderRadius:12,padding:"12px 16px",border:"1px solid #D4EDDA"}}>
              <div style={{fontWeight:900,fontSize:22,color:"#155724"}}>{job.salary}</div>
              <div style={{color:"#666",fontSize:12,marginTop:2}}>{job.salaryType} · {job.shift}</div>
            </div>
          </div>

          {/* 상세 정보 */}
          <div style={{background:"#fff",borderRadius:16,padding:16,marginBottom:14,boxShadow:"0 1px 8px rgba(0,0,0,.06)"}}>
            <div style={{fontWeight:700,fontSize:15,marginBottom:12}}>📋 채용 정보</div>
            {[
              {label:"경력", value:job.career},
              {label:"필요 면허", value:job.license},
              {label:"근무 형태", value:job.shift},
              {label:"지역", value:`${job.region} ${job.district}`},
              {label:"마감일", value:job.deadline},
            ].map(({label,value})=>(
              <div key={label} style={{display:"flex",paddingBottom:10,marginBottom:10,borderBottom:"1px solid #F7F8FA"}}>
                <div style={{width:80,fontSize:13,color:"#999",flexShrink:0}}>{label}</div>
                <div style={{fontSize:13,fontWeight:700,color:"#2D3748"}}>{value}</div>
              </div>
            ))}
            <div style={{display:"flex",paddingBottom:0}}>
              <div style={{width:80,fontSize:13,color:"#999",flexShrink:0}}>공고 출처</div>
              <a href={job.url} target="_blank" rel="noreferrer" style={{fontSize:13,fontWeight:700,color:"#2ECC71",textDecoration:"none"}}>{job.source} 바로가기 →</a>
            </div>
          </div>

          {/* 업무 내용 */}
          <div style={{background:"#fff",borderRadius:16,padding:16,marginBottom:14,boxShadow:"0 1px 8px rgba(0,0,0,.06)"}}>
            <div style={{fontWeight:700,fontSize:15,marginBottom:10}}>📝 업무 내용</div>
            <p style={{fontSize:14,lineHeight:1.7,color:"#4A5568",margin:0}}>{job.desc}</p>
          </div>

          {/* 복리후생 */}
          <div style={{background:"#fff",borderRadius:16,padding:16,marginBottom:20,boxShadow:"0 1px 8px rgba(0,0,0,.06)"}}>
            <div style={{fontWeight:700,fontSize:15,marginBottom:12}}>🎁 복리후생</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
              {job.welfare.map(w=>(
                <span key={w} style={{background:"#F0F4F8",borderRadius:20,padding:"6px 14px",fontSize:13,fontWeight:600,color:"#2D3748",display:"flex",alignItems:"center",gap:5}}>
                  {WELFARE_ICONS[w]||"✅"} {w}
                </span>
              ))}
            </div>
          </div>

          {/* 지원 버튼 */}
          <button
            onClick={()=>isApplied?null:handleApply(job)}
            style={{width:"100%",padding:16,borderRadius:16,border:"none",background:isApplied?"#E2E8F0":"linear-gradient(135deg,#27AE60,#2ECC71)",color:isApplied?"#999":"#fff",fontFamily:"inherit",fontSize:16,fontWeight:900,cursor:isApplied?"default":"pointer",boxShadow:isApplied?"none":"0 4px 20px rgba(46,204,113,.4)",marginBottom:10}}
          >
            {isApplied ? "✅ 지원 완료" : "📨 바로 지원하기"}
          </button>
          <a href={job.url} target="_blank" rel="noreferrer" style={{display:"block",width:"100%",padding:14,borderRadius:16,border:"2px solid #E2E8F0",background:"#fff",color:"#666",fontFamily:"inherit",fontSize:14,fontWeight:700,cursor:"pointer",textAlign:"center",textDecoration:"none"}}>
            {job.source}에서 원문 보기 →
          </a>
        </div>

        {/* 지원 확인 모달 */}
        {showApplyModal && applyTarget && (
          <div onClick={()=>setShowApplyModal(false)} style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,.6)",display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
            <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"20px 20px 0 0",padding:28,width:"100%",maxWidth:480,animation:"fadeInUp .3s ease"}}>
              <div style={{textAlign:"center",marginBottom:20}}>
                <div style={{fontSize:40,marginBottom:10}}>📨</div>
                <div style={{fontWeight:900,fontSize:18,marginBottom:6}}>{applyTarget.company}</div>
                <div style={{fontSize:14,color:"#666",lineHeight:1.5}}>{applyTarget.title}<br/>에 지원하시겠어요?</div>
              </div>
              <div style={{background:"#F8FFF8",borderRadius:12,padding:"12px 16px",marginBottom:20,border:"1px solid #D4EDDA"}}>
                <div style={{fontSize:13,color:"#155724",textAlign:"center",lineHeight:1.6}}>
                  ⚠️ 실제 지원은 <strong>{applyTarget.source}</strong> 사이트에서<br/>이루어집니다. 해당 사이트로 이동해요.
                </div>
              </div>
              <div style={{display:"flex",gap:10}}>
                <button onClick={()=>setShowApplyModal(false)} style={{flex:1,padding:14,borderRadius:12,border:"2px solid #E2E8F0",background:"#fff",fontFamily:"inherit",fontSize:15,cursor:"pointer",fontWeight:700}}>취소</button>
                <a href={applyTarget.url} target="_blank" rel="noreferrer" onClick={confirmApply} style={{flex:2,padding:14,borderRadius:12,border:"none",background:"linear-gradient(135deg,#27AE60,#2ECC71)",color:"#fff",fontFamily:"inherit",fontSize:15,fontWeight:900,cursor:"pointer",textAlign:"center",textDecoration:"none",display:"flex",alignItems:"center",justifyContent:"center"}}>
                  지원하러 가기 →
                </a>
              </div>
            </div>
          </div>
        )}
        <div style={{height:32}}/>
      </div>
    );
  }

  return (
    <div style={{fontFamily:"'Noto Sans KR',sans-serif",background:"#F0F4F8",minHeight:"100vh",maxWidth:480,margin:"0 auto",animation:"fadeIn .3s ease"}}>
      {/* 헤더 */}
      <div style={{background:"linear-gradient(135deg,#1A1A2E,#0F3460)",padding:"20px 20px 0",position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 20px rgba(0,0,0,.3)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
          <button onClick={onBack} style={{background:"rgba(255,255,255,.1)",border:"none",borderRadius:8,color:"#fff",padding:"6px 10px",cursor:"pointer",fontSize:13}}>← 뒤로</button>
          <div style={{width:34,height:34,background:"#F5A623",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>💼</div>
          <div>
            <div style={{fontFamily:"'Black Han Sans',sans-serif",color:"#fff",fontSize:18,letterSpacing:1}}>버스 구직<span style={{color:"#F5A623"}}>.</span></div>
            <div style={{color:"#8892A4",fontSize:10}}>워크넷 · 사람인 · 잡코리아 채용공고</div>
          </div>
          <div style={{marginLeft:"auto",background:"#F5A623",borderRadius:20,padding:"4px 10px",color:"#fff",fontSize:12,fontWeight:700}}>{filtered.length}건</div>
        </div>

        {/* 지역 필터 */}
        <div style={{display:"flex",gap:6,overflowX:"auto",paddingBottom:10,scrollbarWidth:"none"}}>
          {REGIONS.map(r=>(
            <button key={r} onClick={()=>setRegion(r)} style={{padding:"6px 14px",borderRadius:20,border:"none",cursor:"pointer",background:region===r?"#F5A623":"rgba(255,255,255,.1)",color:region===r?"#fff":"#8892A4",fontFamily:"inherit",fontSize:12,fontWeight:region===r?700:400,whiteSpace:"nowrap",flexShrink:0,transition:"all .2s"}}>{r}</button>
          ))}
        </div>

        {/* 경력 필터 */}
        <div style={{display:"flex",gap:6,paddingBottom:14,overflowX:"auto",scrollbarWidth:"none"}}>
          {CAREER_OPTS.map(c=>(
            <button key={c} onClick={()=>setCareer(c)} style={{padding:"5px 12px",borderRadius:20,border:`1px solid ${career===c?"#F5A623":"rgba(255,255,255,.15)"}`,cursor:"pointer",background:career===c?"rgba(245,166,35,.15)":"transparent",color:career===c?"#F5A623":"#8892A4",fontFamily:"inherit",fontSize:11,fontWeight:career===c?700:400,whiteSpace:"nowrap",flexShrink:0,transition:"all .2s"}}>{c}</button>
          ))}
        </div>
      </div>

      <div style={{padding:16}}>
        {/* 안내 배너 */}
        <div style={{background:"linear-gradient(135deg,#1A1A2E,#16213E)",borderRadius:16,padding:"14px 16px",marginBottom:16,border:"1px solid rgba(245,166,35,.2)"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:24}}>⚠️</span>
            <div style={{fontSize:12,color:"#8892A4",lineHeight:1.6}}>현재 <strong style={{color:"#F5A623"}}>예시 공고</strong>입니다. 워크넷 API 키 등록 후 실시간 채용 공고로 전환돼요.<br/><a href="https://www.work.go.kr" target="_blank" rel="noreferrer" style={{color:"#2ECC71",fontWeight:700}}>워크넷 바로가기 →</a></div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{textAlign:"center",padding:"60px 20px"}}>
            <div style={{fontSize:48,marginBottom:12}}>🔍</div>
            <div style={{fontWeight:700,fontSize:16,color:"#2D3748",marginBottom:6}}>해당 조건의 공고가 없어요</div>
            <div style={{fontSize:13,color:"#999"}}>지역이나 경력 조건을 바꿔보세요</div>
          </div>
        ) : filtered.map((job,i) => {
          const isApplied = applied.includes(job.id);
          return (
            <div key={job.id} onClick={()=>setSelected(job.id)} style={{background:"#fff",borderRadius:16,padding:16,marginBottom:12,boxShadow:"0 1px 8px rgba(0,0,0,.06)",cursor:"pointer",animation:`slideUp .35s ease ${i*.07}s both`,transition:"transform .15s,box-shadow .15s"}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 6px 20px rgba(0,0,0,.1)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 1px 8px rgba(0,0,0,.06)";}}
            >
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                <div style={{flex:1,paddingRight:8}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}>
                    {job.urgent && <span style={{background:"#FFE8EC",color:"#E94560",fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:5}}>🔥 급구</span>}
                    <span style={{background:SOURCE_COLORS[job.source]?.bg,color:SOURCE_COLORS[job.source]?.text,fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:5}}>{job.source}</span>
                  </div>
                  <div style={{fontWeight:900,fontSize:15,color:"#1A1A2E",marginBottom:3,lineHeight:1.3}}>{job.title}</div>
                  <div style={{fontSize:13,color:"#666",marginBottom:2}}>{job.company}</div>
                  <div style={{fontSize:12,color:"#999"}}>📍 {job.region} {job.district}</div>
                </div>
                <div style={{textAlign:"right",flexShrink:0}}>
                  <div style={{fontWeight:900,fontSize:14,color:"#27AE60"}}>{job.salary}</div>
                  <div style={{fontSize:11,color:"#999",marginTop:2}}>{job.salaryType}</div>
                </div>
              </div>

              {/* 복리후생 태그 (3개만) */}
              <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10}}>
                {job.welfare.slice(0,3).map(w=>(
                  <span key={w} style={{background:"#F0F4F8",color:"#555",fontSize:11,padding:"3px 9px",borderRadius:20}}>{WELFARE_ICONS[w]||"✅"} {w}</span>
                ))}
                {job.welfare.length > 3 && <span style={{background:"#F0F4F8",color:"#999",fontSize:11,padding:"3px 9px",borderRadius:20}}>+{job.welfare.length-3}개</span>}
              </div>

              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:10,borderTop:"1px solid #F7F8FA"}}>
                <div style={{display:"flex",gap:10}}>
                  <span style={{fontSize:12,color:"#999"}}>📅 {job.posted}</span>
                  <span style={{fontSize:12,color:job.deadline<="2026-03-15"?"#E94560":"#999"}}>마감 {job.deadline}</span>
                </div>
                <button
                  onClick={e=>{e.stopPropagation();if(!isApplied)handleApply(job);}}
                  style={{padding:"6px 14px",borderRadius:20,border:"none",background:isApplied?"#E2E8F0":"#2ECC71",color:isApplied?"#999":"#fff",fontFamily:"inherit",fontSize:12,fontWeight:700,cursor:isApplied?"default":"pointer",transition:"all .2s"}}
                >
                  {isApplied?"✅ 지원완료":"지원하기"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{height:32}}/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 기사 앱 데이터
// ─────────────────────────────────────────────────────────
const INIT_POSTS = [
  {id:1,author:"박기사",avatar:"🚌",time:"10분 전",content:"오늘 강남역 구간 공사로 우회해야 합니다. 양재대로 경유하면 15분 단축돼요.",category:"노선",likes:12,comments:3},
  {id:2,author:"익명",avatar:"👤",time:"32분 전",content:"승객이 하차 벨 안 누르고 서 있다가 정류장 지나쳤다고 항의함. 이런 상황 어떻게 대처하세요?",category:"수다",likes:8,comments:7},
  {id:3,author:"이기사",avatar:"🚎",time:"1시간 전",content:"오늘 야간 근무 대타 가능하신 분 계세요? 12번 노선, 오후 9시~새벽 2시입니다.",category:"일정",likes:2,comments:4},
  {id:4,author:"익명",avatar:"👤",time:"2시간 전",content:"차고지 화장실 청소 상태가 너무 심합니다. 개선 요청 드립니다.",category:"제보",likes:19,comments:11},
];
const SCHEDULE = [{day:"월",shifts:["오전 6:00~14:00"]},{day:"화",shifts:["휴무"]},{day:"수",shifts:["오후 14:00~22:00"]},{day:"목",shifts:["오전 6:00~14:00"]},{day:"금",shifts:["오후 14:00~22:00"]},{day:"토",shifts:["야간 22:00~06:00"]},{day:"일",shifts:["휴무"]}];
const ROUTES_DATA = [{no:"143",status:"정상",alert:null,desc:"서울역 ↔ 광화문 ↔ 혜화"},{no:"472",status:"지연",alert:"홍대입구 공사",desc:"영등포 ↔ 합정 ↔ 신촌"},{no:"N61",status:"정상",alert:null,desc:"심야 강남 ↔ 잠실 ↔ 송파"},{no:"7212",status:"우회",alert:"강남역 우회 운행중",desc:"사당 ↔ 강남 ↔ 잠실"}];
const CAT_COLORS = {수다:{bg:"#FFF3CD",text:"#856404"},노선:{bg:"#D1ECF1",text:"#0C5460"},일정:{bg:"#D4EDDA",text:"#155724"},제보:{bg:"#F8D7DA",text:"#721C24"}};

// ─────────────────────────────────────────────────────────
// 기사 앱
// ─────────────────────────────────────────────────────────
function DriverApp({ onBack, user }) {
  const [tab, setTab] = useState("feed");
  const [posts, setPosts] = useState(INIT_POSTS);
  const [newPost, setNewPost] = useState({content:"",category:"수다",anonymous:false});
  const [showForm, setShowForm] = useState(false);
  const [filterCat, setFilterCat] = useState("전체");
  const [likedIds, setLikedIds] = useState([]);
  const [images, setImages] = useState([]);
  const [lightbox, setLightbox] = useState(null);
  const [fbReady, setFbReady] = useState(false); // Firebase 연결 상태

  // ── Firebase 익명 로그인 + 게시글 실시간 구독
  useEffect(() => {
    signInAnon().then(() => setFbReady(true)).catch(() => setFbReady(false));
  }, []);

  useEffect(() => {
    if (!fbReady) return;
    const unsub = subscribePosts((fbPosts) => {
      // Firebase 데이터 + 기존 목업 합치기 (Firebase 글이 위에)
      setPosts([...fbPosts, ...INIT_POSTS]);
    });
    return () => unsub();
  }, [fbReady]);

  const handleImageAdd = (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 4) { alert("이미지는 최대 4장까지 첨부할 수 있어요."); return; }
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => setImages(prev => [...prev, {id: Date.now()+Math.random(), url: ev.target.result, name: file.name}]);
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const handlePost = async () => {
    if (!newPost.content.trim() && images.length === 0) return;
    if (fbReady) {
      // Firebase에 저장
      await fbAddPost({
        content:   newPost.content,
        category:  newPost.category,
        anonymous: newPost.anonymous,
        author:    user?.name || "기사님",
        images:    images.map(i => i.url),
      });
    } else {
      // Firebase 연결 안 됐을 때 로컬 저장
      setPosts(prev => [{
        id: Date.now(), author: newPost.anonymous ? "익명" : "나 (김기사)",
        avatar: newPost.anonymous ? "👤" : "🧑‍✈️", time: "방금",
        content: newPost.content, category: newPost.category,
        likes: 0, comments: 0, images: [...images],
      }, ...prev]);
    }
    setNewPost({content:"",category:"수다",anonymous:false});
    setImages([]);
    setShowForm(false);
  };

  const toggleLike = async (id) => {
    const liked = likedIds.includes(id);
    if (fbReady && typeof id === "string") {
      // Firebase 문서 ID (string) 일 때만 Firebase 업데이트
      await fbToggleLike(id, liked);
    }
    if (liked) {
      setLikedIds(likedIds.filter(i => i !== id));
      setPosts(posts.map(p => p.id === id ? {...p, likes: p.likes - 1} : p));
    } else {
      setLikedIds([...likedIds, id]);
      setPosts(posts.map(p => p.id === id ? {...p, likes: p.likes + 1} : p));
    }
  };

  const filtered = filterCat==="전체"?posts:posts.filter(p=>p.category===filterCat);

  return (
    <div style={{fontFamily:"'Noto Sans KR',sans-serif",background:"#F0F4F8",minHeight:"100vh",maxWidth:480,margin:"0 auto",animation:"fadeIn .4s ease"}}>
      <div style={{background:"linear-gradient(135deg,#1A1A2E 0%,#16213E 50%,#0F3460 100%)",padding:"20px 20px 0",position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 20px rgba(0,0,0,.3)"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <button onClick={onBack} style={{background:"rgba(255,255,255,.1)",border:"none",borderRadius:8,color:"#fff",padding:"6px 10px",cursor:"pointer",fontSize:13}}>← 뒤로</button>
            <div style={{width:34,height:34,background:"#2ECC71",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>🚌</div>
            <div>
              <div style={{fontFamily:"'Black Han Sans',sans-serif",color:"#fff",fontSize:18,letterSpacing:1}}>버스커<span style={{color:"#2ECC71"}}>.</span></div>
              <div style={{color:"#8892A4",fontSize:10}}>기사님 커뮤니티</div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            {user && <div style={{display:"flex",alignItems:"center",gap:6,background:"rgba(255,255,255,.1)",borderRadius:20,padding:"4px 10px"}}><span style={{fontSize:14}}>{user.avatar}</span><span style={{color:"#fff",fontSize:12,fontWeight:700}}>{user.name}</span></div>}
            <div style={{background:"#E94560",borderRadius:20,padding:"4px 10px",color:"#fff",fontSize:12,fontWeight:700}}>🔔 3</div>
          </div>
        </div>
        <div style={{display:"flex",gap:4}}>
          {[{id:"feed",icon:"💬",label:"수다방"},{id:"routes",icon:"🗺️",label:"노선"},{id:"schedule",icon:"📅",label:"일정"},{id:"report",icon:"📢",label:"제보"},{id:"mystar",icon:"⭐",label:"내 평점"}].map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,padding:"8px 0",border:"none",borderRadius:"10px 10px 0 0",cursor:"pointer",background:tab===t.id?"#F0F4F8":"rgba(255,255,255,.08)",color:tab===t.id?"#1A1A2E":"#8892A4",fontFamily:"inherit",fontSize:10,fontWeight:tab===t.id?700:400,transition:"all .2s"}}>
              <div style={{fontSize:14}}>{t.icon}</div>{t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{padding:16}}>
        {tab==="feed" && (
          <div>
            {/* 라이트박스 */}
            {lightbox && (
              <div onClick={()=>setLightbox(null)} style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,.92)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
                <img src={lightbox} alt="" style={{maxWidth:"100%",maxHeight:"90vh",borderRadius:12,objectFit:"contain"}}/>
                <button onClick={()=>setLightbox(null)} style={{position:"absolute",top:20,right:20,background:"rgba(255,255,255,.15)",border:"none",borderRadius:"50%",width:38,height:38,color:"#fff",fontSize:20,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
              </div>
            )}

            <div style={{display:"flex",gap:8,marginBottom:14,overflowX:"auto",paddingBottom:4}}>
              {["전체","수다","노선","일정","제보"].map(cat=>(
                <button key={cat} onClick={()=>setFilterCat(cat)} style={{padding:"6px 14px",borderRadius:20,border:"none",cursor:"pointer",background:filterCat===cat?"#1A1A2E":"#fff",color:filterCat===cat?"#fff":"#666",fontFamily:"inherit",fontSize:13,fontWeight:filterCat===cat?700:400,whiteSpace:"nowrap",boxShadow:"0 1px 4px rgba(0,0,0,.08)",transition:"all .2s"}}>{cat}</button>
              ))}
            </div>

            {!showForm && (
              <button onClick={()=>setShowForm(true)} style={{width:"100%",padding:14,borderRadius:14,border:"2px dashed #CBD5E0",background:"#fff",color:"#A0AEC0",fontFamily:"inherit",fontSize:14,cursor:"pointer",marginBottom:14,textAlign:"left"}}>
                ✏️ 오늘 무슨 일 있었어요?
              </button>
            )}

            {showForm && (
              <div style={{background:"#fff",borderRadius:16,padding:16,marginBottom:14,boxShadow:"0 2px 12px rgba(0,0,0,.08)"}}>
                <div style={{display:"flex",gap:8,marginBottom:10}}>
                  {["수다","노선","일정","제보"].map(cat=>{const c=CAT_COLORS[cat];return(
                    <button key={cat} onClick={()=>setNewPost({...newPost,category:cat})} style={{padding:"5px 12px",borderRadius:20,border:"none",cursor:"pointer",background:newPost.category===cat?c.bg:"#F7F8FA",color:newPost.category===cat?c.text:"#999",fontFamily:"inherit",fontSize:12,fontWeight:700}}>{cat}</button>
                  );})}
                </div>
                <textarea value={newPost.content} onChange={e=>setNewPost({...newPost,content:e.target.value})} placeholder="자유롭게 글을 써보세요..." style={{width:"100%",minHeight:80,border:"1px solid #E2E8F0",borderRadius:10,padding:10,fontFamily:"inherit",fontSize:14,resize:"none",outline:"none"}}/>

                {images.length > 0 && (
                  <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8,marginTop:10}}>
                    {images.map(img=>(
                      <div key={img.id} style={{position:"relative",borderRadius:10,overflow:"hidden",aspectRatio:"4/3"}}>
                        <img src={img.url} alt={img.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                        <button onClick={()=>setImages(images.filter(i=>i.id!==img.id))} style={{position:"absolute",top:5,right:5,width:24,height:24,background:"rgba(0,0,0,.6)",border:"none",borderRadius:"50%",color:"#fff",fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
                      </div>
                    ))}
                    {images.length < 4 && (
                      <label style={{borderRadius:10,border:"2px dashed #CBD5E0",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",aspectRatio:"4/3",cursor:"pointer",color:"#A0AEC0",fontSize:12,gap:4}}>
                        <span style={{fontSize:22}}>＋</span>추가
                        <input type="file" accept="image/*" multiple style={{display:"none"}} onChange={handleImageAdd}/>
                      </label>
                    )}
                  </div>
                )}

                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:12,paddingTop:10,borderTop:"1px solid #F7F8FA"}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <label style={{cursor:"pointer",display:"flex",alignItems:"center",gap:5,padding:"6px 12px",borderRadius:10,background:"#F0F4F8",fontSize:13,color:"#555",fontWeight:600}}>
                      🖼️ 사진
                      {images.length > 0 && <span style={{background:"#2ECC71",color:"#fff",borderRadius:20,padding:"1px 7px",fontSize:11}}>{images.length}/4</span>}
                      <input type="file" accept="image/*" multiple style={{display:"none"}} onChange={handleImageAdd}/>
                    </label>
                    <label style={{display:"flex",alignItems:"center",gap:5,fontSize:13,color:"#666",cursor:"pointer"}}>
                      <input type="checkbox" checked={newPost.anonymous} onChange={e=>setNewPost({...newPost,anonymous:e.target.checked})}/>익명
                    </label>
                  </div>
                  <div style={{display:"flex",gap:8}}>
                    <button onClick={()=>{setShowForm(false);setImages([]);}} style={{padding:"8px 16px",borderRadius:10,border:"1px solid #E2E8F0",background:"#fff",fontFamily:"inherit",cursor:"pointer",fontSize:13}}>취소</button>
                    <button onClick={handlePost} style={{padding:"8px 16px",borderRadius:10,border:"none",background:"#2ECC71",color:"#fff",fontFamily:"inherit",fontWeight:700,cursor:"pointer",fontSize:13}}>올리기</button>
                  </div>
                </div>
              </div>
            )}

            {filtered.map(post=>{
              const c=CAT_COLORS[post.category];
              const liked=likedIds.includes(post.id);
              const imgs=post.images||[];
              return(
                <div key={post.id} style={{background:"#fff",borderRadius:16,padding:16,marginBottom:12,boxShadow:"0 1px 8px rgba(0,0,0,.06)"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <div style={{width:36,height:36,background:"#F0F4F8",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{post.avatar}</div>
                      <div><div style={{fontWeight:700,fontSize:14}}>{post.author}</div><div style={{color:"#999",fontSize:11}}>{post.time}</div></div>
                    </div>
                    <span style={{background:c.bg,color:c.text,padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700}}>{post.category}</span>
                  </div>

                  {post.content && <p style={{margin:"0 0 10px",fontSize:14,lineHeight:1.6,color:"#2D3748"}}>{post.content}</p>}

                  {imgs.length===1 && (
                    <div onClick={()=>setLightbox(imgs[0].url)} style={{borderRadius:12,overflow:"hidden",marginBottom:10,cursor:"pointer"}}>
                      <img src={imgs[0].url} alt="" style={{width:"100%",maxHeight:240,objectFit:"cover",display:"block"}}/>
                    </div>
                  )}
                  {imgs.length===2 && (
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:3,borderRadius:12,overflow:"hidden",marginBottom:10}}>
                      {imgs.map(img=>(
                        <div key={img.id} onClick={()=>setLightbox(img.url)} style={{aspectRatio:"1",cursor:"pointer"}}>
                          <img src={img.url} alt="" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
                        </div>
                      ))}
                    </div>
                  )}
                  {imgs.length===3 && (
                    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:3,borderRadius:12,overflow:"hidden",marginBottom:10,height:180}}>
                      <div onClick={()=>setLightbox(imgs[0].url)} style={{cursor:"pointer",gridRow:"1/3"}}>
                        <img src={imgs[0].url} alt="" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
                      </div>
                      {imgs.slice(1).map(img=>(
                        <div key={img.id} onClick={()=>setLightbox(img.url)} style={{cursor:"pointer"}}>
                          <img src={img.url} alt="" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
                        </div>
                      ))}
                    </div>
                  )}
                  {imgs.length===4 && (
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:3,borderRadius:12,overflow:"hidden",marginBottom:10}}>
                      {imgs.map(img=>(
                        <div key={img.id} onClick={()=>setLightbox(img.url)} style={{aspectRatio:"1",cursor:"pointer"}}>
                          <img src={img.url} alt="" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
                        </div>
                      ))}
                    </div>
                  )}

                  <div style={{display:"flex",gap:16,paddingTop:10,borderTop:"1px solid #F7F8FA"}}>
                    <button onClick={()=>toggleLike(post.id)} style={{background:"none",border:"none",cursor:"pointer",display:"flex",alignItems:"center",gap:4,color:liked?"#E94560":"#999",fontFamily:"inherit",fontSize:13,fontWeight:liked?700:400}}>{liked?"❤️":"🤍"} {post.likes}</button>
                    <span style={{color:"#999",fontSize:13}}>💬 {post.comments}</span>
                    {imgs.length>0 && <span style={{color:"#999",fontSize:13}}>🖼️ {imgs.length}</span>}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab==="routes" && (
          <div>
            <div style={{background:"#fff",borderRadius:16,padding:16,marginBottom:14,boxShadow:"0 1px 8px rgba(0,0,0,.06)"}}>
              <div style={{fontWeight:700,fontSize:16,marginBottom:4}}>📍 오늘의 노선 현황</div>
              <div style={{color:"#999",fontSize:12}}>2026년 3월 10일 기준</div>
            </div>
            {ROUTES_DATA.map(route=>(
              <div key={route.no} style={{background:"#fff",borderRadius:16,padding:16,marginBottom:12,boxShadow:"0 1px 8px rgba(0,0,0,.06)"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{background:"#1A1A2E",color:"#fff",borderRadius:10,padding:"6px 12px",fontWeight:900,fontSize:16}}>{route.no}</div>
                    <div style={{color:"#666",fontSize:13}}>{route.desc}</div>
                  </div>
                  <span style={{padding:"4px 10px",borderRadius:20,fontSize:12,fontWeight:700,background:route.status==="정상"?"#D4EDDA":route.status==="지연"?"#FFF3CD":"#F8D7DA",color:route.status==="정상"?"#155724":route.status==="지연"?"#856404":"#721C24"}}>{route.status}</span>
                </div>
                {route.alert && <div style={{background:"#FFF3CD",borderRadius:8,padding:"8px 12px",fontSize:13,color:"#856404"}}>⚠️ {route.alert}</div>}
              </div>
            ))}
            <button style={{width:"100%",padding:14,borderRadius:14,border:"none",background:"linear-gradient(135deg,#27AE60,#2ECC71)",color:"#fff",fontFamily:"inherit",fontSize:14,fontWeight:700,cursor:"pointer"}}>+ 노선 정보 업데이트 올리기</button>
          </div>
        )}

        {tab==="schedule" && (
          <div>
            <div style={{background:"#fff",borderRadius:16,padding:16,marginBottom:14,boxShadow:"0 1px 8px rgba(0,0,0,.06)"}}>
              <div style={{fontWeight:700,fontSize:16,marginBottom:2}}>🧑‍✈️ 김기사님의 이번 주</div>
              <div style={{color:"#999",fontSize:12}}>3월 10일 ~ 16일</div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:6,marginBottom:14}}>
              {SCHEDULE.map(({day,shifts})=>{const isToday=day==="화";const isOff=shifts[0]==="휴무";return(
                <div key={day} style={{background:isToday?"#1A1A2E":isOff?"#F7F8FA":"#fff",borderRadius:12,padding:"10px 4px",textAlign:"center",boxShadow:isToday?"0 4px 12px rgba(26,26,46,.3)":"0 1px 4px rgba(0,0,0,.06)"}}>
                  <div style={{fontWeight:700,fontSize:13,color:isToday?"#2ECC71":isOff?"#CBD5E0":"#2D3748"}}>{day}</div>
                  <div style={{fontSize:10,color:isToday?"#8892A4":isOff?"#CBD5E0":"#718096",marginTop:4}}>{isOff?"쉼":shifts[0].includes("오전")?"오전":shifts[0].includes("오후")?"오후":"야간"}</div>
                </div>
              );})}
            </div>
            {SCHEDULE.map(({day,shifts})=>{if(shifts[0]==="휴무")return null;const isToday=day==="화";return(
              <div key={day} style={{background:isToday?"linear-gradient(135deg,#1A1A2E,#0F3460)":"#fff",borderRadius:14,padding:"14px 16px",marginBottom:10,boxShadow:isToday?"0 4px 16px rgba(26,26,46,.2)":"0 1px 6px rgba(0,0,0,.06)"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div style={{fontWeight:700,fontSize:14,color:isToday?"#fff":"#2D3748"}}>
                    {day}요일 {isToday&&<span style={{background:"#2ECC71",color:"#fff",fontSize:10,padding:"2px 6px",borderRadius:6,marginLeft:6}}>오늘</span>}
                  </div>
                  <div style={{color:isToday?"#8892A4":"#666",fontSize:13}}>{shifts[0]}</div>
                </div>
              </div>
            );})}
            <button style={{width:"100%",padding:14,borderRadius:14,border:"2px solid #E2E8F0",background:"#fff",color:"#666",fontFamily:"inherit",fontSize:14,cursor:"pointer"}}>📋 대타 요청 게시판 보기</button>
          </div>
        )}

        {tab==="report" && (
          <div>
            <div style={{background:"linear-gradient(135deg,#E94560,#C62A47)",borderRadius:16,padding:20,marginBottom:14,color:"#fff"}}>
              <div style={{fontWeight:900,fontSize:18,marginBottom:6}}>📢 익명 제보함</div>
              <div style={{fontSize:13,opacity:.85,lineHeight:1.5}}>불합리한 처우, 시설 문제, 위험 상황 등을 익명으로 제보해 주세요.</div>
            </div>
            {[{tag:"시설",icon:"🚽",title:"차고지 화장실 청소 문제",time:"2시간 전",status:"접수됨",count:19},{tag:"처우",icon:"💰",title:"야간 수당 지급 지연 건",time:"어제",status:"처리중",count:34},{tag:"안전",icon:"⚠️",title:"143번 노선 급커브 구간 위험",time:"3일 전",status:"완료",count:8}].map((r,i)=>(
              <div key={i} style={{background:"#fff",borderRadius:16,padding:16,marginBottom:12,boxShadow:"0 1px 8px rgba(0,0,0,.06)"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:20}}>{r.icon}</span><span style={{background:"#F0F4F8",color:"#666",padding:"2px 8px",borderRadius:6,fontSize:11,fontWeight:700}}>{r.tag}</span></div>
                  <span style={{fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:20,background:r.status==="완료"?"#D4EDDA":r.status==="처리중"?"#FFF3CD":"#D1ECF1",color:r.status==="완료"?"#155724":r.status==="처리중"?"#856404":"#0C5460"}}>{r.status}</span>
                </div>
                <div style={{fontWeight:700,fontSize:14,marginBottom:4}}>{r.title}</div>
                <div style={{color:"#999",fontSize:12}}>👥 {r.count}명 동의 · {r.time}</div>
              </div>
            ))}
            <button style={{width:"100%",padding:16,borderRadius:14,border:"none",background:"linear-gradient(135deg,#1A1A2E,#0F3460)",color:"#fff",fontFamily:"inherit",fontSize:15,fontWeight:700,cursor:"pointer",boxShadow:"0 4px 16px rgba(26,26,46,.3)"}}>🔒 익명으로 제보하기</button>
          </div>
        )}

        {tab==="mystar" && (
          <div>
            {/* 종합 평점 카드 */}
            <div style={{background:"linear-gradient(135deg,#1A1A2E,#0F3460)",borderRadius:20,padding:24,marginBottom:16,boxShadow:"0 4px 20px rgba(0,0,0,.3)"}}>
              <div style={{textAlign:"center",marginBottom:16}}>
                <div style={{color:"#8892A4",fontSize:12,letterSpacing:1,marginBottom:6}}>나의 종합 평점</div>
                <div style={{fontSize:56,fontWeight:900,color:"#FFD700",lineHeight:1}}>4.7</div>
                <div style={{fontSize:22,letterSpacing:3,marginTop:6,color:"#FFD700"}}>★★★★★</div>
                <div style={{color:"#8892A4",fontSize:12,marginTop:6}}>총 128건의 평가</div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
                {[{label:"친절",score:4.8,icon:"😊"},{label:"안전운전",score:4.9,icon:"🛡️"},{label:"청결",score:4.5,icon:"✨"}].map(item=>(
                  <div key={item.label} style={{background:"rgba(255,255,255,.08)",borderRadius:12,padding:"10px 8px",textAlign:"center"}}>
                    <div style={{fontSize:20,marginBottom:4}}>{item.icon}</div>
                    <div style={{color:"#FFD700",fontWeight:900,fontSize:16}}>{item.score}</div>
                    <div style={{color:"#8892A4",fontSize:11,marginTop:2}}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 최근 받은 평가들 */}
            <div style={{fontWeight:900,fontSize:15,color:"#2D3748",marginBottom:10}}>최근 받은 평가</div>
            {[
              {star:5,tags:["kind","safe"],comment:"너무 친절하셨어요! 덕분에 즐거운 출근길이었습니다 😊",time:"오늘 오전 8:32"},
              {star:5,tags:["safe","ontime"],comment:"",time:"오늘 오전 7:15"},
              {star:4,tags:["clean","quiet"],comment:"조용하고 쾌적했어요",time:"어제 오후 6:44"},
              {star:3,tags:[],comment:"그냥 평범했어요",time:"어제 오후 2:10"},
              {star:5,tags:["kind","fast"],comment:"빠릿빠릿하고 친절해요!",time:"3일 전"},
            ].map((r,i)=>{
              const starFilled=Array.from({length:5},(_,j)=>j<r.star?"★":"☆").join("");
              const starCol=r.star>=4?"#FFD700":r.star>=3?"#FFA040":"#E94560";
              return(
                <div key={i} style={{background:"#fff",borderRadius:16,padding:16,marginBottom:10,boxShadow:"0 1px 8px rgba(0,0,0,.06)",animation:`slideUp .3s ease ${i*.07}s both`}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                    <div style={{fontSize:18,letterSpacing:2,color:starCol}}>{starFilled}</div>
                    <div style={{fontSize:11,color:"#999"}}>{r.time}</div>
                  </div>
                  {r.tags.length>0&&(
                    <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:r.comment?8:0}}>
                      {r.tags.map(t=>{const tag=QUICK_TAGS.find(x=>x.id===t);return tag?<span key={t} style={{background:"#E8FFF2",color:"#27AE60",fontSize:11,padding:"3px 9px",borderRadius:20,fontWeight:600}}>{tag.label}</span>:null;})}
                    </div>
                  )}
                  {r.comment&&<div style={{fontSize:13,color:"#4A5568",fontStyle:"italic",borderTop:"1px solid #F7F8FA",paddingTop:8}}>"{r.comment}"</div>}
                </div>
              );
            })}
            <div style={{background:"#F0F4F8",borderRadius:12,padding:"12px 16px",fontSize:12,color:"#666",textAlign:"center",lineHeight:1.6,marginTop:4}}>
              🔗 실제 서비스에서는 승객 평가가 실시간으로 반영돼요
            </div>
          </div>
        )}
      </div>
      <div style={{height:24}}/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 승객 앱 데이터
// ─────────────────────────────────────────────────────────
const MOCK_STATIONS = [
  {stId:"111",stNm:"강남역 1번출구",arsId:"23-001",dist:83,buses:[{busNo:"140",nextArr:"2분",nextArr2:"12분",congestion:"여유",dir:"서울역 방면"},{busNo:"3412",nextArr:"5분",nextArr2:"18분",congestion:"혼잡",dir:"송파 방면"},{busNo:"N13",nextArr:"야간운행 종료",nextArr2:"-",congestion:"-",dir:"도봉산 방면"}]},
  {stId:"222",stNm:"강남역 5번출구",arsId:"23-005",dist:145,buses:[{busNo:"472",nextArr:"3분",nextArr2:"9분",congestion:"보통",dir:"영등포 방면"},{busNo:"9003",nextArr:"7분",nextArr2:"22분",congestion:"여유",dir:"인천 방면"}]},
  {stId:"333",stNm:"신논현역",arsId:"24-001",dist:312,buses:[{busNo:"143",nextArr:"1분",nextArr2:"14분",congestion:"혼잡",dir:"광화문 방면"},{busNo:"400",nextArr:"8분",nextArr2:"20분",congestion:"여유",dir:"노원 방면"}]},
  {stId:"444",stNm:"언주역",arsId:"25-002",dist:478,buses:[{busNo:"2413",nextArr:"4분",nextArr2:"16분",congestion:"여유",dir:"잠실 방면"}]},
];
const MOCK_ROUTES_BUS = [{no:"140",type:"간선",start:"강동공영차고지",end:"서울역",stops:62,interval:"5~8분"},{no:"143",type:"간선",start:"양재역",end:"혜화역",stops:48,interval:"6~10분"},{no:"3412",type:"지선",start:"강남역",end:"송파",stops:35,interval:"8~12분"},{no:"472",type:"간선",start:"영등포",end:"신촌",stops:41,interval:"5~7분"},{no:"7212",type:"지선",start:"사당역",end:"잠실역",stops:29,interval:"10~15분"},{no:"9003",type:"광역",start:"인천터미널",end:"강남역",stops:18,interval:"15~20분"},{no:"N13",type:"심야",start:"강남역",end:"도봉산",stops:44,interval:"30분"}];

const cColor=(c)=>({여유:{bg:"#D4EDDA",text:"#155724"},보통:{bg:"#FFF3CD",text:"#856404"},혼잡:{bg:"#F8D7DA",text:"#721C24"}}[c]||{bg:"#F0F4F8",text:"#666"});
const bColor=(no)=>{if(no.startsWith("N"))return{bg:"#1A1A2E",text:"#fff"};if(parseInt(no)>=9000)return{bg:"#E94560",text:"#fff"};if(parseInt(no)>=7000)return{bg:"#E67E22",text:"#fff"};return{bg:"#2ECC71",text:"#fff"};};

// ─────────────────────────────────────────────────────────
// 승객 앱
// ─────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────
// 버스 평가 모달
// ─────────────────────────────────────────────────────────
const QUICK_TAGS = [
  {id:"kind",   label:"😊 친절해요"},
  {id:"safe",   label:"🛡️ 안전운전"},
  {id:"clean",  label:"✨ 차가 깨끗해요"},
  {id:"ontime", label:"⏰ 정시 운행"},
  {id:"fast",   label:"🚀 빠릿빠릿"},
  {id:"quiet",  label:"🔇 조용해요"},
];
const BAD_TAGS = [
  {id:"rude",   label:"😠 불친절"},
  {id:"rough",  label:"🌀 난폭운전"},
  {id:"dirty",  label:"🗑️ 차가 더러워요"},
  {id:"late",   label:"⌛ 늦게 왔어요"},
  {id:"nohelp", label:"🙅 배려 없음"},
];

function BusRatingModal({ bus, station, onClose, onSubmit }) {
  const [star, setStar] = useState(0);
  const [hover, setHover] = useState(0);
  const [tags, setTags] = useState([]);
  const [comment, setComment] = useState("");
  const [done, setDone] = useState(false);

  const activeTags = star >= 4 ? QUICK_TAGS : star > 0 ? BAD_TAGS : [];
  const toggleTag = (id) => setTags(t => t.includes(id) ? t.filter(x=>x!==id) : [...t,id]);

  const handleSubmit = async () => {
    if (!star) return;
    setDone(true);
    // Firebase에 평가 저장
    try {
      await fbAddRating({ busNo: bus, station, star, tags, comment, userId: "anonymous" });
    } catch(e) { /* Firebase 연결 안 됐을 때 무시 */ }
    setTimeout(() => { onSubmit({bus, station, star, tags, comment}); onClose(); }, 1600);
  };

  const starColor = star >= 4 ? "#FFD700" : star >= 3 ? "#FFA040" : star > 0 ? "#E94560" : "#E2E8F0";
  const mood = star===5?"🤩 최고예요!":star===4?"😊 좋았어요":star===3?"😐 보통이에요":star===2?"😕 별로예요":star===1?"😡 최악이에요":"";

  return (
    <div onClick={onClose} style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,.65)",display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
      <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"24px 24px 0 0",padding:"28px 24px 40px",width:"100%",maxWidth:480,animation:"fadeInUp .35s ease"}}>

        {done ? (
          <div style={{textAlign:"center",padding:"20px 0"}}>
            <div style={{fontSize:64,marginBottom:12,animation:"cardPop .5s ease"}}>🎉</div>
            <div style={{fontWeight:900,fontSize:20,color:"#1A1A2E",marginBottom:6}}>평가 완료!</div>
            <div style={{fontSize:14,color:"#999"}}>소중한 의견 감사해요 😊</div>
          </div>
        ) : (
          <>
            {/* 헤더 */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <div>
                <div style={{fontWeight:900,fontSize:18,color:"#1A1A2E"}}>버스 평가</div>
                <div style={{fontSize:13,color:"#999",marginTop:2}}>{station} · {bus}번 버스</div>
              </div>
              <button onClick={onClose} style={{background:"#F0F4F8",border:"none",borderRadius:"50%",width:34,height:34,fontSize:18,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
            </div>

            {/* 별점 */}
            <div style={{textAlign:"center",marginBottom:20}}>
              <div style={{fontSize:13,color:"#999",marginBottom:10}}>이번 버스 어떠셨나요?</div>
              <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:8}}>
                {[1,2,3,4,5].map(s=>(
                  <button key={s} onMouseEnter={()=>setHover(s)} onMouseLeave={()=>setHover(0)} onClick={()=>{setStar(s);setTags([]);}}
                    style={{background:"none",border:"none",cursor:"pointer",fontSize:42,lineHeight:1,padding:2,transition:"transform .15s",transform:(hover||star)>=s?"scale(1.2)":"scale(1)"}}>
                    <span style={{color:(hover||star)>=s?starColor:"#E2E8F0",filter:(hover||star)>=s?"drop-shadow(0 2px 6px rgba(255,200,0,.5))":"none"}}>★</span>
                  </button>
                ))}
              </div>
              {mood && <div style={{fontWeight:700,fontSize:15,color:starColor,animation:"fadeInUp .2s ease"}}>{mood}</div>}
            </div>

            {/* 빠른 태그 */}
            {activeTags.length>0 && (
              <div style={{marginBottom:16}}>
                <div style={{fontSize:12,color:"#999",marginBottom:8}}>{star>=4?"어떤 점이 좋았나요?":"어떤 점이 아쉬웠나요?"} (복수 선택 가능)</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                  {activeTags.map(t=>(
                    <button key={t.id} onClick={()=>toggleTag(t.id)} style={{padding:"7px 14px",borderRadius:20,border:`2px solid ${tags.includes(t.id)?(star>=4?"#2ECC71":"#E94560"):"#E2E8F0"}`,background:tags.includes(t.id)?(star>=4?"#F0FFF8":"#FFF0F3"):"#fff",color:tags.includes(t.id)?(star>=4?"#27AE60":"#E94560"):"#666",fontFamily:"inherit",fontSize:13,fontWeight:tags.includes(t.id)?700:400,cursor:"pointer",transition:"all .15s"}}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 코멘트 */}
            {star>0 && (
              <div style={{marginBottom:20}}>
                <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="한 줄 코멘트 (선택사항)" maxLength={80}
                  style={{width:"100%",padding:"12px 14px",border:"2px solid #E2E8F0",borderRadius:12,fontFamily:"inherit",fontSize:14,resize:"none",outline:"none",height:70,color:"#2D3748"}}/>
                <div style={{textAlign:"right",fontSize:11,color:"#CCC",marginTop:2}}>{comment.length}/80</div>
              </div>
            )}

            {/* 제출 */}
            <button onClick={handleSubmit} disabled={!star}
              style={{width:"100%",padding:15,borderRadius:14,border:"none",background:star?"linear-gradient(135deg,#27AE60,#2ECC71)":"#E2E8F0",color:star?"#fff":"#AAA",fontFamily:"inherit",fontSize:16,fontWeight:900,cursor:star?"pointer":"default",transition:"all .2s",boxShadow:star?"0 4px 20px rgba(46,204,113,.4)":"none"}}>
              {star ? "평가 제출하기 ✓" : "별점을 선택해주세요"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 승객 앱
// ─────────────────────────────────────────────────────────
// ─────────────────────────────────────────────────────────
// 버스 실시간 추적 — 카카오맵 연동 버전
// ─────────────────────────────────────────────────────────

// ① 카카오맵 API 키 (발급 후 여기 입력)
const KAKAO_MAP_KEY = "";  // https://developers.kakao.com

// ② 노선별 정류장 좌표 목업
//    실제 서비스: 서울 버스 API (data.go.kr) getRouteAndStopInfoByRouteId 로 대체
const ROUTE_STOPS = {
  "140":  [{nm:"강동공영차고지",lat:37.5396,lng:127.1499},{nm:"길동역",lat:37.5397,lng:127.1349},{nm:"천호역",lat:37.5384,lng:127.1238},{nm:"강변역",lat:37.5367,lng:127.0943},{nm:"건대입구",lat:37.5403,lng:127.0702},{nm:"성수역",lat:37.5447,lng:127.0557},{nm:"왕십리역",lat:37.5615,lng:127.0384},{nm:"동대문역",lat:37.5713,lng:127.0097},{nm:"광화문",lat:37.5752,lng:126.9769},{nm:"서울역",lat:37.5547,lng:126.9706}],
  "143":  [{nm:"양재역",lat:37.4847,lng:127.0341},{nm:"강남역",lat:37.4980,lng:127.0276},{nm:"교보타워",lat:37.5032,lng:127.0242},{nm:"을지로",lat:37.5663,lng:127.0099},{nm:"종로",lat:37.5720,lng:126.9876},{nm:"동대문",lat:37.5713,lng:127.0097},{nm:"혜화역",lat:37.5822,lng:127.0020}],
  "472":  [{nm:"영등포역",lat:37.5155,lng:126.9070},{nm:"당산역",lat:37.5340,lng:126.9002},{nm:"합정역",lat:37.5496,lng:126.9137},{nm:"홍대입구",lat:37.5572,lng:126.9248},{nm:"신촌역",lat:37.5553,lng:126.9368},{nm:"이대역",lat:37.5566,lng:126.9461},{nm:"아현역",lat:37.5591,lng:126.9567}],
  "3412": [{nm:"강남역",lat:37.4980,lng:127.0276},{nm:"역삼역",lat:37.5005,lng:127.0365},{nm:"선릉역",lat:37.5047,lng:127.0489},{nm:"삼성역",lat:37.5090,lng:127.0634},{nm:"종합운동장",lat:37.5110,lng:127.0737},{nm:"잠실역",lat:37.5131,lng:127.1004},{nm:"송파",lat:37.5068,lng:127.1148}],
  "9003": [{nm:"인천터미널",lat:37.4549,lng:126.7036},{nm:"부천",lat:37.5037,lng:126.7660},{nm:"광명",lat:37.4784,lng:126.8650},{nm:"금천구",lat:37.4570,lng:126.8952},{nm:"사당역",lat:37.4764,lng:126.9815},{nm:"반포",lat:37.5043,lng:127.0001},{nm:"강남역",lat:37.4980,lng:127.0276}],
  "N13":  [{nm:"강남역",lat:37.4980,lng:127.0276},{nm:"잠실역",lat:37.5131,lng:127.1004},{nm:"천호역",lat:37.5384,lng:127.1238},{nm:"군자역",lat:37.5607,lng:127.0795},{nm:"도봉산",lat:37.6897,lng:127.0462}],
  "2413": [{nm:"강남역",lat:37.4980,lng:127.0276},{nm:"청담역",lat:37.5199,lng:127.0534},{nm:"뚝섬역",lat:37.5473,lng:127.0474},{nm:"군자역",lat:37.5607,lng:127.0795},{nm:"잠실역",lat:37.5131,lng:127.1004}],
};

// 카카오맵 SDK 동적 로드
function loadKakaoMapSDK(appKey) {
  return new Promise((resolve, reject) => {
    if (window.kakao && window.kakao.maps) { resolve(); return; }
    const s = document.createElement("script");
    s.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=${appKey}&autoload=false`;
    s.onload = () => window.kakao.maps.load(resolve);
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

function BusTracker({ busNo, myStation, onBack, onArrived }) {
  const stops      = ROUTE_STOPS[busNo] || [{nm:"출발지",lat:37.56,lng:126.97},{nm:myStation,lat:37.57,lng:127.00}];
  const myIdx      = stops.findIndex(s => s.nm === myStation);
  const targetIdx  = myIdx >= 0 ? myIdx : stops.length - 1;
  const busColor   = busNo.startsWith("N")?"#1A1A2E":parseInt(busNo)>=9000?"#E94560":parseInt(busNo)>=7000?"#E67E22":"#2ECC71";

  const [busPos,    setBusPos]    = useState(Math.max(0, targetIdx - 4));
  const [arrived,   setArrived]   = useState(false);
  const [showRating,setShowRating]= useState(false);
  const [mapReady,  setMapReady]  = useState(false);
  const [mapError,  setMapError]  = useState(false);

  const mapRef       = useRef(null);
  const kakaoMapRef  = useRef(null);
  const busMarkerRef = useRef(null);
  const myMarkerRef  = useRef(null);
  const polylineRef  = useRef(null);

  const remaining = targetIdx - busPos;
  const estMin    = remaining * 2;
  const progress  = targetIdx > 0 ? (busPos / targetIdx) * 100 : 100;

  // ── 카카오맵 초기화
  useEffect(() => {
    if (!KAKAO_MAP_KEY) { setMapError(true); return; }
    loadKakaoMapSDK(KAKAO_MAP_KEY).then(() => {
      if (!mapRef.current) return;
      const K = window.kakao.maps;

      // 지도 생성 (버스 현재 위치 중심)
      const initPos = stops[busPos] || stops[0];
      const center  = new K.LatLng(initPos.lat, initPos.lng);
      const map     = new K.Map(mapRef.current, { center, level: 5 });
      kakaoMapRef.current = map;

      // ── 노선 폴리라인 (전체)
      const fullPath = stops.map(s => new K.LatLng(s.lat, s.lng));
      new K.Polyline({
        path: fullPath,
        strokeWeight: 5,
        strokeColor: busColor,
        strokeOpacity: 0.35,
        strokeStyle: "solid",
      }).setMap(map);

      // ── 지나온 구간 폴리라인 (진한 색)
      polylineRef.current = new K.Polyline({
        path: stops.slice(0, busPos + 1).map(s => new K.LatLng(s.lat, s.lng)),
        strokeWeight: 5,
        strokeColor: busColor,
        strokeOpacity: 0.9,
        strokeStyle: "solid",
      });
      polylineRef.current.setMap(map);

      // ── 정류장 마커 + 라벨 오버레이
      stops.forEach((s, i) => {
        const isMine    = i === targetIdx;
        const isPast    = i < busPos;
        const dotColor  = isMine ? "#E94560" : isPast ? "#CCC" : busColor;
        const dotSize   = isMine ? 22 : 14;

        // 원형 커스텀 오버레이
        const dotHtml = `
          <div style="
            width:${dotSize}px;height:${dotSize}px;border-radius:50%;
            background:${dotColor};border:3px solid #fff;
            box-shadow:${isMine?"0 0 0 5px rgba(233,69,96,.3)":"0 1px 4px rgba(0,0,0,.25)"};
            display:flex;align-items:center;justify-content:center;
            font-size:9px;color:#fff;font-weight:900;
          ">${isMine ? "나" : ""}</div>`;

        new K.CustomOverlay({
          position : new K.LatLng(s.lat, s.lng),
          content  : dotHtml,
          yAnchor  : 0.5,
          zIndex   : isMine ? 5 : 3,
        }).setMap(map);

        // 정류장 이름 라벨 (내 정류장 + 현재 버스 위치만)
        if (isMine || i === busPos) {
          const labelHtml = `
            <div style="
              background:${isMine?"#E94560":"#fff"};
              color:${isMine?"#fff":"#333"};
              border:${isMine?"none":"1px solid #DDD"};
              padding:3px 8px;border-radius:8px;
              font-size:11px;font-weight:700;white-space:nowrap;
              box-shadow:0 2px 6px rgba(0,0,0,.15);
              margin-bottom:6px;
            ">${isMine ? "🚏 " : ""}${s.nm}</div>`;
          new K.CustomOverlay({
            position : new K.LatLng(s.lat, s.lng),
            content  : labelHtml,
            yAnchor  : 2.5,
            zIndex   : 6,
          }).setMap(map);
        }
      });

      // ── 버스 마커 (Marker로 교체 — setPosition 지원)
      const busMarker = new K.Marker({
        position : new K.LatLng(initPos.lat, initPos.lng),
        image    : new K.MarkerImage(
          // 버스 색상에 맞는 기본 마커 이미지 (카카오 기본)
          "https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/markerStar.png",
          new K.Size(28, 40),
          { offset: new K.Point(14, 40) }
        ),
        title : `${busNo}번 버스`,
        zIndex: 10,
      });
      busMarker.setMap(map);
      busMarkerRef.current = busMarker;

      // 버스 번호 말풍선 오버레이
      const busBubble = new K.CustomOverlay({
        position : new K.LatLng(initPos.lat, initPos.lng),
        content  : `<div style="background:${busColor};color:#fff;padding:5px 11px;border-radius:10px;font-size:12px;font-weight:900;box-shadow:0 3px 12px rgba(0,0,0,.3);white-space:nowrap;margin-bottom:52px">🚌 ${busNo}번</div>`,
        yAnchor  : 1,
        zIndex   : 11,
      });
      busBubble.setMap(map);
      myMarkerRef.current = busBubble; // 말풍선 ref로 재사용

      setMapReady(true);
    }).catch(() => setMapError(true));
  }, []);  // eslint-disable-line

  // ── 버스 위치 갱신 → 마커 이동 + 폴리라인 연장 + 지도 패닝
  useEffect(() => {
    if (!mapReady || !kakaoMapRef.current) return;
    const K   = window.kakao.maps;
    const cur = stops[busPos];
    if (!cur) return;
    const pos = new K.LatLng(cur.lat, cur.lng);

    // 마커 + 말풍선 이동
    busMarkerRef.current?.setPosition(pos);
    myMarkerRef.current?.setPosition(pos);

    // 지나온 구간 폴리라인 업데이트
    if (polylineRef.current) {
      polylineRef.current.setPath(
        stops.slice(0, busPos + 1).map(s => new K.LatLng(s.lat, s.lng))
      );
    }

    // 도착 시 지도 마커 색상 변경 (녹색)
    if (arrived) {
      busMarkerRef.current?.setMap(null);
      new K.CustomOverlay({
        position : pos,
        content  : `<div style="background:#2ECC71;color:#fff;padding:6px 14px;border-radius:12px;font-size:13px;font-weight:900;box-shadow:0 3px 12px rgba(46,204,113,.5)">✅ 도착!</div>`,
        zIndex   : 12,
      }).setMap(kakaoMapRef.current);
    }

    // 부드러운 패닝
    kakaoMapRef.current.panTo(pos);
  }, [busPos, mapReady, arrived]);  // eslint-disable-line

  // ── 목업 시뮬레이션: 8초마다 1정류장 전진
  //    실제 서비스: 아래 주석 해제 후 서울버스 API로 교체
  useEffect(() => {
    if (arrived) return;

    /* ── 실제 API 폴링 뼈대 (주석 해제 후 사용)
    const fetchBusPos = async () => {
      const url = `https://ws.bus.go.kr/api/rest/buspos/getBusPosByVehId?ServiceKey=${SEOUL_BUS_API_KEY}&vehId=VEHICLE_ID&resultType=json`;
      const res  = await fetch(url);
      const json = await res.json();
      const gpsX = json.msgBody.itemList[0].gpsX;
      const gpsY = json.msgBody.itemList[0].gpsY;
      // gpsX/Y → 가장 가까운 정류장 인덱스 계산 후 setBusPos(idx)
    };
    const t = setInterval(fetchBusPos, 10000);
    return () => clearInterval(t);
    */

    // 목업 (8초마다 전진)
    const t = setInterval(() => {
      setBusPos(p => {
        if (p >= targetIdx) { setArrived(true); return p; }
        return p + 1;
      });
    }, 8000);
    return () => clearInterval(t);
  }, [arrived, targetIdx]);

  return (
    <div style={{fontFamily:"'Noto Sans KR',sans-serif",background:"#F0F4F8",minHeight:"100vh",maxWidth:480,margin:"0 auto",animation:"fadeIn .3s ease"}}>

      {/* 헤더 */}
      <div style={{background:"linear-gradient(135deg,#1A1A2E,#0F3460)",padding:"16px 20px",position:"sticky",top:0,zIndex:50,boxShadow:"0 2px 20px rgba(0,0,0,.4)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <button onClick={onBack} style={{background:"rgba(255,255,255,.1)",border:"none",borderRadius:8,color:"#fff",padding:"6px 10px",cursor:"pointer",fontSize:13,fontFamily:"inherit"}}>← 뒤로</button>
          <div style={{flex:1}}>
            <div style={{color:"#fff",fontWeight:900,fontSize:16}}>{busNo}번 버스 추적 중 🔴</div>
            <div style={{color:"#8892A4",fontSize:11,marginTop:1}}>내 정류장: {myStation}</div>
          </div>
          <div style={{
            background: arrived ? "#2ECC71" : "#E94560",
            borderRadius:20, padding:"6px 14px", color:"#fff", fontSize:13, fontWeight:900,
            animation: arrived ? "none" : "blinkRed 1.5s ease infinite",
          }}>
            {arrived ? "🚏 도착!" : remaining <= 0 ? "🚨 곧 도착!" : `⏱ ${estMin}분 후`}
          </div>
        </div>
      </div>

      {/* 도착 배너 */}
      {arrived && (
        <div style={{background:"linear-gradient(135deg,#27AE60,#2ECC71)",padding:"20px 24px",textAlign:"center",boxShadow:"0 4px 20px rgba(46,204,113,.5)",animation:"cardPop .5s ease"}}>
          <div style={{fontSize:44,marginBottom:6}}>🚌</div>
          <div style={{color:"#fff",fontWeight:900,fontSize:20,marginBottom:4}}>{busNo}번 버스 도착!</div>
          <div style={{color:"rgba(255,255,255,.9)",fontSize:14,marginBottom:16}}>{myStation}에 도착했어요. 탑승하세요!</div>
          <button onClick={()=>setShowRating(true)} style={{background:"#fff",border:"none",borderRadius:14,padding:"12px 28px",color:"#27AE60",fontFamily:"inherit",fontSize:15,fontWeight:900,cursor:"pointer",boxShadow:"0 2px 12px rgba(0,0,0,.15)"}}>
            ⭐ 버스 평가하기
          </button>
        </div>
      )}

      {/* ── 카카오맵 영역 */}
      {!mapError ? (
        <div style={{position:"relative"}}>
          {/* 실제 카카오맵 */}
          <div ref={mapRef} style={{width:"100%",height:320}}/>

          {/* 로딩 오버레이 */}
          {!mapReady && (
            <div style={{position:"absolute",inset:0,background:"#E8F0E8",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12}}>
              <div style={{width:40,height:40,border:"3px solid #E2E8F0",borderTopColor:"#2ECC71",borderRadius:"50%",animation:"spin .8s linear infinite"}}/>
              <div style={{fontSize:13,color:"#666"}}>카카오맵 불러오는 중...</div>
            </div>
          )}

          {/* 왼쪽 상단: 버스 상태 뱃지 */}
          {mapReady && (
            <div style={{position:"absolute",top:12,left:12,background:"rgba(255,255,255,.97)",borderRadius:14,padding:"8px 14px",boxShadow:"0 2px 12px rgba(0,0,0,.18)",minWidth:100}}>
              <div style={{fontWeight:900,fontSize:14,color:"#1A1A2E"}}>{busNo}번 버스</div>
              <div style={{fontSize:12,fontWeight:700,color:arrived?"#27AE60":"#E94560",marginTop:2}}>
                {arrived ? "✅ 도착 완료" : remaining <= 0 ? "🚨 곧 도착!" : `${remaining}정류장 전`}
              </div>
              {!arrived && <div style={{fontSize:10,color:"#999",marginTop:1}}>약 {estMin}분 후</div>}
            </div>
          )}

          {/* 오른쪽 상단: 줌 컨트롤 */}
          {mapReady && (
            <div style={{position:"absolute",top:12,right:12,display:"flex",flexDirection:"column",gap:4}}>
              <button onClick={()=>kakaoMapRef.current?.setLevel(Math.max(1, kakaoMapRef.current.getLevel()-1))}
                style={{width:34,height:34,background:"rgba(255,255,255,.95)",border:"none",borderRadius:10,fontSize:18,cursor:"pointer",boxShadow:"0 2px 8px rgba(0,0,0,.15)",display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
              <button onClick={()=>kakaoMapRef.current?.setLevel(Math.min(14, kakaoMapRef.current.getLevel()+1))}
                style={{width:34,height:34,background:"rgba(255,255,255,.95)",border:"none",borderRadius:10,fontSize:18,cursor:"pointer",boxShadow:"0 2px 8px rgba(0,0,0,.15)",display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
            </div>
          )}

          {/* 하단: 내 정류장으로 카메라 이동 버튼 */}
          {mapReady && !arrived && (
            <button
              onClick={()=>{
                const K=window.kakao.maps;
                const t=stops[targetIdx];
                kakaoMapRef.current?.panTo(new K.LatLng(t.lat, t.lng));
              }}
              style={{position:"absolute",bottom:12,right:12,background:"#E94560",border:"none",borderRadius:12,padding:"7px 12px",color:"#fff",fontFamily:"inherit",fontSize:11,fontWeight:700,cursor:"pointer",boxShadow:"0 2px 10px rgba(233,69,96,.4)"}}>
              🚏 내 정류장
            </button>
          )}
          {/* 하단: 버스 위치로 카메라 이동 버튼 */}
          {mapReady && !arrived && (
            <button
              onClick={()=>{
                const K=window.kakao.maps;
                const b=stops[busPos];
                kakaoMapRef.current?.panTo(new K.LatLng(b.lat, b.lng));
              }}
              style={{position:"absolute",bottom:12,left:12,background:"#1A1A2E",border:"none",borderRadius:12,padding:"7px 12px",color:"#fff",fontFamily:"inherit",fontSize:11,fontWeight:700,cursor:"pointer",boxShadow:"0 2px 10px rgba(0,0,0,.3)"}}>
              🚌 버스 위치
            </button>
          )}
        </div>
      ) : (
        /* 카카오맵 키 없을 때: 목업 지도 */
        <div style={{position:"relative",height:280,background:"#E8F5E8",overflow:"hidden"}}>
          <svg width="100%" height="280" style={{position:"absolute",inset:0}}>
            {[55,110,165,220].map(y=><line key={y} x1="0" y1={y} x2="480" y2={y} stroke="#D0E8D0" strokeWidth="16"/>)}
            {[70,160,250,340].map(x=><line key={x} x1={x} y1="0" x2={x} y2="280" stroke="#D0E8D0" strokeWidth="10"/>)}
            {[[12,62,46,32],[82,62,60,32],[160,62,64,32],[238,62,74,32],[328,62,60,32],[10,118,48,32],[82,118,58,32],[160,118,64,32],[238,118,74,32],[10,174,50,32],[82,174,58,32],[160,174,64,32],[238,174,74,32],[328,174,62,32]].map(([x,y,w,h],i)=>(
              <rect key={i} x={x} y={y} width={w} height={h} rx="4" fill="#BFDBCF" opacity=".7"/>
            ))}
            {/* 버스 노선 */}
            <line x1="0" y1="140" x2="480" y2="140" stroke={busColor} strokeWidth="6" opacity=".5"/>
            <line x1="0" y1="140" x2="480" y2="140" stroke="#fff" strokeWidth="2" strokeDasharray="18,12"/>
          </svg>
          {/* 정류장 마커들 */}
          {stops.slice(Math.max(0,busPos-1), targetIdx+1).map((s,i,arr) => {
            const isMine = s.nm === myStation;

            return (
              <div key={s.nm} style={{position:"absolute",top:112,left:`${8+(i/Math.max(arr.length-1,1))*84}%`,transform:"translateX(-50%)",textAlign:"center",zIndex:isMine?10:5}}>
                <div style={{width:isMine?22:14,height:isMine?22:14,borderRadius:"50%",background:isMine?"#E94560":"#4A90D9",border:"3px solid #fff",margin:"0 auto 3px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"#fff",fontWeight:900,boxShadow:isMine?"0 0 0 5px rgba(233,69,96,.25)":"0 1px 4px rgba(0,0,0,.2)"}}>
                  {isMine?"나":""}
                </div>
                <div style={{fontSize:9,background:"rgba(255,255,255,.93)",borderRadius:4,padding:"1px 5px",whiteSpace:"nowrap",maxWidth:52,overflow:"hidden",textOverflow:"ellipsis",color:isMine?"#E94560":"#555",fontWeight:isMine?900:400,boxShadow:"0 1px 3px rgba(0,0,0,.1)"}}>
                  {s.nm.length>5?s.nm.slice(0,5)+"…":s.nm}
                </div>
              </div>
            );
          })}
          {/* 버스 아이콘 */}
          <div style={{
            position:"absolute",top:88,zIndex:20,
            left:`${8+(Math.min(busPos-Math.max(0,busPos-1), stops.slice(Math.max(0,busPos-1),targetIdx+1).length-1)/Math.max(stops.slice(Math.max(0,busPos-1),targetIdx+1).length-1,1))*84}%`,
            transform:"translateX(-50%)",
            transition:"left 2s cubic-bezier(.34,1.56,.64,1)",
            animation:"busFloat .8s ease-in-out infinite",
          }}>
            <div style={{background:busColor,color:"#fff",padding:"4px 9px",borderRadius:8,fontSize:11,fontWeight:900,boxShadow:`0 3px 12px ${busColor}99`,whiteSpace:"nowrap"}}>🚌 {busNo}</div>
            <div style={{width:0,height:0,borderLeft:"6px solid transparent",borderRight:"6px solid transparent",borderTop:`8px solid ${busColor}`,margin:"0 auto"}}/>
          </div>
          {/* 키 안내 */}
          <div style={{position:"absolute",bottom:8,right:8,background:"rgba(0,0,0,.55)",borderRadius:8,padding:"5px 10px",fontSize:11,color:"#fff",lineHeight:1.5}}>
            🗝️ KAKAO_MAP_KEY 입력 시<br/>실제 카카오맵으로 전환
          </div>
        </div>
      )}

      <div style={{padding:16}}>
        {/* 프로그레스 카드 */}
        <div style={{background:"#fff",borderRadius:20,padding:20,marginBottom:14,boxShadow:"0 2px 12px rgba(0,0,0,.08)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <div>
              <div style={{fontWeight:900,fontSize:20,color:"#1A1A2E"}}>
                {arrived?"도착 완료 ✅":remaining<=0?"🚨 지금 도착!":remaining===1?"1정류장 전 🔔":`${remaining}정류장 전`}
              </div>
              <div style={{fontSize:13,color:"#999",marginTop:3}}>
                {arrived?`${myStation} 도착`:`약 ${estMin}분 후 · ${myStation}`}
              </div>
            </div>
            <div style={{width:54,height:54,borderRadius:"50%",background:arrived?"#E8FFF2":"#FFF0F3",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,border:`3px solid ${arrived?"#2ECC71":"#E94560"}`,boxShadow:arrived?"0 0 0 5px rgba(46,204,113,.15)":"0 0 0 5px rgba(233,69,96,.1)"}}>
              {arrived?"✅":remaining<=1?"🔔":"🚌"}
            </div>
          </div>
          <div style={{width:"100%",height:14,background:"#F0F4F8",borderRadius:99,overflow:"hidden",marginBottom:8}}>
            <div style={{height:"100%",width:`${progress}%`,background:arrived?"linear-gradient(90deg,#27AE60,#2ECC71)":"linear-gradient(90deg,#E94560,#FF8C69)",borderRadius:99,transition:"width 2s ease",position:"relative",minWidth:20}}>
              <span style={{position:"absolute",right:-8,top:"50%",transform:"translateY(-50%)",fontSize:16}}>🚌</span>
            </div>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#AAA",marginTop:4}}>
            <span>출발지</span>
            <span style={{color:"#E94560",fontWeight:700}}>🚏 {myStation}</span>
          </div>
        </div>

        {/* 정류장 타임라인 */}
        <div style={{background:"#fff",borderRadius:20,padding:"16px 16px 8px",marginBottom:14,boxShadow:"0 2px 12px rgba(0,0,0,.08)"}}>
          <div style={{fontWeight:700,fontSize:14,color:"#2D3748",marginBottom:14}}>🗺️ 노선 정류장</div>
          <div style={{position:"relative"}}>
            <div style={{position:"absolute",left:18,top:8,bottom:8,width:3,background:"#E2E8F0",borderRadius:99,zIndex:0}}/>
            <div style={{position:"absolute",left:18,top:8,width:3,background:busColor,borderRadius:99,transition:"height 2s ease",height:`${(busPos/Math.max(stops.length-1,1))*100}%`,zIndex:1}}/>
            {stops.map((s,i) => {
              const isPast    = i < busPos;
              const isCurrent = i === busPos;
              const isMine    = i === targetIdx;
              return (
                <div key={i} style={{display:"flex",alignItems:"center",gap:12,paddingBottom:i<stops.length-1?14:0,position:"relative",zIndex:2,opacity:isPast?.45:1,transition:"opacity .5s"}}>
                  <div style={{width:39,height:39,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",
                    background:isCurrent?busColor:isMine?"#E94560":isPast?"#E2E8F0":"#fff",
                    border:isCurrent?`3px solid ${busColor}`:isMine?"3px solid #E94560":"2px solid #E2E8F0",
                    boxShadow:isCurrent?`0 0 0 5px ${busColor}22`:isMine?"0 0 0 5px rgba(233,69,96,.15)":"none",
                    color:isCurrent||isMine?"#fff":"#AAA",fontSize:isCurrent?15:13,fontWeight:900,
                    transition:"all .5s ease",
                  }}>
                    {isCurrent?"🚌":isMine?"나":isPast?"✓":`${i+1}`}
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:isCurrent||isMine?900:isPast?400:500,fontSize:13,color:isCurrent?busColor:isMine?"#E94560":isPast?"#BBB":"#2D3748"}}>
                      {s.nm}
                      {isCurrent&&<span style={{fontSize:11,marginLeft:6,background:busColor,color:"#fff",padding:"2px 7px",borderRadius:10}}>버스 여기</span>}
                      {isMine&&!isCurrent&&<span style={{fontSize:11,marginLeft:6,background:"#FFE8EC",color:"#E94560",padding:"2px 7px",borderRadius:10}}>내 정류장</span>}
                    </div>
                    {isCurrent&&!arrived&&<div style={{fontSize:11,color:"#999",marginTop:2}}>{remaining}정류장 후 도착 · 약 {estMin}분</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* API 연동 가이드 */}
        <div style={{background:"linear-gradient(135deg,#1A1A2E,#16213E)",borderRadius:16,padding:"14px 16px",border:"1px solid rgba(46,204,113,.2)",marginBottom:8}}>
          <div style={{color:"#2ECC71",fontWeight:700,fontSize:12,marginBottom:6}}>🔌 실시간 연동 방법</div>
          <div style={{color:"#8892A4",fontSize:11,lineHeight:1.8}}>
            <span style={{color:"#F5A623"}}>1. KAKAO_MAP_KEY</span> — 카카오 개발자센터 발급<br/>
            <span style={{color:"#F5A623"}}>2. 서울버스 API</span> — data.go.kr 승인 후 setBusPos 연결<br/>
            <span style={{color:"#F5A623"}}>3. setInterval 10초</span> — API 폴링으로 위치 갱신
          </div>
        </div>
      </div>

      {showRating && <BusRatingModal bus={busNo} station={myStation} onClose={()=>setShowRating(false)} onSubmit={()=>{setShowRating(false);onArrived&&onArrived();}}/>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 승객 앱
// ─────────────────────────────────────────────────────────
function PassengerApp({ onBack }) {
  const [tab, setTab] = useState("nearby");
  const [phase, setPhase] = useState("idle");
  const [address, setAddress] = useState("");
  const [stations, setStations] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [query, setQuery] = useState("");
  const [ratingModal, setRatingModal] = useState(null);
  const [myRatings, setMyRatings] = useState([]);
  const [tracking, setTracking] = useState(null);
  const [directBusInput, setDirectBusInput] = useState("");

  // 추적 화면
  if (tracking) return (
    <BusTracker
      busNo={tracking.busNo}
      myStation={tracking.station}
      onBack={()=>setTracking(null)}
      onArrived={()=>setTracking(null)}
    />
  );

  const locate = () => {
    setPhase("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setAddress(`위도 ${pos.coords.latitude.toFixed(4)}, 경도 ${pos.coords.longitude.toFixed(4)}`);
        setPhase("loading");
        setTimeout(() => {
          setStations(MOCK_STATIONS);
          setExpanded(MOCK_STATIONS[0].stId);
          setPhase("done");
        }, 1200);
      },
      () => {
        setAddress("강남역 일대 (위치 권한 없음 — 예시 데이터)");
        setPhase("loading");
        setTimeout(() => {
          setStations(MOCK_STATIONS);
          setExpanded(MOCK_STATIONS[0].stId);
          setPhase("done");
        }, 1000);
      },
      {timeout:8000}
    );
  };

  const handleRatingSubmit = (data) => {
    setMyRatings(prev => [{...data, id:Date.now(), time:"방금"}, ...prev]);
  };

  const filtered = MOCK_ROUTES_BUS.filter(r=>r.no.includes(query)||r.start.includes(query)||r.end.includes(query));

  return (
    <div style={{fontFamily:"'Noto Sans KR',sans-serif",background:"#F0F4F8",minHeight:"100vh",maxWidth:480,margin:"0 auto",animation:"fadeIn .4s ease"}}>

      {/* 평가 모달 */}
      {ratingModal && <BusRatingModal bus={ratingModal.bus} station={ratingModal.station} onClose={()=>setRatingModal(null)} onSubmit={handleRatingSubmit}/>}

      <div style={{background:"linear-gradient(135deg,#0B1D2E 0%,#0F3460 100%)",padding:"20px 20px 0",position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 20px rgba(0,0,0,.3)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
          <button onClick={onBack} style={{background:"rgba(255,255,255,.1)",border:"none",borderRadius:8,color:"#fff",padding:"6px 10px",cursor:"pointer",fontSize:13}}>← 뒤로</button>
          <div style={{width:34,height:34,background:"#E94560",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>🚍</div>
          <div>
            <div style={{fontFamily:"'Black Han Sans',sans-serif",color:"#fff",fontSize:18,letterSpacing:1}}>버스찾기</div>
            <div style={{color:"#8892A4",fontSize:10}}>서울 실시간 버스 정보</div>
          </div>
        </div>
        <div style={{display:"flex",gap:8,marginBottom:14}}>
          <input value={query} onChange={e=>{setQuery(e.target.value);setTab("routes");}} placeholder="정류장명 또는 버스 번호" style={{flex:1,padding:"11px 14px",border:"none",borderRadius:12,background:"rgba(255,255,255,.1)",color:"#fff",fontFamily:"inherit",fontSize:14,outline:"none"}}/>
          <button onClick={locate} disabled={phase==="locating"||phase==="loading"} style={{padding:"11px 14px",border:"none",borderRadius:12,background:"#E94560",color:"#fff",fontFamily:"inherit",fontSize:13,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap"}}>📍 내 위치</button>
        </div>
        <div style={{display:"flex",gap:4}}>
          {[{id:"nearby",label:"🗺️ 근처 정류장"},{id:"routes",label:"🔍 노선 검색"},{id:"myrating",label:"⭐ 내 평가"}].map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{flex:1,padding:"10px 0",border:"none",borderRadius:"10px 10px 0 0",cursor:"pointer",background:tab===t.id?"#F0F4F8":"rgba(255,255,255,.08)",color:tab===t.id?"#0B1D2E":"#8892A4",fontFamily:"inherit",fontSize:11,fontWeight:700,transition:"all .2s"}}>{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{padding:16}}>
        {tab==="nearby" && (
          <div>
            {address && (
              <div style={{background:"#fff",borderRadius:16,padding:"12px 16px",marginBottom:16,boxShadow:"0 1px 8px rgba(0,0,0,.06)",display:"flex",alignItems:"center",gap:12}}>
                <div style={{position:"relative",width:16,height:16,flexShrink:0}}>
                  <div style={{width:16,height:16,background:"#2ECC71",borderRadius:"50%",position:"relative",zIndex:1}}/>
                  <div style={{position:"absolute",inset:0,border:"2px solid #2ECC71",borderRadius:"50%",animation:"pulseRing 1.5s ease-out infinite"}}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:13,color:"#2D3748"}}>{address}</div>
                  <div style={{fontSize:11,color:"#999",marginTop:2}}>반경 500m 이내 정류장</div>
                </div>
                <button onClick={locate} style={{background:"#F0F4F8",border:"none",borderRadius:8,padding:"6px 10px",cursor:"pointer",fontSize:15}}>🔄</button>
              </div>
            )}
            {(phase==="locating"||phase==="loading") && (
              <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"60px 20px",gap:16}}>
                <div style={{width:40,height:40,border:"3px solid #E2E8F0",borderTopColor:"#E94560",borderRadius:"50%",animation:"spin .8s linear infinite"}}/>
                <div style={{color:"#999",fontSize:14}}>{phase==="locating"?"📍 위치를 확인하고 있어요...":"🚌 버스 정보를 불러오고 있어요..."}</div>
              </div>
            )}
            {phase==="idle" && (
              <div style={{textAlign:"center",padding:"60px 20px"}}>
                <div style={{fontSize:48,marginBottom:12}}>🗺️</div>
                <div style={{fontWeight:700,fontSize:16,color:"#2D3748",marginBottom:6}}>내 주변 버스 정류장 찾기</div>
                <div style={{fontSize:13,color:"#999",lineHeight:1.6,marginBottom:20}}>📍 내 위치 버튼을 누르면<br/>가장 가까운 정류장과 도착 예정 버스를<br/>실시간으로 알려드려요.</div>
                <button onClick={locate} style={{padding:"12px 28px",background:"#E94560",color:"#fff",border:"none",borderRadius:12,fontFamily:"inherit",fontSize:15,fontWeight:700,cursor:"pointer"}}>📍 지금 내 위치 찾기</button>
              </div>
            )}
            {phase==="done" && (
              <div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:14}}>
                  {[{color:"#2ECC71",label:"간선"},{color:"#E67E22",label:"지선"},{color:"#E94560",label:"광역"},{color:"#1A1A2E",label:"심야"}].map(l=>(
                    <div key={l.label} style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#666"}}>
                      <div style={{width:10,height:10,borderRadius:3,background:l.color}}/>{l.label}
                    </div>
                  ))}
                </div>
                <div style={{fontWeight:900,fontSize:15,color:"#2D3748",marginBottom:10}}>가까운 정류장 <span style={{background:"#E94560",color:"#fff",fontSize:11,padding:"2px 8px",borderRadius:20}}>{stations.length}개</span></div>
                {stations.map((st,si)=>(
                  <div key={st.stId} style={{background:"#fff",borderRadius:16,marginBottom:12,boxShadow:"0 1px 8px rgba(0,0,0,.06)",overflow:"hidden",animation:`slideUp .4s ease ${si*.08}s both`}}>
                    <div onClick={()=>setExpanded(expanded===st.stId?null:st.stId)} style={{padding:"14px 16px 10px",display:"flex",alignItems:"flex-start",justifyContent:"space-between",borderBottom:"1px solid #F7F8FA",cursor:"pointer"}}>
                      <div>
                        <div style={{fontWeight:900,fontSize:15,color:"#1A1A2E"}}>🚏 {st.stNm}</div>
                        <div style={{fontSize:11,color:"#999",marginTop:2}}>정류장 번호 {st.arsId}</div>
                      </div>
                      <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6}}>
                        <span style={{background:"#E8FFF2",color:"#27AE60",fontSize:12,fontWeight:700,padding:"4px 10px",borderRadius:20}}>📍 {st.dist}m</span>
                        <span style={{fontSize:11,color:"#999"}}>{expanded===st.stId?"▲ 접기":"▼ 버스보기"}</span>
                      </div>
                    </div>
                    {expanded===st.stId && st.buses.map((bus,bi)=>{
                      const tc=bColor(bus.busNo);const cc=cColor(bus.congestion);
                      const isSoon=bus.nextArr.includes("1분")||bus.nextArr.includes("2분");
                      const alreadyRated=myRatings.some(r=>r.bus===bus.busNo&&r.station===st.stNm);
                      return(
                        <div key={bi} style={{padding:"10px 16px",borderBottom:bi<st.buses.length-1?"1px solid #F7F8FA":"none"}}>
                          <div style={{display:"flex",alignItems:"center",gap:10}}>
                            <div style={{minWidth:52,padding:"5px 8px",borderRadius:8,background:tc.bg,color:tc.text,fontWeight:900,fontSize:14,textAlign:"center"}}>{bus.busNo}</div>
                            <div style={{flex:1}}>
                              <div style={{fontSize:12,color:"#999"}}>{bus.dir}</div>
                              {bus.congestion!=="-"&&<span style={{fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:20,background:cc.bg,color:cc.text,display:"inline-block",marginTop:3}}>{bus.congestion}</span>}
                            </div>
                            <div style={{textAlign:"right"}}>
                              <div style={{fontWeight:900,fontSize:15,color:isSoon?"#E94560":"#1A1A2E",animation:isSoon?"blinkRed 1s ease infinite":"none"}}>{bus.nextArr}</div>
                              {bus.nextArr2!=="-"&&<div style={{fontSize:11,color:"#999",marginTop:1}}>다음 {bus.nextArr2}</div>}
                            </div>
                          </div>
                          {/* 평가 + 추적 버튼 */}
                          <div style={{marginTop:8,display:"flex",gap:8,justifyContent:"flex-end"}}>
                            <button onClick={()=>setTracking({busNo:bus.busNo,station:st.stNm})}
                              style={{padding:"5px 12px",borderRadius:20,border:"none",background:"linear-gradient(135deg,#1A1A2E,#0F3460)",color:"#fff",fontFamily:"inherit",fontSize:11,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",gap:4}}>
                              🗺️ 추적하기
                            </button>
                            <button onClick={()=>!alreadyRated&&setRatingModal({bus:bus.busNo,station:st.stNm})}
                              style={{padding:"5px 12px",borderRadius:20,border:"none",background:alreadyRated?"#F0F4F8":"linear-gradient(135deg,#F5A623,#FF6B35)",color:alreadyRated?"#AAA":"#fff",fontFamily:"inherit",fontSize:11,fontWeight:700,cursor:alreadyRated?"default":"pointer",display:"flex",alignItems:"center",gap:4}}>
                              {alreadyRated?"✅ 평가완료":"⭐ 평가하기"}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
                <div style={{background:"#FFF9E6",borderRadius:12,padding:"12px 16px",fontSize:12,color:"#856404",lineHeight:1.6}}>⚠️ 현재 <strong>예시 데이터</strong>입니다. API 키 등록 후 실시간 데이터로 전환돼요.</div>
              </div>
            )}
          </div>
        )}

        {tab==="routes" && (
          <div>
            <div style={{background:"#fff",borderRadius:16,padding:16,marginBottom:14,boxShadow:"0 1px 8px rgba(0,0,0,.06)"}}>
              <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="버스 번호 또는 지역명 (예: 143, 강남)" style={{width:"100%",padding:"12px 16px",border:"2px solid #E2E8F0",borderRadius:12,fontFamily:"inherit",fontSize:15,fontWeight:700,outline:"none"}}/>
            </div>
            {filtered.length===0?(
              <div style={{textAlign:"center",padding:"60px 20px"}}>
                <div style={{fontSize:40,marginBottom:12}}>🔍</div>
                <div style={{fontWeight:700,fontSize:16,color:"#2D3748"}}>검색 결과가 없어요</div>
              </div>
            ):filtered.map((r,i)=>{const tc=bColor(r.no);return(
              <div key={r.no} style={{background:"#fff",borderRadius:16,padding:16,marginBottom:10,boxShadow:"0 1px 8px rgba(0,0,0,.06)",animation:`slideUp .3s ease ${i*.06}s both`}}>
                <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
                  <div style={{minWidth:58,padding:"8px 10px",borderRadius:10,background:tc.bg,color:tc.text,fontWeight:900,fontSize:16,textAlign:"center"}}>{r.no}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:14,color:"#1A1A2E"}}>{r.start} → {r.end}</div>
                    <div style={{fontSize:12,color:"#666",marginTop:3}}>정류장 {r.stops}개 · 배차 {r.interval}</div>
                  </div>
                  <div style={{fontSize:11,color:"#999",fontWeight:700}}>{r.type}</div>
                </div>
                {/* 노선에서 바로 추적 */}
                <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
                  <button onClick={()=>setTracking({busNo:r.no,station:r.end})}
                    style={{padding:"6px 14px",borderRadius:20,border:"none",background:"linear-gradient(135deg,#1A1A2E,#0F3460)",color:"#fff",fontFamily:"inherit",fontSize:11,fontWeight:700,cursor:"pointer"}}>
                    🗺️ 추적하기
                  </button>
                  <button onClick={()=>setRatingModal({bus:r.no,station:r.end})}
                    style={{padding:"6px 14px",borderRadius:20,border:"none",background:"linear-gradient(135deg,#F5A623,#FF6B35)",color:"#fff",fontFamily:"inherit",fontSize:11,fontWeight:700,cursor:"pointer"}}>
                    ⭐ 평가하기
                  </button>
                </div>
              </div>
            );})}
            <div style={{background:"#FFF9E6",borderRadius:12,padding:"12px 16px",fontSize:12,color:"#856404",lineHeight:1.6,marginTop:4}}>⚠️ 현재 <strong>예시 노선</strong>입니다. API 키 등록 후 전체 서울 노선 검색이 가능해요.</div>
          </div>
        )}

        {tab==="myrating" && (
          <div>
            {/* 직접 추적/평가 입력 */}
            <div style={{background:"linear-gradient(135deg,#1A1A2E,#0F3460)",borderRadius:20,padding:20,marginBottom:16,border:"1px solid rgba(245,166,35,.2)"}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                <div style={{fontSize:32}}>🚌</div>
                <div>
                  <div style={{color:"#fff",fontWeight:900,fontSize:16}}>버스 직접 입력</div>
                  <div style={{color:"#8892A4",fontSize:12,marginTop:2}}>번호를 입력하고 추적하거나 평가해요</div>
                </div>
              </div>
              <div style={{display:"flex",gap:8,marginBottom:8}}>
                <input value={directBusInput} onChange={e=>setDirectBusInput(e.target.value)} placeholder="버스 번호 (예: 143)" style={{flex:1,padding:"11px 14px",border:"2px solid rgba(255,255,255,.15)",borderRadius:12,background:"rgba(255,255,255,.08)",color:"#fff",fontFamily:"inherit",fontSize:15,fontWeight:700,outline:"none"}}/>
              </div>
              <div style={{display:"flex",gap:8}}>
                <button onClick={()=>{if(directBusInput.trim())setTracking({busNo:directBusInput.trim(),station:"직접 입력"});}}
                  style={{flex:1,padding:"11px 0",border:"none",borderRadius:12,background:"linear-gradient(135deg,#0F3460,#4A90D9)",color:"#fff",fontFamily:"inherit",fontSize:13,fontWeight:700,cursor:"pointer"}}>
                  🗺️ 추적하기
                </button>
                <button onClick={()=>{if(directBusInput.trim())setRatingModal({bus:directBusInput.trim(),station:"직접 입력"});}}
                  style={{flex:1,padding:"11px 0",border:"none",borderRadius:12,background:"linear-gradient(135deg,#F5A623,#FF6B35)",color:"#fff",fontFamily:"inherit",fontSize:13,fontWeight:700,cursor:"pointer"}}>
                  ⭐ 평가하기
                </button>
              </div>
            </div>

            {/* 내 평가 히스토리 */}
            <div style={{fontWeight:900,fontSize:15,color:"#2D3748",marginBottom:10}}>내 평가 기록
              {myRatings.length>0&&<span style={{background:"#E94560",color:"#fff",fontSize:11,padding:"2px 8px",borderRadius:20,marginLeft:8}}>{myRatings.length}건</span>}
            </div>

            {myRatings.length===0 ? (
              <div style={{textAlign:"center",padding:"50px 20px"}}>
                <div style={{fontSize:52,marginBottom:12}}>🚌</div>
                <div style={{fontWeight:700,fontSize:15,color:"#2D3748",marginBottom:6}}>아직 평가한 버스가 없어요</div>
                <div style={{fontSize:13,color:"#999",lineHeight:1.6}}>버스를 타고 내린 후<br/>⭐ 평가하기 버튼을 눌러보세요!</div>
              </div>
            ) : myRatings.map((r,i)=>{
              const starFilled = Array.from({length:5},(_,j)=>j<r.star?"★":"☆").join("");
              const starColor = r.star>=4?"#FFD700":r.star>=3?"#FFA040":"#E94560";
              return(
                <div key={r.id} style={{background:"#fff",borderRadius:16,padding:16,marginBottom:12,boxShadow:"0 1px 8px rgba(0,0,0,.06)",animation:`slideUp .3s ease ${i*.06}s both`}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <div style={{...bColor(r.bus),minWidth:50,padding:"5px 8px",borderRadius:8,fontWeight:900,fontSize:15,textAlign:"center",background:bColor(r.bus).bg,color:bColor(r.bus).text}}>{r.bus}번</div>
                      <div>
                        <div style={{fontWeight:700,fontSize:13,color:"#2D3748"}}>{r.station}</div>
                        <div style={{fontSize:11,color:"#999",marginTop:1}}>{r.time}</div>
                      </div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:20,letterSpacing:1,color:starColor}}>{starFilled}</div>
                    </div>
                  </div>
                  {r.tags.length>0&&(
                    <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:r.comment?8:0}}>
                      {r.tags.map(t=>{
                        const tag=[...QUICK_TAGS,...BAD_TAGS].find(x=>x.id===t);
                        return tag?<span key={t} style={{background:"#F0F4F8",color:"#555",fontSize:11,padding:"3px 9px",borderRadius:20}}>{tag.label}</span>:null;
                      })}
                    </div>
                  )}
                  {r.comment&&<div style={{fontSize:13,color:"#4A5568",fontStyle:"italic",borderTop:"1px solid #F7F8FA",paddingTop:8,marginTop:4}}>"{r.comment}"</div>}
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div style={{height:32}}/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// 루트 — 전체 흐름 관리
// ─────────────────────────────────────────────────────────
export default function App() {
  const [phase, setPhase] = useState("splash"); // splash | select | login | driver | passenger
  const [user, setUser] = useState(null); // { name, avatar, provider }

  const handleLogin = (userData) => {
    setUser(userData);
    setPhase("driver");
  };

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      {phase === "splash"    && <Splash onDone={() => setPhase("select")} />}
      {phase === "select"    && <RoleSelect onSelect={role => role === "driver" ? setPhase("login") : setPhase(role)} />}
      {phase === "login"     && <DriverLogin onBack={() => setPhase("select")} onLogin={handleLogin} />}
      {phase === "driver"    && <DriverApp onBack={() => setPhase("select")} user={user} />}
      {phase === "passenger" && <PassengerApp onBack={() => setPhase("select")} />}
      {phase === "jobs"      && <JobBoard onBack={() => setPhase("select")} />}
    </>
  );

}
