/**
 * Lot « Préparation de la production » — rapporteur d'erreurs du navigateur.
 *
 * Script inline posé dans le <head> par le layout racine, sur le modèle des
 * scripts de démarrage existants (thème, sidebar) : il ne charge aucun
 * morceau JavaScript, donc les budgets des pages ne bougent pas. Il écoute
 * `window.onerror` et les promesses rejetées non traitées, déduplique dans
 * la page (même nom + même message pendant 5 s) et envoie au plus un
 * rapport par erreur à POST /api/client-error (beacon quand c'est possible,
 * sinon fetch en keepalive). Le serveur assainit tout : ce script n'envoie
 * que le nom, un message tronqué à 500 caractères et le chemin courant.
 * Les pages d'erreur réutilisent `window.__evClientError` quand il existe.
 */
export const CLIENT_ERROR_BOOT_SCRIPT = `(function(){try{
var sent={};
function send(n,m){try{
var msg=String(m||'').slice(0,500);if(!msg)return;
var key=n+'|'+msg,t=Date.now();if(sent[key]&&t-sent[key]<5000)return;sent[key]=t;
var body=JSON.stringify({name:String(n||'Erreur').slice(0,80),message:msg,path:location.pathname});
if(navigator.sendBeacon){navigator.sendBeacon('/api/client-error',new Blob([body],{type:'application/json'}));}
else{fetch('/api/client-error',{method:'POST',body:body,headers:{'Content-Type':'application/json'},keepalive:true}).catch(function(){});}
}catch(e){}}
window.__evClientError=send;
window.addEventListener('error',function(e){var er=e.error;send(er&&er.name||'Erreur',er&&er.message||e.message||'Erreur navigateur');});
window.addEventListener('unhandledrejection',function(e){var r=e.reason;send(r&&r.name||'Promise rejetée',r&&r.message||String(r||'Promesse rejetée'));});
}catch(e){}})();`;
