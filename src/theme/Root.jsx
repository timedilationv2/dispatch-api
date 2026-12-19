import React,{useRef} from 'react'
const questions=[
 ['Can I send a real package?', 'No. Dispatch runs in your browser. It creates sample IDs only. No carrier receives a booking, and there is no charge.'],
 ['Where do I get an API key?', 'You don’t need one. The Idempotency-Key is a name you choose for one intended label. Use sample values such as pack-4821-a.'],
 ['Why did I get 200 instead of 201?', 'The key and order already match a stored label. Dispatch returned that label again. Check the ID before printing.'],
 ['What should I do after a timeout?', 'Keep the same key and order ID. Send once more. If the first request succeeded, the retry returns the saved label.'],
 ['Why does the counter increase after a timeout?', 'Drop next response hides the reply after the simulator processes your request. The counter shows the server side of the example.'],
 ['How do I fix a 400 error?', 'For invalid_key, enter 1–64 letters A–Z or a–z, digits, hyphens or underscores. For invalid_order, enter 1–12 digits. Remove spaces from both fields.'],
 ['How do I resolve a 409 conflict?', 'The key belongs to a different order. Restore the original order to retrieve its label. Use a new key only for a new label.'],
 ['Can two boxes share an order ID?', 'Yes. Keep the order ID and use a distinct key per box. To retry a box, reuse its exact key, including capitalization.'],
 ['Where did my labels go?', 'Reset, reloading or leaving the simulator clears its memory. Each tab starts separately. Opening this dialog keeps your inputs intact.'],
 ['Can I use curl or Postman?', 'There is no live endpoint. You can inspect the OpenAPI file in an API editor or run the JavaScript example locally with Node.js.']
]
export default function Root({children}){
 const modal=useRef(null)
 return <>{children}
 <button className="faqOpen" aria-haspopup="dialog" onClick={()=>modal.current.showModal()}>?　FAQs</button>
 <dialog className="faqBox" ref={modal} aria-labelledby="faqTitle" onClick={e=>{if(e.target===modal.current)modal.current.close()}}>
 <div><header><h2 id="faqTitle">Frequently asked questions</h2><button onClick={()=>modal.current.close()}>Close</button></header>
 <section>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section></div>
 </dialog></>
}