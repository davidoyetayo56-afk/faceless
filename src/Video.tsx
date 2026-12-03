import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring} from "remotion";
const ink="#29231f", clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const Sky:React.FC<{night?:boolean}>=({night=false})=><rect width="1920" height="1080" fill={night?"#343c49":"#d9c5a2"}/>;
const City:React.FC<{night?:boolean}>=({night=false})=><g stroke={ink} strokeWidth="9" strokeLinejoin="round">
<path d="M0 570V330l150-70 150 80v230Z" fill={night?"#786c62":"#b88c68"}/><path d="M40 340l110-105 110 105Z" fill={night?"#514b49":"#8e604c"}/>
<path d="M320 570V260l170-75 170 85v300Z" fill={night?"#85796d":"#c49b72"}/><path d="M350 270l140-125 140 125Z" fill={night?"#5b5550":"#9a6c51"}/>
<path d="M700 570V360l160-75 160 75v210Z" fill={night?"#75695f":"#ad805f"}/><path d="M1040 570V295l160-90 160 90v275Z" fill={night?"#88796c":"#c49b72"}/><path d="M1080 300l120-135 120 135Z" fill={night?"#625951":"#98694e"}/>
<path d="M1390 570V350l180-90 180 90v220Z" fill={night?"#786c62":"#b88c68"}/><path d="M1430 350l140-130 140 130Z" fill={night?"#514b49":"#8e604c"}/><path d="M1780 570V300l120-70 120 70v270Z" fill={night?"#85796d":"#c49b72"}/>
{Array.from({length:18},(_,i)=><g key={i} fill={night?"#d2ae72":"#f2d9a6"}><rect x={45+(i%6)*42} y={370+Math.floor(i/6)*65} width="23" height="34" rx="10"/><rect x={365+(i%5)*52} y={320+Math.floor(i/5)*75} width="27" height="38" rx="12"/><rect x={1080+(i%4)*62} y={350+Math.floor(i/4)*70} width="26" height="39" rx="12"/></g>)}
<path d="M0 575H1920V1080H0Z" fill={night?"#555047":"#9b795a"}/><path d="M0 740q500-60 960 20t960-40" fill="none" stroke={night?"#786b5c":"#c6a27c"} strokeWidth="12"/></g>;
type Role="frau"|"merchant"|"guard"|"physician"|"townsfolk";
const Character:React.FC<{x:number;y:number;scale?:number;walk?:number;dance?:number;face?:"neutral"|"worried"|"confused"|"determined";role?:Role;flip?:boolean;basket?:boolean}>=({x,y,scale=1,walk=0,dance=0,face="neutral",role="townsfolk",flip=false,basket=false})=>{
const swing=Math.sin(walk*Math.PI*2)*18, bounce=Math.abs(Math.sin(walk*Math.PI*2))*10+Math.sin(dance*Math.PI*4)*18;
const dress=role==="frau"?"#805344":role==="merchant"?"#9a754e":role==="guard"?"#53677a":role==="physician"?"#61735d":"#9a6852";
const coat=role==="frau"?"#d8c7a6":role==="merchant"?"#d6bd91":role==="guard"?"#b8c2c5":role==="physician"?"#d8d0b8":"#d9c8a8";
return <g transform={"translate("+x+" "+(y-bounce)+") scale("+(flip?-scale:scale)+","+scale+")"} stroke={ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
<ellipse cy="0" rx="34" ry="10" fill="#55483b" opacity=".22" stroke="none"/>
<path d={"M-12 -98L"+(-18+swing*.15)+" -38l-10 38 M12 -98L"+(18-swing*.15)+" -38l10 38"} fill="none" stroke={ink} strokeWidth="13"/>
<path d="M-18 -138q18-12 36 0l12 65q-30 18-60 0Z" fill={dress}/>
<path d="M-18 -136l-17 25-13 33 M18 -136l17 25 13 33" fill="none" stroke={coat} strokeWidth="10"/>
<path d={"M-35 -111l-48 -"+(85+Math.sin(dance*Math.PI*4)*24)+" M35 -111l48 -"+(85-Math.sin(dance*Math.PI*4)*24)} fill="none" stroke={ink} strokeWidth="8"/>
<ellipse cy="-169" rx="24" ry="27" fill="#d8ae87"/>
{role==="frau"?<path d="M-28 -170q0-38 28-35 30-2 29 35l-5 20q-24 12-48 0Z" fill="#eee5d2"/>:<path d="M-27 -178q27-33 54 0l-2 9h-50Z" fill={role==="guard"?"#4c5968":role==="physician"?"#e8e1d1":"#70513f"}/>}
<ellipse cx="-9" cy="-171" rx="3.5" ry={face==="worried"?6:4} fill={ink} stroke="none"/><ellipse cx="9" cy="-171" rx="3.5" ry={face==="worried"?6:4} fill={ink} stroke="none"/>
{face==="worried"?<path d="M-9 -151q9-8 18 0" fill="none" strokeWidth="4"/>:face==="confused"?<path d="M-8 -151q8 6 16-2" fill="none" strokeWidth="4"/>:<path d="M-7 -151q7 4 14 0" fill="none" strokeWidth="4"/>}
{basket&&<g transform="translate(52 -76)"><path d="M-18 0h36l-4 28h-28Z" fill="#b98548"/><path d="M-12 0q12-28 24 0" fill="none" strokeWidth="5"/><path d="M-13 10h27M-10 20h22" fill="none" stroke="#e0bc7c" strokeWidth="3"/></g>}
{role==="merchant"&&<path d="M30 -80q20-10 23 12" fill="none" stroke="#c69a58" strokeWidth="9"/>}
{role==="guard"&&<path d="M58 -190V-15" stroke="#76583d" strokeWidth="7"/>}
{role==="physician"&&<path d="M28 -92h20v26H28Z" fill="#8ca18a"/>}
</g>};
const Market:React.FC=()=><g stroke={ink} strokeWidth="8" strokeLinejoin="round"><path d="M120 600V390h350v210Z" fill="#9b6849"/><path d="M90 395h410l-50-95H140Z" fill="#b64f3d"/><path d="M140 300h65l40 95h-65Zm130 0h65l30 95h-65Zm130 0h50l35 95h-60Z" fill="#ead9b8"/><g fill="#c08c4d"><circle cx="190" cy="465" r="28"/><circle cx="255" cy="468" r="25"/><circle cx="325" cy="466" r="29"/></g></g>;
const Caption:React.FC<{children:string}>=({children})=><div style={{position:"absolute",left:170,right:170,bottom:68,minHeight:100,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px 42px",background:"rgba(24,23,22,.88)",border:"2px solid rgba(231,211,176,.55)",borderRadius:12,color:"#fff4df",fontFamily:"Georgia,serif",fontSize:34,lineHeight:1.3,textAlign:"center"}}>{children}</div>;
const Chapter:React.FC<{kicker:string;title:string}>=({kicker,title})=><div style={{position:"absolute",top:80,left:110,color:"#f5e8cf",fontFamily:"Georgia,serif",textShadow:"0 3px 8px #211a15"}}><div style={{fontSize:22,letterSpacing:7,color:"#e0bd82"}}>{kicker}</div><div style={{fontSize:54,marginTop:12}}>{title}</div></div>;
const Scene:React.FC<{kind:number;start:number;duration:number}>=({kind,start,duration})=>{
const frame=useCurrentFrame(),{fps}=useVideoConfig(),local=frame-start;
const enter=spring({frame:local,fps,config:{damping:18,stiffness:55}}),drift=interpolate(local,[0,duration],[0,120],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
const captions=["Strasbourg, 1518. A hot summer settles over the city.","Later accounts name a woman called Frau Troffea. Her story is difficult to verify.","More people joined. The scale of the outbreak remains uncertain.","City authorities struggled to understand what was happening.","Some blamed Saint Vitus. Others searched for a physical explanation.","Centuries later, the cause remains unresolved."];
const headings=[["A CITY IN SUMMER","Strasbourg, 1518"],["THE FIRST ACCOUNT","A woman begins to dance"],["THE CROWD GROWS","The square fills"],["THE COUNCIL","An impossible problem"],["THEORIES","Faith, illness, stress"],["THE MYSTERY","No certain answer"]];
const night=kind===4||kind===5;
return <AbsoluteFill style={{background:"#d9c5a2"}}><svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{position:"absolute"}}><Sky night={night}/><g transform={"translate("+(-drift*.12)+" 0)"}><City night={night}/></g>
{kind===0&&<><Market/><Character x={650+drift*.2} y={780} scale={1.3} walk={local/42} role="merchant"/><Character x={850-drift*.15} y={790} scale={1.35} walk={local/48} role="frau" basket/><Character x={1110-drift*.1} y={780} scale={1.25} walk={local/45}/></>}
{kind===1&&<><Character x={880} y={790} scale={1.9} role="frau" basket dance={Math.max(0,(local-35)/30)} face="confused"/><Character x={500} y={800} scale={1.25} role="merchant" face="confused"/><Character x={1280} y={800} scale={1.3} face="worried"/><path d="M880 590q-40-60-5-110 40 40 25 100" fill="none" stroke="#d7a85f" strokeWidth="10" opacity={interpolate(local,[30,60,100],[0,1,.1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"})}/></>}
{kind===2&&<>{Array.from({length:9},(_,i)=><Character key={i} x={260+i*175} y={770+(i%2)*30} scale={1.05+(i%3)*.1} role={i===2?"frau":"townsfolk"} basket={i===2} dance={local/24+i*.13} face={i%3===0?"worried":"confused"}/>)}</>}
{kind===3&&<><rect x="350" y="300" width="1220" height="480" rx="10" fill="#59483d" stroke={ink} strokeWidth="14"/><rect x="390" y="340" width="1140" height="400" fill="#b99b75" stroke="#332a25" strokeWidth="8"/><path d="M390 470h1140M960 340v400" stroke="#725843" strokeWidth="9"/><Character x={650} y={730} scale={1.55} role="physician" face="confused"/><Character x={960} y={730} scale={1.55} face="worried"/><Character x={1270} y={730} scale={1.55} role="merchant" face="determined"/><path d="M780 390h370M900 390v90m130-90v90" stroke="#6a4b39" strokeWidth="13"/></>}
{kind===4&&<><circle cx="1550" cy="180" r="90" fill="#d9ad73"/><Character x={720} y={790} scale={1.7} role="physician" face="confused"/><Character x={1080} y={790} scale={1.6} role="frau" face="worried"/><path d="M900 590l100-80 100 80" fill="none" stroke="#d8bc8e" strokeWidth="8" opacity=".7"/></>}
{kind===5&&<><circle cx="1500" cy="170" r="72" fill="#d5a96c"/><Character x={900} y={790} scale={1.75} role="frau"/><g fill="#e5cda7" opacity=".75"><circle cx="300" cy="200" r="3"/><circle cx="550" cy="140" r="4"/><circle cx="1250" cy="230" r="3"/><circle cx="1700" cy="310" r="4"/></g></>}
</svg><div style={{position:"absolute",inset:0,background:"linear-gradient(90deg,rgba(22,17,14,.06),transparent 55%,rgba(22,17,14,.12))",opacity:enter}}/><Chapter kicker={headings[kind][0]} title={headings[kind][1]}/><Caption>{captions[kind]}</Caption></AbsoluteFill>};
export const DancingPlague:React.FC=()=>{
const frame=useCurrentFrame(),fade=interpolate(frame,[0,35,2180,2250],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"}),titleFade=interpolate(frame,[0,25,230,260],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
return <AbsoluteFill style={{background:"#211d1a",opacity:fade}}>
{frame<375&&<Scene kind={0} start={0} duration={375}/>}
{frame>=375&&frame<750&&<Scene kind={1} start={375} duration={375}/>}
{frame>=750&&frame<1125&&<Scene kind={2} start={750} duration={375}/>}
{frame>=1125&&frame<1500&&<Scene kind={3} start={1125} duration={375}/>}
{frame>=1500&&frame<1875&&<Scene kind={4} start={1500} duration={375}/>}
{frame>=1875&&<Scene kind={5} start={1875} duration={375}/>}
{frame<260&&<AbsoluteFill style={{background:"rgba(20,18,16,.68)",alignItems:"center",justifyContent:"center",opacity:titleFade}}><div style={{color:"#e7c58d",fontFamily:"Georgia,serif",fontSize:28,letterSpacing:12}}>A HISTORICAL MYSTERY</div><div style={{color:"#fff0d7",fontFamily:"Georgia,serif",fontSize:92,marginTop:24,textAlign:"center",lineHeight:1.05}}>THE DANCING<br/>PLAGUE OF 1518</div><div style={{color:"#e7c58d",fontFamily:"Georgia,serif",fontSize:28,marginTop:30,letterSpacing:5}}>STRASBOURG · SUMMER 1518</div></AbsoluteFill>}
</AbsoluteFill>};
