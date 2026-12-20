
(()=>{
const id='c580-full',old=document.getElementById(id);
if(old){old.remove();return;}
const box=document.createElement('div');
box.id=id;
Object.assign(box.style,{position:'fixed',top:'15px',right:'15px',width:'360px',maxHeight:'90vh',overflowY:'auto',background:'#1b1d24',color:'#f1f5f9',borderRadius:'14px',boxShadow:'0 12px 35px #000a',zIndex:'2147483647',fontFamily:'Consolas,monospace',padding:'12px',border:'1px solid #334155'});
document.body.appendChild(box);
let deg=false,ans=0,shift=false;
const style=`<style>
#c580-full button,#c580-full input,#c580-full select{font-family:inherit}
#c580-full button{cursor:pointer;border:0;border-radius:6px;padding:8px;color:white;background:#1e293b}
#c580-full input,#c580-full select{box-sizing:border-box;width:100%;padding:7px;background:#0f172a;color:white;border:1px solid #475569;border-radius:5px}
#c580-full .grid{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
#c580-full .screen{background:#cbd5c0;color:#0f172a;padding:10px;border-radius:8px;margin-bottom:8px}
#c580-full .result{font-size:18px;font-weight:bold;min-height:25px;overflow-wrap:anywhere}
#c580-full .section{display:grid;gap:6px;margin:8px 0}
#c580-full .actions{display:flex;flex-wrap:wrap;gap:5px;margin:8px 0}
#c580-full .output{background:#cbd5c0;color:#0f172a;padding:10px;border-radius:7px;white-space:pre-wrap;overflow-wrap:anywhere;min-height:35px;margin-top:8px}
</style>`;
box.innerHTML=style+`
<div id="hd" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;cursor:move">
<b style="color:#38bdf8">CASIO fx-580VN X</b>
<div style="display:flex;gap:4px">
<button id="shift" style="background:#334155;color:#fbbf24">SHIFT</button>
<button id="angle" style="background:#334155;color:#4ade80">RAD</button>
<button id="close" style="background:#dc2626">✕</button>
</div></div>
<div class="actions" id="menus"></div>
<div id="content"></div>`;
const $=s=>box.querySelector(s);
$('#close').onclick=()=>box.remove();
$('#angle').onclick=()=>{deg=!deg;$('#angle').textContent=deg?'DEG':'RAD';};
$('#shift').onclick=()=>{shift=!shift;$('#shift').style.background=shift?'#fbbf24':'#334155';$('#shift').style.color=shift?'#000':'#fbbf24';};
let drag=false,dx=0,dy=0;
$('#hd').onmousedown=e=>{if(e.target.tagName==='BUTTON')return;drag=true;dx=e.clientX-box.offsetLeft;dy=e.clientY-box.offsetTop;};
document.addEventListener('mousemove',move);
document.addEventListener('mouseup',()=>drag=false);
function move(e){if(drag){box.style.left=e.clientX-dx+'px';box.style.top=e.clientY-dy+'px';box.style.right='auto';}}
const rad=x=>deg?x*Math.PI/180:x;
const angle=x=>deg?x*180/Math.PI:x;
function calc(s,x=0){
s=s.replace(/×/g,'*').replace(/÷/g,'/').replace(/π/g,'pi').replace(/\^/g,'**').replace(/√/g,'sqrt');
s=s.replace(/(\d+)!/g,'fact($1)').replace(/\bAns\b/g,'('+ans+')');
const names=['sin','cos','tan','asin','acos','atan','sqrt','cbrt','abs','ln','log','exp','fact','pi','e','x'];
const scope={
x,pi:Math.PI,e:Math.E,
sin:v=>Math.sin(rad(v)),cos:v=>Math.cos(rad(v)),tan:v=>Math.tan(rad(v)),
asin:v=>angle(Math.asin(v)),acos:v=>angle(Math.acos(v)),atan:v=>angle(Math.atan(v)),
sqrt:Math.sqrt,cbrt:Math.cbrt,abs:Math.abs,ln:Math.log,log:Math.log10,exp:Math.exp,
fact:n=>{if(n<0||n>170||!Number.isInteger(n))throw Error();let r=1;for(let i=2;i<=n;i++)r*=i;return r;}
};
if(!/^[0-9+\-*/().,%\sA-Za-z_!]+$/.test(s))throw Error('Syntax');
const f=Function(...names,'return ('+s+')');
const v=f(...names.map(n=>scope[n]));
if(typeof v!=='number'||!Number.isFinite(v))throw Error('Math');
return +v.toPrecision(12);
}
function output(v){return Number(v.toFixed(8)).toString();}
function renderCalc(){
$('#content').innerHTML=`
<div class="screen"><input id="expr" placeholder="Nhập phép tính..." style="background:transparent;color:#0f172a;border:0;font-size:15px"><div class="result" id="res">0</div></div>
<div class="grid" id="keys"></div>`;
const keys=['sin(','cos(','tan(','asin(','acos(','ln(','log(','√(','^','DEL','(',')','π','e','Ans','7','8','9','÷','!','4','5','6','×','x','1','2','3','-','(-)','0','.','%','+','='];
const input=$('#expr'),res=$('#res');
function run(){try{let v=calc(input.value);ans=v;res.textContent=output(v);}catch(e){res.textContent='Syntax ERROR';}}
keys.forEach(k=>{
let b=document.createElement('button');b.textContent=k;
b.style.background=k==='='?'#15803d':['DEL','(-)'].includes(k)?'#b91c1c':'#1e293b';
b.onclick=()=>{
if(k==='='){run();return;}
if(k==='DEL'){input.value=input.value.slice(0,-1);return;}
if(k==='(-)'){input.value+='-';return;}
input.value+=k;input.focus();
};
$('#keys').appendChild(b);
});
input.onkeydown=e=>{if(e.key==='Enter')run();};
}
function renderEq(){
$('#content').innerHTML=`
<div class="section">
<div>Phương trình ax² + bx + c = 0</div>
<div class="grid" style="grid-template-columns:repeat(3,1fr)">
<input id="a" placeholder="a" value="1"><input id="b" placeholder="b" value="-5"><input id="c" placeholder="c" value="6">
</div>
<button id="solve" style="background:#15803d">GIẢI PHƯƠNG TRÌNH</button>
<div class="output" id="out">Nhập hệ số rồi nhấn Giải</div>
</div>`;
$('#solve').onclick=()=>{
let a=+$(`#a`).value,b=+$(`#b`).value,c=+$(`#c`).value;
let out=$('#out');
if(!a){out.textContent=b?`x = ${output(-c/b)}`:c?'Vô nghiệm':'Vô số nghiệm';return;}
let d=b*b-4*a*c;
if(d<0)out.textContent=`x1 = ${output(-b/(2*a))} + ${output(Math.sqrt(-d)/(2*a))}i\nx2 = ${output(-b/(2*a))} - ${output(Math.sqrt(-d)/(2*a))}i`;
else if(d===0)out.textContent=`Nghiệm kép x = ${output(-b/(2*a))}`;
else out.textContent=`x1 = ${output((-b+Math.sqrt(d))/(2*a))}\nx2 = ${output((-b-Math.sqrt(d))/(2*a))}`;
};
}
function renderMat(){
$('#content').innerHTML=`
<div class="section">
<label>Kích thước ma trận</label><select id="size"><option value="2">2 × 2</option><option value="3">3 × 3</option></select>
<div>Ma trận A</div><div id="ma" class="grid"></div>
<div>Ma trận B</div><div id="mb" class="grid"></div>
<div class="actions">
<button data-op="add">A + B</button><button data-op="sub">A - B</button><button data-op="mul">A × B</button><button data-op="det">Det(A)</button><button data-op="inv">A⁻¹</button><button data-op="tr">Trn(A)</button>
</div><div class="output" id="out">Kết quả</div></div>`;
function build(){
let n=+$('#size').value;
['ma','mb'].forEach((id,j)=>{
let el=$('#'+id);el.style.gridTemplateColumns=`repeat(${n},1fr)`;
el.innerHTML='';
for(let i=0;i<n*n;i++){let inp=document.createElement('input');inp.className='m'+j;inp.value=i%(n+1)===0?'1':'0';el.appendChild(inp);}
});
}
$('#size').onchange=build;build();
function get(cls,n){let v=[...box.querySelectorAll('.'+cls)].map(x=>+x.value||0);return Array.from({length:n},(_,i)=>v.slice(i*n,(i+1)*n));}
function det(a){if(a.length===2)return a[0][0]*a[1][1]-a[0][1]*a[1][0];return a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])-a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])+a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0]);}
function fmt(a){return a.map(r=>'[ '+r.map(output).join('   ')+' ]').join('\n');}
box.querySelectorAll('[data-op]').forEach(btn=>btn.onclick=()=>{
let n=+$('#size').value,A=get('m0',n),B=get('m1',n),op=btn.dataset.op,r;
try{
if(op==='det')r=output(det(A));
if(op==='add')r=fmt(A.map((row,i)=>row.map((v,j)=>v+B[i][j])));
if(op==='sub')r=fmt(A.map((row,i)=>row.map((v,j)=>v-B[i][j])));
if(op==='mul')r=fmt(A.map((row,i)=>B[0].map((_,j)=>row.reduce((s,v,k)=>s+v*B[k][j],0))));
if(op==='tr')r=fmt(A[0].map((_,j)=>A.map(row=>row[j])));
if(op==='inv'){
let d=det(A);if(!d)throw Error();
if(n===2)r=fmt([[A[1][1]/d,-A[0][1]/d],[-A[1][0]/d,A[0][0]/d]]);
else{
let cof=(i,j)=>{let rows=[0,1,2].filter(x=>x!==i),cols=[0,1,2].filter(x=>x!==j);return ((i+j)%2?-1:1)*(A[rows[0]][cols[0]]*A[rows[1]][cols[1]]-A[rows[0]][cols[1]]*A[rows[1]][cols[0]]);};
r=fmt([0,1,2].map(i=>[0,1,2].map(j=>cof(j,i)/d)));
}
}
$('#out').textContent=r;
}catch(e){$('#out').textContent='Math ERROR';}
});
}
function renderVec(){
$('#content').innerHTML=`
<div class="section">
<div>Vectơ A (x, y, z)</div><div class="grid" style="grid-template-columns:repeat(3,1fr)"><input class="va" value="1"><input class="va" value="2"><input class="va" value="3"></div>
<div>Vectơ B (x, y, z)</div><div class="grid" style="grid-template-columns:repeat(3,1fr)"><input class="vb" value="4"><input class="vb" value="5"><input class="vb" value="6"></div>
<div class="actions"><button data-v="dot">A · B</button><button data-v="cross">A × B</button><button data-v="len">Độ dài</button><button data-v="ang">Góc</button></div>
<div class="output" id="out">Chọn phép toán</div></div>`;
const get=c=>[...box.querySelectorAll('.'+c)].map(x=>+x.value||0);
box.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{
let a=get('va'),v=get('vb'),dot=a.reduce((s,x,i)=>s+x*v[i],0),r;
switch(b.dataset.v){
case'dot':r='A · B = '+output(dot);break;
case'cross':r='A × B = ('+output(a[1]*v[2]-a[2]*v[1])+', '+output(a[2]*v[0]-a[0]*v[2])+', '+output(a[0]*v[1]-a[1]*v[0])+')';break;
case'len':r='|A| = '+output(Math.hypot(...a))+'\n|B| = '+output(Math.hypot(...v));break;
case'ang':r=!Math.hypot(...a)||!Math.hypot(...v)?'Math ERROR':'Góc = '+output(angle(Math.acos(Math.max(-1,Math.min(1,dot/(Math.hypot(...a)*Math.hypot(...v)))))))+(deg?'°':' rad');break;
}
$('#out').textContent=r;
});
}
function renderCalculus(){
$('#content').innerHTML=`
<div class="section">
<label>Hàm số f(x)</label><input id="fn" value="x^3-3*x+1">
<label>Giá trị x₀</label><input id="x0" type="number" value="2">
<label>Cận dưới a</label><input id="aa" type="number" value="0">
<label>Cận trên b</label><input id="bb" type="number" value="3">
<div class="actions"><button id="der">ĐẠO HÀM</button><button id="integ">TÍCH PHÂN</button></div>
<div class="output" id="out">Kết quả</div></div>`;
$('#der').onclick=()=>{try{let x=+$('#x0').value,h=1e-5,f=$('#fn').value;$('#out').textContent="f'("+x+") ≈ "+output((calc(f,x+h)-calc(f,x-h))/(2*h));}catch(e){$('#out').textContent='Syntax ERROR';}};
$('#integ').onclick=()=>{try{let a=+$('#aa').value,b=+$('#bb').value,n=1000,h=(b-a)/n,f=$('#fn').value,s=calc(f,a)+calc(f,b);for(let i=1;i<n;i++)s+=(i%2?4:2)*calc(f,a+i*h);$('#out').textContent='Tích phân ≈ '+output(s*h/3);}catch(e){$('#out').textContent='Syntax ERROR';}};
}
function renderTable(){
$('#content').innerHTML=`
<div class="section">
<label>Hàm số f(x)</label><input id="fn" value="x^2+2*x+1">
<label>Bắt đầu</label><input id="start" type="number" value="-5">
<label>Kết thúc</label><input id="end" type="number" value="5">
<label>Bước</label><input id="step" type="number" value="1">
<button id="make" style="background:#15803d">XUẤT BẢNG TABLE</button>
<div class="output" id="out">Bảng giá trị</div></div>`;
$('#make').onclick=()=>{
let f=$('#fn').value,a=+$('#start').value,b=+$('#end').value,s=+$('#step').value;
if(s<=0||b<a||(b-a)/s>200){$('#out').textContent='Thông số không hợp lệ';return;}
try{
let rows=['x       f(x)'];
for(let x=a;x<=b+1e-9;x+=s)rows.push(output(x)+'       '+output(calc(f,x)));
$('#out').textContent=rows.join('\n');
}catch(e){$('#out').textContent='Syntax ERROR';}
};
}
const modes=[['1. Tính toán',renderCalc],['2. Phương trình',renderEq],['3. Ma trận',renderMat],['4. Vectơ',renderVec],['5. Đạo hàm/Tích phân',renderCalculus],['6. Bảng TABLE',renderTable]];
modes.forEach(([name,fn])=>{
let b=document.createElement('button');b.textContent=name;b.style.fontSize='11px';b.onclick=fn;$('#menus').appendChild(b);
});
renderCalc();
})();
