export interface KV{getItem(k:string):string|null;setItem(k:string,v:string):void;removeItem(k:string):void}
export class LocalStorageAdapter{
 private kv:KV; private prefix:string;
 constructor(kv?:KV,prefix='pe-global:'){this.prefix=prefix;this.kv=kv??(typeof localStorage!=='undefined'?localStorage:new MemoryKV());}
 get<T>(key:string,fallback:T):T{try{const raw=this.kv.getItem(this.prefix+key);return raw===null?fallback:JSON.parse(raw) as T;}catch{return fallback;}}
 set(key:string,value:unknown):boolean{try{this.kv.setItem(this.prefix+key,JSON.stringify(value));return true;}catch{return false;}}
 remove(key:string):void{try{this.kv.removeItem(this.prefix+key);}catch{/* noop */}}
}
export class MemoryKV implements KV{private m=new Map<string,string>();getItem(k:string){return this.m.get(k)??null;}setItem(k:string,v:string){this.m.set(k,v);}removeItem(k:string){this.m.delete(k);}}
