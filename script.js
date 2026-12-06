const $=s=>document.querySelector(s);
const parts=[];let nextId=1;
const partSelect=$('#partSelect'),partsList=$('#partsList');
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderParts(){
  $('#partCount').textContent=`${parts.length} PART${parts.length===1?'':'S'} ADDED`;
  $('#summaryParts').textContent=parts.length?parts.map(p=>p.name+(p.caliper?' ('+p.caliper+')':'')).join(' · '):'No parts added yet';
  if(!parts.length){partsList.innerHTML='<div class="empty-parts">Your project list is empty. Add your first part above.</div>';return;}
  partsList.innerHTML=parts.map(p=>`<article class="part-card" data-id="${p.id}"><div class="part-head"><b>${escapeHTML(p.name)}</b><button class="remove-part" type="button" data-remove="${p.id}">REMOVE ×</button></div>${p.name==='Brake calipers'?`<label>Caliper selection<select data-key="caliper"><option>Front</option><option>Rear</option><option>Complete set</option></select></label>`:''}<div class="part-fields"><label>PREPARATION<select data-key="prep"><option>Already stripped</option><option>Needs stripping</option><option>Needs rust removal</option><option>Stripping and rust removal</option><option>Unsure</option></select></label><label>COLOUR PREFERENCE<input data-key="colour" placeholder="e.g. Gloss black, candy red"></label><label>POWDER BRAND (OPTIONAL)<input data-key="brand" placeholder="Dulux, Interpon..."></label><label>COLOUR CODE (OPTIONAL)<input data-key="code" placeholder="Colour code"></label></div></article>`).join('');
  parts.forEach(p=>{const card=partsList.querySelector(`[data-id="${p.id}"]`);card.querySelectorAll('[data-key]').forEach(el=>{el.value=p[el.dataset.key]|| (el.dataset.key==='prep'?'Already stripped':'');el.addEventListener('input',()=>p[el.dataset.key]=el.value);});});
}
$('#addPart').addEventListener('click',()=>{let name=partSelect.value;if(name==='Other / custom part'){name=prompt('What part would you like coated?');if(!name?.trim())return;name=name.trim();}parts.push({id:nextId++,name,prep:'Already stripped',colour:'',brand:'',code:'',caliper:name==='Brake calipers'?'Complete set':''});renderParts();});
partsList.addEventListener('click',e=>{const id=Number(e.target.dataset.remove);if(id){const i=parts.findIndex(p=>p.id===id);if(i>-1)parts.splice(i,1);renderParts();}});
$('#photos').addEventListener('change',e=>{$('#fileNames').textContent=[...e.target.files].map(f=>f.name).join(' · ')||'';});
$('#isBusiness').addEventListener('change',e=>$('#businessNameWrap').classList.toggle('hidden',!e.target.checked));
$('#quoteForm').addEventListener('submit',e=>{
 e.preventDefault();
 if(!parts.length){$('#formMessage').textContent='Please add at least one part to your project.';return;}
 const name=$('#customerName').value.trim(),phone=$('#customerPhone').value.trim(),email=$('#customerEmail').value.trim();
 if(!name||!phone||!email){$('#formMessage').textContent='Please complete your name, phone number and email address.';return;}
 const lines=parts.map((p,i)=>`${i+1}. ${p.name}${p.caliper?' — '+p.caliper:''}\nPreparation: ${p.prep}\nColour: ${p.colour||'Not specified'}\nPowder brand: ${p.brand||'Not specified'}\nColour code: ${p.code||'Not specified'}`).join('\n\n');
 const msg=`CS COATINGS — QUOTE ENQUIRY\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\n${$('#isBusiness').checked?'Business: '+$('#businessName').value+'\n':''}Parts delivery: ${$('#delivery').value}\n\nPROJECT PARTS\n${lines}\n\nAdditional notes: ${$('#notes').value||'None'}\n\nSelected photo files: ${[...$('#photos').files].map(f=>f.name).join(', ')||'None selected'}\nPlease attach your photos to this email before sending.\n\nPlease assess and provide a manual quote.`;
 const url='mailto:customspeccoatings@gmail.com?subject='+encodeURIComponent('Quote request — Custom Spec Coatings')+'&body='+encodeURIComponent(msg);
 $('#formMessage').textContent='Opening your email app. Please attach your photos and press Send.';
 window.location.href=url;
});
document.querySelectorAll('.comparison').forEach(box=>{const range=box.querySelector('.ba-range');if(range){const update=()=>box.style.setProperty('--split',range.value+'%');range.addEventListener('input',update);update();}});
const menu=$('.menu-toggle'),nav=$('.main-nav');if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open?'true':'false');});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));}
$('#year').textContent=new Date().getFullYear();
