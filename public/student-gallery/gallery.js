(() => {
const rail=document.getElementById('rail'), photos=window.STUDENT_GALLERY_IMAGES || [];
const previous=document.getElementById('previous'), next=document.getElementById('next');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let active=0, scheduled=false;
photos.forEach((photo,index)=>{
 const figure=document.createElement('figure');figure.className='slide';figure.setAttribute('role','group');figure.setAttribute('aria-label',`Photograph ${index+1} of ${photos.length}`);
 const img=document.createElement('img');img.src=photo.src;img.alt=photo.alt;img.loading=index<2?'eager':'lazy';img.decoding='async';img.width=photo.width;img.height=photo.height;img.draggable=false;
 img.addEventListener('error',()=>{img.hidden=true;const text=document.createElement('p');text.className='image-error';text.textContent='This photograph is unavailable.';figure.append(text)});
 const caption=document.createElement('figcaption');caption.textContent=String(index+1).padStart(3,'0');figure.append(img,caption);rail.append(figure);
});
const slides=Array.from(rail.children);
function update(){document.getElementById('counter').textContent=`${String(active+1).padStart(3,'0')} / ${photos.length}`;document.getElementById('caption').textContent=photos[active]?.caption || 'Student moments';previous.disabled=active===0;next.disabled=active===photos.length-1;document.getElementById('progress').style.width=`${photos.length ? (active+1)/photos.length*100 : 0}%`;}
function go(index){const slide=slides[Math.max(0,Math.min(photos.length-1,index))];if(slide)rail.scrollTo({left:slide.offsetLeft-rail.offsetLeft-(rail.clientWidth-slide.clientWidth)/2,behavior:reduceMotion?'instant':'smooth'});}
previous.addEventListener('click',()=>go(active-1));next.addEventListener('click',()=>go(active+1));
rail.addEventListener('scroll',()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{const center=rail.scrollLeft+rail.clientWidth/2;let closest=Infinity;slides.forEach((slide,i)=>{const distance=Math.abs(slide.offsetLeft-rail.offsetLeft+slide.clientWidth/2-center);if(distance<closest){closest=distance;active=i}});update();scheduled=false})},{passive:true});
rail.addEventListener('wheel',event=>{if(Math.abs(event.deltaY)>Math.abs(event.deltaX)){event.preventDefault();rail.scrollLeft+=event.deltaY}},{passive:false});
document.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();go(active+1)}if(event.key==='ArrowLeft'){event.preventDefault();go(active-1)}if(event.key==='Home'){event.preventDefault();go(0)}if(event.key==='End'){event.preventDefault();go(photos.length-1)}});
const fullscreen=document.getElementById('fullscreen');if(!document.documentElement.requestFullscreen)fullscreen.hidden=true;
fullscreen.addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{fullscreen.title='Full screen is unavailable in this browser'}});
document.addEventListener('fullscreenchange',()=>{const label=document.fullscreenElement?'Exit full screen':'Enter full screen';fullscreen.title=label;fullscreen.setAttribute('aria-label',label)});
let timer=null,paused=false;const DELAY=3500;
function tick(){if(!paused&&!document.hidden&&photos.length>1)go(active>=photos.length-1?0:active+1)}
function restart(){clearInterval(timer);timer=setInterval(tick,DELAY)}
rail.addEventListener('mouseenter',()=>paused=true);rail.addEventListener('mouseleave',()=>{paused=false;restart()});
rail.addEventListener('touchstart',()=>{paused=true},{passive:true});rail.addEventListener('touchend',()=>{paused=false;restart()},{passive:true});
[previous,next].forEach(b=>b.addEventListener('click',restart));document.addEventListener('keydown',restart);
restart();
update();
})();
