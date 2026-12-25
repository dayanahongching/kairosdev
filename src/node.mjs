import {makeServer} from './server.mjs';
import {readFile,mkdir} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
await mkdir('data',{recursive:true});
const db=new DatabaseSync('data/leads.sqlite');
db.exec(await readFile(new URL('../../drizzle/0000_leads.sql',import.meta.url),'utf8').then(sql=>sql.replace('CREATE TABLE leads','CREATE TABLE IF NOT EXISTS leads')));
const server=makeServer({saveLead:async lead=>db.prepare('INSERT INTO leads (id,name,email,service,message) VALUES (?,?,?,?,?)').run(lead.id,lead.name,lead.email,lead.service,lead.message),assetFetch:async()=>new Response(await readFile(new URL('../client/og.png',import.meta.url)),{headers:{'Content-Type':'image/png'}})});
server.listen(process.env.PORT||3000,()=>console.log('Local: http://localhost:'+(process.env.PORT||3000)));
