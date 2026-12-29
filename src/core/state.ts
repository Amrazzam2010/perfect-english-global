import {LocalStorageAdapter} from './storage.ts';
import type {CefrLevel} from '../data/cefr.ts';
import type {PlacementResult} from '../data/placement.ts';
export type Lang='ar'|'en';
export type Route='home'|'learn'|'assess'|'progress'|'teacher';
export interface Activity{date:string;label:string;xp:number}
export interface AppState{lang:Lang;route:Route;xp:number;streak:number;goal:string;level:CefrLevel|'Pre-A1'|null;placement:PlacementResult|null;completed:string[];activity:Activity[];assignments:string[]}
export const defaultState:AppState={lang:'ar',route:'home',xp:0,streak:0,goal:'',level:null,placement:null,completed:[],activity:[],assignments:[]};
export class Store{
 state:AppState; private listeners=new Set<(s:AppState)=>void>(); private db:LocalStorageAdapter;
 constructor(db=new LocalStorageAdapter()){this.db=db;this.state={...defaultState,...db.get<Partial<AppState>>('state',{})};}
 set(patch:Partial<AppState>){this.state={...this.state,...patch};this.db.set('state',this.state);this.listeners.forEach(f=>f(this.state));}
 addXp(label:string,xp:number){this.set({xp:this.state.xp+xp,activity:[{date:new Date().toISOString(),label,xp},...this.state.activity].slice(0,30)});}
 subscribe(f:(s:AppState)=>void){this.listeners.add(f);return()=>this.listeners.delete(f);}
}
