'use strict';
let accountState={checked:false,available:false,profile:null}, accountEmail='', accountResend=0, accountPhoto=null, accountPhotoChanged=false, accountPhotoTask=null, accountBusy=false;
async function accountCall(path,method='GET',body){const r=await fetch('/api/account'+path,{method,credentials:'same-origin',cache:'no-store',headers:body===undefined?undefined:{'content-type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)}),result=await r.json();if(!r.ok){let e=Error(result.message||'Não foi possível acessar a conta.');e.status=r.status;throw e}return result}
function accountIdentity(){return accountState.profile||(accountState.checked&&!accountState.available?localProfile:null)}
function accountApply(data){accountState={checked:true,available:!!data.available,profile:data.profile||null};syncFavoriteBell()}
async function initAccountProfile(){accountState.checked=true;syncFavoriteBell()}
function accountMsg(msg){const el=$('#account-message');if(el)el.textContent=msg}
function accountLoading(form,busy){accountBusy=busy;for(const b of form.querySelectorAll('button,input'))b.disabled=busy;if(!busy)updateAccountResend()}
function accountSeal(){return '<div class="account-security">'+ico('check')+' Sem senha. Seu código é de uso único.</div>'}
function accountAvatar(value){return '<span class="fav-profile-avatar account-avatar" id="account-avatar-preview">'+(value?'<img src="'+esc(value)+'" alt="Foto de perfil">':ico('profile'))+'</span>'}
function openLocalProfile(){state.modal={type:'account-login'};modal('<div class="fav-profile-hero">'+accountAvatar('')+'<h2 id="modalTitle">Meu perfil</h2><p>Entre com seu e-mail no CanchaScore para acessar sua conta e salvar a fotografia.</p><a class="primary" href="https://footix-stats.infinitedune256.chatgpt.site/" target="_blank" rel="noopener">Abrir login do CanchaScore</a></div>')}
function openAccountLogin(){
 state.modal={type:'account-login'};
 modal('<div class="fav-profile-hero">'+accountAvatar('')+'<h2 id="modalTitle">Entrar ou criar conta</h2><p>Informe seu e-mail para receber o código de acesso.</p></div><form id="account-email-form" class="fav-profile-form"><label>E-mail<input type="email" name="email" autocomplete="email" inputmode="email" maxlength="254" required placeholder="seu@email.com" value="'+esc(accountEmail)+'"></label><button class="primary" type="submit">Enviar código</button><p id="account-message" role="status" class="account-message"></p></form>'+accountSeal());
}
function updateAccountResend(){let el=$('#account-resend');if(!el)return;let sec=Math.max(0,Math.ceil((accountResend-Date.now())/1000));el.disabled=accountBusy||sec>0;el.textContent=sec?'Reenviar em '+sec+'s':'Reenviar código'}
function openAccountCode(){
 state.modal={type:'account-code'};modal('<div class="fav-profile-hero">'+accountAvatar('')+'<h2 id="modalTitle">Verifique seu e-mail</h2><p>Digite o código enviado para <strong>'+esc(accountEmail)+'</strong>.</p></div><form id="account-code-form" class="fav-profile-form"><label>Código de 6 dígitos<input class="account-code-input" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" placeholder="000000" required></label><button class="primary" type="submit">Confirmar e entrar</button><p id="account-message" role="status" class="account-message"></p><div class="account-inline"><button type="button" class="small-btn" id="account-resend" data-account-resend>Reenviar código</button><button type="button" class="small-btn" data-account-change-email>Trocar e-mail</button></div></form>'+accountSeal());updateAccountResend();
}
function openAccountEditor(){
 let p=accountState.profile;if(!p)return openAccountLogin();accountPhoto=p.avatar||null;accountPhotoChanged=false;accountPhotoTask=null;state.modal={type:'account-profile'};modal('<div class="fav-profile-hero">'+accountAvatar(accountPhoto)+'<h2 id="modalTitle">'+esc(p.name||'Complete seu perfil')+'</h2><p>'+esc(p.email)+'</p></div><form class="fav-profile-form" id="account-profile-form"><div class="account-photo-tools"><label class="account-photo-button">'+ico('profile')+' Escolher foto<input type="file" name="avatar" id="account-photo-input" accept="image/*"></label><button type="button" class="small-btn" data-account-remove-photo '+(!accountPhoto?'hidden':'')+'>Remover foto</button></div><label>Nome de exibição<input name="name" autocomplete="name" maxlength="50" required value="'+esc(p.name||'')+'" placeholder="Seu nome"></label><button class="primary" type="submit">Salvar perfil</button><p id="account-message" role="status" class="account-message"></p></form><button class="fav-add-empty account-logout" data-account-logout> Sair da conta</button>');
}
function updateAccountPhoto(){let el=$('#account-avatar-preview');if(el)el.innerHTML=accountPhoto?'<img src="'+esc(accountPhoto)+'" alt="Foto de perfil">':ico('profile');let r=$('[data-account-remove-photo]');if(r)r.hidden=!accountPhoto}
async function formatAccountPhoto(file){
 if(!file||!file.size||file.size>12*1024*1024||!/^image\/(jpeg|png|webp|gif|heic|heif|avif)$/.test(file.type))throw Error('Escolha uma foto de até 12 MB.');
 const src=URL.createObjectURL(file);try{let img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(Error('Não foi possível abrir a imagem. Tente PNG ou JPEG.'));img.src=src});const s=Math.min(img.width,img.height);if(!s)throw Error('Foto inválida.');let cv=document.createElement('canvas');cv.width=cv.height=256;const ctx=cv.getContext('2d');ctx.fillStyle='#242424';ctx.fillRect(0,0,256,256);ctx.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,256,256);return cv.toDataURL('image/jpeg',.88)}finally{URL.revokeObjectURL(src)}
}
document.addEventListener('change',e=>{if(e.target.id!=='account-photo-input'||!e.target.files?.length)return;let selected=e.target.files[0],form=e.target.closest('form');accountMsg('Preparando foto…');const task=formatAccountPhoto(selected);accountPhotoTask=task;task.then(value=>{if(accountPhotoTask!==task||!form.isConnected)return;accountPhoto=value;accountPhotoChanged=true;updateAccountPhoto();accountMsg('')}).catch(err=>{if(form.isConnected)accountMsg(err.message)}).finally(()=>{if(accountPhotoTask===task)accountPhotoTask=null})});
document.addEventListener('submit',async e=>{
 let form=e.target;if(!['account-email-form','account-code-form','account-profile-form'].includes(form.id))return;e.preventDefault();if(accountBusy)return;let data=new FormData(form);accountLoading(form,true);accountMsg('');
 try{
  if(form.id==='account-email-form'){accountEmail=String(data.get('email')||'').trim().toLowerCase();await accountCall('/code','POST',{email:accountEmail});accountResend=Date.now()+60000;openAccountCode()}
  if(form.id==='account-code-form'){accountApply(await accountCall('/verify','POST',{email:accountEmail,code:String(data.get('code')||'').trim()}));if(accountState.profile){openAccountEditor();toast('Você entrou na sua conta')}}
  if(form.id==='account-profile-form'){if(accountPhotoTask){accountPhoto=await accountPhotoTask;accountPhotoChanged=true}let body={name:String(data.get('name')||'').trim()};if(accountPhotoChanged)body.avatar=accountPhoto||null;accountApply(await accountCall('','PUT',body));openAccountEditor();toast('Perfil salvo na sua conta')}
 }catch(err){accountMsg(err.message)}finally{accountLoading(form,false)}
});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||!['accountResend','accountChangeEmail','accountRemovePhoto','accountLogout'].some(k=>k in b.dataset))return;e.preventDefault();e.stopImmediatePropagation();if(accountBusy)return;
 if('accountChangeEmail'in b.dataset){openAccountLogin();return}
 if('accountRemovePhoto'in b.dataset){accountPhotoTask=null;accountPhoto=null;accountPhotoChanged=true;updateAccountPhoto();accountMsg('');return}
 if('accountResend'in b.dataset){if(Date.now()<accountResend)return;accountLoading(b.closest('form'),true);try{await accountCall('/code','POST',{email:accountEmail});accountResend=Date.now()+60000;accountMsg('Novo código solicitado. Confira sua caixa de entrada.')}catch(err){accountMsg(err.message)}finally{accountLoading(b.closest('form'),false)}return}
 if('accountLogout'in b.dataset){accountBusy=true;b.disabled=true;try{await accountCall('/logout','POST',{});accountApply({available:true,profile:null});openAccountLogin();toast('Você saiu da conta')}catch(err){toast(err.message);b.disabled=false}finally{accountBusy=false}}
},true);
setInterval(updateAccountResend,1000);
window.addEventListener('pageshow',e=>{if(e.persisted)initAccountProfile()});
