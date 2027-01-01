export const name = 'xiaohanPet'
// Use only the event kind and enumerated outcomes. Never forward a session id or content.
export function watch(ctx,send){
  const open=new Map()
  let state='idle'
  function publish(next){
    if(state!==next)send(next)
    state=next
  }
  const unsubscribe=ctx.on('session/event',(session,event)=>{
    const turn=open.get(session.id)
    switch(event.type){
      case 'turn/start':
        open.set(session.id,{pending:0,declined:false})
        break
      case 'approval/asked':
        if(!turn)return
        turn.pending++;break
      case 'approval/decided':
        if(!turn)return
        turn.pending=Math.max(0,turn.pending-1)
        if(event.data?.outcome!=='allowed-once')turn.declined=true
        break
      case 'turn/end':{
        if(!turn)return
        open.delete(session.id)
        const kind=event.data?.reason?.kind
        if(!open.size)return publish(kind==='error'?'error':kind==='completed'&&!turn.declined?'done':'idle')
        break
      }
      default:return
    }
    publish([...open.values()].some(t=>t.pending>0)?'waiting':'thinking')
  },{global:true})
  return {status:()=>open.size?state:'idle',dispose(){unsubscribe();open.clear()}}
}

export function apply(ctx) {
  const viewers = new Set()
  const tracker = watch(ctx, value => {
    for (const viewer of viewers) viewer.push(value)
  })
  const service = {
    watch(signal) {
      // Keep only the most recent state while the window is suspended.
      let value = tracker.status(), wake, closed = false
      const viewer = {
        push(next) { value = next; wake?.() },
        close() {
          closed = true
          viewers.delete(viewer)
          signal?.removeEventListener('abort', viewer.close)
          wake?.()
        }
      }
      if (signal?.aborted) viewer.close()
      else {
        viewers.add(viewer)
        signal?.addEventListener('abort', viewer.close, { once: true })
      }
      return {
        [Symbol.asyncIterator]() { return this },
        async next() {
          while (!closed && value === undefined) await new Promise(resolve => { wake = resolve })
          wake = undefined
          if (closed) return {done: true}
          const state = value
          value = undefined
          return {done: false, value: state}
        },
        async return() { viewer.close(); return {done: true} }
      }
    }
  }
  service.typertRemote = Object.freeze({service, serviceKey:name, namespace:name})
  ctx.provide(name, service)
  ctx.on('dispose', () => {
    for (const viewer of viewers) viewer.close()
    tracker.dispose()
  })
}
