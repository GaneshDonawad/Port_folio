import { Hero } from '../sections/Hero'
import { About } from '../sections/About'
import { Opening } from '../animations/Opening'
import { useCallback, useState } from 'react'

export function Home() {
  const [sceneReady, setSceneReady] = useState(false)
  const completeIntro = useCallback(() => setSceneReady(true), [])
  return <><Opening onComplete={completeIntro} /><Hero sceneReady={sceneReady} /><About /></>
}
