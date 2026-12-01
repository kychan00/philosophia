import { useState } from 'react'
import { criticalArtVisuals } from '../../../data/criticalArtVisuals.js'
import './ExhibitionArtwork.css'

export default function ExhibitionArtwork({work}){
  const item=criticalArtVisuals[work]
  const [failed,setFailed]=useState(false)
  if(!item)return null
  return <figure className={'art-expo-artwork art-expo-artwork--'+item.kind} data-work={work}>
    <div className="art-expo-artwork-frame">
      {failed?<div className="art-expo-artwork-fallback" role="status"><span aria-hidden="true">❦</span><p>Imagen no disponible en este momento.</p><a href={item.source} target="_blank" rel="noreferrer">Ver la obra en su fuente ↗</a></div>:<img src={item.src} alt={item.alt} decoding="async" loading="eager" onError={()=>setFailed(true)} />}
    </div>
    <figcaption><strong>{item.title}</strong><span>{item.creator}</span><a href={item.source} target="_blank" rel="noreferrer">{item.credit} ↗</a></figcaption>
  </figure>
}
