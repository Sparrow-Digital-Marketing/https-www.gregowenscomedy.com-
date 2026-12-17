import {readdirSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs';
mkdirSync('public/images',{recursive:true});
for(const name of readdirSync('assets'))if(name.endsWith('.b64'))writeFileSync(`public/images/${name.slice(0,-4)}`,Buffer.from(readFileSync(`assets/${name}`,'utf8'),'base64'));
