import {interpolate,Easing} from 'remotion';
export const rnd=(seed:number)=>{let s=seed;return()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};};
export const ease=(f:number,a:number,b:number,from=0,to=1)=>interpolate(f,[a,b],[from,to],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
