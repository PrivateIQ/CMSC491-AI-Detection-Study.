import * as XLSX from 'xlsx';
const key=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'');
function normalize(row,index,scale){
 const r=Object.fromEntries(Object.entries(row).map(([k,v])=>[key(k),v]));
 const get=(...keys)=>keys.map(k=>r[k]).find(v=>v!==undefined&&v!==null&&v!=='');
 const fail=m=>{throw new Error(`Record ${index+1}: ${m}`)};
 const id=String(get('id','sampleid','sample','sample number'.replace(/ /g,''))??'').trim();
 const text=String(get('text','writingsample','sampletext','essay','writingtext','writing','content')??'').trim();
 if(!id||!text)fail('sample ID and writing text are required.');
 function detector(name){
  const nested=r[name];
  const raw= nested&&typeof nested==='object'?nested.score:get(name+'score',name+'aiscore',name+'percentage',name+'aipercentage',name+'ai',name);
  if(raw===undefined||raw===null||String(raw).trim()==='')fail(`missing ${name} score.`);
  const str=String(raw).trim(); const n=Number(str.replace(/%$/,''));
  const score=n/(str.endsWith('%')||(!(nested&&typeof nested==='object')&&scale==='percent')?100:1);
  if(!Number.isFinite(score)||score<0||score>1)fail(`invalid ${name} score; check score format.`);
  const flag=nested&&typeof nested==='object'?nested.flagged:get(name+'flagged',name+'flag');
  let flagged=null;
  if(flag!==undefined&&flag!==null&&String(flag).trim()!==''){
   const f=String(flag).trim().toLowerCase(); if(['true','yes','1','flagged'].includes(f))flagged=true;else if(['false','no','0','not flagged'].includes(f))flagged=false;else fail(`invalid ${name} flag.`);
  }
  return {score,flagged,verdict:nested?.verdict??get(name+'verdict',name+'verdicttext')??''};
 }
 return {id,text,type:get('type','sampletype')??'Not provided',writerGroup:get('writergroup','group')??'Not provided',trueOrigin:get('trueorigin','origin','groundtruth')??'Not provided',zeroGPT:detector('zerogpt'),sapling:detector('sapling')};
}
export function validateRows(rows,scale='fraction'){
 if(!Array.isArray(rows)||!rows.length)throw new Error('No sample records found.');
 const ids=new Set();return rows.map((row,i)=>{if(!row||typeof row!=='object'||Array.isArray(row))throw new Error(`Invalid record ${i+1}`);const s=normalize(row,i,scale);if(ids.has(s.id))throw new Error(`Duplicate sample ID: ${s.id}`);ids.add(s.id);return s;});
}
export async function readDataset(file,scale){
 if(file.size>20*1024*1024)throw new Error('File exceeds 20 MB.');
 const ext=file.name.split('.').pop().toLowerCase();
 if(ext==='json')return validateRows(JSON.parse(await file.text()),'fraction');
 if(!['csv','xlsx','xls'].includes(ext))throw new Error('Choose a CSV, XLSX, XLS or JSON file.');
 const wb=ext==='csv'?XLSX.read(await file.text(),{type:'string',raw:true}):XLSX.read(await file.arrayBuffer(),{type:'array'});
 const rowsFor = sheet => {
  if (!sheet) throw new Error('Missing worksheet.');
  if(ext!=='csv') for(const [addr,cell] of Object.entries(sheet)){
   if(!addr.startsWith('!')&&cell.t==='n'&&cell.w?.endsWith('%')){cell.t='s';cell.v=String(cell.v*100)+'%';}
  }
  return XLSX.utils.sheet_to_json(sheet,{defval:null,raw:true});
 };
 const findSheet = name => wb.SheetNames.find(n=>n.trim().toLowerCase()===name);
 const samplesName=findSheet('samples'), resultsName=findSheet('results');
 if(samplesName&&resultsName){
  return joinWorkbookRows(rowsFor(wb.Sheets[samplesName]),rowsFor(wb.Sheets[resultsName]));
 }
 for(const name of wb.SheetNames){
  const rows=rowsFor(wb.Sheets[name]);
  if(rows.length&&Object.keys(rows[0]).some(k=>['text','writingsample','sampletext','essay','writingtext','writing','content'].includes(key(k))))return validateRows(rows,scale);
 }
 throw new Error('No data sheet found. Expected Samples and Results sheets or a combined data sheet.');
}
export function joinWorkbookRows(samples,results){
 const map=new Map();
 const idOf=row=>String(Object.entries(row).find(([k])=>key(k)==='id')?.[1]??'').trim();
 for(const row of results){const id=idOf(row);if(!id)throw new Error('Results sheet contains a missing ID.');if(map.has(id))throw new Error('Duplicate Results ID: '+id);map.set(id,row);}
 const merged=samples.map(row=>{const id=idOf(row);if(!map.has(id))throw new Error('Missing Results row for '+id);const result=map.get(id);map.delete(id);return {...result,...row};});
 if(map.size)throw new Error('Results contain IDs not found in Samples: '+[...map.keys()].join(', '));
 return validateRows(merged,'fraction');
}
