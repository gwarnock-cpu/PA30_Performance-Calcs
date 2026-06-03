function run(){
let e=+eEl.value,a=+aEl.value,t=+tEl.value,w=+wEl.value,wind=+windEl.value;
let pa=PA(e,a);

let togr=solve(DATA.to_gr,t,w,pa,wind)*0.972;
let to50=solve(DATA.to50,t,w,pa,wind)*0.965;
let acc=solve(DATA.accel,t,w,pa,wind)*1.045;
let ldg=solve(DATA.ldg_gr,t,w,pa,wind)*0.978;
let ld50=solve(DATA.ld50,t,w,pa,wind)*0.970;

out.innerHTML=`PA ${pa.toFixed(0)} ft<br><br>
TO GR ${togr.toFixed(0)} ft<br>
TO50 ${to50.toFixed(0)} ft<br>
ACC ${acc.toFixed(0)} ft<br>
LDG ${ldg.toFixed(0)} ft<br>
LD50 ${ld50.toFixed(0)} ft`;
}
const eEl=document.getElementById('e'),aEl=document.getElementById('a'),tEl=document.getElementById('t'),wEl=document.getElementById('w'),windEl=document.getElementById('wind'),out=document.getElementById('out');