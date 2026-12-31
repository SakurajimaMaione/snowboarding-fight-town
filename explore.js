let exploring=false,lens=Number(localStorage.getItem("sft-camera")==="1"),forest=[],cars=[],track=[],spray=[],riding=false,journey=0,mapOpen=false,camPoint=new T.Vector3(),car,stop=false,streak=0,laps=0,scenery=[],trackMesh,puffs,shapes=[],arrival=false
const bottom=560,routeNames=['松林缓坡','云岭大道','飞雪公园'],routeColors=['#12bf8b','#228bff','#ff5c3a']
let liftX=-12,peak=0,crossing=false
const twin=()=>m===0,centers=()=>twin()?[110,-110]:[0]
const names=['Peak to Creek','Harmony Ridge','Village Run','Burnt Stew','Matthews','Glacier Road','Staircase','Jersey Cream','Blowdown','The Bite']
const courses=[
['峰顶长降','山脊弯','回村线','雪碗','横切线','冰川谷','阶梯坡','奶油碗','林间落差','短陡坡'],
['Super','Center','Kokutai'],
['H10 追风','H18 南楼','D14 青云'],
['飞龙道','银龙道','金龙道'],
['13 Downhill','7 Standard','1 National']]
const specs=[['连绵长坡','山脊连弯','宽道巡航','开阔雪碗','横切山腰','冰川谷地','阶梯落差','碗壁走刃','穿林起伏','短陡急弯'],
['粉雪陡坡','缓坡巡航','连续变坡'],['开阔长弯','林间缓坡','起伏长降'],['连续跳台','宽距旗门','短距竞速弯'],['高山速降','山脊巡航','陡坡急弯']]
function guide(){
if(m>4)return '沿旗门自由选线，林间可横切。'
let rows=courses[m].map((n,j)=>'<div><b>'+(m? n:names[j])+'</b> · '+specs[m][j]+'</div>')
if(lens){if(!m)rows=[...rows.slice(0,5).reverse(),...rows.slice(5).reverse()];else rows.reverse()}return '<details><summary>精选雪道 · 从左到右（缩景改编）</summary>'+(m?rows.reverse().join(''):'<strong>惠斯勒</strong>'+rows.slice(0,5).join('')+'<strong>黑梳山</strong>'+rows.slice(5).join(''))+'</details>'}
function label(j){return twin()?courses[0][j]:courses[m]?.[j]||routeNames[j]}
const shades=['#ff7343','#18b885','#288eff','#18b885','#864ff0','#864ff0','#288eff','#18b885','#ff7343','#288eff']
function routes(z,c){
let f=smooth(z/96)*smooth((bottom-z)/103)
return [2,1,0,-1,-2].map((i,j)=>c+f*(i*(33+3*cos(z*.032))+sin(z*(c>0?.037:.052)+i*1.8)*(i?8:4)+(c<0?6*sin(z*.025):0)))}
function transfer(){return twin()&&!riding&&me.z<29&&abs(me.x-peak)<18}
function mountainName(){return peak>0?'惠斯勒':'黑梳山'}
const smooth=t=>(t=clamp(t,0,1),t*t*(3-2*t))
function lanes(z){if(twin())return [...routes(z,110),...routes(z,-110)]
if(m<=4){
let f=smooth(z/90)*smooth((560-z)/102)
if(m===1)return [(-42+9*sin(z*.048))*f,4*sin(z*.021)*f,(48+13*sin(z*.035))*f]
if(m===2)return [(-50+14*sin(z*.021))*f,8*sin(z*.015)*f,(48+14*cos(z*.026))*f]
if(m===3)return [(-44+4*sin(z*.03))*f,8*sin(z*.035)*f,(43+6*sin(z*.072))*f]
return [(-51+12*cos(z*.024))*f,9*cos(z*.03)*f,(44+12*sin(z*.054))*f]}
let f=smooth(z/89)*smooth((bottom-z)/100)
return [(-46+10*sin(z*.035+m))*f,9*sin(z*.032+m)*f,(46+10*cos(z*.037+m))*f]}
function path(x,z){let d=lanes(z).map(q=>abs(x-q)),j=d.indexOf(Math.min(...d));if(!twin()&&(z<16||z>535))j=1;return [j,d[j]]}
function terrain(x,z){
if(twin()){
let c=x>=0?110:-110,u=x-c,mid=smooth(z/65)*smooth((560-z)/70)
let ridge=abs(x),valley=-67*smooth((46-ridge)/46)*(1-smooth(z/520))
let snow=c>0?1.36*sin(z*.057+u*.07)+.6*cos(u*.21-z*.092):1.9*sin(z*.079+u*.058)+.48*sin(u*.345+z*.17)
let bowl=3*smooth((abs(u)-66)/20)*mid
let hill= Math.max(0,-z-7)*(.73+.35*cos(u*.04))
let relief=0
if(mid>0){let line=routes(z,c)
for(let j=0;j<5;j++){
let r=abs(x-line[j]),w=smooth(1-r/15)
let profile=c>0?[2.4*sin(z*.023),1.25,0,-2.5,.55*cos(z*.059)]:[-2.2,1.23*sin(z*.185),-2.75,.85*sin(z*.131),3*sin(z*.06)]
relief+=profile[j]*w}}
return -.31*z+valley+mid*(snow+relief)+bowl+hill+3.2*mid*sin(u*.057)*cos(z*.024)+.27*sin(z*.24+u*.19)
}
let f=smooth(z/60)*smooth((bottom-z)/80),a=lanes(z)[2],d=((z+15)%78),lip=d<10?.17*d:d<15?(15-d)*.34:0
let [left,center,right]=lanes(z),outer=smooth((abs(x-center)-8)/9),side=smooth(1-abs(x-left)/11)
if(m<=4){
let A=smooth(1-abs(x-left)/14),B=smooth(1-abs(x-center)/14),C=smooth(1-abs(x-right)/14)
let profile=m===1?A*3.6*sin(z*.046)+C*1.44*sin(z*.108)+outer*.37*cos(x*.37+z*.23):
m===2?A*2.7*cos(z*.025)+B*.34*sin(z*.039)+C*1.42*cos(z*.067):
m===3?A*lip+B*.85*sin(z*.053)+C*1.52*sin(z*.069):
A*3.7*sin(z*.033)+B*1.2+C*2.65*cos(z*.061)+outer*1.4*sin(x*.15)
return -.31*z+.85*sin(z*.046)+f*(profile+.31*sin(x*.12+z*.049)+outer*.52*sin(x*.29+z*.073))+Math.max(0,abs(x)-68)**2*.026}
let drift=.86*sin(z*.085+x*.083)+.48*cos(x*.24-z*.13)
let snow=outer*drift+.86*side*sin(z*.16)+.23*sin(x*.62+z*.18)*outer
let wall=smooth((abs(x-right)-4)/5)*smooth((14-abs(x-right))/5)*smooth((z-170)/20)*smooth((345-z)/25)
return f*(snow+wall*1.58)+-.31*z+1.16*sin(z*.054)+f*(1.25*sin(x*.102+z*.039)+.64*cos(z*.11+x*.047)+.24*sin(z*.21-x*.2)+lip*smooth(1-abs(x-a)/8))+Math.max(0,abs(x)-69)**2*.024}
function endExplore(){
if(!exploring)return
exploring=false;scene.remove(snow);snow.clear();scene.add(snow);sun.castShadow=false;renderer.shadowMap.enabled=false
for(let g of shapes)g.dispose();shapes=[];scenery=[];land.traverse(o=>{if(o.isInstancedMesh)o.dispose()});land.clear();scene.fog=null
}
function batch(z){
for(let {g,color,list} of Object.values(batches)){let o=new T.InstancedMesh(g,mat(color),list.length)
o.userData.source=list;list.forEach((v,i)=>o.setMatrixAt(i,v));land.add(o);o.castShadow=true;o.receiveShadow=true;scenery.push([o,z])}batches={}}
function buildValley(){
land.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.userData.surface){o.geometry.dispose();o.material.dispose()}});land.clear();snow.clear();people.clear();forest=[];cars=[];scenery=[];batches={}
let sky=[0xc5e3fd,0xd8e4f5,0xbadbee,0xf8d5b8,0x9acdf7][m]||0xc5e3fd;scene.background=new T.Color(sky);scene.fog=new T.FogExp2(sky,m===4?.005:m===1?.013:.009)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
Object.assign(sun.shadow.camera,{left:-44,right:44,top:44,bottom:-44,near:1,far:185});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00045;sun.shadow.normalBias=.035;scene.add(sun.target)
let geo=new T.BufferGeometry(),pos=[],col=[],idx=[],n=twin()?291:137
for(let z=twin()?-76:-40;z<=600;z+=1.5)for(let j=0;j<n;j++){
let x=(j-(n-1)/2)*1.5,[r,d]=path(x,z),k=pos.length/3,t=smooth((d-7)/5)*smooth(z/30)*smooth((bottom-z)/30),v=.98+.018*rand(k)-.12*t+.02*sin(z*.35+x*.22)
pos.push(x,terrain(x,z),z);col.push((.79-.095*t)*v,.91*v,v);if(j&&k>=n)idx.push(k-n-1,k-1,k,k-n-1,k,k-n)}
geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(idx);geo.computeVertexNormals()
let ground=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true}));ground.receiveShadow=true;land.add(ground);shapes.push(geo,ground.material)
for(let base=-40;base<600;base+=40){
for(let center of centers()){for(let i=0;i<(twin()?113:154);i++){
let k=base*222+i+m*1487,x=center+rand(k+center)*174-87,z=base+rand(k+521)*40
if(m===4&&z<270&&i%6!==0)continue;if(path(x,z)[1]<(m===1?9:12)||abs(x-center+12)<5||((z<40||z>511)&&abs(x-center)<40)||abs(z-280)<7||abs(z-148)<6||abs(z-414)<7)continue
if(abs(z-228)<9&&abs(x-22)<8||abs(z-359)<9&&abs(x+31)<8)continue
let size=.57+rand(k+72)*1.22
if(i%7===0){
let y=terrain(x,z);obj(null,cone,0x687b96,x,y+.33*size,z,1.72*size,2.43*size,1.39*size,.18,i,.14)
obj(null,cone,ice,x,y+.93*size,z,1.12*size,1.61*size,1.03*size,.18,i,.14)
forest.push({x,z,r:size});continue}
forest.push({x,z,r:size*.44})
if(m===2&&i%3===0){let y=terrain(x,z);box(null,0x718da5,x,y+size*2,z,.23,size*4,.23)
for(let d of [-1,1])for(let l=0;l<3;l++)box(null,ice,x+d*.59*size,y+(1.85+l*.91)*size,z,.22,2.23*size,.25,0,l,-d*.68)}
else tree(x,z,size)}}
for(let z=base+8;z<base+40;z+=20)if(z>30&&z<526)lanes(z).forEach((x,j)=>{
for(let dir of [-1,1]){if(twin()&&(z<70||z>488)&&j%5!==2)continue;let X=x+dir*8.7,Y=terrain(X,z)
let banner=z%40===8
box(null,navy,X,Y+.94,z,.084,2.21,.084)
box(null,twin()?shades[j]:routeColors[j],X+dir*(banner?.48:0),Y+1.66,z,banner?1:.17,banner?.78:.49,.12)
if(banner)box(null,ice,X+dir*.48,Y+1.49,z+.074,.75,.09,.036)}})
for(let z=base+3;z<base+40;z+=4){
if(m===3&&z>80&&z<494&&z%12===3){for(let j of [1,2]){let dir=(z%24===3?1:-1),X=lanes(z)[j]+dir*4,Y=terrain(X,z);for(let i of [0,1])box(null,navy,X+i,Y+1,z,.067,2,.067);box(null,dir>0?red:0x2083ee,X+.5,Y+1.62,z,1,.51,.07)}}if(twin()||z<46||z>511)continue
for(let sign of [-1,1]){
let x=lanes(z)[0]+sign*10.4
let k=rand(z*sign)*.8+.55
obj(null,ball,0xdfefff,x,terrain(x,z)-.21,z,k*1.7,k*.84,k*2,.32)
}
if(m>=5&&z>174&&z<345)for(let sign of [-1,1]){
let x=lanes(z)[2]+sign*8.6;box(null,0xff712e,x,terrain(x,z)+.12,z,.23,.23,2.3,.28,0)}}
if(m===4&&base===480){obj(null,cone,0x6b88aa,29,-128,592,56,141,45,.08,.55,-.18);obj(null,cone,ice,36,-93,592,30,76,24,.08,.55,-.18)}
if(base%80===0)for(let dir of [-1,1]){let x=dir*(twin()?211:90);obj(null,cone,0x7291b1,x,terrain(x,base)-6,base,24,46,36)}
batch(base+20)}
if(twin()){
for(let c of centers()){
for(let off of [-29,27])hut(c+off,12)
for(let i=-3;i<=3;i++){let x=c+i*14;obj(null,cone,0x91aeca,x,terrain(x,-45),-45,22,34+16*cos(i*2),26)}
for(let z of [150,280,413]){let x=c+(z===280?-49:49);hut(x,z);forest.push({x,z,r:4});batch(z)}
}
for(let z of [3,6])box(null,navy,0,9,z,220,.1,.1)
for(let c of centers()){box(null,navy,c,4.5,4,.5,10,.5);box(null,red,c,8,4,10,1.2,6)}
batch(4)}
for(let [x,z] of twin()?[]:[[22,228],[-31,359],[26,134],[-24,437]]){
hut(x,z);forest.push({x,z,r:4.3})
for(let sign of [-1,1]){let X=x+sign*5;box(null,0x694934,X,terrain(X,z)+.8,z,.31,2.3,.27)
box(null,0xffbd51,X,terrain(X,z)+2,z,.55,.54,.53)}
batch(z)}
for(let center of centers()){let liftX=center-12;for(let z of [-6,551]){
for(let x of [-32,21,34])hut(x+center,z-5)
box(null,navy,liftX,terrain(liftX,z)+6.6,z,10,1,7)
box(null,red,liftX,terrain(liftX,z)+7.23,z,10.4,.45,7.3)
for(let d of [-1,1])box(null,navy,liftX+d*4,terrain(liftX,z)+2.6,z,.56,8,.56)
batch(z)}
for(let z=0;z<bottom;z+=40){
let y=cable(z),Y=cable(z+40)
if(z>0){box(null,navy,liftX,y-5.6,z,.43,12,.43);box(null,navy,liftX,y,z,5,.34,.49);forest.push({x:liftX,z,r:.45})}
for(let side of [-1,1])box(null,navy,liftX+side*2,(y+Y)/2,z+20,.067,.067,Math.hypot(40,Y-y),Math.atan2(y-Y,40))
batch(z+20)}}
for(let i=0;i<16;i++){let g=group();land.add(g);cars.push(g)
box(g,navy,0,-.85,0,.14,1.8,.14);box(g,red,0,-2.52,0,2.65,2.32,2.55);box(g,0x174668,0,-2.32,0,2.71,1.22,2.61);box(g,ice,0,-1.36,0,2.82,.19,2.78)
for(let d of [-1,1])box(g,navy,d*.92,-2.34,0,.12,1.33,2.63)
g.traverse(o=>o.castShadow=true)}
car=cars[0]
trackMesh=new T.InstancedMesh(cube,mat(0xa3c7e2),500);puffs=new T.InstancedMesh(ball,mat(0xffffff),160);for(let o of [trackMesh,puffs]){o.count=0;o.frustumCulled=false;land.add(o)}
}
function cable(z){return 10-.31*z-4*Math.max(0,1-Math.min(z,bottom-z)/40)}

function explore(){
endExplore();exploring=true;race=false;state='run';ui.innerHTML='';keys={};clock=0;until=0;mapOpen=false;laps=0;peak=twin()?110:0;liftX=peak-12;buildValley()
models=[riderRig()];models[0].root.traverse(o=>o.castShadow=true);models[0].shadow.visible=false
const key=(k,n)=>'<button data-key="'+k+'">'+n+'</button>'
hud.innerHTML='<header><b id="info"></b><div>'+btn('地图','mapToggle()')+cameraButton()+btn('Ⅱ','pause()')+'</div></header><div id="locator"></div><canvas id="radar" width="340" height="520" onclick="mapToggle()"></canvas><aside id="notice"></aside><footer><div>'+key('arrowleft','◀')+key('arrowright','▶')+'</div><div>'+key('arrowdown','刹')+key('arrowup','冲')+key(' ','跳')+'</div></footer><button id="boardCar" class="hot" onclick="liftAction()"></button>'

resetTop();tell(twin()?'惠斯勒 · 松键保持方向，反向按键换刃':'左 '+label(lens?0:2)+'　中 '+label(1)+'　右 '+label(lens?2:0));until=5}
function resetTop(){crossing=false;liftX=peak-12;
riding=false;journey=0;stop=false;arrival=false;track=[];spray=[];streak=0;me={i:0,x:peak,z:9,v:0,dx:0,angle:0,air:false,vy:0,fall:0,jump:0,lean:0,cool:0};me.y=terrain(me.x,me.z);riders=[me];models[0].root.visible=true;keys={};rideCamera(0,true)}
function mapToggle(){if(!exploring)return;mapOpen=!mapOpen;radar.classList.toggle('large',mapOpen)}
function atStation(){return me.z>547&&abs(me.x-liftX)<8}
function liftAction(){
if(!exploring||state!=='run')return
if(mapOpen)mapToggle();if(riding){journey=1;return}
crossing=transfer();if(!crossing&&!atStation())return
riding=true;journey=0;keys={};models[0].root.visible=false;track=[];spray=[];if(mapOpen)mapToggle()
}
addEventListener('keydown',e=>{if(exploring&&!e.repeat&&state==='run'){if(e.code==='KeyE')liftAction();if(e.code==='KeyM')mapToggle()}})
function rideStep(dt){if(mapOpen)return;
clock+=dt
if(crossing){journey=clamp(journey+dt/13,0,1);me.x=peak*cos(journey*Math.PI);me.z=6;me.y=6.48;me.v=me.dx=0
if(journey>=1){peak=-peak;resetTop();tell('已到达 · '+mountainName())}return}
if(riding){journey+=dt/26;me.z=bottom*(1-journey);me.x=liftX+2;me.y=cable(me.z)-2.6;me.v=0;me.dx=0
if(journey>=1){laps++;resetTop();tell('已到山顶 · 第 '+(laps+1)+' 趟')}return}
let a=me,left=keys.arrowleft||keys.a,right=keys.arrowright||keys.d,turn=(lens?-1:1)*(+!!left-+!!right),brake=keys.arrowdown||keys.s,tuck=keys.arrowup||keys.w
a.cool-=dt;a.fall-=dt
if(a.z>=535){
if(!arrival){arrival=true;tell('山脚广场 · 靠近红色缆车站，按 E 上山');until=clock+5}
a.v*=Math.exp(-3*dt);a.dx+=(turn*10-a.dx)*(1-Math.exp(-9*dt));a.x=clamp(a.x+a.dx*dt,peak-84,peak+84)
a.dz=brake?-6:a.z<555?7:0;a.z=clamp(a.z+dt*a.dz,534,555);a.angle+=(turn*1.4-a.angle)*(1-Math.exp(-dt*6));a.flex*=Math.exp(-dt*6);a.y=terrain(a.x,a.z);a.air=false;a.lean=0;return}
let [j,d]=path(a.x,a.z),pow=smooth((d-8)/6),down=a.fall>0
let response=(s.type?8.3:10)*(s.gear[2]===2?1.16:1)
a.edge??=0;a.rate??=0
let pressure=down?0:turn
a.edge+=(pressure-a.edge)*(1-Math.exp(-dt*(a.air?1.4:response)))
let steerSpeed=(s.type?1.43:1.68)*(s.gear[2]===2?1.14:1)*(1-.18*pow)
let desired=down||!turn?0:turn*steerSpeed*(a.air?.22:1)*(turn*a.angle<0?1.23:1)
a.rate=turn?a.rate+(desired-a.rate)*(1-Math.exp(-dt*16)):0
a.angle=clamp(a.angle+a.rate*dt,-1.32,1.32)
let load=clamp(a.v/14,.26,1)
a.lean+=((down?0:clamp(.48*a.edge+.11*a.rate,-.73,.73)*load)-a.lean)*(1-Math.exp(-dt*8))
a.flex??=0
let compression=a.air?.75:brake?.97:tuck?.68:.08+.46*abs(a.edge)+.27*abs(a.lean)
a.flex+=(compression-a.flex)*(1-Math.exp(-dt*9))
let h=terrain(a.x,a.z),gx=(terrain(a.x-.4,a.z)-terrain(a.x+.4,a.z))/.8,gz=(terrain(a.x,a.z-.4)-terrain(a.x,a.z+.4))/.8
let along=gz*cos(a.angle)+gx*sin(a.angle),drag=(s.type?.0062:.0073)*(tuck?.63:1)*(s.gear[2]===1?.91:1)
if(!a.air){
let acc=9.81*along-.36-drag*a.v*a.v-(m===1?1.38:.9)*pow-.22*abs(a.angle)-(brake?12:0)
a.v=clamp(a.v+(down?-20:acc)*dt,brake||down?0:2.7,31)
let vx=sin(a.angle)*a.v*(brake?.13:1)
a.dx=brake?a.dx*Math.exp(-dt*9):vx
a.dz=cos(a.angle)*a.v
if(!down&&a.cool<=0&&(keys[' ']||gz>.52&&a.v>12&&((m===3&&j===0)||(m>=5&&j===2))&&d<8)){
a.air=true;a.vy=-(gx*a.dx+gz*a.dz)+(keys[' ']?5.8:3.3);a.y=h+.07;keys[' ']=false}}

a.x=clamp(a.x+a.dx*dt,peak-85,peak+85);a.z+=a.dz*dt
let ground=terrain(a.x,a.z)
if(a.air){a.vy-=14*dt;a.y+=a.vy*dt;if(a.y<=ground){a.air=false;a.flex=1.16;a.cool=.37;a.y=ground;burst(14)}}else a.y=ground
if(!down&&!a.air&&a.cool<0){
for(let t of forest){if(abs(t.z-a.z)<t.r+.5&&Math.hypot(t.x-a.x,t.z-a.z)<t.r+.32){a.fall=.84;a.cool=1.65;a.v*=.2;a.dx=0;burst(20);break}}}
if(!a.air){
let last=track.at(-1);if(!last||Math.hypot(a.x-last.x,a.z-last.z)>.48){track.push({x:a.x,z:a.z,y:ground});if(track.length>242)track.shift()}
if(a.v>4&&(brake||abs(a.lean)>.25)&&(streak+=dt)>.034){burst(brake?6:3);streak=0}}
}
function burst(n){for(let i=0;i<n;i++)spray.push({x:me.x,z:me.z,y:me.y+.2,t:0,v:1+Math.random()*3,u:-(Math.sign(me.lean)||1)*Math.random()*4});if(spray.length>150)spray.splice(0,spray.length-150)}
function rideCamera(dt,snap){
let a=me,k=Math.max(1,Math.min(1.35,.88/cam.aspect))*(1+a.v*.003)
let y=riding?a.y:terrain(a.x,a.z),vz=a.dz||0
let dest=new T.Vector3(a.x+(crossing?13:riding?14:(lens?1:-1)*sin(a.angle*.6)*13*k),y+(crossing?12:riding?10:(lens?5.3:9.1)*k),a.z+(crossing?24:riding?19:(lens?1:-1)*cos(a.angle*.6)*13*k))
let look=new T.Vector3(a.x+(crossing?0:a.dx*.12),y+(riding?1:.45),a.z+(riding?-3:3.1*k))
if(!riding){
let drift=dt/(Math.exp(9*dt)-1||1)
for(let p of [dest,look]){p.z+=vz*drift;p.x+=a.dx*drift;p.y-=vz*.31*drift}
if(a.air){let jump=a.y-y;look.y+=jump*.53;dest.y+=jump*.35}}
if(snap){cam.position.copy(dest);camPoint.copy(look)}else{let t=1-Math.exp(-(riding?4:9)*dt);cam.position.lerp(dest,t);camPoint.lerp(look,t)}
cam.position.y=Math.max(cam.position.y,terrain(cam.position.x,cam.position.z)+2.8);cam.lookAt(camPoint)
}

const hiddenMatrix=new T.Matrix4().makeScale(0,0,0);const stamp=new T.Object3D()
function powder(dt){
let n=0
for(let i=1;i<track.length;i++){
let p=track[i-1],q=track[i],x=q.x-p.x,z=q.z-p.z,y=q.y-p.y,len=Math.hypot(x,z)
if(len>1.6||len<.01)continue
for(let off of (s.type?[-.19,.19]:[0])){
stamp.position.set((q.x+p.x)/2+off*z/len,(q.y+p.y)/2+.069,(q.z+p.z)/2-off*x/len)
stamp.rotation.set(-Math.atan2(y,len),Math.atan2(x,z),0,'YXZ');stamp.scale.set(s.type?.092:.21,.016,Math.hypot(len,y)+.09);stamp.updateMatrix();trackMesh.setMatrixAt(n++,stamp.matrix)}}
trackMesh.count=n;trackMesh.instanceMatrix.needsUpdate=true
n=0;spray=spray.filter(p=>p.t<.51)
for(let p of spray){p.t+=dt;stamp.position.set(p.x+p.t*p.u,p.y+p.t*(p.v-6*p.t),p.z);stamp.scale.setScalar(.12*(1-p.t));stamp.updateMatrix();puffs.setMatrixAt(n++,stamp.matrix)}
puffs.count=n;puffs.instanceMatrix.needsUpdate=true}
function chart(){
let c=radar.getContext('2d'),X=x=>170+(lens?1:-1)*(twin()?.79:1.78)*x,Z=z=>lens?65+.69*z:455-.69*z
c.clearRect(0,0,340,520);c.lineCap='round'
function line(x,z,X2,Z2){c.beginPath();c.moveTo(X(x),Z(z));c.lineTo(X(X2),Z(Z2));c.stroke()}
for(let j=0;j<(twin()?10:3);j++){
c.beginPath();c.strokeStyle=twin()?shades[j]:routeColors[j];c.lineWidth=twin()?7:13
for(let z=0;z<=560;z+=5)c.lineTo(X(lanes(z)[j]),Z(z));c.stroke()}
c.lineWidth=4;c.strokeStyle='white';c.setLineDash([6,9])
for(let p of centers())line(p-12,0,p-12,560)
if(twin())line(110,5,-110,5)
c.setLineDash([]);c.font='bold 26px sans-serif';c.textAlign='center';c.fillStyle='white'
for(let p of centers()){c.fillText(p===110?'惠斯勒':p===-110?'黑梳山':'山顶',X(p),lens?39:496);c.fillText('缆车站',X(p),lens?492:44)}
if(mapOpen){c.font='bold 17px sans-serif';for(let j=0;j<(twin()?10:3);j++){let z=111+(twin()?74:128)*(j%5);let x=X(lanes(z)[j]);c.fillStyle='#112947';c.fillRect(clamp(x,45,295)-45,Z(z)-16,90,25);c.fillStyle='white';c.fillText(label(j),clamp(x,45,295),Z(z)+3)}}
c.beginPath();c.arc(X(me.x),Z(me.z),12,0,7);c.fillStyle='#ffb617';c.fill();c.stroke()
}
function riderRig(){
let root=group(),body=group(),top=group(),shadow=group(),deck=group(),limbs=[]
people.add(root);root.add(body);body.add(top,deck);root.scale.setScalar(1.19)
let coat=colors[s.gear[1]],base=[navy,0xffad12,0x6750e6][s.gear[2]]
for(let d of [-1,1]){
if(s.type){box(deck,base,d*.225,.085,0,.16,.08,1.97);box(deck,0x00bfe0,d*.225,.14,.98,.16,.075,.24,-.5)}
let boot=box(body,0x1b293e,d*.275,.19,0,.23,.21,.4)
let shin=box(body,navy,0,0,0,.235,1,.235),thigh=box(body,0x263f5c,0,0,0,.275,1,.28)
let sleeve=box(body,coat,0,0,0,.24,1,.24),arm=box(body,coat,0,0,0,.21,1,.21)
let glove=obj(body,ball,navy,0,0,0,.145,.16,.15)
let pole=s.type?box(body,navy,0,0,0,.035,1,.035):null
limbs.push({d,boot,shin,thigh,sleeve,arm,glove,pole})}
if(!s.type){box(deck,base,0,.09,0,1.74,.085,.41)
for(let d of [-1,1]){obj(deck,ball,base,d*.86,.116,0,.19,.068,.204);box(deck,0x31d6ce,d*.69,.146,0,.097,.025,.414)}}
box(top,coat,0,.31,0,.62,.71,.46);box(top,ice,0,.36,0,.636,.081,.47)
box(top,navy,0,.62,0,.53,.117,.43)
obj(top,ball,navy,0,.89,.04,.355,.361,.343)
obj(top,ball,[ice,navy,0xffa517][s.gear[3]],0,1,0,.38,.34,.38)
obj(top,ball,[0x00bdfa,0xffb316,0xff3574][s.gear[4]],0,.93,.265,.36,.152,.186)
if(s.sex==='女')obj(top,ball,0x63351e,-.29,.78,-.27,.145,.32,.155,.35)
return {root,body,top,shadow,limbs,deck}}
const upAxis=new T.Vector3(0,1,0)
function segment(o,a,b){
o.position.copy(a).lerp(b,.5);o.scale.y=a.distanceTo(b)+.065;o.quaternion.setFromUnitVectors(upAxis,b.clone().sub(a).normalize())}
function animateRider(a,{body,top,limbs,deck}){
let V=T.Vector3,f=a.flex||0,l=a.lean,twist=s.type?0:Math.PI/2+.08*l,bob=.022*sin(clock*6)*Math.min(1,a.v/10)
body.rotation.set(0,a.angle+(keys.arrowdown&&s.type?.95:0),a.fall>0?1.4:0,'YXZ')
deck.rotation.set(s.type?0:l*.41,twist,s.type?-l*.16:0,'YXZ')
top.position.set(l*.47,.79-.28*f+bob,-.13*f)
top.rotation.set(.12+.39*f,-.32*a.angle+twist*.57,-l*.64,'YXZ')
for(let {d,boot,shin,thigh,sleeve,arm,glove,pole} of limbs){
let foot=new V(d*(s.type?.222:.32),.19,0).applyQuaternion(deck.quaternion)
boot.position.copy(foot);boot.rotation.y=twist*.79+d*.19
let knee=new V(foot.x+.21*l+(s.type?0:.14*f),.49-.083*f,foot.z+.11+.15*f)
let hip=new V(.165*d,0,0).applyQuaternion(top.quaternion).add(top.position)
segment(shin,foot,knee);segment(thigh,knee,hip)
let shoulder=new V(d*.295,.52,0).applyQuaternion(top.quaternion).add(top.position)
let elbow=shoulder.clone().add(new V(d*(.21+.12*abs(l)),-.21-l*d*.16,.05-f*.13))
let hand=elbow.clone().add(new V(d*(.19-.15*f),-.14+.13*f-l*d*.14,.21+.15*f-d*l*.15))
segment(sleeve,shoulder,elbow);segment(arm,elbow,hand);glove.position.copy(hand)
if(pole)segment(pole,hand,new V(hand.x+d*.22,.08,hand.z-.93))}}
function rideDraw(dt,now){
let a=me,active=state==='run'?dt:0
rideCamera(active,false)
sun.target.position.set(a.x,terrain(a.x,a.z),a.z);sun.position.copy(sun.target.position).add(new T.Vector3(-48,62,19))
for(let [o,z] of scenery){
o.visible=abs(a.z-z)<125
if(abs(a.z-z)>56&&!o.userData.cut)continue
let dirty=false,cut=false
o.userData.source.forEach((matrix,i)=>{
let e=matrix.elements,d=e[14]-a.z,ratio=d/(cam.position.z-a.z)
let hide=!riding&&ratio>0&&ratio<1.1&&abs(e[12]-a.x-(cam.position.x-a.x)*ratio)<2.25&&e[13]+Math.abs(e[5])*.65>a.y+.25+(cam.position.y-a.y)*ratio
if(hide||o.userData.cut){o.setMatrixAt(i,hide?hiddenMatrix:matrix);dirty=true}
cut ||= hide})
if(dirty)o.instanceMatrix.needsUpdate=true;o.userData.cut=cut}
cars.forEach((g,i)=>{let d=(clock*5+i*70)%1120,z=d<560?d:1120-d;g.position.set((twin()&&i%2?-peak-12:liftX)+(d<560?-2:2),cable(z),z);if(!i&&riding){g.position.set(a.x,crossing?9:cable(a.z),a.z)};g.visible=abs(g.position.z-a.z)<90&&!(riding&&i&&d>=560&&abs(z-a.z)<7)})
if(!riding){
let {root,body,top}=models[0],slopeZ=(terrain(a.x,a.z-.5)-terrain(a.x,a.z+.5)),slopeX=terrain(a.x+.5,a.z)-terrain(a.x-.5,a.z)
root.position.set(a.x,a.y+.06,a.z);root.rotation.set(a.air?.1:Math.atan(slopeZ),0,a.air?0:Math.atan(slopeX))
animateRider(a,models[0])
}
powder(active);chart();cam.updateMatrixWorld();let marker=new T.Vector3(a.x,a.y+2.95,a.z).project(cam);locator.hidden=riding||mapOpen||path(a.x,a.z)[1]<10;locator.style.left=(marker.x+1)*50+"%";locator.style.top=(1-marker.y)*50+"%"
let [j,d]=path(a.x,a.z),base=a.z>=535
info.innerHTML=(crossing?'跨山缆车':riding?'缆车上行':base?'山脚广场':d>11?'林间野雪':label(j))+'　'+(riding?Math.round(journey*100)+'%':Math.round(Math.hypot(a.dx,a.dz||0)*3.6)+' km/h')+'<br><small>'+(twin()?mountainName()+' · ':'剩余 '+Math.max(0,Math.round(555-a.z))+' m · ')+'第 '+(laps+1)+' 趟</small>'
notice.textContent=riding?(crossing?'跨越山谷 · ':'上山途中 · ')+Math.ceil((1-journey)*(crossing?13:26))+' 秒':a.fall>0?'碰撞 · 正在起身':a.air?'腾空':base?(atStation()?'已到站 · E 乘车':abs(a.x-liftX)<8?"继续向前靠近站台":(lens?a.x<liftX:a.x>liftX)?'向右滑到缆车站 →':'← 向左滑到缆车站'):clock<until?msg:abs(a.x-peak)>81?'雪场边界 · 请向内转弯':''
document.getElementById('cameraSwitch').hidden=riding;notice.hidden=mapOpen||!notice.textContent;boardCar.hidden=mapOpen||!riding&&!atStation()&&!transfer();boardCar.textContent=transfer()?'跨山缆车 → '+(peak>0?'黑梳山':'惠斯勒')+'  E':crossing?'跳过乘车  E':riding?'跳过上山  E':'乘缆车  E'
renderer.render(scene,cam)}
let style=document.createElement('style')
style.textContent='#locator{position:absolute;width:9px;height:9px;background:#ff4b1e;box-shadow:2px 2px white;transform:translate(-50%,-100%) rotate(45deg);border-radius:2px}#radar{position:absolute;inset:18% 12px auto auto;width:min(12vw,11vh);height:auto;background:#102b48bd;border-radius:14px;pointer-events:auto;cursor:pointer}#radar.large{width:min(74vw,42vh);right:50%;transform:translateX(50%);background:#102b48f5}#boardCar{position:absolute;bottom:19%;left:50%;transform:translateX(-50%)}#info small{letter-spacing:0}#notice{font-size:14px;max-width:94vw;white-space:normal;text-align:center}footer button{opacity:.83}@media(max-width:620px){#hud header button{font-size:12px;margin:2px;padding:10px}#info{font-size:12px}#notice{font-size:11px}#radar{top:30%}}'
style.textContent+='@media(orientation:landscape) and (max-height:500px){#hud header{padding:4px 9px}#hud header button,#info{padding:8px 10px;font-size:12px}#notice{top:13%;font-size:12px;padding:7px}#radar{top:23%}footer button{height:54px;min-width:58px}#boardCar{bottom:23%}}'
style.textContent+='#radar.large{height:68vh;width:auto;top:14%}#hud #boardCar{font-size:14px;padding:10px 14px}';style.textContent+='details{margin:8px 0;padding:10px;background:#ffffffcc;border-radius:12px;line-height:1.7}summary{cursor:pointer}';document.head.append(style)
const fingers=new Map()
function releaseFinger(e){
const b=fingers.get(e.pointerId)
if(!b)return
fingers.delete(e.pointerId)
if(![...fingers.values()].includes(b)){keys[b.dataset.key]=false;b.classList.remove('held')}
}
function releaseAll(){
for(const id of [...fingers.keys()])releaseFinger({pointerId:id})
keys={}
}
hud.addEventListener('pointerdown',e=>{
const b=e.target.closest('button[data-key]')
if(!b||state!=='run'||e.button!==0)return
e.preventDefault()
releaseFinger(e)
fingers.set(e.pointerId,b);keys[b.dataset.key]=true;b.classList.add('held')
if(b.hasPointerCapture(e.pointerId)===false)b.setPointerCapture(e.pointerId)
})
for(const name of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(name,releaseFinger,true)
window.addEventListener('blur',releaseAll)
document.addEventListener('visibilitychange',()=>{if(document.hidden){releaseAll();if(state==='run')pause()}})
const block=e=>{if(e.cancelable)e.preventDefault()}
const opts={passive:false,capture:true}
for(const name of ['selectstart','contextmenu','dragstart','gesturestart','gesturechange','gestureend','dblclick'])document.addEventListener(name,block,opts)
document.addEventListener('selectionchange',()=>{const selection=getSelection();if(selection&&!selection.isCollapsed)selection.removeAllRanges()})
document.addEventListener('touchstart',e=>{if(e.target.closest('[data-key]')||e.touches.length>1&&!e.target.closest('button'))block(e)},opts)
document.addEventListener('touchmove',e=>{if(e.touches.length>1||state==='run')block(e)},opts)
document.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey)block(e)},opts)
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['a','+','-','=','0'].includes(e.key.toLowerCase()))block(e)},opts)
preview();home();requestAnimationFrame(frame)




