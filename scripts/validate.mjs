import {readFile} from 'node:fs/promises';
import {upgrade,validateDocument} from '../src/ecosystem.mjs';
import {readiness} from '../src/readiness.mjs';
const args=process.argv.slice(2),file=args.find(x=>!x.startsWith('--'));
if(!file){console.error('Kullanım: npm run validate -- game-design.json [--ready]');process.exit(2);}
try{const d=upgrade(JSON.parse(await readFile(file,'utf8'))),result=readiness(d);console.log(JSON.stringify(result,null,2));if(result.structural.errors.length||(args.includes('--ready')&&!result.ready))process.exitCode=1;}catch(e){console.error(e.message);process.exitCode=1;}
