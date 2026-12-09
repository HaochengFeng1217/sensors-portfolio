import * as THREE from 'three';
import { HALF_L, HALF_W, LENGTH, WIDTH, RAILS, POCKETS, CUSHION_DEPTH, CUSHION_HEIGHT, POCKET_RADIUS } from '../physics/config.js';

function textureFromCanvas(paint, width=512, height=512) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  paint(canvas.getContext('2d'), width, height);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;
  return map;
}

function seededRandom(seed) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function woodTexture() {
  return textureFromCanvas((ctx, w, h) => {
    const random = seededRandom(73);
    ctx.fillStyle = '#533420'; ctx.fillRect(0, 0, w, h);
    for (let x=0; x<w; x++) {
      const tone = 55 + Math.round(random()*28 + 10*Math.sin(x*.15));
      ctx.strokeStyle = `rgb(${tone+20},${Math.round(tone*.63)},${Math.round(tone*.38)})`;
      ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x,0);
      for(let y=0; y<=h; y+=18) ctx.lineTo(x + 2.5*Math.sin(y*.025+x*.11), y);
      ctx.stroke();
    }
  });
}

function clothTexture(base=[28,105,76]) {
  return textureFromCanvas((ctx,w,h) => {
    const random=seededRandom(5), image=ctx.createImageData(w,h);
    for(let i=0; i<image.data.length; i+=4) {
      const n=Math.round(random()*17-8);
      image.data[i]=base[0]+n; image.data[i+1]=base[1]+n; image.data[i+2]=base[2]+n; image.data[i+3]=255;
    }
    ctx.putImageData(image,0,0);
  },256,256);
}

function clothShape() {
  const s = new THREE.Shape(), r = POCKET_RADIUS;
  const point=(x,z)=>s.lineTo(x,-z);
  const arc=(cx,cz,start,end)=>{
    for(let i=0;i<=16;i++) {const a=start+(end-start)*i/16;point(cx+r*Math.cos(a),cz+r*Math.sin(a));}
  };
  s.moveTo(-HALF_L+r, HALF_W);
  point(-r,-HALF_W); arc(0,-HALF_W,Math.PI,0);
  point(HALF_L-r,-HALF_W); arc(HALF_L,-HALF_W,Math.PI,Math.PI/2);
  point(HALF_L,HALF_W-r); arc(HALF_L,HALF_W,-Math.PI/2,-Math.PI);
  point(r,HALF_W); arc(0,HALF_W,0,-Math.PI);
  point(-HALF_L+r,HALF_W); arc(-HALF_L,HALF_W,0,-Math.PI/2);
  point(-HALF_L,-HALF_W+r); arc(-HALF_L,-HALF_W,Math.PI/2,0);
  s.closePath(); return s;
}

function box(group, sizes, position, material) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...sizes), material);
  mesh.position.set(...position); mesh.castShadow=true; mesh.receiveShadow=true; group.add(mesh); return mesh;
}

export function buildTable() {
  const table = new THREE.Group();
  table.name='9-foot pool table';
  const walnutMap=woodTexture(); walnutMap.repeat.set(1,2);
  const wood=new THREE.MeshStandardMaterial({map:walnutMap, color:0xffffff,roughness:.36,metalness:.05});
  const darkWood=new THREE.MeshStandardMaterial({color:0x301e18,roughness:.48});
  const trim=new THREE.MeshStandardMaterial({color:0x9d7450, roughness:.38,metalness:.12});
  const cushion=new THREE.MeshStandardMaterial({color:0x164e37,roughness:.96});
  const black=new THREE.MeshStandardMaterial({color:0x070a09,roughness:1});
  const leather=new THREE.MeshStandardMaterial({color:0x222525,roughness:.71});
  const marker=new THREE.MeshStandardMaterial({color:0xe4d5b3, roughness:.4});
  const clothMap=clothTexture();clothMap.repeat.set(6,6);
  const cyberCloth=clothTexture([22,50,73]);cyberCloth.repeat.copy(clothMap.repeat);
  const neon=new THREE.Group();neon.name='Cyberpunk cabinet illumination';table.add(neon);
  const cyan=new THREE.MeshStandardMaterial({color:0x37dcef,emissive:0x06c4e7,emissiveIntensity:1.6,roughness:.3});
  const violet=new THREE.MeshStandardMaterial({color:0xe63dbd,emissive:0xa91b91,emissiveIntensity:1.6,roughness:.3});
  const glowCyan=new THREE.MeshBasicMaterial({color:0x38daf2});
  const glowViolet=new THREE.MeshBasicMaterial({color:0xeb5ac8});
  const felt=new THREE.Mesh(new THREE.ShapeGeometry(clothShape()),new THREE.MeshStandardMaterial({map:clothMap,roughness:.97,side:THREE.DoubleSide}));
  felt.rotation.x=-Math.PI/2; felt.receiveShadow=true; table.add(felt);
  // Solid cabinet sits below the visibly cut cloth, leaving room for the pocket wells.
  box(table,[LENGTH+.23,.16,WIDTH+.23],[0,-.185,0],darkWood);
  box(table,[LENGTH+.16,.05,WIDTH+.16],[0,-.295,0],wood);
  box(table,[LENGTH-.02,.065,WIDTH-.02],[0,-.075,0],darkWood);
  for (const rail of RAILS) {
    const length=rail.to-rail.from, along=(rail.from+rail.to)/2;
    const position=(out,y)=>rail.axis==='x'?[along,y,rail.edge+rail.sign*out]:[rail.edge+rail.sign*out,y,along];
    const dims=(depth,height)=>rail.axis==='x'?[length,height,depth]:[depth,height,length];
    box(table,dims(CUSHION_DEPTH,CUSHION_HEIGHT),position(CUSHION_DEPTH/2,CUSHION_HEIGHT/2),cushion);
    box(table,dims(.095,.105),position(.1025,.033),wood);
    box(table,dims(.009,.016),position(.1515,.041),trim);
    box(table,dims(.008,.008),position(.059,.088),darkWood);
    const stripMat=rail.sign>0?cyan:violet;
    const glowMat=rail.sign>0?glowCyan:glowViolet;
    box(neon,dims(.013,.012),position(.159,.055),stripMat);
    box(neon,dims(.006,.006),position(.158,-.22),glowMat);
    for(let j=1;j<=4;j++){
      const p=position(.163,-.15);p[rail.axis==='x'?0:2]=rail.from+length*j/5;
      const d=rail.axis==='x'?[.034,.025,.005]:[.005,.025,.034];
      box(neon,d,p,glowMat);
    }
    const count=rail.axis==='x'?3:2;
    for(let i=1;i<=count;i++) {
      const alongMark=rail.from+length*i/(count+1);
      const mark=new THREE.Mesh(new THREE.BoxGeometry(.015,.003,.015),marker);
      mark.rotation.y=Math.PI/4;
      mark.position.set(...(rail.axis==='x'?[alongMark,.087,rail.edge+rail.sign*.106]:[rail.edge+rail.sign*.106,.087,alongMark]));
      table.add(mark);
    }
  }
  for (const p of POCKETS) {
    const well = new THREE.Mesh(new THREE.CylinderGeometry(p.radius*.99,p.radius*.73,.07,40),black);
    well.position.set(p.x,-.04,p.z); table.add(well);
    const lip=new THREE.Mesh(new THREE.TorusGeometry(p.radius+.012,.012,10,40),leather);
    lip.rotation.x=-Math.PI/2;lip.position.set(p.x,.005,p.z);lip.castShadow=true;table.add(lip);
    const halo=new THREE.Mesh(new THREE.TorusGeometry(p.radius+.019,.0034,6,40),p.id<3?glowViolet:glowCyan);
    halo.rotation.x=-Math.PI/2;halo.position.set(p.x,.021,p.z);neon.add(halo);
  }
  for(const x of [-HALF_L+.23, HALF_L-.23]) for(const z of [-HALF_W+.14,HALF_W-.14]) {
    const leg=new THREE.Mesh(new THREE.CylinderGeometry(.065,.041,.58,8),wood);
    leg.position.set(x,-.54,z);leg.castShadow=true;table.add(leg);
    box(table,[.15,.075,.15],[x,-.28,z],darkWood);
    box(table,[.104,.035,.104],[x,-.835,z],darkWood);
  }
  // Head spot and understated table line.
  for(const x of [-HALF_L/2,.535]) {
    const spot=new THREE.Mesh(new THREE.CircleGeometry(.007,20),new THREE.MeshBasicMaterial({color:0xa4b19a,transparent:true,opacity:.62}));
    spot.rotation.x=-Math.PI/2;spot.position.set(x,.0015,0);table.add(spot);
  }
  table.userData.setTheme=(cyber, effects=true)=>{
    neon.visible=cyber;
    felt.material.map=cyber?cyberCloth:clothMap;felt.material.needsUpdate=true;
    wood.map=cyber?null:walnutMap;wood.color.setHex(cyber?0x172331:0xffffff);wood.roughness=cyber?.29:.36;wood.metalness=cyber?.48:.05;wood.needsUpdate=true;
    darkWood.color.setHex(cyber?0x0b1420:0x301e18);
    trim.color.setHex(cyber?0x345e78:0x9d7450);trim.metalness=cyber?.65:.12;
    cushion.color.setHex(cyber?0x213c5e:0x164e37);
    leather.color.setHex(cyber?0x25213c:0x222525);
    marker.color.setHex(cyber?0x9cbde5:0xe4d5b3);
    cyan.emissiveIntensity=violet.emissiveIntensity=effects?1.6:.65;
  };
  table.userData.setTheme(false);
  return table;
}
