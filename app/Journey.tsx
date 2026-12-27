'use client'
import {Component,useCallback,useEffect,useRef,useState,type ReactNode} from 'react'
import {SceneTimeline} from './timeline'
import Cinema from './Cinema'
import {desktopVideo,mobileVideo} from './cinemaManifest'
import dynamic from 'next/dynamic'

import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

const GlobalScene=dynamic(()=>import('./Scene'),{ssr:false})

class SceneBoundary extends Component<{children:ReactNode}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?null:this.props.children}
}

export default function GlobalScrollController({children}:{children:ReactNode}){
 const root=useRef<HTMLElement>(null)
 const [motion,setMotion]=useState(false)
 const [videoFailed,setVideoFailed]=useState(false)
 const onUnavailable=useCallback(()=>setVideoFailed(true),[])
 const [timeline]=useState(()=>new SceneTimeline())

 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger)
  const page=root.current!
  const sections=Array.from(page.querySelectorAll<HTMLElement>('[data-chapter]'))
  const media=gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)',()=>{

   setMotion(true)
   const clock=timeline
   const tween={value:0}
   let stops:number[]=[]
   function measure(){
    const start=page.getBoundingClientRect().top
    const length=Math.max(1,page.offsetHeight-innerHeight)
    stops=sections.map((section,i)=>i===sections.length-1?1:
     (section.getBoundingClientRect().top-start)/length)
   }
   function render(){
    const p=clock.progress=tween.value
    let i=0
    while(i<stops.length-2 && p>=stops[i+1])i++
    clock.current=i+(p-stops[i])/Math.max(.00001,stops[i+1]-stops[i])
    page.style.setProperty('--travel',String(p))
    clock.draw()
   }
   measure()
   gsap.to(tween,{value:1,ease:'none',onUpdate:render,scrollTrigger:{
    trigger:sections[0],endTrigger:sections.at(-1),start:'top top',end:'bottom bottom',
    scrub:.24,onRefresh(){measure();render()}
   }})
   sections.slice(1).forEach(section=>{
    gsap.from(section.firstElementChild,{y:40,opacity:0,ease:'none',
     scrollTrigger:{trigger:section,start:'top 92%',end:'top 47%',scrub:true}})
   })
   const observer=new ResizeObserver(()=>ScrollTrigger.refresh())
   sections.forEach(section=>observer.observe(section))
   return ()=>{observer.disconnect();setMotion(false)}
  })
  return ()=>media.revert()
 },[timeline])
 return <main ref={root}>
  <div className="stage" aria-hidden="true">
   {motion && ((desktopVideo || mobileVideo) && !videoFailed
    ? <Cinema progress={timeline} onUnavailable={onUnavailable}/>
    : <SceneBoundary><GlobalScene progress={timeline}/></SceneBoundary>)}
  </div>
  {children}
 </main>
}
