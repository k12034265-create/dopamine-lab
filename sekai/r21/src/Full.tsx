// 21話「ドパガキ」全編。場面0〜14＝冒頭試作(Ep21)、36〜45＝第1章後半(Ch1)、それ以外はここで描く。
import React from 'react';
import {AbsoluteFill,Sequence,useCurrentFrame,useVideoConfig} from 'remotion';
import * as K from './DKit';
import * as O from './DKit4o';
import {Sub} from './C';
import {Ep21,Town,Room} from './Ep21';
import {Ch1} from './Ch1';
import {cl,pop,Bg,PaperBg,T,Tag,XM,OM,Note,Src2,HBars,VBars,Line,Wave,Picto,Vid,Photo,Band,Stamp,Cal14,KeyHud,PartTag,SANS,RED,BLU,YEL,GRN,INK,PAPER} from './F2';
import tl from './tl.json';
const TL:any=tl;
export const START:number[]=TL.map((_:any,i:number)=>TL.slice(0,i).reduce((a:number,x:any)=>a+x.frames,0));
export const TOTALF=TL.reduce((a:number,x:any)=>a+x.frames,0);
const CH:any={'第1章：ポケットの中のスロット':[1,'ポケットの中のスロット'],'第2章：ブレーキは、まだ納車前':[2,'ブレーキは、まだ納車前'],'第3章：犯人は、写真に写らない':[3,'犯人は、写真に写らない'],'第4章：窓を開ける3つの鍵':[4,'窓を開ける3つの鍵']};
const keysAt=(si:number)=>si>=109?3:si>=98?2:si>=86?1:0;

// ---------- 3D：鍵かけ ----------
const KEYN=['通知を切る','2週間離れる','待つ'];
const KeyRack:React.FC<{k:number;f:number;newK?:number}>=({k,f,newK=-1})=><K.DStage cam={[0,2.6,7.4]} look={[0,1.45,0]} fov={34} mood="day">
  <K.BaseBoard w={6.4} d={3.6}/>
  {[-2.1,2.1].map(x=><K.Cy key={x} p={[x,1.2,-0.5]} r1={0.08} h={2.4} c="#8a5f4a"/>)}
  <K.B p={[0,2.1,-0.5]} s={[4.8,0.9,0.12]} c="#b98a5a" rad={0.04}/>
  <K.Pl p={[0,2.42,-0.43]} s={[2.6,0.22]} map={K.txt('窓を開ける鍵',{w:780,h:66,bg:'#b98a5a',fg:'#3a2412',size:50})}/>
  {[-1.4,0,1.4].map((x,i)=>{const has=i<k;const isNew=i===newK;const sc=isNew?Math.min(1,cl(f,6,18)*1.15-Math.max(0,cl(f,14,22)-0)*0.15):1;return <group key={i}>
    <K.Cy p={[x,2.0,-0.32]} r1={0.04} h={0.3} c="#5a5f6a" r={[Math.PI/2,0,0]}/>
    {has&&sc>0.01&&<group position={[x,1.95,-0.2]} scale={sc}><group position={[0,-0.97,0]}><K.Key s={0.62}/></group></group>}
    <K.B p={[x,0.36,-0.2]} s={[1.15,0.32,0.08]} c={has?'#2b2b30':'#cfc6b4'} rad={0.03}/>
    <K.Pl p={[x,0.36,-0.155]} s={[1.08,0.26]} map={K.txt(has?KEYN[i]:'？',{w:430,h:104,bg:has?'#2b2b30':'#cfc6b4',fg:has?'#ffd166':'#6a6250',size:58})}/>
  </group>;})}
</K.DStage>;

// ---------- 3D：脳の町（窓の数を指定） ----------
const TownV:React.FC<any>=({f,closedN=7,mood='day',cam=[0,8.5,11.5],look=[0,0.6,0],t0=12})=><K.DStage cam={cam} look={look} fov={32} mood={mood} sun={[-7,13,8]}><Town t={t0+f/30} si={12} sf={f} t11={5} T10={0.3} closedN={closedN}/></K.DStage>;

// ---------- 3D：坂道と車 ----------
const Slope:React.FC<any>=({f,cars=[],sign=true,n=1})=>{const ang=0.22;return <K.DStage cam={[6.5,4.6,8.5]} look={[0,1.0,0]} fov={34} mood="day">
  <K.BaseBoard w={12} d={7}/>
  {Array.from({length:n},(_,j)=>{const z=(j-(n-1)/2)*2.2;return <group key={j} position={[0,0,z]}>
    <group position={[0,1.05,0]} rotation={[0,0,-ang]}>
      <K.B p={[0,-0.12,0]} s={[9,0.24,1.6]} c="#9aa0a8" rad={0.03}/>
      <K.B p={[0,0.005,0]} s={[9,0.01,0.08]} c="#f5f0e0" rad={0}/>
      {cars.filter((c:any)=>(c.lane??0)===j).map((c:any,k:number)=><group key={k} position={[c.x,0,(c.dz??0)]}><K.Car rot={-Math.PI/2} s={0.7} c={c.c}/></group>)}
      {sign&&j===0&&<group position={[0.6,0,-0.95]}><K.Cy p={[0,0.55,0]} r1={0.04} h={1.1} c="#6a6f78"/><K.B p={[0,1.2,0]} s={[1.3,0.45,0.06]} c="#ffd166" rad={0.03}/><K.Pl p={[0,1.2,0.035]} s={[1.24,0.4]} map={K.txt('次の1本',{w:400,h:130,bg:'#ffd166',fg:'#2b2b30',size:80})}/></group>}
    </group>
    {/* 坂を支える柱：坂の下面までの高さ */}{[-3.6,-1.8,0,1.8,3.6].map(x=>{const top=1.05-x*Math.tan(ang)-0.26;return top>0.08&&<K.B key={x} p={[x,top/2,0]} s={[0.35,top,1.3]} c="#c9b28f" rad={0.03}/>;})}</group>;})}
</K.DStage>;};
// 車1台を正面から大きく
const CarHero:React.FC<any>=({c=RED})=><K.DStage cam={[3.4,2.2,4.6]} look={[0,0.5,0]} fov={34} mood="day"><K.BaseBoard w={6} d={4}/><K.Car s={1.4} rot={0.3} c={c}/></K.DStage>;

// ---------- 3D：海辺 ----------
const Beach:React.FC<any>=({f,heat=0})=>{const n=Math.round(2+heat*7);return <K.DStage cam={[0,4.6,10.5]} look={[0,1.2,0]} fov={34} mood="day">
  <K.BaseBoard w={12} d={7} kind="sand"/>
  <K.B p={[0,0.03,-2.6]} s={[11.9,0.06,1.8]} c="#5fb3d9" rad={0}/>{[0,1,2].map(k=><K.B key={k} p={[-4+k*4+Math.sin(f*0.05+k)*0.4,0.07,-2.2+k*0.2]} s={[1.6,0.02,0.08]} c="#e8f6ff" rad={0}/>)}
  <K.Shop p={[-3.6,0,0.3]} s={0.9} sign="アイス" aw="#4aa3df"/>
  {Array.from({length:9},(_,k)=>k<n&&<K.Doll key={k} p={[-0.8+(k%5)*1.2,0,-0.4+Math.floor(k/5)*1.4]} s={0.75} kind={k%2?'m':'w'} body={K.PAST[k%K.PAST.length]} rot={k%2?0.4:-0.3}/>)}
  {[0,1,2].map(k=>k<Math.round(heat*3)+0&&<K.Tor key={k} p={[2.4+k*0.9,0.08,1.6]} r={0.32} t={0.1} c={k%2?'#ff7a6b':'#ffd166'}/>)}
  <K.Sun p={[4.2,1.6+heat*1.0,-3.4]} s={0.7+heat*0.3}/>
</K.DStage>;};

// ---------- 2D：1日の時計（24時間） ----------
const DayClock:React.FC<{f:number}>=({f})=>{const seg=[[7,7.1,'朝'],[10.5,10.7,'休み時間'],[12.4,12.9,'昼休み'],[15.6,16.3,'帰り道'],[19,20,'宿題の合間'],[22,23,'寝る前']];const R=300,cx=960,cy=520;
  const arc=(a0:number,a1:number)=>{const p=(h:number)=>[cx+Math.sin(h/24*2*Math.PI)*R,cy-Math.cos(h/24*2*Math.PI)*R];const [x0,y0]=p(a0),[x1,y1]=p(a1);return `M${cx},${cy} L${x0},${y0} A${R},${R} 0 ${a1-a0>12?1:0} 1 ${x1},${y1} Z`;};
  return <><svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}><circle cx={cx} cy={cy} r={R+14} fill={PAPER}/><circle cx={cx} cy={cy} r={R} fill="#e9e2d6"/>
    {seg.map((s:any,k:number)=>{const a=cl(f,10+k*14,24+k*14);return a>0&&<path key={k} d={arc(s[0],s[0]+(s[1]-s[0])*a)} fill={RED} opacity={0.9}/>;})}
    {Array.from({length:24},(_,h)=><text key={h} x={cx+Math.sin(h/24*2*Math.PI)*(R-34)} y={cy-Math.cos(h/24*2*Math.PI)*(R-34)+10} fontSize="26" fontWeight="700" fontFamily={SANS} textAnchor="middle" fill="#6a6f7c">{h%3===0?h:''}</text>)}</svg>
    {seg.map((s:any,k:number)=>{const h=(s[0]+s[1])/2;const x=cx+Math.sin(h/24*2*Math.PI)*(R+90),y=cy-Math.cos(h/24*2*Math.PI)*(R+70);return <div key={k} style={{position:'absolute',left:x,top:y,transform:'translate(-50%,-50%)',opacity:cl(f,14+k*14,22+k*14),fontFamily:SANS,fontWeight:900,fontSize:34,color:'#fff',WebkitTextStroke:'6px #11131a',paintOrder:'stroke fill',whiteSpace:'nowrap'}}>{s[2]}</div>;})}
    <T y={110} size={54}>ハルの平日（スマホの時間＝赤）</T></>;};

// ---------- 2D：円グラフ ----------
const Pie:React.FC<{f:number}>=({f})=>{const a=cl(f,8,40)*5/16;const R=280,cx=760,cy=540;const e=[cx+Math.sin(a*2*Math.PI)*R,cy-Math.cos(a*2*Math.PI)*R];
  return <><svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}><circle cx={cx} cy={cy} r={R} fill="#5a6274"/><path d={`M${cx},${cy} L${cx},${cy-R} A${R},${R} 0 ${a>0.5?1:0} 1 ${e[0]},${e[1]} Z`} fill={RED}/></svg>
    <div style={{position:'absolute',left:1120,top:360,fontFamily:SANS,color:'#fff'}}><div style={{fontWeight:900,fontSize:56,WebkitTextStroke:'7px #11131a',paintOrder:'stroke fill'}}>起きている16時間のうち</div><div style={{fontWeight:900,fontSize:150,color:RED,WebkitTextStroke:'10px #11131a',paintOrder:'stroke fill'}}>5時間</div><div style={{fontWeight:900,fontSize:48,color:'#fff',WebkitTextStroke:'7px #11131a',paintOrder:'stroke fill',opacity:cl(f,40,52)}}>＝ 3分の1 近く</div></div></>;};

// ---------- 2D：歯車 ----------
const Gear:React.FC<any>=({x,y,r,rot,c,label})=>{const n=12;const pts:string[]=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*Math.PI*2+rot;const rr=i%2?r:r*1.18;pts.push(`${x+Math.cos(a)*rr},${y+Math.sin(a)*rr}`);}
  return <g><polygon points={pts.join(' ')} fill={c} stroke="#11131a" strokeWidth="6"/><circle cx={x} cy={y} r={r*0.62} fill={PAPER} stroke="#11131a" strokeWidth="5"/><text x={x} y={y+18} fontSize="52" fontWeight="900" fontFamily={SANS} textAnchor="middle" fill={INK}>{label}</text></g>;};

// ---------- 2D：ネズミ ----------
const Rat:React.FC<any>=({x,y,face='happy',s=1})=><svg style={{position:'absolute',left:x-180*s,top:y-120*s}} width={360*s} height={240*s} viewBox="0 0 360 240">
  <path d="M40 200 Q0 150 40 130" stroke="#d9a6a6" strokeWidth="10" fill="none"/>
  <ellipse cx="160" cy="160" rx="120" ry="70" fill="#f2f0ea" stroke="#11131a" strokeWidth="6"/>
  <ellipse cx="270" cy="130" rx="60" ry="50" fill="#f2f0ea" stroke="#11131a" strokeWidth="6"/>
  <circle cx="250" cy="80" r="30" fill="#f7c9c9" stroke="#11131a" strokeWidth="6"/>
  <circle cx="290" cy="118" r="7" fill="#11131a"/><circle cx="328" cy="140" r="9" fill="#e88"/>
  {face==='happy'?<path d="M282 150 Q296 162 312 150" stroke="#11131a" strokeWidth="5" fill="none"/>:<path d="M282 156 L312 156" stroke="#11131a" strokeWidth="5"/>}
</svg>;
const Bottle:React.FC<any>=({x,y})=><svg style={{position:'absolute',left:x-60,top:y-150}} width={120} height={300} viewBox="0 0 120 300"><rect x="20" y="20" width="80" height="200" rx="16" fill="#cfe9ff" stroke="#11131a" strokeWidth="6"/><rect x="24" y="90" width="72" height="126" rx="12" fill="#7fc3ff"/><rect x="52" y="220" width="16" height="60" fill="#9aa0a8" stroke="#11131a" strokeWidth="4"/><text x="60" y="70" fontSize="30" fontWeight="900" fontFamily={SANS} textAnchor="middle" fill={INK}>甘い水</text></svg>;

// ---------- 2D：スロット・くじ箱・トラック・ベル ----------
const Slot:React.FC<any>=({x,y,s=1,o=1})=><svg style={{position:'absolute',left:x-110*s,top:y-150*s,opacity:o}} width={220*s} height={300*s} viewBox="0 0 220 300"><rect x="10" y="40" width="170" height="240" rx="18" fill={RED} stroke="#11131a" strokeWidth="6"/><rect x="30" y="80" width="130" height="80" rx="8" fill={PAPER} stroke="#11131a" strokeWidth="5"/><text x="95" y="135" fontSize="44" fontWeight="900" fontFamily={SANS} textAnchor="middle" fill={RED}>? ? ?</text><line x1="190" y1="160" x2="205" y2="70" stroke="#11131a" strokeWidth="8"/><circle cx="205" cy="62" r="16" fill={YEL} stroke="#11131a" strokeWidth="5"/></svg>;
const Truck:React.FC<{f:number}>=({f})=>{const x=interpolate0(f,0,60,-200,420);return <svg style={{position:'absolute',left:x,top:360}} width={1100} height={420} viewBox="0 0 1100 420">
  <rect x="20" y="120" width="640" height="220" rx="10" fill="#e9e2d6" stroke="#11131a" strokeWidth="7"/><rect x="660" y="190" width="240" height="150" rx="16" fill="#6fa8dc" stroke="#11131a" strokeWidth="7"/><rect x="760" y="210" width="110" height="60" rx="6" fill="#d8ecff" stroke="#11131a" strokeWidth="5"/>
  <circle cx="170" cy="350" r="48" fill="#2b2b30"/><circle cx="560" cy="350" r="48" fill="#2b2b30"/><circle cx="800" cy="350" r="48" fill="#2b2b30"/>
  <rect x="200" y="20" width="300" height="230" rx="30" fill="#8a6a4a" stroke="#11131a" strokeWidth="7"/><rect x="230" y="48" width="200" height="160" rx="26" fill="#9fb3a6" stroke="#11131a" strokeWidth="5"/><circle cx="465" cy="90" r="14" fill="#2b2b30"/><circle cx="465" cy="140" r="14" fill="#2b2b30"/>
  <text x="345" y="280" fontSize="46" fontWeight="900" fontFamily={SANS} textAnchor="middle" fill={INK}>ドーパミン引っ越し便</text></svg>;};
const interpolate0=(f:number,a:number,b:number,x:number,y:number)=>x+(y-x)*cl(f,a,b);
const Lottery:React.FC<{f:number}>=({f})=><><svg style={{position:'absolute',left:660,top:300}} width={600} height={480} viewBox="0 0 600 480"><rect x="60" y="120" width="480" height="340" rx="20" fill="#f2c24b" stroke="#11131a" strokeWidth="8"/><ellipse cx="300" cy="140" rx="120" ry="30" fill="#2b2b30"/><text x="300" y="330" fontSize="96" fontWeight="900" fontFamily={SANS} textAnchor="middle" fill={INK}>くじ</text></svg><Tag x={1300} y={360} s={pop(f,20)} rot={8} text="今日は10回まで" bg={RED} fg="#fff" size={52}/></>;
const Bell:React.FC=()=><svg style={{position:'absolute',left:560,top:330}} width={260} height={260} viewBox="0 0 100 100"><path d="M50 12 C30 12 24 30 24 48 L18 70 L82 70 L76 48 C76 30 70 12 50 12 Z" fill={PAPER} stroke="#11131a" strokeWidth="4"/><circle cx="50" cy="78" r="7" fill={PAPER} stroke="#11131a" strokeWidth="4"/><line x1="14" y1="86" x2="86" y2="14" stroke={RED} strokeWidth="8" strokeLinecap="round"/></svg>;

// ---------- 2D：短い画面が40本つながる ----------
const Strip40:React.FC<{f:number}>=({f})=>{const m=cl(f,20,90);return <>{Array.from({length:40},(_,i)=>{const col=i%10,row=Math.floor(i/10);const x0=360+col*124,y0=230+row*170;const x1=120+i*42,y1=520;const x=x0+(x1-x0)*m,y=y0+(y1-y0)*m;
  return <div key={i} style={{position:'absolute',left:x,top:y,width:m>0.95?44:100,height:m>0.95?120:150,borderRadius:12,background:['#ffe7ad','#cfe6ff','#ffd2dc','#d8f2d0'][i%4],border:'5px solid #2d3240',transition:'none'}}/>;})}
  <T y={830} size={56} s={cl(f,95,110)}>1本の話を、最後まで</T></>;};

// ---------- 各場面 ----------
const Scene:React.FC<{si:number;f:number;d:number}>=({si,f,d})=>{
  switch(si){
  case 15: return <><KeyRack k={0} f={f}/><T y={160} size={76} s={pop(f,10)}>閉じた窓を開け直す「鍵」を、3つ</T></>;
  case 16: return <><Bg/><Tag x={960} y={480} s={pop(f,4)} text="犯人＝「楽しさ」？" size={86}/><XM x={960} y={660} size={200} s={pop(f,70)}/></>;
  case 17: return <><Bg/><Tag x={960} y={480} s={pop(f,4)} text="スマホのせいで頭が悪くなった" size={70}/><T x={1640} y={300} size={200} c={YEL} s={pop(f,60)}>？</T></>;
  case 18: return <><Bg/><svg style={{position:'absolute',left:610,top:250}} width={700} height={460} viewBox="0 0 700 460"><rect x="10" y="60" width="680" height="390" rx="16" fill={PAPER} stroke="#11131a" strokeWidth="8"/><path d="M10 70 L350 290 L690 70" fill="none" stroke="#11131a" strokeWidth="8"/><circle cx="350" cy="290" r="44" fill={RED}/></svg><T y={200} size={78} s={pop(f,8)}>この動画＝実験？</T><T y={830} size={44} c="#cfd5e2">答えは最後に</T></>;
  case 19: {const L=['ポケットの中のスロット','ブレーキは、まだ納車前','犯人は、写真に写らない','窓を開ける3つの鍵','13分間の実験'];return <><PaperBg/>{L.map((l,k)=><Tag key={k} x={960} y={200+k*140} s={pop(f,8+k*16)} rot={k%2?1.5:-1.5} text={`${k<4?`第${k+1}章`:'エピローグ'}　${l}`} size={50}/>)}</>;}
  case 20: return <Vid name="scroll" f={f} d={d}/>;
  case 21: return <><Vid name="phone2" f={f} d={d}/><O.DefCard t={f-6} y={300} word="ドパガキ" en="ネットスラング" body="ドーパミン中毒のガキ。強い刺激を次々に求め、すぐ飽きる人をからかう言葉"/></>;
  case 22: {const r=Math.round(212-(212-15)*cl(f,20,80));return <><Bg/>{Array.from({length:8},(_,k)=><div key={k} style={{position:'absolute',left:300+k*160,top:860-k*80,width:170,height:80+k*80,background:k===7?RED:'#3a4256',borderTop:'6px solid #cfd5e2'}}/>)}<Tag x={380+cl(f,20,80)*1120} y={790-cl(f,20,80)*580} text={`${r}位`} size={64} bg={YEL}/><T y={150} size={56}>15〜24歳の流行ランキング</T><Src2 t="若年層の流行に関する定点調査（2026年9月期、15〜24歳4738人）"/></>;}
  case 23: return <><PaperBg/><div style={{position:'absolute',left:360,top:190,width:1200,height:620,background:'#2f4a3a',border:'18px solid #8a5f4a',borderRadius:10}}/><T y={250} size={56} c="#fff">2026 流行語の候補</T>{['ナフサ','フレネミー','NISA貧乏','データセンター','ちいかわ'].map((w,k)=><Tag key={k} x={520+(k%3)*440} y={420+Math.floor(k/3)*130} text={w} size={40} s={pop(f,4+k*4)}/>)}<Tag x={1400} y={550} text="ドパガキ" size={64} bg={YEL} s={pop(f,36)} rot={-4}/></>;
  case 24: return <><TownV f={f} closedN={0} cam={[2.2,5.6,6.8]} look={[0,2.1,-0.3]}/><T y={130} size={62} s={pop(f,20)}>ドーパミンは、いつ出る？</T></>;
  case 25: return <><Photo name="lab_8533087" f={f} d={d}/><T y={800} size={48} s={pop(f,30)}>1990年代 サルにジュースを飲ませる実験</T></>;
  case 26: return <><Bg/><Wave f={f} peaks={[{x:0.55,a:1}]} marks={[{x:0.55,label:'ジュース（予想外）'}]}/><T y={180} size={60}>急にジュース → 大きく反応</T></>;
  case 27: return <><Bg/><Wave f={f} peaks={[{x:0.3,a:0.9}]} marks={[{x:0.3,label:'光（合図）',c:'#9fd3ff'},{x:0.62,label:'ジュース'}]}/><T y={180} size={60}>覚えたあと：合図で反応、ジュースでは平ら</T></>;
  case 28: return <><Bg/><Wave f={f} peaks={[{x:0.3,a:0.9},{x:0.62,a:-0.6}]} marks={[{x:0.3,label:'光（合図）',c:'#9fd3ff'},{x:0.62,label:'ジュースなし',c:RED}]}/><T y={180} size={60}>来ない → いつもより下がる</T></>;
  case 29: return <><Bg/><Wave f={99} peaks={[{x:0.3,a:0.9},{x:0.62,a:-0.6}]} marks={[{x:0.62,label:'がっかり',c:RED}]}/><Tag x={1440} y={330} s={pop(f,30)} text="もう一回" bg={RED} fg="#fff" size={60} rot={-6}/><Src2 t="Schultz ほか（1997, Science）"/></>;
  case 30: return <><Bg/><O.DefCard t={f-4} y={330} word="予測誤差" en="PREDICTION ERROR" body="ドーパミンは「うれしい」ではなく「思ったより良かった」で出る"/></>;
  case 31: return <><Photo name="rat_31370717" f={f} d={d}/><T y={800} size={50} s={pop(f,20)}>ネズミの実験</T></>;
  case 32: return <><PaperBg/><Rat x={760} y={560} face="happy"/><Bottle x={1080} y={500}/><Tag x={760} y={300} s={pop(f,30)} text="おいしい！" bg={GRN} fg="#fff" size={56}/><T y={130} size={48} c={INK} sw={0}>ドーパミンが出ないネズミ</T></>;
  case 33: return <><PaperBg/><Rat x={560} y={600} face="flat"/><Bottle x={1400} y={520}/><svg style={{position:'absolute',left:760,top:560}} width={480} height={60}><line x1="0" y1="30" x2="440" y2="30" stroke="#9aa0a8" strokeWidth="8" strokeDasharray="20 16"/></svg><Tag x={960} y={330} s={pop(f,20)} text="取りに行かない" bg={RED} fg="#fff" size={56}/></>;
  case 34: {const r=f*0.03;return <><Bg/><svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}><Gear x={700} y={520} r={190} rot={0} c="#cfd5e2" label="おいしい"/><Gear x={1180} y={520} r={190} rot={r} c={YEL} label="欲しい"/></svg><Tag x={1180} y={830} s={pop(f,40)} text="ドーパミンが回すのは、こっち" size={44} bg={RED} fg="#fff"/></>;}
  case 35: return <><TownV f={f} closedN={6}/><O.HudGauge v={0.12+Math.sin(f*0.2)*0.03} top="満足度" x={1800} y={190} h={520}/><T y={120} size={58} s={pop(f,30)}>何十本見ても、満足とは限らない</T></>;
  case 46: return <><Bg/><HBars f={f} max={40} unit="%" title="無限スクロールをやめられない理由" items={[{l:'1位 頭を使わず、ぼーっと楽しめる',v:31.9,c:RED},{l:'2位 次々に好みのものが流れてくる',v:23.9,c:'#f29a5b'},{l:'3位 現実のストレスや勉強から逃げたい',v:22.2,c:'#f2c24b'}]} y={330} gap={180}/><Src2 t="infoQ（2026年5月、15〜29歳962人）／ITmedia"/></>;
  case 47: return <><Bg/><Picto f={f} k={58} c="#9b8cf2" label="SNSの使いすぎで疲れる：約6割"/><Src2 t="infoQ（2026年5月、15〜29歳962人）"/></>;
  case 48: return <Room F={f} si={7} sf={99} zoomV={0} face="normal"/>;
  case 49: return <><Room F={f} si={6} sf={99} zoomV={1} face="normal"/><Tag x={960} y={170} s={pop(f,30)} text="ハル（中学2年）：5本とも当てはまる" size={50}/></>;
  case 50: case 51: return si===50?<><Bg/><DayClock f={f}/></>:<><Bg/><Pie f={f}/></>;
  case 52: return <><CarHero c={RED}/><Tag x={420} y={300} s={pop(f,30)} text="アクセル＝ご褒美に飛びつく" size={46} bg={RED} fg="#fff"/><Tag x={1500} y={300} s={pop(f,70)} text="ブレーキ＝おさえる" size={46} bg={BLU} fg="#fff"/></>;
  case 53: return <><Bg/><Line prog={cl(f,6,60)} xl={['10歳','13','16','19','22','25歳']} title="ご褒美への感度（アクセル）" series={[{pts:[0.25,0.45,0.75,0.92,0.7,0.55],c:RED,label:'アクセル'}]}/></>;
  case 54: return <><Bg/><Line xl={['10歳','13','16','19','22','25歳']} title="おさえる力（ブレーキ）" series={[{pts:[0.25,0.45,0.75,0.92,0.7,0.55],c:RED,label:'アクセル',prog:1},{pts:[0.2,0.3,0.42,0.55,0.68,0.78],c:BLU,label:'ブレーキ',prog:cl(f,6,60)}]}/><Src2 t="Shulman ほか（2016）二重システムモデル（模式図）"/></>;
  case 55: return <><CarHero c={RED}/><Tag x={420} y={300} s={pop(f,10)} text="アクセル：新品" size={52} bg={RED} fg="#fff"/><Tag x={1500} y={300} s={pop(f,30)} text="ブレーキ：納車前" size={52} bg="#6a6f7c" fg="#fff"/></>;
  case 56: return <><PaperBg/><div style={{position:'absolute',left:260,top:520,width:1400,height:10,background:INK}}/>{[['16歳','',300],['18歳','車の免許',700],['20代前半','脳のブレーキ完成',1300]].map((x:any,k)=><React.Fragment key={k}><div style={{position:'absolute',left:x[2],top:500,width:50,height:50,borderRadius:25,background:k===2?RED:INK}}/><div style={{position:'absolute',left:x[2]-150,width:350,top:430,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:46,color:INK}}>{x[0]}</div>{x[1]&&<Tag x={x[2]+25} y={660} s={pop(f,10+k*30)} text={x[1]} size={44} bg={k===2?RED:'#fff'} fg={k===2?'#fff':INK}/>}</React.Fragment>)}<T y={180} size={56} c={INK} sw={0}>教習所は、脳の都合を待ってくれない</T></>;
  case 57: return <><Slope f={f} n={2} cars={[{x:-3.2,c:BLU,lane:0},{x:-3.2,c:RED,lane:1}]}/><Tag x={1550} y={230} s={pop(f,20)} text="大人の車（奥）" bg={BLU} fg="#fff" size={44}/><Tag x={1550} y={330} s={pop(f,30)} text="10代の車（手前）" bg={RED} fg="#fff" size={44}/></>;
  case 58: {const u=cl(f,10,d-20);return <><Slope f={f} n={2} cars={[{x:-3.2+u*3.0,c:BLU,lane:0},{x:-3.2+u*6.6,c:RED,lane:1}]}/><Tag x={1500} y={200} s={pop(f,40)} text="大人：看板で止まれる" bg={BLU} fg="#fff" size={42}/><Tag x={1500} y={300} s={pop(f,70)} text="10代：通り過ぎる" bg={RED} fg="#fff" size={42}/></>;}
  case 59: return <><Bg/><Tag x={640} y={480} s={pop(f,4)} text="だらしない" size={80}/><XM x={640} y={640} size={180} s={pop(f,30)}/><Tag x={1300} y={480} s={pop(f,50)} text="冒険の時期" size={80} bg={YEL}/><OM x={1300} y={640} size={180} s={pop(f,70)}/></>;
  case 60: return <><Bg/><O.BigNum t={f} y={420} size={240} text="1日 約5時間" sub="ポケットの中の冒険相手"/></>;
  case 61: return <><Bg/><VBars f={f} max={400} title="平日のネット利用（1日）" items={[{l:'小学生',v:224,t:'3時間44分',c:'#9fd3ff'},{l:'中学生',v:302,t:'約5時間',c:BLU},{l:'高校生',v:379,t:'6時間19分',c:RED}]}/><Src2 t="こども家庭庁「令和6年度 青少年のインターネット利用環境実態調査」"/></>;
  case 62: return <><Bg/><Line prog={cl(f,6,50)} xl={['小学生','中学生','高校生']} title="時間の増え方 と ブレーキの育ち方" series={[{pts:[0.35,0.6,0.92],c:RED,label:'ネットの時間'},{pts:[0.3,0.38,0.47],c:BLU,label:'ブレーキ'}]}/></>;
  case 63: return <><Bg/><Note f={f} text="アクセルとブレーキは、分かりやすくした模型" sub="実際の脳はもっと複雑（研究者自身も単純化と認めている）"/></>;
  case 64: return <><CarHero c={BLU}/><Tag x={960} y={200} s={pop(f,20)} text="大人の車：ブレーキは完成済み。でも…" size={50} bg={BLU} fg="#fff"/></>;
  case 65: return <Vid name="train" f={f} d={d}/>;
  case 66: return <><Slope f={f} n={3} sign={false} cars={[{x:-1,c:BLU,lane:0},{x:0.5,c:BLU,lane:1},{x:2,c:BLU,lane:2}]}/><Tag x={960} y={180} s={pop(f,30)} text="問題は、坂の多さ" size={60} bg={RED} fg="#fff"/><Tag x={1560} y={330} s={pop(f,60)} text="ブレーキ：すり減り" size={42}/></>;
  case 67: return <><Bg/><Tag x={960} y={480} s={pop(f,4)} text="スマホのせいで頭が悪くなった？" size={70}/></>;
  case 68: return <><Bg/>{Array.from({length:14},(_,k)=><div key={k} style={{position:'absolute',left:760+Math.sin(k*1.9)*20,top:720-k*22*cl(f,0,40),width:400,height:30,background:PAPER,border:'3px solid #9aa0a8',borderRadius:4}}/>)}<T y={240} size={84} s={pop(f,30)}>71の研究・9万8299人</T><Src2 t="Nguyen ほか（2025, Psychological Bulletin）"/></>;
  case 69: {const P=Array.from({length:120},(_,i)=>{const u=(Math.sin(i*12.9898)*43758.5453)%1;const x=Math.abs(u);const v=Math.abs((Math.sin(i*78.233)*12345.678)%1);return [x,0.75-x*0.45+(v-0.5)*0.45];});const a=cl(f,6,50);return <><Bg/><svg style={{position:'absolute',left:360,top:220}} width={1200} height={620}><rect width={1200} height={560} fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.25)"/>{P.slice(0,Math.round(120*a)).map((p,i)=><circle key={i} cx={p[0]*1160+20} cy={560-p[1]*560} r={9} fill={i%2?'#9fd3ff':YEL} opacity={0.85}/>)}<text x={600} y={610} fill="#dde3ee" fontSize="34" fontWeight="700" fontFamily={SANS} textAnchor="middle">ショートを見る量 →</text></svg><div style={{position:'absolute',left:250,top:250,fontFamily:SANS,fontWeight:900,fontSize:34,color:'#dde3ee',writingMode:'vertical-rl'}}>注意力・抑える力のテスト →</div><T y={150} size={56} s={pop(f,30)}>よく見る人ほど、成績が低い傾向</T></>;}
  case 70: return <Vid name="exam" f={f} d={d}/>;
  case 71: return <><Bg/><VBars f={f} max={70} x0={660} gap={420} title="中3 数学の平均正答率の差" items={[{l:'SNSなど 30分未満',v:64,t:'高い',c:BLU},{l:'4時間以上',v:45.5,t:'−18.5点',c:RED}]}/><Src2 t="文部科学省「令和6年度 全国学力・学習状況調査」（相関）"/></>;
  case 72: return <><Bg/><VBars f={f} max={70} x0={660} gap={420} title="小6 算数でも" items={[{l:'30分未満',v:62,t:'高い',c:BLU},{l:'4時間以上',v:46,t:'−16点',c:RED}]}/><Src2 t="文部科学省「令和6年度 全国学力・学習状況調査」（相関）"/></>;
  case 73: {const g=f>d*0.55;return <><Bg/><Tag x={960} y={420} text="犯人：ショート動画" size={80}/>{!g&&<Stamp f={f-10} x={960} y={620} text="確定" rot={-6}/>}{g&&<T y={660} size={96} c={YEL}>待った！</T>}</>;}
  case 74: return <><Beach f={f} heat={0.3}/><Tag x={960} y={170} s={pop(f,20)} text="アイスが売れる日ほど、水の事故が多い？" size={50}/></>;
  case 75: return <><Beach f={f} heat={cl(f,0,d*0.7,0.3,1)}/><Tag x={960} y={170} s={pop(f,d*0.6)} text="本当の犯人：暑さ" size={64} bg={RED} fg="#fff"/></>;
  case 76: {const a=cl(f,10,40),b=cl(f,50,80);return <><Bg/><Tag x={560} y={500} text="ショート" size={70}/><Tag x={1360} y={500} text="成績が下がる" size={70}/><svg style={{position:'absolute',left:0,top:0}} width={1920} height={1080}><path d={`M720 450 L${720+360*a} 450`} stroke={RED} strokeWidth="14" markerEnd=""/><polygon points={`${720+360*a},428 ${750+360*a},450 ${720+360*a},472`} fill={RED} opacity={a}/><path d={`M1110 560 L${1110-360*b} 560`} stroke={YEL} strokeWidth="14"/><polygon points={`${1110-360*b},538 ${1080-360*b},560 ${1110-360*b},582`} fill={YEL} opacity={b}/></svg><T y={720} size={46} c={YEL} s={pop(f,60)}>勉強がつらい・眠れない → ショートに逃げる？</T></>;}
  case 77: return <><Bg/><svg style={{position:'absolute',left:720,top:280}} width={480} height={340} viewBox="0 0 480 340"><rect x="20" y="60" width="440" height="260" rx="30" fill="#2b2b30" stroke="#cfd5e2" strokeWidth="6"/><rect x="170" y="30" width="140" height="50" rx="10" fill="#2b2b30" stroke="#cfd5e2" strokeWidth="6"/><circle cx="240" cy="190" r="90" fill="#11131a" stroke="#cfd5e2" strokeWidth="10"/><circle cx="240" cy="190" r="45" fill="#3a4a66"/></svg><AbsoluteFill style={{background:'#fff',opacity:f>20&&f<26?0.7:0}}/><T y={760} size={60} s={pop(f,26)}>写真＝ある時点の調査。原因は分からない</T><Src2 t="Nguyen ほか（2025）：多くは一時点の調査"/></>;
  case 78: return <><Bg/><div style={{position:'absolute',left:250,top:380,width:280,height:200,background:PAPER,border:'8px solid #cfd5e2',transform:'rotate(-4deg)'}}/><div style={{position:'absolute',left:640,top:400,width:1050*cl(f,10,60),height:160,background:'#2b2b30',borderTop:'14px dashed #cfd5e2',borderBottom:'14px dashed #cfd5e2'}}/><Tag x={1180} y={680} s={pop(f,50)} text="フィルムはまだ撮影中" size={50}/><T x={390} y={680} size={44}>写真1枚</T></>;
  case 79: return <><PaperBg/><div style={{position:'absolute',left:400,top:240,width:1120,height:540,background:'#2f4a3a',border:'20px solid #8a5f4a',borderRadius:8}}/><div style={{position:'absolute',left:400,top:390,width:1120,textAlign:'center',fontFamily:SANS,fontWeight:900,fontSize:130,color:'#f3f0e6',opacity:cl(f,6,20)}}>相関 ≠ 因果</div><div style={{position:'absolute',left:400,top:600,width:1120,textAlign:'center',fontFamily:SANS,fontWeight:700,fontSize:40,color:'#cfe0d2'}}>データは、言ってほしいことを言ってくれない</div></>;
  case 80: return <><Bg/><Tag x={640} y={440} s={pop(f,4)} text="スマホのせいで" size={70}/><XM x={640} y={600} size={180} s={pop(f,24)}/><Tag x={1300} y={440} s={pop(f,50)} text="傾向がある" size={70} bg={YEL}/><OM x={1300} y={600} size={180} s={pop(f,70)}/></>;
  case 81: return <><K.DStage cam={[0,2.8,7.5]} look={[0,1.9,0]} fov={34} mood="day"><K.BaseBoard w={6} d={3.6}/><K.Scale tilt={0} L={<K.Phone s={0.38} screen="ON" bg="#ffe7ad"/>} R={<K.Phone s={0.38} screen="OFF" bg="#cfd5e2"/>}/></K.DStage><Tag x={960} y={170} s={pop(f,20)} text="同じ人で、通知のオンとオフを入れ替える" size={48}/></>;
  case 82: return <><Vid name="notif" f={f} d={d}/><T y={150} size={56} s={pop(f,20)}>2016年 大学生221人の実験</T><Src2 t="Kushlev ほか（2016, CHI）"/></>;
  case 83: {const M:any={};for(let i=1;i<=7;i++)M[i]={t:'そわそわ',size:30};M[9]={t:'',size:30};return <><Bg/><Cal14 f={f} marks={M} title="1週目：通知オン　2週目：通知オフ" y={330}/><T y={760} size={46} s={pop(f,50)}>オンの週は、不注意・落ち着きのなさが増えた</T></>;}
  case 84: return <><Vid name="dresser" f={f} d={d}/><Tag x={960} y={170} s={pop(f,20)} text="オフの週：通知を切って、手の届かない所へ" size={46}/></>;
  case 85: return <><Bg/><Note f={f} text="病気になる・治る話ではない" sub="ただ、通知がうるさいと集中が削られることは実験で確かめられた"/></>;
  case 86: return <><KeyRack k={1} f={f} newK={0}/><T y={140} size={76} s={pop(f,26)} c={YEL}>1つ目の鍵：通知を切る</T></>;
  case 87: {const n=Math.max(0,10-Math.floor(Math.max(0,f-40)/30*1.0));return <><Bg/><div style={{position:'absolute',left:760,top:170,width:400,height:760,borderRadius:50,background:'#14161c',border:'14px solid #2d3240',padding:30,boxSizing:'border-box',fontFamily:SANS}}><div style={{color:'#fff',fontWeight:900,fontSize:36,marginBottom:30}}>通知</div>{['ショート','メッセージ','カレンダー'].map((a,k)=>{const off=k===0&&f>60;return <div key={k} style={{display:'flex',justifyContent:'space-between',alignItems:'center',background:'#22262f',borderRadius:14,padding:'20px 18px',marginBottom:16,color:'#fff',fontSize:30,fontWeight:700}}>{a}<div style={{width:84,height:46,borderRadius:23,background:off?'#5a5f6a':'#4fc97f',position:'relative'}}><div style={{position:'absolute',top:4,left:off?4:42,width:38,height:38,borderRadius:19,background:'#fff'}}/></div></div>;})}<div style={{color:'#9aa0a8',fontSize:20,marginTop:20}}>※画面はイメージ（架空）</div></div><T x={1480} y={480} size={200} c={YEL}>{n}</T><T x={1480} y={620} size={40}>秒</T></>;}
  case 88: return <><Bg/>{[0,1,2,3,4].map(k=><Slot key={k} x={460+k*250} y={520} o={k===2?1-cl(f,30,60):1} s={1}/>)}<T y={830} size={56} s={pop(f,60)}>ポケットのスロットが、1台減った</T></>;
  case 89: return <TownV f={f} closedN={8} mood="dusk" cam={[0,9.5,12.5]}/>;
  case 90: return <><Bg/><Band f={f} text="ここからはもしもの話です。起きていません"/></>;
  case 91: return <><Room F={f} si={6} sf={99} zoomV={0} face="sad"/><Tag x={1650} y={180} text="1日目" size={56} bg={YEL}/><Tag x={960} y={850} s={pop(f,40)} text="何もない画面を、3回開く" size={44}/></>;
  case 92: return <><Room F={f} si={0} sf={99} zoomV={0} phone={false} book face="normal"/><Tag x={1650} y={180} text="5日目" size={56} bg={YEL}/><Tag x={960} y={850} s={pop(f,30)} text="漫画を全部読み直す" size={44}/></>;
  case 93: return <><Bg/><Band f={f} text="現実に戻ります" c="#e9e2d6" fg={INK}/></>;
  case 94: return <><Vid name="putdown" f={f} d={d}/><T y={150} size={52} s={pop(f,20)}>2025年 467人がスマホのネットを2週間止めた</T><Src2 t="Castelo ほか（2025, PNAS Nexus）"/></>;
  case 95: return <><Bg/><VBars f={f} max={340} x0={660} gap={420} title="画面を見る時間（1日）" items={[{l:'止める前',v:314,t:'314分',c:'#6a6f7c'},{l:'止めた2週間',v:161,t:'161分',c:GRN}]}/></>;
  case 96: return <><Bg/><Picto f={f} k={91} c={GRN} label="91%が、どれか1つ以上で良くなった" sub="幸せの感じ方・心の健康・集中の続き方"/></>;
  case 97: return <><Bg/><O.BigNum t={f} y={420} size={200} text="集中力 10歳分 若返り" c={GRN} sub="集中が続く力の改善を、年齢に置き換えると"/></>;
  case 98: return <><KeyRack k={2} f={f} newK={1}/><T y={140} size={64} s={pop(f,20)} c={YEL}>2つ目の鍵：2週間、離れてみる</T></>;
  case 99: {const M:any={};for(let i=1;i<=14;i++)M[i]={t:i<9?'○':'',c:GRN,size:60};M[6]={t:'×',c:RED,size:60};M[9]={t:'×',c:RED,size:60};return <><Bg/><Cal14 f={f} marks={M} title="2週間は、思ったより長い" y={330}/><T y={760} size={44} s={pop(f,50)}>最後までやり切れない人も多かった</T></>;}
  case 100: return <><Vid name="park" f={f} d={d}/><T y={150} size={52} s={pop(f,20)}>フェイスブックを4週間やめた実験</T><Src2 t="Allcott ほか（2020, American Economic Review）"/></>;
  case 101: return <>{f<d/2?<Photo name="friends_3768884" f={f} d={d/2}/>:<Photo name="tv_6980724" f={f-d/2} d={d/2}/>}<Tag x={960} y={850} text={f<d/2?'友だちと会う時間':'1人でテレビを見る時間'} size={52}/></>;
  case 102: return <><PaperBg/><Truck f={f}/><T y={170} size={56} c={INK} sw={0}>引っ越し先が、少しレトロ</T></>;
  case 103: return <TownV f={f} closedN={7} cam={[2.2,5.2,6.4]} look={[0,1.0,-0.3]}/>;
  case 104: return <><Bg/><Tag x={640} y={480} s={pop(f,4)} text="ずっと" size={84}/><XM x={640} y={640} size={180} s={pop(f,30)}/><Tag x={1300} y={480} s={pop(f,50)} text="2週間だけ" size={84} bg={YEL}/><OM x={1300} y={640} size={180} s={pop(f,70)}/></>;
  case 105: return <><Photo name="mri_13176356" f={f} d={d}/><T y={800} size={48} s={pop(f,20)}>とても強い薬の、依存症の人の脳の研究</T></>;
  case 106: return <><Bg/><VBars f={f} max={130} x0={560} gap={440} bw={200} title="ドーパミンを運ぶ仕組み（やめて半年未満を100）" items={[{l:'半年未満',v:100,t:'100',c:'#6a6f7c'},{l:'1年〜1年半',v:119,t:'+19%',c:GRN}]}/><Src2 t="Volkow ほか（2001, J Neurosci）尾状核の値。被殻は+16%"/></>;
  case 107: return <><Bg/><Note f={f} text="薬の研究。ショートとは別の話" sub="完全に元通りになるとは限らない"/></>;
  case 108: return <><TownV f={f} closedN={Math.round(7-cl(f,10,d-10)*3)}/><O.HudGauge v={0.15+cl(f,10,d-10)*0.35} top="満足度" x={1800} y={190} h={520}/></>;
  case 109: return <><KeyRack k={3} f={f} newK={2}/><T y={140} size={76} s={pop(f,20)} c={YEL}>3つ目の鍵：待つ</T></>;
  case 110: return <TownV f={f} closedN={Math.round(4-cl(f,10,d-10)*3)} cam={[-6.5,5.6,7.8]} look={[0,0.9,0]}/>;
  case 111: return <><KeyRack k={3} f={99}/><T y={140} size={64}>通知を切る・2週間離れる・待つ</T></>;
  case 112: return <Room F={f} si={6} sf={99} zoomV={1} face="normal"/>;
  case 113: return <Room F={f} si={5} sf={99} zoomV={1} face="normal"/>;
  case 114: return <><Bg/><O.HudAccount title="見たショート換算" amount="40本目" x={760} y={330}/><T y={620} size={64} s={pop(f,40)}>この動画 13分 ＝ ショート約40本分</T></>;
  case 115: return <><Bg/><Strip40 f={f}/></>;
  case 116: return <><TownV f={f} closedN={0} t0={2}/><O.HudGauge v={0.2+cl(f,10,d)*0.5} top="満足度" x={1800} y={190} h={520}/><T y={120} size={58} s={pop(f,40)}>あなたの窓は、まだ開いている</T></>;
  case 117: return <><Bg/><Stamp f={f-6} x={640} y={480} text="倍速 OK" c={GRN} size={90}/><Stamp f={f-50} x={1300} y={480} text="戻ってきた OK" c={GRN} size={90} rot={6}/></>;
  case 118: return <TownV f={f} closedN={0} mood="dusk" cam={[0,10.5,13.5]} look={[0,0.4,0]} t0={2}/>;
  case 119: return <><PaperBg/><Lottery f={f}/></>;
  case 120: return <><Vid name="scroll" f={f} d={d} from={120}/><Tag x={960} y={200} s={pop(f,30)} text="これは誰の手？" size={70} bg={YEL}/></>;
  case 121: return <><KeyRack k={3} f={99}/><Tag x={960} y={150} s={pop(f,30)} text="費用 0円（かかるのは、少しの退屈だけ）" size={50} bg={YEL}/></>;
  case 122: return <Room F={f} si={0} sf={99} zoomV={0.3} phone={false} face="normal" mood="dusk"/>;
  case 123: return <><K.DStage cam={[0,2.4,5.2]} look={[0,1.3,0]} fov={34} mood="day"><K.BaseBoard w={5} d={3}/><K.Calendar s={1.3} top="答え合わせの日" big="12" sub="2027年12月"/></K.DStage><svg style={{position:'absolute',left:760,top:395}} width={400} height={420}><ellipse cx="200" cy="230" rx="170" ry="180" fill="none" stroke={RED} strokeWidth="14" strokeDasharray={`${cl(f,20,50)*1100} 1200`}/></svg></>;
  case 124: return <><Bg/><Bell/><div style={{position:'absolute',left:960,top:380,background:'#e62117',color:'#fff',fontFamily:SANS,fontWeight:900,fontSize:64,padding:'24px 56px',borderRadius:14}}>チャンネル登録</div><T y={780} size={50} s={pop(f,20)}>通知オフのままでも、大丈夫です</T></>;
  }
  return <Bg/>;};

export const Full:React.FC=()=>{const {fps}=useVideoConfig();const fr=useCurrentFrame();const F=fr*30/fps;
  let si=0;while(si<TL.length-1&&F>=START[si+1])si++;const sf=F-START[si];const d=TL[si].frames;
  if(si<=14)return <Ep21/>;
  if(si>=36&&si<=45){const s0=Math.round(START[36]*fps/30);return <Sequence from={s0}><Ch1/></Sequence>;}
  const part=TL[si].part;const ch=CH[part];const s0=Math.round(START[si]*fps/30);const k=keysAt(si);
  const n=Math.floor(F/30/20)+1;const showN=si>=20&&si!==114&&si!==115;
  return <AbsoluteFill style={{background:'#000'}}>
    <Sequence from={s0} durationInFrames={Math.round(d*fps/30)+1}><Scene si={si} f={sf} d={d}/></Sequence>
    {ch?<O.ChapterTag t={99} n={ch[0]} total={4} title={ch[1]} y={30}/>:<PartTag title={part.split('：')[0]}/>}
    {si>=15&&<KeyHud k={k}/>}
    {showN&&<O.HudAccount title="見たショート" amount={`${n}本目`} x={1440}/>}
    <Sub i={si} f={sf}/>
  </AbsoluteFill>;};
