import {parameters,specs} from './eleven-data.mjs';
const [p,...args]=process.argv.slice(2).map(Number);
const indices=args.length?args:specs.map((_,k)=>k+1);
const result=parameters(p||31,indices);
console.log(JSON.stringify(result));
