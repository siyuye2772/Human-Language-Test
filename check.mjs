import {readFileSync} from 'node:fs';
const [lang='en',file]=process.argv.slice(2);
if(!['zh','en'].includes(lang))throw Error('Use zh or en.');
const {questions}=JSON.parse(readFileSync(new URL('./sample-'+lang+'.json',import.meta.url),'utf8'));
const score=questions.reduce((n,x)=>n+x.points,0);
if(questions.length!==25||score!==710)throw Error('Invalid sample paper.');
console.log(questions.length+' questions / '+score+' points');
if(file){
  const {answers}=JSON.parse(readFileSync(file,'utf8').replace(/^\uFEFF/,''));
  if(!Array.isArray(answers)||answers.length!==questions.length)throw Error('Expected {"answers":[...]} with 25 answers');
  for(const {type,n} of questions){
    const a=answers[n-1];
    if(typeof a!=='string'||!/^[A-D]{1,4}$/.test(a)||
      !({single:a.length===1,pair:a.length===2,multi:a.length>=2&&new Set(a).size===a.length,order:new Set(a).size===4})[type]){
      throw Error('Invalid format at item '+n+' ('+type+')');
    }
  }
  console.log(lang==='zh'?'格式通过。未交卷，未评分。':'Valid format. Nothing submitted or graded.');
}else{
  console.log(questions[0]);
}
