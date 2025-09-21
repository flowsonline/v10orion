import { useEffect, useRef, useState } from 'react'

type Step = 1|2|3|4|5|6|7|8|9

export default function Home(){
  const [step,setStep] = useState<Step>(1)
  const [prompt,setPrompt] = useState('What’s your post about today?')
  const [idea,setIdea] = useState('')
  const [tone,setTone] = useState('Energetic')
  const [goal,setGoal] = useState('Promo')
  const [industry,setIndustry] = useState('General')
  const [format,setFormat] = useState<'reel'|'story'|'square'|'wide'|'carousel'>('reel')
  const [pref,setPref] = useState<'auto'|'video'|'photo'>('auto')
  const [script,setScript] = useState('')
  const [copy,setCopy] = useState<string[]>([])
  const [hashtags,setHashtags] = useState<string[]>([])
  const [jobId,setJobId] = useState<string>('')
  const [status,setStatus] = useState<string>('idle')
  const [preview,setPreview] = useState<'small'|'medium'|'large'>('small')

  const [tw,setTw]=useState(''); const iRef = useRef(0)
  useEffect(()=>{
    iRef.current = 0; setTw('')
    const txt = prompt
    const timer = setInterval(()=>{
      iRef.current++
      setTw(txt.slice(0, iRef.current))
      if(iRef.current>=txt.length) clearInterval(timer)
    }, 20)
    return ()=>clearInterval(timer)
  }, [prompt])

  useEffect(()=>{
    if(step===1) setPreview('small')
    if(step===2) setPreview('medium')
    if(step===9) setPreview('large')
  },[step])

  async function genVoiceover(){
    const res = await fetch('/api/voiceover', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ idea, tone, goal, industry })
    })
    const json = await res.json()
    if(json.ok){
      setScript(json.data.script || ''); 
      setCopy(json.data.copyVariants || []);
      setHashtags(json.data.hashtags || []);
    }
  }

  async function startRender(){
    setStatus('starting')
    const res = await fetch('/api/render', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ prompt: idea, format, preference: pref })
    })
    const json = await res.json()
    if(json.ok){ setJobId(json.jobId); setStatus(json.status || 'queued') }
  }

  async function poll(){
    if(!jobId) return
    const res = await fetch(`/api/status?id=${jobId}`)
    const json = await res.json()
    if(json.ok){ setStatus(json.job.status) }
  }

  return (
    <main className="wrap">
      <div className="prompt">
        <span>{tw}</span><span className="cursor">▮</span>
      </div>

      <section className="monitor">
        <div className="monitor-frame">
          <div className={`monitor-content ${preview}`}>
            {step===1 && (
              <div>
                <p className="subtitle">Describe your post (idea, bullets). Website and brand optional.</p>
                <textarea value={idea} onChange={e=>setIdea(e.target.value)} style={{width:'100%',height:100}} placeholder="Idea / bullets..." />
                <div className="chips" style={{marginTop:10}}>
                  <button className="chip" onClick={()=>{setStep(2); setPrompt('Upload your logo/media or let me suggest stock.')}}>Next</button>
                </div>
              </div>
            )}
            {step===2 && (
              <div>
                <p className="subtitle">Media placeholder (upload zone / stock picker later)</p>
                <div className="chips">
                  <button className="chip" onClick={()=>{setStep(3); setPrompt('Set your goal and industry.')}}>Next</button>
                </div>
              </div>
            )}
            {step===3 && (
              <div>
                <p className="subtitle">Goal & Industry</p>
                <div className="chips">
                  {['Launch','Promo','Event','Traffic','Awareness','Recruiting','Enterprise'].map(g=>(
                    <button key={g} className="chip" onClick={()=>setGoal(g)}>{g}</button>
                  ))}
                </div>
                <div style={{marginTop:10}}>
                  <input placeholder="Industry (e.g., Beauty)" value={industry} onChange={e=>setIndustry(e.target.value)} />
                </div>
                <div className="chips" style={{marginTop:10}}>
                  <button className="chip" onClick={()=>{setStep(4); setPrompt('Pick a tone.')}}>Next</button>
                </div>
              </div>
            )}
            {step===4 && (
              <div>
                <p className="subtitle">Tone</p>
                <div className="chips">
                  {['Energetic','Elegant','Bold','Friendly','Luxury','Calm'].map(t=>(
                    <button key={t} className="chip" onClick={()=>setTone(t)}>{t}</button>
                  ))}
                </div>
                <div className="chips" style={{marginTop:10}}>
                  <button className="chip" onClick={()=>{setStep(5); setPrompt('Select formats (video/photo toggles).')}}>Next</button>
                </div>
              </div>
            )}
            {step===5 && (
              <div>
                <p className="subtitle">Formats & Preference</p>
                <div className="chips">
                  {(['reel','story','square','wide','carousel'] as const).map(f=>(
                    <button key={f} className="chip" onClick={()=>setFormat(f)}>{f}</button>
                  ))}
                </div>
                <div style={{marginTop:10}}>
                  <label>Preference: </label>
                  <select value={pref} onChange={e=>setPref(e.target.value as any)}>
                    <option value="auto">Auto</option>
                    <option value="video">Video</option>
                    <option value="photo">Photo</option>
                  </select>
                </div>
                <div className="chips" style={{marginTop:10}}>
                  <button className="chip" onClick={()=>{setStep(6); setPrompt('Voiceover: choose style and generate script.')}}>Next</button>
                </div>
              </div>
            )}
            {step===6 && (
              <div>
                <p className="subtitle">Voiceover (optional)</p>
                <div className="chips">
                  {['Warm','Energetic','Calm','Confident'].map(v=>(
                    <button key={v} className="chip" onClick={()=>setTone(v)}>{v}</button>
                  ))}
                </div>
                <div style={{marginTop:10}}>
                  <button className="btn" onClick={genVoiceover}>Generate Script + Copy</button>
                </div>
                {script && (
                  <div style={{marginTop:10}}>
                    <textarea value={script} onChange={e=>setScript(e.target.value)} style={{width:'100%',height:120}} />
                  </div>
                )}
                {!!copy.length && (
                  <ul>{copy.map((c,i)=><li key={i}>{c}</li>)}</ul>
                )}
                {!!hashtags.length && (
                  <p>#{hashtags.join(' #')}</p>
                )}
                <div className="chips" style={{marginTop:10}}>
                  <button className="chip" onClick={()=>{setStep(7); setPrompt('Refine copy & hashtags.')}}>Next</button>
                </div>
              </div>
            )}
            {step===7 && (
              <div>
                <p className="subtitle">Copy & Hashtags</p>
                <textarea placeholder="Copy..." style={{width:'100%',height:80}} defaultValue={copy[0]||''} />
                <textarea placeholder="#hashtags" style={{width:'100%',height:60, marginTop:8}} defaultValue={hashtags.join(' ')} />
                <div className="chips" style={{marginTop:10}}>
                  <button className="chip" onClick={()=>{setStep(8); setPrompt('Choose your CTA.')}}>Next</button>
                </div>
              </div>
            )}
            {step===8 && (
              <div>
                <p className="subtitle">CTA</p>
                <div className="chips">
                  {['Shop Now','Learn More','Book Today','Get Offer'].map(c=>(
                    <button key={c} className="chip">{c}</button>
                  ))}
                </div>
                <div className="chips" style={{marginTop:10}}>
                  <button className="chip" onClick={()=>{setStep(9); setPrompt('Preview & Render')}}>Next</button>
                </div>
              </div>
            )}
            {step===9 && (
              <div>
                <div className={`phone ${format==='wide'?'horizontal':''}`}>
                  <div className="screen">
                    <div className={format==='square' ? 'video-square' : 'video-vert'} />
                  </div>
                </div>
                <div className="caption">Inline copy preview here. Edit before posting.</div>
                <div className="chips" style={{marginTop:10}}>
                  <button className="btn" onClick={startRender}>Generate</button>
                  <button className="btn" onClick={poll}>Check Status ({status})</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <form className="chatbar" onSubmit={(e)=>{e.preventDefault(); setStep((s)=> (s<9? (s+1 as Step) : s));}}>
        <input placeholder="Type your idea or question..." />
        <button className="send" type="submit">Next</button>
      </form>
    </main>
  )
}
