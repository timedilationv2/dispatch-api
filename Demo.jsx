import React,{useState,useRef} from 'react'
import {send} from './model.mjs'
export default function Demo(){
 const records=useRef(new Map())
 const [key,K]=useState('pack-4821-a'),[order,O]=useState('4821'),[drop,D]=useState(false),[reply,R]=useState('')
 function submit(e){
  e.preventDefault()
  const [status,body]=send(records.current,key,order)
  R(drop?'Timeout • No response received':status+'\n'+JSON.stringify(body,null,2))
  D(false)
 }
 return <form className="desk" onSubmit={submit}>
 <b>POST　/v1/labels</b>
 <div className="fields"><label>Idempotency-Key<input value={key} onChange={e=>K(e.target.value)}/></label>
 <label>order_id<input value={order} onChange={e=>O(e.target.value)}/></label></div>
 <label><input type="checkbox" checked={drop} onChange={e=>D(e.target.checked)}/> Drop next response</label>
 <div><button>Send request</button><button type="button" onClick={()=>{records.current.clear();K('pack-4821-a');O('4821');D(false);R('')}}>Reset</button></div>
 <div role="status"><pre>{reply||'Waiting for a request'}</pre>Stored labels · {records.current.size}</div></form>
}