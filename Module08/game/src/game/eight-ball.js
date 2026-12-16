// Simplified local eight-ball rules, deliberately separate from physics.
// Break stays open; an eight on the break is re-spotted. No call-pocket or
// four-rail break requirement. After other fouls, position is retained.
export const GameTypes=Object.freeze({PRACTICE:'practice',VERSUS:'eight-ball'});
export const groupOf=n=>n>=1&&n<=7?'solids':n>=9&&n<=15?'stripes':null;
const otherGroup=group=>group==='solids'?'stripes':'solids';
const validName=(name,i)=>String(name??'').trim().slice(0,24)||`Player ${i+1}`;
const objects=balls=>balls.filter(n=>Number.isInteger(n)&&n>=1&&n<=15);

export function firstContactFoul(number, { breakShot, group, onEight }) {
  if (number === null) return 'Foul · no object ball contacted';
  if (breakShot) return null;
  if (onEight) return number===8 ? null : 'Foul · contact the 8-ball first';
  return number===8 || (group && groupOf(number)!==group) ? 'Foul · wrong first contact' : null;
}

export class EightBallMatch {
  constructor(names=['Player 1','Player 2']) { this.names=names.map(validName);this.reset(); }
  reset(){
    this.players=this.names.map(name=>({name,group:null,shots:0,fouls:0}));
    this.active=0;this.turn=1;this.breakPending=true;this.shot=null;this.last=null;this.winner=null;
  }
  rename(index,name){
    if(![0,1].includes(index))return false;
    this.names[index]=validName(name,index);this.players[index].name=this.names[index];return true;
  }
  begin(remaining,uid){
    if(this.shot||this.winner!==null)return false;
    const player=this.active, group=this.players[player].group;
    this.shot={uid,player,group,breakShot:this.breakPending,remaining:objects(remaining),
      onEight:group!==null&&!remaining.some(n=>groupOf(n)===group),first:null,pockets:[]};
    this.players[player].shots++;return true;
  }
  event(event){
    if(!this.shot)return;
    if(event.type==='cue_contact'&&this.shot.first===null&&Number.isInteger(event.number)&&event.number>=1&&event.number<=15)this.shot.first=event.number;
    if(event.type==='pocket'&&Number.isInteger(event.number)&&event.number>=0&&event.number<=15&&!this.shot.pockets.includes(event.number))this.shot.pockets.push(event.number);
  }
  complete(){
    const s=this.shot;if(!s)return null;this.shot=null;this.breakPending=false;
    const scratch=s.pockets.includes(0), eight=s.pockets.includes(8);
    const foul=scratch?'Scratch · cue ball pocketed':firstContactFoul(s.first,s);
    if(foul)this.players[s.player].fouls++;
    let assigned=null,keep=false,respotEight=false;
    if(eight&&!s.breakShot){
      this.winner=(!foul&&s.onEight&&s.first===8)?s.player:1-s.player;
    }else{
      respotEight=eight&&s.breakShot;
      const pocketedGroups=s.pockets.map(groupOf).filter(Boolean);
      if(!foul&&!s.breakShot&&!s.group&&pocketedGroups.length){
        assigned=pocketedGroups[0];this.players[s.player].group=assigned;
        this.players[1-s.player].group=otherGroup(assigned);
      }
      const group=this.players[s.player].group;
      keep=!foul&&(group?pocketedGroups.includes(group):pocketedGroups.length>0||respotEight);
      if(!keep){this.active=1-s.player;this.turn++;}
    }
    const message=this.winner!==null?
      (this.winner===s.player?'Legal 8-ball · match won':'Illegal 8-ball · match lost'):
      foul??(assigned?`Groups assigned · ${assigned}`:keep?'Legal pocket · continue':'No legal pocket · change player');
    this.last={uid:s.uid,player:s.player,firstContact:s.first,pockets:[...s.pockets],breakShot:s.breakShot,
      foul,assigned,keepTurn:keep,respotEight,winner:this.winner,active:this.active,message};
    return this.last;
  }
  firstContactTargets(remaining) {
    const group=this.players[this.active].group;
    if (!group || this.shot || this.winner!==null) return null;
    const balls=objects(remaining);
    const rule={ group, breakShot:this.breakPending, onEight:!balls.some(n=>groupOf(n)===group) };
    return balls.filter(n=>firstContactFoul(n,rule)===null);
  }
  snapshot(remaining){
    const left=objects(remaining);
    return {active:this.active,turn:this.turn,breakPending:this.breakPending,winner:this.winner,
      players:this.players.map(p=>{
        const count=p.group?left.filter(n=>groupOf(n)===p.group).length:null;
        return {...p,remaining:count,cleared:count===null?null:7-count,onEight:count===0};
      }),last:this.last?{...this.last,pockets:[...this.last.pockets]}:null,
      shotPlayer:this.shot?.player??null,firstContactTargets:this.firstContactTargets(left)};
  }
}
