// Reader ownership stays in the website repository; this consumer records exact bytes.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=resolve(import.meta.dirname,'..');
const source=resolve(process.argv.find(arg=>arg.startsWith('--source='))?.slice(9)||resolve(root,'../website'));
const check=process.argv.includes('--check');
const paths=['assets/css/core/04-systems/document-reader.css','assets/js/core/02-systems/document-reader.js','assets/js/core/02-systems/document-reader-markup.js'];
const tokenSource='docs/assets/css/core/01-tokens/layout.tokens.css';
const owned=[...paths.map(path=>'docs/'+path),tokenSource];
if(execFileSync('git',['status','--porcelain','--',...owned],{cwd:source,encoding:'utf8'}).trim())throw Error('Commit the canonical reader before synchronization.');
const files={};
async function copy(path,bytes){
 files[path]=createHash('sha256').update(bytes).digest('hex');
 if(check){if(!Buffer.from(await readFile(resolve(root,path))).equals(Buffer.from(bytes)))throw Error('Shared reader differs: '+path);}
 else {await mkdir(dirname(resolve(root,path)),{recursive:true});await writeFile(resolve(root,path),bytes);}
}
for(const path of paths)await copy(path,await readFile(resolve(source,'docs',path)));
const css=await readFile(resolve(source,tokenSource),'utf8');
const tokens=[...css.matchAll(/^\s*(--reader-[\w-]+:[^;]+;)/gm)].map(match=>match[1]);
if(tokens.length!==5)throw Error('Unexpected shared reader token inventory.');
await copy('assets/css/core/01-tokens/document-reader.tokens.css',':root {\n'+tokens.map(token=>'  '+token).join('\n')+'\n}\n');
const manifest={source:'artandavoodi/neuroartan-website',commit:execFileSync('git',['rev-parse','HEAD'],{cwd:source,encoding:'utf8'}).trim(),files};
if(!check)await writeFile(resolve(root,'assets/data/docs/reader-source.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(check?'Shared reader verified.':'Shared reader synchronized.');
