document.querySelectorAll('.menu-toggle').forEach(button => {
  const nav = document.getElementById(button.getAttribute('aria-controls'));
  button.addEventListener('click', () => {const open = nav.classList.toggle('open');button.setAttribute('aria-expanded', String(open));});
});
const search = document.querySelector('#publication-search'), types = document.querySelector('#publication-type');
if (search && types) {
  const papers = Array.from(document.querySelectorAll('.paper[data-kind]'));
  function filter(){const q=search.value.toLocaleLowerCase().trim();let n=0;papers.forEach(p=>{const show=(!q||p.textContent.toLocaleLowerCase().includes(q))&&(types.value==='all'||p.dataset.kind===types.value);p.hidden=!show;if(show)n++;});document.querySelector('#publication-count').textContent=n+' of '+papers.length+' works';document.querySelector('#empty-results').hidden=n!==0;}
  search.addEventListener('input',filter);types.addEventListener('change',filter);filter();
}
// Original illustration of coupled phases; not simulation data or experimental results.
const canvas=document.querySelector('#phase-network');
if(canvas){
 const ctx=canvas.getContext('2d'), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let w=0,h=0, nodes=[], edges=[], angle=0;
 function resize(){const a=canvas.getBoundingClientRect();w=a.width;h=a.height;let dpr=Math.min(devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);nodes=[];edges=[];const radius=Math.min(w,h)*.35,cx=w*.5,cy=h*.43;for(let i=0;i<32;i++){let ring=i<12?0:1,j=ring?i-12:i,n=ring?20:12,theta=j/n*Math.PI*2+(ring?.19:0),r=ring?radius:radius*.54;nodes.push({x:cx+r*Math.cos(theta),y:cy+r*Math.sin(theta),phase:theta*1.8+(i%4)*.43});}for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=nodes[i],b=nodes[j],distance=Math.hypot(a.x-b.x,a.y-b.y);if(distance<radius*.61)edges.push([i,j]);}draw();}
 function draw(){ctx.clearRect(0,0,w,h);ctx.lineWidth=.7;for(let [i,j] of edges){const a=nodes[i],b=nodes[j];ctx.strokeStyle='rgba(142,220,195,'+(.12+.12*(1+Math.cos(a.phase-b.phase+angle)))+')';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}nodes.forEach((n,i)=>{const p=n.phase+angle*(.52+(i%5)*.035),r=i<12?8.5:6.5;ctx.strokeStyle=i%4===0?'#e8b383':'#83d6c4';ctx.lineWidth=1;ctx.beginPath();ctx.arc(n.x,n.y,r,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(n.x,n.y);ctx.lineTo(n.x+Math.cos(p)*r,n.y+Math.sin(p)*r);ctx.stroke();ctx.fillStyle='#e7f4eb';ctx.beginPath();ctx.arc(n.x,n.y,1.8,0,Math.PI*2);ctx.fill()});}
 function loop(){angle+=.018;draw();requestAnimationFrame(loop)};new ResizeObserver(resize).observe(canvas);resize();if(!reduced)requestAnimationFrame(loop);
}
