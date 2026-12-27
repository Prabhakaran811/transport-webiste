import Road from './Road'
import {frame,clearOfRoad,pickup,office,finish} from './routePath'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {useGLTF, RoundedBox} from '@react-three/drei'
import {Suspense,useEffect,useMemo,useRef} from 'react'
import * as T from 'three'
import {assets} from './assets'
import {pose,type SceneTimeline} from './motion'

type Vec=[number,number,number]
const yellow='#ffba00', dark='#15202b'
function Box({at,size,color=dark}:{at:Vec,size:Vec,color?:string}){
 return <mesh position={at}><boxGeometry args={size}/><meshStandardMaterial color={color}/></mesh>
}
function Model({id}:{id:string}){
 const {scene}=useGLTF(assets[id])
 return <primitive object={scene}/>
}
function Car(){
 return <>
 <group name="Body">
 <RoundedBox args={[4.5,.76,1.85]} radius={.21} position={[0,.72,0]}><meshStandardMaterial color={yellow}/></RoundedBox>
 <RoundedBox args={[2.8,.74,1.68]} radius={.27} position={[-.18,1.29,0]}><meshStandardMaterial color={dark}/></RoundedBox>
 <Box at={[-.18,1.64,0]} size={[2.34,.09,1.49]} color={yellow}/>
 <Box at={[0,1.77,0]} size={[.45,.17,.52]} color="#fff099"/>
 <Box at={[2.25,.65,0]} size={[.02,.32,1.1]}/>
 {[-1,1].map(s=><group key={s}>
 <Box at={[2.21,.87,s*.62]} size={[.1,.15,.45]} color="white"/>
 <Box at={[-2.21,.84,s*.63]} size={[.1,.17,.47]} color="red"/>
 <Box at={[-.12,1.32,s*.84]} size={[.09,.62,.04]} color={yellow}/>
</group>)}
 <group name="RearDoor" position={[-.16,0,.94]}>
 <Box at={[-.51,.79,0]} size={[1.02,.62,.055]} color={yellow}/>
 <Box at={[-.51,1.34,-.04]} size={[1,.5,.05]}/>
 <Box at={[-.88,.98,.04]} size={[.2,.045,.04]}/>
 </group>
 </group>
 {[-1,1].map(s=><group key={s}> {[-1,1].map(t=><group key={t} name={'Wheel'+s+t} position={[t*1.45,.41,s*.88]}>
 <mesh rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.41,.41,.24,24]}/><meshStandardMaterial color="#121418"/></mesh>
 {[0,1,2].map(i=><group key={i} rotation-z={i*Math.PI/3}><Box at={[0,0,s*.125]} size={[.57,.06,.02]} color="#afbac1"/></group>)}
 </group>)}</group>)}
 <mesh rotation-x={-Math.PI/2} position={[0,.025,0]} scale={[2.65,1.19,1]}><circleGeometry/><meshBasicMaterial color="black" transparent opacity={.57}/></mesh>
 </>
}
function Person(){
 return <>
 <Box at={[0,1.11,0]} size={[.44,.63,.29]} color="#365880"/>
 <Box at={[0,1.61,0]} size={[.31,.35,.31]} color="#bc805e"/>
 <Box at={[0,1.76,0]} size={[.34,.13,.33]}/>
 {[-1,1].map(s=><group key={s}>
 <group name={'leg'+s} position={[s*.12,.84,0]}><Box at={[0,-.41,0]} size={[.19,.82,.23]}/></group>
 <group name={'arm'+s} position={[s*.29,1.4,0]}><Box at={[0,-.31,0]} size={[.13,.66,.2]} color="#365880"/></group>
 </group>)}</>
}
function Actor({progress}:{progress:{current:number}}){
 const {scene,animations}=useGLTF(assets.passenger)
 const mixer=useMemo(()=>new T.AnimationMixer(scene),[scene])
 useFrame(()=>{
 const a=pose(progress.current)
 const clip=T.AnimationClip.findByName(animations,a.clip)
 if(clip){mixer.stopAllAction();const action=mixer.clipAction(clip).play()
 action.time=(a.clip==='Walking'?a.walk*4%1:a.clip==='Entering'?a.enter:a.clip==='Exiting'?a.exit:0)*clip.duration*.999
 mixer.update(0)}
 })
 return <primitive object={scene}/>
}
function District({id,start,count}:{id:string,start:number,count:number}){
 if(assets[id])return <Model id={id}/>
 return Array.from({length:count},(_,i)=>{
 const d=start+i*9
 const {point,rotation}=frame(d)
 const yaw=new T.Euler().setFromQuaternion(rotation,"YXZ").y
 const clear=(x:number,z:number,r:number)=>clearOfRoad(new T.Vector3(x,0,z).applyAxisAngle(new T.Vector3(0,1,0),yaw).add(point),r)
 const h=id==='residential'?4:9+(i*7)%13
 return <group position={point} rotation-y={yaw} key={i}>
 {id==='mountains'?[-1,1].filter(s=>clear(0,s*(24+i%3*4),14)).map(s=><mesh key={s} position={[0,0,s*(24+i%3*4)]}><coneGeometry args={[14,15+i%4*6,7]}/><meshStandardMaterial color={i%2?'#486357':'#6c8376'}/></mesh>):
 [-1,1].filter(s=>clear(0,s===1?15:-10,5)).map(s=><group key={s} position={[0,0,s===1?15:-10]}>
 <Box at={[0,h/2,0]} size={[7,h,6]} color={h===4?'#debfa4':'#506479'}/>
 {Array.from({length:Math.floor(h/2)},(_,j)=><Box key={j} at={[0,1.3+j*2,-s*3.01]} size={[6,1,.05]} color={j%3?'#243749':'#ffdba0'}/>)}
 <Box at={[0,1.2,-s*3.1]} size={[1.6,2.4,.2]}/>
 {h===4&&<mesh position={[0,4.65,0]} rotation-y={Math.PI/4}><coneGeometry args={[5.3,1.6,4]}/><meshStandardMaterial color="#934f38"/></mesh>}
 </group>)}
 {clear(3,-5.8,1.4)&&<><Box at={[3,1.25,-5.8]} size={[.25,2.5,.25]} color="#583f33"/>
 <mesh position={[3,2.8,-5.8]}><icosahedronGeometry args={[1.35]}/><meshStandardMaterial color="#377054"/></mesh></>}
 {id!=='mountains'&&clear(-3,-4.9,.4)&&<><Box at={[-3,2,-4.9]} size={[.09,4,.09]}/><Box at={[-3,4,-4.55]} size={[.21,.11,.8]} color="#fffccc"/></>}
 </group>})
}
function World({progress}:{progress:SceneTimeline}){
 const car=useRef<T.Group>(null!), person=useRef<T.Group>(null!)

 const invalidate=useThree(s=>s.invalidate)
 const sun=useRef<T.DirectionalLight>(null!)
 const ambient=useRef<T.HemisphereLight>(null!)
 useEffect(()=>{
  return progress.subscribe(()=>invalidate())
 },[progress,invalidate])
 useFrame(({camera,size,scene})=>{
  const state=pose(progress.current)
  const a={...state,...frame(state.travelled)}
  vehicleController(car.current,a)
  passengerController(person.current,a)
  cameraController(camera as T.PerspectiveCamera,size.width,size.height,a)
  environmentController(scene,sun.current,ambient.current,a)
 })
 return <>
 <color attach="background" args={['#192338']}/><fog attach="fog" args={['#192338',14,56]}/>
 <hemisphereLight ref={ambient} groundColor="#736361"/>
 <directionalLight ref={sun} position={[6,8,4]}/>
 <directionalLight color="#ffcd82" position={[-4,4,-5]} intensity={2}/>

 <Road/>
 <District id="residential" start={pickup-45} count={7}/>
 <District id="city" start={pickup+18} count={Math.floor((office-pickup-36)/9)}/>
 <District id="corporate" start={office-18} count={4}/>
 <District id="mountains" start={office+18} count={Math.ceil((finish-office)/9)}/>
 <group ref={car}>{assets.vehicle?<Model id="vehicle"/>:<Car/>}</group>
 <group ref={person}>{assets.passenger?<Actor progress={progress}/>:<Person/>}</group>
 </>
}


type Pose=ReturnType<typeof pose>&ReturnType<typeof frame>
function vehicleController(car:T.Group,a:Pose){
 car.position.copy(a.point)
 car.quaternion.copy(a.rotation)
 const roll=a.bend*.28
 car.traverse(o=>{
  if(o.name.startsWith("Wheel")){
   const front=o.position.x>0
   const steering=front?-Math.atan(2.9*a.bend/(1-o.position.z*a.bend)):0
   o.rotation.set(0,steering,-a.travelled/.41,"YXZ")
   const offset=frame(a.travelled+o.position.x).point.sub(a.point).applyQuaternion(a.rotation.clone().invert())
   o.userData.restY??=o.position.y
   o.position.y=o.userData.restY+offset.y
  }
  if(o.name==="Body"){
   o.rotation.x=roll
   o.position.y=.009*Math.sin(a.travelled*1.7)
  }
  if(o.name==="RearDoor")o.rotation.y=a.door*1.12
 })
}
function passengerController(body:T.Group,a:Pose){
 const stop=frame(T.MathUtils.clamp(a.travelled,pickup,office))
 body.position.set(-.82,assets.passenger?0:-.39*a.seated,a.z).applyQuaternion(stop.rotation).add(stop.point)
 body.quaternion.copy(stop.rotation)
 body.rotateY(Math.PI*(1-a.exit))
 body.visible=!!assets.passenger||a.seated<.89
 for(const s of [-1,1]){
  const swing=s*Math.sin(a.walk*Math.PI*8)*.46
  const leg=body.getObjectByName('leg'+s),arm=body.getObjectByName('arm'+s)
  if(leg)leg.rotation.x=swing+a.seated
  if(arm)arm.rotation.x=-swing
 }
}
function cameraController(camera:T.PerspectiveCamera,w:number,h:number,a:Pose){
 const [,forward,height,side,fov]=a.shot
 const heading=new T.Vector3(1,0,0).applyQuaternion(a.rotation)
 const yaw=Math.atan2(-heading.z,heading.x)
 camera.position.set(forward,height,side).applyAxisAngle(new T.Vector3(0,1,0),yaw).add(a.point)
 camera.lookAt(a.point.x,a.point.y+1.09,a.point.z)
 camera.fov=fov
 const compact=w<800
 camera.zoom=Math.min(1.15,w/h/(compact?1.62:2.08))
 camera.setViewOffset(w,h,compact?0:-w*a.offset,-h*(compact ? .21 : .05),w,h)
}
const evening=new T.Color('#172033'),morning=new T.Color('#c6cbd5')
function environmentController(scene:T.Scene,sun:T.DirectionalLight,ambient:T.HemisphereLight,a:Pose){
 const sky=scene.background as T.Color
 sky.lerpColors(evening,morning,a.daylight)
 scene.fog?.color.copy(sky)
 sun.intensity=1.9+a.daylight
 ambient.intensity=1.1+a.daylight*.65
}
Object.values(assets).filter(Boolean).forEach(path=>useGLTF.preload(path))
export default function GlobalScene({progress}:{progress:SceneTimeline}){
 return <Canvas frameloop="demand" dpr={[1,1.5]} camera={{fov:44}}
  onCreated={({gl})=>{
   const canvas=gl.domElement
   canvas.addEventListener('webglcontextlost',()=>{canvas.style.visibility='hidden'})
   canvas.addEventListener('webglcontextrestored',()=>{canvas.style.visibility='visible';progress.draw()})
  }}>
  <Suspense fallback={null}><World progress={progress}/></Suspense>
 </Canvas>
}
