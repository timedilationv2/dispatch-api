import React,{useState,useRef} from 'react'
import {send} from './model.mjs'
import Demo from './Demo'

const stages=[
 ['Prepare','One carton, one label','Order 4821 is ready to ship. The key below identifies this purchase. Set up a lost reply to see what happens when the connection drops.','Drop next response'],
 ['Send','Send the purchase request','The simulator will process your request but hide the reply. Watch the stored label count in the simulator.','Send request'],
 ['Retry','Did the purchase go through?','The app timed out, but Dispatch stored one label. Send the same key and order ID again to recover it.','Retry same request'],
 ['Verify','Did you buy a second label?','Compare the label count before and after the retry. Which result tells you the first label was reused?','']
]
export default function Lesson(){
 const records=useRef(new Map())
 const [step,set]=useState(0), [result,reply]=useState(null),[answer,choose]=useState('')
 const [,title,body,action]=stages[step]
 function reset(){records.current.clear();set(0);reply(null);choose('')}
 function next(){
  if(step===1) send(records.current,'pack-4821-a','4821')
  if(step===2) reply(send(records.current,'pack-4821-a','4821'))
  set(step+1)
 }
 return <div className="dispatchLesson">
 <div className="mast"><div><div className="stamp">Developer tutorial　 /　 01</div>
 <h1>Recover a shipping label</h1>
 <p>A connection drops after checkout. Learn to retry a purchase without paying twice.</p></div>
 <svg viewBox="0 0 260 146" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2"><path strokeDasharray="4 5" d="M2 103h66Q87 103 87 84V52Q87 27 110 27h142"/><circle cx="9" cy="103" r="6" fill="currentColor"/><path d="m244 20 9 7-9 7"/></g>
 <g transform="translate(83 3)" stroke="#172d39" strokeWidth="2" strokeLinejoin="round"><path fill="#ffdbb5" d="M0 36 69 4l72 32-69 34z"/><path fill="#ff7944" d="M0 36l72 34v70L0 105z"/><path fill="#e95223" d="M72 70l69-34v69l-69 35z"/><path fill="#fff8e9" d="m28 23 69 34v24l14-7V50L43 16z"/><path fill="#fff8e9" d="m11 60 46 22v28L11 88z"/><path d="m17 70 33 16m-33-9 19 9M98 110l28-14"/></g></svg></div>
 <div className="track">{stages.map(([name],i)=><span key={name} aria-current={step===i?'step':undefined} className={step>=i?'on':''}>0{i+1} <b>{name}</b></span>)}</div>
 <div className="bench">
 <section className="lessonCopy" aria-live="polite"><div className="stamp">{answer==='right'?'Lesson complete':'Step '+(step+1)+' of 4'}</div><h2>{title}</h2><p>{body}</p>
 {step<3?<button className="go" onClick={next}>{action}　→</button>:<>
 <button className="choice" onClick={()=>choose('wrong')}>The app received a reply</button>
 <button className="choice" onClick={()=>choose('right')}>The count stayed at one</button>
 {answer&&<p role="status">{answer==='right'?'Correct. Dispatch returned lbl_001 with 200 OK. A new purchase would return 201 Created and raise the count to two.':'A new purchase can also return a reply. Check how many labels are stored.'}</p>}</>}
 <button className="again" onClick={reset}>↺ Reset</button></section>
 <section className="monitor" aria-label="Live simulator">
 <div className="rail"><span>POST　/v1/labels</span><span>●　Simulator</span></div>
 <div className="ticket"><div className="rail"><span>DISPATCH　 /　 SAMPLE</span><span>01</span></div>
 <div className="values"><div>order_id<strong>4821</strong></div><div>Idempotency-Key<strong>pack-4821-a</strong></div></div>
 <div className="barcode" aria-hidden="true"/></div>
 <div className="feedback" role="status"><div>Stored labels <b>{records.current.size}</b></div><div>Response <b>{result?result[0]+' · '+result[1].label_id:['Waiting','Drop armed','Timeout'][step]}</b></div></div>
 </section></div>
 <div className="caption">Fictional API · No real purchases. In production, check the provider’s retry policy first.</div>
 <details className="lab"><summary>Try your own values in the sandbox</summary><p>This separate simulator starts empty. Reset it, select <b>Drop next response</b>, then send twice without changing the fields. Refreshing clears both simulations.</p><Demo/>
 <a href="https://timedilationv2.github.io/dispatch-api/walkthrough/">Compare annotated screens ↗</a></details>
 </div>
}