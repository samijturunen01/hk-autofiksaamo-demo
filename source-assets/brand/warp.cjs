// Perspective-correct a quad of a photo into a rectangle (bilinear). Usage: warp.cjs in out W H x0 y0 x1 y1 x2 y2 x3 y3 (TL TR BR BL)
const sharp=require(process.cwd()+'/node_modules/sharp');
const [inp,out,Ws,Hs,...q]=process.argv.slice(2);const W=+Ws,H=+Hs;const P=q.map(Number);
function solve(A,b){const n=b.length;for(let i=0;i<n;i++){let m=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[m][i]))m=r;[A[i],A[m]]=[A[m],A[i]];[b[i],b[m]]=[b[m],b[i]];for(let r=0;r<n;r++){if(r===i)continue;const f=A[r][i]/A[i][i];for(let c=i;c<n;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i];}}return b.map((v,i)=>v/A[i][i]);}
const dst=[[0,0],[W,0],[W,H],[0,H]],src=[[P[0],P[1]],[P[2],P[3]],[P[4],P[5]],[P[6],P[7]]];
const A=[],b=[];for(let i=0;i<4;i++){const[x,y]=dst[i],[u,v]=src[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v);}
const h=solve(A,b);
(async()=>{const {data,info}=await sharp(inp).removeAlpha().raw().toBuffer({resolveWithObject:true});const SW=info.width,SH=info.height;const o=Buffer.alloc(W*H*3);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=h[6]*x+h[7]*y+1;const u=(h[0]*x+h[1]*y+h[2])/d,v=(h[3]*x+h[4]*y+h[5])/d;const x0=Math.floor(u),y0=Math.floor(v),fx=u-x0,fy=v-y0;
for(let c=0;c<3;c++){const g=(xx,yy)=>data[((Math.min(SH-1,Math.max(0,yy)))*SW+Math.min(SW-1,Math.max(0,xx)))*3+c];o[(y*W+x)*3+c]=Math.round(g(x0,y0)*(1-fx)*(1-fy)+g(x0+1,y0)*fx*(1-fy)+g(x0,y0+1)*(1-fx)*fy+g(x0+1,y0+1)*fx*fy);}}
await sharp(o,{raw:{width:W,height:H,channels:3}}).png().toFile(out);console.log('ok');})();
