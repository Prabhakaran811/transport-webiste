import {BufferGeometry,CatmullRomCurve3,Float32BufferAttribute,Matrix4,Quaternion,Vector3,MathUtils} from 'three'

// Metres, Y up. Keep straight approaches on either side of the two doors.
export const waypoints:[number,number,number][]=[
 [-34,0,12],[-24,0,10],[-14,0,2],[-7,0,0],[0,0,0],[8,0,0],
 [19,0,-4],[31,0,-14],[44,0,-15],[57,0,-5],[70,0,2],
 [83,0,-3],[96,0,-12],[108,0,-13],[117,0,-13],[126,0,-13],
 [140,1,-9],[152,4,2],[166,7,9],[181,9,3],[192,11,-10],
 [207,12,-16],[221,10,-9],[232,7,4],[247,5,9],[262,5,4],
 [273,5,0],[283,5,0],[293,5,0]
]
export const road=new CatmullRomCurve3(waypoints.map(v=>new Vector3(...v)),false,'centripetal')
road.arcLengthDivisions=(waypoints.length-1)*160
const lengths=road.getLengths()
export const pickup=lengths[4*160],office=lengths[14*160],finish=road.getLength()
const up=new Vector3(0,1,0)
const clamp=(d:number)=>MathUtils.clamp(d/finish,0,1)
const tangent=(d:number)=>road.getTangentAt(clamp(d))
function basis(d:number){
 const forward=tangent(d)
 const side=forward.clone().cross(up).normalize()
 const bend=tangent(d+2).sub(tangent(d-2)).dot(side)/4
 const bank=Math.atan(bend*.62)
 side.applyAxisAngle(forward,bank)
 const normal=side.clone().cross(forward)
 const orientation=new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(forward,normal,side))
 return {orientation,bend}
}
// Spatial interpolation is independent of frame rate and scroll direction.
const count=Math.ceil(finish*4)
const frames=Array.from({length:count+1},(_,i)=>basis(i*finish/count))
export function frame(d:number){
 const u=clamp(d),index=u*count,i=Math.min(count-1,Math.floor(index))
 const a=frames[i],b=frames[i+1]
 const rotation=a.orientation.clone().slerp(b.orientation,index-i)
 const point=road.getPointAt(u)
 if(d<0||d>finish)point.addScaledVector(tangent(d),d<0?d:d-finish)
 return {point,rotation,bend:MathUtils.lerp(a.bend,b.bend,index-i)}
}

export function strip(left:number,right:number,lift:number,start=-15,end=finish+8,dashed=false){
 const positions:number[]=[],indices:number[]=[]
 const samples=Math.ceil((end-start)*3)
 for(let i=0;i<=samples;i++){
  const d=start+(end-start)*i/samples
  const {point,rotation}=frame(d)
  for(const z of [left,right]){
   const v=new Vector3(0,lift,z).applyQuaternion(rotation).add(point)
   positions.push(v.x,v.y,v.z)
  }
  const k=i*2
  if(i&&(!dashed||Math.floor((d-start)/2.5)%2===0))indices.push(k-2,k-1,k,k,k-1,k+1)
 }
 const geo=new BufferGeometry()
 geo.setAttribute('position',new Float32BufferAttribute(positions,3))
 geo.setIndex(indices)
 geo.computeVertexNormals()
 return geo
}

const samples=Array.from({length:Math.ceil(finish)+1},(_,i)=>frame(i).point)
export function clearOfRoad(position:Vector3,radius:number){
 return samples.every(v=>(v.x-position.x)**2+(v.z-position.z)**2>(4+radius)**2)
}
