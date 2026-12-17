// Entry for "Fastest CSV Dedupe Sprint in Node": writes entry.txt holding
// the judged main.mjs program (999 characters, inside the 1000-char gate).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const program = `// main.mjs [id]: /input/<id>.in -> /output/<id>.out
// One pass over raw bytes: no decode/split/per-row strings.
import{readFileSync,writeFileSync,readdirSync}from'node:fs';
const id=process.argv[2]??readdirSync('/input').find(f=>f.endsWith('.in')).slice(0,-3);
const b=readFileSync(\`/input/\${id}.in\`),out=Buffer.allocUnsafe(b.length+1);
const seen=new Map(); // hash->[start,end,...] kept; header first
let w=0;
for(let s=0;s<b.length;){
 let e=b.indexOf(10,s),last=e<0;if(last)e=b.length;
 let h=2166136261^(e-s),i=s; // FNV-1a+length, 4B/step
 for(;i+4<=e;i+=4)h=Math.imul(h^b.readUInt32LE(i),16777619);
 for(;i<e;i++)h=Math.imul(h^b[i],16777619);
 const hit=seen.get(h);let dup=false;
 if(hit)for(let j=0;j<hit.length;j+=2) // byte-verify hash hits
  if(hit[j+1]-hit[j]===e-s&&!b.compare(b,s,e,hit[j],hit[j+1])){dup=true;break;}
 if(!dup){hit?hit.push(s,e):seen.set(h,[s,e]);
  w+=b.copy(out,w,s,last?e:e+1);if(last)out[w++]=10;}
 s=e+1;
}
writeFileSync(\`/output/\${id}.out\`,out.subarray(0,w));
`;

if (program.length > 1000) throw new Error(`entry text is ${program.length} chars, gate is 1000`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), program);
