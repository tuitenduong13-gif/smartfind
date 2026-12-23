const slides=[...document.querySelectorAll('.slide')];
const current=document.getElementById('current');
const total=document.getElementById('total');
const progress=document.getElementById('progress');
const dots=document.getElementById('dots');
let index=0;
total.textContent=String(slides.length).padStart(2,'0');
slides.forEach((_,i)=>{const b=document.createElement('button');b.className='dot'+(i===0?' active':'');b.setAttribute('aria-label',`Go to slide ${i+1}`);b.addEventListener('click',()=>show(i));dots.appendChild(b)});
function show(next){
 index=Math.max(0,Math.min(slides.length-1,next));
 slides.forEach((s,i)=>s.classList.toggle('active',i===index));
 [...dots.children].forEach((d,i)=>d.classList.toggle('active',i===index));
 current.textContent=String(index+1).padStart(2,'0');
 progress.style.width=((index+1)/slides.length*100)+'%';
 document.title=`${slides[index].dataset.title} | SmartFind`;
}
document.getElementById('prev').addEventListener('click',()=>show(index-1));
document.getElementById('next').addEventListener('click',()=>show(index+1));
document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.goto))));
document.addEventListener('keydown',e=>{
 if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();show(index+1)}
 if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();show(index-1)}
 if(e.key.toLowerCase()==='f'){if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()}
 if(e.key==='Home')show(0);if(e.key==='End')show(slides.length-1);
});
let touchX=0;
document.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].screenX},{passive:true});
document.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-touchX;if(Math.abs(dx)>70)show(index+(dx<0?1:-1))},{passive:true});
const find=document.getElementById('findButton');
find.addEventListener('click',()=>{
 const phone=document.querySelector('.demo-phone'),status=document.getElementById('deviceStatus'),note=document.getElementById('demoNote');
 if(phone.classList.contains('searching'))return;
 phone.classList.add('searching');find.disabled=true;find.textContent='SEARCHING...';status.textContent='Searching nearby...';note.textContent='Playing a simulated search animation.';
 setTimeout(()=>{phone.classList.remove('searching');find.disabled=false;find.textContent='⌕  FIND MY ITEM';status.textContent='Demo found: nearby';note.textContent='Demo result only — no real Bluetooth connection.'},2600);
});
show(0);
