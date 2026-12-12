const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/trailkit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
setTimeout(()=>{
 try{
  ok($('#introTitle').textContent==='TrailKit','intro title');
  // seed plan: Kodachadri 14km gain900 pace3.5 group4 start06:30
  // moving=14/3.5+900/600=4+1.5=5.5 total=6.6=6h36 finish13:06 waterPP=ceil(3.3*2)/2=3.5 group=14
  const stats=$$('#statStrip .stat b').map(e=>e.textContent);
  ok(stats[0]==='Kodachadri','stat trek '+stats[0]);
  ok(stats[1]==='6h 36m','stat total '+stats[1]);
  ok(stats[2]==='3.5 L','stat water '+stats[2]);
  ok(stats[3]==='11 km','stat log km '+stats[3]);
  ok($('#planTitle').textContent.indexOf('Kodachadri')>-1,'plan title');
  ok($('#verdict').textContent.indexOf('This plan works')>-1,'verdict works');
  ok($('#verdict').textContent.indexOf('1:06 PM')>-1,'finish 1:06 PM: '+$('#verdict').textContent);
  ok($('#profileBox svg')!==null,'profile svg');
  ok($('#profileBox').textContent.indexOf('+900 m')>-1,'profile gain');
  const kv=$$('#planNums b').map(e=>e.textContent);
  ok(kv[0]==='5h 30m','moving '+kv[0]);ok(kv[1]==='6h 36m','total '+kv[1]);
  ok(kv[2]==='1:06 PM','back '+kv[2]);ok(kv[3]==='14 L','group water '+kv[3]);
  // treks + filters
  ok($$('#trekRail .trek').length===8,'8 treks');
  ok($$('#diffChips .chip').length===4,'4 chips');
  click($$('#diffChips .chip')[3]); // Hard
  ok($$('#trekRail .trek').length===2,'2 hard got '+$$('#trekRail .trek').length);
  click($$('#diffChips .chip')[1]); // Easy
  ok($$('#trekRail .trek').length===1,'1 easy');
  click($$('#diffChips .chip')[0]);
  ok($$('#trekRail .trek').length===8,'back to 8');
  // select Kumara Parvatha -> 28/3.5=8 +1600/600=2.667 moving10.667 total12.8=12h48 finish19:18 late
  const kp=$$('#trekRail .trek').find(c=>c.dataset.trek==='Kumara Parvatha');click(kp);
  ok($('#planTitle').textContent.indexOf('Kumara Parvatha')>-1,'KP selected');
  ok($('#verdict').textContent.indexOf('Too late')>-1,'KP late verdict');
  ok($('#verdict').className.indexOf('warn')>-1,'KP warn class');
  const kv2=$$('#planNums b').map(e=>e.textContent);
  ok(kv2[1]==='12h 48m','KP total '+kv2[1]);ok(kv2[2]==='7:18 PM','KP back '+kv2[2]);
  // back to Kodachadri, change group to 2 -> water 7L
  click($$('#trekRail .trek').find(c=>c.dataset.trek==='Kodachadri'));
  const gr=$('#groupRange');gr.value='2';gr.dispatchEvent(new w.Event('input',{bubbles:true}));
  ok($$('#planNums b')[3].textContent==='7 L','group2 water '+$$('#planNums b')[3].textContent);
  gr.value='4';gr.dispatchEvent(new w.Event('input',{bubbles:true}));
  // pace brisk 4.5: moving=14/4.5+1.5=4.611 total5.533=5h32 finish12:02
  const ps=$('#paceSel');ps.value='4.5';ps.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok($$('#planNums b')[1].textContent==='5h 32m','brisk total '+$$('#planNums b')[1].textContent);
  ok($$('#planNums b')[2].textContent==='12:02 PM','brisk back '+$$('#planNums b')[2].textContent);
  ps.value='3.5';ps.dispatchEvent(new w.Event('change',{bubbles:true}));
  // start late 14:00 -> finish 20:36 late
  const st=$('#startTime');st.value='14:00';st.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok($('#verdict').textContent.indexOf('Too late')>-1,'late start verdict');
  st.value='06:30';st.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok($('#verdict').textContent.indexOf('This plan works')>-1,'early again works');
  // pack: seed 4/18
  ok($('#packSummary').textContent.indexOf('4 of 18')>-1,'pack 4/18 '+$('#packSummary').textContent);
  ok($$('#packGrid .card').length===4,'4 pack groups');
  const boxes=$$('[data-pack]');ok(boxes.length===18,'18 items');
  const unchecked=boxes.find(b=>!b.checked);unchecked.checked=true;unchecked.dispatchEvent(new w.Event('change',{bubbles:true}));
  ok($('#packSummary').textContent.indexOf('5 of 18')>-1,'pack 5/18 '+$('#packSummary').textContent);
  // custom item
  $('#customItem').value='Trekking poles';click($('#addItemBtn'));
  ok($('#packSummary').textContent.indexOf('5 of 19')>-1,'pack 5/19 '+$('#packSummary').textContent);
  $('#customItem').value='Trekking poles';click($('#addItemBtn'));
  ok($('#packSummary').textContent.indexOf('5 of 19')>-1,'dup rejected');
  // quiz all correct: answers 1,1,1,1,1,1
  for(let i=0;i<6;i++){click($$('#quizCard .qopt')[1]);click($('#qNext'))}
  ok($('#quizCard').textContent.indexOf('6 / 6')>-1,'quiz 6/6 '+$('#quizCard').textContent.slice(0,60));
  ok($('#quizCard').textContent.indexOf('Best score: 6')>-1,'best saved');
  click($('#quizAgain'));
  for(let i=0;i<6;i++){click($$('#quizCard .qopt')[0]);click($('#qNext'))}
  ok($('#quizCard').textContent.indexOf('0 / 6')>-1,'quiz 0/6');
  ok($('#quizCard').textContent.indexOf('Best score: 6')>-1,'best kept');
  // log seed 2, add one
  ok($$('#logList .logrow').length===2,'2 log rows');
  $('#logName').value='Kodachadri';$('#logDate').value='2026-12-20';$('#logKm').value='14';$('#logNote').value='Cloud sea';
  click($('#addLogBtn'));
  ok($$('#logList .logrow').length===3,'3 log rows');
  ok($$('#statStrip .stat b')[3].textContent==='25 km','log km 25');
  // invalid log rejected
  $('#logName').value='';click($('#addLogBtn'));
  ok($$('#logList .logrow').length===3,'invalid log rejected');
  // delete first
  click($$('[data-del]')[0]);
  ok($$('#logList .logrow').length===2,'delete works');
  ok($$('#guideGrid .card').length===6,'6 guides');
  // persistence
  const saved=JSON.parse(w.localStorage.getItem('trailkit-v1'));
  ok(saved.sel==='Kodachadri','persist sel');ok(saved.best===6,'persist best');
  ok(saved.custom.includes('Trekking poles'),'persist custom');
  // no pictographic emoji
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html.replace(/[▲◷▦☑✦✎]/g,'')),'no emoji');
  ok(errors.length===0,'no js errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('exception '+e.stack)}
 console.log('QA '+pass+'/'+(pass+fail)+(fails.length?' FAILS: '+fails.join(' ;; '):''));
 process.exit(fail?1:0);
},600);
