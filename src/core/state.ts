import {LocalStorageAdapter} from './storage.ts';
import type {CefrLevel} from '../data/cefr.ts';
import type {PlacementResult} from '../data/placement.ts';
import {lessons} from '../data/lessons.ts';
import type {LessonProgressRecord} from '../modules/lessonEngine.ts';
import {LocalLessonProgressRepository,migrateLegacyLessonProgress,type LessonProgressRepository} from '../services/lessonProgressRepository.ts';
export type Lang='ar'|'en';
export type Route='home'|'learn'|'assess'|'progress'|'teacher';
export interface Activity{date:string;label:string;xp:number}
export interface AppState{lang:Lang;route:Route;xp:number;streak:number;goal:string;level:CefrLevel|'Pre-A1'|'B2+'|null;placement:PlacementResult|null;completed:string[];activity:Activity[];assignments:string[];lessonProgress:Record<string,LessonProgressRecord>}
export const defaultState:AppState={lang:'ar',route:'home',xp:0,streak:0,goal:'',level:null,placement:null,completed:[],activity:[],assignments:[],lessonProgress:{}};
export class Store{
 state:AppState; private listeners=new Set<(s:AppState)=>void>(); private db:LocalStorageAdapter;
 readonly lessonRepo:LessonProgressRepository;
 constructor(db=new LocalStorageAdapter(),lessonRepo:LessonProgressRepository=new LocalLessonProgressRepository(db)){
  this.db=db;this.lessonRepo=lessonRepo;
  const saved=db.get<Partial<AppState>>('state',{});
  const fromRepo=lessonRepo.loadAll();
  const migrated=Object.keys(fromRepo).length?fromRepo:migrateLegacyLessonProgress(saved.lessonProgress as never,lessons);
  if(Object.keys(migrated).length&&!Object.keys(fromRepo).length)lessonRepo.saveAll(migrated);
  this.state={...defaultState,...saved,lessonProgress:migrated};
 }
 set(patch:Partial<AppState>){this.state={...this.state,...patch};
  if(patch.lessonProgress)this.lessonRepo.saveAll(patch.lessonProgress);
  this.db.set('state',{...this.state,lessonProgress:{}});this.listeners.forEach(f=>f(this.state));}
 addXp(label:string,xp:number){this.set({xp:this.state.xp+xp,activity:[{date:new Date().toISOString(),label,xp},...this.state.activity].slice(0,30)});}
 subscribe(f:(s:AppState)=>void){this.listeners.add(f);return()=>this.listeners.delete(f);}
}
