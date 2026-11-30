(async () => {
 const byId = id => document.getElementById(id);
 const status = byId('status');
 try {
  // No participant identifiers are collected. Keep the condition stable in this tab.
  let condition;
  try { condition = Number(sessionStorage.getItem('study-condition-v6')); } catch {}
  if (![1,2,3].includes(condition)) {
   condition = 1 + Math.floor(Math.random() * 3);
   try { sessionStorage.setItem('study-condition-v6', String(condition)); } catch {}
  }
  const [sample, config] = await Promise.all(['study-sample.json','survey-config.json'].map(async path => {
   const res = await fetch(new URL(path, document.baseURI), {cache:'no-store'});
   if (!res.ok) throw Error('Study configuration could not be loaded.');
   return res.json();
  }));
  byId('score').textContent = (sample.score*100).toFixed(2)+'%';
  byId('essay').textContent = sample.text;
  byId('explanation').hidden = condition === 1;
  byId('appeal').hidden = condition !== 3;
  const response = byId('response'), submit = byId('submit');
  response.addEventListener('input', () => { submit.disabled = !response.value.trim(); });
  submit.addEventListener('click', () => {
   response.value = ''; response.disabled = true; submit.disabled = true;
   byId('ack').textContent = 'Simulated response completed. Your text was not saved or sent.';
  });
  if (!config.formUrl) {
   status.textContent = 'The survey is not available yet. Please contact the study facilitator.'; return;
  }
  const url = new URL(config.formUrl);
  if (url.protocol !== 'https:' || url.hostname !== 'docs.google.com' || !url.pathname.includes('/forms/') || !url.pathname.endsWith('/viewform')) throw Error('Survey link is not configured correctly.');
  const value = String(config.conditionValues?.[condition] ?? condition);
  if (/^entry\.\d+$/.test(config.conditionEntry || '')) {
   url.searchParams.set('usp','pp_url');
   url.searchParams.set(config.conditionEntry, value);
  } else {
   byId('condition-instruction').textContent = 'When the survey asks for your condition number, enter ' + value + '. Remember this number before continuing.';
  }
  byId('survey').disabled = false;
  status.textContent = '';
  byId('survey').addEventListener('click', () => { response.value=''; location.assign(url.href); });
 } catch(err) { status.textContent = err.message || 'Unable to load study.'; }
})();
