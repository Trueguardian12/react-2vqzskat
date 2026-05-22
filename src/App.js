import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
const COURSES = [
  {id:"115001",name:"Military Sciences",        nameAr:"العلوم العسكرية",              cr:3, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"116101",name:"National Education",        nameAr:"التربية الوطنية",              cr:3, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"116102",name:"Leadership & Innovation",   nameAr:"القيادة والابتكار",            cr:3, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"116103",name:"Arabic Comm. Skills",       nameAr:"مهارات التواصل العربي",        cr:3, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"116108",name:"English Comm. 1",           nameAr:"التواصل بالإنجليزية 1",        cr:3, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"116107",name:"English Comm. 2",           nameAr:"التواصل بالإنجليزية 2",        cr:3, cat:"univ",   pre:["116108"],          conc:false, uncertain:false},
  {id:"116109",name:"Community Service",         nameAr:"خدمة المجتمع",                cr:0, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"116105",name:"Thinking Skills",           nameAr:"مهارات التفكير",               cr:3, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"116106",name:"Economic Culture",          nameAr:"الثقافة الاقتصادية",           cr:3, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"116111",name:"Language Skills 1",         nameAr:"مهارات اللغة 1",               cr:3, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"116112",name:"Language Skills 2",         nameAr:"مهارات اللغة 2",               cr:3, cat:"univ",   pre:["116111"],          conc:false, uncertain:false},
  {id:"116113",name:"Language Skills 3",         nameAr:"مهارات اللغة 3",               cr:3, cat:"univ",   pre:["116112"],          conc:false, uncertain:false},
  {id:"116114",name:"Project Mgmt. Intro",       nameAr:"مقدمة إدارة المشاريع",         cr:3, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"116143",name:"Legal Culture",             nameAr:"الثقافة القانونية",            cr:3, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"216102",name:"Data Analysis Skills",      nameAr:"مهارات تحليل البيانات",        cr:3, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"216104",name:"Digital Culture",           nameAr:"الثقافة الرقمية",              cr:3, cat:"univ",   pre:[],                  conc:false, uncertain:false},
  {id:"216111",name:"Calculus 1",                nameAr:"تفاضل وتكامل 1",               cr:3, cat:"college",pre:[],                  conc:false, uncertain:false},
  {id:"250102",name:"Calculus 2",                nameAr:"تفاضل وتكامل 2",               cr:3, cat:"college",pre:["216111"],          conc:false, uncertain:false},
  {id:"216131",name:"Physics 1",                 nameAr:"فيزياء 1",                     cr:3, cat:"college",pre:[],                  conc:false, uncertain:false},
  {id:"216132",name:"Physics 2",                 nameAr:"فيزياء 2",                     cr:3, cat:"college",pre:["216131"],          conc:false, uncertain:false},
  {id:"620130",name:"Eng. Drawing Manual",       nameAr:"رسم هندسي يدوي",              cr:1, cat:"college",pre:[],                  conc:false, uncertain:false},
  {id:"620132",name:"Eng. Drawing CAD",          nameAr:"رسم هندسي حاسوبي",            cr:1, cat:"college",pre:["620130"],          conc:false, uncertain:false},
  {id:"610263",name:"Programming Language",      nameAr:"لغة البرمجة",                  cr:3, cat:"college",pre:[],                  conc:false, uncertain:false},
  {id:"216099",name:"Eng. Workshop 1",           nameAr:"المشغل الهندسي 1",            cr:1, cat:"college",pre:[],                  conc:false, uncertain:false},
  {id:"062172",name:"Eng. Workshop 2",           nameAr:"المشغل الهندسي 2",            cr:1, cat:"support",pre:["216099"],          conc:false, uncertain:false},
  {id:"640253",name:"Engineering Skills",        nameAr:"المهارات الهندسية",            cr:3, cat:"college",pre:["116108"],          conc:false, uncertain:false},
  {id:"610550",name:"Eng. Entrepreneurship",     nameAr:"ريادة الأعمال الهندسية",       cr:3, cat:"college",pre:["640253"],          conc:false, uncertain:false},
  {id:"216141",name:"Chemistry 1",               nameAr:"كيمياء 1",                     cr:3, cat:"support",pre:[],                  conc:false, uncertain:false},
  {id:"216143",name:"Chemistry Lab",             nameAr:"مختبر الكيمياء",               cr:1, cat:"support",pre:["216141"],          conc:true,  uncertain:false},
  {id:"250202",name:"Calculus 3",                nameAr:"تفاضل وتكامل 3",               cr:3, cat:"support",pre:["250102"],          conc:false, uncertain:false},
  {id:"250205",name:"Linear Alg. & Vectors",     nameAr:"جبر خطي وحساب متجهات",        cr:3, cat:"support",pre:["250102"],          conc:false, uncertain:false},
  {id:"620171",name:"Eng. Analysis 1",           nameAr:"تحليل هندسي 1",                cr:3, cat:"support",pre:["250102"],          conc:false, uncertain:false},
  {id:"610262",name:"Eng. Analysis 2",           nameAr:"تحليل هندسي 2",                cr:3, cat:"support",pre:["620171"],          conc:false, uncertain:false},
  {id:"610260",name:"Probability & RV",          nameAr:"احتمالات ومتغيرات عشوائية",   cr:3, cat:"support",pre:["250102"],          conc:false, uncertain:true},
  {id:"610364",name:"Applied Probability",       nameAr:"احتمالات تطبيقية",            cr:3, cat:"support",pre:["610260"],          conc:false, uncertain:false},
  {id:"610211",name:"Circuits 1",                nameAr:"دوائر كهربائية 1",             cr:3, cat:"dept",   pre:["216132"],          conc:false, uncertain:false},
  {id:"610212",name:"Circuits 2",                nameAr:"دوائر كهربائية 2",             cr:3, cat:"dept",   pre:["610211"],          conc:false, uncertain:false},
  {id:"610216",name:"Circuits Lab",              nameAr:"مختبر الدوائر الكهربائية",    cr:1, cat:"dept",   pre:["610211"],          conc:true,  uncertain:false},
  {id:"610220",name:"Logic Circuits",            nameAr:"دوائر منطقية",                 cr:3, cat:"dept",   pre:["610263"],          conc:false, uncertain:false},
  {id:"610222",name:"Logic Circuits Lab",        nameAr:"مختبر الدوائر المنطقية",      cr:1, cat:"dept",   pre:["610220"],          conc:true,  uncertain:false},
  {id:"610242",name:"Electronics 1",             nameAr:"إلكترونيات 1",                 cr:3, cat:"dept",   pre:["610211"],          conc:false, uncertain:false},
  {id:"610342",name:"Electronics 2",             nameAr:"إلكترونيات 2",                 cr:3, cat:"dept",   pre:["610242"],          conc:false, uncertain:false},
  {id:"610343",name:"Electronics Lab",           nameAr:"مختبر الإلكترونيات",          cr:1, cat:"dept",   pre:["610242"],          conc:true,  uncertain:false},
  {id:"610313",name:"Electromagnetics",          nameAr:"كهرومغناطيسية",                cr:3, cat:"dept",   pre:["250205"],          conc:false, uncertain:false},
  {id:"610314",name:"Electric Machines 1",       nameAr:"آلات كهربائية 1",              cr:3, cat:"dept",   pre:["610313"],          conc:false, uncertain:false},
  {id:"610316",name:"Machines Lab",              nameAr:"مختبر الآلات الكهربائية",     cr:1, cat:"dept",   pre:["610314"],          conc:true,  uncertain:false},
  {id:"610323",name:"Microprocessors",           nameAr:"معالجات دقيقة",                cr:3, cat:"dept",   pre:["610220"],          conc:false, uncertain:false},
  {id:"610324",name:"Microprocessors Lab",       nameAr:"مختبر المعالجات الدقيقة",    cr:1, cat:"dept",   pre:["610323"],          conc:true,  uncertain:false},
  {id:"610325",name:"Signals & Systems",         nameAr:"إشارات وأنظمة",               cr:3, cat:"dept",   pre:["610260"],          conc:false, uncertain:false},
  {id:"610332",name:"Instrumentation",           nameAr:"أجهزة وقياس",                  cr:3, cat:"dept",   pre:["610242"],          conc:false, uncertain:false},
  {id:"610344",name:"Digital Electronics",       nameAr:"إلكترونيات رقمية",             cr:3, cat:"dept",   pre:["610242"],          conc:false, uncertain:false},
  {id:"610411",name:"Power Systems 1",           nameAr:"أنظمة قدرة 1",                 cr:3, cat:"adv",    pre:["610314"],          conc:false, uncertain:false},
  {id:"610412",name:"Power Systems 2",           nameAr:"أنظمة قدرة 2",                 cr:3, cat:"adv",    pre:["610262","610411"], conc:false, uncertain:false},
  {id:"610417",name:"Power Systems Lab",         nameAr:"مختبر أنظمة القدرة",           cr:1, cat:"adv",    pre:["610411"],          conc:true,  uncertain:false},
  {id:"610414",name:"Automatic Control",         nameAr:"تحكم آلي",                     cr:3, cat:"adv",    pre:["610332","610260"], conc:false, uncertain:false},
  {id:"610416",name:"Auto. Control Lab",         nameAr:"مختبر التحكم الآلي",           cr:1, cat:"adv",    pre:["610414"],          conc:true,  uncertain:false},
  {id:"610420",name:"Analog Communications",     nameAr:"اتصالات تناظرية",              cr:3, cat:"adv",    pre:["610325"],          conc:false, uncertain:false},
  {id:"610428",name:"Comms. Lab",                nameAr:"مختبر الاتصالات",              cr:1, cat:"adv",    pre:["610420"],          conc:true,  uncertain:false},
  {id:"610424",name:"Embedded Systems",          nameAr:"أنظمة مدمجة",                  cr:3, cat:"adv",    pre:["610323"],          conc:false, uncertain:false},
  {id:"610513",name:"Power Net. Protection",     nameAr:"حماية شبكات القدرة",           cr:3, cat:"adv",    pre:["610411"],          conc:false, uncertain:false},
  {id:"610514",name:"Electric Machines 2",       nameAr:"آلات كهربائية 2",              cr:3, cat:"adv",    pre:["610314"],          conc:false, uncertain:false},
  {id:"610526",name:"Communication Circuits",    nameAr:"دوائر الاتصالات",              cr:3, cat:"adv",    pre:["610242","610420"], conc:false, uncertain:false},
  {id:"610530",name:"Power Electronics",         nameAr:"إلكترونيات القدرة",            cr:3, cat:"adv",    pre:["610242","610420"], conc:false, uncertain:false},
  {id:"611341",name:"Renewable Energy Intro",    nameAr:"مقدمة في الطاقة المتجددة",     cr:3, cat:"adv",    pre:["610412"],          conc:false, uncertain:false},
  {id:"640458",name:"Reverse Engineering",       nameAr:"هندسة عكسية",                  cr:3, cat:"adv",    pre:["640253"],          conc:false, uncertain:false},
  {id:"610499",name:"Eng. Internship",           nameAr:"تدريب ميداني",                 cr:3, cat:"adv",    pre:[],                  conc:false, uncertain:false},
  {id:"610440",name:"Grad. Project 1",           nameAr:"مشروع تخرج 1",                 cr:1, cat:"adv",    pre:[],                  conc:false, uncertain:false},
  {id:"610540",name:"Grad. Project 2",           nameAr:"مشروع تخرج 2",                 cr:2, cat:"adv",    pre:["610440","610499"], conc:false, uncertain:false},
  {id:"610419",name:"Power Supply Systems",      nameAr:"أنظمة إمداد القدرة",           cr:3, cat:"elec",   pre:["610411"],          conc:false, uncertain:false},
  {id:"610510",name:"Measurement & Sensors",     nameAr:"قياس واستشعار",                cr:3, cat:"elec",   pre:["610412"],          conc:false, uncertain:false},
  {id:"610515",name:"Power Network Design",      nameAr:"تصميم شبكات القدرة",           cr:3, cat:"elec",   pre:["610411"],          conc:false, uncertain:false},
  {id:"610516",name:"Special Topics EE",         nameAr:"موضوعات خاصة",                 cr:3, cat:"elec",   pre:[],                  conc:false, uncertain:false},
  {id:"610520",name:"Power Systems Control",     nameAr:"تحكم في أنظمة القدرة",         cr:3, cat:"elec",   pre:["610411"],          conc:false, uncertain:false},
  {id:"610586",name:"Power Protection 2",        nameAr:"حماية القدرة 2",               cr:3, cat:"elec",   pre:["610411"],          conc:false, uncertain:false},
];

const CATS = {
  univ:    {label:"University",   labelAr:"جامعة",    color:"#60a5fa"},
  college: {label:"College",      labelAr:"كلية",     color:"#34d399"},
  support: {label:"Support",      labelAr:"داعمة",    color:"#fbbf24"},
  dept:    {label:"Core",         labelAr:"القسم",    color:"#f87171"},
  adv:     {label:"Advanced",     labelAr:"متقدم",    color:"#c084fc"},
  elec:    {label:"Electives",    labelAr:"اختياري",  color:"#94a3b8"},
};

const NW=158, NH=80, HG=52, VG=8;

function computeLayout(){
  const map=Object.fromEntries(COURSES.map(c=>[c.id,c]));
  const memo={};
  function lvl(id,stk=new Set()){
    if(memo[id]!==undefined)return memo[id];
    if(stk.has(id))return(memo[id]=0);
    const c=map[id];
    if(!c||!c.pre.length)return(memo[id]=0);
    stk.add(id);
    const ms=c.pre.filter(p=>map[p]).map(p=>lvl(p,new Set(stk)));
    return(memo[id]=ms.length?1+Math.max(...ms):0);
  }
  COURSES.forEach(c=>lvl(c.id));
  const catOrd={univ:0,college:1,support:2,dept:3,adv:4,elec:5};
  const byLvl={};
  COURSES.forEach(c=>{const l=memo[c.id]||0;(byLvl[l]=byLvl[l]||[]).push(c);});
  Object.values(byLvl).forEach(arr=>arr.sort((a,b)=>(catOrd[a.cat]||0)-(catOrd[b.cat]||0)||a.id.localeCompare(b.id)));
  const pos={};
  Object.entries(byLvl).forEach(([l,nodes])=>nodes.forEach((c,i)=>{pos[c.id]={x:+l*(NW+HG),y:i*(NH+VG)};}));
  return pos;
}

const POS=computeLayout();
const CMAP=Object.fromEntries(COURSES.map(c=>[c.id,c]));
const EDGES=COURSES.flatMap(c=>c.pre.filter(p=>POS[p]&&POS[c.id]).map(p=>({from:p,to:c.id,conc:c.conc})));

const DESC={};
function getDesc(id){
  if(DESC[id])return DESC[id];
  const res=new Set(),q=[id];
  while(q.length){const cur=q.shift();for(const c of COURSES){if(!res.has(c.id)&&c.pre.includes(cur)){res.add(c.id);q.push(c.id);}}}
  return(DESC[id]=res);
}
COURSES.forEach(c=>getDesc(c.id));
const TERMINAL=new Set(COURSES.filter(c=>getDesc(c.id).size===0).map(c=>c.id));

function tw(t,m){
  if(t.length<=m)return[t,""];
  const w=t.split(" ");let a="",b="";
  for(const x of w){if((a+" "+x).trim().length<=m)a=(a+" "+x).trim();else b=(b+" "+x).trim();}
  return[a,b.length>m?b.slice(0,m-1)+"…":b];
}

export default function App(){
  const[tf,setTf]=useState({x:24,y:24,s:0.5});
  const[sel,setSel]=useState(null);
  const[completed,setCompleted]=useState(()=>{
    try{const s=localStorage.getItem('ee-progress');return s?new Set(JSON.parse(s)):new Set();}
    catch{return new Set();}
  });
  const[tracker,setTracker]=useState(false);
  const clearAll=()=>{setCompleted(new Set());try{localStorage.removeItem('ee-progress');}catch{}};
  const[tab,setTab]=useState("available");
  const[search,setSearch]=useState("");
  const[catF,setCatF]=useState("all");
  const svgRef=useRef(null);
  const dragRef=useRef(null);
  const pinchRef=useRef(null);

  // 160hr = graduation target. Raw COURSES sum ~187 because all elective OPTIONS listed.
  const TOTAL_HR=160;
  const isMandatory=c=>c.note!=="Elective"&&c.note!=="Dept. approv.";
  const MIN_CR={"610499":115,"610440":100}; // credit-hour gates, not prereq-based
  const selC=sel?CMAP[sel]:null;
  const prereqs=sel?new Set(CMAP[sel]?.pre||[]):new Set();
  const unlocks=sel?new Set(COURSES.filter(c=>c.pre.includes(sel)).map(c=>c.id)):new Set();
  const doneCredits=useMemo(()=>COURSES.filter(c=>completed.has(c.id)).reduce((s,c)=>s+c.cr,0),[completed]);
  const available=useMemo(()=>COURSES.filter(c=>
    !completed.has(c.id)&&
    c.pre.every(p=>completed.has(p))&&
    (MIN_CR[c.id]===undefined||doneCredits>=MIN_CR[c.id])
  ),[completed,doneCredits]);
  const smartPicks=useMemo(()=>[...available].map(c=>({...c,score:getDesc(c.id).size})).sort((a,b)=>b.score-a.score).slice(0,8),[available]);
  const terminalLeft=useMemo(()=>COURSES.filter(c=>!completed.has(c.id)&&TERMINAL.has(c.id)),[completed]);
  const toggle=id=>setCompleted(s=>{const n=new Set(s);n.has(id)?n.delete(id):n.add(id);return n;});
  // Auto-save to browser localStorage whenever progress changes
  useEffect(()=>{
    try{localStorage.setItem('ee-progress',JSON.stringify([...completed]));}catch{}
  },[completed]);

  const filtered=useMemo(()=>{
    const q=search.toLowerCase().trim();
    let cs=COURSES;
    if(q)cs=cs.filter(c=>c.name.toLowerCase().includes(q)||c.nameAr.includes(q)||c.id.includes(q));
    if(catF!=="all")cs=cs.filter(c=>c.cat===catF);
    return cs;
  },[search,catF]);

  const avCount=available.length;
  const termCount=terminalLeft.length;

  const zoom=useCallback((f,cx,cy)=>{
    setTf(t=>{const s2=Math.min(3,Math.max(0.1,t.s*f));const r=s2/t.s;return{s:s2,x:cx-r*(cx-t.x),y:cy-r*(cy-t.y)};});
  },[]);

  useEffect(()=>{
    const el=svgRef.current;if(!el)return;
    const rb=()=>el.getBoundingClientRect();
    const onW=e=>{e.preventDefault();const b=rb();zoom(e.deltaY<0?1.12:0.9,e.clientX-b.left,e.clientY-b.top);};
    const onTM=e=>{
      e.preventDefault();
      if(e.touches.length===1&&dragRef.current){
        const{sx,sy,tx,ty}=dragRef.current;
        setTf(t=>({...t,x:tx+e.touches[0].clientX-sx,y:ty+e.touches[0].clientY-sy}));
      }else if(e.touches.length===2&&pinchRef.current){
        const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
        const b=rb();
        zoom(d/pinchRef.current,(e.touches[0].clientX+e.touches[1].clientX)/2-b.left,(e.touches[0].clientY+e.touches[1].clientY)/2-b.top);
        pinchRef.current=d;
      }
    };
    el.addEventListener("wheel",onW,{passive:false});
    el.addEventListener("touchmove",onTM,{passive:false});
    return()=>{el.removeEventListener("wheel",onW);el.removeEventListener("touchmove",onTM);};
  },[zoom]);

  const onMD=e=>{if(e.target.closest("[data-node]"))return;dragRef.current={sx:e.clientX,sy:e.clientY,tx:tf.x,ty:tf.y};};
  const onMM=e=>{if(!dragRef.current)return;const{sx,sy,tx,ty}=dragRef.current;setTf(t=>({...t,x:tx+e.clientX-sx,y:ty+e.clientY-sy}));};
  const onMU=()=>{dragRef.current=null;};
  const onTS=e=>{
    if(e.touches.length===1){dragRef.current={sx:e.touches[0].clientX,sy:e.touches[0].clientY,tx:tf.x,ty:tf.y};pinchRef.current=null;}
    else if(e.touches.length===2){dragRef.current=null;pinchRef.current=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);}
  };
  const onTE=()=>{dragRef.current=null;pinchRef.current=null;};

  // shared tab data
  const tabData={
    available: filtered.filter(c=>!completed.has(c.id)&&c.pre.every(p=>completed.has(p))),
    smart: filtered.filter(c=>!completed.has(c.id)&&c.pre.every(p=>completed.has(p))).map(c=>({...c,score:getDesc(c.id).size})).sort((a,b)=>b.score-a.score).slice(0,8),
    terminal: filtered.filter(c=>!completed.has(c.id)&&TERMINAL.has(c.id)),
    all: filtered,
  };

  const TRCK_W=380;

  return(
    <div style={{width:"100%",height:"100vh",overflow:"hidden",background:"#070c12",fontFamily:"'Courier New',monospace",userSelect:"none",position:"relative"}}>

      {/* Grid */}
      <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",opacity:0.045}}>
        <defs>
          <pattern id="g1" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0L0 0 0 40" fill="none" stroke="#4a9eff" strokeWidth="0.5"/></pattern>
          <pattern id="g2" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0L0 0 0 200" fill="none" stroke="#4a9eff" strokeWidth="1.5"/></pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#g1)"/>
        <rect width="100%" height="100%" fill="url(#g2)"/>
      </svg>

      {/* ── Left legend panel ────────────────────────────────────────────── */}
      <div style={{position:"absolute",top:12,left:12,zIndex:20,background:"rgba(7,12,18,0.95)",border:"1px solid #162a42",borderRadius:10,padding:"12px 14px",backdropFilter:"blur(10px)",minWidth:190,maxWidth:210}}>
        <div style={{color:"#60a5fa",fontWeight:700,fontSize:13,letterSpacing:1.5,marginBottom:1}}>⚡ خطة الدراسة</div>
        <div style={{color:"#1e4060",fontSize:8.5,letterSpacing:0.5,marginBottom:10}}>Philadelphia University · EE · 160 cr</div>

        {Object.entries(CATS).map(([k,v])=>(
          <div key={k} style={{display:"flex",alignItems:"center",gap:7,marginBottom:3}}>
            <div style={{width:8,height:8,borderRadius:2,background:v.color,flexShrink:0,boxShadow:`0 0 4px ${v.color}60`}}/>
            <span style={{color:"#5a8ab0",fontSize:9}}>{v.label}</span>
            <span style={{color:"#2a4a6a",fontSize:8.5,fontFamily:"Arial,sans-serif"}}>{v.labelAr}</span>
          </div>
        ))}

        <div style={{marginTop:8,paddingTop:7,borderTop:"1px solid #162a42",display:"flex",gap:12,alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:5}}>
            <svg width="22" height="8"><line x1="0" y1="4" x2="22" y2="4" stroke="#f97316" strokeWidth="1.5" strokeDasharray="4,2"/></svg>
            <span style={{color:"#f97316",fontSize:8}}>╌</span>
          </div>
          <div style={{color:"#fbbf24",fontSize:9}}>⚠</div>
          <div style={{color:"#34d399",fontSize:10}}>✓</div>
        </div>

        {/* Selected course */}
        {selC&&(
          <div style={{marginTop:9,padding:"9px 10px",background:"rgba(16,32,56,0.6)",border:`1px solid ${CATS[selC.cat]?.color}35`,borderRadius:8}}>
            <div style={{color:CATS[selC.cat]?.color,fontWeight:700,fontSize:11,marginBottom:2,lineHeight:1.3}}>{selC.name}</div>
            <div style={{color:"#3a6a8a",fontSize:10,marginBottom:5,fontFamily:"Arial,sans-serif",direction:"rtl",textAlign:"right"}}>{selC.nameAr}</div>
            <div style={{display:"flex",gap:6,marginBottom:6,flexWrap:"wrap"}}>
              <span style={{background:"#0d1f38",color:"#4a7aaa",fontSize:7.5,padding:"2px 6px",borderRadius:4}}>{selC.id}</span>
              <span style={{background:"#0d1f38",color:"#4a7aaa",fontSize:7.5,padding:"2px 6px",borderRadius:4}}>{selC.cr}cr</span>
              {selC.uncertain&&<span style={{background:"#2a1a00",color:"#f59e0b",fontSize:7.5,padding:"2px 6px",borderRadius:4}}>⚠ verify</span>}
              {selC.conc&&<span style={{background:"#1a1000",color:"#f97316",fontSize:7.5,padding:"2px 6px",borderRadius:4}}>╌ concurrent</span>}
            </div>

            {prereqs.size>0&&(
              <div style={{marginBottom:6}}>
                <div style={{color:"#f87171",fontSize:7.5,fontWeight:700,letterSpacing:0.8,marginBottom:4}}>REQUIRES ({prereqs.size})</div>
                {[...prereqs].map(id=>(
                  <div key={id} onClick={()=>setSel(id)} style={{marginBottom:4,paddingLeft:8,borderLeft:"2px solid #f8717150",cursor:"pointer"}}>
                    <div style={{color:"#f87171",fontSize:7}}>{id}</div>
                    <div style={{color:"#9ab8cc",fontSize:8.5,lineHeight:1.2}}>{CMAP[id]?.name}</div>
                    <div style={{color:"#3a5a78",fontSize:7.5,fontFamily:"Arial,sans-serif"}}>{CMAP[id]?.nameAr}</div>
                  </div>
                ))}
              </div>
            )}
            {unlocks.size>0&&(
              <div>
                <div style={{color:"#34d399",fontSize:7.5,fontWeight:700,letterSpacing:0.8,marginBottom:4}}>OPENS ({unlocks.size})</div>
                {[...unlocks].map(id=>(
                  <div key={id} onClick={()=>setSel(id)} style={{marginBottom:4,paddingLeft:8,borderLeft:"2px solid #34d39950",cursor:"pointer"}}>
                    <div style={{color:"#34d399",fontSize:7}}>{id}</div>
                    <div style={{color:"#9ab8cc",fontSize:8.5,lineHeight:1.2}}>{CMAP[id]?.name}</div>
                    <div style={{color:"#3a5a78",fontSize:7.5,fontFamily:"Arial,sans-serif"}}>{CMAP[id]?.nameAr}</div>
                  </div>
                ))}
              </div>
            )}
            {prereqs.size===0&&<div style={{color:"#fbbf24",fontSize:8}}>✦ No prerequisites</div>}
          </div>
        )}
      </div>

      {/* ── Progress tracker panel ──────────────────────────────────────── */}
      {tracker&&(
        <div style={{position:"absolute",top:0,right:0,bottom:0,width:TRCK_W,background:"rgba(7,12,18,0.98)",borderLeft:"1px solid #162a42",zIndex:30,display:"flex",flexDirection:"column",backdropFilter:"blur(12px)"}}>

          {/* Header */}
          <div style={{padding:"16px 18px 12px",borderBottom:"1px solid #162a42",flexShrink:0}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <div>
                <div style={{color:"#60a5fa",fontWeight:700,fontSize:13,letterSpacing:1.5}}>MY PROGRESS · 160 hr plan</div>
                <div style={{color:"#1e4060",fontSize:8.5,marginTop:1}}>{completed.size} of {COURSES.length} courses · {doneCredits} / {TOTAL_HR} hr</div>
              </div>
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                {completed.size>0&&(
                  <button onClick={clearAll} style={{background:"#1a0808",border:"1px solid #4a1a1a",borderRadius:6,color:"#f87171",cursor:"pointer",fontSize:9,padding:"4px 8px",fontFamily:"inherit"}}>
                    Clear All
                  </button>
                )}
                <button onClick={()=>setTracker(false)} style={{background:"none",border:"1px solid #162a42",borderRadius:6,color:"#3a6a9a",cursor:"pointer",fontSize:13,width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
              </div>
            </div>

            {/* Progress bar */}
            <div style={{background:"#0d1520",borderRadius:6,height:10,overflow:"hidden",marginBottom:5}}>
              <div key={doneCredits} style={{width:`${Math.min(100,Math.round(doneCredits/TOTAL_HR*100))}%`,height:"100%",background:"linear-gradient(90deg,#1e6a4a,#34d399,#60a5fa)",borderRadius:6,transition:"width 0.4s",boxShadow:"0 0 8px #34d39940"}}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:8.5,color:"#2a5a7a"}}>
              <span style={{color:"#34d399",fontWeight:700}}>{doneCredits} hr done</span>
              <span>{avCount} available · {TOTAL_HR-doneCredits} hr remaining</span>
            </div>
          </div>

          {/* Search + filter */}
          <div style={{padding:"10px 14px",borderBottom:"1px solid #0d1a28",flexShrink:0}}>
            <div style={{position:"relative",marginBottom:8}}>
              <span style={{position:"absolute",left:9,top:"50%",transform:"translateY(-50%)",color:"#2a4a6a",fontSize:12,pointerEvents:"none"}}>🔍</span>
              <input
                value={search}
                onChange={e=>setSearch(e.target.value)}
                placeholder="Search by name, Arabic, or ID..."
                style={{width:"100%",background:"#0d1520",border:"1px solid #162a42",borderRadius:7,padding:"7px 10px 7px 28px",color:"#8ab0cc",fontSize:9.5,fontFamily:"inherit",outline:"none",boxSizing:"border-box"}}
              />
              {search&&(
                <button onClick={()=>setSearch("")} style={{position:"absolute",right:8,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:"#3a6a9a",cursor:"pointer",fontSize:12,padding:0}}>✕</button>
              )}
            </div>

            {/* Category filter chips */}
            <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
              {[["all","All",null],...Object.entries(CATS).map(([k,v])=>[k,v.label,v.color])].map(([k,label,color])=>(
                <button key={k} onClick={()=>setCatF(k)} style={{
                  padding:"3px 9px",borderRadius:20,border:`1px solid ${catF===k?(color||"#60a5fa")+"80":"#162a42"}`,
                  background:catF===k?`${color||"#60a5fa"}18`:"transparent",
                  color:catF===k?(color||"#60a5fa"):"#3a6a8a",
                  cursor:"pointer",fontSize:8.5,fontFamily:"inherit",fontWeight:catF===k?700:400,
                }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div style={{display:"flex",borderBottom:"1px solid #162a42",flexShrink:0}}>
            {[
              ["available","✅ Available",avCount],
              ["smart","🎯 Smart",null],
              ["done","✔ Completed",completed.size],
              ["terminal","🏁 Final",termCount],
              ["all","📚 All",COURSES.length],
            ].map(([t,label,count])=>(
              <button key={t} onClick={()=>setTab(t)} style={{
                flex:1,padding:"9px 4px",background:"none",border:"none",
                borderBottom:tab===t?"2px solid #60a5fa":"2px solid transparent",
                color:tab===t?"#60a5fa":"#2a5a7a",cursor:"pointer",
                fontSize:8.5,fontFamily:"inherit",fontWeight:tab===t?700:400,
                display:"flex",flexDirection:"column",alignItems:"center",gap:1,
              }}>
                <span>{label}</span>
                {count!=null&&<span style={{background:tab===t?"#1a3a5c":"#0d1520",borderRadius:8,padding:"0 5px",fontSize:7.5,color:tab===t?"#60a5fa":"#2a4a6a"}}>{count}</span>}
              </button>
            ))}
          </div>

          {/* Course list */}
          <div style={{flex:1,overflowY:"auto",padding:"8px 12px"}}>
            {tab==="available"&&(
              tabData.available.length===0
                ?<Empty search={search} msg={completed.size===0?"Mark completed courses to see what opens up":"Nothing available matches your search"}/>
                :tabData.available.map(c=><Row key={c.id} c={c} done={completed.has(c.id)} toggle={toggle} sub={`→ unlocks ${getDesc(c.id).size} more`} accent="#34d399"/>)
            )}
            {tab==="smart"&&(
              tabData.smart.length===0
                ?<Empty search={search} msg="Mark completed courses first"/>
                :<>
                  <div style={{color:"#1e4060",fontSize:8.5,lineHeight:1.5,marginBottom:8,padding:"6px 8px",background:"#0a1520",borderRadius:6}}>
                    Courses ranked by how many future subjects they unlock. Take these first.
                  </div>
                  {tabData.smart.map((c,i)=><Row key={c.id} c={c} done={completed.has(c.id)} toggle={toggle} sub={`#${i+1} · unlocks ${c.score} courses`} accent="#fbbf24"/>)}
                </>
            )}
            {tab==="done"&&(
              completed.size===0
                ?<Empty msg="Mark courses as completed to see them here"/>
                :<>
                  <div style={{color:"#1e4060",fontSize:8.5,lineHeight:1.5,marginBottom:8,padding:"6px 8px",background:"#0a1520",borderRadius:6}}>
                    {completed.size} courses · {doneCredits} hr completed out of {TOTAL_HR} hr
                  </div>
                  {Object.entries(CATS).map(([cat,cv])=>{
                    const cs=COURSES.filter(c=>c.cat===cat&&completed.has(c.id));
                    if(cs.length===0)return null;
                    const catHr=cs.reduce((s,c)=>s+c.cr,0);
                    return(
                      <div key={cat} style={{marginBottom:10}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5,padding:"4px 2px"}}>
                          <div style={{display:"flex",alignItems:"center",gap:6}}>
                            <div style={{width:8,height:8,borderRadius:2,background:cv.color,boxShadow:`0 0 4px ${cv.color}60`}}/>
                            <span style={{color:cv.color,fontSize:9,fontWeight:700}}>{cv.label}</span>
                            <span style={{color:"#2a4a6a",fontSize:8.5,fontFamily:"Arial,sans-serif"}}>{cv.labelAr}</span>
                          </div>
                          <span style={{color:"#34d399",fontSize:8.5,fontWeight:700}}>{catHr} hr</span>
                        </div>
                        {cs.map(c=><Row key={c.id} c={c} done={true} toggle={toggle} sub={`unlocks ${getDesc(c.id).size} more courses`} accent="#34d399"/>)}
                      </div>
                    );
                  })}
                  <div style={{marginTop:8,padding:"8px 10px",background:"rgba(34,211,153,0.06)",border:"1px solid #34d39930",borderRadius:7,textAlign:"center"}}>
                    <div style={{color:"#34d399",fontSize:10,fontWeight:700}}>{doneCredits} / {TOTAL_HR} hr</div>
                    <div style={{color:"#1e4060",fontSize:8.5,marginTop:2}}>{TOTAL_HR-doneCredits} hr remaining to graduate</div>
                  </div>
                </>
            )}
            {tab==="terminal"&&(
              tabData.terminal.length===0
                ?<Empty search={search} msg="No terminal courses remaining"/>
                :<>
                  <div style={{color:"#1e4060",fontSize:8.5,lineHeight:1.5,marginBottom:8,padding:"6px 8px",background:"#0a1520",borderRadius:6}}>
                    These courses don't unlock anything further — take them for their own value.
                  </div>
                  {tabData.terminal.map(c=><Row key={c.id} c={c} done={completed.has(c.id)} toggle={toggle} sub="Terminal" accent="#94a3b8"/>)}
                </>
            )}
            {tab==="all"&&(
              search||catF!=="all"
                ?tabData.all.length===0
                  ?<Empty search={search} msg="No courses match"/>
                  :tabData.all.map(c=><Row key={c.id} c={c} done={completed.has(c.id)} toggle={toggle}/>)
                :Object.entries(CATS).map(([cat,cv])=>{
                    const cs=COURSES.filter(c=>c.cat===cat);
                    const doneCount=cs.filter(c=>completed.has(c.id)).length;
                    return(
                      <div key={cat} style={{marginBottom:12}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5,padding:"4px 2px"}}>
                          <div style={{display:"flex",alignItems:"center",gap:6}}>
                            <div style={{width:8,height:8,borderRadius:2,background:cv.color,boxShadow:`0 0 4px ${cv.color}60`}}/>
                            <span style={{color:cv.color,fontSize:9,fontWeight:700,letterSpacing:0.5}}>{cv.label}</span>
                            <span style={{color:"#2a4a6a",fontSize:8.5,fontFamily:"Arial,sans-serif"}}>{cv.labelAr}</span>
                          </div>
                          <span style={{color:doneCount===cs.length?"#34d399":"#2a4a6a",fontSize:8.5}}>{doneCount}/{cs.length}</span>
                        </div>
                        {cs.map(c=><Row key={c.id} c={c} done={completed.has(c.id)} toggle={toggle}/>)}
                      </div>
                    );
                  })
            )}
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button onClick={()=>setTracker(t=>!t)} style={{
        position:"absolute",top:12,right:12,zIndex:25,
        background:tracker?"#162a42":"rgba(7,12,18,0.92)",
        border:"1px solid #1a3a5c",borderRadius:8,
        padding:"8px 16px",color:"#60a5fa",cursor:"pointer",
        fontSize:11,fontFamily:"inherit",fontWeight:700,backdropFilter:"blur(6px)",
        display:"flex",alignItems:"center",gap:7,
      }}>
        {tracker?"✕ Close":<><span>📊</span><span>My Progress</span>{avCount>0&&<span style={{background:"#1a3a5c",borderRadius:10,padding:"1px 7px",fontSize:9,color:"#34d399"}}>{avCount} ready</span>}</>}
      </button>

      {/* Zoom controls */}
      <div style={{position:"absolute",bottom:18,right:tracker?TRCK_W+14:14,zIndex:20,display:"flex",flexDirection:"column",gap:5,transition:"right 0.3s"}}>
        {[["+",()=>zoom(1.2,window.innerWidth/2,window.innerHeight/2)],
          ["−",()=>zoom(0.85,window.innerWidth/2,window.innerHeight/2)],
          ["⊙",()=>setTf({x:24,y:24,s:0.5})]].map(([l,fn])=>(
          <button key={l} onClick={fn} style={{width:34,height:34,borderRadius:8,border:"1px solid #162a42",background:"rgba(7,12,18,0.92)",color:"#60a5fa",cursor:"pointer",fontSize:16,fontWeight:700,backdropFilter:"blur(6px)"}}>{l}</button>
        ))}
      </div>

      {/* SVG canvas */}
      <svg ref={svgRef} width="100%" height="100%" style={{display:"block",cursor:"grab"}}
        onMouseDown={onMD} onMouseMove={onMM} onMouseUp={onMU} onMouseLeave={onMU}
        onTouchStart={onTS} onTouchEnd={onTE}>
        <defs>
          <marker id="ar"     markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M1,1 L7,4 L1,7 Z" fill="#1e3a5f"/></marker>
          <marker id="ar-c"   markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M1,1 L7,4 L1,7 Z" fill="#f97316"/></marker>
          <marker id="ar-pre" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M1,1 L7,4 L1,7 Z" fill="#f87171"/></marker>
          <marker id="ar-unl" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M1,1 L7,4 L1,7 Z" fill="#34d399"/></marker>
          <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <g transform={`translate(${tf.x},${tf.y}) scale(${tf.s})`}>
          {EDGES.map(({from,to,conc})=>{
            const f=POS[from],t2=POS[to];
            const x1=f.x+NW,y1=f.y+NH/2,x2=t2.x-1,y2=t2.y+NH/2;
            const b=(x2-x1)*0.5;
            const isPre=sel===to&&prereqs.has(from);
            const isUnl=sel===from&&unlocks.has(to);
            const isHL=isPre||isUnl;
            const dim=sel&&!isHL;
            const stroke=isPre?"#f87171":isUnl?"#34d399":conc?"#f97316":"#1e3a5f";
            const mId=isPre?"ar-pre":isUnl?"ar-unl":conc?"ar-c":"ar";
            return(
              <path key={`${from}-${to}`}
                d={`M${x1},${y1} C${x1+b},${y1} ${x2-b},${y2} ${x2},${y2}`}
                fill="none" stroke={stroke}
                strokeWidth={isHL?2.2:conc?1.2:0.85}
                strokeOpacity={dim?0.04:isHL?1:conc?0.65:0.45}
                strokeDasharray={conc&&!isHL?"6,4":"none"}
                markerEnd={`url(#${mId})`}
                filter={isHL?"url(#glow)":"none"}
              />
            );
          })}

          {COURSES.map(c=>{
            const p=POS[c.id];if(!p)return null;
            const color=CATS[c.cat]?.color||"#94a3b8";
            const isSel=sel===c.id,isPre=prereqs.has(c.id),isUnl=unlocks.has(c.id);
            const isDone=completed.has(c.id);
            const isAvail=!isDone&&available.some(a=>a.id===c.id);
            const dim=sel&&!isSel&&!isPre&&!isUnl;
            const bColor=isSel?"#e2e8f4":isPre?"#f87171":isUnl?"#34d399":isDone?"#34d399":isAvail?"#fbbf24":color;
            const bW=(isSel||isPre||isUnl)?2.2:isDone||isAvail?1.8:1.1;
            const bg=isDone?"#06140a":isSel?"#0a1e38":"#080f18";
            const[l1,l2]=tw(c.name,17);
            const ny=l2?12:19;

            return(
              <g key={c.id} data-node="1" transform={`translate(${p.x},${p.y})`}
                style={{cursor:"pointer",opacity:dim?0.1:1,transition:"opacity 0.1s"}}
                onClick={()=>setSel(s=>s===c.id?null:c.id)}>

                {(isSel||isPre||isUnl||isAvail)&&(
                  <rect width={NW+12} height={NH+12} rx={9} x={-6} y={-6}
                    fill={isSel?color:isPre?"#f87171":isUnl?"#34d399":"#fbbf24"} opacity={0.09}
                    style={{filter:"blur(9px)"}}/>
                )}

                <rect width={NW} height={NH} rx={7} fill={bg} stroke={bColor} strokeWidth={bW}
                  strokeDasharray={c.conc?"6,3":"none"}/>
                <rect width={5} height={NH} rx={2} fill={isDone?"#22a870":color} opacity={0.85}/>

                {isDone&&<text x={NW-7} y={17} fontSize={12} textAnchor="end" fill="#34d399">✓</text>}
                {c.uncertain&&!isDone&&<text x={NW-7} y={17} fontSize={10} textAnchor="end" fill="#f59e0b">⚠</text>}

                <text x={12} y={13} fontSize={7.5} fontWeight={700} fill={isDone?"#34d399":color} style={{letterSpacing:0.5}}>{c.id}</text>
                <text x={12} y={ny+13} fontSize={8.5} fill={isSel?"#cdd8e8":isDone?"#5ab890":"#6a90b0"}>{l1}</text>
                {l2&&<text x={12} y={ny+24} fontSize={7.8} fill={isSel?"#8a9db8":isDone?"#3a7a58":"#344a62"}>{l2}</text>}

                <text x={NW-8} y={NH-8} fontSize={6.8} fill={isDone?"#2a6a48":"#1e3a52"} textAnchor="end"
                  style={{fontFamily:"Arial,sans-serif"}}>
                  {c.nameAr.length>17?c.nameAr.slice(0,16)+"…":c.nameAr}
                </text>
                <text x={12} y={NH-6} fontSize={7} fill={isDone?"#2a7a58":color} opacity={0.55}>{c.cr}cr</text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

function Row({c,done,toggle,sub,accent}){
  const color=CATS[c.cat]?.color||"#94a3b8";
  const ac=accent||color;
  const mandatory=c.note!=="Elective"&&c.note!=="Dept. approv.";
  return(
    <div onClick={()=>toggle(c.id)} style={{
      display:"flex",alignItems:"center",gap:10,padding:"8px 10px",marginBottom:4,
      borderRadius:8,cursor:"pointer",
      background:done?"rgba(34,168,112,0.06)":"rgba(255,255,255,0.015)",
      border:`1px solid ${done?"#34d39928":accent?`${accent}20`:"#0d1e30"}`,
    }}>
      {/* Checkbox */}
      <div style={{width:18,height:18,borderRadius:5,border:`1.5px solid ${done?"#34d399":color}50`,
        background:done?"#34d399":"transparent",flexShrink:0,
        display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:"#060d12",fontWeight:700}}>
        {done?"✓":""}
      </div>
      {/* Text */}
      <div style={{flex:1,minWidth:0}}>
        <div style={{display:"flex",alignItems:"center",gap:5,marginBottom:1,flexWrap:"wrap"}}>
          <span style={{color:done?"#34d399":ac,fontSize:9.5,fontWeight:700,lineHeight:1.3}}>{c.name}</span>
          <span style={{fontSize:7,padding:"1px 5px",borderRadius:3,
            background:mandatory?"#0d1e30":"#141008",
            color:mandatory?"#3a6a9a":"#7a5a20",border:`1px solid ${mandatory?"#1a3a5220":"#3a2a0820"}`}}>
            {mandatory?"mandatory":"elective"}
          </span>
        </div>
        <div style={{color:"#2a4a62",fontSize:8.5,fontFamily:"Arial,sans-serif",lineHeight:1.2}}>{c.nameAr}</div>
        {sub&&<div style={{color:ac,fontSize:7.5,opacity:0.7,marginTop:1}}>{sub}</div>}
      </div>
      {/* Meta */}
      <div style={{flexShrink:0,textAlign:"right"}}>
        <div style={{color:"#1e3a52",fontSize:7.5}}>{c.id}</div>
        <div style={{color:done?"#34d39970":color+"70",fontSize:8,fontWeight:700}}>{c.cr} hr</div>
      </div>
    </div>
  );
}

function Empty({msg}){
  return<div style={{color:"#1e3a52",fontSize:10,textAlign:"center",marginTop:24,lineHeight:1.8}}>{msg}</div>;
}
