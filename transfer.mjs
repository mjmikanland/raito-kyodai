export function transferStatus({started,storyLock,labPower,homePower}){
 if(!started)return 'さいしょの ミッションが おわったら つかえるよ。';
 if(storyLock)return 'いまの ミッションを おわらせてから つかおう。';
 if(!labPower||!homePower)return 'りょうほうの でんきが つくと つかえるよ。';
 return '';
}
