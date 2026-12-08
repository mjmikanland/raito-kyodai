import assert from 'node:assert/strict';
import {weatherAt,weatherMessage,secondStorm} from './dist/weather.mjs';
import {sunriseWeather} from './dist/solar-mission.mjs';
assert.equal(weatherMessage(weatherAt(0).phase,0),'');
assert.equal(weatherMessage(sunriseWeather(weatherAt(0),1,false).phase,0),'');
assert.equal(weatherMessage(weatherAt(20).phase,20),'あめと かみなり！');
assert.equal(weatherMessage(weatherAt(30).phase,30),'ていでん はっせい！');
assert.equal(weatherMessage(weatherAt(37).phase,37),'');
assert.equal(weatherMessage(sunriseWeather(weatherAt(36),.5,false).phase,36),'');
for(const [now,want] of [[3199,''],[3200,'あめが やんだよ！'],[6399,'あめが やんだよ！'],[6400,'']]){
 const strike=secondStorm(now,1000);
 assert.equal(weatherMessage('day',42,strike.out,strike.rainNote),want);
}
console.log('Day and post-notice stay blank; storm, blackout, and end-of-rain remain timed.');
