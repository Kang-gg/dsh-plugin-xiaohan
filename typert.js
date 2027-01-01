import { TYPERT_REMOTE, schema } from './remote.js'
export const TYPERT = {
  package:TYPERT_REMOTE.package, face:'host',
  schemas:[{name:'PetState',create:()=>schema}],
  invocations:TYPERT_REMOTE.descriptors,
  model:{
    services:[{key:'xiaohanPet',exportName:'XiaohanPet',summary:'Pet status',description:'Task state only',tags:[],
      members:[{kind:'method',name:'watch',signature:'watch(signal: AbortSignal): AsyncIterable<PetState>'}],types:[]}],
    events:[],objects:[]
  }
}
export default TYPERT
