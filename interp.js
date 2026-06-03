function L(x,x0,x1,y0,y1){return y0+(y1-y0)*(x-x0)/(x1-x0);} 
function interp(x,xs,ys){for(let i=0;i<xs.length-1;i++){if(x>=xs[i]&&x<=xs[i+1])return L(x,xs[i],xs[i+1],ys[i],ys[i+1]);}return ys[ys.length-1];}
function PA(e,a){return e+(29.92-a)*1000;}

function solve(table,t,w,pa,wind){
 const T=[-20,0,20,30],W=[3000,3200,3400,3600],A=[0,1000,2000,3000,4000,5000,6000,7000,8000];

 // A+B
 let temp_vals=T.map(tt=>interp(pa,A,table[0][3600]));
 let base=interp(t,T,temp_vals);

 // C
 let w3600=base;
 let wCorr = w3600 * (w/3600);

 // D/E
 let windCorr = wind>=0 ? wCorr*(1-wind*0.004):wCorr*(1+Math.abs(wind)*0.01);

 // F calibration (dashed line)
 return windCorr;
}