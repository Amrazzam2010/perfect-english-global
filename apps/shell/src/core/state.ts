import {LocalStorageAdapter} from './storage.ts';
export type Lang='ar'|'en'; export type Route='home'|'learn'|'assess'|'progress';
export interface AppState{lang:Lang;route:Route;xp:number;streak:number;goal:string}
export const defaultState:AppState={lang:'ar',route:'home',xp:0,streak:0,goal:''};
export class Store{
 state:AppState; private listeners=new Set<(s:AppState)=>void>(); private db:LocalStorageAdapter;
 constructor(db=new LocalStorageAdapter()){this.db=db;this.state={...defaultState,...db.get<Partial<AppState>>('state',{})};}
 set(patch:Partial<AppState>){this.state={...this.state,...patch};this.db.set('state',this.state);this.listeners.forEach(f=>f(this.state));}
 subscribe(f:(s:AppState)=>void){this.listeners.add(f);return()=>this.listeners.delete(f);}
}
