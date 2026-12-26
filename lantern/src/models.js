// Vehicle meshes: glTF with meshopt compression, loaded on demand and shared by every scene.
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {Mesh,Matrix4,Group,MeshStandardMaterial,DoubleSide,Color} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),store={};
const K={};
export let onload=()=>{};export const setOnload=f=>onload=f;
// meshes wait until the data of the first view are in, unless a view asks for them at once
let open=false;const queue=[];export const release=()=>{open=true;for(const go of queue.splice(0))go()};
export const need=(...n)=>n.forEach(k=>get(k).go());
function get(name){
 return store[name]??=(()=>{const s={ready:false,scene:null};const start=new Promise(r=>s.go=r);open?s.go():queue.push(s.go);
  s.p=start.then(()=>loader.loadAsync('assets/models/'+name+'.glb')).then(g=>{
   g.scene.traverse(o=>{if(o.isMesh){o.material.flatShading=true;o.material.needsUpdate=true;o.material.envMapIntensity=1.1}});
   s.scene=g.scene;s.ready=true;onload(name)}).catch(e=>console.warn(name,e));return s})()
}
export const preload=(...n)=>n.forEach(get);
export const whenLoaded=n=>get(n).p;
export const loaded=n=>!!store[n]?.ready;
// a holder that fills itself when the mesh arrives; unit = metres
export function model(name,scale){
 const g=new Group(),s=get(name);g.name=name;
 const fill=()=>{if(!s.scene)return;const c=s.scene.clone();c.scale.setScalar(scale||K[name]||1);g.add(c);g.userData.ready=true};
 s.ready?fill():s.p.then(fill);return g
}
export const metal=(c,r=.5,m=.3,o={})=>new MeshStandardMaterial({color:new Color(c),roughness:r,metalness:m,side:DoubleSide,...o});

// merges the static meshes of a group by material; subgroups in `live` keep their own transform and are merged on their own
const M4=new Matrix4();
export function bake(root,live=[]){
 root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),by=new Map(),out=[],set=new Set(live);
 (function walk(o){for(const c of [...o.children]){if(set.has(c)||c.name==='plume'||c.isSprite)continue;if(c.isMesh&&!c.isInstancedMesh&&!c.material.transparent&&!c.material.map&&!Array.isArray(c.material)){let g=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);g.applyMatrix4(M4.multiplyMatrices(inv,c.matrixWorld));if(c.matrixWorld.determinant()<0){const p=g.attributes.position;for(let i=0;i<p.count;i+=3)for(const a of Object.values(g.attributes)){const x=[a.getX(i),a.getY(i),a.getZ(i)];a.setXYZ(i,a.getX(i+1),a.getY(i+1),a.getZ(i+1));a.setXYZ(i+1,...x)}}(by.get(c.material)||by.set(c.material,[]).get(c.material)).push(g);out.push(c)}walk(c)}})(root);
 for(const c of out){if(c.children.length){const p=c.parent,g=new Group();g.position.copy(c.position);g.quaternion.copy(c.quaternion);g.scale.copy(c.scale);g.name=c.name;while(c.children.length)g.add(c.children[0]);p.add(g)}c.removeFromParent()}
 for(const [mat,l] of by){const g=mergeGeometries(l,false);if(g){const q=new Mesh(g,mat);q.castShadow=q.receiveShadow=true;root.add(q)}}
 for(const l of live)bake(l,[]);return root
}
