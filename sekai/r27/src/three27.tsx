// 27話の3D場面（面に文字は入れない。ラベルは2Dで重ねる）
import React from 'react';
import * as K from './DKit';
import * as J from './DKit2';
import {cl,io} from './kit26';

// 2人掛けのテーブル。男（左・青）と女（右・ピンク）が向かい合い、真ん中に伝票。
// pull: 0→1 で伝票が男の側へ少し寄る（男は自分へ、女は真ん中へ戻そうとする）
export const Table3D:React.FC<{f:number;n:number;tug?:boolean}>=({f,n,tug=true})=>{
  const camX=io(f,0,n,-0.6,0.6);
  const bx=tug?Math.sin(f/9)*0.09*cl(f,14,30):0; // 伝票が左右に揺れる（引っぱり合い）
  return <K.DStage cam={[camX,3.6,5.3]} look={[0,0.75,0]} fov={34} mood="dusk" area={6}>
    <K.BaseBoard w={7} d={5} kind="wood"/>
    <J.TableRect p={[0,0,0]} rot={Math.PI/2} w={1.1} d={1.5} cloth="#f1c7b8"/>
    <K.Chair p={[-1.0,0,0]} rot={Math.PI/2}/><K.Chair p={[1.0,0,0]} rot={-Math.PI/2}/>
    <K.Doll p={[-0.98,0.22,0]} rot={Math.PI/2} kind="m" body="#6fa3e0" hair="#2a2420" sit base={false} armL={1.1} armR={1.1}/>
    <K.Doll p={[0.98,0.22,0]} rot={-Math.PI/2} kind="w" body="#f19bbb" hair="#3a2a1e" sit base={false} armL={1.1} armR={1.1}/>
    <J.Dish p={[-0.42,0.79,0.12]} food="#e9b65a"/><J.Dish p={[0.42,0.79,-0.12]} food="#c9774e"/>
    <J.Dish p={[-0.42,0.79,-0.3]} kind="cup" food="#c98a4a"/><J.Dish p={[0.42,0.79,0.3]} kind="cup" food="#c98a4a"/>
    {/* 伝票（白い紙＋黒いバインダー） */}
    <K.G p={[bx,0.8,0]} rot={0.1}>
      <K.B p={[0,0.006,0]} s={[0.22,0.012,0.32]} c="#2b2f3a" rad={0.004}/>
      <K.B p={[0,0.016,0.01]} s={[0.17,0.006,0.26]} c="#fbf8f1" rad={0.002}/>
    </K.G>
  </K.DStage>;};

// 2人のテーブル＋コインの山（年収割り勘）。m＝男の取り分（%）。コインは全部で20枚。
export const CoinTable3D:React.FC<{f:number;n:number;m:number;m0?:number}>=({f,n,m,m0})=>{
  const mm=m0===undefined?m:m0+(m-m0)*cl(f,8,30);
  const nl=Math.round(20*mm/100), nr=20-nl;
  const camX=io(f,0,n,-0.4,0.4);
  return <K.DStage cam={[camX,3.4,5.0]} look={[0,0.9,0]} fov={34} mood="dusk" area={6}>
    <K.BaseBoard w={7} d={5} kind="wood"/>
    <J.TableRect p={[0,0,0]} rot={Math.PI/2} w={1.1} d={1.6} cloth="#f1c7b8"/>
    <K.Chair p={[-1.05,0,0]} rot={Math.PI/2}/><K.Chair p={[1.05,0,0]} rot={-Math.PI/2}/>
    <K.Doll p={[-1.03,0.22,0]} rot={Math.PI/2} kind="m" body="#6fa3e0" hair="#2a2420" sit base={false} armL={1.1} armR={1.1}/>
    <K.Doll p={[1.03,0.22,0]} rot={-Math.PI/2} kind="w" body="#f19bbb" hair="#3a2a1e" sit base={false} armL={1.1} armR={1.1}/>
    <K.G p={[-0.36,0.79,0]} s={0.5}>{Array.from({length:nl},(_,k)=>{const show=cl(f,4+k*1.2,8+k*1.2);return show>0?<K.Cy key={k} p={[0,0.04+k*0.075+(1-show)*0.4,0]} r1={0.3} h={0.065} c="#6fa3e0" metal={0.3} rough={0.4} seg={24}/>:null;})}</K.G>
    <K.G p={[0.36,0.79,0]} s={0.5}>{Array.from({length:nr},(_,k)=>{const show=cl(f,4+k*1.2,8+k*1.2);return show>0?<K.Cy key={k} p={[0,0.04+k*0.075+(1-show)*0.4,0]} r1={0.3} h={0.065} c="#f19bbb" metal={0.3} rough={0.4} seg={24}/>:null;})}</K.G>
  </K.DStage>;};

// 3世代の男性（祖父・父・息子）が並んで立つ
export const Gen3D:React.FC<{f:number;n:number}>=({f,n})=>{
  const camX=io(f,0,n,0.8,-0.8);
  return <K.DStage cam={[camX,2.6,6.2]} look={[0,0.9,0]} fov={32} mood="day" area={8}>
    <K.BaseBoard w={9} d={5} kind="grass"/>
    <K.Tree p={[-3,0,-1.4]}/><K.Tree p={[3.1,0,-1.6]} s={0.8}/>
    <K.Doll p={[-1.3,0,0]} kind="old-m" body="#8a7fb8" s={1.0} nod={0.08}/>
    <K.Doll p={[0,0,0.1]} kind="m" body="#6fa3e0" hair="#2a2420" s={1.0}/>
    <K.Doll p={[1.2,0,0.2]} kind="kid" body="#7fc08f" hair="#2a2420"/>
  </K.DStage>;};

// 天秤：左＝「払うべき」の意識（軽い）、右＝負担感（重い）
export const Scale3D:React.FC<{f:number;n:number}>=({f,n})=>{
  const tilt=io(f,10,40,0,1);
  return <K.DStage cam={[0,2.4,6.4]} look={[0,1.7,0]} fov={34} mood="day" area={6}>
    <K.BaseBoard w={8} d={5} kind="wood"/>
    <K.Scale p={[0,0,0]} s={1} tilt={tilt}
      L={<K.Sp p={[0,0.18,0]} r={0.16} c="#9cc9a0"/>}
      R={<K.Coins p={[0,0,0]} s={0.8} n={9} c="#e3b341"/>}/>
  </K.DStage>;};
