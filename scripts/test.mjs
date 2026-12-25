import {build} from 'esbuild';
import {execFileSync} from 'node:child_process';
await build({entryPoints:['src/server.mjs'],outfile:'.build/server-test.mjs',bundle:true,format:'esm',platform:'node',loader:{'.css':'text','.txt':'text'},define:{'process.env.NODE_ENV':'"production"'}});
execFileSync(process.execPath,['--test','tests/server.test.mjs'],{stdio:'inherit'});
