import {defineConfig} from 'vite';
// the film's rig modules import node:fs at the top (for their mesh cache); in the browser that code never runs
const stub='\0node-stub';
export default defineConfig({ base:'./', server:{port:5199,strictPort:false,fs:{allow:['..']}}, build:{target:'es2022',chunkSizeWarningLimit:2500},
 plugins:[{name:'node-stub',enforce:'pre',resolveId(id){if(/^node:/.test(id))return stub+id;},load(id){if(id.startsWith(stub))return 'export default {dirname:()=>"/x",join:(...a)=>a.join("/"),existsSync:()=>false};export const fileURLToPath=()=>"/x/y";';}}],
 define:{'process.env.RH':'undefined','process.env.FILM_CACHE':'undefined'} });
