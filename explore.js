let exploring=false,lens=0,forest=[],cars=[],track=[],spray=[],riding=false,journey=0,mapOpen=false,camPoint=new T.Vector3(),car,stop=false,streak=0,laps=0,scenery=[],trackMesh,puffs,shapes=[],arrival=false
const bottom=560,routeNames=['松林缓坡','云岭大道','飞雪公园'],routeColors=['#12bf8b','#228bff','#ff5c3a'],liftX=-12
const smooth=t=>(t=clamp(t,0,1),t*t*(3-2*t))
function lanes(z){
let f=smooth(z/89)*smooth((bottom-z)/100)
return [(-46+10*sin(z*.035+m))*f,9*sin(z*.032+m)*f,(46+10*cos(z*.037+m))*f]}
function path(x,z){let d=lanes(z).map(q=>abs(x-q)),j=d.indexOf(Math.min(...d));if(z<16||z>535)j=1;return [j,d[j]]}
function terrain(x,z){
let f=smooth(z/60)*smooth((bottom-z)/80),a=lanes(z)[2],d=((z+15)%78),lip=d<10?.17*d:d<15?(15-d)*.34:0
let [left,center,right]=lanes(z),outer=smooth((abs(x-center)-8)/9),side=smooth(1-abs(x-left)/11)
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
scene.background=new T.Color(0xc5e3fd);scene.fog=new T.FogExp2(0xc4e0f6,.009)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
Object.assign(sun.shadow.camera,{left:-44,right:44,top:44,bottom:-44,near:1,far:185});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00045;sun.shadow.normalBias=.035;scene.add(sun.target)
let geo=new T.BufferGeometry(),pos=[],col=[],idx=[],n=137
for(let z=-40;z<=600;z+=1.5)for(let j=0;j<n;j++){
let x=(j-68)*1.5,[r,d]=path(x,z),k=pos.length/3,t=smooth((d-7)/5)*smooth(z/30)*smooth((bottom-z)/30),v=.98+.018*rand(k)-.12*t+.02*sin(z*.35+x*.22)
pos.push(x,terrain(x,z),z);col.push((.79-.095*t)*v,.91*v,v);if(j&&z>-40)idx.push(k-n-1,k-1,k,k-n-1,k,k-n)}
geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(idx);geo.computeVertexNormals()
let ground=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true}));ground.receiveShadow=true;land.add(ground);shapes.push(geo,ground.material)
for(let base=-40;base<600;base+=40){
for(let i=0;i<154;i++){
let k=base*222+i+m*1487,x=rand(k)*166-83,z=base+rand(k+521)*40
if(path(x,z)[1]<12||abs(x-liftX)<5||((z<40||z>511)&&abs(x)<40)||abs(z-280)<7||abs(z-148)<6||abs(z-414)<7)continue
if(abs(z-228)<9&&abs(x-22)<8||abs(z-359)<9&&abs(x+31)<8)continue
let size=.57+rand(k+72)*1.22
if(i%7===0){
let y=terrain(x,z);obj(null,cone,0x687b96,x,y+.33*size,z,1.72*size,2.43*size,1.39*size,.18,i,.14)
obj(null,cone,ice,x,y+.93*size,z,1.12*size,1.61*size,1.03*size,.18,i,.14)
forest.push({x,z,r:size});continue}
forest.push({x,z,r:size*.44});tree(x,z,size)}
for(let z=base+8;z<base+40;z+=20)if(z>30&&z<526)lanes(z).forEach((x,j)=>{
for(let dir of [-1,1]){let X=x+dir*8.7,Y=terrain(X,z)
let banner=z%40===8
box(null,navy,X,Y+.94,z,.084,2.21,.084)
box(null,routeColors[j],X+dir*(banner?.48:0),Y+1.66,z,banner?1:.17,banner?.78:.49,.12)
if(banner)box(null,ice,X+dir*.48,Y+1.49,z+.074,.75,.09,.036)}})
for(let z=base+3;z<base+40;z+=4){
if(z<46||z>511)continue
for(let sign of [-1,1]){
let x=lanes(z)[0]+sign*10.4
let k=rand(z*sign)*.8+.55
obj(null,ball,0xdfefff,x,terrain(x,z)-.21,z,k*1.7,k*.84,k*2,.32)
}
if(z>174&&z<345)for(let sign of [-1,1]){
let x=lanes(z)[2]+sign*8.6;box(null,0xff712e,x,terrain(x,z)+.12,z,.23,.23,2.3,.28,0)}}
if(base%80===0)for(let dir of [-1,1]){let x=dir*90;obj(null,cone,0x7291b1,x,terrain(x,base)-6,base,24,46,36)}
batch(base+20)}
for(let [x,z] of [[22,228],[-31,359],[26,134],[-24,437]]){
hut(x,z);forest.push({x,z,r:4.3})
for(let sign of [-1,1]){let X=x+sign*5;box(null,0x694934,X,terrain(X,z)+.8,z,.31,2.3,.27)
box(null,0xffbd51,X,terrain(X,z)+2,z,.55,.54,.53)}
batch(z)}
for(let z of [-6,551]){
for(let x of [-32,21,34])hut(x,z-5)
box(null,navy,liftX,terrain(liftX,z)+6.6,z,10,1,7)
box(null,red,liftX,terrain(liftX,z)+7.23,z,10.4,.45,7.3)
for(let d of [-1,1])box(null,navy,liftX+d*4,terrain(liftX,z)+2.6,z,.56,8,.56)
batch(z)}
for(let z=0;z<bottom;z+=40){
let y=cable(z),Y=cable(z+40)
if(z>0){box(null,navy,liftX,y-5.6,z,.43,12,.43);box(null,navy,liftX,y,z,5,.34,.49);forest.push({x:liftX,z,r:.45})}
for(let side of [-1,1])box(null,navy,liftX+side*2,(y+Y)/2,z+20,.067,.067,Math.hypot(40,Y-y),Math.atan2(y-Y,40))
batch(z+20)}
for(let i=0;i<16;i++){let g=group();land.add(g);cars.push(g)
box(g,navy,0,-.85,0,.14,1.8,.14);box(g,red,0,-2.52,0,2.65,2.32,2.55);box(g,0x174668,0,-2.32,0,2.71,1.22,2.61);box(g,ice,0,-1.36,0,2.82,.19,2.78)
for(let d of [-1,1])box(g,navy,d*.92,-2.34,0,.12,1.33,2.63)
g.traverse(o=>o.castShadow=true)}
car=cars[0]
trackMesh=new T.InstancedMesh(cube,mat(0xa3c7e2),500);puffs=new T.InstancedMesh(ball,mat(0xffffff),160);for(let o of [trackMesh,puffs]){o.count=0;o.frustumCulled=false;land.add(o)}
}
function cable(z){return 10-.31*z-4*Math.max(0,1-Math.min(z,bottom-z)/40)}

function explore(){
endExplore();exploring=true;race=false;state='run';ui.innerHTML='';keys={};clock=0;until=0;mapOpen=false;laps=0;buildValley()
models=[riderRig()];models[0].root.traverse(o=>o.castShadow=true);models[0].shadow.visible=false
const key=(k,n)=>'<button data-key="'+k+'">'+n+'</button>'
hud.innerHTML='<header><b id="info"></b><div>'+btn('地图','mapToggle()')+btn('镜头','zoom()')+btn('Ⅱ','pause()')+'</div></header><div id="locator"></div><canvas id="radar" width="340" height="520" onclick="mapToggle()"></canvas><aside id="notice"></aside><footer><div>'+key('arrowleft','◀')+key('arrowright','▶')+'</div><div>'+key('arrowdown','刹')+key('arrowup','冲')+key(' ','跳')+'</div></footer><button id="boardCar" class="hot" onclick="liftAction()"></button>'
for(let b of hud.querySelectorAll('[data-key]')){b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[b.dataset.key]=true};b.onlostpointercapture=()=>keys[b.dataset.key]=false}
resetTop();tell('左 · 松林缓坡　中 · 云岭大道　右 · 飞雪公园');until=5}
function resetTop(){
riding=false;journey=0;stop=false;arrival=false;track=[];spray=[];streak=0;me={i:0,x:laps?-9:0,z:3,v:0,dx:0,angle:0,air:false,vy:0,fall:0,jump:0,lean:0,cool:0};me.y=terrain(me.x,me.z);riders=[me];models[0].root.visible=true;keys={};rideCamera(0,true)}
function mapToggle(){if(!exploring)return;mapOpen=!mapOpen;radar.classList.toggle('large',mapOpen)}
function atStation(){return me.z>547&&abs(me.x-liftX)<8}
function liftAction(){
if(!exploring||state!=='run')return
if(riding){journey=1;return}
if(!atStation())return
riding=true;journey=0;keys={};models[0].root.visible=false;track=[];spray=[];if(mapOpen)mapToggle()
}
addEventListener('keydown',e=>{if(exploring&&!e.repeat&&state==='run'){if(e.code==='KeyE')liftAction();if(e.code==='KeyM')mapToggle()}})
function rideStep(dt){
clock+=dt
if(riding){journey+=dt/26;me.z=bottom*(1-journey);me.x=liftX+2;me.y=cable(me.z)-2.6;me.v=0;me.dx=0
if(journey>=1){laps++;resetTop();tell('已到山顶 · 第 '+(laps+1)+' 趟')}return}
let a=me,left=keys.arrowleft||keys.a,right=keys.arrowright||keys.d,turn=+!!right-+!!left,brake=keys.arrowdown||keys.s,tuck=keys.arrowup||keys.w
a.cool-=dt;a.fall-=dt
if(a.z>=535){
if(!arrival){arrival=true;tell('山脚广场 · 靠近红色缆车站，按 E 上山');until=clock+5}
a.v*=Math.exp(-3*dt);a.dx+=(turn*10-a.dx)*(1-Math.exp(-9*dt));a.x=clamp(a.x+a.dx*dt,-75,75)
a.dz=brake?-6:a.z<555?7:0;a.z=clamp(a.z+dt*a.dz,534,555);a.angle+=(turn*1.4-a.angle)*(1-Math.exp(-dt*6));a.flex*=Math.exp(-dt*6);a.y=terrain(a.x,a.z);a.air=false;a.lean=0;return}
let [j,d]=path(a.x,a.z),pow=smooth((d-8)/6),down=a.fall>0
let response=(s.type?8.3:10)*(s.gear[2]===2?1.16:1)
a.edge??=0;a.rate??=0
let pressure=down?0:turn
a.edge+=(pressure-a.edge)*(1-Math.exp(-dt*(a.air?1.4:response)))
let aim=brake?(turn||Math.sign(a.angle)||1)*1.48:a.edge*(s.type?1.32:1.46)
let desired=clamp((aim-a.angle)*(turn?4.3:3.3),-3.4,3.4)
a.rate+=(desired-a.rate)*(1-Math.exp(-dt*(a.air?1:12-pow*4)))
a.angle=clamp(a.angle+a.rate*dt,-1.49,1.49)
let load=clamp(a.v/14,.26,1)
a.lean+=((down?0:clamp(.48*a.edge+.11*a.rate,-.73,.73)*load)-a.lean)*(1-Math.exp(-dt*8))
a.flex??=0
let compression=a.air?.75:brake?.97:tuck?.68:.08+.46*abs(a.edge)+.27*abs(a.lean)
a.flex+=(compression-a.flex)*(1-Math.exp(-dt*9))
let h=terrain(a.x,a.z),gx=(terrain(a.x-.4,a.z)-terrain(a.x+.4,a.z))/.8,gz=(terrain(a.x,a.z-.4)-terrain(a.x,a.z+.4))/.8
let along=gz*cos(a.angle)+gx*sin(a.angle),drag=(s.type?.0062:.0073)*(tuck?.63:1)*(s.gear[2]===1?.91:1)
if(!a.air){
let acc=9.81*along-.36-drag*a.v*a.v-.9*pow-.22*abs(a.angle)-(brake?12:0)
a.v=clamp(a.v+(down?-20:acc)*dt,brake||down?0:2.7,31)
let vx=sin(a.angle)*a.v*(brake?.13:1)
a.dx+=(vx-a.dx)*(1-Math.exp(-dt*(brake?9:8.4-pow*3.2)))
a.dz=cos(a.angle)*a.v
if(!down&&a.cool<=0&&(keys[' ']||gz>.52&&a.v>12&&j===2&&d<8)){
a.air=true;a.vy=-(gx*a.dx+gz*a.dz)+(keys[' ']?5.8:3.3);a.y=h+.07;keys[' ']=false}}

a.x=clamp(a.x+a.dx*dt,-78,78);a.z+=a.dz*dt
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
let a=me,k=[1,.74,1.62][lens]*Math.max(1,Math.min(1.35,.88/cam.aspect))*(1+a.v*.003)
let y=riding?a.y:terrain(a.x,a.z),vz=a.dz||0
let dest=new T.Vector3(a.x+(riding?14:2.7*k),y+(riding?10:[4.9,3.3,8.8][lens]*k),a.z+(riding?19:15.3*k))
let look=new T.Vector3(a.x+a.dx*.095,y+(riding?1:.65),a.z+(riding?-3:2.45*k))
if(!riding){
let drift=dt/(Math.exp(9*dt)-1||1)
for(let p of [dest,look]){p.z+=vz*drift;p.x+=a.dx*drift;p.y-=vz*.31*drift}
if(a.air){let jump=a.y-y;look.y+=jump*.53;dest.y+=jump*.35}}
if(snap){cam.position.copy(dest);camPoint.copy(look)}else{let t=1-Math.exp(-(riding?4:9)*dt);cam.position.lerp(dest,t);camPoint.lerp(look,t)}
cam.lookAt(camPoint)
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
let c=radar.getContext('2d'),X=x=>170+1.83*x,Z=z=>63+.71*z
c.clearRect(0,0,340,520);c.lineCap='round'
for(let j of [0,2,1]){
c.beginPath();c.strokeStyle=routeColors[j];c.lineWidth=13
for(let z=0;z<=560;z+=4)c.lineTo(X(lanes(z)[j]),Z(z));c.stroke()}
c.setLineDash([8,8]);c.beginPath();c.moveTo(X(liftX),Z(0));c.lineTo(X(liftX),Z(560));c.lineWidth=5;c.strokeStyle='white';c.stroke();c.setLineDash([])
c.font='bold 29px sans-serif';c.textAlign='center';c.fillStyle='white';c.fillText('▲ 山顶',170,38);c.fillText('缆车站',150,505)
c.beginPath();c.arc(X(me.x),Z(me.z),14,0,7);c.fillStyle='#ffb617';c.fill();c.stroke()
if(mapOpen){c.font='bold 22px sans-serif';for(let j=0;j<3;j++){c.fillStyle=routeColors[j];c.fillText(routeNames[j],60+110*j,222+j*63)}}}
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
let V=T.Vector3,f=a.flex||0,l=a.lean,twist=s.type?0:.32+.24*sin(a.angle),bob=.022*sin(clock*6)*Math.min(1,a.v/10)
body.rotation.set(0,a.angle,a.fall>0?1.4:0,'YXZ')
deck.rotation.set(s.type?0:l*.41,twist,s.type?-l*.16:0,'YXZ')
top.position.set(l*.47,.79-.28*f+bob,-.13*f)
top.rotation.set(.12+.39*f,-.43*a.angle+twist*.4,-l*.64,'YXZ')
for(let {d,boot,shin,thigh,sleeve,arm,glove,pole} of limbs){
let foot=new V(d*(s.type?.222:.32),.19,0).applyQuaternion(deck.quaternion)
boot.position.copy(foot);boot.rotation.y=twist+d*.16
let knee=new V(foot.x+.21*l,.49-.083*f,foot.z+.11+.23*f)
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
cars.forEach((g,i)=>{let d=(clock*5+i*70)%1120,z=d<560?d:1120-d;g.position.set(liftX+(d<560?-2:2),cable(z),z);if(!i&&riding)g.position.set(a.x,cable(a.z),a.z);g.visible=abs(g.position.z-a.z)<90&&!(riding&&i&&d>=560&&abs(z-a.z)<7)})
if(!riding){
let {root,body,top}=models[0],slopeZ=(terrain(a.x,a.z-.5)-terrain(a.x,a.z+.5)),slopeX=terrain(a.x+.5,a.z)-terrain(a.x-.5,a.z)
root.position.set(a.x,a.y+.06,a.z);root.rotation.set(a.air?.1:Math.atan(slopeZ),0,a.air?0:Math.atan(slopeX))
animateRider(a,models[0])
}
powder(active);chart();cam.updateMatrixWorld();let marker=new T.Vector3(a.x,a.y+2.95,a.z).project(cam);locator.hidden=riding||mapOpen||path(a.x,a.z)[1]<10;locator.style.left=(marker.x+1)*50+"%";locator.style.top=(1-marker.y)*50+"%"
let [j,d]=path(a.x,a.z),base=a.z>=535
info.innerHTML=(riding?'缆车上行':base?'山脚广场':d>11?'林间野雪':routeNames[j])+'　'+(riding?Math.round(journey*100)+'%':Math.round(Math.hypot(a.dx,a.dz||0)*3.6)+' km/h')+'<br><small>海拔 '+Math.round(2180+a.y)+' m · 第 '+(laps+1)+' 趟</small>'
notice.textContent=riding?'上山途中 · '+Math.ceil((1-journey)*26)+' 秒':a.fall>0?'碰撞 · 正在起身':a.air?'腾空':base?(atStation()?'已到站 · E 乘车':abs(a.x-liftX)<8?"继续向前靠近站台":a.x<liftX?'向右滑到缆车站 →':'← 向左滑到缆车站'):clock<until?msg:abs(a.x)>74?'雪场边界 · 请向内转弯':''
notice.hidden=!notice.textContent;boardCar.hidden=!riding&&!atStation();boardCar.textContent=riding?'跳过上山  E':'乘缆车  E'
renderer.render(scene,cam)}
let style=document.createElement('style')
style.textContent='#locator{position:absolute;width:9px;height:9px;background:#ff4b1e;box-shadow:2px 2px white;transform:translate(-50%,-100%) rotate(45deg);border-radius:2px}#radar{position:absolute;inset:18% 12px auto auto;width:min(12vw,11vh);height:auto;background:#102b48bd;border-radius:14px;pointer-events:auto;cursor:pointer}#radar.large{width:min(74vw,42vh);right:50%;transform:translateX(50%);background:#102b48f5}#boardCar{position:absolute;bottom:19%;left:50%;transform:translateX(-50%)}#info small{letter-spacing:0}#notice{font-size:14px;max-width:94vw;white-space:normal;text-align:center}footer button{opacity:.83}@media(max-width:620px){#hud header button{font-size:12px;margin:2px;padding:10px}#info{font-size:12px}#notice{font-size:11px}#radar{top:30%}}'
style.textContent+='@media(orientation:landscape) and (max-height:500px){#hud header{padding:4px 9px}#hud header button,#info{padding:8px 10px;font-size:12px}#notice{top:13%;font-size:12px;padding:7px}#radar{top:23%}footer button{height:54px;min-width:58px}#boardCar{bottom:23%}}'
document.head.append(style)
preview();home();requestAnimationFrame(frame)



