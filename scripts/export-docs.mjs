import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const catalog=JSON.parse(await fs.readFile(path.join(root,'catalog.json'),'utf8'));
const entries=new Map(catalog.entries.map(e=>[e.id,e]));
const check=process.argv.includes('--check');
let errors=0;
for(const entry of catalog.entries){
 if(entry.publication!=='description')continue;
 const dir=path.posix.dirname(entry.doc);
 const related=entry.related.map(id=>entries.get(id)).filter(Boolean).map(e=>' - ['+e.title+']('+path.posix.relative(dir,e.doc)+')').join('\n');
 const md='# '+entry.title+'\n\n'+entry.body.join('\n\n')+'\n'+(related?'\n## Связанные материалы\n\n'+related+'\n':'')+'\n---\n\nПубличная выдержка из руководства по применению. Актуальность реализации сверяйте по целевому фронтенду.\n';
 const file=path.join(root,entry.doc);
 if(check){if(await fs.readFile(file,'utf8').catch(()=>null)!==md){console.error(entry.doc+' — отличается');errors++}}
 else{await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file,md)}
}
if(errors)process.exitCode=1;else console.log('Документация: '+catalog.entries.filter(e=>e.publication==='description').length+' файлов');
