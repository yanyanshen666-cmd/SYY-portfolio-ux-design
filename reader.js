(()=>{
 const deck=document.querySelector('.reader'),bar=document.querySelector('.bar'),toc=deck.querySelector('.toc')
 const links=[...toc.children],slides=[...deck.querySelectorAll('.sheet')]
 let pinned=false
 function jump(){
   const i=links.findIndex(a=>a.hash===location.hash)
   if(i<0)return
   pinned=true
   window.scrollTo({top:scrollY+slides[i].getBoundingClientRect().top-bar.offsetHeight,behavior:'instant'})
   update()
 }
 toc.addEventListener('click',e=>{
   const a=e.target.closest('a')
   if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return
   e.preventDefault()
   if(location.hash!==a.hash)history.pushState(null,'',a.hash)
   jump()
 })
 for(const event of ['wheel','touchstart','keydown','pointerdown'])window.addEventListener(event,()=>{pinned=false},{passive:true})
 window.addEventListener('resize',()=>{if(pinned)jump()})
 window.addEventListener('hashchange',jump)
 window.addEventListener('load',jump)
 const box=document.querySelector('.zoomBox'),photo=box.querySelector('img')
 let current=-1
 function update(){
   const line=bar.offsetHeight+Math.min(innerHeight*.36,slides[0].offsetHeight*.55)
   let i=0
   while(i+1<slides.length && slides[i+1].getBoundingClientRect().top<=line)i++
   if(current===i)return
   links[current]?.removeAttribute('aria-current')
   current=i
   links[i].setAttribute('aria-current','location')
   toc.scrollTop=Math.max(0,i-4)*links[i].getBoundingClientRect().height
 }
 new ResizeObserver(()=>{
   deck.style.setProperty('--head',bar.offsetHeight+'px')
   current=-1
   links.forEach(a=>a.removeAttribute('aria-current'))
   update()
 }).observe(bar)
 window.addEventListener('scroll',update,{passive:true})
 update()
 deck.addEventListener('click',e=>{
   const button=e.target.closest('button:not(#replay10)')
   if(!button)return
   const img=button.closest(".sheet").querySelector("img")
   photo.src=img.src
   photo.alt=img.alt
   box.showModal()
 })
 box.onclick=()=>box.close()
})()

;(()=>{
 const toc=document.querySelector('.reader .toc')
 function highlight(link){
   if(!link)return
   toc.style.setProperty('--hover-y',link.offsetTop+'px')
   toc.classList.add('tracking')
 }
 toc.addEventListener('pointerover',e=>highlight(e.target.closest('a')))
 toc.addEventListener('pointerleave',()=>toc.classList.remove('tracking'))
 toc.addEventListener('scroll',()=>{
   if(toc.classList.contains('tracking'))highlight(toc.querySelector('a:hover'))
 },{passive:true})
})()

;(()=>{
 document.querySelectorAll('.flowFrame').forEach((frame,index)=>{
 const img=frame.querySelector('img'),box=document.querySelector('.zoomBox')
 const normal=frame.querySelector('svg'),large=box.querySelectorAll('svg.flowOverlay')[index]
 const bar=document.querySelector('.bar')
 let visible=false,active=null,time=0
 for(const svg of [normal,large])svg.pauseAnimations()
 function sync(){
   const next=document.hidden||!img.naturalWidth?null:
     box.open?(box.querySelector('img').src===img.src?large:null):visible?normal:null
   if(active===next)return
   if(active){
     active.pauseAnimations()
     time=active.getCurrentTime()
     active.classList.remove('running')
   }
   active=next
   if(!active){
     if(frame.hasAttribute("data-restart") && !visible)time=0
     return
   }
   active.setCurrentTime(time)
   active.classList.add('running')
   for(const rect of active.querySelectorAll('.a')){
     for(const anim of rect.getAnimations())anim.currentTime=time*1000
   }
   active.unpauseAnimations()
 }
 if(frame.closest('#slide-10')){
   const replay=document.querySelector('#replay10')
   if(replay){
     let raf
     function tick(){
       if(!active)return
       replay.style.setProperty('--progress',(active.getCurrentTime()%9)/9)
       raf=requestAnimationFrame(tick)
     }
     replay.onclick=()=>{
       time=0
       if(active){active.setCurrentTime(0);active.unpauseAnimations()}
       else sync()
     }
     new MutationObserver(()=>{cancelAnimationFrame(raf);tick()}).observe(normal,{attributes:true,attributeFilter:['class']})
   }
 }
 let observer
 function observe(){
   observer?.disconnect()
   observer=new IntersectionObserver(entries=>{
     visible=entries[entries.length-1].isIntersecting
     sync()
   },{rootMargin:'-'+bar.offsetHeight+'px 0px 0px 0px'})
   observer.observe(img)
 }
 new ResizeObserver(observe).observe(bar)
 new MutationObserver(sync).observe(box,{attributes:true,attributeFilter:['open']})
 img.addEventListener('load',sync)
 document.addEventListener('visibilitychange',sync)
 })
})()
