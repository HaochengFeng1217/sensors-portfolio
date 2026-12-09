import { WebSocket } from 'ws';
import readline from 'node:readline';
const port = Number(process.argv[2] ?? 8765);
const ws = new WebSocket(`ws://127.0.0.1:${port}/motion-pool?role=simulator`);
let id = 0;
const send = data => { if(ws.readyState===WebSocket.OPEN)ws.send(JSON.stringify(data)); };
ws.on('open', () => { console.log('SIMULATION ONLY. Select Simulation / Debug in the game.'); send({type:'connection',connected:true}); });
ws.on('message', bytes => {try {const m=JSON.parse(bytes);if(m.type==='game_state')console.log(`${m.state} | shots ${m.shots} | reason ${m.reason??'state update'}`);}catch{}});
ws.on('error', err=>console.error(err.message));
const rl=readline.createInterface({input:process.stdin,output:process.stdout});
console.log('Commands: aim <deg> <power> [mm], ready, strike <deg> <power>, repeat <deg> <power>, calibration, disconnect, exit');
rl.on('line', text=>{
  const [command,a,b,c]=text.trim().split(/\s+/);
  if(command==='aim')send({type:'aim',angle_deg:Number(a),power:Number(b),pullback_mm:Number(c??80)});
  else if(command==='ready')send({type:'ready'});
  else if(command==='strike'||command==='repeat')send({type:'strike',shot_id:command==='strike'?++id:id,angle_deg:Number(a),power:Number(b)});
  else if(command==='calibration')send({type:'calibration'});
  else if(command==='disconnect')send({type:'connection',connected:false});
  else if(command==='exit'){ws.close();rl.close();}
});
rl.on('close',()=>ws.close());
