export function send(records,key,order){
 if(typeof key!=="string" || !/^[A-Za-z0-9_-]{1,64}$/.test(key))return ['400 Bad Request',{error:'invalid_key'}]
 if(typeof order!=="string" || !/^[0-9]{1,12}$/.test(order))return ['400 Bad Request',{error:'invalid_order'}]
 const prior=records.get(key)
 if(prior)return prior.order_id===order?['200 OK',prior]:['409 Conflict',{error:'key_conflict'}]
 const label={label_id:'lbl_'+String(records.size+1).padStart(3,'0'),order_id:order}
 records.set(key,label)
 return ['201 Created',label]
}