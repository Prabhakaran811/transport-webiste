export class SceneTimeline {
 progress=0
 current=0
 draw=()=>{}
 subscribe(draw:()=>void){
  this.draw=draw
  draw()
  return ()=>{this.draw=()=>{}}
 }
}

