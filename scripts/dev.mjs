import {execFileSync,spawn} from 'node:child_process';
execFileSync(process.execPath,['scripts/build.mjs'],{stdio:'inherit'});
const child=spawn(process.execPath,['dist/node/server.mjs'],{stdio:'inherit'});process.on('SIGINT',()=>child.kill());
