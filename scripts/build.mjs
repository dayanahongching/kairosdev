import {build} from 'esbuild';
import {mkdir,readFile,writeFile,cp} from 'node:fs/promises';
await mkdir('.build',{recursive:true});await mkdir('dist/server',{recursive:true});await mkdir('dist/client',{recursive:true});await mkdir('dist/.openai',{recursive:true});
const client=await build({entryPoints:['src/client.jsx'],bundle:true,minify:true,write:false,format:'iife',define:{'process.env.NODE_ENV':'"production"'}});await writeFile('.build/client.txt',client.outputFiles[0].text);
const common={bundle:true,minify:true,format:'esm',platform:'node',target:'es2022',loader:{'.css':'text','.txt':'text'},define:{'process.env.NODE_ENV':'"production"'}};
await build({...common,entryPoints:['src/worker.mjs'],outfile:'dist/server/index.js',external:['cloudflare:node','cloudflare:workers']});await build({...common,entryPoints:['src/node.mjs'],outfile:'dist/node/server.mjs'});
await cp('.openai/hosting.json','dist/.openai/hosting.json');await cp('drizzle','dist/drizzle',{recursive:true});await cp('public','dist/client',{recursive:true});
await writeFile('dist/server/wrangler.json',JSON.stringify({name:'kairosdev',main:'index.js',compatibility_date:'2026-12-01',compatibility_flags:['nodejs_compat'],assets:{directory:'../client',binding:'ASSETS',run_worker_first:true},d1_databases:[{binding:'DB',database_name:'kairosdev',database_id:'00000000-0000-4000-8000-000000000000'}]}));
console.log('React + Node build ready.');
