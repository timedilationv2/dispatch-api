import {send} from './model.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
test('lost response, replay, conflict and second box',()=>{
 const m=new Map(), k='pack-4821-a'
 assert.equal(send(m,k,'4821')[0],'201 Created')
 assert.deepEqual(send(m,k,'4821'),['200 OK',{label_id:'lbl_001',order_id:'4821'}])
 assert.equal(send(m,k,'4822')[0],'409 Conflict')
 assert.equal(m.size,1)
 assert.equal(send(m,'pack-4821-b','4821')[1].label_id,'lbl_002')
})
test('validation precedes storage',()=>{
 const m=new Map()
 for(const [k,o] of [['','1'],['a b','1'],['a'.repeat(65),'1'],['a',''],['a','1'.repeat(13)]])assert.equal(send(m,k,o)[0],'400 Bad Request')
 assert.equal(m.size,0)
})
import {readFileSync} from 'node:fs'
test('case, leading zeros and string types',()=>{
 const m=new Map()
 assert.equal(send(m,'k',4821)[0],'400 Bad Request')
 assert.equal(send(m,1,'4821')[0],'400 Bad Request')
 assert.equal(send(m,'k','4821')[0],'201 Created')
 assert.equal(send(m,'k','04821')[0],'409 Conflict')
 assert.equal(send(m,'K','4821')[0],'201 Created')
})
test('documented status codes match simulator',()=>{
 const spec=JSON.parse(readFileSync('static/openapi.json','utf8'))
 const m=new Map()
 const codes=['1','1','2',''].map(id=>send(m,'k',id)[0].slice(0,3))
 assert.deepEqual(codes.sort(),Object.keys(spec.paths['/v1/labels'].post.responses))
})