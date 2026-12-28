import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../',import.meta.url));
const c=JSON.parse(await fs.readFile(path.join(root,'catalog.json'),'utf8'));
const sections=new Set(c.sections.map(x=>x.id)),ids=new Set(c.entries.map(x=>x.id));
assert.equal(sections.size,c.sections.length,'Duplicate section');
assert.equal(ids.size,c.entries.length,'Duplicate entry');
for(const e of c.entries){
 assert.ok(sections.has(e.section),'Unknown section: '+e.id);
 assert.ok(!sections.has(e.id),'Entry ID conflicts with section: '+e.id);
 assert.ok(e.title&&e.doc,'Missing title or document: '+e.id);
 await fs.access(path.join(root,e.doc));
 for(const id of e.related||[])assert.ok(ids.has(id),'Unknown related entry: '+id);
 assert.ok(['gallery','description'].includes(e.publication),'Unknown publication type: '+e.id);
 if(e.publication==='gallery')await fs.access(path.join(root,e.path.split('?')[0]));
 else assert.ok(e.body?.length,'Missing body: '+e.id);
}
console.log('Catalog: '+sections.size+' sections; '+ids.size+' entries; links checked.');
