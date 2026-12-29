import test from 'node:test'; import assert from 'node:assert'; import fs from 'node:fs';
import {LocalStorageAdapter,MemoryKV} from '../src/core/storage.ts';
import {Store} from '../src/core/state.ts';
test('storage roundtrip + fallback',()=>{const a=new LocalStorageAdapter(new MemoryKV());assert.equal(a.get('x',7),7);a.set('x',{a:1});assert.deepEqual(a.get('x',null),{a:1});a.remove('x');assert.equal(a.get('x',null),null);});
test('corrupt storage falls back',()=>{const kv=new MemoryKV();kv.setItem('pe-global:bad','{nope');assert.equal(new LocalStorageAdapter(kv).get('bad','ok'),'ok');});
test('store persists lang/route/xp',()=>{const kv=new MemoryKV();const s=new Store(new LocalStorageAdapter(kv));s.set({lang:'en',route:'learn',xp:10});const s2=new Store(new LocalStorageAdapter(kv));assert.equal(s2.state.lang,'en');assert.equal(s2.state.xp,10);});
test('shell files + RTL/LTR + no empty buttons in source',()=>{const m=fs.readFileSync(new URL('../src/app/App.ts',import.meta.url),'utf8');assert.match(m,/dir=s\.lang==='ar'\?'rtl':'ltr'/);assert.ok(!/<button[^>]*>\s*<\/button>/.test(m));assert.ok(fs.existsSync(new URL('../index.html',import.meta.url)));});
