import {useMemo} from 'react'
import {finish,office,strip,waypoints} from './routePath'

export default function Road(){
 const surfaces=useMemo(()=>[
  [strip(-32,32,-.13,-50,finish+55),'#465940'],
  [strip(-3.55,3.55,0),'#252b34'],
  [strip(-3.3,-3.21,.012),'#ffc84b'],
  [strip(3.21,3.3,.012),'#ffc84b'],
  [strip(-1.78,-1.68,.014,-14,finish-6,true),'#ededde'],
  [strip(3.56,6,.015,-15,office+12),'#757b7d'],
  [strip(-1.55,-1.48,.02,finish-4,finish+3),'white'],
  [strip(1.48,1.55,.02,finish-4,finish+3),'white'],
  [strip(-1.55,1.55,.02,finish+2.9,finish+3),'white']
 ] as const,[])
 return <>
 {surfaces.map(([geometry,color],i)=><mesh geometry={geometry} key={i}><meshStandardMaterial color={color}/></mesh>)}
 {process.env.NODE_ENV==='development'&&process.env.NEXT_PUBLIC_DEBUG_ROUTE==='1'&&<DebugPath/>}
 </>
}
function DebugPath(){
 const line=useMemo(()=>strip(-.055,.055,.09,0,finish),[])
 return <>
 <mesh geometry={line}><meshBasicMaterial color="cyan"/></mesh>
 {waypoints.map((point,i)=><mesh key={i} position={point}><sphereGeometry args={[.23,10,8]}/><meshBasicMaterial color="magenta"/></mesh>)}
 </>
}
