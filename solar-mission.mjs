export const ELECTRIC=Object.freeze({id:'electric',name:'でんきやさん',x:-8.15,z:-9.8,bx:-14.1,bz:-9.8,w:9.2,d:7.0,h:4.3,reach:3.0,color:0x86b1b3,trim:0x526f88,mark:'⚡'});
export const CONVENIENCE=Object.freeze({id:'convenience',name:'コンビニ',x:10.9,z:.40,bx:10.9,bz:4.65,w:9.6,d:5.6,h:4.0,reach:3,color:0xe9d9a6,trim:0x7aa078,mark:'◇'});
export const BURGER=Object.freeze({id:'burger',name:'バーガーショップ',x:21.7,z:.40,bx:21.7,bz:4.65,w:8.1,d:5.6,h:4.1,reach:3,color:0xedb194,trim:0xbd7763,mark:'≋'});
export const BAKERY=Object.freeze({id:'bakery',name:'パンやさん',x:-19.76,z:-9.45,bx:-25.45,bz:-9.45,w:8.5,d:5.65,h:3.85,reach:2.45,color:0xe4bd86,trim:0xb36d59,mark:'♨'});
export const CAR_SHOP=Object.freeze({id:'cars',name:'くるまやさん',x:8.55,z:-15.85,bx:13.5,bz:-15.85,w:7.70,d:5.40,h:4.10,reach:2.7,color:0xc8bbd9,trim:0x8a7c9d});
export const SOLAR_PARK=Object.freeze({x:6.70,z:-12.85,yaw:0,speed:0,kind:'solar'});
export const CENTRAL_SHOPS=Object.freeze([ELECTRIC,CONVENIENCE,BURGER,BAKERY,CAR_SHOP]);
export const shopAt=p=>CENTRAL_SHOPS.find(s=>Math.hypot(p.x-s.x,p.z-s.z)<=s.reach);
export const solarTarget=s=>s==='pickup'?ELECTRIC:s==='carry'?CONVENIENCE:null;
export function solarAdvance(stage,event){
 return stage==='wait'&&event==='day'?'pickup':stage==='pickup'&&event==='take'?'carry':stage==='carry'&&event==='install'?'done':stage;
}
export function sunriseWeather(weather,c,blackout){
 if(blackout||c===null)return weather;
 const k=Math.max(0,Math.min(1,c));
 const blend=k*k*(3-2*k);
 return {...weather,phase:'day',cloud:weather.cloud*(1-blend),night:weather.night*(1-blend),rain:0,flash:0,dark:false,ready:true};
}
