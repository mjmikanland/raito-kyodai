import {drawMapFocus} from './map-focus.mjs?v=139';
import {PIRO,PIRO_START,piroPose} from './piro-route.mjs?v=132';
import {UGBEATS} from './ugbeats.mjs?v=140';
import {ugbeatsInReach,ugbeatsRecruit,followUgbeats} from './ugbeats-party.mjs?v=140';
import {kawakichiPose,KAWAKICHI_START} from './kawakichi-route.mjs?v=137';
import {kawakichiInReach,kawakichiRecruit,followKawakichi} from './kawakichi-party.mjs?v=140';
import {createSaveGuard} from './save-tab-guard.mjs?v=116';
import {cue,initPatrolAudio,refreshAudio,ambience} from './patrol-audio.mjs?v=113';
import {bindCollectionMenu} from './collection-menu.mjs?v=115';
import {kitchenTrial,spendSoupVeg} from './kitchen-soup.mjs?v=123';
import {FISH_SPOT,GRILL_SPOT,fishTrial,readFishLog,recordFish,grillFish,bindRiverFishing} from './river-fishing.mjs?v=112';
import {SOMEN_SPOT,SERVINGS,somenAvailable,somenTrial,bindSomen} from './somen.mjs?v=112';
import {SKY_SEED,SKY_CLIMB,skyStory,skyTrial,bindSky} from './sky-stage.mjs?v=112';
import {liveBandPreview} from './live-band.mjs?v=97';
import {LIVE_STAGE,LIVE_GENERATOR,LIVE_READY,liveOpen,liveReach,liveTrial,bindLiveGenerator} from './live-generator.mjs?v=132';
import {bindInlineHint,resetMissionSave,stageTwoTest} from './next-step.mjs';
import {PATROL_SAVE_KEY,isPlaytest,createPlayStorage,storageKey} from './playtest-save.mjs?v=143';
import {FARM,CROPS,RICE,CHANNEL,FIELD_BRIDGE,readFarm,cropReady,farmAt,harvestCrop,renewableOpen,fieldWaypoint,fieldExitWaypoint,riceHarvested,onigiriPending,cookOnigiri} from './farm.mjs?v=123';
import {RIVER,riverX,HYDRO,WIND,renewableAt,nextRenewable,initialRenewable,renewableNext,poweredRenewable,bindGeneration} from './renewables.mjs?v=66';
import {ORANGE_HOUSE,atOrangeHouse,readOrangeHouse,advanceOrangeHouse,bindOrangeHouse} from './orange-house.mjs?v=64';
import {deckPoint,skateStance} from './skate-stance.mjs?v=64';
import {CHEER_ANCHORS,POWER_BEAT,CHEER_DONE} from './roof-cheers.mjs?v=115';
import {ORANGE_TREE,ORANGE_PICK,ORANGE_NOTE,FIRST_BAMBOO_NOTE,orangeNearby} from './orange-cell.mjs?v=63';
import {bindOrangeLab} from './orange-lab.mjs?v=64';
import {LEFT_GUIDE,READY_GUIDE,newReunion,leftJoined,patrolReady,recruitLeft,leaveAfterReunion,patrolAge} from './first-reunion.mjs';
import {CENTRAL_SHOPS,ELECTRIC,BAKERY,CONVENIENCE,CAR_SHOP,SOLAR_PARK,shopAt,solarTarget,solarAdvance,sunriseWeather} from './solar-mission.mjs?v=115';
import {cupInReach,CUP_ACTION,CUP_REWARD} from './burger-litter.mjs';
import {bindStage3Lab,labTrial} from './stage3-lab.mjs?v=118';
import {bindUnderworld} from './underworld-ui.mjs?v=125';
import {BAKERY_JOB,BAKERY_DOOR,outdoorJobPoints,bakerySwitch,bindBakeryPower,bakeryTrial} from './bakery-power.mjs?v=101';
import {rematchUnlocked,rematchTrial} from './underworld.mjs?v=121';
import {SUBSTATION_JOB,handoffLine,otherSibling,bindPatrolEnding} from './patrol-ending.mjs?v=112';
import {ROPE,ropeEndAt,beginTightrope,tightropePose,tightropeStep} from './tightrope.mjs';
import {kissEnd,kissActive,createBakeryTreat,showKissBeam} from './kiss-hearts.mjs?v=117';
import {bindCentralShop,breadName} from './central-shops.mjs?v=117';
import {jimnyAt} from './outer-jimny.mjs?v=57';
import {visitorPoses,bakeryVisitors,walkersSheltered} from './town-visitors.mjs?v=115';
import {Ledger,KEY as COIN_KEY,readCollected} from './kakukaku-arcade/ledger.mjs?v=70';
import {visiblePathCoins} from './bamboo-coins.mjs?v=98';
import {transferStatus} from './transfer.mjs';
import {COURT,BALL,atCourt,newHoops,ballReady,pickupBall,resetBall,aimAtHoop,shootBall,hoopStep,yardSwipeX} from './yard-hoops.mjs?v=51';
import {HOME,atHome,homeOn,breakerAction} from './home-state.mjs';
import {bindHome} from './home.mjs?v=123';
import {ARCADE,nearArcade} from './arcade-location.mjs';
import {bindCranePort} from './crane-port.mjs?v=126';
import {emergencyStage,wireSwitchReady,wireDangerAt,WIRE_TIP,SAFE_SWITCH,WIRE_DANGER,SWITCH_FIRST,POWER_CUT,CLIMB_POLE,TIE_SPOT,ROPE_TASKS} from './wire-emergency.mjs?v=44';
import {PORCH_STOP,PORCH_ARROW,BULB_REACH,REPLACE_BULB} from './lab-porch.mjs?v=43';
import {bindBambooCircuit} from './bamboo-circuit.mjs?v=140';
import {BAMBOO,BAMBOO_ID,STALKS,bambooCutCount,bambooGrowth,bambooGuideMarker,bambooState,replayGrowth,touchesLine} from './bamboo.mjs?v=99';
import {SKATE,SKATE_JOB,skateAvailable,newSkate,skateStep} from './skate.mjs?v=65';
import {weatherAt,gridMode,hasPower,STORM_AT,SECOND_STRIKE_DELAY_MS,secondStorm,weatherMessage} from './weather.mjs?v=94';
import {createIntroRoom} from './lab-intro.mjs?v=136';
import {RESIDENTS,nearbyResident,residentPoses} from './residents.mjs?v=63';
import {characterNames as names,readParty,coreOrder,leaderAvailable,followParty,ORANGE_RIDER} from './party.mjs?v=141';
import {LAB_ID,MISSION_ORDER,missionNumber,requiredMission,atLab,labYardMove} from './patrol-sequence.mjs?v=64';
import {guideAngle} from './patrol-guide.mjs?v=138';
import {dragOrbit,smoothAngle} from './orbit.mjs?v=19';
import {heading,walkStep} from './walk.mjs?v=10';
import {stickVector,stickWalk} from './stick.mjs?v=50';
import {JOBS,freshJob,triggers,activate,phase,inWindow} from './patrol-jobs.mjs?v=101';
import {X,X_EAST,Z,ROADS_X,ROADS_Z,SPOTS,SCENERY,sceneryStyle,START,GARAGE,canStand,move,nearest,LAB_POWER_BOX} from './town-data.mjs?v=141';
import {world} from './town-world.mjs?v=142';
import {isoWorld} from './town-iso.mjs?v=142';
const $=s=>document.getElementById(s),key=PATROL_SAVE_KEY;
const kawakichiRecruitTest=isPlaytest(globalThis.location?.search)&&new URLSearchParams(location.search).get('scenario')==='kawakichi-recruit';
const kawakichiTest=kawakichiRecruitTest||isPlaytest(globalThis.location?.search)&&new URLSearchParams(location.search).get('scenario')==='kawakichi';
const testRun=isPlaytest(globalThis.location?.search),stateStorage=createPlayStorage(testRun,{resetKeys:[key,COIN_KEY]});
const piroTest=testRun&&new URLSearchParams(location.search).get('scenario')==='piro';
const ugbeatsBeforeHomeTest=testRun&&new URLSearchParams(location.search).get('scenario')==='ugbeats-before-home';
const ugbeatsTest=ugbeatsBeforeHomeTest||testRun&&new URLSearchParams(location.search).get('scenario')==='ugbeats';
if(testRun){
 const hint=$('playtestNotice');if(hint)hint.hidden=false;
 const link=$('playtestLink');if(link){link.href='./';link.textContent='いつもの セーブに もどる';}
}
let coinsCollected=new Set();try{coinsCollected=readCollected(stateStorage);}catch{}
const saveTabError=$('saveTabError'),saveTabText=$('saveTabText'),saveRuntimeError=$('saveRuntimeError');
const saveWords={
 busy:'ほかのタブで プレイ中です。あちらを閉じてから、もういちど スイッチを おしてね。',
 stale:'ほかのタブで セーブが更新されました。このページを 読みなおしてね。',
 unavailable:'このブラウザでは 記録を保存できません。ブラウザの保存設定を確認してね。'
};
const saveGuard=createSaveGuard({locks:navigator.locks,storage:stateStorage,key,test:testRun,onError(code){
 const banner=$('opening').open?saveTabError:saveRuntimeError;
 if(banner===saveTabError){saveTabText.textContent=saveWords[code];$('saveTabReload').hidden=code==='busy';}
 else banner.textContent=saveWords[code];
 banner.hidden=false;
}});
$('saveTabReload').onclick=()=>location.reload();
window.addEventListener('pagehide',e=>{if(e.persisted&&!testRun){saveGuard.release();}});
window.addEventListener('pageshow',e=>{if(e.persisted&&!testRun)location.reload();});
const read=()=>{try{return JSON.parse(stateStorage.getItem(key))||{}}catch{return {}}};
const reunion=newReunion(),introDone=()=>patrolReady(reunion);
const old=read(), done=new Set((Array.isArray(old.restored)?old.restored:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<SPOTS.length));
let bakeryBread=old.bakeryBread===true,fishLog=readFishLog(old.fishLog);
let returnedFromStage3=old.returnedFromStage3===true,bossDefeated=old.bossDefeated===true;
let somenBest=Math.min(SERVINGS,Math.max(0,Math.floor(Number(old.somenBest)||0)));
let skyProgress=skyStory(old.skyProgress,bossDefeated),skyGrowthAt=null;
const skyTarget=()=>skyProgress==='seed'?SKY_SEED:['born','cleared'].includes(skyProgress)?SKY_CLIMB:null;
const canRematch=()=>rematchUnlocked(returnedFromStage3,MISSION_ORDER.every(i=>done.has(i)));
// The archive keeps past clears; the bamboo is a recurring incident per game start.
let orangeUnlocked=old.orangeStoryUnlocked===true,pickedOrange=orangeUnlocked&&old.orangePicked===true,orangeHouseStage=pickedOrange?readOrangeHouse(old.orangeHouseStage):'locked';
let burgerCupPicked=old.burgerCupPicked===true,luckTimer;
let bambooRestoredThisRun=false,labRestoredThisRun=false,labMissionDone=false,labYardHeld=false,spareBulb=false,porchReplaced=false;
let replayAt=null,replayOut=false;
const replayGrowing=()=>replayAt!==null&&!replayOut;
const REPLAY_GROW='竹が のびているよ！';
let breakerTripped=false,homeManualOff=false;
const breakerRequired=()=>breakerTripped&&wireTask==='restored';
const BREAKER_GUIDE='じたくの ブレーカーを あげよう';
const homeSupply=()=>hasPower(grid,-1,HOME.bx);
const homePower=()=>homeOn(homeSupply(),breakerTripped||homeManualOff);
let strikeDue=null,secondOut=false,wireCut=false,wireStage='',wireTask='',ropeTime=0,wireLift=0;
const SECOND_NOTICE='かみなりが おちた！ まちの でんきが きえた！';
let livePowered=old.livePowered===true;
let daySince=null,solarStage=old.solarInstalled===true?'done':'wait',morningNotice=false;
const nextSolar=()=>solarTarget(solarStage);
let renewable=initialRenewable(solarStage,old.renewable),farm=readFarm(old.farm,poweredRenewable(renewable,'hydro'));
function beginSunnyDay(){
 daySince=last;solarStage=solarAdvance(solarStage,'day');morningNotice=true;
}
const secondPending=()=>strikeDue!==null&&wireTask!=='restored';
const fallen=()=>secondOut&&!['descend','descending','energize','restored'].includes(wireTask);
const onPole=()=>['climbing','lower','tie','lifting','repair','descend','descending'].includes(wireTask);
const taskReady=p=>{
 const task=ROPE_TASKS[wireTask];
 return !!task&&(task.point?dist(p,task.point)<=task.reach:wireTask!=='tie'||clock-ropeTime>=.85&&dist(buddy,TIE_SPOT)<.7);
};
const wireLive=()=>['partial','warning','switch'].includes(wireStage);
const wireScene=()=>wireStage==='partial'||wireStage==='warning';
const areaRestored=i=>i===BAMBOO_ID?bambooRestoredThisRun:i===LAB_ID&&labWorkRequired()?false:done.has(i);
const BAMBOO_GUIDE='竹を切って町に電気を届けよう';
const LAB_GUIDE='研究所の停電を直そう';
const LAB_ENTRY={x:-6.6,z:16,name:'研究所の 入口'},LAB_ENTRY_RANGE=3.5;
const required=()=>requiredMission(weather.phase==='night',bambooRestoredThisRun,labMissionDone&&porchReplaced);
const bambooRequired=()=>required()===BAMBOO_ID;
const labWorkRequired=()=>required()===LAB_ID;
const porchRequired=()=>labWorkRequired()&&labMissionDone&&!porchReplaced;
const labRequired=()=>labWorkRequired()&&!labMissionDone;
const episodeGuide=()=>bambooRequired()?BAMBOO_GUIDE:porchRequired()?REPLACE_BULB:breakerRequired()?BREAKER_GUIDE:LAB_GUIDE;
const replaceReady=p=>porchRequired()&&spareBulb&&dist(p,PORCH_STOP)<=BULB_REACH;
const missionAllowed=i=>introDone()&&!secondPending()&&(!replayGrowing()||i===BAMBOO_ID)&&!breakerRequired()&&(required()<0||i===required());
const labVisit=()=>!secondPending()&&!replayGrowing()&&(labRequired()||labMissionDone&&porchReplaced&&goal===LAB_ID);
const entryReady=p=>labRequired()&&labVisit()&&dist(p,LAB_ENTRY)<=LAB_ENTRY_RANGE;
const normalLabReady=p=>started&&introDone()&&!driving&&!skating&&!job&&required()<0&&!secondPending()&&!replayGrowing()&&dist(p,LAB_ENTRY)<=LAB_ENTRY_RANGE;
const restoredCount=()=>SPOTS.reduce((n,_,i)=>n+Number(areaRestored(i)),0);
const save=()=>saveGuard.write(JSON.stringify({restored:[...done],bakeryBread,fishLog,returnedFromStage3,bossDefeated,skyProgress,somenBest,hero:pendingLeader??hero,mikanJoined,ugbeatsJoined,kawakichiJoined,frogRider,pocketFuse,burgerCupPicked,orangePicked:pickedOrange,orangeStoryUnlocked:orangeUnlocked,orangeHouseStage,renewable,farm,livePowered,solarInstalled:solarStage==='done'}));
const partySave=readParty(old);let mikanJoined=partySave.joined,frogRider=partySave.rider;
let ugbeatsJoined=old.ugbeatsJoined===true;
const ugbeatsFollower={...UGBEATS};
let kawakichiJoined=old.kawakichiJoined===true;
const kawakichiFollower={...KAWAKICHI_START,yaw:0,phase:0,step:0,walking:false};
const workCar={...GARAGE,kind:'work'},solarCar={...SOLAR_PARK};
let player={...START},buddy={x:-1.7,z:21.5,yaw:0},car=workCar,driving=false,job=null,goal=-1,delay=0,clock=0,last=0,toastTimer=0,hero=0,happy=0;
let pendingLeader=testRun?null:partySave.hero;let extra={x:-.4,z:22,yaw:0},tail={x:1.8,z:22,yaw:0},talkTarget=null,skating=null,pocketFuse=old.pocketFuse===true;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const points=()=>job?.i===BAMBOO_ID&&replayGrowing()?[]:outdoorJobPoints(job,triggers(job));
function closestPoint(p){return points().reduce((a,b)=>!a||dist(p,b)<dist(p,a)?b:a,null);}
const ping=cue;
const keys=new Set();
const stickEl=$('touch'),thumb=stickEl.querySelector('.stick-knob');
let stick={x:0,y:0},stickId=null;
const viewTarget={yaw:0,pitch:0},viewNow={yaw:0,pitch:0};let viewDrag=null;
function resetView(){viewTarget.yaw=0;viewTarget.pitch=0;}
let visual,started=false,starting=false,neighbors=[],neighborClock=0,piroClock=0,visitorsSheltered=false;
let weather=weatherAt(0),grid='',lastPhase='',growth=0,finishedBamboo=null;
const calm=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function applyGrid(mode){
 if(!visual||mode===grid)return;grid=mode;
 for(let i=0;i<SPOTS.length;i++)visual.setPower(i,hasPower(mode,i,SPOTS[i].bx??SPOTS[i].x),0,areaRestored(i));
 if(homeRoom.open)home.sync();
}
function weatherFrame(now){
 if(!introDone()){
  $('weatherScene').dataset.phase='clouding';
  $('weatherNote').hidden=true;
  return;
 }
 const wasRain=weather.rain>.08, priorGrowth=growth;
 const age=patrolAge(reunion,now);weather=weatherAt(age,bambooRestoredThisRun);growth=replayAt===null?bambooGrowth(age):replayGrowth(now-replayAt);
 const replayContact=replayGrowing()&&touchesLine(growth);
 if(replayContact){replayOut=true;bambooRestoredThisRun=false;choose();}
 const strike=secondStorm(now,strikeDue),freshStrike=strike.out&&!secondOut;
 if(strike.out){secondOut=true;weather.dark=wireTask!=='restored'||replayOut;weather.rain=0;weather.flash=Math.max(weather.flash,strike.flash);}
 if(replayOut)weather.dark=true;
 weather=sunriseWeather(weather,daySince===null?null:Math.max(0,(now-daySince)/2100),replayOut||secondPending());
 const shelter=walkersSheltered(visitorsSheltered,weather);
 if(shelter!==visitorsSheltered){
  visitorsSheltered=shelter;setNeighbors(neighborClock);
  if(shelter&&talkTarget?.kind==='visitor'){$('residentTalk').close();talkTarget=null;}
  central.syncVisitors();
 }
 if(calm)weather.flash=weather.flash>0?Math.min(.26,weather.flash):0;
 const stage=emergencyStage(now,strikeDue,wireCut),stageChanged=stage!==wireStage;wireStage=stage;
 applyGrid(secondOut&&wireTask!=='restored'?(wireLive()?'east-only':'second-out'):gridMode(age,bambooRestoredThisRun,labRestoredThisRun));
 if(started){const wet=weather.rain>.08;if(wet!==wasRain)ping(wet?'rain_start':'rain_stop');if((priorGrowth<.12&&growth>=.12||priorGrowth<.55&&growth>=.55)&&!bambooRestoredThisRun)ping('bamboo_grow',{volume:.72});}
 if(replayContact){message('竹が でんせんに とどいた！ まちの でんきが きえた！',4200);ping('town_blackout');ui();}
 if(stageChanged&&wireStage==='partial'){if(hero>=2)takeLeader(0,true);resetInput();for(const id of ['bigMap','residentTalk','leaderPick'])if($(id).open)$(id).close();message('まちの はんぶんに でんきが もどったよ！',1950);ping('town_half_light');}
 if(stageChanged&&wireStage==='warning'){resetInput();message(WIRE_DANGER+' '+SWITCH_FIRST+'！',3050);ping('short_sparks');}
 if(stageChanged&&wireStage==='switch')resetInput();
 $('game').dataset.wireScene=wireStage;$('game').dataset.rope=wireTask;

 const layer=$('weatherScene');layer.dataset.phase=weather.phase;layer.dataset.strike=String(strike.flash>0);layer.dataset.dry=String(strike.out);
 if(freshStrike){
  breakerTripped=true;homeManualOff=false;resetBall(hoops);cancelJob();choose();resetInput();
  for(const id of ['bigMap','residentTalk','leaderPick','finish','craneRoom','homeRoom','centralShop'])if($(id).open)$(id).close();
  talkTarget=null;ping('lightning_strike');ping('breaker_off',{volume:.65});message(SECOND_NOTICE,2100);
 }
 if(stageChanged)ui();
 const style=layer.style;style.setProperty('--cloud',weather.cloud.toFixed(3));style.setProperty('--rain',weather.rain.toFixed(3));style.setProperty('--flash',weather.flash.toFixed(3));
 const note=$('weatherNote'),line=weatherMessage(weather.phase,age,secondOut,strike.rainNote);
 if(note.textContent!==line)note.textContent=line;
 note.hidden=!line;
 if(!secondOut&&lastPhase!==weather.phase){
  lastPhase=weather.phase;
  if(weather.phase==='night'){ping('town_blackout');choose();ui();}
 }
}
function actors(){return (leftJoined(reunion)?coreOrder(hero,mikanJoined):[0]).map((id,i)=>[id,(hero>=3?[buddy,extra,tail]:[player,buddy,extra])[i]]);}
const playable=id=>leaderAvailable(id,mikanJoined,ugbeatsJoined,kawakichiJoined);
const siblingOnly=()=>wireLive()||!!wireTask&&wireTask!=='restored';
function setNeighbors(t){
 const a=residentPoses(t);
 a[frogRider].hidden=true;a[0].riderColor=RESIDENTS[frogRider].color;
 if(mikanJoined&&leftJoined(reunion)){
  const p=actors().find(([id])=>id===2)[1];
  const ride=skating&&p===player?skateStance(skating):null,floor=ride?deckPoint(ride):null;
  Object.assign(a[0],{x:floor?.x??p.x,z:floor?.z??p.z,yaw:ride?Math.PI-ride.yaw:heading(p),hop:floor?.y??((p.lift||0)+(p.walking?Math.abs(Math.sin(t*11))*.095:0)),phase:t*11,walking:p.walking===true,hidden:driving,party:true,ride});

 }
 neighbors=[...a,...visitorPoses(t,visitorsSheltered)];
}
function guestTalkReady(p){
 return started&&!driving&&!job&&!skating&&!crossing&&!onPole()&&!taskReady(p)&&!entryReady(p)&&!replaceReady(p)&&!wireLive()&&!secondPending()&&!breakerRequired()&&!labWorkRequired();
}
function guestCandidate(p){
 if(!guestTalkReady(p))return null;
 const dj=!ugbeatsJoined&&ugbeatsInReach(p)?ugbeatsRecruit:null;
 const k=!kawakichiJoined&&kawakichiInReach(p,neighborClock)?kawakichiRecruit(neighborClock):null;
 if(dj&&k)return Math.hypot(p.x-dj.x,p.z-dj.z)<Math.hypot(p.x-k.x,p.z-k.z)?dj:k;
 return dj||k;
}
const isGuest=other=>['ugbeats','kawakichi'].includes(other?.kind);
function talkCandidate(p,near){
 const guest=guestCandidate(p);if(guest)return guest;
 if(!introDone()||driving||job||skating||onPole()||taskReady(p)||entryReady(p)||replaceReady(p))return null;
 const other=nearbyResident(p,neighbors);
 return other&&(other.kind==='mikan'||near.d>2.35||!weather.ready||!missionAllowed(near.i))?other:null;
}
setNeighbors(0);
const opening=$('opening'),nextDialog=$('nextStepDialog'),resetDialog=$('missionReset');
let restoreStory=null;
const cheerLayer=$('roofCheers'),cheerElements=[1,2,3].map(i=>$('roofCheer'+i));
let cheerFit={w:0,h:0,boxes:[]};
function placeCheer(project){
 const w=cheerLayer.clientWidth,h=cheerLayer.clientHeight;
 if(!w||!h)return;
 if(cheerFit.w!==w||cheerFit.h!==h||!cheerFit.boxes.length){
  cheerFit={w,h,boxes:cheerElements.map(e=>[e.offsetWidth,e.offsetHeight])};
 }
 CHEER_ANCHORS.forEach((p,i)=>{
  const e=cheerElements[i];if(!e)return;const [x,y]=project(p);
  const [bw,bh]=cheerFit.boxes[i],rim=12+bw/2;
  e.style.setProperty('--cheer-x',Math.round(Math.max(rim,Math.min(w-rim,x*w/100)))+'px');
  e.style.setProperty('--cheer-y',Math.round(Math.max(Math.max(h*.15,bh+18),Math.min(h*.83,y*h/100)))+'px');
 });
}
function beginRestoreStory(coin='',kind='bamboo'){
 resetInput();restoreStory={time:0,shot:'town',kind};$('game').dataset.restore='town';
 message(kind==='wire'?'まちに でんきが ついたよ！ じたくの ブレーカーを あげよう。'+coin:'まちに でんきが ついたよ！'+coin,5000);
}
function advanceRestoreStory(dt){
 if(!restoreStory)return;
 const story=restoreStory;story.time+=dt;
 if(story.shot==='town'&&story.time>=POWER_BEAT){
  story.shot='cheer';$('game').dataset.restore='cheer';if(cheerLayer)cheerLayer.hidden=false;
  $('toast').classList.remove('show');
 }
 if(story.shot==='cheer'&&story.time>=CHEER_DONE){
  if(cheerLayer)cheerLayer.hidden=true;
  if(story.kind==='bamboo'){
   story.shot='lab';$('game').dataset.restore='lab';message('あれ？研究所が消えているぞ',4800);
  }else if(!orangeUnlocked){
   orangeUnlocked=true;story.shot='orange';$('game').dataset.restore='orange';
   message('みかんの 木の まえに、みかんが おちているよ！',4350);
  }else{restoreStory=null;$('game').dataset.restore='';resetInput();ui();return;}
 }
 if(story.time>=CHEER_DONE+(story.kind==='bamboo'?2.75:3.50)){
  const orchard=story.shot==='orange';restoreStory=null;$('game').dataset.restore='';resetInput();if(orchard)save();ui();
 }
}
const labRoom=$('labIntro'),craneRoom=$('craneRoom'),openCrane=bindCranePort(craneRoom,testRun);
let visitWay=null,irrigationAt=null,showIrrigationOnClose=false;
const hoops=newHoops();
const homeRoom=$('homeRoom'),home=bindHome(homeRoom,{
 reunion:()=>reunion.stage,recruit:()=>recruitLeft(reunion),
 rainSeen:()=>introDone()&&patrolAge(reunion,last)>=STORM_AT,
 showBreaker:()=>breakerRequired()||wireTask==='restored',
 state:()=>({power:homePower(),supply:homeSupply(),tripped:breakerTripped||homeManualOff}),
 riceSnapshot:()=>({ready:riceHarvested(farm)&&leftJoined(reunion),count:farm.counts.rice||0}),
 makeOnigiri(){
  const next=cookOnigiri(farm,homePower());if(!next)return false;
  const before=farm;farm=next;if(save())return true;farm=before;return false;
 },
 soupSnapshot:()=>({ready:!!farm.since&&leftJoined(reunion),counts:farm.counts}),
 makeSoup(picks){const next=spendSoupVeg(farm,picks,homePower());if(!next)return false;farm=next;save();return true;},
 toggle(){const mission=breakerRequired(),r=breakerAction(homeSupply(),breakerTripped||homeManualOff);if(!r.changed)return false;breakerTripped=false;homeManualOff=r.tripped;if(mission)beginSunnyDay();choose();ui();return mission&&rewardCoin();},
 ping
});
const bakeryRoom=$('bakeryPowerRoom');
let bakeryReceipt=null;
const bakeryReady=p=>started&&weather.ready&&!driving&&!skating&&!crossing&&missionAllowed(BAKERY_JOB)&&(!job||job.i===BAKERY_JOB)&&dist(p,BAKERY_DOOR)<=BAKERY_DOOR.reach;
const openBakery=bindBakeryPower(bakeryRoom,{
 job:()=>bakeryReceipt||job,
 flip(id){
  const result=bakerySwitch(job,id,clock);
  if(result==='none')return false;
  if(result==='clear'){
   bakeryReceipt=job;job=null;done.add(BAKERY_JOB);bakeryBread=true;visual.setPower(BAKERY_JOB,true,0,true);save();
   happy=clock+4;rewardCoin();choose();ping('bread_light');ping('croissant');
  }else{if(!done.has(BAKERY_JOB))visual.setPower(BAKERY_JOB,true,id==='a'?1:2);ping('hit');}
  return true;
 }
});
bakeryRoom.addEventListener('close',()=>{bakeryReceipt=null;ui();});
let crossing=null;
const ropeNearby=p=>!driving&&!skating&&!job&&!onPole()&&energyUnlocked()?ropeEndAt(p):undefined;
function landRope(success,fall=false){
 const x=success?crossing.to:crossing.from;crossing=null;
 Object.assign(player,{x,z:ROPE.z,lift:0,walking:false});
 resetInput();ui();message(success?'わたりきったよ！':fall?'おっと！ もういちど あそべるよ。':'つなわたりを やめたよ。',2400);ping(success?'tightrope_clear':fall?'land':'back');
}
const skyRoom=$('skyStage'),openSky=bindSky(skyRoom,{
 advance(){skyProgress='born';skyGrowthAt=clock;save();message('切った 竹は、水車の そばで 流しそうめんに！',4600);},
 finish(){skyProgress='cleared';save();},ping
});
const riverFishRoom=$('riverFishRoom'),openRiverFish=bindRiverFishing(riverFishRoom,{
 log:()=>fishLog,catchOne(id,cm){const r=recordFish(fishLog,id,cm);if(!r)return false;const before=fishLog;fishLog=r;if(save())return true;fishLog=before;return false;},
 grillOne(id){const r=grillFish(fishLog,id);if(!r)return false;const before=fishLog;fishLog=r;if(save())return true;fishLog=before;return false;},ping,testRun,goTo(which){visitWay=which==='cook'?GRILL_SPOT:FISH_SPOT;resetInput();ui();message(which==='cook'?'つりばから 少し はなれた やきばへ。矢印を たどってね。':'矢印を たどって つりばへ。');}
});
bindCollectionMenu({dialog:$('collectionMenu'),buttons:[$('gameMenu'),$('openingMenu'),$('nextStepMenu')],storage:stateStorage,stop(){if(nextDialog.open)nextDialog.close();resetInput();},openFish:openRiverFish,fishDialog:riverFishRoom});
const fishActive=()=>energyUnlocked()&&daySince!==null;
const atRiverSpot=(p,spot)=>fishActive()&&canUseCentral()&&!crossing&&dist(p,spot)<=spot.reach;
const fishNear=p=>atRiverSpot(p,FISH_SPOT),grillNear=p=>atRiverSpot(p,GRILL_SPOT);
const skyReady=p=>started&&!driving&&!skating&&!crossing&&!job&&!onPole()&&skyTarget()&&dist(p,skyTarget())<=skyTarget().reach;
const somenRoom=$('somenRoom'),somenStream=$('somenStream'),openSomen=bindSomen(somenRoom,{best:()=>somenBest,saveBest(n){somenBest=n;save();},ping,onSky(){
 if(!somenAvailable(skyProgress))return;
 const x=SKY_CLIMB.x+1,z=SKY_CLIMB.z+1.4;
 if(canStand(x,z)){Object.assign(player,{x,z,walking:false,lift:0});Object.assign(buddy,{x:x+1.2,z:z+.85,walking:false});}
 resetInput();resetView();openSky(skyProgress,true);
}});
const somenReady=p=>started&&!driving&&!skating&&!crossing&&!job&&!onPole()&&somenAvailable(skyProgress)&&dist(p,SOMEN_SPOT)<=SOMEN_SPOT.reach;
const caveDialog=$('caveStage'),openCave=caveDialog?.querySelector?bindUnderworld(caveDialog,bindStage3Lab($('elecLab')),()=>{bossDefeated=true;skyProgress=skyStory(skyProgress,true);save();ping('clear');}):()=>{};
caveDialog?.addEventListener('close',()=>{if(caveDialog.returnValue==='boss-victory'){
 caveDialog.returnValue='';if(skyProgress==='seed'){skyGrowthAt=clock;message('鉄塔の 下で、ふしぎな 竹が のびている！',4200);}return;
 }if(caveDialog.returnValue!=='stage3-ufo')return;caveDialog.returnValue='';returnedFromStage3=true;save();message(canRematch()?'みかん町に ただいま！ 地図から 魔王に 再挑戦できるよ！':'みかん町に ただいま！ 町の 残りの 依頼を すませよう！',4200);ping('clear');});
const endingDialog=$('patrolEnding'),playEnding=endingDialog?.querySelector?bindPatrolEnding(endingDialog,ping,calm,openCave):()=>{};
const treat=createBakeryTreat();
let kissUntil=0;
function fireKiss(dialog){
 ping('heart_beam');
 dialog.addEventListener('close',()=>{
  kissUntil=kissEnd(performance.now());
  message('キュンキュン！ ふたりの あたまから １ぷんかん ハートが とぶよ！',4100);
 },{once:true});
}
const centralRoom=$('centralShop'),central=bindCentralShop(centralRoom,{
 phase:()=>solarStage==='done'||livePowered?solarStage:'wait',visiting:()=>bakeryVisitors(neighbors),treat,sheltered:()=>visitorsSheltered,onBuy(){ping('croissant');},onKiss:fireKiss,
 take(){
  if(!livePowered||solarStage!=='pickup'||!canUseCentral()||shopAt(player)!==ELECTRIC)return false;
  solarStage=solarAdvance(solarStage,'take');ping('pickup');return true;
 },
 install(){
  if(!livePowered||solarStage!=='carry'||!canUseCentral()||shopAt(player)!==CONVENIENCE)return false;
  solarStage=solarAdvance(solarStage,'install');renewable=initialRenewable(solarStage,renewable);save();ping('solar_place');
  message('ソーラー クリア！ つぎは 川の 水車へ。'+coinNotice(),3450);return true;
 }
});
homeRoom.addEventListener('close',()=>{
 if(leaveAfterReunion(reunion)){
  resetInput();buddy={x:HOME.x+1.25,z:HOME.z+.90,yaw:player.yaw};extra={x:HOME.x+1.4,z:HOME.z-1.50,yaw:player.yaw};
  visitWay=null;if(pendingLeader!==null){const id=pendingLeader;pendingLeader=null;if(playable(id))takeLeader(id,true);}choose();ui();message(READY_GUIDE+' これから ふたりで パトロール！',3500);ping('clear');
 }
 if(morningNotice){morningNotice=false;message('まちが ひるに なったよ！'+(!livePowered?' ブロリーズの ライブ会場へ いこう。':solarStage==='pickup'?' でんきやさんへ いこう。':''),3800);}
});
let liveBonus='';
const liveRoom=$('liveRoom'),openLive=liveRoom?.querySelector?bindLiveGenerator(liveRoom,{
 powered:()=>livePowered,sound:()=>ping('generator_start'),next:()=>[nextSolar()?'つぎは でんきやさんへ。':'',liveBonus].join('').trim(),
 complete(){if(livePowered)return;livePowered=true;visitWay=null;save();liveBonus=coinNotice();ping('generator_lit');}
}):()=>{};
const drawLivePreview=liveBandPreview(liveRoom);
liveRoom?.addEventListener('close',()=>{ui();if(livePowered&&nextSolar())message('つぎは ソーラーミッション！ でんきやさんへ。',3500);});
const orangeRoom=$('orangeLab'),orangeHouseRoom=$('orangeHouse');
const genRoom=$('generationLab'),openGeneration=genRoom?bindGeneration(genRoom,{powered:kind=>poweredRenewable(renewable,kind),complete(kind){
 const next=renewableNext(renewable,kind);
 if(next===renewable)return;
 renewable=next;if(kind==='hydro'){farm=readFarm(farm,true);visitWay=null;showIrrigationOnClose=true;}save();ping(kind==='hydro'?'waterwheel_start':'windmill_start');message((kind==='hydro'?'水車で でんきが ついた！ 川むこうの たんぼに 水が きたよ。':'風車で でんきが ついた！')+coinNotice(),4400);
}}):()=>{};
genRoom?.addEventListener('close',()=>{
 if(!showIrrigationOnClose)return;
 showIrrigationOnClose=false;irrigationAt=performance.now();
 message('水が きたよ！ はしを わたって、たんぼへ いこう。',4200);
});
const openOrange=orangeRoom?bindOrangeLab(orangeRoom,{onComplete(){
 const stage=advanceOrangeHouse(orangeHouseStage,'experiment');
 if(stage!==orangeHouseStage){
  orangeHouseStage=stage;save();ping('mikan_dynamo');
  $('orangeNote').textContent+=' つぎは、みかんの 木の おうちへ！';
 }
}}):()=>{};
const openOrangeHouse=orangeHouseRoom?bindOrangeHouse(orangeHouseRoom,{stage:()=>orangeHouseStage,complete(){
 const stage=advanceOrangeHouse(orangeHouseStage,'lamp');
 if(stage!==orangeHouseStage){orangeHouseStage=stage;save();ping('mikan_led');message('みかんの 木の おうちに あかりが ついた！',4300);}
}}):()=>{};
const room=createIntroRoom(labRoom,{
 solo:()=>!leftJoined(reunion),
 onClear(repair){
  if(repair){labRestoredThisRun=true;applyGrid('all-lit');}
  else if(!done.has(LAB_ID)){done.add(LAB_ID);save();choose();ui();}
  ping('clear');
 },
 onExperiment(){openBambooCircuit();},
 hasOrange:()=>pickedOrange,
 onOrange:openOrange,
 onPickup(){spareBulb=true;},
 onExit(repair,visiting){
  player={x:LAB_ENTRY.x,z:LAB_ENTRY.z,yaw:Math.PI/2};buddy={x:-6.7,z:17.9,yaw:Math.PI/2};extra={x:-5.2,z:18,yaw:Math.PI/2};
  const firstRepair=repair&&!labMissionDone;
  if(repair)labMissionDone=true;
  started=true;if(!visiting)applyGrid('all-lit');$('game').inert=false;resetInput();resetView();choose();ui();$('map').focus({preventScroll:true});
  if(!introDone())message(LEFT_GUIDE,2950);
  if(firstRepair)message('あれ？ 外の電球が切れているよ。'+REPLACE_BULB+'！');
 }
});
let transferBusy=false;
const labPortal=$('labTransfer'),homePortal=$('homeTransfer');
const blockedTransfer=()=>transferStatus({
 started,labPower:hasPower(grid,LAB_ID,SPOTS[LAB_ID].bx),homePower:homePower(),
 storyLock:!!(!introDone()||restoreStory||replayGrowing()||secondPending()||required()>=0||job)
});
function syncTransfer(){
 const ready=introDone(),tag=ready?'on':'off';
 labPortal.hidden=homePortal.hidden=!ready;
 labRoom.dataset.portals=homeRoom.dataset.portals=tag;
 const reason=blockedTransfer();
 for(const [button,canLeave] of [[labPortal,!labRoom.open||room.canDepart()],[homePortal,true]]){
  const note=reason||(!canLeave?'へやの ミッションを さきに おわらせよう。':'');
  if(button.title!==note)button.title=note;
  const state=String(!!note||transferBusy);
  if(button.getAttribute?.('aria-disabled')!==state)button.setAttribute('aria-disabled',state);
 }
}
function transfer(from){
 const origin=from==='lab'?labRoom:homeRoom,to=from==='lab'?homeRoom:labRoom;
 const words=from==='lab'?$('roomMessage'):$('homeStatus');
 if(!origin.open||transferBusy)return;
 const reason=blockedTransfer()||(from==='lab'&&!room.canDepart()?'へやの ミッションを さきに おわらせよう。':'');
 if(reason){words.textContent=reason;return;}
 transferBusy=true;origin.dataset.transit='depart';resetInput();ping('portal');syncTransfer();
 const arrive=()=>{
  const blocked=blockedTransfer();
  if(!origin.open||blocked){
   origin.dataset.transit='';transferBusy=false;
   if(origin.open)words.textContent=blocked;syncTransfer();return;
  }
  origin.dataset.transit='';
  if(from==='lab'){
   if(!room.depart()){transferBusy=false;syncTransfer();return;}
   player={x:HOME.x,z:HOME.z,yaw:-Math.PI/2};buddy={x:HOME.x+1.3,z:HOME.z+.9,yaw:-Math.PI/2};extra={x:HOME.x+1.4,z:HOME.z-1.5,yaw:-Math.PI/2};
   home.open(true);
  }else{
   homeRoom.close();
   player={x:LAB_ENTRY.x,z:LAB_ENTRY.z,yaw:Math.PI/2};buddy={x:-6.7,z:17.9,yaw:Math.PI/2};extra={x:-5.2,z:18,yaw:Math.PI/2};
   room.visit(true);
  }
  visitWay=null;resetInput();resetView();choose();ping('clear');
  to.dataset.transit='arrive';
  const unlock=()=>{to.dataset.transit='';transferBusy=false;ui();};
  if(calm)unlock();else setTimeout(unlock,470);
 };
 if(calm)arrive();else setTimeout(arrive,540);
}
labPortal.onclick=()=>transfer('lab');homePortal.onclick=()=>transfer('home');
$('labReenter').onclick=()=>{if(modal()||!normalLabReady(player))return;resetInput();player.walking=false;room.visit();ui();};
$('resetView').onclick=resetView;const modal=()=>transferBusy||!started||restoreStory!==null||wireScene()||labRoom.open||$('bigMap').open||$('finish').open||$('residentTalk').open||$('leaderPick').open||$('bambooCircuit').open||orangeRoom?.open||orangeHouseRoom?.open||genRoom?.open||liveRoom?.open||craneRoom.open||homeRoom.open||centralRoom.open||bakeryRoom.open||endingDialog?.open||caveDialog?.open||skyRoom.open||somenRoom.open||riverFishRoom.open||nextDialog?.open||resetDialog?.open;
const openBambooCircuit=bindBambooCircuit($('bambooCircuit'),{ping,calm,onDone(){room.experimentDone();}});
opening.addEventListener('cancel',e=>e.preventDefault());
$('startGame').onclick=async()=>{
 if(starting||started)return;
 starting=true;saveTabError.hidden=true;
 if(!await saveGuard.acquire()){starting=false;return;}ping('switch_on');$('startGame').setAttribute('aria-checked','true');$('startState').textContent='ON';
 const circuit=opening.querySelector('.start-circuit');
 circuit.classList.add('lit');ping('bulb_on',{volume:.78});circuit.setAttribute('aria-label','回路がつながり、ランプが点灯しました。');
 setTimeout(()=>{opening.close();resetInput();room.open();},
  1020);
};
for(const button of document.querySelectorAll('[data-restart-missions]')){
 button.hidden=testRun;
 button.onclick=()=>{if(starting&&!started||testRun)return;resetInput();$('missionResetError').hidden=true;resetDialog.showModal();};
}
$('missionResetCancel').onclick=()=>resetDialog.close();
$('missionResetConfirm').onclick=async()=>{
 if(testRun||!resetDialog.open)return;
 const button=$('missionResetConfirm');if(button.disabled)return;button.disabled=true;
 if(!await saveGuard.acquire(true)){resetDialog.close();button.disabled=false;return;}
 try{resetMissionSave(stateStorage,key);}catch{saveGuard.release();button.disabled=false;$('missionResetError').hidden=false;return;}
 location.reload();
};
opening.showModal();
function centerStick(){
 const id=stickId;stickId=null;stick={x:0,y:0};
 if(id!==null&&stickEl.hasPointerCapture(id))stickEl.releasePointerCapture(id);
 stickEl.classList.remove('engaged');thumb.style.removeProperty('translate');
}
function resetInput(){keys.clear();centerStick();viewDrag=null;}
const mapping={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
function active(a){return keys.has(a)}
function rewardCoin(){
 try{new Ledger(stateStorage).award();return true;}catch{return false;}
}
function pickupPathCoin(){
 if(!started||driving||skating||onPole())return;
 const coin=visiblePathCoins(reunion,coinsCollected).find(c=>Math.hypot(player.x-c.x,player.z-c.z)<=2.05);if(!coin)return;
 try{
  const wallet=new Ledger(stateStorage),picked=wallet.collect(coin.id);
  if(!wallet.state)return;
  coinsCollected=new Set(wallet.state.collected);
  if(picked){message('キャッチャーの コインを ひろった！ ＋1',1800);ping('coin_get');}
 }catch{}
}
window.addEventListener('storage',e=>{if(e.key===storageKey(COIN_KEY,testRun)||e.key===null){try{coinsCollected=readCollected(stateStorage);}catch{}}});
function coinNotice(){return rewardCoin()?'　コイン ＋1！':'';}
function message(s,duration=2150){const t=$('toast');t.textContent=s;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),duration);}
function actual(){return driving?car:player}
function nearbyCar(){
 const a=Math.hypot(player.x-workCar.x,player.z-workCar.z),b=Math.hypot(player.x-solarCar.x,player.z-solarCar.z);
 return Math.min(a,b)<6.5?(a<=b?workCar:solarCar):null;
}
function carNearby(){return !!nearbyCar();}
function showSkate(){return !!skating||skateAvailable({porchReplaced,storyBlocked:!introDone()||secondPending()||breakerRequired()||replayGrowing()||required()>=0,job:job?.i,completed:done.has(SKATE_JOB)});}
const skateGuide={x:SKATE.x,z:SKATE.z,name:'スケボー'};
const guidePoint=p=>{const pt=closestPoint(p);return pt?.skate&&showSkate()&&!skating?skateGuide:pt;};
function boardNearby(){return showSkate()&&Math.hypot(player.x-SKATE.x,player.z-SKATE.z)<3.9;}
function fuseVisible(){return showSkate()&&job?.i===SKATE_JOB&&!job.hits.has('fuse')&&!pocketFuse;}
function stopSkating(){if(!skating)return;player.lift=0;player.walking=false;skating=null;resetInput();}
function startSkating(){
 if(!boardNearby())return;if(hero>=3)takeLeader(0,true);resetInput();skating=newSkate();
 Object.assign(player,{x:skating.x,z:skating.z,yaw:Math.PI/2,lift:0,walkBack:false,stickHeading:undefined,walking:false});
 message('スケボーで そのまま ジャンプだ！');ping('skate_roll');
}
function gotFuse(){
 if(job?.i===SKATE_JOB&&!job.hits.has('fuse'))activate(job,JOBS[SKATE_JOB].points[0],clock);
 else pocketFuse=true;
 save();message('光のヒューズを ゲット！');ping('fuse_pick');
}
const minig=$('mini').getContext('2d'),overview=$('overview').getContext('2d');
function drawMap(g,large=false,fit=false){
 const p=actual(),w=g.canvas.width,h=g.canvas.height,b=Math.min(w/(X+X_EAST+8),h/(Z*2+8)),mid=(X_EAST-X)/2,x=u=>w/2+(u-mid)*b,y=v=>h/2+v*b;
 const paper=g.createLinearGradient(0,0,w*.7,h);paper.addColorStop(0,'#fff2d3');paper.addColorStop(1,'#e8d8aa');g.fillStyle=paper;g.fillRect(0,0,w,h);
 const roofs=['#c4887e','#8fab9a','#a397b0','#d3a873'];
 function rect(xx,zz,ww,dd,c){g.fillStyle=c;g.fillRect(x(xx-ww*.5),y(zz-dd*.5),ww*b,dd*b);}
 const rad=large?9:fit?7:4.8;
 rect(mid,0,X+X_EAST,Z*2,'#c9d0a1');
 for(const u of ROADS_X)rect(u,0,9.8,174,'#b59882');
 for(const v of ROADS_Z)rect(0,v,166,9.8,'#b59882');
 function roof(xx,zz,ww,dd,c){
  g.beginPath();g.roundRect(x(xx-ww*.5),y(zz-dd*.5),ww*b,dd*b,large?3:1);
  g.fillStyle=c;g.fill();g.strokeStyle='#795c58';g.lineWidth=large?1.5:.75;g.stroke();
  g.beginPath();g.moveTo(x(xx-ww*.44),y(zz));g.lineTo(x(xx+ww*.44),y(zz+.4));g.stroke();
 }
 SCENERY.forEach(d=>roof(d[0],d[1],d[2],d[3],roofs[sceneryStyle(d)%4]));
 rect(COURT.x,COURT.z,COURT.w,COURT.d,'#c89174');
 if(large||fit){const px=x(BALL.x),py=y(COURT.z),r=large?8:4;g.beginPath();g.arc(px,py,r,0,Math.PI*2);g.fillStyle='#e7a360';g.fill();g.lineWidth=1;g.strokeStyle='#78553e';g.stroke();g.beginPath();g.moveTo(px-r,py);g.lineTo(px+r,py);g.moveTo(px,py-r);g.lineTo(px,py+r);g.stroke();}
 roof(HOME.bx,HOME.bz,HOME.w,HOME.d,'#82a492');
 {const px=x(HOME.bx),py=y(HOME.bz),r=large?10:5.8;g.fillStyle=breakerRequired()?'#f4c979':'#a7ccae';g.strokeStyle='#496b60';g.lineWidth=large?1.6:1;g.beginPath();g.moveTo(px-r,py-r*.10);g.lineTo(px,py-r);g.lineTo(px+r,py-r*.10);g.lineTo(px+r*.72,py-r*.10);g.lineTo(px+r*.72,py+r*.65);g.lineTo(px-r*.72,py+r*.65);g.lineTo(px-r*.72,py-r*.10);g.closePath();g.fill();g.stroke();
 if(large){g.font='900 15px StoryHand,sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='#fff2db';g.strokeText(HOME.name,px,py+26);g.fillStyle='#496b60';g.fillText(HOME.name,px,py+26);}}
 roof(ARCADE.bx,ARCADE.bz,ARCADE.w,ARCADE.d,'#d28885');
 {const cx=x(ARCADE.bx),cy=y(ARCADE.bz),r=large?10:5.2;g.beginPath();g.arc(cx,cy,r,0,Math.PI*2);g.fillStyle='#df9aac';g.fill();g.strokeStyle='#69475b';g.lineWidth=large?1.6:1;g.stroke();g.beginPath();g.moveTo(cx-r*.44,cy-r*.26);g.lineTo(cx-r*.34,cy+r*.19);g.lineTo(cx,cy+r*.38);g.lineTo(cx+r*.34,cy+r*.19);g.lineTo(cx+r*.44,cy-r*.26);g.moveTo(cx,cy-r*.50);g.lineTo(cx,cy+r*.02);g.stroke();
 if(large){g.font='900 15px StoryHand,sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='#fff2db';g.strokeText(ARCADE.name,cx+24,cy+29);g.fillStyle='#69475b';g.fillText(ARCADE.name,cx+24,cy+29);}}
 SPOTS.forEach((s,i)=>{if(s.bx!==undefined)roof(s.bx,s.bz,s.w,s.d,roofs[(i+1)%4]);});
 g.strokeStyle='#647a53';g.lineWidth=large?2:1;g.beginPath();g.moveTo(x(BAMBOO.x),y(BAMBOO.z0));g.lineTo(x(BAMBOO.x),y(BAMBOO.z1));g.stroke();
 if(showSkate()){g.fillStyle='#a75d4e';g.fillRect(x(SKATE.x)-2,y(SKATE.z)-2,large?10:5,large?6:3);}
 g.strokeStyle='#887450';g.lineWidth=large?1.5:1;g.setLineDash(large?[6,4]:[3,2]);g.strokeRect(x(-X),y(-Z),(X+X_EAST)*b,Z*2*b);g.setLineDash([]);

 for(const loc of CENTRAL_SHOPS){
  const color='#'+loc.color.toString(16).padStart(6,'0');roof(loc.bx,loc.bz,loc.w,loc.d,color);
  if(large){const px=x(loc.bx),py=y(loc.bz)+(loc===ELECTRIC?-9:19);g.font='900 12px StoryHand,sans-serif';g.textAlign='center';g.textBaseline='middle';g.strokeStyle='#fff1d3';g.lineWidth=3;g.strokeText(loc.name,px,py);g.fillStyle='#594d42';g.fillText(loc.name,px,py);}
 }
 if(orangeUnlocked&&!pickedOrange){const px=x(ORANGE_TREE.x),py=y(ORANGE_TREE.z),r=large?5.1:3.1;g.beginPath();g.arc(px,py,r,0,Math.PI*2);g.fillStyle='#f4a354';g.fill();g.strokeStyle='#825743';g.stroke();
 if(large){g.font='900 12px StoryHand,sans-serif';g.textAlign='center';g.strokeStyle='#fff1d3';g.lineWidth=3;g.strokeText('みかんの 木',px-5,py-10);g.fillStyle='#725047';g.fillText('みかんの 木',px-5,py-10);}}
 const orchard=ORANGE_HOUSE;roof(orchard.bx,orchard.bz,orchard.w,orchard.d,orangeHouseStage==='lit'?'#eab252':'#d4a97d');
 if(large&&orangeHouseStage!=='locked'){const u=x(orchard.bx),v=y(orchard.bz)+18;g.font='900 12px StoryHand,sans-serif';g.textAlign='center';g.strokeStyle='#fff1d4';g.lineWidth=3;g.strokeText(orchard.name,u,v);g.fillStyle='#694d3d';g.fillText(orchard.name,u,v);}
 g.beginPath();for(let z=-81;z<=81;z+=3){const px=x(riverX(z)),py=y(z);z===-81?g.moveTo(px,py):g.lineTo(px,py);}g.strokeStyle='#70a8b5';g.lineWidth=Math.max(2,RIVER.half*2*b);g.stroke();for(const zz of RIVER.bridges){g.strokeStyle='#d2ae82';g.lineWidth=large?4:2;g.beginPath();g.moveTo(x(riverX(zz)-2.2),y(zz));g.lineTo(x(riverX(zz)+2.2),y(zz));g.stroke();}
 if(fishActive()){
  const px=x(FISH_SPOT.x),py=y(FISH_SPOT.z),r=large?7:4;
  g.beginPath();g.arc(px,py,r,0,Math.PI*2);g.fillStyle='#f6df9c';g.fill();g.strokeStyle='#54736b';g.lineWidth=1.4;g.stroke();
  if(large){const gx=x(GRILL_SPOT.x),gy=y(GRILL_SPOT.z);g.beginPath();g.roundRect(gx-4,gy-4,8,8,2);g.fillStyle='#d77d58';g.fill();g.strokeStyle='#865445';g.stroke();g.textAlign='right';g.font='900 12px StoryHand,sans-serif';g.lineWidth=3;g.strokeStyle='#fff1cc';g.fillStyle='#365f51';g.strokeText('つりば',px-9,py+15);g.fillText('つりば',px-9,py+15);g.fillStyle='#704335';g.strokeText('やきば',gx-7,gy-6);g.fillText('やきば',gx-7,gy-6);}
 }
 for(const c of CROPS)rect(c.x,c.z,c.w,c.d,c===RICE&&farm.since?'#89b8ba':'#b29769');
 if(farm.since)rect((CHANNEL.x0+CHANNEL.x1)/2,CHANNEL.z,CHANNEL.x1-CHANNEL.x0,1.2,'#7daeb6');
 if(large){
  const u=x(FARM.x),v=y(FARM.z)+21;g.font='900 12px StoryHand,sans-serif';g.textAlign='right';g.strokeStyle='#fff1d4';g.lineWidth=3;g.strokeText(FARM.name,u+10,v);g.fillStyle='#52634e';g.fillText(FARM.name,u+10,v);
 }
 for(const o of [HYDRO,WIND])if(large&&(renewable!=='locked'||o===HYDRO)){
  const u=x(o.x),v=y(o.z);g.beginPath();g.arc(u,v,4.5,0,Math.PI*2);g.fillStyle=poweredRenewable(renewable,o.id)?'#d9ed9c':'#8abec3';g.fill();g.strokeStyle='#4d6864';g.lineWidth=1.25;g.stroke();
  g.font='900 12px StoryHand,sans-serif';g.textAlign=o===HYDRO?'right':'left';g.fillStyle='#514b47';g.strokeStyle='#fff1ce';g.lineWidth=3;g.strokeText(o.name,u+(o===HYDRO?-8:8),v+3);g.fillText(o.name,u+(o===HYDRO?-8:8),v+3);
 }
 for(const c of visiblePathCoins(reunion,coinsCollected)){
  const cx=x(c.x),cy=y(c.z),r=large?6:2.6;
  g.beginPath();g.arc(cx,cy,r,0,Math.PI*2);g.fillStyle='#ffd67b';g.fill();g.strokeStyle='#8b532b';g.lineWidth=large?1.35:.8;g.stroke();
 }
 SPOTS.forEach((s,i)=>{const mark=i===0?LAB_POWER_BOX:s;g.beginPath();g.fillStyle=!missionAllowed(i)&&i!==0?'#b1ad9e':areaRestored(i)?'#bdde95':'#ffda85';g.arc(x(mark.x),y(mark.z),i===goal?rad*1.25:rad,0,Math.PI*2);g.fill();g.strokeStyle='#65513b';g.lineWidth=large?1.5:1;g.stroke();if(large||fit){g.font='bold '+(large?14:11)+'px StoryHand,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#46352d';g.fillText(missionNumber(i),x(mark.x),y(mark.z)+.4);}});
 for(const pt of points()){const px=x(pt.x),py=y(pt.z),r=large?7:3.3;g.fillStyle='#447884';g.beginPath();g.moveTo(px,py-r);g.lineTo(px+r,py);g.lineTo(px,py+r);g.lineTo(px-r,py);g.closePath();g.fill();}
 if(daySince!==null){
  const u=x(LIVE_GENERATOR.x),v=y(LIVE_GENERATOR.z);
  rect(LIVE_STAGE.x,LIVE_STAGE.z,LIVE_STAGE.w,LIVE_STAGE.d,livePowered?'#df797c':'#886589');
  g.font='900 '+(large?14:9)+'px StoryHand,sans-serif';g.textAlign='center';g.strokeStyle='#fff0d5';g.lineWidth=3;
  g.strokeText(large?'ライブ会場':'♪',u,v);g.fillStyle='#78426c';g.fillText(large?'ライブ会場':'♪',u,v);
 }
 if(large&&started&&!ugbeatsJoined){
  const u=x(UGBEATS.x),v=y(UGBEATS.z);
  g.beginPath();g.arc(u,v,3.5,0,Math.PI*2);g.fillStyle='#276797';g.fill();g.strokeStyle='#fff1d3';g.lineWidth=1.4;g.stroke();
  g.font='900 11px StoryHand,sans-serif';g.textAlign='right';g.strokeStyle='#fff1d3';g.lineWidth=3;
  g.strokeText(UGBEATS.name,u-6,v-6);g.fillStyle='#233e57';g.fillText(UGBEATS.name,u-6,v-6);
 }
 for(const parked of [workCar,solarCar])if(!driving||parked!==car){g.fillStyle=parked.kind==='solar'?'#e3ac4e':'#39614c';g.fillRect(x(parked.x)-3,y(parked.z)-3,6,6);}
 const npcCar=jimnyAt(neighborClock);
 {g.save();g.translate(x(npcCar.x),y(npcCar.z));g.rotate(npcCar.yaw);g.fillStyle='#eab96a';g.strokeStyle='#664e46';const k=large?5.8:3.0;g.beginPath();g.roundRect(-k*.65,-k,k*1.30,2*k,k*.32);g.fill();g.stroke();g.restore();
 if(large){const px=x(npcCar.x),py=y(npcCar.z)-11;g.font='900 11px StoryHand,sans-serif';g.textAlign='center';g.strokeStyle='#fff1d3';g.lineWidth=3;g.strokeText('ジムニー',px,py);g.fillStyle='#69503b';g.fillText('ジムニー',px,py);}}

 if(large&&started){
  const npc=piroPose(piroClock),px=x(npc.x),py=y(npc.z);
  g.beginPath();g.arc(px,py,3.4,0,Math.PI*2);g.fillStyle='#80609d';g.fill();g.strokeStyle='#fff3dc';g.lineWidth=1.4;g.stroke();
  g.font='900 11px StoryHand,sans-serif';g.textAlign='center';g.lineWidth=3;
  g.strokeText(PIRO.name,px,py-8);g.fillStyle='#443753';g.fillText(PIRO.name,px,py-8);
 }
 if(large&&started&&(!kawakichiJoined||!driving&&!skating&&!crossing&&!onPole()&&!wireLive())){
  const npc=kawakichiJoined?(hero===4?player:kawakichiFollower):kawakichiPose(neighborClock),px=x(npc.x),py=y(npc.z);
  g.beginPath();g.arc(px,py,3.4,0,Math.PI*2);g.fillStyle='#8d627c';g.fill();g.strokeStyle='#ffedd5';g.lineWidth=1.4;g.stroke();
  g.font='900 11px StoryHand,sans-serif';g.textAlign='center';g.strokeStyle='#fff1d3';g.lineWidth=3;
  g.strokeText('かわきち',px,py-8);g.fillStyle='#523d39';g.fillText('かわきち',px,py-8);
 }
 const guide=activeGuide(p),target=guide?.to;
 const mission=target&&Number.isFinite(target.x)&&Number.isFinite(target.z)?{x:x(target.x),y:y(target.z)}:null;
 drawMapFocus(g,{current:{x:x(p.x),y:y(p.z)},mission,yaw:driving?p.yaw:heading(p),large,fit,time:performance.now()/1000,reduced:globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false});
 if(large){g.canvas.dataset.missionMark=target?.name??'';g.canvas.dataset.currentMark='true';}

 g.font='bold '+(large?18:11)+'px StoryHand,sans-serif';g.fillStyle='#69503b';g.textAlign='left';g.fillText('N',large?14:5,large?24:14);
}
try{await document.fonts.load('900 18px StoryHand','らいと研究所');}catch{}
let iso=false,mainCanvas=$('city');
function fallback(){
 iso=true;
 mainCanvas.classList.add('fallback');
 visual=isoWorld(mainCanvas,done);
 mainCanvas.setAttribute('aria-label','みかん町の立体俯瞰画面');
}
try{visual=world(mainCanvas);}
catch{
 const c=mainCanvas.cloneNode(false);mainCanvas.replaceWith(c);mainCanvas=c;fallback();
}
mainCanvas.addEventListener('pointerdown',e=>{
 if(modal()||e.button!==0||viewDrag)return;
 e.preventDefault();mainCanvas.setPointerCapture(e.pointerId);
 viewDrag={id:e.pointerId,x:e.clientX,y:e.clientY,total:0,inCourt:!driving&&!skating&&atCourt(player,1.05)};
});
mainCanvas.addEventListener('pointermove',e=>{
 if(viewDrag?.id!==e.pointerId)return;
 const dx=e.clientX-viewDrag.x,dy=e.clientY-viewDrag.y;
 viewDrag.total+=Math.abs(dx)+Math.abs(dy);
 viewDrag.x=e.clientX;viewDrag.y=e.clientY;if(viewDrag.total>4)dragOrbit(viewTarget,yardSwipeX(dx,viewDrag.inCourt),dy);
});
for(const event of ['pointerup','pointercancel','lostpointercapture'])mainCanvas.addEventListener(event,e=>{if(viewDrag?.id===e.pointerId)viewDrag=null;});
mainCanvas.addEventListener('dblclick',resetView);
applyGrid(started?gridMode(0):'all-lit');
function choose(){if(!introDone()||secondPending()||breakerRequired()){goal=-1;return;}if(job||replayGrowing()){goal=job?.i??BAMBOO_ID;return;}if(required()>=0){goal=required();return;}const p=actual();let best=Infinity;goal=-1;SPOTS.forEach((s,i)=>{const d=Math.hypot(p.x-s.x,p.z-s.z);if(!areaRestored(i)&&d<best){goal=i;best=d;}});}
choose();
const sectors=['前','右前','右','右後ろ','後ろ','左後ろ','左','左前'];
const sector=a=>sectors[(Math.round(a/(Math.PI/4))+16)%8];
function bearing(s,p){return sector(Math.atan2(s.x-p.x,p.z-s.z)-p.yaw);}
const arcadeReady=p=>started&&introDone()&&!driving&&!skating&&!job&&!onPole()&&!secondPending()&&nearArcade(p);
const homeReady=p=>started&&!driving&&!skating&&!job&&!onPole()&&!secondPending()&&atHome(p);
const hoopAvailable=()=>started&&introDone()&&!driving&&!skating&&!job&&!onPole()&&!secondPending()&&!breakerRequired();
function hoopLocal(p){return hoopAvailable()&&atCourt(p,1.05);}
const canUseCentral=()=>started&&introDone()&&!driving&&!skating&&!onPole()&&!job&&!secondPending()&&!breakerRequired();
const orangeReady=p=>started&&introDone()&&orangeUnlocked&&!pickedOrange&&!driving&&!skating&&!onPole()&&!wireLive()&&!secondPending()&&orangeNearby(p);
const orchardHouseReady=p=>started&&introDone()&&orangeHouseStage!=='locked'&&!driving&&!skating&&!onPole()&&!job&&!secondPending()&&atOrangeHouse(p);
const energyUnlocked=()=>renewableOpen({started,reunited:introDone(),lineRestored:wireTask==='restored',storyBlocked:!!(restoreStory||secondPending()||breakerRequired()||replayGrowing()||required()>=0)});
const livePending=()=>liveOpen({energy:energyUnlocked(),day:daySince!==null,done:livePowered});
const liveAt=p=>energyUnlocked()&&canUseCentral()&&(livePowered||livePending())&&liveReach(p);
const farmFocus=()=>poweredRenewable(renewable,'hydro')&&!riceHarvested(farm)?RICE:null;
const mealGuide=()=>onigiriPending(farm)&&energyUnlocked()&&canUseCentral();
const renewableTarget=()=>livePending()?LIVE_GENERATOR:energyUnlocked()&&livePowered?nextSolar()||farmFocus()||nextRenewable(renewable):null;
const generatingAt=p=>energyUnlocked()&&livePowered&&canUseCentral()?renewableAt(renewable,p):null;
const cropAt=p=>farm.since&&energyUnlocked()&&canUseCentral()?farmAt(p):null;
const cupReady=p=>started&&introDone()&&!driving&&!skating&&!crossing&&!onPole()&&!job&&!wireLive()&&!labWorkRequired()&&!breakerRequired()&&cupInReach(p,burgerCupPicked);
const activeShop=p=>canUseCentral()?shopAt(p):null;
$('centralExtra').onclick=()=>{if(modal()||activeShop(player)!==CONVENIENCE||solarStage==='wait')return;resetInput();central.open('roof');ui();};
function activeGuide(p){
 if(started&&!introDone()){const range=dist(p,HOME);return {to:HOME,name:'れふとが いる じたく',range,arrived:range<=HOME.reach};}
 const task=ROPE_TASKS[wireTask];
 if(started&&task?.point)return {to:task.point,name:task.point.name,range:dist(p,task.point),arrived:taskReady(p)};
 if(started&&wireStage==='switch'){
  return {to:SAFE_SWITCH,name:SAFE_SWITCH.name,range:dist(p,SAFE_SWITCH),arrived:wireSwitchReady(p)};
 }
 if(secondPending())return null;
 const i=replayGrowing()?BAMBOO_ID:labVisit()?LAB_ID:required();
 if(!started)return null;
 if((visitWay===FISH_SPOT||visitWay===GRILL_SPOT)&&!job&&i<0&&fishActive()){
  const bridge=[...RIVER.bridges].sort((a,b)=>Math.abs(p.z-a)-Math.abs(p.z-b))[0];
  const exit=p.x>riverX(p.z);
  const entry=Math.abs(p.z-bridge)>1.0;
  const to=exit?{x:riverX(bridge)+(entry?1:-1)*(RIVER.half+1.12),z:bridge,reach:.65,name:'橋を わたって 川べへ'}:visitWay;
  const range=dist(p,to);return {to,name:to.name,range,arrived:range<=to.reach};
 }
 const bambooSky=skyTarget();
 if(bambooSky&&!job&&i<0&&skyProgress!=='cleared'){const range=dist(p,bambooSky);return {to:bambooSky,name:bambooSky.name,range,arrived:range<=bambooSky.reach};}
 if(job?.i===BAKERY_JOB){const range=dist(p,BAKERY_DOOR);return {to:BAKERY_DOOR,name:BAKERY_DOOR.name,range,arrived:range<=BAKERY_DOOR.reach};}
 if(i<0&&livePending()&&!job){
  const range=dist(p,LIVE_GENERATOR);return {to:LIVE_GENERATOR,name:LIVE_GENERATOR.name,range,arrived:liveReach(p)};
 }
 if(orangeHouseStage==='ready'&&renewableTarget()!==RICE&&!mealGuide()&&!secondPending()&&!job&&(i<0||!weather.ready)){
  const range=dist(p,ORANGE_HOUSE);return {to:ORANGE_HOUSE,name:ORANGE_HOUSE.name,range,arrived:range<=ORANGE_HOUSE.reach};
 }
 if(i<0&&renewableTarget()!==RICE&&!mealGuide()&&orangeUnlocked&&!pickedOrange&&!job&&!secondPending()&&dist(p,ORANGE_PICK)<21){
  const range=dist(p,ORANGE_PICK);return {to:ORANGE_PICK,name:'おちた みかん',range,arrived:range<=ORANGE_PICK.reach};
 }
 const visit=breakerRequired()?HOME:visitWay||(mealGuide()?HOME:renewableTarget());
 if(i<0){
  if(!visit||job)return null;
  const to=visit===RICE?fieldWaypoint(p,visit):visit===HOME?fieldExitWaypoint(p,visit):visit,range=dist(p,to);
  return {to,name:to===RICE?FARM.name:to.name,range,arrived:range<=to.reach};
 }
 const next=job?.i===i?guidePoint(p):null,to=porchRequired()?PORCH_STOP:i===LAB_ID?LAB_ENTRY:next||SPOTS[i];
 const range=dist(p,to);
 return {to,marker:porchRequired()?{...PORCH_ARROW,stop:to}:i===BAMBOO_ID?bambooGuideMarker(to):to,name:to.name,range,arrived:range<=(porchRequired()?BULB_REACH:i===LAB_ID?LAB_ENTRY_RANGE:next?3.5:5.5)};

}
function nextTownStep(){
 const p=actual(),point=closestPoint(p),guide=activeGuide(p),wire=ROPE_TASKS[wireTask];
 let line,route=guide;
 if(!introDone())line=homeReady(p)?'「じたくに はいる」を押して、れふとを仲間にしよう。':'研究所の南にある、緑の屋根のじたくへ。左下のスティックで移動して、れふとを迎えに行こう。';
 else if(wireStage==='switch')line='切れた電線には近づかず、矢印の先の安全スイッチへ。「スイッチを きる」を押そう。';
 else if(wire)line=wire.text+'。「'+wire.button+'」を押そう。';
 else if(onPole()||secondPending())line='いまの演出が終わるまで、少し待とう。次の操作が出るよ。';
 else if(replayGrowing())line='竹が伸びるまで待とう。電線に届くと、もう一度ミッションが始まるよ。';
 else if(porchRequired())line='研究所の外のランプへ。近づいて「電球を交換する」を押そう。';
 else if(labRequired())line='研究所の入口へ。近づいて「研究所に 入る」を押そう。';
 else if(breakerRequired())line='緑の屋根のじたくに入り、左の壁のブレーカーを上げよう。';
 else if(job?.i===BAKERY_JOB)line='パン屋の とびらから 入って、部屋の ふたつの スイッチを つけよう。';
 else if(job&&point){
  const to=guidePoint(p)||point,range=dist(p,to);route={to,name:to.name||point.name,range,arrived:range<=3.5};
  if(point.skate)line=skating?'スケボーでジャンプ台を上って、空中のヒューズを取ろう。':'矢印の先のスケボーに乗り、ジャンプ台の先のヒューズを取ろう。';
  else if(point.kind==='tool')line='竹やぶでノコギリのそばまで行き、「拾う」を押そう。';
  else if(point.kind==='cut')line=point.name+'に近づいて「竹を切る」を押そう。全部で5本だよ。';
  else if(point.kind==='restore')line='竹を5本切ったよ。矢印の先の復旧スイッチへ進み、「復旧する」を押そう。';
  else if(point.kind==='pulse')line='灯台のスイッチに近づき、メーターが緑に入ったら押そう。';
  else line=point.name+'に近づいて、右下のアクションボタンを押そう。';
 }
 else if(bambooRequired())line='南の竹やぶへ。電柱のそばで「依頼を受ける」を押そう。';
 else if(route?.to===ORANGE_PICK)line='みかんの木の前へ。「みかんを ひろう」を押そう。';
 else if(route?.to===ORANGE_HOUSE)line='みかんの木のおうちに入り、大きなみかんでランプをつけよう。';
 else if(fishNear(p)&&!mealGuide()&&renewableTarget()!==RICE||route?.to===FISH_SPOT)line='水車の そばの つりばへ。ウキが しずんだら さおを ひこう。';
 else if(somenReady(p)&&!mealGuide()&&renewableTarget()!==RICE)line='切った 竹を 使って、流しそうめんで あそぼう。麺が 金色の まるに きたら すくってね。';
 else if(route?.to===SKY_SEED)line='鉄塔の 下で ひかる竹へ。矢印を たどって、「ひかる竹を しらべる」を 押そう。';
 else if(route?.to===SKY_CLIMB)line='電線から はなれた 大きな竹へ。「天空へ のぼる」を 押そう。';
 else if(route?.to===LIVE_GENERATOR)line='町の西の ライブ会場へ。発電機の そばで「はつでんきを しらべる」を 押そう。';
 else if(route?.to===ELECTRIC)line='でんきやさんに入り、ソーラーパネルを受け取ろう。';
 else if(route?.to===CONVENIENCE)line='コンビニへ。「屋根を みる」からパネルを置こう。';
 else if(mealGuide()&&!visitWay&&route&&(route.to===HOME||route.to.z===FIELD_BRIDGE))line=homeReady(p)?'じたくに はいって「おこめを たく」を おそう。':'おこめを もって じたくへ。ふたりで おにぎりを つくろう！';
 else if(route?.to===HYDRO||route?.to===WIND)line=route.name+'に近づき、右下の「しらべる」ボタンを押そう。';
 else if(renewableTarget()===RICE&&!visitWay)line=route?.to===RICE?'たんぼで「おこめを とる」を おそう。':'はしを わたって、川むこうの たんぼへ。おこめを とろう。';
 else if(route)line=route.name+'へ向かおう。地図で現在地と行き先も確認できるよ。';
 else if(!weather.ready)line='左下のスティックで町を歩いてみよう。停電が起きると最初の修理先が表示されるよ。';
 else if(canRematch())line='街の地図を開いて「魔王に 再挑戦」を押そう。';
 else if(returnedFromStage3&&goal>=0)line='魔王に 再挑戦するには、町の 残りの 依頼を すませよう。次は '+SPOTS[goal].name+' だよ。';
 else if(done.has(SUBSTATION_JOB))line='地下を探検するなら、「街の地図」を開いて「ステージ2：地下へ」を押そう。';
 else if(goal>=0&&goal!==LAB_ID){
  const to=SPOTS[goal],range=dist(p,to);route={to,name:to.name,range,arrived:range<=5.5};
  line=to.name+'へ行き、近づいて「依頼を受ける」を押そう。';
 }else line='右上の「街の地図」を開いて、行きたい場所を選ぼう。町の中は左下のスティックで移動できるよ。';
 if(route?.arrived&&driving)line='車から降りよう。'+line;
 return {line,direction:route?(route.arrived?route.name+'は 目の前！':route.name+'まで：'+sector(guideAngle(p,route.to,viewNow.yaw,iso))+'に 約'+Math.round(route.range)+' m'):'',map:!onPole()};
}
$('nextStep').onclick=()=>{
 if(modal())return;
 resetInput();const step=nextTownStep(),d=$('nextStepDirection');
 $('nextStepText').textContent=step.line;d.textContent=step.direction;d.hidden=!step.direction;
 $('nextStepMap').hidden=!step.map;nextDialog.showModal();
};
$('nextStepClose').onclick=()=>nextDialog.close();
$('nextStepMap').onclick=()=>{nextDialog.close();mapOpen();};
bindInlineHint(homeRoom,'homeNextStep',()=>reunion.stage==='waiting'?'「れふとを なかまにする」を押そう。':reunion.stage==='joined'?'れふとが仲間になったよ。「まちへ もどる」を押して、二人で外に出よう。':breakerRequired()?'左の壁のブレーカーを上げよう。':'パトロールに戻るなら「まちへ もどる」を押そう。');
function drawPatrolGuide(p,guide){
 const el=$('bambooDirection');
 if(!guide||modal()||crossing||ropeNearby(p)!==undefined&&!generatingAt(p)){el.hidden=true;return;}
 el.hidden=false;
 el.dataset.arrived=String(guide.arrived);
 const angle=guideAngle(p,guide.to,viewNow.yaw,iso);
 if(!guide.arrived)el.style.setProperty('--heading',angle+'rad');
 const route=guide.name+' ・ '+(guide.arrived?(driving&&(porchRequired()||labVisit()||wireLive()||guide.to===HOME||guide.to===ARCADE||guide.to===BALL||guide.to===HYDRO||guide.to===WIND||guide.to===LIVE_GENERATOR||CENTRAL_SHOPS.includes(guide.to))?'車を降りよう':'目の前'):sector(angle)+'に '+Math.round(guide.range)+' m');
 if($('route').textContent!==route)$('route').textContent=route;
}
function ui(){
 const p=actual(),near=nearest(p),ok=near.d<=5.5,pt=closestPoint(p);
 const shop=activeShop(p),basket=hoopLocal(p),take=basket&&ballReady(hoops,p),held=basket&&hoops.mode==='carry',waiting=basket&&['flight','bounce'].includes(hoops.mode);
 const arcade=arcadeReady(p),house=homeReady(p),enter=weather.ready&&!driving&&!skating&&!job&&entryReady(p),replace=!driving&&!skating&&replaceReady(p);
 const repair=weather.ready&&!driving&&!skating&&(pt?!pt.skate&&dist(p,pt)<=3.5:!job&&ok&&near.i!==LAB_ID&&missionAllowed(near.i)),neighbor=talkCandidate(p,near);
 const isolate=wireStage==='switch'&&!driving&&!skating&&wireSwitchReady(p);
 const operate=!driving&&!skating&&taskReady(p);
 const fruit=orangeReady(p),orchardHouse=orchardHouseReady(p),gen=generatingAt(p),crop=cropAt(p),ripe=!!crop&&cropReady(farm,crop.id,Date.now());
 const ropeReady=ropeNearby(p)!==undefined;
 const litter=cupReady(p)&&!modal(),live=liveAt(p);
 const bakeryEntry=bakeryReady(p);
 const skyEntry=skyReady(p),somenEntry=somenReady(p),fishEntry=fishNear(p),grillEntry=grillNear(p);
 const actionable=grillEntry||fishEntry||somenEntry||skyEntry||bakeryEntry||live||litter||ropeReady||!!crossing||ripe||!!gen||orchardHouse||fruit||!!shop||take||held||house||arcade||operate||isolate||replace||enter||repair||!!neighbor,name=names[hero];
 $('power').textContent=(replayOut?1:secondOut?(wireTask==='restored'?6:wireLive()?3:0):bambooRequired()?1:restoredCount())+' / '+SPOTS.length;
 $('powerLabel').textContent=secondOut?'通電エリア':'復旧エリア';
 $('mode').textContent=name+(driving?(car.kind==='solar'?' ・ソーラーカー':' ・ドライブ中'):' ・パトロール中');
 $('speed').textContent=skating?'スケボー':driving?Math.round(Math.abs(car.speed)*3.6)+' km/h':'徒歩';
 const target=SPOTS[goal],q=pt||target;
 $('target').textContent=job?JOBS[job.i].title+' '+(job.i===BAMBOO_ID?bambooCutCount(job)+'/'+STALKS.length:job.hits.size+'/'+JOBS[job.i].points.length):ok?SPOTS[near.i].name:target?'次の依頼：'+target.name:'全エリア 復旧済み';
 $('route').textContent=pt?(driving&&dist(p,pt)<=7?'車を降りよう：':'')+pt.name+(dist(p,pt)<=3.5?' ・ 目の前':(' ・ '+bearing(pt,p)+' '+Math.round(dist(p,pt))+' m')):ok?(driving?'降りて依頼を受けよう':areaRestored(near.i)?'復旧済み・再挑戦できます':SPOTS[near.i].kind):q?bearing(q,p)+'に '+Math.round(dist(p,q))+' m':'自由に街を巡回できます';
 if(started&&!weather.ready){$('target').textContent=weather.phase==='night'?'まちの でんきが きえた！':'まちを あるいてみよう';$('route').textContent=weather.phase==='night'?'あかりを もどそう。':weather.phase==='storm'?'あめが ふってきた。':'そらの ようすが かわってきた。';}
 if(neighbor){$('target').textContent=neighbor.name;$('route').textContent='ちかくにいるよ。はなしかけてみよう。';}
 if(!driving&&(skating||boardNearby())){
  $('target').textContent='スケボーの ジャンプだい';
  $('route').textContent=fuseVisible()?'ジャンプだいの さきに ヒューズ！':'スケボーで もういちど あそべるよ。';
 }
 if(required()>=0&&!job)$('target').textContent=episodeGuide();
 if(replayGrowing())$('target').textContent=REPLAY_GROW;
 if(labRequired())$('target').textContent=LAB_GUIDE;
 if(breakerRequired())$('target').textContent=BREAKER_GUIDE;
 if(secondOut&&wireTask!=='restored'){
  $('target').textContent=ROPE_TASKS[wireTask]?.text||({climbing:'でんちゅうに のぼっているよ',lifting:'でんせんを つなぎなおしているよ',descending:'でんちゅうを おりているよ'})[wireTask]||(wireLive()?SWITCH_FIRST:'まちが もういちど ていでん');
  $('route').textContent=wireLive()?WIRE_DANGER:'まちの あかりが きえているよ。';
 }
 if(house){$('target').textContent=!introDone()?LEFT_GUIDE:breakerRequired()?BREAKER_GUIDE:'らいときょうだいの じたく';$('route').textContent=!introDone()?'じたくの なかに いるよ。':breakerRequired()?'おうちの ひだりの かべに あるよ。':'キッチンで ひとやすみ。';}
 if(arcade&&!breakerRequired()){$('target').textContent=ARCADE.name;$('route').textContent='UFOキャッチャーで あそぼう！';}
 const tally=$('hoopScore');tally.hidden=!basket;$('game').classList.toggle('hoops-local',basket);
 if(basket){
  $('target').textContent='うらにわの バスケ';
  $('route').textContent=held?(aimAtHoop(p).valid?'ねらい OK！ シュート！':'ゴールの ほうを むこう。白い丸が めじるし！'):waiting?'ボールが もどってくるよ。':'オレンジの ボールを ひろおう。';
  if(tally.textContent!==hoops.score+' てん')tally.textContent=hoops.score+' てん';
 }
 if(energyUnlocked()&&livePowered&&nextSolar()&&!job&&!visitWay&&required()<0&&!breakerRequired()&&!shop){$('target').textContent=solarStage==='pickup'?'おひさまミッション：パネルを うけとろう':'おひさまミッション：コンビニの 屋根へ';}
 if(shop){
  $('target').textContent=shop.name;
  $('route').textContent=shop===ELECTRIC&&livePowered&&solarStage==='pickup'?'ソーラーパネルを うけとろう。':shop===CONVENIENCE&&solarStage==='carry'?'屋根に ソーラーパネルを おこう。':'おみせを のぞいてみよう。';
 }
 const powerTarget=renewableTarget();
 if(powerTarget&&!nextSolar()&&!job&&!shop&&!visitWay&&!mealGuide()){$('target').textContent=powerTarget===RICE?'川むこうで おこめを しゅうかく':powerTarget.name+' ミッション';}
 if(!crop&&mealGuide()&&!visitWay&&activeGuide(p)?.to===HOME){$('target').textContent='ふたりで おにぎり';$('route').textContent='じたくの すいはんきで おこめを たこう。';}
 if(crop){$('target').textContent=crop.name+'の しゅうかく';$('route').textContent=ripe?'ひろって かごに いれよう。':mealGuide()&&crop===RICE?'おこめを もって じたくへ。':'そだっているよ。もうすこし まとう。';}
 if(gen){$('target').textContent=gen.name;$('route').textContent='しぜんの ちからで でんきを つくろう。';}
 if(orchardHouse){$('target').textContent=ORANGE_HOUSE.name;$('route').textContent=orangeHouseStage==='lit'?'ランプが ついているよ。':'おおきな みかんで ランプを ともそう。';}
 if(fruit){$('target').textContent='みかんの 木';$('route').textContent='おちている みかんを ひろおう。';}
 if(litter){$('target').textContent='バーガーショップの まえ';$('route').textContent='カップの ゴミが おちているよ。';}
 if(livePending()&&!job&&!shop&&!house&&!arcade&&!basket&&!fruit&&!orchardHouse)$('target').textContent=LIVE_READY;
 if(live&&(!livePowered||!nextSolar())){$('target').textContent=livePowered?'ブロリーズの ライブ':LIVE_READY;$('route').textContent=livePowered?'ステージは 点灯中！':'発電機を しらべよう。';}
 $('game').dataset.reunionGuide=String(started&&!introDone());
 $('game').dataset.bulbGuide=String(started&&porchRequired());
 if(started&&!introDone())$('target').textContent=LEFT_GUIDE;
 $('centralExtra').hidden=shop!==CONVENIENCE||!['carry','done'].includes(solarStage)||(!livePowered&&solarStage!=='done')||modal();
 const safety=$('wireSafety');
 safety.hidden=!wireLive()&&!onPole();
 const safetyText=wireLive()?'でんせんは さわらないで！':'ゲームの なかだけ。ほんものの でんせんには ちかづかないで。';
 if(!safety.hidden&&safety.textContent!==safetyText)safety.textContent=safetyText;
 drawPatrolGuide(p,crop||shop||basket||house||arcade&&!breakerRequired()||somenEntry||(fishEntry&&visitWay!==GRILL_SPOT)||(grillEntry&&visitWay!==FISH_SPOT)?null:activeGuide(p));
 $('driver').disabled=!introDone()||held||onPole()||!driving&&!skating&&(labWorkRequired()&&(labYardHeld||atLab(player))||!boardNearby()&&!carNearby());
 $('driver').textContent=skating?'おりる':driving?'降りる':boardNearby()?'スケボーに のる':nearbyCar()?.kind==='solar'?'ソーラーカーに のる':'乗る';
 $('interact').disabled=restoreStory!==null||wireScene()||(job?.i===BAMBOO_ID&&replayGrowing())||waiting||!actionable;
 $('interact').classList.toggle('hoop-shot',held);
 if(!skyEntry&&skyProgress!=='cleared'&&activeGuide(p)?.to===skyTarget()&&skyTarget())$('target').textContent=skyProgress==='seed'?'鉄塔の 下の ひかる竹':'かぐや姫と 天空への 竹';
 if(skyEntry){$('target').textContent=skyTarget().name;$('route').textContent=skyProgress==='seed'?'竹の なかが ひかっている！':'くもの 上まで とどいている！';}
 if(grillEntry&&visitWay!==FISH_SPOT){$('target').textContent=GRILL_SPOT.name;$('route').textContent='あみに のせて、両面を やこう。';}
 if(fishEntry&&visitWay!==GRILL_SPOT){$('target').textContent=FISH_SPOT.name;$('route').textContent='つった 魚は 近くの やきばで やけるよ。';}
 if(somenEntry){$('target').textContent='かぐや姫の 竹で 流しそうめん';$('route').textContent='水車の そばで ひとやすみ。';}
 $('interact').textContent=isGuest(neighbor)?'はなす':grillEntry?'魚を やく':fishEntry?'川で つりを する':somenEntry?'流しそうめんで あそぶ':skyEntry?(skyProgress==='seed'?'ひかる竹を しらべる':'天空へ のぼる'):bakeryEntry?'パン屋に はいる':live?(livePowered?'ライブを みる':'はつでんきを しらべる'):litter?CUP_ACTION:held?'シュート':take?'ボールを ひろう':waiting?'ボールを まつ':operate?ROPE_TASKS[wireTask].button:isolate?'スイッチを きる':replace?'電球を交換する':enter?'研究所に 入る':fruit?'みかんを ひろう':orchardHouse?'みかんの おうちに はいる':crop?(ripe?crop.name+'を とる':'そだつのを まつ'):gen?(gen===HYDRO?'水車を しらべる':'風車を しらべる'):house?'じたくに はいる':arcade?'ゲームセンターに はいる':shop?shop.name+'に はいる':porchRequired()&&!neighbor?'電球を交換する':pt?(pt.kind==='restore'?'復旧する':pt.kind==='cut'?'竹を切る':pt.kind==='tool'||pt.kind==='collect'?'拾う':pt.kind==='pulse'?'今だ！':'スイッチ'):neighbor?'はなす':ok&&areaRestored(near.i)?'再挑戦':'依頼を受ける';
 const balance=$('ropeBalance');if(balance)balance.hidden=!crossing;
 $('interact').dataset.bulbReady=String(replace&&$('interact').textContent==='電球を交換する'&&!$('interact').disabled);
 if((crossing||ropeReady)&&!isGuest(neighbor)){
  if(!gen||crossing){
   $('target').textContent='水車の つなわたり';
   $('route').textContent=crossing?'上で すすむ・左右で バランス':'川の むこうまで わたろう！';
   $('interact').textContent=crossing?'つなわたりを やめる':'つなわたりで あそぶ';
   $('interact').disabled=restoreStory!==null||wireScene();
  }
 }
 $('duo').textContent='先頭をえらぶ';$('duo').hidden=!introDone();$('duo').disabled=!introDone()||onPole()||driving||!!skating||!!crossing||job?.i===SUBSTATION_JOB||siblingOnly();$('duo').classList.toggle('blue',hero===1);$('duo').classList.toggle('happy',happy>clock);
 $('pulse').hidden=!(pt?.kind==='pulse'&&actionable);
 $('labReenter').hidden=!normalLabReady(p)||modal();syncTransfer();
 drawMap(minig);if($('bigMap').open){syncMapJobs();drawMap(overview,true);}
}
function boardCar(){
 if(modal()||!introDone()||onPole()||crossing||hoops.mode==='carry')return;
 if(skating){stopSkating();ui();return;}
 if(!driving&&boardNearby()){startSkating();ui();return;}
 if(!driving){
  if(labWorkRequired()&&(labYardHeld||atLab(player))){message(episodeGuide());return;}
  const choice=nearbyCar();if(!choice)return;car=choice;centerStick();car.speed=0;driving=true;ping('car_door');ping('car_start',{volume:.72});message(car.kind==='solar'?'ソーラーカーに のった！':'作業車に乗った！');
 }else{
  const angle=car.yaw;const a=[angle+Math.PI/2,angle-Math.PI/2,angle+Math.PI,angle];
  const exit=a.map(k=>({x:car.x+Math.sin(k)*2.25,z:car.z-Math.cos(k)*2.25})).find(p=>canStand(p.x,p.z)&&(!wireLive()||!wireDangerAt(p.x,p.z,.55)));
  if(!exit){message('広い場所で降りてね');return;}
  centerStick();player={...exit,yaw:car.yaw};car.speed=0;driving=false;ping('car_door');
 }
 resetInput();ui();
}
function talk(other){
 resetInput();talkTarget=other;
 $('residentName').textContent=other.name;$('closeTalk').textContent='とじる';
 const yes=$('talkAccept'),body=$('residentWords'),effect=$('residentKiss');yes.hidden=true;
 effect.replaceChildren();
 const gift=treat.offerTo(other.key);
 if(gift){
  body.textContent='あいちゃん：'+breadName(gift)+' ありがとう！';
  showKissBeam(effect);fireKiss($('residentTalk'));
 }else if(isGuest(other)){
  body.textContent=other.kind==='kawakichi'?'福のこづちを もって、いっしょに パトロールしていい？':'ぼくも いっしょに まちを パトロールしていい？';
  yes.hidden=false;yes.textContent='なかまにする';$('closeTalk').textContent='また あとで';
 }else if(other.kind==='mikan'&&!mikanJoined){
  body.textContent='ぼくも いっしょに パトロールしていい？';
  yes.hidden=false;yes.textContent='なかまにする';$('closeTalk').textContent='なかまにしない';
 }else if(other.kind==='frog'&&mikanJoined){
  body.textContent='ケロッ。みかんくんの あたまに のってもいい？';
  yes.hidden=false;yes.textContent='あたまに のせる';$('closeTalk').textContent='やめる';
 }else body.textContent=other.say+(other.kind==='frog'?' みかんくんが なかまになると、あたまに のれるよ。':'');
 $('residentTalk').showModal();
}
function action(){
 if(modal()||driving||skating)return;
 if(wireStage==='switch'&&wireSwitchReady(player)){
  wireCut=true;wireStage='isolated';wireTask='pickup';applyGrid('second-out');message(POWER_CUT,3600);ping('switch_off');ui();return;
 }
 if(taskReady(player)){ropeAction();return;}
 if(onPole())return;
 if(crossing){landRope(false);return;}
 const guest=guestCandidate(player);if(guest){talk(guest);return;}
 const ropeX=ropeNearby(player);
 if(ropeX!==undefined&&!generatingAt(player)){if(hero>=3)takeLeader(0,true);crossing=beginTightrope(ropeX);resetInput();resetView();Object.assign(player,tightropePose(crossing));ping('start');ui();return;}
 if(hoopLocal(player)){
  if(shootBall(hoops,player)){ping('ball_shoot');ui();return;}
  if(pickupBall(hoops,player)){visitWay=null;message('スティックで ドリブル！',2600);ping('ball_pick');ui();return;}
  if(hoops.mode!=='idle')return;
 }
 if(replaceReady(player)){
  porchReplaced=true;spareBulb=false;labYardHeld=false;done.add(LAB_ID);visual.setPower(LAB_ID,true,0,true);save();
  strikeDue=last+SECOND_STRIKE_DELAY_MS;
  happy=clock+4;choose();ui();message('ピカッ！ 外のランプが ついた！'+coinNotice());ping('bulb_screw');ping('bulb_on');
  return;
 }
 if(liveAt(player)){resetInput();player.walking=false;openLive();ui();return;}
 const crop=cropAt(player);
 if(crop){
  const next=harvestCrop(farm,crop.id,Date.now());
  if(next===farm)return;
  const firstRice=crop===RICE&&!riceHarvested(farm);
  farm=next;save();ping('harvest');ui();
  const veggie=crop.id==='carrot'||crop.id==='pumpkin';
  message(firstRice?'はじめての おこめ！ じたくで ふたりの おにぎりを つくろう。':crop.name+'を とったよ！ かごに '+farm.counts[crop.id]+'こ。'+(veggie?' じたくで スープに できるよ。':''),firstRice?4300:veggie?3650:2850);return;
 }
 const generation=generatingAt(player);
 if(generation){resetInput();player.walking=false;openGeneration(generation.id);ui();return;}
 if(orchardHouseReady(player)){resetInput();player.walking=false;openOrangeHouse();ui();return;}
 if(orangeReady(player)){pickedOrange=true;save();ping('collect');ui();message(ORANGE_NOTE,5000);return;}
 if(cupReady(player)){
  burgerCupPicked=true;save();ping('litter_pick');ping('luck_up');const luck=$('cupLuck');luck.hidden=false;luck.querySelector('strong').textContent=CUP_REWARD;
  clearTimeout(luckTimer);luckTimer=setTimeout(()=>{luck.hidden=true;},2650);
  ui();return;
 }
 if(grillNear(player)){visitWay=null;resetInput();player.walking=false;openRiverFish('cook');return;}
 if(fishNear(player)){visitWay=null;resetInput();player.walking=false;openRiverFish();return;}
 if(somenReady(player)){resetInput();player.walking=false;openSomen();return;}
 if(skyReady(player)){resetInput();player.walking=false;openSky(skyProgress);return;}
 if(bakeryReady(player)){
  if(!job){job=freshJob(BAKERY_JOB,clock);goal=BAKERY_JOB;}
  bakeryReceipt=null;resetInput();player.walking=false;openBakery();ui();return;
 }
 if(!job){
  const shop=activeShop(player);
  if(shop){resetInput();player.walking=false;central.open(shop.id);ui();return;}
  if(homeReady(player)){visitWay=null;resetInput();player.walking=false;home.open();ui();return;}
  if(arcadeReady(player)){visitWay=null;resetInput();player.walking=false;openCrane();ui();return;}
  if(weather.ready&&entryReady(player)){resetInput();room.open(true,labMissionDone,!labMissionDone&&!spareBulb);ui();return;}
  const n=nearest(player),other=talkCandidate(player,n);
  if(other){talk(other);return;}
  if(!weather.ready||n.d>5.5||n.i===LAB_ID||!missionAllowed(n.i))return;
  if(n.i===SUBSTATION_JOB&&hero>=2)takeLeader(0,true);
  job=freshJob(n.i,clock);goal=n.i;
  if(n.i===BAMBOO_ID){
   finishedBamboo=null;
   if(bambooRestoredThisRun&&replayAt===null){replayAt=last;growth=0;}
  }
  if(n.i===SKATE_JOB&&pocketFuse){activate(job,JOBS[SKATE_JOB].points[0],clock);pocketFuse=false;save();message('ヒューズを てんとうそうちへ とどけよう。');}
  else message(n.i===BAMBOO_ID&&replayGrowing()?REPLAY_GROW:JOBS[n.i].line);
  ping('task_accept');ui();return;
 }
 const pt=closestPoint(player);if(!pt||pt.skate||dist(player,pt)>3.5)return;
 const outcome=activate(job,pt,clock);
 if(outcome==='miss'){message('メーターの光が緑に入ったら押そう！');ping('miss');return;}
 if(outcome==='none')return;
 if(outcome==='clear'){
  const i=job.i,first=!areaRestored(i);if(i===BAMBOO_ID){bambooRestoredThisRun=true;replayAt=null;replayOut=false;growth=1;weather.dark=false;finishedBamboo={job,until:clock+.65};}
  done.add(i);save();job=null;
  if(i===BAMBOO_ID)applyGrid(labRestoredThisRun?'all-lit':'lab-out');else visual.setPower(i,true,0,true);
  choose();happy=clock+4;
  const coin=coinNotice();
  if(i===BAMBOO_ID&&first&&!labRestoredThisRun)beginRestoreStory(coin);
  else message((i===BAMBOO_ID?'まちに でんきが ついたよ！':JOBS[i].clear)+coin);
  if(i===BAMBOO_ID){ping('switch_on');ping('town_restore');}else ping(i===SUBSTATION_JOB?'substation_b':i===SKATE_JOB?'fuse_replace':'task_clear');
  if(i===SUBSTATION_JOB){resetInput();playEnding(mikanJoined);}
  else if(first&&i!==BAMBOO_ID&&restoredCount()===SPOTS.length)$('finish').showModal();
 }else{
  if(job.i===SUBSTATION_JOB){
   job.firstSibling=hero;takeLeader(otherSibling(hero));
   message(names[hero]+'「'+handoffLine+'」',4200);ping('substation_a');ui();return;
  }
   if(pt.kind==='cut'&&bambooCutCount(job)===1)message(FIRST_BAMBOO_NOTE,4900);
  else message(pt.kind==='tool'?'ノコギリを 拾った！ 竹を5本切ろう。':pt.kind==='cut'?(bambooCutCount(job)===STALKS.length?'竹を5本切ったよ！ 電柱のそばの復旧スイッチを入れよう。':'竹を '+bambooCutCount(job)+'/5 本 切ったよ！'):outcome==='collect'?'光のヒューズをゲット！ 装置へ届けよう。':job.i===3?pt.name+' ON！ もう片方もつけよう。':pt.name+' ON！ もう1つ探そう。');
  if(pt.kind==='cut'){ping('saw');if(bambooCutCount(job)===STALKS.length)ping('bamboo_fall');}
  else ping(pt.kind==='tool'?'pickup':outcome);
 }
 ui();
}
function cancelJob(){if(job){visual.setPower(job.i,hasPower(grid,job.i),0,areaRestored(job.i));job=null;}}
function swap(){
 if(crossing||job?.i===SUBSTATION_JOB||siblingOnly())return;
 if(!introDone()||modal()||driving||skating||onPole())return;
 resetInput();
 for(const b of document.querySelectorAll('[data-leader]')){
  const n=Number(b.dataset.leader);b.disabled=!playable(n);b.setAttribute('aria-pressed',String(n===hero));
 }
 for(const b of document.querySelectorAll('[data-member]')){
  if(b.dataset.member===undefined)continue;const n=Number(b.dataset.member);b.disabled=!playable(n);b.setAttribute('aria-pressed',String(n===hero));
 }
 memberPending=null;$('leaderList').hidden=false;$('leaderNote').hidden=false;$('memberActions').hidden=true;$('memberConfirm').hidden=true;
 $('leaderNote').textContent='なまえを タップして、なかまの そうさが できるよ。';
 $('leaderPick').showModal();
}
function takeLeader(id,keepPosition=false){
 if(id===hero||!playable(id))return;
 const oldHero=hero,oldPlayer=player,poses=new Map(actors()),camYaw=player.yaw;
 if(ugbeatsJoined)poses.set(3,oldHero===3?player:ugbeatsFollower);
 if(kawakichiJoined)poses.set(4,oldHero===4?player:{...kawakichiFollower,yaw:Math.PI-kawakichiFollower.yaw});
 const requested=poses.get(id);
 if(!requested)return;
 if(keepPosition||labWorkRequired()&&labYardHeld||dist(player,requested)>13){
  poses.set(oldHero,{...oldPlayer,x:dist(player,requested)>13?player.x:requested.x,z:dist(player,requested)>13?player.z:requested.z});
  poses.set(id,{...requested,x:player.x,z:player.z});
 }
 hero=id;
 player={...poses.get(id),yaw:camYaw,walking:false,stickHeading:undefined,walkBack:false};
 const slots=coreOrder(hero,mikanJoined).filter(n=>n!==hero).map(n=>({...poses.get(n),walking:false}));
 [buddy,extra,tail]=[slots[0],slots[1]??extra,slots[2]??tail];
 if(oldHero===3)Object.assign(ugbeatsFollower,poses.get(3),{yaw:heading(oldPlayer),walking:false});
 if(oldHero===4)Object.assign(kawakichiFollower,poses.get(4),{yaw:Math.PI-heading(oldPlayer),walking:false,step:0});
 resetInput();setNeighbors(neighborClock);
}
for(const b of document.querySelectorAll('[data-leader]'))b.onclick=()=>{
 const id=Number(b.dataset.leader);if(!playable(id)||siblingOnly())return;
 takeLeader(id);ping('party_swap');$('leaderPick').close();save();message(names[hero]+' が せんとう！');ui();
};
let memberPending=null;
function memberSelect(id){
 if(!playable(id)||siblingOnly())return;
 takeLeader(id);ping('party_swap');$('leaderPick').close();save();message(names[hero]+' が せんとう！');ui();
}
function chooseMember(id){
 if(!playable(id)||!$('leaderPick').open)return;
 memberPending=id;$('leaderList').hidden=true;$('leaderNote').hidden=true;$('memberName').textContent=names[id];$('memberActions').hidden=false;$('memberConfirm').hidden=true;
 $('memberLeave').hidden=id<2;$('memberLead').focus();
}
function confirmMember(){
 if(memberPending===null||memberPending<2||!playable(memberPending))return;
 $('memberActions').hidden=true;$('memberConfirm').hidden=false;$('memberConfirmName').textContent=names[memberPending];$('memberNo').focus();
}
for(const b of document.querySelectorAll('[data-member]'))if(b.dataset.member!==undefined)b.onclick=()=>chooseMember(Number(b.dataset.member));
$('memberLead').onclick=()=>{if(memberPending!==null)memberSelect(memberPending);};
$('memberLeave').onclick=confirmMember;
$('memberBack').onclick=()=>{memberPending=null;$('memberActions').hidden=true;$('leaderList').hidden=false;$('leaderNote').hidden=false;};
$('memberNo').onclick=()=>{$('memberConfirm').hidden=true;$('memberActions').hidden=false;$('memberLeave').focus();};
$('memberYes').onclick=()=>{
 const id=memberPending;if(id===null||id<2||!playable(id)||!$('leaderPick').open||driving||skating)return;
 if(hero===id)takeLeader(0,true);
 if(id===2)mikanJoined=false;
 if(id===3){ugbeatsJoined=false;Object.assign(ugbeatsFollower,UGBEATS,{walking:false});}
 if(id===4){kawakichiJoined=false;Object.assign(kawakichiFollower,kawakichiPose(neighborClock),{walking:false,step:0});}
 memberPending=null;$('memberActions').hidden=true;$('memberConfirm').hidden=true;$('leaderPick').close();resetInput();save();setNeighbors(neighborClock);
 message(names[id]+'は もとの ばしょに もどったよ。');ui();
};
$('closeLeader').onclick=()=>$('leaderPick').close();
$('dismissMikan').onclick=()=>{chooseMember(2);confirmMember();};
function syncMapJobs(){
 $('mapFishing').hidden=$('mapGrill').hidden=!fishActive();$('mapFishLog').hidden=!(fishActive()||Object.values(fishLog).some(r=>r.caught));
 const rematchButton=$('mapRematch');rematchButton.hidden=!canRematch();rematchButton.textContent=bossDefeated?'魔王に もういちど挑戦':'魔王に 再挑戦';
 const caveButton=$('mapCave');if(caveButton)caveButton.hidden=!done.has(SUBSTATION_JOB);
 const guide=$('mapPowerGuide');guide.hidden=introDone()&&(!secondOut||wireTask==='restored')&&required()<0&&!replayGrowing()&&!breakerRequired();
 if(!guide.hidden)guide.textContent=!introDone()?LEFT_GUIDE:replayGrowing()?REPLAY_GROW:secondPending()&&secondOut?(ROPE_TASKS[wireTask]?.text||(wireLive()?SWITCH_FIRST:'まちが もういちど ていでん')):episodeGuide();
 Array.from($('pick').children).forEach((b,k)=>{
  const i=MISSION_ORDER[k];b.disabled=!missionAllowed(i);b.setAttribute('aria-pressed',String(i===goal));b.textContent=(areaRestored(i)&&(missionAllowed(i)||i===LAB_ID)?'✓ ':String(missionNumber(i))+' ')+SPOTS[i].name;
 });
}
function mapOpen(){
 if(modal())return;resetInput();$('pick').replaceChildren();
 MISSION_ORDER.forEach(i=>{const b=document.createElement('button');b.onclick=()=>{if(!missionAllowed(i))return;if(job&&job.i!==i){cancelJob();message('巡回先を切り替えたよ');}goal=i;visitWay=null;$('bigMap').close();ui();};$('pick').append(b)});
 syncMapJobs();drawMap(overview,true);$('bigMap').showModal();ping('map_open');
}
$('mapHoops').onclick=()=>{visitWay=BALL;$('bigMap').close();message('じたくの うらにわで バスケが できるよ！');ui();};
$('mapFishing').onclick=()=>{if(!fishActive())return;visitWay=FISH_SPOT;$('bigMap').close();message('水車の 少し 北に つりばが あるよ。');ui();};
$('mapGrill').onclick=()=>{if(!fishActive())return;visitWay=GRILL_SPOT;$('bigMap').close();message('つりばの 少し 西に やきばが あるよ。');ui();};
$('mapFishLog').onclick=()=>{$('bigMap').close();resetInput();openRiverFish('book');};
$('mapHome').onclick=()=>{visitWay=HOME;$('bigMap').close();message('けんきゅうじょの みなみ、みどりの やねが じたくだよ。');ui();};
$('mapArcade').onclick=()=>{visitWay=ARCADE;$('bigMap').close();message(required()>=0||job||secondPending()?'けんきゅうじょの むかいに あるよ。パトロールが すんだら あそぼう！':'けんきゅうじょの むかい、ピンクの おみせだよ。');ui();};
$('mapRematch').onclick=()=>{if(canRematch()){$('bigMap').close();resetInput();openCave('rematch');}};
if($('mapCave'))$('mapCave').onclick=()=>{$('bigMap').close();openCave();};
$('map').onclick=mapOpen;$('closeMap').onclick=()=>$('bigMap').close();$('closeFinish').onclick=()=>$('finish').close();
$('closeTalk').onclick=()=>{$('residentTalk').close();talkTarget=null;};
$('talkAccept').onclick=()=>{
 const a=talkTarget;if(!a||!$('residentTalk').open)return;
 if(a.kind==='mikan'&&!mikanJoined){
  mikanJoined=true;if(hero>=3)tail={x:a.x,z:a.z,yaw:a.yaw};else extra={x:a.x,z:a.z,yaw:a.yaw};
  message('みかんくんが なかまに なった！');ping('friend_join');
 }else if(a.kind==='ugbeats'&&!ugbeatsJoined&&ugbeatsInReach(player)){
  ugbeatsJoined=true;Object.assign(ugbeatsFollower,UGBEATS);
  message(UGBEATS.name+'が なかまに なった！',3300);ping('friend_join');
 }else if(a.kind==='kawakichi'&&!kawakichiJoined&&kawakichiInReach(player,neighborClock)){
  kawakichiJoined=true;Object.assign(kawakichiFollower,kawakichiPose(neighborClock),{walking:false,step:0});
  message('かわきちが なかまに なった！',3300);ping('friend_join');
 }else if(a.kind==='frog'&&mikanJoined&&a.id!==frogRider){
  frogRider=a.id;ping('frog_swap');message(a.name+'が あたまに のった！');
 }
 talkTarget=null;$('residentTalk').close();save();setNeighbors(neighborClock);ui();
};
$('driver').onclick=boardCar;$('interact').onclick=action;$('duo').onclick=swap;
$('recover').onclick=()=>{if(modal()||onPole())return;stopSkating();crossing=null;resetBall(hoops);resetInput();resetView();cancelJob();player={...START};buddy={x:-1.7,z:21.5,yaw:0};extra={x:1.8,z:22,yaw:0};tail={x:0,z:23,yaw:0};Object.assign(workCar,GARAGE);Object.assign(solarCar,SOLAR_PARK);car=workCar;driving=false;choose();ui();message('拠点に戻りました');};
function readStick(e){
 const bounds=stickEl.getBoundingClientRect(),r=bounds.width*.29;
 stick=stickVector(e.clientX-bounds.left-bounds.width/2,e.clientY-bounds.top-bounds.height/2,r);
 thumb.style.translate=stick.knobX+'px '+stick.knobY+'px';
}
stickEl.addEventListener('pointerdown',e=>{
 if(modal()||e.button!==0||stickId!==null)return;
 e.preventDefault();stickId=e.pointerId;stickEl.setPointerCapture(e.pointerId);stickEl.classList.add('engaged');readStick(e);
});
stickEl.addEventListener('pointermove',e=>{if(stickId===e.pointerId)readStick(e);});
for(const event of ['pointerup','pointercancel','lostpointercapture'])
 stickEl.addEventListener(event,e=>{if(stickId===e.pointerId)centerStick();});
window.addEventListener('keydown',e=>{
 if(modal()||e.altKey||e.ctrlKey||e.metaKey)return;
 if(mapping[e.code]){e.preventDefault();keys.add(mapping[e.code]);return;}
 if(e.repeat)return;
 if(e.code==='KeyF')boardCar();else if(e.code==='KeyE')action();else if(e.code==='KeyC')swap();else if(e.code==='KeyM')mapOpen();else if(e.code==='KeyV')resetView();
});
window.addEventListener('keyup',e=>{if(mapping[e.code])keys.delete(mapping[e.code]);});
window.addEventListener('blur',resetInput);document.addEventListener('visibilitychange',resetInput);
function safeMove(p,dx,dz,r){
 if(!wireLive())return move(p,dx,dz,r);
 let moved=false;
 for(const [x,z] of [[dx,0],[0,dz]]){
  if(!(x||z))continue;
  // A character already inside when the wire falls can always walk away.
  const tx=p.x+x,tz=p.z+z;
  if(wireDangerAt(tx,tz,r)&&(!wireDangerAt(p.x,p.z,r)||Math.hypot(tx-WIRE_TIP.x,tz-WIRE_TIP.z)<=Math.hypot(p.x-WIRE_TIP.x,p.z-WIRE_TIP.z)))continue;
  moved=move(p,x,z,r)||moved;
 }
 return moved;
}
function ropeAction(){
 const before=wireTask;
 switch(wireTask){
  case 'pickup':wireTask='climb';message('ロープを ひろったよ！');break;
  case 'climb':
   resetInput();Object.assign(player,{x:CLIMB_POLE.x,z:CLIMB_POLE.z,lift:0,walking:true});wireTask='climbing';ropeTime=clock;break;
  case 'lower':wireTask='tie';ropeTime=clock;message('ロープが したに とどいたよ。');break;
  case 'tie':wireTask='lifting';ropeTime=clock;message('ロープを くくったよ！');break;
  case 'repair':wireTask='descend';message('でんせんが つながったよ！');ping('wire_repaired');ui();return;
  case 'descend':wireTask='descending';ropeTime=clock;break;
  case 'energize':
   wireTask='restored';applyGrid('all-lit');happy=clock+4;choose();
   beginRestoreStory(coinNotice(),'wire');ping('switch_on');ping('town_restore');ui();return;
 }
 ping(({pickup:'pickup',climb:'pole_climb',lower:'rope_drop',tie:'rope_tie',descend:'land'})[before]??'start');ui();
}
function ropeFrame(dt){
 const f=(clock-ropeTime);
 if(wireTask==='climbing'||wireTask==='descending'){
  const up=wireTask==='climbing',k=Math.min(1,f/1.45);
  player.lift=6.58*(up?k:1-k);player.walking=k<1;
  if(k===1){wireTask=up?'lower':'energize';player.walking=false;ui();}
 }
 if(['tie','lifting'].includes(wireTask)){
  const a=TIE_SPOT.x-buddy.x,b=TIE_SPOT.z-buddy.z,d=Math.hypot(a,b),k=Math.min(d,6.7*dt);
  buddy.walking=d>.12;
  if(d>.12){buddy.x+=a/d*k;buddy.z+=b/d*k;buddy.yaw=Math.atan2(a,-b);}
 }
 if(wireTask==='lifting'){
  wireLift=Math.min(1,f/2.0);
  if(wireLift===1){wireTask='repair';message('でんせんが あがったよ！');ping('rope_hoist');ui();}
 }
}
let nextAudioTick=0,nextStepSound=0,nextDribble=0;
function patrolMusic(){
 if(endingDialog.open)return endingDialog.dataset.act==='space'?'ending':'ufo';
 if(skyRoom.open)return ({play:'thunder_oni',ending:'victory'})[skyRoom.dataset.soundPhase]??'sky';
 if($('elecLab').open)return ({ride:'wave',match:'wave',circuit:'experiments',radio:'radio',converter:'converter',fleming:'fleming',led:'converter'})[$('elecLab').dataset.mode]??'stage3';
 if(caveDialog.open)return ({battle:'boss',rematch:'boss_rematch',defeat:'defeat',victory:'victory',training:'stage3',trained:'stage3',boarding:'ufo'})[caveDialog.dataset.battleMode]??'stage2';
 if(riverFishRoom.open&&riverFishRoom.dataset.audioView!=='book')return riverFishRoom.dataset.audioView==='cook'?'grill':'fishing';
 if(somenRoom.open)return 'somen';
 if(craneRoom.open)return 'crane';
 if(liveRoom.open&&liveRoom.dataset.step==='2')return 'live';
 if(bakeryRoom.open||centralRoom.open&&activeShop(player)?.id==='bakery')return 'bakery';
 if(genRoom.open)return 'renewables';
 if($('bambooCircuit').open||orangeRoom.open||orangeHouseRoom.open)return 'experiments';
 if(labRoom.open)return 'dark_lab';
 if(homeRoom.open){if(!$('homeToastGame').hidden)return 'toast';if($('homeOnigiri').dataset.cooking==='true')return 'soup';if($('homeCooking').dataset.step!=='idle'||!$('homeMealScene').hidden)return 'soup';}
 if(opening.open)return 'opening';
 if(skating)return 'skate';
 if(crossing)return 'tightrope';
 if(hoops.mode!=='idle'||started&&hoopLocal(player))return 'hoops';
 if(started&&farm.since&&paddyLocal())return 'farm';
 return started?(weather.rain>.08||weather.dark?'blackout':'stage1'):'stage1';
}
const onRoad=(x,z)=>ROADS_X.some(k=>Math.abs(k-x)<4.9)||ROADS_Z.some(k=>Math.abs(k-z)<4.9);
const paddyLocal=()=>CROPS.some(c=>dist(c,player)<5);
function frame(now){
 const dt=Math.min(.04,Math.max(.001,(now-(last||now-16))*.001));last=now;clock+=dt;delay+=dt;advanceRestoreStory(dt);
 if(!modal()){
  const axis=Number(active('up'))-Number(active('down')),turn=Number(active('right'))-Number(active('left'));
  if(crossing){
   const forward=axis||stick.y,result=tightropeStep(crossing,dt,turn||stick.x,forward);
   $('ropeBalance')?.style.setProperty('--lean',50+crossing.lean*47+'%');
   Object.assign(player,tightropePose(crossing),{walking:Math.abs(forward)>.1});
   if(result)landRope(result==='clear',result==='fall');
  }else if(skating){
   const ev=skateStep(skating,dt,turn||stick.x,axis<0||stick.y<-.55,fuseVisible());
   Object.assign(player,{x:skating.x,z:skating.z,lift:skating.lift,walking:false});
   if(ev==='fuse')gotFuse();
   if(ev==='jump')ping('skate_ramp');
   if(ev==='finish'||ev==='miss'){const wasAvailable=fuseVisible();stopSkating();ping('skate_land');if(ev==='miss'&&wasAvailable)message('もういちど ジャンプしてみよう。');ui();}
  }else if(driving){
   const throttle=axis||stick.y,steering=turn||stick.x;
   const speed=throttle*(throttle>=0?15:6),r=1-Math.exp(-dt*(throttle?2.25:3.7));car.speed+=(speed-car.speed)*r;if(Math.abs(car.speed)<.04)car.speed=0;
   const turnSpeed=throttle||car.speed?Math.min(1.7,.8+Math.abs(car.speed)*.082):.58;
   car.yaw+=steering*dt*turnSpeed*(car.speed<-.15?-1:1);
   if(!safeMove(car,Math.sin(car.yaw)*car.speed*dt,-Math.cos(car.yaw)*car.speed*dt,1.3))car.speed*=.18;
  }else if(!onPole()){
   const n=Math.max(1,Math.hypot(turn,axis));
   const analog=axis||turn?(hoopLocal(player)?{x:turn/n,y:axis/n}:null):stick.x||stick.y?stick:null;
   const [dx,dz]=analog?stickWalk(player,analog,viewNow.yaw,dt,iso,visual.movementYaw?.()):walkStep(player,axis,turn,dt);
   if(labWorkRequired()&&atLab(player))labYardHeld=true;
   const moved=labWorkRequired()&&labYardHeld?labYardMove(player,dx,dz):safeMove(player,dx,dz,.55);
   if(!moved)player.walking=false;
  }
 }else player.walking=false;
 if(started){weatherFrame(now);ropeFrame(dt);}
 if(!modal()&&hoops.mode!=='idle'){
  const ev=hoopStep(hoops,player,dt);
  if(ev==='score'){message('ナイスシュート！ ＋'+hoops.flight.points+' てん',1900);ping('ball_net');ping('ball_score');ui();}
  if(ev==='miss'){message('おしい！ 白い丸から ゴールを ねらおう。',1950);ping('ball_rim');ping('ball_miss',{volume:.65});ui();}
  if(ev==='return')ui();
 }else if(hoops.mode==='idle'&&hoops.celebrate)hoops.celebrate=0;
 if(leftJoined(reunion)&&!driving&&!skating&&!crossing&&!onPole()&&!modal()){
  if(job?.i===SUBSTATION_JOB&&job.firstSibling!==undefined)buddy.walking=false;
  else {const count=coreOrder(hero,mikanJoined).filter(n=>n!==hero).length;followParty(buddy,player,0,count,dt);if(count>=2)followParty(extra,player,1,count,dt);if(count>=3)followParty(tail,player,2,count,dt);}
 }
 const djActive=ugbeatsJoined&&started&&!driving&&!skating&&!crossing&&!onPole()&&!wireLive();
 ugbeatsFollower.walking=false;
 if(djActive&&hero!==3&&!modal())followUgbeats(ugbeatsFollower,player,dt,safeMove);
 const dj=started?(ugbeatsJoined?(djActive?(hero===3?{...UGBEATS,...player,yaw:heading(player)}:ugbeatsFollower):null):UGBEATS):null;
 if(ugbeatsTest){
  mainCanvas.dataset.ugbeatsJoined=String(ugbeatsJoined);
  mainCanvas.dataset.ugbeatsPose=JSON.stringify(dj?{x:dj.x,z:dj.z,walking:!!dj.walking}:null);
 }
 if(!$('pulse').hidden&&job){const t=clock-job.started;$('pulseDot').style.left=phase(t)*100+'%';$('pulseWord').textContent=inWindow(t)?'今だ！':'光を待とう';}
 const follow=1-Math.exp(-dt*14);viewNow.yaw=smoothAngle(viewNow.yaw,viewTarget.yaw,follow);viewNow.pitch+=(viewTarget.pitch-viewNow.pitch)*follow;
 if(finishedBamboo&&clock>=finishedBamboo.until)finishedBamboo=null;
 if(!modal()){neighborClock+=dt;if(started)piroClock+=dt;setNeighbors(neighborClock);if(player.walking)pickupPathCoin();}
 const piro=started?piroPose(piroClock):null;
 if(piroTest&&piro)mainCanvas.dataset.piroPose=JSON.stringify(piro);
 const kawaActive=kawakichiJoined&&started&&!driving&&!skating&&!crossing&&!onPole()&&!wireLive();
 if(kawaActive&&hero!==4&&!modal())followKawakichi(kawakichiFollower,player,dt,safeMove,djActive&&hero!==3?ugbeatsFollower:null);
 else Object.assign(kawakichiFollower,{walking:false,step:0});
 const kawakichi=started?(kawakichiJoined?(kawaActive?(hero===4?{...player,yaw:Math.PI-heading(player),phase:(clock*1.15)%1,step:player.walking?1+Math.floor((clock*1.15)%1*8):0}:kawakichiFollower):null):kawakichiPose(neighborClock)):null;
 if(kawakichiTest){mainCanvas.dataset.kawakichiJoined=String(kawakichiJoined);mainCanvas.dataset.patrol=JSON.stringify(kawakichi);}
 if(testRun&&new URLSearchParams(location.search).get('scenario')==='guest-leaders')mainCanvas.dataset.party=JSON.stringify({hero,player:{x:player.x,z:player.z,walking:!!player.walking},core:actors().map(([id,a])=>({id,x:a.x,z:a.z})),ugbeats:dj?{x:dj.x,z:dj.z,walking:!!dj.walking}:null,kawakichi:kawakichi?{x:kawakichi.x,z:kawakichi.z,walking:!!kawakichi.walking}:null,joined:{mikan:mikanJoined,ugbeats:ugbeatsJoined,kawa:kawakichiJoined}});
 const nowFarm=Date.now(),p=actual(),guide=(cropAt(p)&&!mealGuide())||activeShop(p)||hoopLocal(p)||homeReady(p)||arcadeReady(p)&&!breakerRequired()||somenReady(p)||(fishNear(p)&&visitWay!==GRILL_SPOT)||(grillNear(p)&&visitWay!==FISH_SPOT)?null:activeGuide(p);
 drawPatrolGuide(p,guide);
 drawLivePreview(clock);
 visual.render(player,car,driving,dt,clock,goal,{guide:(guide?.marker??guide?.to),hero,buddy,actors:actors(),residents:neighbors,piro,piroTest,kawakichi,kawakichiTest,kawakichiPaused:!!modal(),kawakichiJoined,ugbeats:dj,ugbeatsTest,ugbeatsJoined,jimny:jimnyAt(neighborClock),parkedCar:car===workCar?solarCar:workCar,live:{lit:livePowered&&daySince!==null&&!replayOut},burgerCup:!burgerCupPicked,orangePicked:!orangeUnlocked||pickedOrange,orangeHouse:orangeHouseStage,renewable,farm:{wet:!!farm.since,irrigationAge:irrigationAt===null?Infinity:(performance.now()-irrigationAt)/1000,ready:CROPS.filter(c=>cropReady(farm,c.id,nowFarm)).map(c=>c.id)},orangeShot:restoreStory?.shot==='orange'?Math.min(1,(restoreStory.time-CHEER_DONE)/2):null,cheers:restoreStory?.shot==='cheer'?placeCheer:null,points:points().filter(p=>!p.skate&&p.kind!=='cut'&&p.kind!=='tool'&&p.kind!=='restore'),bamboo:bambooState(bambooRestoredThisRun,job?.i===BAMBOO_ID?job:finishedBamboo?.job,growth,clock,replayGrowing()),bambooHint:job?.i===BAMBOO_ID?closestPoint(player)?.id:null,skate:{visible:showSkate(),active:!!skating,board:skating||SKATE,fuse:fuseVisible()},happy:happy>clock,kiss:kissActive(kissUntil,now),tightrope:crossing,orbit:viewNow,grid,homePower:homePower(),solarStage,pathCoins:visiblePathCoins(reunion,coinsCollected),hoops,hoopView:hoopLocal(p),riverFishing:fishActive(),somen:somenAvailable(skyProgress),somenFlow:somenRoom.open&&somenStream.dataset.flow==='true',sky:{phase:skyProgress,growth:skyGrowthAt===null?1:Math.min(1,Math.max(.13,(clock-skyGrowthAt)/3.6))},labShot:restoreStory?.shot==='lab',wireShot:wireStage==='warning',wire:{fallen:fallen(),live:wireLive(),cut:wireCut&&wireTask!=='restored',calm,task:wireTask,lift:wireLift,lead:player,buddy,lower:wireTask==='tie'?Math.min(1,(clock-ropeTime)/.85):['lifting','repair'].includes(wireTask)?1:0},porchOn:hasPower(grid,LAB_ID,SPOTS[LAB_ID].bx)&&(porchReplaced||!labRestoredThisRun),weather:started?weather:weatherAt(0)});
 if(clock>=nextAudioTick){
  nextAudioTick=clock+.13;refreshAudio();ambience(weather.rain>.08&&patrolMusic()==='blackout'?'rain_loop':'');
  if(!modal()&&player.walking&&clock>=nextStepSound){nextStepSound=clock+.37;ping(crossing?'tightrope_step':onRoad(player.x,player.z)?'foot_road':'foot_grass',{volume:.47});}
  if(!modal()&&hoops.mode==='carry'&&player.walking&&clock>=nextDribble){nextDribble=clock+.36;ping('ball_dribble',{volume:.63});}
 }
 if(delay>.10){delay=0;ui();}
 requestAnimationFrame(frame);
}
const stage3Trial=labTrial(location.search);
if(piroTest||kawakichiTest){
 opening.close();$('game').inert=false;started=true;
 recruitLeft(reunion);leaveAfterReunion(reunion);
 for(const i of MISSION_ORDER)done.add(i);
 bambooRestoredThisRun=labRestoredThisRun=labMissionDone=porchReplaced=livePowered=true;
 wireTask='restored';daySince=performance.now()-3000;solarStage='done';
 player=piroTest?{x:PIRO_START.x+2.2,z:PIRO_START.z+4.4,yaw:-.44}:kawakichiRecruitTest?{x:KAWAKICHI_START.x+1.6,z:KAWAKICHI_START.z+1.4,yaw:Math.PI}:{x:-3.5,z:24.6,yaw:-.26};buddy={x:-1.6,z:23.8,yaw:player.yaw};
 applyGrid('all-lit');choose();
}
if(testRun&&new URLSearchParams(location.search).get('scenario')==='guest-leaders'){
 opening.close();$('game').inert=false;started=true;recruitLeft(reunion);leaveAfterReunion(reunion);
 for(const i of MISSION_ORDER)done.add(i);
 bambooRestoredThisRun=labRestoredThisRun=labMissionDone=porchReplaced=livePowered=true;
 wireTask='restored';daySince=performance.now()-3000;solarStage='done';
 mikanJoined=ugbeatsJoined=kawakichiJoined=true;
 Object.assign(ugbeatsFollower,{x:player.x-2.7,z:player.z+2.7,yaw:0});
 Object.assign(kawakichiFollower,{x:player.x+2.7,z:player.z+3.1,yaw:Math.PI});
 applyGrid('all-lit');choose();
}
if(testRun&&new URLSearchParams(location.search).get('scenario')==='album'){
 const wallet=new Ledger(stateStorage);if(wallet.state){
  const sample=structuredClone(wallet.state);sample.collection[4]=1;sample.collection[6]=1;wallet.write(sample);
 }
 fishLog=recordFish(readFishLog(),'ayu',21);
}
if(testRun&&new URLSearchParams(location.search).get('scenario')==='bakery-street'){
 opening.close();$('game').inert=false;started=true;recruitLeft(reunion);leaveAfterReunion(reunion);
 for(const i of MISSION_ORDER)done.add(i);
 bambooRestoredThisRun=labRestoredThisRun=labMissionDone=porchReplaced=livePowered=true;
 wireTask='restored';daySince=performance.now()-3000;solarStage='done';
 player={x:-19.65,z:-1.8,yaw:-Math.PI*.13};
 if(new URLSearchParams(location.search).get('visit')==='ai'){
  player={x:BAKERY.x,z:BAKERY.z,yaw:-Math.PI*.13};
  for(let t=0;t<240;t+=.15)if(bakeryVisitors(visitorPoses(t)).some(g=>g.key==='ai')){neighborClock=t+1;break;}
  setNeighbors(neighborClock);
 }
 buddy={x:player.x+1,z:player.z+.8,yaw:player.yaw};applyGrid('all-lit');choose();
}
if(ugbeatsBeforeHomeTest){
 opening.close();$('game').inert=false;started=true;
 player={x:UGBEATS.x-1.4,z:UGBEATS.z+1.2,yaw:Math.PI};
 applyGrid('all-lit');choose();
}else if(ugbeatsTest||(testRun&&liveTrial(location.search))){
 opening.close();$('game').inert=false;started=true;
 recruitLeft(reunion);leaveAfterReunion(reunion);bambooRestoredThisRun=labRestoredThisRun=labMissionDone=porchReplaced=true;
 done.add(LAB_ID);done.add(BAMBOO_ID);wireTask='restored';
 last=performance.now()-2500;beginSunnyDay();morningNotice=false;
 player=ugbeatsTest?{x:-43,z:16.2,yaw:Math.PI}:{x:LIVE_GENERATOR.x+2.1,z:LIVE_GENERATOR.z+.55,yaw:0};
 buddy={x:player.x+1,z:player.z+.5,yaw:player.yaw};
 weather=sunriseWeather(weather,1,false);applyGrid('all-lit');choose();
}
if(bakeryTrial(location.search)){
 opening.close();$('game').inert=false;started=true;
 recruitLeft(reunion);leaveAfterReunion(reunion);bambooRestoredThisRun=labRestoredThisRun=labMissionDone=porchReplaced=true;
 for(const i of MISSION_ORDER)if(i!==BAKERY_JOB)done.add(i);
 wireTask='restored';livePowered=true;solarStage='done';renewable='done';daySince=performance.now()-3000;
 player={x:BAKERY_DOOR.x,z:BAKERY_DOOR.z,yaw:Math.PI/2};buddy={x:player.x-1.5,z:player.z+.65,yaw:player.yaw};
 weather=sunriseWeather(weather,1,false);applyGrid('all-lit');choose();
}
if(testRun&&kitchenTrial(location.search)){
 opening.close();$('game').inert=false;started=true;
 recruitLeft(reunion);leaveAfterReunion(reunion);bambooRestoredThisRun=labRestoredThisRun=labMissionDone=porchReplaced=true;
 for(const i of MISSION_ORDER)done.add(i);
 wireTask='restored';livePowered=true;solarStage='done';renewable='done';daySince=performance.now()-3000;
 const scenario=new URLSearchParams(location.search).get('scenario'),farmTest=scenario==='kitchen-farm'||scenario==='onigiri-farm',riceTest=scenario==='onigiri';
 farm=readFarm({since:Date.now()-18000,counts:farmTest?{}:riceTest?{rice:1}:{carrot:2,pumpkin:2}},true);
 const here=scenario==='onigiri-farm'?RICE:farmTest?CROPS.find(c=>c.id==='carrot'):HOME;
 player={x:here.x,z:here.z,yaw:Math.PI/2};buddy={x:player.x+1,z:player.z+.8,yaw:player.yaw};
 weather=sunriseWeather(weather,1,false);applyGrid('all-lit');choose();if(!farmTest)home.open();
}
if(fishTrial(location.search)){
 opening.close();$('game').inert=false;started=true;
 recruitLeft(reunion);leaveAfterReunion(reunion);bambooRestoredThisRun=labRestoredThisRun=labMissionDone=porchReplaced=true;
 for(const i of MISSION_ORDER)done.add(i);
 wireTask='restored';livePowered=true;solarStage='done';renewable='done';daySince=performance.now()-3000;
 const grillTest=new URLSearchParams(location.search).get('spot')==='grill',here=grillTest?GRILL_SPOT:FISH_SPOT;
 if(grillTest)fishLog=recordFish(readFishLog(), 'ayu',21);
 player={x:here.x,z:here.z,yaw:Math.PI/2};buddy={x:player.x-1.1,z:player.z+.75,yaw:player.yaw};
 weather=sunriseWeather(weather,1,false);applyGrid('all-lit');choose();
}
const somenTest=somenTrial(location.search);
if(somenTest||skyTrial(location.search)){
 opening.close();$('game').inert=false;started=true;
 recruitLeft(reunion);leaveAfterReunion(reunion);bambooRestoredThisRun=labRestoredThisRun=labMissionDone=porchReplaced=true;
 for(const i of MISSION_ORDER)done.add(i);
 wireTask='restored';livePowered=true;solarStage='done';renewable='done';daySince=performance.now()-3000;
 const trialSpot=somenTest?SOMEN_SPOT:SKY_SEED;
 player={x:trialSpot.x-1.8,z:trialSpot.z,yaw:Math.PI/2};buddy={x:player.x-1.3,z:player.z+1,yaw:player.yaw};
 weather=sunriseWeather(weather,1,false);applyGrid('all-lit');choose();bossDefeated=true;skyProgress=skyStory(somenTest?'born':skyProgress,true);
}
if(testRun&&new URLSearchParams(location.search).get('scenario')==='audio-breaker'){
 opening.close();$('game').inert=false;started=true;
 recruitLeft(reunion);leaveAfterReunion(reunion);bambooRestoredThisRun=labRestoredThisRun=labMissionDone=porchReplaced=true;
 done.add(LAB_ID);done.add(BAMBOO_ID);wireTask='restored';breakerTripped=true;
 player={...HOME,yaw:Math.PI/2};buddy={x:player.x+1,z:player.z+.8,yaw:player.yaw};
 weather=sunriseWeather(weather,1,false);applyGrid('all-lit');choose();home.open();
}
if(testRun&&['audio-reunion','restore-cheer'].includes(new URLSearchParams(location.search).get('scenario'))){
 const reunionQA=new URLSearchParams(location.search).get('scenario')==='audio-reunion';
 opening.close();$('game').inert=false;started=true;done.add(LAB_ID);
 player={...HOME,yaw:Math.PI/2};buddy={x:player.x+1,z:player.z+.8,yaw:player.yaw};applyGrid('all-lit');
 if(reunionQA)home.open();
 else{
  recruitLeft(reunion);leaveAfterReunion(reunion);bambooRestoredThisRun=true;done.add(BAMBOO_ID);
  reunion.outdoorAt=performance.now()-39000;weather=weatherAt(39,true);applyGrid('lab-out');beginRestoreStory();
 }
 choose();
}
const bossTrial=rematchTrial(location.search);
const cageTrial=testRun&&new URLSearchParams(location.search).get('scenario')==='cage';
const caveLightTrial=testRun&&new URLSearchParams(location.search).get('scenario')==='cave-light';
const plasmaTrial=testRun&&new URLSearchParams(location.search).get('scenario')==='plasma-bell';
if(bossTrial||stage3Trial||cageTrial||plasmaTrial||caveLightTrial||stageTwoTest(location.search)){
 opening.close();$('game').inert=false;started=true;
 recruitLeft(reunion);leaveAfterReunion(reunion);bambooRestoredThisRun=labRestoredThisRun=labMissionDone=porchReplaced=true;
 for(const i of MISSION_ORDER)done.add(i);
 wireTask='restored';livePowered=true;solarStage='done';renewable='done';daySince=performance.now()-3000;
 applyGrid('all-lit');choose();if(bossTrial){returnedFromStage3=true;openCave('rematch');}else if(stage3Trial)openCave(true);else if(cageTrial)openCave('cage-test');else if(plasmaTrial)openCave('plasma-test');else if(caveLightTrial)openCave('cave-light-test');else playEnding(mikanJoined);
}
if(testRun&&['bamboo-hints','porch-hint'].includes(new URLSearchParams(location.search).get('scenario'))){
 const porchTest=new URLSearchParams(location.search).get('scenario')==='porch-hint';
 opening.close();$('game').inert=false;started=true;recruitLeft(reunion);leaveAfterReunion(reunion);
 bambooRestoredThisRun=true;done.add(BAMBOO_ID);reunion.outdoorAt=performance.now()-39000;weather=weatherAt(39,true);
 player={...(porchTest?PORCH_STOP:LAB_ENTRY),yaw:Math.PI/2};buddy={x:player.x+1,z:player.z+.6,yaw:player.yaw};
 labRestoredThisRun=labMissionDone=spareBulb=porchTest;porchReplaced=false;applyGrid(porchTest?'all-lit':'lab-out');choose();
 if(!porchTest)room.open(true,false,true);
}
ui();initPatrolAudio({scene:patrolMusic,test:testRun});requestAnimationFrame(frame);
