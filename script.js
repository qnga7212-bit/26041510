for(let k=0;k<25;k++){const b=document.createElement('span'),s=20+Math.random()*70;b.className='bubble';
b.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${10+Math.random()*14}s;animation-delay:-${Math.random()*20}s`;document.body.appendChild(b)}
