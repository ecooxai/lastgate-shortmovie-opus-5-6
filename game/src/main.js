const q=new URLSearchParams(location.search);
if(q.has('lab'))import('./game/lab.js').then(m=>m.lab(q)); else import('./game/boot.js').then(m=>m.boot(q));
