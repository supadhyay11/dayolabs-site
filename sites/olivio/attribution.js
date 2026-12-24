// Carry the ad tags (utm_*, fbclid) from the link that brought a visitor here
// over to the Olivio app's sign-up and log-in links, so a sign-up can be
// traced back to the ad or post it came from. Nothing is sent anywhere else.
(function(){try{
var keys=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid'];
var p=new URLSearchParams(location.search),found={};
keys.forEach(function(k){var v=p.get(k);if(v)found[k]=v.slice(0,200)});
if(Object.keys(found).length)sessionStorage.setItem('olivio_attr',JSON.stringify(found));
var a=JSON.parse(sessionStorage.getItem('olivio_attr')||'{}');
if(!Object.keys(a).length)return;
document.querySelectorAll('a[href^="https://verde-gardener-app.web.app"]').forEach(function(l){
 var u=new URL(l.href);for(var k in a)u.searchParams.set(k,a[k]);l.href=u.toString();
});
}catch(e){}})();
