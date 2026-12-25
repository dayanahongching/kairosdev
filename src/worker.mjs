import {httpServerHandler} from 'cloudflare:node';
import {env} from 'cloudflare:workers';
import {makeServer} from './server.mjs';
const server=makeServer({saveLead:async lead=>{await env.DB.prepare('INSERT INTO leads (id,name,email,service,message) VALUES (?,?,?,?,?)').bind(lead.id,lead.name,lead.email,lead.service,lead.message).run()},assetFetch:path=>env.ASSETS.fetch(new Request('https://assets.local'+path))});
server.listen(8080);
export default httpServerHandler({port:8080});
