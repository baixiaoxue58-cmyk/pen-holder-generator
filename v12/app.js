// Refresh pre-lock HTML once, preserving printer and design links.
if(document.querySelector('#settings')){
 const url=new URL(location.href);
 if(!url.searchParams.has('locked')){url.searchParams.set('locked','1');location.replace(url.href)}
 else document.body.textContent='请刷新页面以加载 PIN 码入口';
}
