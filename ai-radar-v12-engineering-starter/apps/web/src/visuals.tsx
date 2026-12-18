import { useEffect, useRef, useState } from 'react';

export function Theme(){
  const [light,setLight]=useState(document.documentElement.dataset.theme==='light');
  function toggle(){
    const mode=light?'dark':'light';
    document.documentElement.dataset.theme=mode;
    try{localStorage.setItem('radar-theme',mode)}catch{}
    setLight(!light);
  }
  return <button type="button" className="mode" onClick={toggle} aria-label={light?'切换深色模式':'切换浅色模式'}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round">{light?<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>:<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>}</svg>
    {light?'深色':'浅色'}</button>
}
export function Mark(){
  return <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.3" aria-hidden="true"><circle cx="16" cy="16" r="13"/><path d="M16 16 27 5M23 16a7 7 0 1 1-7-7"/><circle cx="16" cy="16" r="2" fill="currentColor"/></svg>
}
export function Signal(){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current!;
    function draw(){
      const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,devicePixelRatio);
      if(!w||!h)return;
      canvas.width=w*d;canvas.height=h*d;
      const ctx=canvas.getContext('2d')!;
      ctx.scale(d,d);
      const dark=document.documentElement.dataset.theme!=='light';
      const ink=dark?'116,241,214':'0,117,113';
      const color=(a:number)=>'rgba('+ink+','+a+')';
      for(let line=0;line<57;line++){
        const t=line/56;
        ctx.beginPath();
        for(let x=0;x<=w;x+=2){
          const u=x/w;
          const ridge=Math.exp(-Math.pow((u-.62+.17*t)/.164,2));
          const y=h*(.58+.31*t-.48*ridge+.105*Math.sin(u*11+t*4.7)+.042*Math.cos(u*20-t*3)-.21*Math.exp(-Math.pow((u-.94)/.16,2)));
          ctx.lineTo(x,y);
          if(x%10===0&&line%3===0){ctx.fillStyle=color(.65);ctx.fillRect(x,y,1.3,1.3)}
        }
        ctx.strokeStyle=color(.19+.36*Math.pow(Math.cos(t*6),4));ctx.lineWidth=.8;ctx.stroke();
      }
    }
    const resize=new ResizeObserver(draw);resize.observe(canvas);
    const mode=new MutationObserver(draw);mode.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    return ()=>{resize.disconnect();mode.disconnect()};
  },[]);
  return <canvas ref={ref} className="signal" aria-hidden="true"/>;
}
