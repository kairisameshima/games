(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=-20.8,t=1.35,n=3.2,r=18e3,i=520,a={bullpen:{file:`closing-bell.mp3`,bars:32,total:48,tempo:150,loudness:-7.2},suite:{file:`closing-bell.mp3`,bars:16,total:48,tempo:150,from:32,loudness:-7.2},roadshow:{file:`roadshow.mp3`,bars:32,total:34,tempo:160,loudness:-10.9},dinner:{file:`dinner.mp3`,bars:32,total:34,tempo:126,loudness:-10.9},offsite:{file:`offsite.mp3`,bars:32,total:34,tempo:144,loudness:-11.3},closing:{file:`closing.mp3`,bars:32,total:34,tempo:152,loudness:-11.6},boss:{file:`boss.mp3`,bars:24,total:26,tempo:165,loudness:-11.2}},o=1105/44100,s={bullpen:`bullpen`,corner:`suite`,checkin:`roadshow`,walkway:`roadshow`,escalator:`roadshow`,chase:`roadshow`,cabin:`roadshow`,dining:`dinner`,courses:`dinner`,kitchen:`dinner`,lift:`offsite`,piste:`offsite`,pursuit:`offsite`,elevator:`closing`,penthouse:`closing`,helipad:`closing`,ending:`suite`},c=.6,l=.92,u=class{muted=!1;context;master;effects;echo;music;filter;noise;songs=new Map;playing;wanted;paused=!1;pan=0;lastKey=0;lastPulse=0;ducked=!1;enable(){!this.context&&window.AudioContext&&this.build(new AudioContext),!this.paused&&this.context?.state===`suspended`&&this.context.resume()}build(e){this.context=e;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.16,n.connect(e.destination),this.master=e.createGain(),this.master.gain.value=Number(!this.muted),this.master.connect(n),this.effects=e.createGain(),this.effects.gain.value=t,this.effects.connect(this.master),this.filter=e.createBiquadFilter(),this.filter.type=`lowpass`,this.filter.frequency.value=r,this.music=e.createGain(),this.music.gain.value=1,this.music.connect(this.filter).connect(this.master),this.noise=e.createBuffer(1,e.sampleRate,e.sampleRate);let i=this.noise.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;let a=e.createConvolver(),o=e.createBuffer(2,e.sampleRate*.9,e.sampleRate);for(let e=0;e<2;e++){let t=o.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.4}a.buffer=o,this.echo=e.createGain(),this.echo.gain.value=.16,this.echo.connect(a).connect(this.master)}toggle(){this.muted=!this.muted,this.enable(),this.context&&this.master?.gain.setTargetAtTime(Number(!this.muted),this.context.currentTime,.02)}pause(e){this.paused=e,e?this.context?.suspend():this.context?.resume()}score(e,t=!1){this.paused=!1,this.enable();let n=t?`boss`:e?s[e]:void 0;this.wanted=n,n===this.playing?.name&&n||this.fade(),n&&n!==this.playing?.name&&this.begin(n)}fade(){let{playing:e,context:t}=this;e&&t&&(e.gain.gain.setTargetAtTime(0,t.currentTime,.18),e.source.stop(t.currentTime+1),this.playing=void 0)}async begin(t){let{context:n,music:r}=this;if(!n||!r)return;let i=a[t];for(let e of this.songs.keys())e!==i.file&&e!==a.boss.file&&this.songs.delete(e);try{let s=await this.song(n,i.file);if(this.wanted!==t||this.playing?.name===t)return;let c=240/i.tempo,l=n.createBufferSource();l.buffer=s,l.loop=!0;let u=s.duration-i.total*c>o*.8;l.loopStart=(i.from??0)*c+(u?o:0),l.loopEnd=l.loopStart+i.bars*c;let d=n.createGain();d.gain.value=0,d.gain.setTargetAtTime(10**((e-i.loudness)/20),n.currentTime,.12),l.connect(d).connect(r),l.start(0,l.loopStart),this.playing={source:l,gain:d,name:t},t!==`boss`&&await this.song(n,a.boss.file)}catch(e){console.warn(`Music could not be loaded`,e)}}song(e,t){let n=this.songs.get(t);return n||(n=d(e,t),this.songs.set(t,n),n.catch(()=>this.songs.delete(t))),n}sting(e){if(this.context&&!this.muted){this.pan=0,this.thump(e?62:90,.7,1),this.hiss({from:5200,to:500,seconds:.5,level:.3,width:.5});for(let[t,n]of(e?[147,175,220,294]:[220,277,330,440]).entries())this.tone({from:n,seconds:e?.9:.5,level:.2,type:`sawtooth`,delay:t*.012})}}duck(e){this.ducked=e,this.context&&this.music?.gain.setTargetAtTime(e?.45:1,this.context.currentTime,.25)}follow(e,t){let{context:n,filter:a}=this;if(!n||!a)return;this.playing?.source.playbackRate.setTargetAtTime(t?c:1,n.currentTime,t?.05:.12),this.ducked||this.music?.gain.setTargetAtTime(e.fighting?1:.74,n.currentTime,.3),this.pulse(e);let o=e.special?900:e.covered?i:r;if(a.frequency.setTargetAtTime(o,n.currentTime,.07),!e.covered||e.ammo===6)return;let s=Math.floor(e.time*15);s!==this.lastKey&&(this.lastKey=s,this.pan=Math.sin(s*2.1)*.3,this.hiss({from:2600+s*331%1500,to:1500,seconds:.022,level:.26,width:1.6}),this.tone({from:190+s*47%60,seconds:.018,level:.12,type:`square`}))}pulse(e){if(e.life!==1)return;let t=Math.floor(e.time/l);t!==this.lastPulse&&(this.lastPulse=t,this.pan=0,this.thump(74,.16,.8),this.thump(62,.2,.6,.2))}hear(e,t){if(this.context&&!this.muted)switch(this.pan=Math.max(-.8,Math.min(.8,(t/innerWidth*2-1)*.8)),e.type){case`shot`:this.flick(e.document);break;case`empty`:this.tick(1100),this.tick(800,.05);break;case`hit`:this.smack(e.zone===`head`,e.document===2);break;case`out`:this.knockout(e.zone,e.document,e.enemy.kind===`boss`);break;case`blocked`:this.tone({from:740,to:700,seconds:.16,level:.3,type:`square`}),this.tone({from:1130,to:1080,seconds:.22,level:.22,type:`triangle`}),this.hiss({from:3200,to:2400,seconds:.05,level:.4});break;case`unguarded`:this.hiss({from:5200,to:900,seconds:.32,level:.45,width:.5});for(let e=0;e<5;e++)this.tone({from:900+e*370,to:700+e*300,seconds:.1,level:.16,type:`triangle`,delay:.02+e*.035});this.thump(150,.2,.7);break;case`aim`:this.tone({from:e.enemy.heavy?180:420,to:e.enemy.heavy?420:760,seconds:.22,level:.26,type:`triangle`});break;case`throw`:this.hiss({from:500,to:e.flight.heavy?900:1900,seconds:.34,level:e.flight.heavy?1:.8,width:1.2});break;case`rejected`:this.hiss({from:3600,to:1300,seconds:.09,level:.6}),e.flight.health<=0?this.chime([988,1480],.045,.2):this.thump(190,.1,.6);break;case`hurt`:this.thump(120,.34,1),this.hiss({from:1800,to:300,seconds:.24,level:.5,width:.6}),this.tone({from:196,to:92,seconds:.42,level:.32,type:`sawtooth`}),this.tone({from:208,to:98,seconds:.42,level:.26,type:`sawtooth`});break;case`dodged`:this.hiss({from:1900,to:340,seconds:.26,level:.9,width:1}),e.perfect&&this.chime([784,988,1175,1568],.04,.2);break;case`loaded`:this.thump(210,.09,.8),this.hiss({from:1600,to:600,seconds:.05,level:.7}),this.chime([660,990],.05,.18,.06);break;case`pickup`:this.chime(e.kind===`espresso`?[523,784,1047,1568,2093]:[659,880,1319],.05,.26);break;case`charged`:this.chime([392,523,659,784,1047],.055,.2);break;case`special`:this.tone({from:110,to:880,seconds:.6,level:.16,type:`sawtooth`}),this.hiss({from:300,to:6e3,seconds:.66,level:.3,width:.7});for(let e=0;e<9;e++)this.hiss({from:900,to:3400,seconds:.12,level:.24,delay:.2+e*.075});this.thump(90,.6,.7,.7);break;case`slam`:this.thump(80,.5,1),this.hiss({from:2600,to:300,seconds:.5,level:.5,width:.4});for(let e=0;e<6;e++)this.tone({from:500+e*211%700,to:300,seconds:.07,level:.2,type:`square`,delay:.05+e*.045});break;case`phase`:this.tone({from:98,to:147,seconds:.6,level:.22,type:`sawtooth`}),this.tone({from:99.5,to:150,seconds:.6,level:.22,type:`sawtooth`}),this.thump(70,.6,.7);break;case`complaint`:for(let[e,t]of[311,294,277,233].entries())this.tone({from:t,to:t*.96,seconds:e===3?.5:.17,level:.28,type:`sawtooth`,delay:e*.17});break;case`enter`:e.enemy.kind!==`boss`&&this.tone({from:260,to:520,seconds:.09,level:.09,type:`triangle`});break;case`clear`:this.chime([523,659,784,1047],.045,.22),this.thump(130,.16,.5);break;case`travel`:this.hiss({from:300,to:2600,seconds:.6,level:.4,width:.8});break;case`review`:for(let e=0;e<8;e++)this.tick(1500+e*37,e*.07);this.thump(100,.3,.7,.72);break;case`won`:this.chime([523,659,784,1047,1319,1568],.11,.3);break;case`lost`:for(let[e,t]of[392,370,349,262].entries())this.tone({from:t,to:t*.97,seconds:e===3?.8:.26,level:.3,type:`sawtooth`,delay:e*.26})}}flick(e){let t=.94+Math.random()*.12;this.hiss({from:1500*t,to:5600*t,seconds:.055,level:.55,width:1.1}),this.tone({from:(e===2?210:300)*t,to:70,seconds:e===2?.16:.09,level:e===2?1:.75})}smack(e,t){this.hiss({from:2800,to:700,seconds:.07,level:.8,width:.7}),this.thump(t?130:210,t?.2:.1,t?1:.7),e&&this.chime([1319,1976],.03,.24)}knockout(e,t,n){this.smack(e===`head`,t===2||n),this.tone({from:520,to:110,seconds:.32,level:.22,type:`square`,delay:.02});for(let e=0;e<6;e++)this.hiss({from:2400+e*300,to:1500,seconds:.05,level:.2-.025*e,delay:.12+e*.055+Math.random()*.02});this.thump(95,.16,.5,.5),e===`paper`&&this.hiss({from:5200,to:1800,seconds:.16,level:.6,width:2}),t===2&&this.hiss({from:1500,to:160,seconds:.34,level:.4,width:.4}),n&&(this.thump(60,.9,1),this.chime([392,494,587,784,988,1175],.07,.3,.25))}tick(e,t=0){this.tone({from:e,to:e*.7,seconds:.022,level:.35,type:`square`,delay:t})}thump(e,t,n,r=0){this.tone({from:e,to:e*.38,seconds:t,level:n,delay:r})}chime(e,t,n,r=0){for(let[i,a]of e.entries())this.tone({from:a,seconds:.32,level:n,type:`triangle`,delay:r+i*t}),this.tone({from:a*2.01,seconds:.18,level:n*.35,delay:r+i*t})}tone({from:e,to:t=e,seconds:n,level:r,type:i=`sine`,delay:a=0}){let o=this.context,s=o.currentTime+a,c=o.createOscillator();c.type=i,c.frequency.setValueAtTime(e,s),t!==e&&c.frequency.exponentialRampToValueAtTime(Math.max(20,t),s+n),this.voice(c,s,n,r)}hiss({from:e,to:t,seconds:r,level:i,width:a=.9,delay:o=0,type:s=`bandpass`}){let c=this.context,l=c.currentTime+o,u=c.createBufferSource();u.buffer=this.noise,u.loop=!0;let d=c.createBiquadFilter();d.type=s,d.Q.value=a,d.frequency.setValueAtTime(e,l),d.frequency.exponentialRampToValueAtTime(t,l+r),u.connect(d),this.voice(u,l,r,i*n,d,Math.random()*.8)}voice(e,t,n,r,i=e,a=0){let o=this.context,s=o.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(r,t+.004),s.gain.exponentialRampToValueAtTime(8e-4,t+n);let c=o.createStereoPanner();c.pan.value=this.pan,i.connect(s).connect(c),c.connect(this.effects),c.connect(this.echo),e instanceof AudioBufferSourceNode?e.start(t,a):e.start(t),e.stop(t+n+.02)}};async function d(e,t){let n=await fetch(`./${t}`);if(!n.ok)throw Error(`Soundtrack returned ${n.status}`);return e.decodeAudioData(await n.arrayBuffer())}var f={a:`associate`,c:`consultant`,v:`vp`,m:`md`,i:`intern`,b:`boss`};function p(e){return e.split(`|`).map(e=>e.trim().split(` `).map(e=>({kind:f[e[0]],post:Number(e.slice(1))})))}var m=[`The Bullpen`,`The Roadshow`,`The Client Dinner`,`The Offsite`,`The Closing`],h=[{id:`bullpen`,chapter:1,name:`The Bullpen`,duration:30,lines:[`Fix the margins!`,`Blue, but bluer!`,`Make it pop!`,`One more slide!`,`Lose the logo!`,`Add a footnote!`,`Align the decimals!`,`Cut ten pages!`,`Check page 92!`,`Undo my edits!`],encounters:[{at:1.6,posts:[[-1.9,4.6,`desk`],[.35,5.6,`desk`],[2.3,4.9,`desk`]],waves:`a1 | a0 a2`},{at:6.4,posts:[[-2.3,5,`desk`],[2.1,5.2,`desk`],[0,7.6,`open`]],waves:`a0 a1 | a2 a0`,prop:`Mail cart`},{at:11.6,posts:[[-2.1,5,`left`],[.2,5.4,`desk`],[2.4,5.2,`right`]],waves:`a1 i0 | c2 a0`,pickup:`coffee`},{at:17,posts:[[0,5,`desk`],[-2.5,5.8,`desk`],[2.5,5.8,`desk`]],waves:`v0 | a1 a2`},{at:22.4,posts:[[-2.4,5.2,`desk`],[-.7,6.6,`desk`],[1,6.6,`desk`],[2.6,5.2,`desk`]],waves:`a0 a3 i1 | v2 a0`,prop:`Projector screen`},{at:27.4,posts:[[-1.7,5.2,`left`],[1.7,6,`right`],[0,7.4,`open`]],waves:`c0 c1 | m2 c0`}]},{id:`corner`,chapter:1,name:`Corner office`,duration:6,boss:{name:`Brad`,title:`Associate · Still online?`,health:18,lines:[`Just one tiny tweak!`,`Client loved it. Redo it!`,`I’m basically at the gym!`,`Can you hop on a call?`]},lines:[`Let’s align!`,`Circling back!`,`Pls fix. Thx.`,`Per my last email!`],encounters:[{at:2.4,posts:[[0,5.6,`desk`],[-2.5,4.8,`left`],[2.5,4.8,`right`]],waves:`b0 | a1 a2 | v1 c2`,pickup:`coffee`}]},{id:`checkin`,chapter:2,name:`JFK · Bag drop`,scene:`airport`,duration:27,hazards:[9.8,20.6],hazard:`LOW SIGN`,lines:[`Print my pass!`,`Rebook me!`,`Where’s page 12?`,`Check the baggage fees!`,`Is this priority?`,`Aisle seat. Now!`],encounters:[{at:2.2,posts:[[-2,5,`desk`],[2,5,`desk`],[0,8,`open`]],waves:`a0 a1 | c2 a0`},{at:7.2,posts:[[-2.4,5.2,`left`],[2.4,5.2,`right`],[0,6.8,`open`]],waves:`a0 a1 i2 | v2 a0`,prop:`Luggage cart`},{at:13,posts:[[-2,5,`desk`],[0,6.4,`desk`],[2,5,`desk`]],waves:`v1 a0 | c2 a0 | a1 a2`,pickup:`espresso`},{at:18.2,posts:[[-2.5,5.4,`left`],[-.8,7,`open`],[.9,7,`open`],[2.5,5.4,`right`]],waves:`i1 a0 a3 | c1 c2 | a0 a3`},{at:24,posts:[[-2,5,`desk`],[2,5,`desk`],[0,7.2,`open`]],waves:`a0 a1 | m2 a0 | c1 a0`,prop:`Luggage cart`}]},{id:`walkway`,chapter:2,name:`Express walkway`,duration:22,hazards:[7.6,16.6],hazard:`LOW SIGN`,lines:[`Walk me through it!`,`Forward the chain!`,`Move the deadline!`,`Next steps?`,`Take this offline!`],encounters:[{at:2,posts:[[-2.1,5.6,`open`],[2.1,5.6,`open`],[0,7.6,`open`]],waves:`c0 c1 | a2 c0`},{at:10,posts:[[-2.4,5.4,`left`],[2.4,5.4,`right`],[0,7,`open`]],waves:`a0 a1 | v2 i0 a1`,prop:`Luggage cart`},{at:19,posts:[[-2.4,5.2,`left`],[0,6.6,`open`],[2.4,5.2,`right`]],waves:`v0 v2 | c1 a0 | a2 a1`,pickup:`coffee`}]},{id:`escalator`,chapter:2,name:`Departures ↑`,duration:20,hazards:[12],hazard:`LOW SIGN`,lines:[`Escalate this!`,`Raise the ceiling!`,`Cut the overhead!`,`Rebuild the valuation!`,`Take it up a level!`],encounters:[{at:2.4,posts:[[-2.2,5.4,`open`],[2.2,5.4,`open`],[0,6.8,`open`]],waves:`a0 a1 | c2 a0`},{at:8.4,posts:[[-2.2,5,`open`],[2.2,5.6,`open`],[0,6.4,`open`]],waves:`v0 a2 | m1 a2 | a0`},{at:16,posts:[[-2.1,5.2,`desk`],[0,6.6,`desk`],[2.1,5.2,`desk`]],waves:`a0 a2 i1 | v1 c0 c2`}]},{id:`chase`,chapter:2,name:`Cart chase · F87`,scene:`gate`,duration:26,hazards:[8,17],hazard:`LOW SIGN`,lines:[`Faster turnaround!`,`Run the numbers!`,`Pull comps!`,`Book the fast track!`,`Final boarding!`],encounters:[{at:3,posts:[[-1.6,5.2,`ride`],[1.6,5.7,`ride`],[.1,7.8,`ride`]],waves:`a0 a1 | c2 a0`},{at:10.6,posts:[[-1.6,5.1,`ride`],[1.5,5.6,`ride`],[-.1,7.8,`ride`]],waves:`v0 a1 | a2 c0 | a1`,prop:`Luggage train`},{at:20,posts:[[-1.6,5.4,`ride`],[1.6,5.2,`ride`],[0,7,`ride`]],waves:`a0 a1 | m2 | c0 c1`,pickup:`coffee`}]},{id:`cabin`,chapter:2,name:`Seat 1A · Richard`,scene:`cabin`,duration:6,boss:{name:`Richard`,title:`Managing Director · Got a minute?`,health:26,lines:[`One tiny change!`,`While you’re up!`,`Quick question!`,`It’s a seven-hour flight!`]},lines:[`Chicken or the model?`,`Your tray is my desk!`,`Do you mind?`],encounters:[{at:2,posts:[[0,5.1,`desk`],[-1.72,3.9,`desk`],[1.66,4.2,`desk`],[-1.66,6.5,`desk`],[1.7,6.2,`desk`]],waves:`b0 | a1 a2 | v3 a4`,pickup:`coffee`}]},{id:`dining`,chapter:3,name:`Table for one`,scene:`dinner`,duration:20,hazards:[7.6],hazard:`FLAMBÉ`,lines:[`Expense this!`,`Split the bill!`,`Price the menu!`,`Send it back!`,`Another bottle!`],encounters:[{at:2,posts:[[-2.1,5.2,`desk`],[2.1,5.2,`desk`],[0,7,`open`]],waves:`a0 a1 | i2 a0 a1`},{at:10,posts:[[-2.3,5,`desk`],[0,6.4,`desk`],[2.3,5,`desk`]],waves:`v1 a0 | c2 a0 i1 | a0 a2`,prop:`Drinks cart`},{at:17,posts:[[-2.4,5.2,`left`],[0,6.4,`desk`],[2.4,5.2,`right`]],waves:`m1 a0 | c0 c2 | a1 a0`,pickup:`espresso`}]},{id:`courses`,chapter:3,name:`The tasting menu`,duration:20,hazards:[7.4,15],hazard:`FLAMBÉ`,lines:[`Spin the story!`,`New table please!`,`Check the margins!`,`More colour!`,`Less flavour!`],encounters:[{at:2,posts:[[-2.1,5.2,`desk`],[2.1,5.2,`desk`],[0,6.8,`desk`]],waves:`a0 a1 v2`},{at:9.6,posts:[[-2.4,5.4,`desk`],[0,6.6,`open`],[2.4,5.4,`desk`]],waves:`c1 a0 a2 | m1 i0 | a2 a0`,prop:`Dessert tower`},{at:17.4,posts:[[-2.2,5,`desk`],[0,6.8,`desk`],[2.2,5,`desk`]],waves:`v0 v2 | c1 a0 a2 | a1`}]},{id:`kitchen`,chapter:3,name:`Kitchen confidential`,duration:22,hazards:[8],hazard:`FLAMBÉ`,boss:{name:`Victoria`,title:`Vice President · 347 comments`,health:26,lines:[`These blues aren’t the same blue!`,`Comment 348!`,`I said medium rare!`,`Per my markup!`]},lines:[`Cook the books!`,`Hot off the press!`,`Cut the fat!`,`Another round!`],encounters:[{at:2.4,posts:[[-1.9,5,`desk`],[1.9,5,`desk`],[0,7,`open`]],waves:`a0 a1 | c2 i0 a1`},{at:11,posts:[[-1.9,5,`desk`],[1.9,5.6,`desk`],[0,7,`open`]],waves:`m2 a0 | v0 v1 | c2 a0`,prop:`Pot rack`,pickup:`coffee`},{at:19,posts:[[0,5.4,`desk`],[-2,5,`desk`],[2,5,`desk`]],waves:`b0 | a1 c2 | v1 a2`}]},{id:`lift`,chapter:4,name:`First chair`,scene:`alps`,duration:20,hazards:[8],hazard:`LOW BEAM`,lines:[`Lift the guidance!`,`Check the altitude!`,`Where’s the upside?`,`Quantify the drop!`,`Peak valuation!`],encounters:[{at:2.4,posts:[[-2.1,5.2,`ride`],[2.1,6,`ride`],[0,8.4,`ride`]],waves:`a0 a1 | c2 a0`},{at:10,posts:[[-2.1,5.6,`ride`],[2.1,5,`ride`],[0,7.8,`ride`]],waves:`v0 a1 | a2 i0 a1 | c2 a0`,prop:`Fondue cabin`},{at:17,posts:[[-2.1,5,`ride`],[2.1,5.4,`ride`],[0,7.4,`ride`]],waves:`m2 a0 | c1 v0`,pickup:`coffee`}]},{id:`piste`,chapter:4,name:`Black diamond`,duration:22,hazards:[7.4,15.4],hazard:`LOW BEAM`,lines:[`Model the downside!`,`Smooth the curve!`,`Stress test it!`,`Find the bottom!`,`Steeper returns!`],encounters:[{at:2,posts:[[-1.9,5.2,`ride`],[1.9,5.6,`ride`],[0,7.6,`ride`]],waves:`a0 a1 c2`},{at:9.4,posts:[[-1.9,5.2,`ride`],[1.8,5.2,`ride`],[0,7.2,`ride`]],waves:`c0 c1 | v2 a0 | a1 a0`,prop:`Giant snowball`},{at:18,posts:[[-1.9,5.4,`ride`],[1.9,5.2,`ride`],[0,7.2,`ride`]],waves:`v0 m1 | c2 a0 c1`,pickup:`espresso`}]},{id:`pursuit`,chapter:4,name:`Snowmobile pursuit`,duration:22,hazards:[7.4,15.4],hazard:`LOW BEAM`,lines:[`Catch me up!`,`Chase legal!`,`Who’s driving?`,`Run it again!`,`Cut them off!`],encounters:[{at:2,posts:[[-1.8,5.2,`ride`],[1.8,5.6,`ride`],[0,8,`ride`]],waves:`a0 a1 | v2 c0`},{at:9.6,posts:[[-1.9,5.2,`ride`],[1.8,5.2,`ride`],[0,7.6,`ride`]],waves:`m2 c0 | a1 a0 c2`,prop:`Champagne sled`},{at:18,posts:[[-1.9,5.2,`ride`],[1.9,5.4,`ride`],[0,7.4,`ride`]],waves:`v0 v1 | m2 c0 | a0 a1`,pickup:`coffee`}]},{id:`elevator`,chapter:5,name:`Express lift`,scene:`closing`,duration:20,hazards:[8],hazard:`LOW BEAM`,lines:[`Elevator pitch!`,`Round it up!`,`Drop the floor!`,`Send upstairs!`,`Top line first!`],encounters:[{at:2,posts:[[-1.5,5.2,`open`],[1.5,5.2,`open`],[0,6.6,`open`]],waves:`c0 c1 | a2 v0`},{at:10,posts:[[-1.6,5,`open`],[1.6,5,`open`],[0,6.6,`open`]],waves:`m2 a0 | v0 c1 i2 | a0 a1`},{at:17,posts:[[-1.6,5.2,`open`],[1.6,5.2,`open`],[0,6.6,`open`]],waves:`v0 v1 | c2 m0 | a1 a2`,pickup:`espresso`}]},{id:`penthouse`,chapter:5,name:`Board approval`,duration:22,hazards:[7.6,15.6],hazard:`PROJECTOR`,lines:[`Find the minutes!`,`Do we have quorum?`,`Sign here!`,`Get the CEO!`,`Motion to redo it!`],encounters:[{at:2,posts:[[-2.2,5,`desk`],[2.2,5,`desk`],[0,7,`desk`]],waves:`a0 a1 m2`},{at:10,posts:[[-2.3,5.2,`desk`],[-.8,6.6,`desk`],[.9,6.6,`desk`],[2.3,5.2,`desk`]],waves:`v0 v3 i1 | c1 c2 a0 | a3 m1`,prop:`Chandelier`},{at:18.4,posts:[[-2.3,5.2,`left`],[0,6.6,`desk`],[2.3,5.2,`right`]],waves:`m1 c0 c2 | v0 v2 | m1 a0`,pickup:`coffee`}]},{id:`helipad`,chapter:5,name:`Final approach`,duration:8,boss:{name:`Richard`,title:`Managing Director · Back to v1`,health:40,lines:[`Actually, v6!`,`Print all 600!`,`Now change it back!`,`Email it too!`,`Where’s my pen?`]},lines:[`Clear for signing!`,`Get the pens!`,`Final comments!`,`Last revision!`],encounters:[{at:2.4,posts:[[0,6.4,`open`],[-2.5,5.4,`desk`],[2.5,5.4,`desk`],[-1.4,7.4,`open`],[1.4,7.4,`open`]],waves:`b0 | a1 a2 | v1 c2 | m3 a4`,pickup:`coffee`}]}],g=[`Slide`,`Memo`,`Deck`],_=.3,v=.13,y=.075,b=6,x=1.5,S=1.7,C=.5,w=.3,T=5,E=5,D=.74,O=100,ee=1.25,k=3,te={associate:{health:1,aim:1,enter:.5,volley:1,rest:1},consultant:{health:1,aim:.62,enter:.7,volley:1,rest:.5},vp:{health:3,aim:1.05,enter:.65,volley:1,rest:1.1},md:{health:4,aim:.95,enter:.8,volley:3,rest:1.3},intern:{health:1,aim:1,enter:.6,volley:0,rest:1},boss:{health:12,aim:.85,enter:1.1,volley:1,rest:.8}},ne=[1.9,1.6,1.42,1.28,1.16],A=[.95,.86,.79,.73,.68],re=[.95,.72,.58,.48,.4],ie=[1,2,3,3,4],ae=[0,1,1,1,1],oe=[[1,1,3],[1,3,1,-1],[3,-1,1,3]],se=3,ce=class{kind;serial;fullHealth;post;from;stance;state=`enter`;clock=0;health;guarding;line=``;aim=0;aimLength=1;heavy=!1;throwsLeft=0;thrown=0;rejected=0;attack=0;phase=0;roaring=!1;constructor(e,t,n,r,i){this.serial=e,this.kind=t,this.post=this.from=n,this.stance=r,this.health=this.fullHealth=i,this.guarding=t===`vp`}get hostile(){return this.kind!==`intern`&&this.state!==`out`&&this.state!==`leave`}get exposed(){return this.state===`out`||this.state===`hide`?!1:this.state!==`enter`||this.clock>te[this.kind].enter*.35}get enterSeconds(){return te[this.kind].enter}become(e){this.state=e,this.clock=0,this.roaring=!1,e!==`aim`&&(this.aim=0)}};function le(){return{shots:0,hits:0,headlines:0,rejected:0,hurt:0,best:0,seconds:0}}var ue=[`Needs improvement`,`Meets expectations`,`Exceeds expectations`,`Partner track`];function de(e){let t=e.shots?e.hits/e.shots:1;return Number(t>=.6)+Number(t>=.8&&e.hurt<=2)+Number(t>=.8&&e.hurt===0)}var fe=class{mode=`title`;time=0;stop=0;rail=0;intro=0;pace=0;encounter=-1;fighting=!1;warning=``;propReady=!1;pickup;score=0;combo=0;cleared=0;life=5;vacation=3;ammo=6;cover=0;hiding=!1;kick=0;synergy=0;special=0;caffeine=0;enemies=[];flights=[];review=le();tell;waves=[];queue=[];wave=0;spawnDelay=0;aimDelay=0;hazard=0;reload=0;cooldown=0;coveredFor=0;mercy=0;departing=0;serial=0;shots=0;spoken=0;leniency=1;constructor(e){this.tell=e}get beat(){return h[this.stop]}get place(){return this.beat.encounters[this.encounter]}get document(){return this.shots%g.length}get multiplier(){return Math.min(E,1+Math.floor(this.combo/T))}get covered(){return this.cover>C}get boss(){return this.enemies.find(e=>e.kind===`boss`&&e.state!==`out`)}get hostiles(){return this.enemies.reduce((e,t)=>e+Number(t.hostile),0)}get canFire(){return this.mode===`play`&&!this.hiding&&this.cover<.25&&this.cooldown<=0&&!this.special&&this.intro===1&&!this.departing}start(e=0){this.mode=`play`,this.stop=e,this.tell({type:`travel`})}fire(e){if(!this.canFire)return;if(!this.ammo){this.cooldown=v,this.tell({type:`empty`});return}let{document:t}=this;this.cooldown=this.caffeine?y:v,this.caffeine||this.ammo--,this.kick=1,this.shots++,this.review.shots++,this.tell({type:`shot`,document:t,struck:e}),e?(this.review.hits++,e===`prop`?this.slam():e===`pickup`?this.collect():`flight`in e?this.reject(e.flight,t):this.strike(e.enemy,e.zone,t)):(this.combo=0,this.tell({type:`miss`}))}replyAll(){this.mode!==`play`||this.synergy<1||this.special||!this.fighting||(this.synergy=0,this.special=ee,this.tell({type:`special`}))}resume(){this.vacation--,this.score=Math.floor(this.score*.8/50)*50,this.life=5,this.ammo=6,this.mercy=2,this.flights.length=0,this.leniency=1.25;for(let e of this.enemies)e.hostile&&e.become(`stagger`);this.mode=`play`}update(e){if(this.mode===`play`){if(this.time+=e,this.review.seconds+=e,this.cooldown=Math.max(0,this.cooldown-e),this.mercy=Math.max(0,this.mercy-e),this.caffeine=Math.max(0,this.caffeine-e),this.kick=Math.max(0,this.kick-e*5),this.duck(e),this.intro<1)this.intro=Math.min(1,this.intro+e/x);else if(this.special){let t=this.special;this.special=Math.max(0,this.special-e);let n=.7;t>n&&this.special<=n&&this.broadcast()}else if(this.departing){this.departing-=e;for(let t of this.enemies)t.clock+=e;this.departing<=0&&this.advance()}else{this.travel(e),this.fly(e);for(let t of this.enemies)this.act(t,e);this.enemies.some(e=>this.finished(e))&&(this.enemies=this.enemies.filter(e=>!this.finished(e))),this.fighting&&this.direct(e)}}}duck(e){let t=this.intro===1&&!this.departing&&!this.special;this.cover=Math.max(0,Math.min(1,this.cover+(this.hiding&&t?1:-1)*e*7.5)),this.coveredFor=this.covered?this.coveredFor+e:0,!this.hiding||!t||this.ammo===6?this.reload=0:(this.reload+=e,this.reload<_||(this.reload-=_,this.ammo++,this.tell({type:`slide`}),this.ammo===6&&this.tell({type:`loaded`})))}travel(e){let{beat:t}=this,n=t.encounters[this.encounter+1],r=this.fighting?this.place.at:n?.at??t.duration,i=r-this.rail;this.pace=Math.min(this.pace+e*2.4,Math.sqrt(Math.max(0,i)*2.6)+.06,1.15),this.rail=Math.min(r,this.rail+this.pace*e),this.watchHazard(t),this.fighting||this.rail<r-.004||this.mode!==`play`||(this.rail=r,this.pace=0,n?this.arrive():this.depart())}watchHazard(e){let t=e.hazards?.[this.hazard];t!==void 0&&(this.warning=this.rail>=t-S?e.hazard:``,this.rail<t||(this.warning=``,this.hazard++,this.covered?this.dodge():this.hurt()))}arrive(){this.encounter++;let e=this.place;this.fighting=!0,this.waves=p(e.waves),this.queue=[...this.waves[0]],this.wave=0,this.spawnDelay=.1,this.aimDelay=.5,this.propReady=e.prop!==void 0,this.pickup=e.pickup,this.tell({type:`stop`})}depart(){let{review:e}=this,t=h[this.stop+1]?.chapter!==this.beat.chapter;if(this.departing=.7,!t)return;let n=de(e)*500;this.score+=n,this.departing=1.2,this.tell({type:`review`,review:e,bonus:n})}advance(){if(this.departing=0,this.stop===h.length-1){this.mode=`won`,this.tell({type:`won`});return}let{chapter:e}=this.beat;this.stop++,this.rail=this.intro=this.pace=this.hazard=this.reload=0,this.encounter=-1,this.enemies=[],this.flights=[],this.ammo=6,this.warning=``,this.beat.chapter!==e&&(this.life=5,this.review=le()),this.tell({type:`travel`})}direct(e){this.spawnDelay-=e,this.aimDelay-=e,this.queue.length&&this.spawnDelay<=0&&this.spawn();let{boss:t}=this,n=this.queue.length>0||this.wave+1<this.waves.length;if((t?t.health<=this.phaseFloor(t):this.hostiles<=ae[this.beat.chapter-1])&&this.wave+1<this.waves.length&&(t||!this.queue.length)){this.queue.push(...this.waves[++this.wave]),this.spawnDelay=t?1.1:.3,t&&this.enrage(t);return}if(!n&&!this.hostiles){this.conclude();return}if(this.aimDelay>0||this.enemies.reduce((e,t)=>e+Number(t.state===`aim`),0)>=ie[this.beat.chapter-1])return;let r;for(let e of this.enemies)e.kind===`intern`||e.state!==`ready`||e.clock<.25||(!r||e.clock>r.clock)&&(r=e);r&&(this.windUp(r),this.aimDelay=re[this.beat.chapter-1]*(this.coveredFor>2.5?.5:1))}spawn(){let{kind:e}=this.queue[0],t=this.vacancy(this.queue[0].post);if(t===void 0)return;this.queue.shift();let n=e===`boss`?this.beat.boss.health:te[e].health,r=new ce(++this.serial,e,t,this.place.posts[t][2],n);r.line=this.say(r),this.enemies.push(r),this.spawnDelay=.32,this.tell({type:`enter`,enemy:r})}vacancy(e){let t=this.holder(e);if(!t)return e;if(t.kind===`intern`){t.state!==`leave`&&t.become(`leave`);return}let n=this.place.posts.findIndex((e,t)=>!this.holder(t));return n<0?void 0:n}holder(e){return this.enemies.find(t=>t.post===e&&t.state!==`out`)}say(e){let t=e.kind===`boss`?this.beat.boss.lines:this.beat.lines;return t[this.spoken++%t.length]}windUp(e){let t=this.beat.chapter-1,n=te[e.kind],r=e.kind===`boss`?oe[Math.min(e.phase,oe.length-1)]:void 0,i=r?r[e.attack++%r.length]:n.volley;e.heavy=i<0,e.throwsLeft=Math.abs(i),e.line=this.say(e),e.become(`aim`),e.aimLength=ne[t]*n.aim*this.leniency*(e.heavy?1.15:1),this.tell({type:`aim`,enemy:e})}act(e,t){e.clock+=t;let{clock:n}=e,r=te[e.kind];switch(e.state){case`enter`:n>=r.enter&&e.become(`ready`);break;case`ready`:e.kind===`intern`&&n>3.2&&e.become(`leave`);break;case`aim`:e.aim=Math.min(1,n/e.aimLength),e.aim===1&&this.launch(e);break;case`throw`:e.throwsLeft&&n>.24?this.launch(e):!e.throwsLeft&&n>.42+r.rest*.4&&this.recover(e);break;case`hide`:n>.7+r.rest*.35&&e.become(`enter`);break;case`dash`:n>.85&&e.become(`ready`);break;case`stagger`:n>(e.kind===`boss`?1:.8)&&e.become(`ready`)}}finished(e){return e.state===`out`&&e.clock>1.5||e.state===`leave`&&e.clock>1.3}launch(e){e.throwsLeft--,e.thrown++,e.become(`throw`);let t={serial:++this.serial,enemy:e,heavy:e.heavy,progress:0,health:e.heavy?se:1,duration:A[this.beat.chapter-1]*(e.heavy?1.5:1)};this.flights.push(t),this.tell({type:`throw`,flight:t})}recover(e){if(e.kind===`consultant`||e.kind===`boss`){let{posts:t}=this.place,n=t.findIndex((t,n)=>n!==e.from&&!this.holder(n));if(n>=0){e.from=e.post,e.post=n,e.stance=t[n][2],e.become(`dash`),this.tell({type:`dash`,enemy:e});return}}e.stance===`open`||e.stance===`ride`||e.thrown%2==0?e.become(`ready`):(e.become(`hide`),this.tell({type:`hide`,enemy:e}))}fly(e){if(!this.flights.length)return;for(let t of this.flights)t.progress+=e/t.duration;let t=this.flights.filter(e=>e.progress>=1);if(t.length){this.flights=this.flights.filter(e=>e.progress<1);for(let e of t)if(this.covered?this.dodge(e):this.hurt(e),this.mode!==`play`)return}}dodge(e){let t=this.coveredFor<w;t&&this.charge(.12),this.tell({type:`dodged`,flight:e,perfect:t})}hurt(e){this.mercy||(--this.life,this.combo=0,this.mercy=.7,this.review.hurt++,this.leniency=Math.min(1.3,this.leniency+.12),this.tell({type:`hurt`,flight:e}),this.life>0||(this.mode=`lost`,this.tell({type:`lost`})))}charge(e){let t=this.synergy;this.synergy=Math.min(1,t+e),t<1&&this.synergy===1&&this.tell({type:`charged`})}extend(){this.combo++,this.review.best=Math.max(this.review.best,this.combo)}strike(e,t,n){if(e.kind===`intern`){this.combo=0,this.review.hits--,e.become(`out`),this.tell({type:`complaint`,enemy:e}),this.hurt();return}let r=n===2,i=t;if(e.roaring){this.tell({type:`blocked`,enemy:e});return}if(e.guarding&&e.state!==`aim`&&e.state!==`throw`){if(!r){this.tell({type:`blocked`,enemy:e});return}e.guarding=!1,i=`guard`,this.tell({type:`unguarded`,enemy:e})}this.extend(),i===`head`&&this.review.headlines++;let a=(r?2:1)+Number(i===`head`)+(i===`paper`?2:0);this.damage(e,a,i,n)}damage(e,t,n,r){if(e.health=Math.max(e.kind===`boss`?this.phaseFloor(e):0,e.health-t),this.charge(n===`body`?.04:.075),e.health<=0){let t=e.thrown===0?50:0,i=n===`paper`&&e.aim>=D,a=n===`head`?100:n===`paper`?150+(i?O:0):0,o=(e.kind===`boss`?2500:100+a+t+50*(e.fullHealth-1))*this.multiplier;this.score+=o,this.cleared++,e.become(`out`),this.tell({type:`out`,enemy:e,zone:n,document:r,points:o,deadline:i}),e.kind===`boss`&&this.dismiss();return}let i=50*this.multiplier;this.score+=i,(e.kind!==`boss`||e.state!==`stagger`)&&(n===`paper`||n===`guard`||r===1||r===2&&e.kind!==`boss`)&&e.become(`stagger`),this.tell({type:`hit`,enemy:e,zone:n,document:r,points:i})}dismiss(){this.queue.length=0,this.wave=this.waves.length-1,this.flights.length=0;for(let e of this.enemies)e.state!==`out`&&e.become(`leave`)}phaseFloor(e){return Math.floor(e.fullHealth*Math.max(0,1-(this.wave+1)/this.waves.length))}enrage(e){e.phase++,e.attack=0,e.become(`stagger`),e.roaring=!0,e.line=this.say(e),this.flights.length=0,this.tell({type:`phase`,enemy:e})}reject(e,t){e.health-=t===2?se:1,this.extend(),this.charge(.06);let n=0;e.health<=0&&(this.flights=this.flights.filter(t=>t!==e),this.review.rejected++,e.enemy.rejected++<3&&(n=100*this.multiplier),this.score+=n),this.tell({type:`rejected`,flight:e,points:n})}slam(){if(!this.propReady)return;this.propReady=!1;let e=this.enemies.filter(e=>e.hostile&&e.state!==`hide`);this.tell({type:`slam`,victims:e}),this.extend();for(let t of e)t.roaring||(t.guarding=!1,this.damage(t,3,`body`,1))}collect(){let e=this.pickup;if(!e)return;this.pickup=void 0,this.extend();let t=0;e===`espresso`?(this.caffeine=b,this.ammo=6):this.life<5?this.life++:t=500,this.score+=t,this.tell({type:`pickup`,kind:e,points:t})}broadcast(){this.flights.length=0;for(let e of[...this.enemies])e.hostile&&!e.roaring&&(e.guarding=!1,this.damage(e,k,`body`,2))}conclude(){this.fighting=!1,this.propReady=!1,this.pickup=void 0,this.flights.length=0,this.leniency=Math.max(.85,this.leniency-.05);for(let e of this.enemies)e.kind===`intern`&&e.state!==`out`&&e.state!==`leave`&&e.become(`leave`);this.tell({type:`clear`})}};new Set(h.map(e=>e.chapter)).size;var pe=[{beat:`bullpen`,encounter:1},{beat:`chase`,encounter:1},{beat:`dining`,encounter:1},{beat:`piste`,encounter:1},{beat:`corner`,encounter:0},{beat:`checkin`,encounter:2},{beat:`kitchen`,encounter:1},{beat:`pursuit`,encounter:1},{beat:`courses`,encounter:0},{beat:`elevator`,encounter:0},{beat:`helipad`,encounter:0}],me=15,he=.45,ge=16,_e=.24,ve=class{world;hud;pointer={x:innerWidth/2,y:innerHeight/2};shift;next=0;age=0;pause=0;constructor(e,t){this.world=e,this.hud=t,this.shift=this.cut()}hear(e){this.world.hear(e,this.shift);let{x:t,y:n}=`enemy`in e&&this.world.locate(e.enemy)||this.pointer;this.hud.hear(e,t,n)}cut(){let{beat:e,encounter:t}=pe[this.next];this.next=(this.next+1)%pe.length,this.age=0,this.hud.reset();let n=new fe(e=>this.hear(e));return this.shift=n,n.mode=`play`,n.stop=h.findIndex(({id:t})=>t===e),n.intro=1,n.encounter=t-1,n.rail=n.beat.encounters[t].at-1.2,this.world.enter(n.beat),n}frame(e){this.age+=e,(this.age>me||!this.shift.fighting&&this.age>6)&&this.cut();let{shift:t,world:n,hud:r,pointer:i}=this,a=n.tempo(e);t.life=5,this.play(e),t.update(a),n.effects.fade=Math.max(0,1-this.age/he,(this.age-me)/he+1),n.draw(t,a,i),r.draw(t,n.markers,i,e)}play(e){let{shift:t,world:n,pointer:r}=this;if(this.pause=Math.max(0,this.pause-e),t.hiding=t.flights.some(({progress:e})=>e>.78)||!t.ammo||t.hiding&&t.ammo<6,t.synergy===1&&t.hostiles>1&&t.replyAll(),!t.canFire)return;let i=n.aims(),a=i.find(({zone:e})=>e===`flight`)??i.find(({zone:e,enemy:t})=>e===`paper`&&t.aim>.45)??i.find(({zone:e,enemy:t})=>e===`head`&&t.state!==`enter`&&!t.guarding)??i.find(({zone:e,enemy:n})=>e===`body`&&n.guarding&&t.document===2)??i.find(({zone:e})=>e===`prop`||e===`pickup`);if(!a)return;let o=1-Math.exp(-7.5*e);r.x+=(a.x-r.x)*o,r.y+=(a.y-r.y)*o,this.pause||Math.hypot(a.x-r.x,a.y-r.y)>ge||(this.pause=_e,t.fire(n.pick(r.x,r.y,t)))}},ye=new URL(`director-DlDZChdR.svg`,import.meta.url).href,be={tousled:`<path fill="#28213d" d="M52 115L32 68l13 3-13-35 30 6-3-24 34 13 19-21 50 19 22-5-7 25 16 5-21 58-11-36-32-19-20 23-8-14-39 21z"/>
    <path stroke="none" fill="#554364" d="M51 49l27 7-7-19 30 7 15-21 35 15-37 1-28 25z"/>`,silver:`<path fill="#d8deef" d="M52 115L31 57l18 4-6-18 29-6 39-24 64 16 15 27-19 60-10-50-30-11-49 18-19-4z"/>
    <path stroke="none" fill="#8596b8" d="M45 62l50-17 45-4-58 20-24 1-5 24zm126-9 11 9-10 28z"/>`,part:`<path fill="#442641" d="M54 116L38 75l12 2-7-20 16 4q27-59 101-27l11-8-2 14q33 10 8 82l-17-17-8-40-41 14-45 1-2 31z"/>
    <path stroke="none" fill="#98534c" d="M53 65l42-33 43 1-48 15 40-5-64 23zm111-17 13 17-7 16z"/>`,bob:`<path fill="#301b3b" d="M36 182Q5 40 82 28q81-33 108 49l14 108-50 19-9-50 26-49-28-40-48 39-37 12 29 58-14 26z"/>
    <path stroke="none" fill="#793d62" d="M33 125q0-78 47-89l41-7-45 21zm12-16 13-37 73-36-45 43zm116-60 21 29 12 91-21-76z"/>`,curls:`<path fill="#281c39" d="M54 116q-27 0-17-29-22-16 2-34-3-28 24-24 7-27 36-14 22-23 44 3 32-11 38 19 31 3 15 34 21 23-20 48l-12-35-18-12-34 5-39-7z"/>
    <path fill="none" stroke="#674466" d="M45 65q-4-14 16-13-2-18 20-14 3-20 24-10m12 7q10-15 20 2m21 9q21 1 16 19"/>`};function xe(e,t,n=``){return`<path d="M54 112q-29-10-18 17l22 17m109-36q31-13 16 20l-19 15"/>
  <path d="M51 65l55-26 69 27-9 79-40 36H95l-40-36z"/>
  <path stroke="none" fill="${t}" d="M60 85l6 55 35 31 25 1-25-14 46 2 15-18 6-62-38-18z"/>
  <path stroke="none" d="M68 91l69-18 19 39-13 41-48 2-24-22z"/>
  ${be[e]}
  <path fill="#fff" stroke-width="3" d="M58 101l44 10-3 17-28-3zm61 10 45-9-11 22-30 3z"/>
  <path d="M66 98l35 12m19-1 35-12" stroke-width="7"/>
  <path d="M89 110v8m42-8v8" stroke-width="8"/>
  <path d="M110 118l-6 16 11-1" fill="none" stroke-width="3"/>
  ${n||`<path fill="#602039" stroke-width="4" d="M88 155q19-29 45-7l5 13z"/>
  <path d="M99 149l21-1" stroke="white" stroke-width="4"/>`}`}function Se(e,t,n,r,i,a=``){let o=`<svg xmlns="http://www.w3.org/2000/svg" width="660" height="660" viewBox="0 0 220 220" fill="${t}" stroke="#12132f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
  <path fill="${r}" d="M13 228l9-38 63-21h53l54 20 15 39"/>
  <path fill="#fff" d="M64 178l43 59 50-61-20-10-48 2z"/>
  <path fill="${i}" d="M88 196l21-9 21 8-13 13 6 14H92l9-15z"/>
  <path fill="${n}" d="M83 138l4 42 24 17 25-20-2-49z"/>
  ${xe(e,n,a)}
  <path fill="#f7b243" d="M154 190l9 3-5 8-8-4z" stroke-width="2"/>
  <path fill="none" stroke-width="3" d="M51 189l-7 12 16 2-4 13m118-26 7 12-16 1 5 14"/>
  <g transform="rotate(-15 39 180)"><path fill="#fff" d="M9 225v-64l42-1 13 12v53"/><path fill="none" d="M18 174h18m-18 12h27m-28 9h24" stroke="#287aa9" stroke-width="4"/><path d="M11 187q-15 3-6 22l17 8q12-2 6-13l-11-3q10-7-6-14z"/></g>
  </svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(o)}`}var Ce=[...[{hair:`part`,skin:`#ffbd83`,shade:`#df7858`,suit:`#344d89`,tie:`#fb465e`,light:`#6386d0`,dark:`#1b285a`},{hair:`bob`,skin:`#ffd0a1`,shade:`#eb8566`,suit:`#127c89`,tie:`#ffc338`,light:`#3ec9ba`,dark:`#0d405a`},{hair:`curls`,skin:`#bb6d4a`,shade:`#833f39`,suit:`#793e72`,tie:`#54e5d0`,light:`#c4729d`,dark:`#42274f`}].map(({hair:e,skin:t,shade:n,suit:r,tie:i})=>Se(e,t,n,r,i)),ye],we={brad:Ce[0],victoria:Ce[1],richard:Ce[3],oliver:Se(`curls`,`#bb6d4a`,`#833f39`,`#36647d`,`#fca437`,`<path fill="none" stroke-width="4" d="M94 156l13-6 18 2M57 104h45v27H62zm60 0h47l-6 27h-40zm-15 9h15"/>
     <path fill="#54e5d0" stroke-width="3" d="M175 126q-17 21-2 23 14-2 2-23z"/>`),ceo:Se(`silver`,`#f0ad77`,`#c76c55`,`#541d45`,`#ffce36`,`<path d="M89 148l43-6q-17 26-43 6z" fill="white" stroke-width="4"/>
     <path fill="#151731" d="M50 97l55 8h11l54-8-11 32-34 4-14-20-14 20-33-4z"/>
     <path stroke="#76e4ef" stroke-width="3" d="M73 106l-6 12m16-10-7 13m68-13-8 13"/>`),you:Se(`tousled`,`#faad79`,`#cb604e`,`#2a4386`,`#ffce36`,`<path fill="none" stroke="#8a414a" stroke-width="3" d="M72 131l20 4m35 0 19-4"/>
     <path fill="none" stroke-width="4" d="M92 153l12-3 22 2"/>`)},Te=`<path fill="none" stroke="#8a414a" stroke-width="4" d="M70 131l22 5m33 0 21-5"/>`,Ee=`<path fill="#54e5d0" stroke-width="3" d="M175 96q-17 21-2 23 14-2 2-23zM44 84q-14 17-2 19 12-2 2-19z"/>`,j=[`<path fill="none" stroke-width="5" d="M90 156q18 8 44-6"/>`,`<path fill="none" stroke-width="5" d="M90 155l14-2 26 1"/>`,`${Te}<path fill="none" stroke-width="5" d="M90 158l14-6 26 3"/>`,`${Te}${Ee}<path fill="#fff" stroke-width="4" d="M86 151l25-6 26 6-5 14H90z"/><path stroke-width="3" d="M88 157h46m-34-9v16m12-18v18m12-17v16"/>`,`${Te}${Ee}<path fill="#602039" stroke-width="4" d="M84 150l26-10 28 9 4 20-14 10H96l-14-12z"/><path stroke="white" stroke-width="5" d="M95 152l30-2"/><path fill="none" stroke="#ff5360" stroke-width="3" d="M70 108l12 4m-10 8 9-3m68-15-11 5m10 7-10-1"/>`].map(e=>Se(`tousled`,`#faad79`,`#cb604e`,`#2a4386`,`#ffce36`,e)),De=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20240%20170'%20stroke='%23131736'%20stroke-width='6'%20stroke-linejoin='round'%3e%3cpath%20fill='%23a3bddc'%20d='M8%2012h226v154H7z'/%3e%3cpath%20fill='%23fffdf5'%20d='M4%204h223v153H4z'/%3e%3cpath%20fill='%23394d93'%20stroke='none'%20d='M19%2018h151v11H19zm0%2016h73v4H19z'/%3e%3cpath%20stroke='none'%20fill='%23ec4160'%20d='M67%2055a40%2040%200%201%200%2040%2040H67z'/%3e%3cpath%20stroke='none'%20fill='%23ffbd23'%20d='M74%2048a40%2040%200%200%201%2040%2040H74z'/%3e%3cpath%20stroke='none'%20fill='%232ac6bf'%20d='M67%2095l-27%2030a40%2040%200%200%200%2067-30z'/%3e%3cpath%20stroke='none'%20fill='%233c71c5'%20d='M131%20101h13v31h-13zm19-24h13v55h-13zm19%2014h13v41h-13zm19-29h13v70h-13z'/%3e%3cpath%20fill='none'%20stroke='%23ef4458'%20stroke-width='5'%20d='M126%2086l30-28%2019%2013%2033-33m-19%202%2019-2v18'/%3e%3c/svg%3e`,Oe=`data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNzUgMjExIiBzdHJva2U9IiMxMjE2MzUiIHN0cm9rZS13aWR0aD0iNSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZmlsbD0iI2ZmZmNlYiIgZD0iTTQgNGgxMzJsMzUgMzd2MTY1SDR6Ii8+PHBhdGggZmlsbD0iI2FjY2JmMyIgZD0iTTEzNiAzdjM4aDM1eiIvPjxwYXRoIGZpbGw9IiMyOTM2NjciIHN0cm9rZT0ibm9uZSIgZD0iTTIwIDIyaDY0djExSDIwem0wIDI0aDkwdjRIMjB6bTAgMjBoMTM2djVIMjB6bTAgMTNoMTI0djVIMjB6bTAgMTNoMTMydjVIMjB6bTAgMTRoODJ2NUgyMHptMCAyM2gxMjd2NUgyMHptMCAxM2gxMDB2NUgyMHoiLz48ZyB0cmFuc2Zvcm09InJvdGF0ZSgtMTQgMTE5IDE2MSkiIGZpbGw9IiNlYzNjNTkiIHN0cm9rZT0iI2VjM2M1OSI+PHJlY3QgeD0iNzYiIHk9IjE0OCIgd2lkdGg9Ijg1IiBoZWlnaHQ9IjMwIiBmaWxsPSJub25lIi8+PHRleHQgeD0iODIiIHk9IjE3MSIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIHN0cm9rZT0ibm9uZSIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9IjkwMCI+QVNBUDwvdGV4dD48L2c+PC9zdmc+`,ke=`data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTUgMTgwIiBzdHJva2U9IiMxMTE2MzMiIHN0cm9rZS13aWR0aD0iNSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik00IDIyaDI0N3YxNTRINHoiLz48cGF0aCBmaWxsPSIjYjFjNGUxIiBkPSJNNCAxM2gyNDd2MTU0SDR6Ii8+PHBhdGggZmlsbD0iIzJiNDc4NiIgZD0iTTQgNGgyNDd2MTU0SDR6Ii8+PHBhdGggZmlsbD0iIzUyZTRkMyIgc3Ryb2tlPSJub25lIiBkPSJNOSA4aDEwdjE0NUg5em0yNiA1MGg5di05bC05IDV6bTEyIDBoOVY0MWwtOSA2em0xMiAwaDlWMzNsLTkgNnoiLz48cGF0aCBzdHJva2U9IiNmZmYiIGQ9Ik0zNSA3NGgxNjFtLTE2MSA5aDEwNiIvPjx0ZXh0IGZpbGw9IiNmZmRlNTkiIHN0cm9rZT0ibm9uZSIgeD0iMzMiIHk9IjEyNCIgZm9udC1zaXplPSIzMCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSI5MDAiPlBJVENIIERFQ0s8L3RleHQ+PC9zdmc+`,M=`data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNjAgMTAwIj4KIDxwYXRoIGZpbGw9IiMxMDI0NTEiIGQ9Ik0wIDBoMTYwdjEwMEgweiIvPgogPHRleHQgeD0iMTAiIHk9IjIyIiBmaWxsPSIjZmZmIiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNyIgZm9udC13ZWlnaHQ9ImJvbGQiPlJFVkVOVUU8L3RleHQ+CiA8cGF0aCBzdHJva2U9IiM0MzU5ODQiIGQ9Ik0xMCAzOWgxNDBNMTAgNjNoMTQwTTEwIDg3aDE0MCIvPgogPHBhdGggZmlsbD0iIzEzNzk4YyIgZD0iTTEwIDgwbDI4LTE5IDI0IDkgMjktMzEgMjAgMTMgMzktMzJ2NjhIMTB6Ii8+CiA8cGF0aCBmaWxsPSJub25lIiBzdHJva2U9IiM1MWZmZTAiIHN0cm9rZS13aWR0aD0iNyIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZD0iTTEwIDgwbDI4LTE5IDI0IDkgMjktMzEgMjAgMTMgMzktMzJtLTIyIDEgMjItMS0zIDIyIi8+Cjwvc3ZnPgo=`,Ae=`data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNjAgMTAwIj4KIDxwYXRoIGZpbGw9IiNmZmZkZjUiIGQ9Ik0wIDBoMTYwdjEwMEgweiIvPgogPHBhdGggZmlsbD0iIzE0NjQ0ZSIgZD0iTTAgMGgxNjB2MjZIMHoiLz4KIDxwYXRoIGZpbGw9IiNiOWVhZDUiIGQ9Ik03IDMyaDE0NnYxOEg3ek03IDc0aDE0NnYxOUg3eiIvPgogPHBhdGggZmlsbD0iI2ZmY2YzOSIgZD0iTTEwMCAzMmg1M3Y2MWgtNTN6Ii8+CiA8cGF0aCBzdHJva2U9IiMxNDY0NGUiIHN0cm9rZS13aWR0aD0iMiIgZD0iTTU0IDMydjYxTTEwMCAzMnY2MU03IDcyaDE0NiIvPgogPGcgZm9udC1mYW1pbHk9IkFyaWFsLHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTYiIGZvbnQtd2VpZ2h0PSJib2xkIj4KICA8dGV4dCB4PSI4IiB5PSIxOSIgZmlsbD0id2hpdGUiPlZBTFVBVElPTjwvdGV4dD4KICA8ZyBmaWxsPSIjMTAyNDUxIj48dGV4dCB4PSIxMCIgeT0iNDciPkRDRjwvdGV4dD48dGV4dCB4PSIxMCIgeT0iNjciPlAvRTwvdGV4dD48dGV4dCB4PSIxMCIgeT0iODkiPkVWPC90ZXh0PjwvZz4KIDwvZz4KIDxwYXRoIHN0cm9rZT0iIzEwMjQ1MSIgc3Ryb2tlLXdpZHRoPSI2IiBkPSJNNjUgNDFoMjRNNjEgNjFoMjhNNjkgODRoMjBNMTEyIDQxaDMyTTEyMCA2MWgyNE0xMDggODRoMzYiLz4KPC9zdmc+Cg==`,N=`data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNjAgMTAwIj4KIDxwYXRoIGZpbGw9IiM1MDI3NzUiIGQ9Ik0wIDBoMTYwdjEwMEgweiIvPgogPHRleHQgeD0iOSIgeT0iMjMiIGZpbGw9IndoaXRlIiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNyIgZm9udC13ZWlnaHQ9ImJvbGQiPkRFQUwgVElNSU5HPC90ZXh0PgogPHBhdGggc3Ryb2tlPSIjOTI2NWIzIiBzdHJva2Utd2lkdGg9IjIiIGQ9Ik0yMCAzMXY2Mk02MCAzMXY2Mk0xMDAgMzF2NjJNMTQwIDMxdjYyIi8+CiA8cGF0aCBmaWxsPSIjZmZkMjRiIiBkPSJNOCAzNGg0OWw4IDgtOCA4SDh6Ii8+CiA8cGF0aCBmaWxsPSIjZmY4MDYzIiBkPSJNNDggNTVoNDlsOCA4LTggOEg0OHoiLz4KIDxwYXRoIGZpbGw9IiM1ZGY2ZGUiIGQ9Ik04OCA3Nmg1NWw4IDgtOCA4SDg4eiIvPgo8L3N2Zz4K`,P=`#0e122c`,je=`#fffbea`,Me=`#ffce36`,Ne=`#43f3d3`,Pe=`#ff435d`,Fe=matchMedia(`(prefers-reduced-motion: reduce)`),Ie=matchMedia(`(pointer: coarse)`),Le=[[De,Oe,ke],[M,Ae,N]];function F(e){return document.getElementById(e)}function Re(e,t){e.textContent!==t&&(e.textContent=t)}var ze=.5;function Be(e){return e.toString().padStart(6,`0`)}var Ve=class{canvas=F(`sketch`);ctx=this.canvas.getContext(`2d`);lives=Array.from({length:5},()=>F(`life`).appendChild(document.createElement(`i`)));rounds=Array.from({length:6},(e,t)=>{let n=F(`rounds`).appendChild(document.createElement(`li`));n.textContent=String(t+1);let r=n.appendChild(new Image);return r.alt=``,n});score=F(`score`);streak=F(`streak`);type=F(`type`);ammo=F(`ammo`);synergy=F(`synergy`);bossPanel=F(`boss`);mug=F(`mug`);pops=[];voices=new Map;shownAmmo=``;shownScore=0;hitMark=0;hitColor=je;age=0;width=0;height=0;constructor(){this.resize(),document.fonts.load(`40px Anton`),document.fonts.load(`700 40px "Barlow Condensed"`)}resize(){let e=Math.min(devicePixelRatio,2);this.width=innerWidth,this.height=innerHeight,this.canvas.width=innerWidth*e,this.canvas.height=innerHeight*e,this.ctx.setTransform(e,0,0,e,0,0)}reset(){this.pops=[],this.voices.clear(),this.shownScore=0}clear(){this.ctx.clearRect(0,0,this.width,this.height)}get unit(){return Math.min(this.width,this.height*1.2)/100}pop(e,t,n,r=Me,i=4.6,a=.75,o=0){let s=o?1:-1,c=t;for(let t of[...this.pops].reverse()){let r=(i+t.size)*this.unit*.56,a=Math.abs(t.x-e)>(n.length*i+t.text.length*t.size)*this.unit*.22;t.age>=ze||a||Math.abs(t.y-c)>=r||(t.text===n?this.pops.splice(this.pops.indexOf(t),1):c=t.y+r*s)}this.pops.push({x:e,y:c,text:n,color:r,size:i,age:-o,life:a,tilt:(this.pops.length%2?-1:1)*.09-.06})}mark(e=je){this.hitMark=1,this.hitColor=e}hear(e,t,n){let r=`points`in e&&e.points?` +${e.points}`:``;switch(e.type){case`out`:this.mark(Pe),e.enemy.kind===`boss`?this.pop(this.width/2,this.height*.36,`OUT OF OFFICE!${r}`,Me,9,1.5):e.deadline?this.pop(t,n,`CLOSE OF BUSINESS!${r}`,Ne,6.4,.95):e.zone===`head`?this.pop(t,n,`HEADLINE!${r}`,Me,5.6):e.zone===`paper`?this.pop(t,n,`DELIVERABLE!${r}`,Ne,5.6):this.pop(t,n,`${e.document===2?`WHAM!`:`SENT!`}${r}`,e.document===2?Pe:Me,e.document===2?6.4:4.6);break;case`hit`:this.mark(je),this.pop(t,n,`${e.zone===`head`?`HEADLINE!`:e.document===1?`ASAP!`:e.document===2?`WHAM!`:`NOTED!`}${r}`,e.document===2?Pe:je,3.8,.55);break;case`blocked`:this.pop(t,n,e.enemy.kind===`boss`?`NOT LISTENING!`:`COMPLIANCE!`,`#9fc0ff`,4.2);break;case`unguarded`:this.pop(t,n-this.unit*7,`UNBOUND!`,Ne,6);break;case`complaint`:this.pop(t,n,`HR COMPLAINT!`,Pe,6,1.1);break;case`rejected`:this.pop(t,n,e.flight.health>0?`AGAIN!`:`REJECTED!${r}`,Ne,4.8);break;case`dodged`:this.pop(this.width/2,this.height*.34,e.perfect?`JUST IN TIME!`:`DODGED!`,e.perfect?Me:je,e.perfect?6:4.4);break;case`hurt`:this.pop(this.width/2,this.height*.42,`ESCALATED!`,Pe,7,.9);break;case`slam`:this.pop(this.width/2,this.height*.36,`CLEANED UP!`,Me,7,1);break;case`pickup`:this.pop(t,n,e.kind===`espresso`?`CAFFEINATED!`:e.points?`COFFEE${r}`:`+1 REPUTATION`,Ne,5.6,1);break;case`charged`:this.pop(this.width/2,this.height*.7,`SYNERGY!`,Me,5.4,1.1);break;case`special`:this.pop(this.width/2,this.height*.4,`REPLY ALL!`,Me,13,1.15);break;case`empty`:this.pop(t,n-this.unit*4,`EMPTY!`,Pe,4.2,.5);break;case`phase`:this.pop(this.width/2,this.height*.4,e.enemy.phase>1?`NOT DONE YET!`:`ONE MORE THING!`,Pe,7.5,1.2);break;case`clear`:this.pop(this.width/2,this.height*.34,`INBOX ZERO!`,Ne,7,1,.42)}}draw(e,t,n,r){let{ctx:i}=this;this.age+=r,i.clearRect(0,0,this.width,this.height),i.lineJoin=i.lineCap=`round`;let a=e.cover>.45;if(!a)for(let e of t)(e.kind===`prop`||e.kind===`pickup`)&&this.label(e);for(let e of t)e.kind===`aim`&&this.ring(e);this.talk(t,r);for(let e of t)e.kind===`flight`&&this.alarm(e);this.shout(r),e.special&&this.storm(e.special),e.intro===1&&!a&&!Ie.matches&&this.reticle(e,n),this.hitMark=Math.max(0,this.hitMark-r*5),this.panels(e,r)}outlined(e,t,n,r,i,a=`Anton, sans-serif`){let{ctx:o}=this;o.font=`${r}px ${a}`,o.textAlign=`center`,o.textBaseline=`middle`,o.lineWidth=r*.24,o.strokeStyle=P,o.strokeText(e,t,n+r*.05),o.fillStyle=i,o.fillText(e,t,n)}ring({enemy:e,x:t,y:n,size:r}){let{ctx:i}=this,a=Math.max(13,r*.2),o=1-e.aim,s=a*(1+o*2.7),c=o>.55?Ne:o>.26?Me:Pe;i.lineWidth=a*.38,i.strokeStyle=P,i.beginPath(),i.arc(t,n,s,0,7),i.stroke(),i.lineWidth=a*.2,i.strokeStyle=c,i.beginPath(),i.arc(t,n,s,0,7),i.stroke(),i.lineWidth=a*.12,i.setLineDash([a*.42,a*.36]),i.lineDashOffset=-this.age*40,i.beginPath(),i.arc(t,n,a,0,7),i.stroke(),i.setLineDash([]);for(let e=0;e<4;e++){let r=e*Math.PI/2+Math.PI/4+o*2;i.beginPath(),i.moveTo(t+Math.cos(r)*s,n+Math.sin(r)*s),i.lineTo(t+Math.cos(r)*s*1.28,n+Math.sin(r)*s*1.28),i.lineWidth=a*.26,i.stroke()}e.heavy&&this.outlined(`DUCK!`,t,n-s-a*1.3,Math.max(20,a*1.5),Pe)}alarm({flight:e,x:t,y:n,size:r}){let{ctx:i}=this,a=e.progress,o=Math.min(this.unit*15,Math.max(18,r*(e.heavy?.42:.24))),s=o*(1.15+Math.max(0,1-a)*.9),c=a>.6&&Math.sin(this.age*44)>0&&!Fe.matches?je:Pe;for(let[e,r]of[[o*.3,P],[o*.15,c]]){i.lineWidth=e,i.strokeStyle=r;for(let[e,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.beginPath(),i.moveTo(t+e*s,n+r*s*.45),i.lineTo(t+e*s,n+r*s),i.lineTo(t+e*s*.45,n+r*s),i.stroke()}}talk(e,t){let n=new Set;for(let r of e){if(r.kind!==`voice`)continue;let{enemy:e,x:i,y:a}=r,o=e.kind===`intern`?`Don’t shoot! Intern!`:e.line,s=e.serial;n.add(s);let c=this.voices.get(s);!c||c.text!==o?this.voices.set(s,{text:o,age:0}):c.age+=t,this.bubble(o,i,a,Math.min(1,this.voices.get(s).age/.13),e.kind===`intern`,e.kind===`boss`)}for(let e of this.voices.keys())n.has(e)||this.voices.delete(e)}bubble(e,t,n,r,i,a){let{ctx:o,unit:s}=this,c=Math.max(14,s*(a?3.5:2.7));o.font=`700 ${c}px "Barlow Condensed", sans-serif`;let l=e.toUpperCase(),u=o.measureText(l).width+c*1.1,d=c*1.55,f=Math.max(d+s*9,n-s*1.4),p=Math.min(this.width-u/2-8,Math.max(u/2+8,t)),m=Fe.matches?1:r<1?.4+r*.72:1+Math.max(0,.12-(r-1))*.4;o.save(),o.translate(p,f),o.scale(m,m),o.rotate(-.025);let h=u/2,g=d;o.beginPath(),o.moveTo(-h,-g),o.lineTo(h*1.02,-g*1.06),o.lineTo(h,-g*.04),o.lineTo(c*.5,0),o.lineTo((t-p)*.8,c*.8),o.lineTo(-c*.15,0),o.lineTo(-h*1.01,g*.02),o.closePath(),o.fillStyle=i?`#c9ffe9`:je,o.strokeStyle=P,o.lineWidth=Math.max(3,c*.19),o.stroke(),o.fill(),o.fillStyle=a?`#c3122f`:P,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(l,0,-g*.49),o.restore()}label({kind:e,label:t,x:n,y:r,size:i}){let{ctx:a,unit:o}=this,s=Math.max(20,i*(e===`prop`?.62:.3)),c=Fe.matches?1:1+.06*Math.sin(this.age*7),l=e===`prop`?Me:Ne;for(let[e,t]of[[o*.95,P],[o*.45,l]]){a.lineWidth=e,a.strokeStyle=t;for(let e=0;e<4;e++)a.beginPath(),a.arc(n,r,s*c,e*Math.PI/2+.32+this.age*.5,e*Math.PI/2+1.25+this.age*.5),a.stroke()}this.outlined(t.toUpperCase(),n,r+s*c+o*2.4,Math.max(13,o*2.4),l)}shout(e){let{ctx:t,unit:n}=this;for(let r of this.pops){r.age+=e;let i=r.age/r.life;if(i>=1||i<0)continue;let a=Math.min(1,r.age/.09),o=Fe.matches?1:a<1?.3+a*.95:1.25-Math.min(1,(r.age-.09)/.1)*.25;t.save(),t.globalAlpha=i>.72?(1-i)/.28:1;let s=r.size*n,c=Math.min(this.width/2-4,r.text.length*s*.24);t.translate(Math.min(this.width-c,Math.max(c,r.x)),Math.max(s,r.y-n*(8+i*5))),t.rotate(r.tilt),t.scale(o,o),t.transform(1,0,-.16,1,0,0),this.outlined(r.text,0,0,s,r.color),t.restore()}this.pops=this.pops.filter(e=>e.age<e.life)}storm(e){let{ctx:t,unit:n}=this,r=1-e/1.25;if(!Fe.matches)for(let e=0;e<42;e++){let i=e*73%101/101,a=e*37%89/89,o=(r*2.3+i*.9)%1.4-.2,s=this.width*(1.15-o*1.25),c=this.height*(a+(o-.5)*.25),l=n*(4+i*7);t.save(),t.translate(s,c),t.rotate(-.35+i*.5),t.fillStyle=e%5?je:Me,t.strokeStyle=P,t.lineWidth=l*.09,t.beginPath(),t.rect(-l*.7,-l*.45,l*1.4,l*.9),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-l*.7,-l*.45),t.lineTo(0,l*.12),t.lineTo(l*.7,-l*.45),t.stroke(),t.restore()}}reticle(e,{x:t,y:n}){let{ctx:r,unit:i}=this,a=Math.max(14,i*2.35)*(1+.3*e.kick),o=e.ammo?e.caffeine?Ne:e.document===2?Me:je:Pe;r.save(),r.translate(t,n);for(let[e,t]of[[a*.26,P],[a*.12,o]]){r.lineWidth=e,r.strokeStyle=t;for(let e=0;e<4;e++){let t=e*Math.PI/2;r.beginPath(),r.moveTo(Math.cos(t)*a*.62,Math.sin(t)*a*.62),r.lineTo(Math.cos(t)*a*1.12,Math.sin(t)*a*1.12),r.stroke()}}for(let t=0;t<6;t++){let n=-Math.PI/2+t*Math.PI/3+.12,i=n+Math.PI/3-.24;if(r.lineWidth=a*.24,r.strokeStyle=P,r.beginPath(),r.arc(0,0,a*1.42,n,i),r.stroke(),t>=e.ammo)continue;let o=(e.document+t)%3==2;r.lineWidth=a*.14,r.strokeStyle=e.caffeine?Ne:o?Me:je,r.beginPath(),r.arc(0,0,a*1.42,n,i),r.stroke()}if(r.fillStyle=P,r.beginPath(),r.arc(0,0,a*.17,0,7),r.fill(),r.fillStyle=Pe,r.beginPath(),r.arc(0,0,a*.1,0,7),r.fill(),this.hitMark>0){let e=a*(1.1+(1-this.hitMark)*.7);for(let[t,n]of[[a*.34,P],[a*.17,this.hitColor]]){r.lineWidth=t,r.strokeStyle=n;for(let t=0;t<4;t++){let n=t*Math.PI/2+Math.PI/4;r.beginPath(),r.moveTo(Math.cos(n)*e*.55,Math.sin(n)*e*.55),r.lineTo(Math.cos(n)*e,Math.sin(n)*e),r.stroke()}}}r.restore()}panels(e,t){let n=e.score-this.shownScore;this.shownScore=n<=0?e.score:Math.min(e.score,this.shownScore+Math.max(10,Math.ceil(n*t*9/10)*10)),Re(this.score,Be(this.shownScore)),Re(this.streak,e.combo>1?`×${e.multiplier}  ${e.combo} hits`:``),this.streak.classList.toggle(`hot`,e.multiplier>2);for(let[t,n]of this.lives.entries())n.classList.toggle(`full`,t<e.life);let r=j[Math.max(0,Math.min(j.length-1,5-e.life))];this.mug.getAttribute(`src`)!==r&&(this.mug.src=r),Re(F(`vacation`),`${e.vacation} of 3 vacation days`),this.synergy.style.setProperty(`--fill`,String(e.synergy)),this.synergy.classList.toggle(`ready`,e.synergy===1);let{boss:i}=e;if(this.bossPanel.hidden=!i,i){let t=e.beat.boss;Re(this.bossPanel.querySelector(`b`),t.name),Re(this.bossPanel.querySelector(`small`),t.title),this.bossPanel.style.setProperty(`--health`,String(Math.max(0,i.health/i.fullHealth)))}let a=`${e.ammo}:${e.document}:${e.caffeine>0}`;if(a===this.shownAmmo)return;this.shownAmmo=a,Re(this.ammo,e.caffeine?`∞`:`${e.ammo}/6`);let o=6-e.ammo;for(let[t,n]of this.rounds.entries()){if(n.classList.toggle(`spent`,t<o),n.classList.toggle(`current`,t===o),t<o)continue;let r=(e.document+t-o)%g.length;n.classList.toggle(`heavy`,r===2);let i=n.querySelector(`img`),a=Le[Math.floor(t/g.length)][r];i.getAttribute(`src`)!==a&&(i.src=a)}Re(this.type,e.ammo?[`Slide`,`Memo · Stuns`,`Deck · Breaks`][e.document]:`Empty`)}};function He(e){return typeof e==`object`&&!!e&&`id`in e&&typeof e.id==`string`&&/^[a-f0-9-]{36}$/.test(e.id)&&`initials`in e&&typeof e.initials==`string`&&/^[A-Z]{3}$/.test(e.initials)&&`score`in e&&typeof e.score==`number`&&e.score>=100&&e.score<=1e6&&e.score%50==0}var Ue=location.hostname===`localhost`||location.hostname===`127.0.0.1`?`http://127.0.0.1:8787/scores`:`https://deck-panic-scores.kairisameshima.workers.dev/scores`,We=document.querySelector(`#leaderboard`),Ge=We.querySelector(`form`),Ke=Ge.querySelector(`input`),qe=Ge.querySelector(`button`),Je=We.querySelector(`ol`),Ye=We.querySelector(`output`),Xe=We.querySelector(`#retry`),Ze=null,Qe;function $e(e){let t=e.findIndex(e=>e.id===Ze?.id),n=Ze&&t<0&&(e.length<10||e[e.length-1].score<Ze.score);Ge.hidden=!n,n&&(Ge.querySelector(`label`).textContent=`Post ${Ze.score.toLocaleString()} points · 3 initials`),Ye.textContent=t>=0?`Your rank: #${t+1}`:e.length?Ze&&!n?`Outside the top 10`:``:`No scores yet`;for(let[n,r]of e.entries()){let e=document.createElement(`li`);e.classList.toggle(`mine`,n===t),e.textContent=`${String(n+1).padStart(2,`0`)}    ${r.initials}`;let i=e.appendChild(document.createElement(`b`));i.textContent=String(r.score).padStart(6,`0`),Je.append(e)}}async function et(e){Qe?.abort(),Qe=new AbortController;let t=Qe.signal,n=AbortSignal.any([t,AbortSignal.timeout(8e3)]);Xe.hidden=!0,Je.replaceChildren(),qe.disabled=!0,Ke.disabled=!0,Ye.textContent=e?`Posting score…`:`Loading scores…`;try{if(!Ue)throw Error(`Missing VITE_SCORES_URL`);let r=await fetch(Ue,e?{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(e),signal:n}:{signal:n});if(!r.ok)throw Error(`Leaderboard returned ${r.status}`);let i=await r.json();if(!Array.isArray(i)||i.length>10||!i.every(He))throw Error(`Invalid leaderboard`);t.aborted||$e(i)}catch(n){if(t.aborted)return;console.warn(`Leaderboard unavailable`,n),Ye.textContent=e?`Score not confirmed. Try again.`:`Leaderboard unavailable.`,Xe.hidden=!!e}finally{t===Qe.signal&&(qe.disabled=!1,Ke.disabled=!1)}}function tt(e=0){e===0?Ze=null:Ze||={id:crypto.randomUUID(),initials:``,score:e},Ke.value=Ze?.initials??``,Ge.hidden=!0,We.showModal(),et()}function nt(){Ze=null}Ke.oninput=()=>{Ke.value=Ke.value.toUpperCase().replace(/[^A-Z]/g,``).slice(0,3)},Ge.onsubmit=e=>{e.preventDefault(),Ze&&!qe.disabled&&(Ze.initials=Ke.value,et(Ze))},Xe.onclick=()=>void et(),We.querySelector(`#close-board`).onclick=()=>We.close(),We.onclose=()=>Qe?.abort();var rt=`attached`,it=1e3,at=1001,ot=1002,st=1003,ct=1004,lt=1005,ut=1006,dt=1007,ft=1008,pt=1009,mt=1010,ht=1011,gt=1012,_t=1013,vt=1014,yt=1015,bt=1016,xt=1017,St=1018,Ct=1020,wt=35902,Tt=35899,Et=1021,Dt=1022,Ot=1023,kt=1026,At=1027,jt=1028,Mt=1029,Nt=1030,Pt=1031,Ft=1033,It=33776,Lt=33777,Rt=33778,zt=33779,Bt=35840,Vt=35841,Ht=35842,Ut=35843,Wt=36196,Gt=37492,Kt=37496,qt=37488,Jt=37489,Yt=37490,Xt=37491,Zt=37808,Qt=37809,$t=37810,en=37811,tn=37812,nn=37813,rn=37814,an=37815,on=37816,sn=37817,cn=37818,ln=37819,un=37820,dn=37821,fn=36492,pn=36494,mn=36495,hn=36283,gn=36284,_n=36285,vn=36286,yn=2300,bn=2301,xn=2302,Sn=2303,Cn=2400,wn=2401,Tn=2402,En=3200,Dn=`srgb`,On=`srgb-linear`,kn=`linear`,An=`srgb`,jn=7680,Mn=35044,Nn=35048,Pn=`300 es`,Fn=2e3;function In(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ln(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Rn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function zn(){let e=Rn(`canvas`);return e.style.display=`block`,e}var Bn={};function Vn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Hn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=Hn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=Hn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Un(...e){let t=e.join(` `);t in Bn||(Bn[t]=!0,I(...e))}function Wn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Gn={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},qn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Jn=1234567,Yn=Math.PI/180,Xn=180/Math.PI;function Zn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(qn[e&255]+qn[e>>8&255]+qn[e>>16&255]+qn[e>>24&255]+`-`+qn[t&255]+qn[t>>8&255]+`-`+qn[t>>16&15|64]+qn[t>>24&255]+`-`+qn[n&63|128]+qn[n>>8&255]+`-`+qn[n>>16&255]+qn[n>>24&255]+qn[r&255]+qn[r>>8&255]+qn[r>>16&255]+qn[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function Qn(e,t){return(e%t+t)%t}function $n(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function er(e,t,n){return e===t?0:(n-e)/(t-e)}function tr(e,t,n){return(1-n)*e+n*t}function nr(e,t,n,r){return tr(e,t,1-Math.exp(-n*r))}function rr(e,t=1){return t-Math.abs(Qn(e,t*2)-t)}function ir(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ar(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function or(e,t){return e+Math.floor(Math.random()*(t-e+1))}function sr(e,t){return e+Math.random()*(t-e)}function cr(e){return e*(.5-Math.random())}function lr(e){e!==void 0&&(Jn=e);let t=Jn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ur(e){return e*Yn}function dr(e){return e*Xn}function fr(e){return!(e&e-1)&&e!==0}function pr(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function mr(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function hr(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function gr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function _r(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var vr={DEG2RAD:Yn,RAD2DEG:Xn,generateUUID:Zn,clamp:R,euclideanModulo:Qn,mapLinear:$n,inverseLerp:er,lerp:tr,damp:nr,pingpong:rr,smoothstep:ir,smootherstep:ar,randInt:or,randFloat:sr,randFloatSpread:cr,seededRandom:lr,degToRad:ur,radToDeg:dr,isPowerOfTwo:fr,ceilPowerOfTwo:pr,floorPowerOfTwo:mr,setQuaternionFromProperEuler:hr,normalize:_r,denormalize:gr},z=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return br.copy(this).projectOnVector(e),this.sub(br)}reflect(e){return this.sub(br.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},br=new B,xr=new yr,V=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Un(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sr.makeScale(e,t)),this}rotate(e){return Un(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sr.makeRotation(-e)),this}translate(e,t){return Un(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sr=new V,Cr=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wr=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tr(){let e={enabled:!0,workingColorSpace:On,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Dr(e.r),e.g=Dr(e.g),e.b=Dr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Or(e.r),e.g=Or(e.g),e.b=Or(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?kn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Un(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Un(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[On]:{primaries:t,whitePoint:r,transfer:kn,toXYZ:Cr,fromXYZ:wr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:r,transfer:An,toXYZ:Cr,fromXYZ:wr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),e}var Er=Tr();function Dr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Or(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var kr,Ar=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kr===void 0&&(kr=Rn(`canvas`)),kr.width=e.width,kr.height=e.height;let t=kr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Rn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Dr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Dr(t[e]/255)*255):t[e]=Dr(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},jr=0,Mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jr++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Nr(r[t].image)):e.push(Nr(r[t]))}else e=Nr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Nr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ar.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var Pr=0,Fr=new B,Ir=class e extends Kn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=at,i=at,a=ut,o=ft,s=Ot,c=pt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pr++}),this.uuid=Zn(),this.name=``,this.source=new Mr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Fr).x}get height(){return this.source.getSize(Fr).y}get depth(){return this.source.getSize(Fr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case it:e.x-=Math.floor(e.x);break;case at:e.x=e.x<0?0:1;break;case ot:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case it:e.y-=Math.floor(e.y);break;case at:e.y=e.y<0?0:1;break;case ot:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ir.DEFAULT_IMAGE=null,Ir.DEFAULT_MAPPING=300,Ir.DEFAULT_ANISOTROPY=1;var Lr=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rr=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lr(0,0,e,t),this.scissorTest=!1,this.viewport=new Lr(0,0,e,t),this.textures=[];let r=new Ir({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},zr=class extends Rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Br=class extends Ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=st,this.minFilter=st,this.wrapR=at,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vr=class extends Ir{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=st,this.minFilter=st,this.wrapR=at,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},H=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Hr.setFromMatrixColumn(e,0).length(),i=1/Hr.setFromMatrixColumn(e,1).length(),a=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wr,e,Gr)}lookAt(e,t,n){let r=this.elements;return Jr.subVectors(e,t),Jr.lengthSq()===0&&(Jr.z=1),Jr.normalize(),Kr.crossVectors(n,Jr),Kr.lengthSq()===0&&(Math.abs(n.z)===1?Jr.x+=1e-4:Jr.z+=1e-4,Jr.normalize(),Kr.crossVectors(n,Jr)),Kr.normalize(),qr.crossVectors(Jr,Kr),r[0]=Kr.x,r[4]=qr.x,r[8]=Jr.x,r[1]=Kr.y,r[5]=qr.y,r[9]=Jr.y,r[2]=Kr.z,r[6]=qr.z,r[10]=Jr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],re=r[7],ie=r[11],ae=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*re,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*ae,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*re,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*ae,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*re,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*ae,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*re,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Hr.set(r[0],r[1],r[2]).length(),o=Hr.set(r[4],r[5],r[6]).length(),s=Hr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ur.copy(this);let c=1/a,l=1/o,u=1/s;return Ur.elements[0]*=c,Ur.elements[1]*=c,Ur.elements[2]*=c,Ur.elements[4]*=l,Ur.elements[5]*=l,Ur.elements[6]*=l,Ur.elements[8]*=u,Ur.elements[9]*=u,Ur.elements[10]*=u,t.setFromRotationMatrix(Ur),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Fn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Fn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hr=new B,Ur=new H,Wr=new B(0,0,0),Gr=new B(1,1,1),Kr=new B,qr=new B,Jr=new B,Yr=new H,Xr=new yr,Zr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xr.setFromEuler(this),this.setFromQuaternion(Xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zr.DEFAULT_ORDER=`XYZ`;var Qr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},$r=0,ei=new B,ti=new yr,ni=new H,ri=new B,ii=new B,ai=new B,oi=new yr,si=new B(1,0,0),ci=new B(0,1,0),li=new B(0,0,1),ui={type:`added`},di={type:`removed`},fi={type:`childadded`,child:null},pi={type:`childremoved`,child:null},mi=class e extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$r++}),this.uuid=Zn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Zr,r=new yr,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new V}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(si,e)}rotateY(e){return this.rotateOnAxis(ci,e)}rotateZ(e){return this.rotateOnAxis(li,e)}translateOnAxis(e,t){return ei.copy(e).applyQuaternion(this.quaternion),this.position.add(ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(si,e)}translateY(e){return this.translateOnAxis(ci,e)}translateZ(e){return this.translateOnAxis(li,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ri.copy(e):ri.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ii,ri,this.up):ni.lookAt(ri,ii,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),ti.setFromRotationMatrix(ni),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,e,ai),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,oi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};mi.DEFAULT_UP=new B(0,1,0),mi.DEFAULT_MATRIX_AUTO_UPDATE=!0,mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=class extends mi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gi={type:`move`},_i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},yi={h:0,s:0,l:0},bi={h:0,s:0,l:0};function xi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Er.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Er.workingColorSpace){return this.r=e,this.g=t,this.b=n,Er.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Er.workingColorSpace){if(e=Qn(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xi(i,r,e+1/3),this.g=xi(i,r,e),this.b=xi(i,r,e-1/3)}return Er.colorSpaceToWorking(this,r),this}setStyle(e,t=Dn){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let n=vi[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return Er.workingToColorSpace(Si.copy(this),e),Math.round(R(Si.r*255,0,255))*65536+Math.round(R(Si.g*255,0,255))*256+Math.round(R(Si.b*255,0,255))}getHexString(e=Dn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Er.workingColorSpace){Er.workingToColorSpace(Si.copy(this),t);let n=Si.r,r=Si.g,i=Si.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Er.workingColorSpace){return Er.workingToColorSpace(Si.copy(this),t),e.r=Si.r,e.g=Si.g,e.b=Si.b,e}getStyle(e=Dn){Er.workingToColorSpace(Si.copy(this),e);let t=Si.r,n=Si.g,r=Si.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(bi);let n=tr(yi.h,bi.h,t),r=tr(yi.s,bi.s,t),i=tr(yi.l,bi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new U;U.NAMES=vi;var Ci=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wi=class extends mi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zr,this.environmentIntensity=1,this.environmentRotation=new Zr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new B,Ei=new B,Di=new B,Oi=new B,ki=new B,Ai=new B,ji=new B,Mi=new B,Ni=new B,Pi=new B,Fi=new Lr,Ii=new Lr,Li=new Lr,Ri=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ti.subVectors(r,t),Ei.subVectors(n,t),Di.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(Ei),s=Ti.dot(Di),c=Ei.dot(Ei),l=Ei.dot(Di),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Oi)!==null&&Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Oi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Oi.x),s.addScaledVector(a,Oi.y),s.addScaledVector(o,Oi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Fi.setScalar(0),Ii.setScalar(0),Li.setScalar(0),Fi.fromBufferAttribute(e,t),Ii.fromBufferAttribute(e,n),Li.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Fi,i.x),a.addScaledVector(Ii,i.y),a.addScaledVector(Li,i.z),a}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),Ei.subVectors(e,t),Ti.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ki.subVectors(r,n),Ai.subVectors(i,n),Mi.subVectors(e,n);let s=ki.dot(Mi),c=Ai.dot(Mi);if(s<=0&&c<=0)return t.copy(n);Ni.subVectors(e,r);let l=ki.dot(Ni),u=Ai.dot(Ni);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ki,a);Pi.subVectors(e,i);let f=ki.dot(Pi),p=Ai.dot(Pi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ai,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ji.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ji,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ki,a).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Vi):Vi.fromBufferAttribute(r,t),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Hi.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Hi.copy(e.boundingBox)),Hi.applyMatrix4(e.matrixWorld),this.union(Hi)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yi),Xi.subVectors(this.max,Yi),Ui.subVectors(e.a,Yi),Wi.subVectors(e.b,Yi),Gi.subVectors(e.c,Yi),Ki.subVectors(Wi,Ui),qi.subVectors(Gi,Wi),Ji.subVectors(Ui,Gi);let t=[0,-Ki.z,Ki.y,0,-qi.z,qi.y,0,-Ji.z,Ji.y,Ki.z,0,-Ki.x,qi.z,0,-qi.x,Ji.z,0,-Ji.x,-Ki.y,Ki.x,0,-qi.y,qi.x,0,-Ji.y,Ji.x,0];return!$i(t,Ui,Wi,Gi,Xi)||(t=[1,0,0,0,1,0,0,0,1],!$i(t,Ui,Wi,Gi,Xi))?!1:(Zi.crossVectors(Ki,qi),t=[Zi.x,Zi.y,Zi.z],$i(t,Ui,Wi,Gi,Xi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new B,new B,new B,new B,new B,new B,new B,new B],Vi=new B,Hi=new zi,Ui=new B,Wi=new B,Gi=new B,Ki=new B,qi=new B,Ji=new B,Yi=new B,Xi=new B,Zi=new B,Qi=new B;function $i(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Qi.fromArray(e,a);let o=i.x*Math.abs(Qi.x)+i.y*Math.abs(Qi.y)+i.z*Math.abs(Qi.z),s=t.dot(Qi),c=n.dot(Qi),l=r.dot(Qi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ea=new B,ta=new z,na=0,ra=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:na++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Mn,this.updateRanges=[],this.gpuType=yt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXYZ(t,ea.x,ea.y,ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix4(e),this.setXYZ(t,ea.x,ea.y,ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyNormalMatrix(e),this.setXYZ(t,ea.x,ea.y,ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.transformDirection(e),this.setXYZ(t,ea.x,ea.y,ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_r(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=_r(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=_r(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_r(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=_r(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_r(t,this.array),n=_r(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=_r(t,this.array),n=_r(n,this.array),r=_r(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=_r(t,this.array),n=_r(n,this.array),r=_r(r,this.array),i=_r(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},ia=class extends ra{constructor(e,t,n){super(new Uint8Array(e),t,n)}},aa=class extends ra{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oa=class extends ra{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends ra{constructor(e,t,n){super(new Float32Array(e),t,n)}},sa=new zi,ca=new B,la=new B,ua=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?sa.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);let t=ca.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ca,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(la.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(la)),this.expandByPoint(ca.copy(e.center).sub(la))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},da=0,fa=new H,pa=new mi,ma=new B,ha=new zi,ga=new zi,_a=new B,va=class e extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:da++}),this.uuid=Zn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(In(e)?oa:aa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fa.makeRotationFromQuaternion(e),this.applyMatrix4(fa),this}rotateX(e){return fa.makeRotationX(e),this.applyMatrix4(fa),this}rotateY(e){return fa.makeRotationY(e),this.applyMatrix4(fa),this}rotateZ(e){return fa.makeRotationZ(e),this.applyMatrix4(fa),this}translate(e,t,n){return fa.makeTranslation(e,t,n),this.applyMatrix4(fa),this}scale(e,t,n){return fa.makeScale(e,t,n),this.applyMatrix4(fa),this}lookAt(e){return pa.lookAt(e),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ha.setFromBufferAttribute(n),this.morphTargetsRelative?(_a.addVectors(this.boundingBox.min,ha.min),this.boundingBox.expandByPoint(_a),_a.addVectors(this.boundingBox.max,ha.max),this.boundingBox.expandByPoint(_a)):(this.boundingBox.expandByPoint(ha.min),this.boundingBox.expandByPoint(ha.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(ha.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ga.setFromBufferAttribute(n),this.morphTargetsRelative?(_a.addVectors(ha.min,ga.min),ha.expandByPoint(_a),_a.addVectors(ha.max,ga.max),ha.expandByPoint(_a)):(ha.expandByPoint(ga.min),ha.expandByPoint(ga.max))}ha.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_a.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_a));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_a.fromBufferAttribute(a,t),o&&(ma.fromBufferAttribute(e,t),_a.add(ma)),r=Math.max(r,n.distanceToSquared(_a))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ra(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let c=new B,l=new B,u=new B,d=new z,f=new z,p=new z,m=new B,h=new B;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new B,y=new B,b=new B,x=new B;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ra(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_a.fromBufferAttribute(e,t),_a.normalize(),e.setXYZ(t,_a.x,_a.y,_a.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ra(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ya=0,ba=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ya++}),this.uuid=Zn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jn,this.stencilZFail=jn,this.stencilZPass=jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xa=new B,Sa=new B,Ca=new B,wa=new B,Ta=new B,Ea=new B,Da=new B,Oa=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xa)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xa.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xa.copy(this.origin).addScaledVector(this.direction,t),xa.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Sa.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),wa.copy(this.origin).sub(Sa);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ca),o=wa.dot(this.direction),s=-wa.dot(Ca),c=wa.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Sa).addScaledVector(Ca,d),f}intersectSphere(e,t){xa.subVectors(e.center,this.origin);let n=xa.dot(this.direction),r=xa.dot(xa)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xa)!==null}intersectTriangle(e,t,n,r,i){Ta.subVectors(t,e),Ea.subVectors(n,e),Da.crossVectors(Ta,Ea);let a=this.direction.dot(Da),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wa.subVectors(this.origin,e);let s=o*this.direction.dot(Ea.crossVectors(wa,Ea));if(s<0)return null;let c=o*this.direction.dot(Ta.cross(wa));if(c<0||s+c>a)return null;let l=-o*wa.dot(Da);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ka=class extends ba{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Aa=new H,ja=new Oa,Ma=new ua,Na=new B,Pa=new B,Fa=new B,Ia=new B,La=new B,Ra=new B,za=new B,Ba=new B,Va=class extends mi{constructor(e=new va,t=new ka){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ra.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(La.fromBufferAttribute(s,e),a?Ra.addScaledVector(La,r):Ra.addScaledVector(La.sub(t),r))}t.add(Ra)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(i),ja.copy(e.ray).recast(e.near),Ma.containsPoint(ja.origin)===!1&&(ja.intersectSphere(Ma,Na)===null||ja.origin.distanceToSquared(Na)>(e.far-e.near)**2)||(Aa.copy(i).invert(),ja.copy(e.ray).applyMatrix4(Aa),(n.boundingBox===null||ja.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ja)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ua(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ua(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ua(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ua(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ha(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ba.copy(s),Ba.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ba);return l<n.near||l>n.far?null:{distance:l,point:Ba.clone(),object:e}}function Ua(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Pa),e.getVertexPosition(c,Fa),e.getVertexPosition(l,Ia);let u=Ha(e,t,n,r,Pa,Fa,Ia,za);if(u){let e=new B;Ri.getBarycoord(za,Pa,Fa,Ia,e),i&&(u.uv=Ri.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=Ri.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=Ri.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};Ri.getNormal(Pa,Fa,Ia,t.normal),u.face=t,u.barycoord=e}return u}var Wa=new Lr,Ga=new Lr,Ka=new Lr,qa=new Lr,Ja=new H,Ya=new B,Xa=new ua,Za=new H,Qa=new Oa,$a=class extends Va{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=rt,this.bindMatrix=new H,this.bindMatrixInverse=new H,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zi),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ya),this.boundingBox.expandByPoint(Ya)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ua),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ya),this.boundingSphere.expandByPoint(Ya)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(r),e.ray.intersectsSphere(Xa)!==!1&&(Za.copy(r).invert(),Qa.copy(e.ray).applyMatrix4(Za),(this.boundingBox===null||Qa.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Qa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Lr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():I(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ga.fromBufferAttribute(r.attributes.skinIndex,e),Ka.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Wa.copy(t),t.set(0,0,0,0)):(Wa.set(...t,1),t.set(0,0,0)),Wa.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ka.getComponent(e);if(r!==0){let i=Ga.getComponent(e);Ja.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(qa.copy(Wa).applyMatrix4(Ja),r)}}return t.isVector4&&(t.w=Wa.w),t.applyMatrix4(this.bindMatrixInverse)}},eo=class extends mi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},to=class extends Ir{constructor(e=null,t=1,n=1,r,i,a,o,s,c=st,l=st,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},no=new H,ro=new H,io=class e{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){I(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new H)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new H;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ro;no.multiplyMatrices(i,t[r]),no.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new to(t,e,e,Ot,yt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(I(`Skeleton: No bone found with UUID:`,r),i=new eo),this.bones.push(i),this.boneInverses.push(new H().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ao=class extends ra{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oo=new H,so=new H,co=[],lo=new zi,uo=new H,fo=new Va,po=new ua,mo=class extends Va{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,uo)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oo),lo.copy(e.boundingBox).applyMatrix4(oo),this.boundingBox.union(lo)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ua),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oo),po.copy(e.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),e.ray.intersectsSphere(po)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,oo),so.multiplyMatrices(n,oo),fo.matrixWorld=so,fo.raycast(e,co);for(let e=0,n=co.length;e<n;e++){let n=co[e];n.instanceId=i,n.object=this,t.push(n)}co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new to(new Float32Array(r*this.count),r,this.count,jt,yt));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ho=new B,go=new B,_o=new V,vo=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ho.subVectors(n,t).cross(go.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ho),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_o.getNormalMatrix(e),r=this.coplanarPoint(ho).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yo=new ua,bo=new z(.5,.5),xo=new B,So=class{constructor(e=new vo,t=new vo,n=new vo,r=new vo,i=new vo,a=new vo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yo)}intersectsSprite(e){return yo.center.set(0,0,0),yo.radius=.7071067811865476+bo.distanceTo(e.center),yo.applyMatrix4(e.matrixWorld),this.intersectsSphere(yo)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(xo.x=r.normal.x>0?e.max.x:e.min.x,xo.y=r.normal.y>0?e.max.y:e.min.y,xo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Co=class extends ba{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wo=new B,To=new B,Eo=new H,Do=new Oa,Oo=new ua,ko=new B,Ao=new B,jo=class extends mi{constructor(e=new va,t=new Co){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)wo.fromBufferAttribute(t,e-1),To.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=wo.distanceTo(To);e.setAttribute(`lineDistance`,new W(n,1))}else I(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),Oo.radius+=i,e.ray.intersectsSphere(Oo)===!1)return;Eo.copy(r).invert(),Do.copy(e.ray).applyMatrix4(Eo);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Mo(this,e,Do,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Mo(this,e,Do,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Mo(this,e,Do,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Mo(this,e,Do,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Mo(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(wo.fromBufferAttribute(s,i),To.fromBufferAttribute(s,a),n.distanceSqToSegment(wo,To,ko,Ao)>r)return;ko.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ko);if(!(c<t.near||c>t.far))return{distance:c,point:Ao.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var No=class extends ba{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Po=new H,Fo=new Oa,Io=new ua,Lo=new B,Ro=class extends mi{constructor(e=new va,t=new No){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Io.radius+=i,e.ray.intersectsSphere(Io)===!1)return;Po.copy(r).invert(),Fo.copy(e.ray).applyMatrix4(Po);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Lo.fromBufferAttribute(l,n),zo(Lo,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Lo.fromBufferAttribute(l,a),zo(Lo,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function zo(e,t,n,r,i,a,o){let s=Fo.distanceSqToPoint(e);if(s<n){let n=new B;Fo.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Bo=class extends Ir{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vo=class extends Ir{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ho=class extends Ir{constructor(e,t,n=vt,r,i,a,o=st,s=st,c,l=kt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Uo=class extends Ho{constructor(e,t=vt,n=301,r,i,a=st,o=st,s,c=kt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wo=class extends Ir{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Go=class e extends va{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ko=class e extends va{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qo=class e extends va{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Jo=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new H;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yo=class extends Jo{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xo=class extends Yo{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Zo(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Qo=new B,$o=new B,es=new Zo,ts=new Zo,ns=new Zo,rs=class extends Jo{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:($o.subVectors(r[0],r[1]).add(r[0]),c=$o);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Qo.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Qo),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),es.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ts.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ns.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(es.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ts.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ns.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(es.calc(s),ts.calc(s),ns.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function is(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function as(e,t){let n=1-e;return n*n*t}function os(e,t){return 2*(1-e)*e*t}function ss(e,t){return e*e*t}function cs(e,t,n,r){return as(e,t)+os(e,n)+ss(e,r)}function ls(e,t){let n=1-e;return n*n*n*t}function us(e,t){let n=1-e;return 3*n*n*e*t}function ds(e,t){return 3*(1-e)*e*e*t}function fs(e,t){return e*e*e*t}function ps(e,t,n,r,i){return ls(e,t)+us(e,n)+ds(e,r)+fs(e,i)}var ms=class extends Jo{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ps(e,r.x,i.x,a.x,o.x),ps(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hs=class extends Jo{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ps(e,r.x,i.x,a.x,o.x),ps(e,r.y,i.y,a.y,o.y),ps(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gs=class extends Jo{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_s=class extends Jo{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vs=class extends Jo{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(cs(e,r.x,i.x,a.x),cs(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ys=class extends Jo{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(cs(e,r.x,i.x,a.x),cs(e,r.y,i.y,a.y),cs(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bs=class extends Jo{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(is(o,s.x,c.x,l.x,u.x),is(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},xs=Object.freeze({__proto__:null,ArcCurve:Xo,CatmullRomCurve3:rs,CubicBezierCurve:ms,CubicBezierCurve3:hs,EllipseCurve:Yo,LineCurve:gs,LineCurve3:_s,QuadraticBezierCurve:vs,QuadraticBezierCurve3:ys,SplineCurve:bs}),Ss=class extends Jo{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new xs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new xs[n.type]().fromJSON(n))}return this}},Cs=class extends Ss{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gs(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new vs(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ms(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new bs([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Yo(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ws=class extends Cs{constructor(e){super(e),this.uuid=Zn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Cs().fromJSON(n))}return this}};function Ts(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Es(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ns(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Os(a,o,n,s,c,l,0),o}function Es(e,t,n,r,i){let a;if(i===rc(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ec(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ec(i/r|0,e[i],e[i+1],a);return a&&Ks(a,a.next)&&(tc(a),a=a.next),a}function Ds(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ks(n,n.next)||Gs(n.prev,n,n.next)===0)){if(tc(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Os(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Rs(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?As(e,r,i,a):ks(e))t.push(c.i,e.i,l.i),tc(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=js(Ds(e),t),Os(e,t,n,r,i,a,2)):o===2&&Ms(e,t,n,r,i,a):Os(Ds(e),t,n,r,i,a,1);break}}}function ks(e){let t=e.prev,n=e,r=e.next;if(Gs(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Us(i,s,a,c,o,l,m.x,m.y)&&Gs(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function As(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Gs(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Bs(p,m,t,n,r),v=Bs(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Us(s,u,c,d,l,f,y.x,y.y)&&Gs(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Us(s,u,c,d,l,f,b.x,b.y)&&Gs(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Us(s,u,c,d,l,f,y.x,y.y)&&Gs(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Us(s,u,c,d,l,f,b.x,b.y)&&Gs(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function js(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ks(r,i)&&qs(r,n,n.next,i)&&Zs(r,i)&&Zs(i,r)&&(t.push(r.i,n.i,i.i),tc(n),tc(n.next),n=e=i),n=n.next}while(n!==e);return Ds(n)}function Ms(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ws(o,e)){let s=$s(o,e);o=Ds(o,o.next),s=Ds(s,s.next),Os(o,t,n,r,i,a,0),Os(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ns(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Es(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Vs(o))}i.sort(Ps);for(let e=0;e<i.length;e++)n=Fs(i[e],n);return n}function Ps(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Fs(e,t){let n=Is(e,t);if(!n)return t;let r=$s(n,e);return Ds(r,r.next),Ds(n,n.next)}function Is(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ks(e,n))return n;do{if(Ks(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Hs(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Zs(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ls(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ls(e,t){return Gs(e.prev,e,t.prev)<0&&Gs(t.next,e,e.next)<0}function Rs(e,t,n,r){let i=e;do i.z===0&&(i.z=Bs(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,zs(i)}function zs(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Bs(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Vs(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Hs(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Us(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Hs(e,t,n,r,i,a,o,s)}function Ws(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Xs(e,t)&&(Zs(e,t)&&Zs(t,e)&&Qs(e,t)&&(Gs(e.prev,e,t.prev)||Gs(e,t.prev,t))||Ks(e,t)&&Gs(e.prev,e,e.next)>0&&Gs(t.prev,t,t.next)>0)}function Gs(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ks(e,t){return e.x===t.x&&e.y===t.y}function qs(e,t,n,r){let i=Ys(Gs(e,t,n)),a=Ys(Gs(e,t,r)),o=Ys(Gs(n,r,e)),s=Ys(Gs(n,r,t));return!!(i!==a&&o!==s||i===0&&Js(e,n,t)||a===0&&Js(e,r,t)||o===0&&Js(n,e,r)||s===0&&Js(n,t,r))}function Js(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ys(e){return e>0?1:e<0?-1:0}function Xs(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&qs(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Zs(e,t){return Gs(e.prev,e,e.next)<0?Gs(e,t,e.next)>=0&&Gs(e,e.prev,t)>=0:Gs(e,t,e.prev)<0||Gs(e,e.next,t)<0}function Qs(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function $s(e,t){let n=nc(e.i,e.x,e.y),r=nc(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ec(e,t,n,r){let i=nc(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function tc(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function nc(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rc(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ic=class{static triangulate(e,t,n=2){return Ts(e,t,n)}},ac=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];oc(e),sc(n,e);let a=e.length;t.forEach(oc);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,sc(n,t[e]);let o=ic.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function oc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function sc(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var cc=class e extends qo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},lc=class e extends va{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},uc=class e extends va{constructor(e=new ws([new z(0,.5),new z(-.5,-.5),new z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new W(r,3)),this.setAttribute(`normal`,new W(i,3)),this.setAttribute(`uv`,new W(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ac.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ac.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ac.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return dc(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function dc(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var fc=class e extends va{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function pc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(hc(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(hc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function mc(e){let t={};for(let n=0;n<e.length;n++){let r=pc(e[n]);for(let e in r)t[e]=r[e]}return t}function hc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function gc(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _c(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Er.workingColorSpace}var vc={clone:pc,merge:mc},yc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xc=class extends ba{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yc,this.fragmentShader=bc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pc(e.uniforms),this.uniformsGroups=gc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Lr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sc=class extends xc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Cc=class extends ba{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=En,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wc=class extends ba{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var Ec=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Dc=class extends Ec{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cn,endingEnd:Cn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case wn:i=e,o=2*t-n;break;case Tn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case wn:a=e,s=2*n-t;break;case Tn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Oc=class extends Ec{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},kc=class extends Ec{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ac=class extends Ec{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[p]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},jc=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tc(t,this.TimeBufferType),this.values=Tc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tc(e.times,Array),values:Tc(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ac(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yn:t=this.InterpolantFactoryMethodDiscrete;break;case bn:t=this.InterpolantFactoryMethodLinear;break;case xn:t=this.InterpolantFactoryMethodSmooth;break;case Sn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yn;case this.InterpolantFactoryMethodLinear:return bn;case this.InterpolantFactoryMethodSmooth:return xn;case this.InterpolantFactoryMethodBezier:return Sn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ln(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===xn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};jc.prototype.ValueTypeName=``,jc.prototype.TimeBufferType=Float32Array,jc.prototype.ValueBufferType=Float32Array,jc.prototype.DefaultInterpolation=bn;var Mc=class extends jc{constructor(e,t,n){super(e,t,n)}};Mc.prototype.ValueTypeName=`bool`,Mc.prototype.ValueBufferType=Array,Mc.prototype.DefaultInterpolation=yn,Mc.prototype.InterpolantFactoryMethodLinear=void 0,Mc.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends jc{constructor(e,t,n,r){super(e,t,n,r)}};Nc.prototype.ValueTypeName=`color`;var Pc=class extends jc{constructor(e,t,n,r){super(e,t,n,r)}};Pc.prototype.ValueTypeName=`number`;var Fc=class extends Ec{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yr.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ic=class extends jc{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}};Ic.prototype.ValueTypeName=`quaternion`,Ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends jc{constructor(e,t,n){super(e,t,n)}};Lc.prototype.ValueTypeName=`string`,Lc.prototype.ValueBufferType=Array,Lc.prototype.DefaultInterpolation=yn,Lc.prototype.InterpolantFactoryMethodLinear=void 0,Lc.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends jc{constructor(e,t,n,r){super(e,t,n,r)}};Rc.prototype.ValueTypeName=`vector`;var zc=new B,Bc=new yr,Vc=new B,Hc=class extends mi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zc,Bc,Vc),Vc.x===1&&Vc.y===1&&Vc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,Bc,Vc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(zc,Bc,Vc),Vc.x===1&&Vc.y===1&&Vc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,Bc,Vc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Uc=new B,Wc=new z,Gc=new z,Kc=class extends Hc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xn*2*Math.atan(Math.tan(Yn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Uc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Uc.x,Uc.y).multiplyScalar(-e/Uc.z),Uc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Uc.x,Uc.y).multiplyScalar(-e/Uc.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,Gc),t.subVectors(Gc,Wc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qc=class extends Hc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jc=class extends va{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Yc=-90,Xc=1,Zc=class extends mi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kc(Yc,Xc,e,t);r.layers=this.layers,this.add(r);let i=new Kc(Yc,Xc,e,t);i.layers=this.layers,this.add(i);let a=new Kc(Yc,Xc,e,t);a.layers=this.layers,this.add(a);let o=new Kc(Yc,Xc,e,t);o.layers=this.layers,this.add(o);let s=new Kc(Yc,Xc,e,t);s.layers=this.layers,this.add(s);let c=new Kc(Yc,Xc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qc=class extends Kc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},$c=`\\[\\]\\.:\\/`,el=RegExp(`[\\[\\]\\.:\\/]`,`g`),tl=`[^\\[\\]\\.:\\/]`,nl=`[^`+$c.replace(`\\.`,``)+`]`,rl=`((?:WC+[\\/:])*)`.replace(`WC`,tl),il=`(WCOD+)?`.replace(`WCOD`,nl),al=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,tl),ol=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,tl),sl=RegExp(`^`+rl+il+al+ol+`$`),cl=[`material`,`materials`,`bones`,`map`],ll=class{constructor(e,t,n){let r=n||ul.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ul=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(el,``)}static parseTrackName(e){let t=sl.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cl.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ul.Composite=ll,ul.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ul.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ul.prototype.GetterByBindingType=[ul.prototype._getValue_direct,ul.prototype._getValue_array,ul.prototype._getValue_arrayElement,ul.prototype._getValue_toArray],ul.prototype.SetterByBindingTypeAndVersioning=[[ul.prototype._setValue_direct,ul.prototype._setValue_direct_setNeedsUpdate,ul.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ul.prototype._setValue_array,ul.prototype._setValue_array_setNeedsUpdate,ul.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ul.prototype._setValue_arrayElement,ul.prototype._setValue_arrayElement_setNeedsUpdate,ul.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ul.prototype._setValue_fromArray,ul.prototype._setValue_fromArray_setNeedsUpdate,ul.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dl=new H,fl=class{constructor(e,t,n=0,r=1/0){this.ray=new Oa(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return dl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dl),this}intersectObject(e,t=!0,n=[]){return ml(e,this,n,t),n.sort(pl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ml(e[r],this,n,t);return n.sort(pl),n}};function pl(e,t){return e.distance-t.distance}function ml(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ml(r[e],t,n,!0)}}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function hl(e,t,n,r){let i=gl(r);switch(n){case Et:return e*t;case jt:case Mt:return e*t/i.components*i.byteLength;case Nt:case Pt:return e*t*2/i.components*i.byteLength;case Dt:return e*t*3/i.components*i.byteLength;case Ot:case Ft:return e*t*4/i.components*i.byteLength;case It:case Lt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Rt:case zt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Vt:case Ut:return Math.max(e,16)*Math.max(t,8)/4;case Bt:case Ht:return Math.max(e,8)*Math.max(t,8)/2;case Wt:case Gt:case qt:case Jt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Kt:case Yt:case Xt:case Zt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case $t:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case en:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case tn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case nn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case rn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case an:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case on:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case sn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case cn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ln:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case un:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case dn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case fn:case pn:case mn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case hn:case gn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _n:case vn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function gl(e){switch(e){case pt:case mt:return{byteLength:1,components:1};case gt:case ht:case bt:return{byteLength:2,components:1};case xt:case St:return{byteLength:2,components:4};case vt:case _t:case yt:return{byteLength:4,components:1};case wt:case Tt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`185`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`185`);function _l(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vl(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},K={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},yl={basic:{uniforms:mc([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:mc([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:mc([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:mc([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:mc([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:mc([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:mc([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:mc([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:mc([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:mc([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:mc([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:mc([K.common,K.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:mc([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};yl.physical={uniforms:mc([yl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var bl={r:0,b:0,g:0},xl=new H,Sl=new V;Sl.set(-1,0,0,0,1,0,0,0,1);function Cl(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new Va(new Go(1,1,1),new xc({name:`BackgroundCubeMaterial`,uniforms:pc(yl.backgroundCube.uniforms),vertexShader:yl.backgroundCube.vertexShader,fragmentShader:yl.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xl.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sl),l.material.toneMapped=Er.getTransfer(i.colorSpace)!==An,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Va(new lc(2,2),new xc({name:`BackgroundMaterial`,uniforms:pc(yl.background.uniforms),vertexShader:yl.background.vertexShader,fragmentShader:yl.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Er.getTransfer(i.colorSpace)!==An,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(bl,_c(e)),n.buffers.color.setClear(bl.r,bl.g,bl.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function wl(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Tl(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function El(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(I(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Dl(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vo,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ol=4,kl=[.125,.215,.35,.446,.526,.582],Al=20,jl=256,Ml=new qc,Nl=new U,Pl=null,Fl=0,Il=0,Ll=!1,Rl=new B,zl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Rl}=i;Pl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Pl,Fl,Il),this._renderer.xr.enabled=Ll,e.scissorTest=!1,Hl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pl=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ut,minFilter:ut,generateMipmaps:!1,type:bt,format:Ot,colorSpace:On,depthBuffer:!1},r=Vl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vl(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Bl(r)),this._blurMaterial=Wl(r,e,t),this._ggxMaterial=Ul(r,e,t)}return r}_compileMaterial(e){let t=new Va(new va,e);this._renderer.compile(t,Ml)}_sceneToCubeUV(e,t,n,r,i){let a=new Kc(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Nl),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Va(new Go,new ka({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Nl),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Hl(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gl());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Hl(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Ml)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Ol?n-d+Ol:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Hl(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Ml),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Hl(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Ml)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&L(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Al;m>Al&&I(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Al}`);let h=[],g=0;for(let e=0;e<Al;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Hl(t,3*v*(r>_-Ol?r-_+Ol:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Ml)}};function Bl(e){let t=[],n=[],r=[],i=e,a=e-Ol+1+kl.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-Ol?s=kl[o-e+Ol-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new va;h.setAttribute(`position`,new ra(f,3)),h.setAttribute(`uv`,new ra(p,2)),h.setAttribute(`faceIndex`,new ra(m,1)),r.push(new Va(h,null)),i>Ol&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function Vl(e,t,n){let r=new zr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Hl(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Ul(e,t,n){return new xc({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:jl,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ql(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Wl(e,t,n){let r=new Float32Array(Al),i=new B(0,1,0);return new xc({name:`SphericalGaussianBlur`,defines:{n:Al,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Gl(){return new xc({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Kl(){return new xc({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ql(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Jl=class extends zr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Bo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Go(5,5,5),i=new xc({name:`CubemapFromEquirect`,uniforms:pc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Va(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ut),new Zc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Yl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Jl(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new zl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new zl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Xl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Un(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Zl(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?oa:aa)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Ql(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function $l(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function eu(e,t,n){let r=new WeakMap,i=new Lr;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Br(h,p,m,u);g.type=yt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new z(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function tu(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var nu={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ru(e,t,n,r,i,a){let o=new zr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,depthTexture:i?new Ho(t,n):void 0}),s=new zr(t,n,{type:bt,depthBuffer:!1,stencilBuffer:!1}),c=new va;c.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let l=new Sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Va(c,l),d=new qc(-1,1,1,-1,0,1),f=null,p=null,m=!1,h,g=null,_=[],v=!1;this.setSize=function(e,t){o.setSize(e,t),s.setSize(e,t);for(let n=0;n<_.length;n++){let r=_[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){_=e,v=_.length>0&&_[0].isRenderPass===!0;let t=o.width,n=o.height;for(let e=0;e<_.length;e++){let r=_[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(m||e.toneMapping===0&&_.length===0)return!1;if(g=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return v===!1&&e.setRenderTarget(o),h=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(e,t){e.toneMapping=h,m=!0;let n=o,r=s;for(let i=0;i<_.length;i++){let a=_[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(f!==e.outputColorSpace||p!==e.toneMapping){f=e.outputColorSpace,p=e.toneMapping,l.defines={},Er.getTransfer(f)===`srgb`&&(l.defines.SRGB_TRANSFER=``);let t=nu[p];t&&(l.defines[t]=``),l.needsUpdate=!0}l.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(g),e.render(u,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose()}}var iu=new Ir,au=new Ho(1,1),ou=new Br,su=new Vr,cu=new Bo,lu=[],uu=[],du=new Float32Array(16),fu=new Float32Array(9),pu=new Float32Array(4);function mu(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=lu[i];if(a===void 0&&(a=new Float32Array(i),lu[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function hu(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function gu(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _u(e,t){let n=uu[t];n===void 0&&(n=new Int32Array(t),uu[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function vu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function yu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hu(n,t))return;e.uniform2fv(this.addr,t),gu(n,t)}}function bu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(hu(n,t))return;e.uniform3fv(this.addr,t),gu(n,t)}}function xu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hu(n,t))return;e.uniform4fv(this.addr,t),gu(n,t)}}function Su(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hu(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),gu(n,t)}else{if(hu(n,r))return;pu.set(r),e.uniformMatrix2fv(this.addr,!1,pu),gu(n,r)}}function Cu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hu(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),gu(n,t)}else{if(hu(n,r))return;fu.set(r),e.uniformMatrix3fv(this.addr,!1,fu),gu(n,r)}}function wu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hu(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),gu(n,t)}else{if(hu(n,r))return;du.set(r),e.uniformMatrix4fv(this.addr,!1,du),gu(n,r)}}function Tu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Eu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hu(n,t))return;e.uniform2iv(this.addr,t),gu(n,t)}}function Du(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hu(n,t))return;e.uniform3iv(this.addr,t),gu(n,t)}}function Ou(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hu(n,t))return;e.uniform4iv(this.addr,t),gu(n,t)}}function ku(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Au(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hu(n,t))return;e.uniform2uiv(this.addr,t),gu(n,t)}}function ju(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hu(n,t))return;e.uniform3uiv(this.addr,t),gu(n,t)}}function Mu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hu(n,t))return;e.uniform4uiv(this.addr,t),gu(n,t)}}function Nu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(au.compareFunction=n.isReversedDepthBuffer()?518:515,a=au):a=iu,n.setTexture2D(t||a,i)}function Pu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||su,i)}function Fu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||cu,i)}function Iu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ou,i)}function Lu(e){switch(e){case 5126:return vu;case 35664:return yu;case 35665:return bu;case 35666:return xu;case 35674:return Su;case 35675:return Cu;case 35676:return wu;case 5124:case 35670:return Tu;case 35667:case 35671:return Eu;case 35668:case 35672:return Du;case 35669:case 35673:return Ou;case 5125:return ku;case 36294:return Au;case 36295:return ju;case 36296:return Mu;case 35678:case 36198:case 36298:case 36306:case 35682:return Nu;case 35679:case 36299:case 36307:return Pu;case 35680:case 36300:case 36308:case 36293:return Fu;case 36289:case 36303:case 36311:case 36292:return Iu}}function Ru(e,t){e.uniform1fv(this.addr,t)}function zu(e,t){let n=mu(t,this.size,2);e.uniform2fv(this.addr,n)}function Bu(e,t){let n=mu(t,this.size,3);e.uniform3fv(this.addr,n)}function Vu(e,t){let n=mu(t,this.size,4);e.uniform4fv(this.addr,n)}function Hu(e,t){let n=mu(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Uu(e,t){let n=mu(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Wu(e,t){let n=mu(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Gu(e,t){e.uniform1iv(this.addr,t)}function Ku(e,t){e.uniform2iv(this.addr,t)}function qu(e,t){e.uniform3iv(this.addr,t)}function Ju(e,t){e.uniform4iv(this.addr,t)}function Yu(e,t){e.uniform1uiv(this.addr,t)}function Xu(e,t){e.uniform2uiv(this.addr,t)}function Zu(e,t){e.uniform3uiv(this.addr,t)}function Qu(e,t){e.uniform4uiv(this.addr,t)}function $u(e,t,n){let r=this.cache,i=t.length,a=_u(n,i);hu(r,a)||(e.uniform1iv(this.addr,a),gu(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?au:iu;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ed(e,t,n){let r=this.cache,i=t.length,a=_u(n,i);hu(r,a)||(e.uniform1iv(this.addr,a),gu(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||su,a[e])}function td(e,t,n){let r=this.cache,i=t.length,a=_u(n,i);hu(r,a)||(e.uniform1iv(this.addr,a),gu(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||cu,a[e])}function nd(e,t,n){let r=this.cache,i=t.length,a=_u(n,i);hu(r,a)||(e.uniform1iv(this.addr,a),gu(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ou,a[e])}function rd(e){switch(e){case 5126:return Ru;case 35664:return zu;case 35665:return Bu;case 35666:return Vu;case 35674:return Hu;case 35675:return Uu;case 35676:return Wu;case 5124:case 35670:return Gu;case 35667:case 35671:return Ku;case 35668:case 35672:return qu;case 35669:case 35673:return Ju;case 5125:return Yu;case 36294:return Xu;case 36295:return Zu;case 36296:return Qu;case 35678:case 36198:case 36298:case 36306:case 35682:return $u;case 35679:case 36299:case 36307:return ed;case 35680:case 36300:case 36308:case 36293:return td;case 36289:case 36303:case 36311:case 36292:return nd}}var id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lu(t.type)}},ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rd(t.type)}},od=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},sd=/(\w+)(\])?(\[|\.)?/g;function cd(e,t){e.seq.push(t),e.map[t.id]=t}function ld(e,t,n){let r=e.name,i=r.length;for(sd.lastIndex=0;;){let a=sd.exec(r),o=sd.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){cd(n,l===void 0?new id(s,e,t):new ad(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new od(s),cd(n,e)),n=e}}}var ud=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ld(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function dd(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var fd=37297,pd=0;function md(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var hd=new V;function gd(e){Er._getMatrix(hd,Er.workingColorSpace,e);let t=`mat3( ${hd.elements.map(e=>e.toFixed(4))} )`;switch(Er.getTransfer(e)){case kn:return[t,`LinearTransferOETF`];case An:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function _d(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+md(e.getShaderSource(t),r)}return i}function vd(e,t){let n=gd(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var yd={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function bd(e,t){let n=yd[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var xd=new B;function Sd(){return Er.getLuminanceCoefficients(xd),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${xd.x.toFixed(4)}, ${xd.y.toFixed(4)}, ${xd.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Cd(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ed).join(`
`)}function wd(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Td(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ed(e){return e!==``}function Dd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Od(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(e){return e.replace(kd,Md)}var jd=new Map;function Md(e,t){let n=G[t];if(n===void 0){let e=jd.get(t);if(e!==void 0)n=G[e],I(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Ad(n)}var Nd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pd(e){return e.replace(Nd,Fd)}function Fd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Id(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Ld={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Rd(e){return Ld[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var zd={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Bd(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:zd[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Vd={302:`ENVMAP_MODE_REFRACTION`};function Hd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Vd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ud={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Wd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ud[e.combine]||`ENVMAP_BLENDING_NONE`}function Gd(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Kd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Rd(n),l=Bd(n),u=Hd(n),d=Wd(n),f=Gd(n),p=Cd(n),m=wd(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ed).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ed).join(`
`),_.length>0&&(_+=`
`)):(g=[Id(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ed).join(`
`),_=[Id(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:bd(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,vd(`linearToOutputTexel`,n.outputColorSpace),Sd(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ed).join(`
`)),o=Ad(o),o=Dd(o,n),o=Od(o,n),s=Ad(s),s=Dd(s,n),s=Od(s,n),o=Pd(o),s=Pd(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=dd(i,i.VERTEX_SHADER,y),S=dd(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=_d(i,x,`vertex`),n=_d(i,S,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new ud(i,h),T=Td(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,fd)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pd++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var qd=0,Jd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yd(e),t.set(e,n)),n}},Yd=class{constructor(e){this.id=qd++,this.code=e,this.usedTimes=0}};function Xd(e){return e===1030||e===37490||e===36285}function Zd(e,t,n,r,i,a){let o=new Qr,s=new Jd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,ee,k;if(C){let e=yl[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=h.isInstancedMesh===!0,re=h.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!x,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.dispersion>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=he&&!!i.anisotropyMap,Se=ge&&!!i.clearcoatMap,Ce=ge&&!!i.clearcoatNormalMap,we=ge&&!!i.clearcoatRoughnessMap,Te=ve&&!!i.iridescenceMap,Ee=ve&&!!i.iridescenceThicknessMap,j=ye&&!!i.sheenColorMap,De=ye&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,M=!!i.specularIntensityMap,Ae=be&&!!i.transmissionMap,N=be&&!!i.thicknessMap,P=!!i.gradientMap,je=!!i.alphaMap,Me=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let Ie={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:re,batchingColor:re&&h._colorsTexture!==null,instancing:A,instancingColor:A&&h.instanceColor!==null,instancingMorph:A&&h.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Er.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&x.mapping,envMapCubeUVHeight:S,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&Xd(i.normalMap.format),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:xe,clearcoat:ge,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,dispersion:_e,iridescence:ve,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ye,sheenColorMap:j,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:M,transmission:be,transmissionMap:Ae,thicknessMap:N,gradientMap:P,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:Ne,combine:i.combine,mapUv:ie&&m(i.map.channel),aoMapUv:se&&m(i.aoMap.channel),lightMapUv:ce&&m(i.lightMap.channel),bumpMapUv:le&&m(i.bumpMap.channel),normalMapUv:ue&&m(i.normalMap.channel),displacementMapUv:de&&m(i.displacementMap.channel),emissiveMapUv:fe&&m(i.emissiveMap.channel),metalnessMapUv:pe&&m(i.metalnessMap.channel),roughnessMapUv:me&&m(i.roughnessMap.channel),anisotropyMapUv:xe&&m(i.anisotropyMap.channel),clearcoatMapUv:Se&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:j&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&m(i.sheenRoughnessMap.channel),specularMapUv:Oe&&m(i.specularMap.channel),specularColorMapUv:ke&&m(i.specularColorMap.channel),specularIntensityMapUv:M&&m(i.specularIntensityMap.channel),transmissionMapUv:Ae&&m(i.transmissionMap.channel),thicknessMapUv:N&&m(i.thicknessMap.channel),alphaMapUv:je&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ue||he),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(ie||je),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&Er.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&Er.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=yl[t];n=vc.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Kd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Qd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function $d(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ef(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tf(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t,a){n.length>1&&n.sort(e||$d),r.length>1&&r.sort(t||ef),i.length>1&&i.sort(t||ef),a&&(n.reverse(),r.reverse(),i.reverse())}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function nf(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new tf,e.set(t,[i])):n>=r.length?(i=new tf,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function rf(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new B,color:new U};break;case`SpotLight`:n={position:new B,direction:new B,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function af(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var of=0;function sf(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function cf(e){let t=new rf,n=af(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new H,o=new H;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(sf);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=of++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function lf(e){let t=new cf(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function uf(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new lf(e),t.set(n,[a])):r>=i.length?(a=new lf(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var df=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ff=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,pf=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],mf=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],hf=new H,gf=new B,_f=new B;function vf(e,t,n){let r=new So,i=new z,a=new z,o=new Lr,s=new Cc,c=new wc,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new xc({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:df,fragmentShader:ff}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new va;m.setAttribute(`position`,new ra(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Va(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){I(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new zr(i.x,i.y,{format:Nt,type:bt,minFilter:ut,magFilter:ut,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Ho(i.x,i.y,yt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=kt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=st,d.map.depthTexture.magFilter=st}else l.isPointLight?(d.map=new Jl(i.x),d.map.depthTexture=new Uo(i.x,vt)):(d.map=new zr(i.x,i.y),d.map.depthTexture=new Ho(i.x,i.y,vt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=kt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=ut,d.map.depthTexture.magFilter=ut):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=st,d.map.depthTexture.magFilter=st);d.camera.updateProjectionMatrix()}let g=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<g;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),gf.setFromMatrixPosition(l.matrixWorld),e.position.copy(gf),_f.copy(e.position),_f.add(pf[t]),e.up.copy(mf[t]),e.lookAt(_f),e.updateMatrixWorld(),n.makeTranslation(-gf.x,-gf.y,-gf.z),hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(hf,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new zr(i.x,i.y,{format:Nt,type:bt})),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function yf(e,t){function n(){let t=!1,n=new Lr,r=null,i=new Lr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?pe(e.DEPTH_TEST):me(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Gn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?pe(e.STENCIL_TEST):me(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,re=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),A=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(ie)[1]),A=re>=1);let ae=null,oe={},se=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),le=new Lr().fromArray(se),ue=new Lr().fromArray(ce);function de(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let fe={};fe[e.TEXTURE_2D]=de(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=de(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=de(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=de(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),pe(e.DEPTH_TEST),o.setFunc(3),Se(!1),Ce(1),pe(e.CULL_FACE),be(0);function pe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function me(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function he(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ge(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function _e(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ve={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ve[103]=e.MIN,ve[104]=e.MAX;let ye={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function be(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(me(e.BLEND),g=!1);else if(g===!1&&(pe(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ve[n],ve[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ye[r],ye[i],ye[o],ye[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function xe(t,n){t.side===2?me(e.CULL_FACE):pe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),Se(r),t.blending===1&&t.transparent===!1?be(0):be(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Te(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?pe(e.SAMPLE_ALPHA_TO_COVERAGE):me(e.SAMPLE_ALPHA_TO_COVERAGE)}function Se(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function Ce(t){t===0?me(e.CULL_FACE):(pe(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function we(t){t!==ee&&(A&&e.lineWidth(t),ee=t)}function Te(t,n,r){t?(pe(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):me(e.POLYGON_OFFSET_FILL)}function Ee(t){t?pe(e.SCISSOR_TEST):me(e.SCISSOR_TEST)}function j(t){t===void 0&&(t=e.TEXTURE0+ne-1),ae!==t&&(e.activeTexture(t),ae=t)}function De(t,n,r){r===void 0&&(r=ae===null?e.TEXTURE0+ne-1:ae);let i=oe[r];i===void 0&&(i={type:void 0,texture:void 0},oe[r]=i),(i.type!==t||i.texture!==n)&&(ae!==r&&(e.activeTexture(r),ae=r),e.bindTexture(t,n||fe[t]),i.type=t,i.texture=n)}function Oe(){let t=oe[ae];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ke(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function M(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ae(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function N(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function P(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Fe(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function F(t){le.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),le.copy(t))}function Re(t){ue.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ue.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Be(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ae=null,oe={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,te=null,le.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:pe,disable:me,bindFramebuffer:he,drawBuffers:ge,useProgram:_e,setBlending:be,setMaterial:xe,setFlipSided:Se,setCullFace:Ce,setLineWidth:we,setPolygonOffset:Te,setScissorTest:Ee,activeTexture:j,bindTexture:De,unbindTexture:Oe,compressedTexImage2D:ke,compressedTexImage3D:M,texImage2D:Pe,texImage3D:Fe,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:Be,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Ae,texSubImage3D:N,compressedTexSubImage2D:P,compressedTexSubImage3D:je,scissor:F,viewport:Re,reset:Ve}}function bf(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new z,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):Rn(`canvas`)}function g(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?kn:Er.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),T(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),D(t)}function T(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&E(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function E(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function D(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let O=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function k(t,i){let a=r.get(t);if(t.isVideoTexture&&_e(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let te={[it]:e.REPEAT,[at]:e.CLAMP_TO_EDGE,[ot]:e.MIRRORED_REPEAT},ne={[st]:e.NEAREST,[ct]:e.NEAREST_MIPMAP_NEAREST,[lt]:e.NEAREST_MIPMAP_LINEAR,[ut]:e.LINEAR,[dt]:e.LINEAR_MIPMAP_NEAREST,[ft]:e.LINEAR_MIPMAP_LINEAR},A={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,A[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&E(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Er.getPrimaries(Er.workingColorSpace),r=o.colorSpace===``?null:Er.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=ve(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===At,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&oe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=hl(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data)}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=hl(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=ye(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=ye(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Er.getPrimaries(Er.workingColorSpace),r=o.colorSpace===``?null:Er.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ve(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h);re(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),re(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else k(i.depthTexture,0);let u=l.__webglTexture,d=he(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function fe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let pe=[],me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Er.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=O;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),O+=1,e},this.resetTextureUnits=function(){O=0},this.getTextureUnits=function(){return O},this.setTextureUnits=function(e){O=e},this.setTexture2D=k,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&le(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&fe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)le(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),le(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else le(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&fe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(pe.length=0,me.length=0,pe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(pe.push(l),me.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,me)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ge,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function xf(e,t){function n(n,r=``){let i,a=Er.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Sf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cf=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xc({vertexShader:Sf,fragmentShader:Cf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Va(new lc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tf=class extends Kn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new wf,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new z,C=null,w=new Kc;w.viewport=new Lr;let T=new Kc;T.viewport=new Lr;let E=[w,T],D=new Qc,O=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new _i,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new _i,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new _i,b[e]=t),t.getHandSpace()};function k(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,k),r.removeEventListener(`selectstart`,k),r.removeEventListener(`selectend`,k),r.removeEventListener(`squeeze`,k),r.removeEventListener(`squeezestart`,k),r.removeEventListener(`squeezeend`,k),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,ee=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,k),r.addEventListener(`selectstart`,k),r.addEventListener(`selectend`,k),r.addEventListener(`squeeze`,k),r.addEventListener(`squeezestart`,k),r.addEventListener(`squeezeend`,k),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?At:kt,a=_.stencil?Ct:vt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new zr(d.textureWidth,d.textureHeight,{format:Ot,type:pt,depthTexture:new Ho(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zr(f.framebufferWidth,f.framebufferHeight,{format:Ot,type:pt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let A=new B,re=new B;function ie(e,t,n){A.setFromMatrixPosition(t.matrixWorld),re.setFromMatrixPosition(n.matrixWorld);let r=A.distanceTo(re),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||ee!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,ee=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;let i=e.parent,a=D.cameras;ae(D,i);for(let e=0;e<a.length;e++)ae(a[e],i);a.length===2?ie(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),oe(e,D,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Xn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let se=null;function ce(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new Kc,o.layers.enable(n),o.viewport=new Lr,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Wo,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let le=new _l;le.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},Ef=new H,Df=new V;Df.set(-1,0,0,0,1,0,0,0,1);function Of(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,_c(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ef.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Df),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function kf(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return L(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=_(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Af=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jf=null;function Mf(){return jf===null&&(jf=new to(Af,16,16,Nt,bt),jf.name=`DFG_LUT`,jf.minFilter=ut,jf.magFilter=ut,jf.wrapS=at,jf.wrapT=at,jf.generateMipmaps=!1,jf.needsUpdate=!0),jf}var Nf=class{constructor(e={}){let{canvas:t=zn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Ft,Pt,Mt]),g=new Set([pt,vt,gt,Ct,xt,St]),_=new Uint32Array(4),v=new Int32Array(4),y=new B,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,ee=null,k=null;this._outputColorSpace=Dn;let te=0,ne=0,A=null,re=-1,ie=null,ae=new Lr,oe=new Lr,se=null,ce=new U(0),le=0,ue=t.width,de=t.height,fe=1,pe=null,me=null,he=new Lr(0,0,ue,de),ge=new Lr(0,0,ue,de),_e=!1,ve=new So,ye=!1,be=!1,xe=new H,Se=new B,Ce=new Lr,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return A===null?fe:1}let j=n;function De(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r185`),t.addEventListener(`webglcontextlost`,Ye,!1),t.addEventListener(`webglcontextrestored`,Xe,!1),t.addEventListener(`webglcontextcreationerror`,Ze,!1),j===null){let t=`webgl2`;if(j=De(t,e),j===null)throw De(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}}catch(e){throw L(`WebGLRenderer: `+e.message),e}let Oe,ke,M,Ae,N,P,je,Me,Ne,Pe,Fe,Ie,Le,F,Re,ze,Be,Ve,He,Ue,We,Ge,Ke;function qe(){Oe=new Xl(j),Oe.init(),We=new xf(j,Oe),ke=new El(j,Oe,e,We),M=new yf(j,Oe),ke.reversedDepthBuffer&&d&&M.buffers.depth.setReversed(!0),O=j.createFramebuffer(),ee=j.createFramebuffer(),k=j.createFramebuffer(),Ae=new $l(j),N=new Qd,P=new bf(j,Oe,M,N,ke,We,Ae),je=new Yl(T),Me=new vl(j),Ge=new wl(j,Me),Ne=new Zl(j,Me,Ae,Ge),Pe=new tu(j,Ne,Me,Ge,Ae),Ve=new eu(j,ke,P),Re=new Dl(N),Fe=new Zd(T,je,Oe,ke,Ge,Re),Ie=new Of(T,N),Le=new nf,F=new uf(Oe),Be=new Cl(T,je,M,Pe,p,s),ze=new vf(T,Pe,ke),Ke=new kf(j,Ae,ke,M),He=new Tl(j,Oe,Ae),Ue=new Ql(j,Oe,Ae),Ae.programs=Fe.programs,T.capabilities=ke,T.extensions=Oe,T.properties=N,T.renderLists=Le,T.shadowMap=ze,T.state=M,T.info=Ae}qe(),m!==1009&&(w=new ru(m,t.width,t.height,o,r,i));let Je=new Tf(T,j);this.xr=Je,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let e=Oe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Oe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){Je.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),M.viewport(ae.copy(he).multiplyScalar(fe).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),M.scissor(oe.copy(ge).multiplyScalar(fe).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){M.setScissorTest(_e=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(A!==null){let t=A.texture.format;e=h.has(t)}if(e){let e=A.texture.type,t=g.has(e),n=Be.getClearColor(),r=Be.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,j.clearBufferuiv(j.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,j.clearBufferiv(j.COLOR,0,v))}else r|=j.COLOR_BUFFER_BIT}t&&(r|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&j.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),Be.dispose(),Le.dispose(),F.dispose(),N.dispose(),je.dispose(),Pe.dispose(),Ge.dispose(),Ke.dispose(),Fe.dispose(),Je.dispose(),Je.removeEventListener(`sessionstart`,it),Je.removeEventListener(`sessionend`,at),ot.stop()};function Ye(e){e.preventDefault(),Vn(`WebGLRenderer: Context Lost.`),E=!0}function Xe(){Vn(`WebGLRenderer: Context Restored.`),E=!1;let e=Ae.autoReset,t=ze.enabled,n=ze.autoUpdate,r=ze.needsUpdate,i=ze.type;qe(),Ae.autoReset=e,ze.enabled=t,ze.autoUpdate=n,ze.needsUpdate=r,ze.type=i}function Ze(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Qe(e){let t=e.target;t.removeEventListener(`dispose`,Qe),$e(t)}function $e(e){et(e),N.remove(e)}function et(e){let t=N.get(e).programs;t!==void 0&&(t.forEach(function(e){Fe.releaseProgram(e)}),e.isShaderMaterial&&Fe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=we);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wt(e,t,n,r,i);M.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ne.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ge.setup(i,r,s,n,c);let h,g=He;if(c!==null&&(h=Me.get(c),g=Ue,g.setIndex(h)),i.isMesh)r.wireframe===!0?(M.setLineWidth(r.wireframeLinewidth*Ee()),g.setMode(j.LINES)):g.setMode(j.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),M.setLineWidth(e*Ee()),i.isLineSegments?g.setMode(j.LINES):i.isLineLoop?g.setMode(j.LINE_LOOP):g.setMode(j.LINE_STRIP)}else i.isPoints?g.setMode(j.POINTS):i.isSprite&&g.setMode(j.TRIANGLES);if(i.isBatchedMesh){if(Oe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Me.get(c).bytesPerElement:1,o=N.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(j,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function tt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,mt(e,t,n),e.side=0,e.needsUpdate=!0,mt(e,t,n),e.side=2):mt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),x=F.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];tt(a,n,e),r.add(a)}else tt(t,n,e),r.add(t)}}),x=C.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){N.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Oe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let nt=null;function rt(e){nt&&nt(e)}function it(){ot.stop()}function at(){ot.start()}let ot=new _l;ot.setAnimationLoop(rt),typeof self<`u`&&ot.setContext(self),this.setAnimationLoop=function(e){nt=e,Je.setAnimationLoop(e),e===null?ot.stop():ot.start()},Je.addEventListener(`sessionstart`,it),Je.addEventListener(`sessionend`,at),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Je.enabled===!0&&Je.isPresenting===!0,r=w!==null&&(A===null||n)&&w.begin(T,A);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(t),t=Je.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,A),x=F.get(e,C.length),x.init(t),x.state.textureUnits=P.getTextureUnits(),C.push(x),xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ve.setFromProjectionMatrix(xe,Fn,t.reversedDepth),be=this.localClippingEnabled,ye=Re.init(this.clippingPlanes,be),b=Le.get(e,S.length),b.init(),S.push(b),Je.enabled===!0&&Je.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&st(e,t,-1/0,T.sortObjects)}st(e,t,0,T.sortObjects),b.finish(),T.sortObjects===!0&&b.sort(pe,me,t.reversedDepth),Te=Je.enabled===!1||Je.isPresenting===!1||Je.hasDepthSensing()===!1,Te&&Be.addToRenderList(b,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ye===!0&&Re.beginShadows();let i=x.state.shadowsArray;if(ze.render(i,e,t),ye===!0&&Re.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)lt(n,r,e,i[t]);Te&&Be.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ct(b,e,n,n.viewport)}}else r.length>0&&lt(n,r,e,t),Te&&Be.render(e),ct(b,e,t)}A!==null&&ne===0&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ge.resetDefaultState(),re=-1,ie=null,C.pop(),C.length>0?(x=C[C.length-1],P.setTextureUnits(x.state.textureUnits),ye===!0&&Re.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function st(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ve.intersectsSprite(e)){r&&Ce.setFromMatrixPosition(e.matrixWorld).applyMatrix4(xe);let t=Pe.update(e),i=e.material;i.visible&&b.push(e,t,i,n,Ce.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ve.intersectsObject(e))){let t=Pe.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Ce.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ce.copy(e.boundingSphere.center)),Ce.applyMatrix4(e.matrixWorld).applyMatrix4(xe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&b.push(e,t,s,n,Ce.z,o)}}else i.visible&&b.push(e,t,i,n,Ce.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)st(i[e],t,n,r)}function ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ye===!0&&Re.setGlobalState(T.clippingPlanes,n),r&&M.viewport(ae.copy(r)),i.length>0&&ut(i,t,n),a.length>0&&ut(a,t,n),o.length>0&&ut(o,t,n),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function lt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Oe.has(`EXT_color_buffer_half_float`)||Oe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new zr(1,1,{generateMipmaps:!0,type:e?bt:pt,minFilter:ft,samples:Math.max(4,ke.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Er.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ce),le=T.getClearAlpha(),le<1&&T.setClearColor(0xffffff,.5),T.clear(),Te&&Be.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ye===!0&&Re.setGlobalState(T.clippingPlanes,r),ut(e,n,r),P.updateMultisampleRenderTarget(a),P.updateRenderTargetMipmap(a),Oe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,dt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(P.updateMultisampleRenderTarget(a),P.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ce,le),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ut(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&dt(o,t,n,s,l,c)}}function dt(e,t,n,r,i,a){e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function mt(e,t,n){t.isScene!==!0&&(t=we);let r=N.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Fe.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Fe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=je.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Qe),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return _t(e,s),d}else s.uniforms=Fe.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Fe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Re.uniform),_t(e,s),r.needsLights=Et(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function ht(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ud.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function _t(e,t){let n=N.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function yt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}function wt(e,t,n,r,i){t.isScene!==!0&&(t=we),P.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=A===null?T.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Er.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=je.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=N.get(r),y=x.state.lights;if(ye===!0&&(be===!0||e!==ie)){let t=e===ie&&r.id===re;Re.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Re.numPlanes||v.numIntersection!==Re.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;b===!0&&(S=mt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,S,v));let C=!1,w=!1,E=!1,O=S.getUniforms(),ee=v.uniforms;if(M.useProgram(S.program)&&(C=!0,w=!0,E=!0),r.id!==re&&(re=r.id,w=!0),v.needsLights){let e=yt(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,w=!0)}if(C||ie!==e){M.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(j,`projectionMatrix`,e.projectionMatrix),O.setValue(j,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(j,Se.setFromMatrixPosition(e.matrixWorld)),ke.logarithmicDepthBuffer&&O.setValue(j,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(j,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,w=!0,E=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&O.setValue(j,`directionalShadowMap`,y.state.directionalShadowMap,P),y.state.spotShadowMap.length>0&&O.setValue(j,`spotShadowMap`,y.state.spotShadowMap,P),y.state.pointShadowMap.length>0&&O.setValue(j,`pointShadowMap`,y.state.pointShadowMap,P)),i.isSkinnedMesh){O.setOptional(j,i,`bindMatrix`),O.setOptional(j,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(j,`boneTexture`,e.boneTexture,P))}i.isBatchedMesh&&(O.setOptional(j,i,`batchingTexture`),O.setValue(j,`batchingTexture`,i._matricesTexture,P),O.setOptional(j,i,`batchingIdTexture`),O.setValue(j,`batchingIdTexture`,i._indirectTexture,P),O.setOptional(j,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(j,`batchingColorTexture`,i._colorsTexture,P));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Ve.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(j,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=Mf()),w){if(O.setValue(j,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Tt(ee,E),a&&r.fog===!0&&Ie.refreshFogUniforms(ee,a),Ie.refreshMaterialUniforms(ee,r,fe,de,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;ee.probesSH.value=e.texture,ee.probesMin.value.copy(e.boundingBox.min),ee.probesMax.value.copy(e.boundingBox.max),ee.probesResolution.value.copy(e.resolution)}ud.upload(j,ht(v),ee,P)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ud.upload(j,ht(v),ee,P),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(j,`center`,i.center),O.setValue(j,`modelViewMatrix`,i.modelViewMatrix),O.setValue(j,`normalMatrix`,i.normalMatrix),O.setValue(j,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ke.update(n,S),Ke.bind(n,S)}}return S}function Tt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Et(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(e,t,n){let r=N.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),N.get(e.texture).__webglTexture=t,N.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=N.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){A=e,te=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=N.get(e);if(o.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(j.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest,M.viewport(ae),M.scissor(oe),M.setScissorTest(se),re=-1;return}if(o.__webglFramebuffer===void 0)P.setupRenderTarget(e);else if(o.__hasExternalTextures)P.rebindTextures(e,N.get(e.texture).__webglTexture,N.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&N.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);P.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=N.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&P.useMultisampledRTT(e)===!1?N.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest}else ae.copy(he).multiplyScalar(fe).floor(),oe.copy(ge).multiplyScalar(fe).floor(),se=_e;if(n!==0&&(r=O),M.bindFramebuffer(j.FRAMEBUFFER,r)&&M.drawBuffers(e,r),M.viewport(ae),M.scissor(oe),M.setScissorTest(se),i){let r=N.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=N.get(e.textures[t]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=N.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,t.__webglTexture,n)}re=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=N.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){M.bindFramebuffer(j.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s),!ke.textureFormatReadable(c)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ke.textureTypeReadable(l)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&j.readPixels(t,n,r,i,We.convert(c),We.convert(l),a)}finally{let e=A===null?null:N.get(A).__webglFramebuffer;M.bindFramebuffer(j.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=N.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){M.bindFramebuffer(j.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s),!ke.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ke.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,d),j.bufferData(j.PIXEL_PACK_BUFFER,a.byteLength,j.STREAM_READ),j.readPixels(t,n,r,i,We.convert(l),We.convert(u),0);let f=A===null?null:N.get(A).__webglFramebuffer;M.bindFramebuffer(j.FRAMEBUFFER,f);let p=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Wn(j,p,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,d),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,a),j.deleteBuffer(d),j.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;P.setTexture2D(e,0),j.copyTexSubImage2D(j.TEXTURE_2D,n,0,0,o,s,i,a),M.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=We.convert(t.format),_=We.convert(t.type),v;t.isData3DTexture?(P.setTexture3D(t,0),v=j.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(P.setTexture2DArray(t,0),v=j.TEXTURE_2D_ARRAY):(P.setTexture2D(t,0),v=j.TEXTURE_2D),M.activeTexture(j.TEXTURE0),M.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,t.flipY),M.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),M.pixelStorei(j.UNPACK_ALIGNMENT,t.unpackAlignment);let y=M.getParameter(j.UNPACK_ROW_LENGTH),b=M.getParameter(j.UNPACK_IMAGE_HEIGHT),x=M.getParameter(j.UNPACK_SKIP_PIXELS),S=M.getParameter(j.UNPACK_SKIP_ROWS),C=M.getParameter(j.UNPACK_SKIP_IMAGES);M.pixelStorei(j.UNPACK_ROW_LENGTH,h.width),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,h.height),M.pixelStorei(j.UNPACK_SKIP_PIXELS,l),M.pixelStorei(j.UNPACK_SKIP_ROWS,u),M.pixelStorei(j.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=N.get(e),r=N.get(t),h=N.get(n.__renderTarget),g=N.get(r.__renderTarget);M.bindFramebuffer(j.READ_FRAMEBUFFER,h.__webglFramebuffer),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,N.get(e).__webglTexture,i,d+n),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,N.get(t).__webglTexture,a,m+n)),j.blitFramebuffer(l,u,o,s,f,p,o,s,j.DEPTH_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||N.has(e)){let n=N.get(e),r=N.get(t);M.bindFramebuffer(j.READ_FRAMEBUFFER,ee),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,k);for(let e=0;e<c;e++)w?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,n.__webglTexture,i),T?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,r.__webglTexture,a),i===0?T?j.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):j.copyTexSubImage2D(v,a,f,p,l,u,o,s):j.blitFramebuffer(l,u,o,s,f,p,o,s,j.COLOR_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?j.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h);M.pixelStorei(j.UNPACK_ROW_LENGTH,y),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,b),M.pixelStorei(j.UNPACK_SKIP_PIXELS,x),M.pixelStorei(j.UNPACK_SKIP_ROWS,S),M.pixelStorei(j.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&j.generateMipmap(v),M.unbindTexture()},this.initRenderTarget=function(e){N.get(e).__webglFramebuffer===void 0&&P.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?P.setTextureCube(e,0):e.isData3DTexture?P.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?P.setTexture2DArray(e,0):P.setTexture2D(e,0),M.unbindTexture()},this.resetState=function(){te=0,ne=0,A=null,M.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Er._getDrawingBufferColorSpace(e),t.unpackColorSpace=Er._getUnpackColorSpace()}},Pf={hair:`part`,hairColor:`#442641`,hairLight:`#98534c`,skin:`#ffbd83`,shade:`#df7858`,suit:`#3d5aa3`,dark:`#1b285a`,light:`#6c8fdc`,tie:`#fb465e`,build:`square`,eyewear:`none`,outfit:`suit`},Ff={hair:`bob`,hairColor:`#3a2046`,hairLight:`#8a4870`,skin:`#ffd0a1`,shade:`#eb8566`,suit:`#16909c`,dark:`#0d405a`,light:`#48d6c6`,tie:`#ffc338`,build:`lean`,eyewear:`none`,outfit:`suit`},If={hair:`curls`,hairColor:`#33234a`,hairLight:`#74507c`,skin:`#bb6d4a`,shade:`#833f39`,suit:`#8d4585`,dark:`#42274f`,light:`#d383bb`,tie:`#54e5d0`,build:`lean`,eyewear:`none`,outfit:`suit`},Lf={hair:`silver`,hairColor:`#c9d1e6`,hairLight:`#f2f5ff`,skin:`#ffb988`,shade:`#e07a58`,suit:`#39509a`,dark:`#1a2350`,light:`#6684d3`,tie:`#ff3d50`,build:`broad`,eyewear:`glasses`,outfit:`suit`,lined:!0},Rf={hair:`curls`,hairColor:`#33234a`,hairLight:`#74507c`,skin:`#bb6d4a`,shade:`#833f39`,suit:`#eef4ff`,dark:`#5a7ba6`,light:`#ffffff`,tie:`#fca437`,build:`lean`,eyewear:`glasses`,outfit:`shirt`},zf={hair:`silver`,hairColor:`#d8deef`,hairLight:`#ffffff`,skin:`#f0ad77`,shade:`#c76c55`,suit:`#6b2458`,dark:`#3a0f33`,light:`#a34a89`,tie:`#ffce36`,build:`square`,eyewear:`shades`,outfit:`suit`,lined:!0},Bf={hair:`crop`,hairColor:`#2a2038`,hairLight:`#5b4a6c`,skin:`#e79a68`,shade:`#a95a44`,suit:`#fdfbf2`,dark:`#23264a`,light:`#ffffff`,tie:`#eb3851`,build:`lean`,eyewear:`none`,outfit:`waiter`},Vf={hair:`crop`,hairColor:`#7a3a22`,hairLight:`#b86a3c`,skin:`#ffc79a`,shade:`#e08866`,suit:`#fffdf5`,dark:`#9fb0cb`,light:`#ffffff`,tie:`#e2483f`,build:`broad`,eyewear:`none`,outfit:`chef`},Hf={hair:`bun`,hairColor:`#8a3f2a`,hairLight:`#d07a45`,skin:`#f5b98d`,shade:`#c97658`,suit:`#e2843f`,dark:`#8a4220`,light:`#ffb36b`,tie:`#fff3d0`,build:`lean`,eyewear:`none`,outfit:`parka`},Uf={hair:`tousled`,hairColor:`#28213d`,hairLight:`#554364`,skin:`#faad79`,shade:`#cb604e`,suit:`#2f4c9c`,dark:`#1a2a5e`,light:`#4d70cb`,tie:`#ffce36`,build:`lean`,eyewear:`none`,outfit:`suit`},Wf={hair:`bun`,hairColor:`#2b1f3f`,hairLight:`#6b4b78`,skin:`#c98058`,shade:`#8f4d40`,suit:`#1f8f86`,dark:`#0f4a52`,light:`#56d3bd`,tie:`#ffc338`,build:`lean`,eyewear:`glasses`,outfit:`suit`},Gf={hair:`silver`,hairColor:`#8f99b5`,hairLight:`#c9d1e6`,skin:`#f2ab80`,shade:`#c9704f`,suit:`#4b4f68`,dark:`#25283d`,light:`#7f86a8`,tie:`#c8a13a`,build:`broad`,eyewear:`none`,outfit:`suit`,lined:!0},Kf=[{...Pf,suit:`#3d5aa3`},{...Pf,hair:`crop`,hairColor:`#241c34`,hairLight:`#57446b`,skin:`#8f5438`,shade:`#5f3230`,suit:`#5b6480`,dark:`#2c3147`,light:`#8f99ba`,tie:`#54e5d0`},{...Pf,hair:`bob`,hairColor:`#a4502c`,hairLight:`#e08a4c`,skin:`#ffd9b5`,shade:`#e59a7a`,suit:`#3b4c86`,dark:`#1d274f`,light:`#6f86cf`,tie:`#ff9a3d`,build:`lean`},{...Pf,hair:`crop`,hairColor:`#e0a63e`,hairLight:`#ffd77a`,skin:`#ffc79a`,shade:`#e08866`,suit:`#4a5f9e`,dark:`#222e58`,light:`#7e97da`,tie:`#9c6bd6`}],qf=[If,{...If,hair:`bob`,hairColor:`#e8b04a`,hairLight:`#ffe08a`,skin:`#ffd9b5`,shade:`#e59a7a`,eyewear:`glasses`},{...If,hair:`crop`,hairColor:`#2a2038`,hairLight:`#5b4a6c`,skin:`#e0a070`,shade:`#a9634a`,build:`square`}],Jf=[Wf,{...Wf,hair:`part`,hairColor:`#8a3f2a`,hairLight:`#d07a45`,skin:`#ffd0a8`,shade:`#e08a6c`,build:`square`},{...Wf,hair:`curls`,hairColor:`#33234a`,hairLight:`#74507c`,skin:`#8f5438`,shade:`#5f3230`,eyewear:`none`}],Yf=[Gf,{...Gf,hair:`bob`,hairColor:`#c9d1e6`,hairLight:`#f2f5ff`,skin:`#ffd0a1`,shade:`#eb8566`,build:`square`,eyewear:`glasses`}],q={analyst:Uf,vp:Wf,director:Gf,brad:Pf,victoria:Ff,consultant:If,richard:Lf,oliver:Rf,ceo:zf,waiter:Bf,chef:Vf,traveller:Hf},Xf={corner:{...Pf,outfit:`vest`,suit:`#24408a`,light:`#3d62bd`},cabin:Lf,kitchen:Ff,helipad:Lf};function Zf(e,t){return e===3?t%2?Bf:Vf:e===4||e===2&&t%2?Hf:Rf}function Qf(e,t,n,r){if(e===`boss`)return Xf[n];if(e===`intern`)return Zf(t,r);let i=e===`associate`?Kf:e===`vp`?Jf:e===`md`?Yf:qf,a=i[r%i.length];return t===4?{...a,outfit:e===`associate`||e===`consultant`?`vest`:`parka`}:a}var $f=[{leftX:.3,leftY:-.36,leftZ:.12,leftGrip:1,leftElbow:1,rightX:-.3,rightY:-.36,rightZ:.12,rightGrip:1,rightElbow:1,chestPitch:-.06,headPitch:.1},{leftX:.06,leftY:-.12,leftZ:.34,leftGrip:.9,chestPitch:.1,headPitch:.3,rightX:-.28,rightY:-.3,rightZ:.26,rightGrip:.7},{leftX:.13,leftY:-.17,leftZ:.25,rightX:-.13,rightY:-.13,rightZ:.27,leftGrip:.6,rightGrip:.6,leftElbow:.7,rightElbow:.7,chestPitch:-.04},{leftX:.4,leftY:-.02,leftZ:.42,leftGrip:.1,rightX:-.34,rightY:-.2,rightZ:.3,rightGrip:.7,chestYaw:.16,chestPitch:.12,headRoll:.1}],ep={leftX:.33,leftY:.25,leftZ:.06,leftGrip:.75,leftElbow:.7,rightX:-.3,rightY:-.02,rightZ:.44,rightGrip:.2,chestYaw:-.12,headRoll:-.16},tp={rightX:-.56,rightY:.36,rightZ:.02,rightGrip:.8,rightElbow:.7,rightWrist:-.4,leftX:.36,leftY:-.16,leftZ:.46,leftGrip:1,leftPoint:1,chestYaw:-.3,chestPitch:-.14,hipYaw:-.1,hipX:-.05,headPitch:.05},np={rightX:.1,rightY:-.02,rightZ:.6,rightGrip:.05,rightWrist:.5,leftX:.36,leftY:-.34,leftZ:-.22,leftElbow:.6,chestYaw:.52,chestPitch:.34,hipYaw:.2,hipZ:.08,headPitch:-.05},rp={rightX:-.2,rightY:.52,rightZ:.02,leftX:.2,leftY:.52,leftZ:.02,rightGrip:.3,leftGrip:.3,rightElbow:.8,leftElbow:.8,chestPitch:-.3,hipY:-.08,hipPitch:-.05,headPitch:-.06},ip={rightX:-.16,rightY:-.02,rightZ:.58,leftX:.16,leftY:-.02,leftZ:.58,rightGrip:.1,leftGrip:.1,chestPitch:.5,hipPitch:.1,hipZ:.06},ap={leftX:.24,leftY:-.06,leftZ:.36,leftGrip:.8,rightX:-.24,rightY:-.12,rightZ:.36,rightGrip:.8,leftElbow:.6,rightElbow:.6,chestPitch:.16,hipY:-.06,headPitch:.12},op={chestPitch:-.42,hipZ:-.12,hipY:-.05,headPitch:-.3,rightX:-.5,rightY:.12,rightZ:-.1,leftX:.5,leftY:.1,leftZ:-.1,rightGrip:0,leftGrip:0},sp={hipY:-.66,hipZ:-.1,hipPitch:.35,chestPitch:.65,headPitch:.3,leftX:.16,leftY:.32,leftZ:.2,rightX:-.16,rightY:.32,rightZ:.2,leftGrip:.2,rightGrip:.2,leftElbow:.8,rightElbow:.8},cp={leftX:.3,leftY:.36,leftZ:.16,rightX:-.3,rightY:.36,rightZ:.16,leftGrip:0,rightGrip:0,chestPitch:-.1,leftElbow:.5,rightElbow:.5},lp={leftX:.52,leftY:-.02,leftZ:.24,rightX:-.52,rightY:-.02,rightZ:.24,leftGrip:0,rightGrip:0,chestPitch:-.18,headRoll:.14,headPitch:-.08},up={leftX:.46,leftY:.2,leftZ:.2,rightX:-.46,rightY:.2,rightZ:.2,leftGrip:1,rightGrip:1,chestPitch:-.26,hipY:-.08,headPitch:-.14,leftElbow:.9,rightElbow:.9},dp=new Ho(1,1);dp.compareFunction=515,dp.needsUpdate=!0;var fp={uShadowMap:{value:dp},uSunMatrix:{value:new H},uSunDirection:{value:new B(0,1,0)},uShadowTexel:{value:1/2048},uShadowCeiling:{value:1e4},uLamps:{value:Array.from({length:10},()=>new Lr(0,-1e4,0,1))},uTime:{value:0},uEye:{value:new B}},pp=.5,mp=`
#include <common>
#include <skinning_pars_vertex>
attribute float glow;
attribute float part;
uniform float uGroup;
uniform vec4 uMapWindow;
varying vec3 vColor;
varying vec3 vWorld;
varying vec3 vNormalWorld;
varying vec2 vUv;
varying float vGlow;
varying float vGroup;
DEFORM_PARS
void main() {
  vec3 transformed = position;
  vec3 objectNormal = normal;
  vColor = color;
  vGlow = glow;
  vUv = uv * uMapWindow.zw + uMapWindow.xy;
  mat4 toWorld = modelMatrix;
  #ifdef USE_INSTANCING
    toWorld = modelMatrix * instanceMatrix;
  #endif
  #ifdef USE_INSTANCING_COLOR
    vColor *= instanceColor;
  #endif
  DEFORM
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vec4 world = toWorld * vec4(transformed, 1.);
  vWorld = world.xyz;
  vNormalWorld = mat3(toWorld) * objectNormal;
  vGroup = uGroup + part * (uGroup < ${pp.toFixed(2)} ? .46 : .2);
  gl_Position = projectionMatrix * viewMatrix * world;
}`,hp=`
layout(location = 0) out vec4 outPaint;
layout(location = 1) out vec4 outLines;
#include <common>
uniform highp sampler2DShadow uShadowMap;
uniform mat4 uSunMatrix;
uniform vec3 uSunDirection;
uniform float uShadowTexel;
uniform vec3 uEye;
uniform vec4 uLamps[10];
uniform vec3 uTint;
uniform float uGlow;
uniform float uFlash;
DISSOLVE_PARS
#ifdef INK_MAP
uniform sampler2D map;
#endif
varying vec3 vColor;
varying vec3 vWorld;
varying vec3 vNormalWorld;
varying vec2 vUv;
varying float vGlow;
varying float vGroup;

vec2 octahedral(vec3 n) {
  n /= abs(n.x) + abs(n.y) + abs(n.z);
  vec2 folded = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.);
  return (n.z >= 0. ? n.xy : folded) * .5 + .5;
}

float sunShadow(vec3 normal) {
  vec3 at = (uSunMatrix * vec4(vWorld + normal * .035, 1.)).xyz;
  if (at.x < 0. || at.x > 1. || at.y < 0. || at.y > 1. || at.z > 1.) return 1.;
  // Nine filtered taps weighted as a 5x5 tent, then sharpened: the edge stays
  // smooth under magnification without a wide penumbra breaking into dots.
  vec2 texel = at.xy / uShadowTexel;
  vec2 base = floor(texel + .5);
  vec2 s = texel + .5 - base;
  base = (base - .5) * uShadowTexel;
  vec3 uw = vec3(4. - 3. * s.x, 7., 1. + 3. * s.x);
  vec3 vw = vec3(4. - 3. * s.y, 7., 1. + 3. * s.y);
  vec3 u = vec3((3. - 2. * s.x) / uw.x - 2., (3. + s.x) / 7., s.x / uw.z + 2.) * uShadowTexel;
  vec3 v = vec3((3. - 2. * s.y) / vw.x - 2., (3. + s.y) / 7., s.y / vw.z + 2.) * uShadowTexel;
  float sum = 0.;
  for (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++)
    sum += uw[i] * vw[j] * texture(uShadowMap, vec3(base + vec2(u[i], v[j]), at.z));
  return smoothstep(.3, .7, sum / 144.);
}

float lampLight(vec3 normal) {
  float sum = 0.;
  for (int i = 0; i < 10; i++) {
    vec3 toLamp = uLamps[i].xyz - vWorld;
    float far = max(dot(toLamp, toLamp), 1e-4);
    float range = 1. - min(1., far / (uLamps[i].w * uLamps[i].w));
    sum += range * range * (.25 + .75 * max(0., dot(normal, toLamp) * inversesqrt(far)));
  }
  return sum;
}

void main() {
  vec3 paint = vColor * uTint;
  #ifdef INK_MAP
    paint *= texture(map, vUv).rgb;
  #endif
  DISSOLVE
  vec3 normal = normalize(gl_FrontFacing ? vNormalWorld : -vNormalWorld);
  float facing = smoothstep(0., .32, dot(normal, uSunDirection));
  float light = facing > 0. ? facing * sunShadow(normal) : 0.;
  light = max(light, lampLight(normal));
  // People carry the timing cues, so a soft light from the camera keeps them readable in shade.
  if (vGroup > .495) light = max(light, .92 * smoothstep(.2, .85, dot(normal, normalize(uEye - vWorld + vec3(0., 1.2, 0.)))));
  light = clamp(light, 0., 1.);
  paint = mix(paint, vec3(1., .93, .82), uFlash);
  outPaint = vec4(sRGBTransferOETF(vec4(paint, 1.)).rgb, clamp(max(max(vGlow, uGlow), uFlash * .8), 0., 1.));
  outLines = vec4(octahedral(normalize((viewMatrix * vec4(normal, 0.)).xyz)), vGroup, light);
}`,gp=`
layout(location = 0) out vec4 outPaint;
uniform float uShadowCeiling;
DISSOLVE_PARS
varying vec3 vWorld;
void main() {
  if (vWorld.y > uShadowCeiling) discard;
  DISSOLVE
  outPaint = vec4(1.);
}`,_p={declare:`uniform float uDissolve;`,apply:`if (length(fract(mat2(.8,-.6,.6,.8) * gl_FragCoord.xy / 11.) - .5) < uDissolve * .78) discard;`};function vp(e,t){return e.replace(`DISSOLVE_PARS`,t?_p.declare:``).replace(`DISSOLVE`,t?_p.apply:``)}var yp=class extends xc{tint;glow;flash;dissolve;window;map;caster;constructor({color:e=0xffffff,map:t,glow:n=0,dissolves:r=!1,doubleSided:i=!1,group:a=.02,deform:o,uniforms:s={}}={}){let c={uTint:{value:new U(e)},uGlow:{value:n},uFlash:{value:0},uDissolve:{value:0},uGroup:{value:a},uMapWindow:{value:new Lr(0,0,1,1)}};super({glslVersion:Pn,vertexColors:!0,side:i?2:0,defines:t?{INK_MAP:``}:{},vertexShader:mp.replace(`DEFORM_PARS`,o?.declare??``).replace(`DEFORM`,o?.apply??``),fragmentShader:vp(hp,r),uniforms:{...fp,...c,...t&&{map:{value:t}},...s}}),this.map=t,this.tint=c.uTint,this.glow=c.uGlow,this.flash=c.uFlash,this.dissolve=c.uDissolve,this.window=c.uMapWindow,t&&this.window.value.set(t.offset.x,t.offset.y,t.repeat.x,t.repeat.y);let{glslVersion:l,vertexColors:u,side:d,uniforms:f}=this;this.caster=new xc({glslVersion:l,vertexColors:u,side:d,vertexShader:this.vertexShader,fragmentShader:vp(gp,r),uniforms:f,colorWrite:!1})}dispose(){super.dispose(),this.caster.dispose(),this.map?.dispose()}};function bp(e){return new yp({map:e,glow:1,group:0})}var xp={uSceneDepth:{value:null},uResolution:{value:new z(1,1)},uDepthRange:{value:new z(.1,100)}},Sp=`
uniform highp sampler2D uSceneDepth;
uniform vec2 uResolution;
uniform vec2 uDepthRange;
float eyeDepth(float depth) {
  return uDepthRange.x * uDepthRange.y / (uDepthRange.y - depth * (uDepthRange.y - uDepthRange.x));
}
float behindScene(float softness) {
  float scene = eyeDepth(texture(uSceneDepth, gl_FragCoord.xy / uResolution).x);
  return clamp((scene - eyeDepth(gl_FragCoord.z)) / softness, 0., 1.);
}`,Cp=class extends xc{tint;strength;map;constructor({color:e=0xffffff,map:t,opacity:n=1,additive:r=!1,softness:i=.06}={}){let a={uTint:{value:new U(e)},uOpacity:{value:n}};super({glslVersion:Pn,transparent:!0,depthTest:!1,depthWrite:!1,vertexColors:!0,side:2,blending:r?2:1,defines:t?{VEIL_MAP:``}:{},uniforms:{...xp,...a,uTime:fp.uTime,...t&&{map:{value:t}}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vColor;
        void main() {
          vUv = uv;
          vColor = color;
          mat4 toView = modelViewMatrix;
          #ifdef USE_INSTANCING
            toView = modelViewMatrix * instanceMatrix;
          #endif
          gl_Position = projectionMatrix * toView * vec4(position, 1.);
        }`,fragmentShader:`
        layout(location = 0) out vec4 outColor;
        ${Sp}
        uniform vec3 uTint;
        uniform float uOpacity;
        #ifdef VEIL_MAP
        uniform sampler2D map;
        #endif
        varying vec2 vUv;
        varying vec3 vColor;
        void main() {
          vec4 veil = vec4(uTint * vColor, uOpacity * behindScene(${i.toFixed(3)}));
          #ifdef VEIL_MAP
            veil *= texture(map, vUv);
          #endif
          outColor = veil;
        }`}),this.map=t,this.tint=a.uTint,this.strength=a.uOpacity}dispose(){super.dispose(),this.map?.dispose()}};function wp(e,t){let n=new Va(e,new Cp(t));return n.layers.set(1),n}var Tp=[`smug`,`angry`,`shout`,`focus`,`shocked`,`out`,`wince`,`worried`,`talk`,`tired`,`grin`],J=`#10132d`,Ep=1024,Dp=256,Op=326,kp=256,Ap=372,jp=652,Mp=matchMedia(`(pointer: coarse)`).matches?1:1.5,Np=[990/Ep,1-990/Ep],Pp=.0026,Fp={left:-65*Pp,right:65*Pp,bottom:-4.5*Pp,top:161*Pp,u:0,v:1-Op/Ep,width:Dp/Ep,height:Op/Ep,mark:2},Ip=256,Lp=745,Rp=1.535,zp={left:-.256,right:Ip/1e3,bottom:Rp-Lp/1e3,top:Rp,u:0,v:1-1024/Ep,width:kp/Ep,height:Ap/Ep};function Bp(e){return e<8?[e%4,Math.floor(e/4)]:[e-7,2]}function Vp(e,t){let[n,r]=Bp(Tp.indexOf(e));return t.set(n*Dp/Ep,-r*Op/Ep)}var Hp=class{ctx;constructor(e){this.ctx=e,e.lineCap=e.lineJoin=`round`}fill(e,t){return this.ctx.fillStyle=e,this.ctx.fill(new Path2D(t)),this}stroke(e,t,n){return this.ctx.strokeStyle=e,this.ctx.lineWidth=t,this.ctx.stroke(new Path2D(n)),this}shape(e,t,n=4.5){return this.fill(e,t).stroke(J,n,t)}},Up=`M58 101L102 111 99 129 71 126z`,Wp=`M119 111L164 102 153 125 123 128z`,Gp=`M60 91L101 109M120 108L160 90`;function Kp(e,t,n){if(t.eyewear===`shades`&&n!==`out`)e.shape(J,`M50 97L105 105h12L172 97 161 129 127 133 111 112 97 133 62 129z`),e.stroke(`#76e4ef`,4,`M73 106l-7 13M88 108l-7 14M146 107l-8 14`);else if(n===`shocked`||n===`worried`){let t=n===`worried`?5:3.6;e.shape(`#fff`,`M62 112a20 21 0 1 0 40 0a20 21 0 1 0-40 0M120 112a20 21 0 1 0 40 0a20 21 0 1 0-40 0`,4),e.stroke(J,t*2,`M83 113v1M139 113v1`),e.stroke(J,7,n===`worried`?`M60 90L96 78M126 78L162 90`:`M62 80Q80 66 98 77M124 77Q142 66 160 80`)}else n===`out`?e.stroke(J,9,`M66 99L98 125M98 99L66 125M124 99L156 125M156 99L124 125`):n===`wince`?(e.stroke(J,8,`M64 100L98 113 66 126M158 100L124 113 156 126`),e.stroke(J,7,`M62 88L96 100M126 100L160 88`)):n===`tired`?(e.shape(`#fff`,`M60 111L102 113 98 127 72 126zM119 113L162 111 152 126 124 127z`,3),e.stroke(J,8,`M57 112L103 114M118 114L165 112`),e.stroke(J,8,`M84 119v5M136 119v5`),e.stroke(t.shade,4,`M66 136q14 7 30 1M124 137q16 6 30-1`),e.stroke(J,6,`M62 98L98 94M124 94L160 98`)):n===`talk`||n===`grin`?(e.shape(`#fff`,`M60 103L102 109 99 129 71 126zM119 109L162 103 153 125 123 128z`,3),e.stroke(J,6,`M58 103L103 109M118 109L164 103`),e.stroke(J,9,`M90 113v8M132 113v8`),e.stroke(J,7,`M62 93L100 97M121 97L160 90`)):n===`smug`?(e.shape(`#fff`,`M60 109L102 111 99 129 71 126zM119 111L163 108 153 125 123 128z`,3),e.stroke(J,7,`M58 108L103 111M119 111L165 107`),e.stroke(J,8.5,`M91 116v7M133 115v7`),e.stroke(J,7,`M60 97L100 100M122 92Q142 74 162 88`)):(e.shape(`#fff`,`${Up}${Wp}`,3),e.stroke(J,6,`M58 101L102 111M119 111L164 102`),e.stroke(J,9,`M90 113v8M132 113v8`),e.stroke(J,8,Gp))}function qp(e,t){t===`shout`?(e.shape(`#b3243f`,`M82 146L108 137 136 142 144 160 130 175 94 175 80 160z`,3.6),e.fill(`#ff8a7d`,`M93 173L101 160 123 159 131 173z`),e.fill(`#fff`,`M87 148L109 141 133 145 131 154 93 155z`)):t===`angry`||t===`wince`?(e.shape(`#fff`,`M84 150L110 142 138 149 133 165 90 166z`,4.5),e.stroke(J,3,`M86 157L136 156M98 147v19M111 143v23M124 146v19`)):t===`talk`?(e.shape(`#b3243f`,`M90 152L111 147 133 151 129 167 112 172 96 167z`,3.6),e.fill(`#fff`,`M94 153L111 150 129 153 128 158 95 159z`)):t===`grin`?(e.shape(`#fff`,`M84 148Q111 156 138 146L132 163Q112 176 92 165z`,4.5),e.stroke(J,2.5,`M98 152v15M111 153v17M124 151v16`)):t===`tired`?e.stroke(J,5,`M92 160q18-6 38 2`):t===`smug`?e.stroke(J,5.5,`M90 155Q114 164 136 143M137 138l3 8`):t===`shocked`?e.shape(`#602039`,`M100 157a12 14 0 1 0 24 0a12 14 0 1 0-24 0`,4.5):t===`out`?(e.fill(`#ff5d62`,`M114 156l18-3 3 17-10 7-9-5z`).stroke(J,4,`M114 156l2 16 9 5 10-7-2-17`),e.stroke(J,5.5,`M84 158q9-9 18 0t18-1 18-1`)):t===`worried`?e.stroke(J,5.5,`M88 162q8-10 15-3t14-2 16 5`):e.stroke(J,5.5,`M90 158l14-5 26 3`)}function Jp(e,t,n){e.fill(t.skin,`M0 0H230V230H0z`),e.ctx.globalAlpha=.36,e.fill(t.shade,`M44 60L62 88 66 142 94 170 104 186 40 186zM178 60L164 84 158 142 130 170 118 186 186 186zM62 62h100l-12 16-39-4-37 6z`),e.ctx.globalAlpha=1,t.lined&&e.stroke(t.shade,3.5,`M82 74q14-5 27-1M118 72l22 1M68 136l10 10M70 146l6 12M154 134l-9 11M152 146l-5 11M104 172h16`),t.eyewear===`glasses`&&(e.ctx.globalAlpha=.5,e.fill(`#a8ecf6`,`M52 98L104 103 101 133 60 131zM118 103L170 98 162 131 121 133z`),e.ctx.globalAlpha=1),Kp(e,t,n),t.eyewear===`glasses`&&(e.stroke(J,5.5,`M52 98L104 103 101 133 60 131zM118 103L170 98 162 131 121 133zM104 107h14`),e.stroke(`#f4ffff`,3.5,`M60 125l9-20M152 126l8-19`)),qp(e,n),n===`worried`&&e.shape(`#54e5d0`,`M168 74q-12 16-1 18 11-2 1-18z`,3)}function Yp(e,t){if(t.lined){e.ctx.globalAlpha=.35;for(let n=-240;n<=240;n+=30)e.stroke(t.light,3,`M${n} 0V745`);e.ctx.globalAlpha=1}e.fill(t.dark,`M-200 250L-126 330-176 325-96 460-150 455-70 745H-256V250zM200 250L126 330 176 325 96 460 150 455 70 745H256V250z`),e.shape(`#fffdf2`,`M-66 0L-6 360 6 360 66 0z`,7),e.shape(t.tie,`M-24 40H24L16 84 32 288 0 330-32 288-16 84z`,7).stroke(J,6,`M-16 84H16`),e.fill(`#ffffff55`,`M-10 96L6 96 14 280-4 304z`),e.shape(`#fff`,`M-66-4L-8 44-50 108zM66-4L8 44 50 108z`,7),e.shape(t.light,`M-66 0L-112 56-150 182-106 196-126 224-2 366-14 300zM66 0L112 56 150 182 106 196 126 224 2 366 14 300z`,8),e.stroke(J,8,`M0 366L4 470Q0 560-44 745M4 470Q14 560 52 745`),e.fill(t.dark,`M4 500Q0 580-40 745H48Q14 580 4 500z`),e.shape(`#ffd45a`,`M-22 392a9 9 0 1 0 18 0a9 9 0 1 0-18 0M-20 470a9 9 0 1 0 18 0a9 9 0 1 0-18 0`,4),e.stroke(J,7,`M-184 540L-92 548M184 540L92 548`),e.shape(`#fff`,`M108 232L132 206 146 218 160 210 166 236z`,5)}function Xp(e,t){e.shape(`#eaf2ff`,`M-90 0L-60 150 60 150 90 0z`,7).stroke(`#8fb0de`,4,`M-52 0v150M-26 0v150M26 0v150M52 0v150`),e.shape(`#fff`,`M-62-4L0 60-58 100zM62-4L0 60 58 100z`,7);for(let n=150;n<745;n+=78)e.stroke(t.dark,7,`M-256 ${n}Q-120 ${n+22} 0 ${n}T256 ${n}`);e.shape(t.light,`M-94 0L-14 160V745H14V160L94 0 60 0 0 130-60 0z`,7),e.stroke(J,6,`M0 160V745`),e.shape(`#fff`,`M80 196h86v40H80z`,5).stroke(t.suit,8,`M92 216h26M130 216h26`)}function Zp(e,t){e.shape(t.light,`M-80 0L-40 90 40 90 80 0z`,7),e.fill(t.dark,`M-256 470H256V745H-256z`),e.fill(t.tie,`M-256 440H256V474H-256z`),e.stroke(J,7,`M0 90V745M-170 330l70 70M170 330l-70 70`)}function Qp(e,t){e.fill(`#c8daf2`,`M-200 250L-126 330-176 325-96 460-150 455-70 745H-256V250zM200 250L126 330 176 325 96 460 150 455 70 745H256V250z`),e.stroke(`#8fa9cc`,5,`M0 90V745`),e.shape(`#fff`,`M-66-4L-4 46-50 104zM66-4L4 46 50 104z`,7),e.shape(t.tie,`M-20 40H20L14 76 26 250 0 286-26 250-14 76z`,6),e.stroke(`#2fd8a4`,13,`M-74 0L4 372 78 0`).shape(`#fff`,`M-44 366H52V486H-44z`,7),e.fill(`#2fd8a4`,`M-38 372H46V404H-38z`).fill(t.skin,`M-26 416h28v36h-28z`).stroke(J,6,`M14 424h24M14 442h24M-26 468h64`)}function $p(e,t){e.fill(t.dark,`M-256 130L-90 0H-60L-30 330 0 372 30 330 60 0H90L256 130V600L60 640 0 560-60 640-256 600z`),e.shape(`#fffdf2`,`M-66 0L-30 330 0 372 30 330 66 0z`,7),e.shape(t.tie,`M0 44L-54 18V84L0 58 54 84V18z`,7),e.shape(`#ffd45a`,`M-8 400a8 8 0 1 0 16 0a8 8 0 1 0-16 0M-8 462a8 8 0 1 0 16 0a8 8 0 1 0-16 0`,4),e.fill(`#fdfbf2`,`M-256 620H256V745H-256z`).stroke(J,8,`M-256 616H256`)}function em(e,t){e.shape(t.tie,`M-90 0L-60 70 0 96 60 70 90 0z`,7),e.stroke(t.dark,8,`M-96 96Q-70 400-100 745M96 96Q80 400 100 745`);for(let t=170;t<560;t+=92)e.shape(J,`M-64 ${t}a13 13 0 1 0 26 0a13 13 0 1 0-26 0M38 ${t}a13 13 0 1 0 26 0a13 13 0 1 0-26 0`,2);e.fill(`#d7e2f2`,`M-256 600H256V745H-256z`).stroke(J,8,`M-256 600H256`)}var tm={suit:Yp,vest:Xp,parka:Zp,shirt:Qp,waiter:$p,chef:em};function nm(e){let t=document.createElement(`canvas`);t.width=t.height=Ep*Mp;let n=t.getContext(`2d`),r=new Hp(n);n.scale(Mp,Mp),n.fillStyle=`#fff`,n.fillRect(0,0,Ep,Ep),Tp.forEach((t,i)=>{let[a,o]=Bp(i);n.save(),n.translate(a*Dp,o*Op),n.beginPath(),n.rect(0,0,Dp,Op),n.clip(),n.scale(Dp/130,Op/165.5),n.translate(-46,-20),Jp(r,e,t),n.restore()}),n.save(),n.translate(0,jp),n.beginPath(),n.rect(0,0,kp,Ap),n.clip(),n.fillStyle=e.suit,n.fillRect(0,0,kp,Ap),n.scale(kp/(Ip*2),Ap/Lp),n.translate(Ip,0),tm[e.outfit](r,e),n.restore();let i=new Vo(t);return i.colorSpace=Dn,i.anisotropy=4,i}var rm=new B,im=new B,am=new B,om=class{positions=[];normals=[];colors=[];uvs=[];parts=[];bones=[];weights=[];indices=[];tint=new U;part=0;serial=0;blank;constructor(e){this.blank=e}begin(e){return this.part=++this.serial*29%47/46,this.recolor(e)}recolor(e){return this.tint.set(e),this}loft(e,t,n={}){let{squareness:r=2.6,projection:i,bottom:a=!0,top:o=!0,phase:s=.5}=n,c=e.map(e=>Array.from({length:t},(n,i)=>{let a=(i+s)/t*Math.PI*2,o=Math.sin(a),c=Math.cos(a),l=Math.sign(c)*Math.abs(c)**(2/r)*(c>0?e.front:e.back??e.front),[u,d]=e.blend??[0,0];return{at:new B((e.x??0)+Math.sign(o)*Math.abs(o)**(2/r)*e.width,e.y+(e.tilt??0)*l,(e.z??0)+l),bone:e.bone,other:u,weight:d}}));for(let e=0;e+1<c.length;e++)for(let n=0;n<t;n++){let r=(n+1)%t;this.facet([c[e][n],c[e][r],c[e+1][r],c[e+1][n]],i)}a&&this.facet([...c[0]].reverse(),i),o&&this.facet(c[c.length-1],i)}extrude(e,t,n){let r=e.map(([e,t])=>new z(e,t)),i=ac.triangulateShape(r,[]),a=r.reduce((e,t)=>e.addScaledVector(t,1/r.length),new z),o=t.map(({z:e,scale:t,drop:i=0})=>r.map(r=>({at:new B(a.x+(r.x-a.x)*t,a.y+(r.y-a.y)*t-i,e),bone:n,other:0,weight:0}))),s=o[0],c=o[o.length-1];for(let[e,t,n]of i)this.facet([s[e],s[t],s[n]]),this.facet([c[e],c[n],c[t]]);for(let e=0;e+1<o.length;e++)for(let t=0;t<r.length;t++){let n=(t+1)%r.length;this.facet([o[e+1][t],o[e+1][n],o[e][n],o[e][t]])}}plate(e,t){this.facet(e.map(([e,n,r])=>({at:new B(e,n,r),bone:t,other:0,weight:0})))}ball(e,t,n,r,i,a=1,o=1){let s=new cc(r,a).attributes.position;for(let r=0;r<s.count;r+=3)this.facet([0,1,2].map(a=>({at:new B(e+s.getX(r+a),t+s.getY(r+a)*o,n+s.getZ(r+a)),bone:i,other:0,weight:0})))}geometry(){let e=new va;return e.setAttribute(`position`,new W(this.positions,3)),e.setAttribute(`normal`,new W(this.normals,3)),e.setAttribute(`color`,new W(this.colors,3)),e.setAttribute(`uv`,new W(this.uvs,2)),e.setAttribute(`part`,new W(this.parts,1)),e.setAttribute(`skinIndex`,new ia(this.bones,4)),e.setAttribute(`skinWeight`,new W(this.weights,4)),e.setIndex(this.indices),e}facet(e,t){if(rm.copy(e[1].at).sub(e[0].at),im.copy(e[e.length-1].at).sub(e[0].at),am.crossVectors(rm,im),am.lengthSq()<1e-14&&am.crossVectors(rm.copy(e[2].at).sub(e[1].at),im.copy(e[0].at).sub(e[1].at)),am.lengthSq()<1e-14)return;am.normalize();let n=t&&am.z>.3?t:void 0,r=this.positions.length/3;for(let{at:t,bone:r,other:i,weight:a}of e)this.positions.push(t.x,t.y,t.z),this.normals.push(am.x,am.y,am.z),n?(this.colors.push(1,1,1),this.uvs.push(n.u+(t.x-n.left)/(n.right-n.left)*n.width+(n.mark??0),n.v+(t.y-n.bottom)/(n.top-n.bottom)*n.height)):(this.colors.push(this.tint.r,this.tint.g,this.tint.b),this.uvs.push(...this.blank)),this.parts.push(this.part),this.bones.push(r,i,0,0),this.weights.push(1-a,a,0,0);for(let t=2;t<e.length;t++)this.indices.push(r,r+t-1,r+t)}},Y={hips:0,chest:1,head:2,armL:3,foreL:4,handL:5,indexL:6,gripL:7,armR:8,foreR:9,handR:10,indexR:11,gripR:12,thighL:13,shinL:14,footL:15,thighR:16,shinR:17,footR:18},sm=[-1,0,1,1,3,4,5,5,1,8,9,10,10,0,13,14,0,16,17],cm={upper:.29,lower:.26,thigh:.4,shin:.41},lm=1.5,um=1.44,dm=1512747,fm={lean:{shoulder:.208,waist:.142,chest:.196,hip:.172,belly:.11,back:.11},square:{shoulder:.246,waist:.164,chest:.232,hip:.18,belly:.122,back:.122},broad:{shoulder:.272,waist:.226,chest:.262,hip:.222,belly:.2,back:.14}};function pm(e){return[[e,um,0],[e,um-cm.upper,0],[e,um-cm.upper-cm.lower,0],[e,.8,.03],[e,.8,-.008]]}function mm(e){return[[e,.9,0],[e,.9-cm.thigh,0],[e,.9-cm.thigh-cm.shin,0]]}function hm(e){let{shoulder:t}=fm[e.build];return[[0,.95,0],[0,1.1,0],[0,lm,0],...pm(t),...pm(-t),...mm(.1),...mm(-.1)].map(([e,t,n])=>new B(e,t,n))}function gm(e){let t=[],n=0,r=0;for(let i of e){let[e,a]=i.length===2?i:[i[2],i[3]];if(i.length===4)for(let o=1;o<5;o++){let s=o/5;t.push([(1-s)**2*n+2*s*(1-s)*i[0]+s*s*e,(1-s)**2*r+2*s*(1-s)*i[1]+s*s*a])}t.push([e,a]),n=e,r=a}return t.reduce((e,[n,r],i)=>{let[a,o]=t[(i+1)%t.length];return e+n*o-a*r},0)>0&&t.reverse(),t.map(([e,t])=>[(e-111)*Pp,lm+(181-t)*Pp])}var _m={part:{front:[[54,116],[38,75],[50,77],[43,57],[59,61],[86,2,160,34],[171,26],[169,40],[202,50,177,122],[160,105],[152,65],[111,79],[66,80],[64,111]],shine:[[[53,65],[95,32],[138,33],[90,48],[130,43],[66,66]],[[164,48],[177,65],[170,81]]],length:.09,fullness:1},bob:{front:[[36,182],[5,40,82,28],[163,-5,190,77],[204,185],[154,204],[145,154],[171,105],[143,65],[95,104],[58,116],[87,174],[73,200]],shine:[[[33,125],[33,47,80,36],[121,29],[76,50]],[[45,109],[58,72],[131,36],[86,79]],[[161,49],[182,78],[194,169],[173,93]]],length:-.07,fullness:1.12},curls:{front:[[54,116],[37,87],[62,46],[111,30],[160,42],[186,84],[170,118],[158,83],[140,71],[106,76],[67,69]],shine:[],length:.12,fullness:1.05},silver:{front:[[52,115],[31,57],[49,61],[43,43],[72,37],[111,13],[175,29],[190,56],[171,116],[161,66],[131,55],[82,73],[63,69]],shine:[[[45,62],[95,45],[140,41],[82,61],[58,62],[53,86]],[[171,53],[182,62],[172,90]]],length:.09,fullness:1.02},tousled:{front:[[52,115],[32,68],[45,71],[32,36],[62,42],[59,18],[93,31],[112,10],[162,29],[184,24],[177,49],[193,54],[172,112],[161,76],[129,57],[109,80],[101,66],[62,87]],shine:[[[51,49],[78,56],[71,37],[101,44],[116,23],[151,38],[114,39],[86,64]]],length:.09,fullness:1},bun:{front:[[50,120],[40,76],[62,36],[111,20],[160,36],[182,76],[172,120],[162,86],[128,62],[111,74],[92,60],[60,86]],shine:[[[56,70],[84,38],[118,32],[80,54]]],length:.08,fullness:1.02},crop:{front:[[52,112],[46,70],[60,38],[100,20],[140,22],[170,44],[176,74],[170,112],[160,84],[150,64],[110,58],[70,64],[62,86]],shine:[[[62,56],[88,32],[130,30],[84,46]]],length:.09,fullness:1}},vm=[[0,.43,.05,.085],[.085,.42,.03,.08],[-.085,.42,.03,.08],[.15,.36,0,.078],[-.15,.36,0,.078],[.06,.4,.12,.066],[-.06,.4,.12,.066],[.13,.36,.09,.062],[-.13,.36,.09,.062],[.175,.27,-.02,.07],[-.175,.27,-.02,.07],[.1,.42,-.08,.085],[-.1,.42,-.08,.085],[0,.45,-.05,.085],[.13,.32,-.12,.085],[-.13,.32,-.12,.085],[0,.36,-.15,.09],[.07,.24,-.16,.085],[-.07,.24,-.16,.085]];function ym(e,t){let{front:n,shine:r,length:i,fullness:a}=_m[t.hair],o=lm;if(e.begin(t.hairColor),e.extrude(gm(n),[{z:.168,scale:1},{z:.09,scale:1.03},{z:-.03,scale:1},{z:-.13,scale:.84,drop:.012}],Y.head),e.loft([[i,.115,.12,0],[Math.max(i+.05,.17),.16,.165,.02],[.28,.17,.178,.05],[.36,.154,.166,.1],[.425,.09,.11,.08]].map(([e,t,n,r])=>({y:o+e,width:t*a,front:r,back:n*a,bone:Y.head})),10),t.hair===`curls`)for(let[t,n,r,i]of vm)e.ball(t,o+n,r,i,Y.head);t.hair===`bun`&&e.ball(0,1.97,-.07,.085,Y.head),e.recolor(t.hairLight);for(let t of r)e.plate(gm(t).map(([e,t])=>[e,t,.171]),Y.head)}function bm(e,t){let n=Y.head;if(t.outfit===`chef`&&e.begin(0xfffdf5).loft([{y:1.845,width:.16,front:.165,back:.155,bone:n},{y:1.93,width:.155,front:.158,back:.15,bone:n},{y:1.94,width:.185,front:.19,back:.185,bone:n},{y:2.06,width:.215,front:.21,back:.21,bone:n},{y:2.11,width:.15,front:.15,back:.15,bone:n}],12),t.outfit===`vest`||t.outfit===`parka`){let r=t.outfit===`vest`?0xffa62b:5563856;e.begin(2303562).loft([{y:1.785,width:.176,front:.176,back:.18,bone:n},{y:1.815,width:.178,front:.18,back:.18,bone:n}],12),e.begin(r).loft([{y:1.762,width:.118,front:.198,back:-.1,bone:n},{y:1.8,width:.13,front:.206,back:-.1,bone:n},{y:1.838,width:.112,front:.194,back:-.1,bone:n}],8,{squareness:4})}t.outfit===`shirt`&&(e.begin(3135652).loft([{y:1.83,width:.182,front:.188,back:.186,bone:n},{y:1.925,width:.15,front:.15,back:.16,bone:n},{y:1.99,width:.06,front:.06,back:.06,bone:n}],10),e.plate([[-.12,1.845,.17],[.12,1.845,.17],[.09,1.835,.31],[-.09,1.835,.31]],n),e.plate([[-.09,1.83,.31],[.09,1.83,.31],[.12,1.825,.17],[-.12,1.825,.17]],n))}function xm(e,t){let{skin:n,shade:r}=t,i=lm,a=Y.head;e.begin(r).loft([{y:1.43,width:.062,front:.062,back:.066,bone:Y.chest},{y:1.55,width:.06,front:.075,back:.07,bone:a}],8),e.begin(n).loft([{y:i,width:.044,front:.128,back:.03,bone:a},{y:1.542,width:.088,front:.144,back:.07,bone:a},{y:1.594,width:.14,front:.152,back:.11,bone:a},{y:1.672,width:.156,front:.153,back:.145,bone:a},{y:1.75,width:.161,front:.15,back:.155,bone:a},{y:1.815,width:.156,front:.143,back:.155,bone:a},{y:1.867,width:.126,front:.116,back:.13,bone:a},{y:1.893,width:.06,front:.06,back:.07,bone:a}],10,{squareness:2.9,projection:{...Fp,bottom:Fp.bottom+i,top:Fp.top+i}});let o=[0,1.6360000000000001,.207],s=[0,1.722,.149],c=[.036,1.624,.15],l=[-.036,1.624,.15];e.plate([o,c,s],a),e.recolor(r),e.plate([o,s,l],a),e.plate([o,l,c],a);for(let t of[1,-1])e.begin(n).loft([{x:t*.168,y:1.6320000000000001,width:.016,front:.012,bone:a},{x:t*.174,y:1.658,width:.026,front:.024,bone:a},{x:t*.18,y:1.705,width:.028,front:.03,bone:a},{x:t*.176,y:1.732,width:.016,front:.016,bone:a}],6)}function Sm(e,t,n,r){let i=n>0?Y.handL:Y.handR,a=n>0?Y.gripL:Y.gripR,o=n>0?Y.indexL:Y.indexR;e.begin(t.skin),e.loft([{x:r,y:.792,width:.024,front:.05,back:.046,bone:i},{x:r,y:.845,width:.029,front:.052,back:.047,bone:i},{x:r,y:.9,width:.024,front:.036,back:.036,bone:i}],8,{squareness:3.4}),e.loft([{x:r-n*.004,y:.71,z:-.012,width:.019,front:.024,back:.032,bone:a},{x:r,y:.76,z:-.01,width:.023,front:.026,back:.036,bone:a},{x:r,y:.81,z:-.01,width:.024,front:.028,back:.036,bone:a}],8,{squareness:3.6}),e.loft([{x:r-n*.004,y:.695,z:.034,width:.014,front:.014,bone:o},{x:r,y:.81,z:.034,width:.019,front:.018,bone:o}],6),e.loft([{x:r-n*.012,y:.772,z:.072,width:.015,front:.015,bone:i},{x:r,y:.82,z:.056,width:.018,front:.02,bone:i},{x:r,y:.862,z:.034,width:.018,front:.02,bone:i}],6)}function Cm(e,t,n,r,i,a,o){return{x:e,y:n,width:r*t,front:i*t,bone:a,blend:o}}function wm(e,t){let n=fm[t.build],{suit:r,dark:i}=t,a=t.outfit===`chef`?`#3b4a70`:t.outfit===`shirt`?`#4d6796`:t.outfit===`vest`?`#c7b48c`:i,o=t.outfit===`vest`?`#eaf2ff`:t.outfit===`waiter`?`#fdfbf2`:r,{hips:s,chest:c}=Y;e.begin(r).loft([{y:.8,width:n.hip+.012,front:n.belly+.012,back:n.back+.008,bone:s},{y:.95,width:n.hip,front:n.belly+.01,back:n.back+.012,bone:s},{y:1.09,width:n.waist,front:n.belly,back:n.back-.008,bone:s,blend:[c,.5]},{y:1.23,width:(n.waist+n.chest)/2+.012,front:n.belly+.014,back:n.back,bone:c},{y:1.355,width:n.chest+.006,front:Math.max(.145,n.belly-.03),back:n.back+.01,bone:c},{y:1.44,width:n.shoulder+.006,front:.125,back:.122,bone:c},{y:1.488,width:n.shoulder*.68,front:.094,back:.108,bone:c},{y:1.535,width:.088,front:.074,back:.088,z:-.004,bone:c}],12,{squareness:3,projection:zp});for(let r of[1,-1]){let i=r*n.shoulder,c=r>0?Y.armL:Y.armR,l=r>0?Y.foreL:Y.foreR,u=r>0?Y.thighL:Y.thighR,d=r>0?Y.shinL:Y.shinR,f=r>0?Y.footL:Y.footR,p=t.build===`broad`?1.14:t.build===`lean`?.9:1;e.begin(o).loft([Cm(i,p,.925,.05,.054,l),Cm(i,p,1.03,.052,.058,l),Cm(i,p,1.12,.057,.062,l,[c,.35]),Cm(i,p,1.18,.059,.064,c,[l,.35]),Cm(i,p,1.29,.064,.069,c),Cm(i,p,1.395,.079,.084,c),Cm(i-r*.006,p,1.458,.074,.08,c),Cm(i-r*.022,p,1.492,.036,.046,c)],8),e.begin(0xfffdf5).loft([Cm(i,p,.893,.042,.045,l),Cm(i,p,.93,.042,.045,l)],8),Sm(e,t,r,i);let m=r*.1;e.begin(a).loft([{x:m,y:.07,width:.066,front:.078,back:.068,bone:d},{x:m,y:.3,width:.061,front:.067,back:.072,bone:d},{x:m,y:.46,width:.067,front:.073,back:.071,bone:d,blend:[u,.4]},{x:m,y:.54,width:.071,front:.078,back:.073,bone:u,blend:[d,.4]},{x:m,y:.72,width:.083,front:.09,back:.09,bone:u},{x:m*.92,y:.9,width:n.hip*.46,front:.094,back:.1,bone:u,blend:[s,.35]}],8),e.begin(dm).loft([{x:m,y:0,width:.05,front:.175,back:.078,bone:f},{x:m,y:.036,width:.053,front:.178,back:.082,bone:f},{x:m,y:.074,width:.049,front:.118,back:.076,bone:f},{x:m,y:.115,width:.04,front:.05,back:.056,bone:f}],8,{squareness:2.4})}}var Tm=new Map;function Em(e){let t=JSON.stringify(e),n=Tm.get(t);if(!n){let r=new om(Np);wm(r,e),xm(r,e),ym(r,e),bm(r,e),n={geometry:r.geometry(),map:nm(e)},Tm.set(t,n)}return n}var Dm=class{root=new hi;bones;material;look;shoulder;face={value:new z};skin;shown;constructor(e){this.look=e,this.shoulder=fm[e.build].shoulder;let{geometry:t,map:n}=Em(e),r=hm(e);this.bones=r.map((e,t)=>{let n=new eo;return n.position.copy(e),sm[t]>=0&&n.position.sub(r[sm[t]]),n}),this.bones.forEach((e,t)=>{sm[t]>=0&&this.bones[sm[t]].add(e)});let i=r.map(e=>new H().makeTranslation(-e.x,-e.y,-e.z));this.material=new yp({map:n,group:.5+Math.random()*.28,dissolves:!0,uniforms:{uFace:this.face},deform:{declare:`uniform vec2 uFace;`,apply:`if (uv.x > 1.5) vUv = uv - vec2(2., 0.) + uFace;`}}),this.skin=new $a(t,this.material),this.skin.frustumCulled=!1,this.root.add(this.bones[0],this.skin),this.skin.bind(new io(this.bones,i),new H),this.express(`focus`)}express(e){e!==this.shown&&(this.shown=e,Vp(e,this.face.value))}dispose(){this.skin.skeleton.dispose(),ba.prototype.dispose.call(this.material)}},Om=`hipX.hipY.hipZ.hipPitch.hipYaw.hipRoll.chestPitch.chestYaw.chestRoll.headPitch.headYaw.headRoll.leftX.leftY.leftZ.rightX.rightY.rightZ.leftWrist.rightWrist.leftTwist.rightTwist.leftGrip.rightGrip.leftPoint.rightPoint.leftElbow.rightElbow`.split(`.`),km={hipX:0,hipY:0,hipZ:0,hipPitch:0,hipYaw:0,hipRoll:0,chestPitch:.02,chestYaw:0,chestRoll:0,headPitch:0,headYaw:0,headRoll:0,leftX:.32,leftY:-.48,leftZ:.08,rightX:-.32,rightY:-.48,rightZ:.08,leftWrist:0,rightWrist:0,leftTwist:0,rightTwist:0,leftGrip:.45,rightGrip:.45,leftPoint:0,rightPoint:0,leftElbow:0,rightElbow:0},Am=.09,jm=1.16,Mm=1/90,Nm=new B,Pm=new B,Fm=new B,Im=new B,Lm=new B,Rm=new B,zm=new B,Bm=new B,Vm=new H,Hm=new Zr,Um=new yr,Wm=new yr,Gm=new yr,Km=new yr,qm=new yr,Jm=new yr,Ym=new B,Xm=new B,Zm=class extends Dm{goal={...km};left={x:.1,y:0,z:0,pitch:0};right={x:-.1,y:0,z:0,pitch:0};stiffness=160;damping=.62;now={...km};speed;constructor(e){super(e),this.bones[Y.head].scale.setScalar(jm),this.speed=Object.fromEntries(Om.map(e=>[e,0])),this.solve()}strike(e,t=160,n=.62){Object.assign(this.goal,km,e),this.stiffness=t,this.damping=n}jolt(e,t){this.speed[e]+=t}settle(){Object.assign(this.now,this.goal);for(let e of Om)this.speed[e]=0;this.solve()}animate(e){let t=Math.max(1,Math.ceil(e/Mm)),n=e/t,r=2*this.damping*Math.sqrt(this.stiffness);for(let e=0;e<t;e++)for(let e of Om)this.speed[e]+=(this.stiffness*(this.goal[e]-this.now[e])-r*this.speed[e])*n,this.now[e]+=this.speed[e]*n;this.solve()}solve(){let e=this.now,{bones:t}=this;Xm.set(e.hipX,.95+e.hipY,e.hipZ),t[Y.hips].position.copy(Xm),t[Y.hips].quaternion.copy(Wm.setFromEuler(Hm.set(e.hipPitch,e.hipYaw,e.hipRoll,`YXZ`))),t[Y.chest].quaternion.setFromEuler(Hm.set(e.chestPitch,e.chestYaw,e.chestRoll,`YXZ`)),Gm.copy(Wm).multiply(t[Y.chest].quaternion),Ym.copy(t[Y.chest].position).applyQuaternion(Wm).add(Xm),t[Y.head].quaternion.copy(Um.copy(Gm).invert()).multiply(Jm.setFromEuler(Hm.set(e.headPitch,e.headYaw,e.headRoll,`YXZ`))),this.arm(1,e.leftX,e.leftY,e.leftZ,e.leftElbow,e.leftWrist,e.leftTwist,e.leftGrip,e.leftPoint),this.arm(-1,e.rightX,e.rightY,e.rightZ,e.rightElbow,e.rightWrist,e.rightTwist,e.rightGrip,e.rightPoint),this.leg(1,this.left),this.leg(-1,this.right)}arm(e,t,n,r,i,a,o,s,c){let l=e>0?Y.armL:Y.armR,{bones:u}=this;Rm.copy(u[l].position).applyQuaternion(Gm).add(Ym),zm.set(t,n+.34,r).applyQuaternion(Gm).add(Ym),Bm.set(e*(.35+i*.9),-.7+i*.9,-.75).applyQuaternion(Gm),this.limb(l,Gm,cm.upper,cm.lower,1);let d=l+2;u[d].quaternion.setFromEuler(Hm.set(a,-e*Math.PI/2*o,0,`YXZ`)),u[d+1].quaternion.setFromEuler(Hm.set(0,0,-e*1.75*s*(1-c),`YXZ`)),u[d+2].quaternion.setFromEuler(Hm.set(0,0,-e*1.8*s,`YXZ`))}leg(e,t){let n=e>0?Y.thighL:Y.thighR,{bones:r}=this;Rm.copy(r[n].position).applyQuaternion(Wm).add(Xm),zm.set(t.x,t.y+Am,t.z),Bm.set(e*.18,0,1).applyQuaternion(Wm),this.limb(n,Wm,cm.thigh,cm.shin,-1),r[n+2].quaternion.copy(Um.copy(qm).invert()).multiply(Jm.setFromEuler(Hm.set(t.pitch,0,0,`YXZ`)))}limb(e,t,n,r,i){Im.copy(zm).sub(Rm);let a=vr.clamp(Im.length(),Math.abs(n-r)+.02,n+r-.002);Im.normalize(),Nm.crossVectors(Im,Bm).multiplyScalar(i),Nm.lengthSq()<1e-6&&Nm.set(1,0,0),Nm.normalize(),Lm.crossVectors(Nm,Im).multiplyScalar(i);let o=vr.clamp((n*n+a*a-r*r)/(2*n*a),-1,1);Pm.copy(Im).multiplyScalar(o).addScaledVector(Lm,Math.sqrt(1-o*o));let s=Pm.x*n,c=Pm.y*n,l=Pm.z*n;Pm.negate(),Km.setFromRotationMatrix(Vm.makeBasis(Nm,Pm,Fm.crossVectors(Nm,Pm))),Pm.set(s,c,l).addScaledVector(Im,-a).normalize(),qm.setFromRotationMatrix(Vm.makeBasis(Nm,Pm,Fm.crossVectors(Nm,Pm))),this.bones[e].quaternion.copy(Um.copy(t).invert()).multiply(Km),this.bones[e+1].quaternion.copy(Um.copy(Km).invert()).multiply(qm)}},Qm=new Map,$m=new B,eh=new z;function th(e,{pose:t,expression:n,feet:r={spread:.13,forward:.05,height:0}}){let i=JSON.stringify([e,t,n,r]),a=Qm.get(i);if(!a){let o=new Zm(e);o.strike(t),o.left.x=r.spread,o.right.x=-r.spread,o.left.z=r.forward,o.right.z=r.forward*.6,o.left.y=o.right.y=r.height,o.settle(),o.root.updateWorldMatrix(!0,!0),a={shape:nh(o.skin,n),material:new yp({map:o.material.map,group:pp+.06})},Qm.set(i,a),o.dispose()}let o=new Va(a.shape,a.material);return o.userData.shared=!0,o}function nh(e,t){let n=e.geometry,r=new va,i=new Float32Array(n.attributes.position.count*3),a=new Float32Array(n.attributes.uv.array);Vp(t,eh);for(let t=0;t<n.attributes.position.count;t++)e.applyBoneTransform(t,$m.fromBufferAttribute(n.attributes.position,t)),$m.toArray(i,t*3),a[t*2]<=1.5||(a[t*2]+=eh.x-2,a[t*2+1]+=eh.y);return r.setAttribute(`position`,new ra(i,3)),r.setAttribute(`uv`,new ra(a,2)),r.setAttribute(`color`,n.attributes.color),r.setAttribute(`part`,n.attributes.part),r.setIndex(n.index),r.computeVertexNormals(),r}var rh=new B,ih=new B,ah=new B,oh=new Zr,sh=new H,ch=[[[0,0,1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[[0,0,-1],[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],[[-1,0,0],[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[[1,0,0],[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],[[0,1,0],[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],[[0,-1,0],[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]];function lh(e,t,n){return t+(e-t)*n}var uh=class{positions=[];normals=[];colors=[];glows=[];parts=[];indices=[];place=new H;tint=new U;emission=0;serial=0;merging=!1;get empty(){return!this.indices.length}at(e,t,n,r,i){let a=this.place;sh.makeRotationFromEuler(oh.set(r.pitch??0,r.yaw??0,r.roll??0,`YXZ`)).setPosition(e,t,n),this.place=a.clone().multiply(sh),r.scale&&this.place.scale(rh.setScalar(r.scale)),i(),this.place=a}merged(e){this.serial++,this.merging=!0,e(),this.merging=!1}box(e,t,n,r,i,a,o,s=0){this.begin(o,s);for(let[o,...s]of ch){let c=this.count;for(let[c,l,u]of s)this.vertex(e+c*r/2,t+l*i/2,n+u*a/2,o[0],o[1],o[2]);this.indices.push(c,c+1,c+2,c,c+2,c+3)}}cylinder(e,t,n,r,i,a,o,s=12,c=0){this.begin(o,c);let l=a/2,u=(r-i)/a,d=this.count;for(let a=0;a<=s;a++){let o=a/s*Math.PI*2,c=Math.sin(o),d=Math.cos(o);this.vertex(e+c*r,t-l,n+d*r,c,u,d),this.vertex(e+c*i,t+l,n+d*i,c,u,d)}for(let e=0;e<s;e++){let t=d+e*2;this.indices.push(t,t+2,t+3,t,t+3,t+1)}for(let a of[-1,1]){let o=a<0?r:i;if(o<.001)continue;let c=this.count;this.vertex(e,t+a*l,n,0,a,0);for(let r=0;r<=s;r++){let i=r/s*Math.PI*2*a;this.vertex(e+Math.sin(i)*o,t+a*l,n+Math.cos(i)*o,0,a,0)}for(let e=0;e<s;e++)this.indices.push(c,c+1+e,c+2+e)}}prism(e,t,n,r,i=0,a=1){this.begin(r,i);let o=e.map(([e,t])=>new z(e,t)),s=ac.triangulateShape(o,[]),c=0,l=0;for(let[t,n]of e)c+=t/e.length,l+=n/e.length;for(let r of[!0,!1]){let i=this.count;for(let[i,o]of e)this.vertex(r?i:lh(i,c,a),r?o:lh(o,l,a),r?t+n:t,0,0,r?1:-1);for(let[e,t,n]of s)this.indices.push(i+e,i+(r?t:n),i+(r?n:t))}for(let r=0;r<e.length;r++){let[i,o]=e[r],[s,u]=e[(r+1)%e.length],d=Math.hypot(s-i,u-o)||1,f=(u-o)/d,p=(i-s)/d,m=this.count;this.vertex(i,o,t+n,f,p,0),this.vertex(lh(i,c,a),lh(o,l,a),t,f,p,0),this.vertex(lh(s,c,a),lh(u,l,a),t,f,p,0),this.vertex(s,u,t+n,f,p,0),this.indices.push(m,m+1,m+2,m,m+2,m+3)}}polygon(e,t,n=0){this.begin(t,n),rh.fromArray(e[1]).sub(ah.fromArray(e[0])),ih.fromArray(e[2]).sub(ah),rh.cross(ih).normalize();let[r,i,a]=rh.toArray(),o=this.count;for(let[t,n,o]of e)this.vertex(t,n,o,r,i,a);for(let t=2;t<e.length;t++)this.indices.push(o,o+t-1,o+t)}mat(e,t,n,r,i,a,o=0){let s=r/2,c=i/2;this.polygon([[e-s,t,n+c],[e+s,t,n+c],[e+s,t,n-c],[e-s,t,n-c]],a,o)}geometry(){let e=new va;return e.setAttribute(`position`,new W(this.positions,3)),e.setAttribute(`normal`,new W(this.normals,3)),e.setAttribute(`color`,new W(this.colors,3)),e.setAttribute(`glow`,new W(this.glows,1)),e.setAttribute(`part`,new W(this.parts,1)),e.setIndex(this.indices),e}finish(e,t=new yp){let n=new Va(this.geometry(),t);return e.add(n),n}get count(){return this.positions.length/3}begin(e,t){this.tint.set(e),this.emission=t,this.merging||this.serial++}vertex(e,t,n,r,i,a){rh.set(e,t,n).applyMatrix4(this.place),ih.set(r,i,a).transformDirection(this.place),this.positions.push(rh.x,rh.y,rh.z),this.normals.push(ih.x,ih.y,ih.z),this.colors.push(this.tint.r,this.tint.g,this.tint.b),this.glows.push(this.emission),this.parts.push(this.serial*37%101/100)}},dh=1843524,fh=0xfffdf2,ph=0xf5384f,mh=0xffc338;function hh(e,t,n,r,i=.76,a=.8){e.box(0,i,0,t,.055,a,n),e.box(0,i/2-.03,a/2-.09,t-.1,i-.1,.04,r);for(let n of[-1,1])e.box(n*(t/2-.05),i/2-.02,0,.05,i-.04,a-.08,r)}function gh(e,t,n,r){hh(e,1.9,0xe0b27a,t),e.box(0,.56,.44,2,1.12,.07,t),e.box(0,1.135,.44,2.04,.05,.1,n);for(let r of[-1,1])e.box(+r,.56,-.05,.06,1.12,1.05,t),e.box(+r,1.135,-.05,.09,.05,1.08,n);let i=[0xffe27a,0xff9db0,0x9fe7d8,0xffe27a,0xb8d4ff];for(let t=0;t<4+r%3;t++){let n=-.78+(t*37+r*23)%100/100*1.5,a=.42+(t*53+r*17)%100/100*.55;e.at(n,a,.482,{roll:((t*7+r)%5-2)*.07},()=>e.box(0,0,0,.11,.11,.008,i[(t+r)%i.length]))}e.box(r%2?.55:-.55,.88,.482,.34,.1,.012,fh),e.box(r%2?.55:-.55,.88,.49,.22,.022,.006,dh),e.box(-.62,.83,.1,.3,.1,.22,fh),e.box(-.6,.9,.1,.28,.05,.2,0xe6f1ff)}function _h(e,t){e.box(0,.48,0,.5,.09,.48,t),e.at(0,.86,-.25,{pitch:-.12},()=>e.box(0,0,0,.48,.62,.08,t)),e.cylinder(0,.27,0,.03,.03,.34,dh,8);for(let t=0;t<5;t++){let n=t*1.2566;e.at(Math.sin(n)*.15,.09,Math.cos(n)*.15,{yaw:n},()=>e.box(0,0,0,.05,.05,.3,dh)),e.cylinder(Math.sin(n)*.29,.045,Math.cos(n)*.29,.045,.045,.05,dh,8)}}function vh(e,t,n,r,i,a){e.box(0,r/2,0,t,r,n,i),e.box(0,.12,0,t+.06,.24,n+.06,a),e.box(0,r-.08,0,t+.08,.16,n+.08,a)}function yh(e,t=3120220){e.cylinder(0,.2,0,.16,.22,.4,fh,10),e.cylinder(0,.39,0,.19,.19,.03,5975326,10);for(let n=0;n<9;n++){let r=n*2.4,i=.3+.55*(n*7%9)/9;e.at(Math.sin(r)*.05,.4,Math.cos(r)*.05,{yaw:r,pitch:i},()=>{e.prism([[-.015,0],[.015,0],[.09,.34],[0,.74],[-.09,.34]],-.008,.016,n%2?t:5750906)})}}function bh(e,t,n,r,i){e.box(0,n/2,-.16,t,n,.04,r);for(let i of[-1,1])e.box(i*t/2,n/2,0,.06,n,.36,r);let a=Math.round(n/.42),o=[ph,4027096,3131826,mh,7031672,fh,1915526];for(let s=0;s<=a;s++){let c=s*n/a;if(e.box(0,Math.min(n-.02,Math.max(.03,c)),0,t,.045,.36,r),s===a)continue;let l=-t/2+.1;for(let n=0;l<t/2-.12;n++){let t=(n*31+s*17+i*13)%100;if(t<14){l+=.16;continue}let r=.045+t%4*.012,a=.24+t%5*.022;e.box(l+r/2,c+.03+a/2,.01,r,a,.22,o[t%o.length]),l+=r+.006}}}function xh(e,t,n,r,i){e.box(0,n/2,0,t,n,.07,r);for(let r of[-1,1])e.box(r*(t/2+.06),n/2,.02,.12,n+.1,.14,i);e.box(0,n+.08,.02,t+.3,.16,.14,i);for(let r of[n*.28,n*.7])e.box(0,r,.04,t*.66,n*.3,.02,i);e.cylinder(t*.38,n*.46,.08,.035,.035,.08,mh,8)}function Sh(e){e.box(0,.5,0,1.15,1,.72,0xe9edf6),e.box(0,1.04,0,1.2,.1,.76,0xb9c4da),e.box(0,1.12,-.06,1,.08,.56,dh),e.box(.38,1.12,.28,.36,.05,.18,4027096,.5);for(let t of[.24,.48,.72])e.box(0,t,.365,1.02,.2,.02,0xd5deee),e.box(0,t+.04,.385,.24,.03,.03,dh);e.box(-.66,.8,0,.22,.04,.5,fh),e.box(-.66,.84,0,.2,.06,.42,0xe6f1ff),e.box(.2,.9,.38,.1,.05,.01,ph,.9)}function Ch(e){e.box(0,.48,0,.36,.96,.36,0xe9edf6),e.box(0,.74,.185,.24,.2,.02,dh),e.cylinder(0,1.02,0,.08,.13,.12,9425141,12),e.cylinder(0,1.26,0,.15,.15,.38,9425141,12,.25),e.cylinder(0,1.46,0,.15,.11,.05,0xbfe9ff,12)}function wh(e,t,n,r){e.cylinder(0,.4,0,t*1.02,t*.94,.76,n,16),e.cylinder(0,.785,0,t,t,.03,r,20),e.cylinder(0,.03,0,t*1.06,t*1.04,.05,r,16)}function Th(e,t,n,r,i,a=1.08){e.box(0,a/2,0,t,a,.7,n),e.box(0,a+.03,.02,t+.08,.07,.8,r),e.box(0,.08,.36,t,.16,.02,i),e.box(0,a-.14,.36,t,.05,.02,i)}var Eh={monitor:{colors:[2765140,9431551,0xc8d2e6],draw(e){e.box(0,.33,0,.62,.38,.045,2765140),e.box(0,.33,.024,.57,.33,.004,9431551,.75),e.box(-.12,.38,.028,.24,.05,.004,4027096,.75);for(let t=0;t<4;t++)e.box(-.2+t*.09,.22+t*37%5*.012,.028,.06,.06+t*37%5*.024,.004,t===2?ph:3131826,.75);e.box(0,.09,-.02,.06,.16,.05,dh),e.box(0,.012,0,.26,.024,.2,dh)}},monitorBack:{colors:[2765140,4870774,0xc8d2e6],draw(e){e.box(0,.33,0,.62,.38,.045,3818096),e.box(0,.33,.03,.3,.2,.03,2765140),e.box(0,.36,.047,.05,.05,.006,mh),e.box(0,.09,.02,.06,.16,.05,dh),e.box(0,.012,0,.26,.024,.2,dh)}},lamp:{colors:[mh,0xfff2c0,dh],draw(e){e.cylinder(0,.015,0,.09,.09,.03,dh,10),e.cylinder(0,.2,0,.012,.012,.36,mh,6),e.cylinder(0,.42,0,.15,.09,.2,0xffe9a3,12,.92)}},plant:{colors:[3120220,5750906,fh,5975326],draw(e){yh(e)}},cooler:{colors:[9425141,0xe9edf6,0xbfe9ff],draw(e){Ch(e)}},vase:{colors:[4027096,fh,ph,5750906],draw(e){e.cylinder(0,.1,0,.05,.09,.2,4027096,10),e.cylinder(0,.22,0,.09,.05,.05,4027096,10);for(let t=0;t<6;t++)e.at(0,.22,0,{yaw:t*1.05,pitch:.32},()=>{e.box(0,.12,0,.012,.26,.012,3120220),e.cylinder(0,.27,0,.03,.06,.05,t%2?ph:0xff9db0,7)})}},trophy:{colors:[mh,0xffe9a3,dh],draw(e){e.box(0,.05,0,.16,.1,.16,dh),e.cylinder(0,.15,0,.03,.02,.12,mh,8),e.cylinder(0,.3,0,.05,.12,.2,mh,10);for(let t of[-1,1])e.box(t*.13,.31,0,.06,.12,.02,mh)}},glasses:{colors:[0xbfe9ff,fh,mh],draw(e){for(let[t,n]of[[-.1,0],[.06,.06],[.04,-.1]])e.cylinder(t,.012,n,.035,.035,.012,0xe6f1ff,10),e.cylinder(t,.06,n,.006,.006,.1,0xe6f1ff,6),e.cylinder(t,.155,n,.022,.042,.11,0xbfe9ff,10),e.cylinder(t,.14,n,.024,.036,.06,0xffd66e,10)}},cloche:{colors:[0xd3daf4,mh,5750906],draw(e){e.cylinder(0,.012,0,.25,.25,.024,0xd3daf4,16),e.merged(()=>{e.cylinder(0,.07,0,.21,.19,.11,0xd3daf4,16),e.cylinder(0,.15,0,.19,.11,.055,0xd3daf4,16),e.cylinder(0,.19,0,.11,.01,.025,0xd3daf4,16)}),e.cylinder(0,.215,0,.022,.028,.035,mh,8)}},bottles:{colors:[3115612,0xc23a3a,fh],draw(e){for(let[t,n,r]of[[-.1,0,3115612],[.04,.07,0xc23a3a],[.09,-.07,4027096]])e.cylinder(t,.11,n,.042,.042,.22,r,9),e.cylinder(t,.25,n,.042,.016,.07,r,9),e.cylinder(t,.32,n,.016,.016,.09,r,7),e.box(t,.11,n+.038,.055,.1,.012,fh)}},stockpot:{colors:[0xe08a4c,0xffb07a,9263668],draw(e){e.cylinder(0,.14,0,.19,.2,.28,0xe08a4c,16),e.cylinder(0,.29,0,.215,.215,.03,0xffb07a,16),e.cylinder(0,.33,0,.03,.03,.05,dh,8);for(let t of[-1,1])e.box(t*.24,.2,0,.08,.035,.12,dh)}},suitcase:{colors:[0xe8653a,0xffa062,dh],draw(e){e.box(0,.36,0,.44,.62,.26,0xe8653a);for(let t of[-.13,0,.13])e.box(t,.36,.133,.03,.56,.012,0xffa062);e.box(0,.72,-.06,.18,.12,.03,dh);for(let t of[-.16,.16])e.cylinder(t,.03,0,.035,.035,.05,dh,8)}},pine:{colors:[3112283,0xf4fbff,5744762],draw(e){e.cylinder(0,.18,0,.06,.05,.36,8210991,7);for(let t=0;t<3;t++)e.cylinder(0,.52+t*.34,0,.42-t*.11,.08,.46,t%2?3112283:3838313,8),e.cylinder(0,.62+t*.34,0,.28-t*.08,.07,.28,0xf4fbff,8)}}},Dh=new Map,Oh=new yp({group:.03});function X(e,t,n,r,i,a=0,o=1){let s=Dh.get(t);if(!s){let e=new uh;Eh[t].draw(e),s=e.geometry(),Dh.set(t,s)}let c=new Va(s,Oh);return c.position.set(n,r,i),c.rotation.y=a,c.scale.setScalar(o),c.userData.shared=!0,c.userData.breaks=Eh[t].colors,e.add(c),c}function kh(e,t){let n=new Jc;n.setAttribute(`position`,new W([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=new Float32Array(e.length*3),i=new Float32Array(e.length*2),a=new Float32Array(e.length*4);e.forEach(({x:e,y:t,z:n,width:o,height:s,tint:c,opacity:l},u)=>{r[3*u]=e,r[3*u+1]=t,r[3*u+2]=n,i[2*u]=o*.5,i[2*u+1]=s*.5,c.toArray(a,4*u),a[4*u+3]=l}),n.instanceCount=e.length,n.setAttribute(`center`,new ao(r,3)),n.setAttribute(`radius`,new ao(i,2)),n.setAttribute(`tint`,new ao(a,4));let o=new Va(n,new xc({glslVersion:Pn,transparent:!0,depthTest:!1,depthWrite:!1,blending:t?1:2,defines:t?{FLOOR:``}:{},uniforms:xp,vertexShader:`
      attribute vec3 center;
      attribute vec2 radius;
      attribute vec4 tint;
      varying vec2 offset;
      varying vec4 lightColor;
      void main() {
        offset = position.xy;
        lightColor = tint;
        vec2 corner = offset * radius;
        #ifdef FLOOR
          vec4 view = modelViewMatrix * vec4(center + vec3(corner.x, 0., -corner.y), 1.);
        #else
          vec4 view = modelViewMatrix * vec4(center, 1.);
          view.xy += corner;
        #endif
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      layout(location = 0) out vec4 outColor;
      ${Sp}
      varying vec2 offset;
      varying vec4 lightColor;
      void main() {
        float fade = max(0., 1. - length(offset));
        #ifdef FLOOR
          float visible = behindScene(.004);
        #else
          float visible = behindScene(.35);
        #endif
        outColor = vec4(lightColor.rgb, lightColor.a * fade * fade * visible);
      }`}));return o.frustumCulled=!1,o.layers.set(1),o}function Ah(e,t,n,r,{x:i=0,y:a=0,z:o=0,yaw:s=0}){let c=new Va(new lc(n,r),bp(t));return c.position.set(i,a,o),c.rotation.y=s,c.layers.set(2),e.add(c),c}var jh=class extends uh{scene;signs=new Map;halos=[];pools=[];constructor(e){super(),this.scene=e}sign(e,t,n,r,i,a,o,s,c=0,l=.55){let u=`${e}:${i/a}:${o}:${s}:${l}`,d=this.signs.get(u);if(!d){let t=document.createElement(`canvas`);t.width=Math.min(1024,Math.ceil(128*i/a)),t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#${o.toString(16).padStart(6,`0`)}`,n.fillRect(0,0,t.width,128),n.fillStyle=`#${s.toString(16).padStart(6,`0`)}`,n.textAlign=`center`,n.font=`82px Anton, Arial, sans-serif`,n.fillText(e,t.width/2,96,t.width*.93);let r=new Vo(t);r.colorSpace=Dn,r.anisotropy=4,d=new yp({map:r,glow:l}),this.signs.set(u,d)}this.plane(d,t,n,r,i,a,c)}panel(e,t,n,r,i,a,o=0,s=.75){e.colorSpace=Dn;let c=new yp({map:e,glow:s});return this.plane(c,t,n,r,i,a,o).layers.set(2),c}glow(e,t,n,r,i,a,o){this.halos.push({x:e,y:t,z:n,width:r,height:i,tint:new U(a),opacity:o})}pool(e,t,n,r,i,a,o){this.pools.push({x:e,y:t,z:n,width:r,height:i,tint:new U(a),opacity:o})}dress(){this.empty||this.finish(this.scene),this.pools.length&&this.scene.add(kh(this.pools,!0)),this.halos.length&&this.scene.add(kh(this.halos,!1))}plane(e,t,n,r,i,a,o){let s=new Va(new lc(i,a),e);return s.position.set(t,n,r),s.rotation.y=o,this.scene.add(s),s}},Z=matchMedia(`(prefers-reduced-motion: reduce)`);function Mh(){return innerWidth/innerHeight<.85?.62:1}var Nh=[`x`,`z`,`yaw`,`y`,`pitch`,`roll`];function Ph(e,t,n,r,i){let a=0;for(;a<e.length-2&&e[a+1].at<t;)a++;let o=e[a],s=e[a+1],c=e[a-1]??o,l=e[a+2]??s,u=s.at-o.at,d=Math.min(1,Math.max(0,(t-o.at)/u)),f=d*d*(3-2*d),p=d*(1-d)*(1-d),m=d*d*(d-1),h={x:0,z:0,yaw:0,y:0,pitch:0,roll:0};for(let e of Nh){let t=o[e]??0,n=s[e]??0,r=a?(n-(c[e]??0))/(s.at-c.at):0,i=l===s?0:((l[e]??0)-t)/(l.at-o.at);h[e]=t+(n-t)*f+r*u*p+i*u*m}i.x=h.x,i.y=n+h.y,i.z=h.z,i.yaw=h.yaw,i.pitch=h.pitch,i.roll=h.roll,i.fov=r}var Fh={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:58};function Ih(e,t,n){let r=Math.sin(e.yaw),i=Math.cos(e.yaw);return{x:e.x+t*i-n*r,z:e.z-t*r-n*i}}function Lh(e,t,n){let r=Mh();return e.encounters.map(({at:e,posts:i})=>(t(e,0,Fh),i.map(([e,t,i])=>{let{x:a,z:o}=Ih(Fh,e*r,t);return{x:a,y:n(a,o),z:o,yaw:Math.atan2(Fh.x-a,Fh.z-o),stance:i,right:e*r}})))}var Rh=class{strips;length;fall;behind;constructor(e,t,n,r,i=0,a=1){this.length=t,this.fall=i,this.behind=a;let o=new hi,s=new jh(o);r(s,o),s.dress(),this.strips=Array.from({length:n},(e,t)=>t?o.clone():o),e.add(...this.strips),this.animate(0)}animate(e){let t=Math.floor(e/this.length)-this.behind;for(let[e,n]of this.strips.entries())n.position.set(0,-(t+e)*this.fall,-(t+e)*this.length)}},zh=class{object;centre=new B;radius;start;path;heading;age=-1;constructor(e,t,n,r,i=0,a=1){this.object=e,this.radius=.75;let o=3*Mh(),s=Ih(t,a*o,n),c=Ih(t,-a*(o+2.6),n+.4);this.start=new B(s.x,i,s.z),this.path=new B(c.x-s.x,0,c.z-s.z),this.heading=Math.atan2(this.path.x,this.path.z),e.position.copy(this.start),e.rotation.y=this.heading,e.userData.ghost=!0,this.centre.copy(this.start).setY(i+r)}trigger(){this.age=0}animate(e){if(this.age<0)return;this.age+=e;let t=Math.min(1,this.age/.75);this.object.position.copy(this.start).addScaledVector(this.path,t*(2-t)),this.object.position.y=this.start.y+Math.abs(Math.sin(t*9))*.12*(1-t),this.object.rotation.y=this.heading+Math.sin(t*14)*.25*(1-t),this.object.rotation.z=t<.8?Math.sin(t*20)*.12:(t-.8)*7}},Bh=class{object;centre=new B;radius;view;sweep;floor;age=-1;constructor(e,t,n,r){this.object=e,this.view=t,this.floor=n,this.sweep=r,this.radius=r.radius,e.userData.ghost=!0}trigger(){this.age=0}animate(e){let{side:t,forward:n,centre:r,heading:i=0,spin:a=2.5,hop:o=.35}=this.sweep;this.age>=0&&(this.age+=e);let s=Math.min(1,Math.max(0,this.age)/.7),{x:c,z:l}=Ih(this.view,(t-s*(t+3.6))*Mh(),n),u=Math.sin(s*Math.PI),d=this.floor(c,l);this.object.position.set(c,d+u*o,l),this.object.rotation.set(0,this.view.yaw+i+s*a,-u*.3),this.centre.set(c,d+r,l)}},Vh=class{object;centre=new B;radius;rest;speed=0;live=!1;constructor(e,t,n,r,i,a=.85){this.object=e,this.radius=a;let{x:o,z:s}=Ih(t,0,n);e.position.set(o,r,s),e.rotation.y=t.yaw,e.userData.ghost=!0,this.centre.set(o,r,s),this.rest=i}trigger(){this.live=!0}animate(e){let{object:t}=this;this.live?(this.speed-=24*e,t.position.y+=this.speed*e,t.rotation.z+=e*.5,t.position.y>this.rest||(t.position.y=this.rest,Math.abs(this.speed)<2&&(this.live=!1),this.speed*=-.28)):t.rotation.z=Math.sin(performance.now()*.0012)*.012}},Hh=class{object;centre=new B;radius;angle=0;speed=0;live=!1;yaw;constructor(e,t,n,r,i=0,a=1){this.object=e,this.radius=.8;let{x:o,z:s}=Ih(t,a*2.9*Mh(),n);e.position.set(o,i,s),e.userData.ghost=!0,this.yaw=t.yaw+(a>0?0:Math.PI),e.rotation.set(0,this.yaw,0),this.centre.set(o,i+r,s)}trigger(){this.live=!0,this.speed=1.2}animate(e){this.live&&(this.speed+=9*Math.sin(this.angle+.15)*e,this.angle=Math.min(Math.PI/2-.04,this.angle+this.speed*e),this.angle>=Math.PI/2-.05&&(this.speed*=-.2),this.object.rotation.set(0,this.yaw,this.angle))}};function Q(e){let t=new hi,n=new uh;return e(n),n.finish(t),t}function Uh(){return Q(e=>{for(let t of[-.3,.3])for(let n of[-.5,.5])e.box(t,.6,n,.04,1.05,.04,0xb9c4da),e.cylinder(t,.06,n,.06,.06,.05,1843524,10);for(let t of[.22,.72])e.box(0,t,0,.64,.05,1.08,4027096);e.box(0,1.1,-.52,.64,.05,.05,1843524);for(let[t,n]of[0xfffdf2,0xffc338,0xf5384f,0xfffdf2,3131826].entries())e.box(-.12+t%2*.2,.8+t%3*.06,-.38+t*.19,.34,.1+t%3*.04,.17,n),e.box(.05-t%2*.1,.31+t%2*.05,-.36+t*.18,.42,.13,.15,t%2?0xc9905a:0xfffdf2)})}function Wh(){return Q(e=>{e.box(0,.2,0,.8,.08,1.3,0xb9c4da),e.box(0,.75,-.66,.8,1.1,.05,0xb9c4da),e.box(0,1.28,-.7,.86,.06,.08,0xf5384f);for(let t of[-.34,.34])for(let n of[-.5,.5])e.cylinder(t,.08,n,.08,.08,.07,1843524,10);e.box(-.12,.46,-.3,.5,.44,.5,0xe8653a),e.box(.14,.44,.3,.46,.4,.54,4027096),e.box(-.06,.86,-.1,.6,.36,.62,3131826),e.box(.06,1.16,-.2,.42,.24,.42,0xffc338);for(let t of[-.24,0])e.box(t,.46,-.044,.03,.44,.012,0xffa062)})}function Gh(){return Q(e=>{for(let t of[-.3,.3])for(let n of[-.48,.48])e.box(t,.56,n,.035,1,.035,0xffc338),e.cylinder(t,.06,n,.06,.06,.04,1843524,10);for(let t of[.26,.84])e.box(0,t,0,.68,.04,1.04,8207138);for(let t=0;t<7;t++){let n=[3111500,0xb5342f,0xffc338,4027096][t%4],r=-.2+t%3*.2,i=-.36+t*.12;e.cylinder(r,.99,i,.045,.045,.24,n,8),e.cylinder(r,1.17,i,.02,.016,.12,n,8)}for(let t=0;t<4;t++)e.cylinder(-.18+t%2*.34,.36,-.3+t*.2,.06,.045,.14,0xe6f1ff,8)})}function Kh(){return Q(e=>{e.box(0,.46,0,3.4,.16,.16,1843524),e.box(0,-.2,.02,3.1,1.24,.03,0xfffdf2),e.box(0,-.84,.02,3.2,.07,.07,1843524),e.box(-.7,.22,.04,1.3,.12,.01,4027096);for(let t=0;t<5;t++)e.box(-1.1+t*.34,-.74+(.18+t*.13)/2,.04,.22,.18+t*.13,.01,t===4?0xf5384f:3131826);for(let t of[-1.3,1.3])e.box(t,.95,0,.03,.9,.03,1843524)})}function qh(){return Q(e=>{e.box(0,1,0,.04,1.3,.04,0xffc338),e.cylinder(0,.36,0,.12,.3,.2,0xffc338,12);for(let t=0;t<2;t++){let n=.55+t*.42,r=.12-t*.22,i=8+t*4;for(let t=0;t<i;t++){let a=t/i*Math.PI*2,o=Math.sin(a)*n,s=Math.cos(a)*n;e.cylinder(o,r,s,.035,.05,.12,0xffe9a3,6,.9),e.cylinder(o,r-.13,s,.004,.035,.12,0xbfe9ff,6,.4),e.at(o/2,r+.03,s/2,{yaw:a},()=>e.box(0,0,0,.03,.03,n,0xffc338))}}})}function Jh(){return Q(e=>{e.box(0,.3,0,2.8,.05,.05,1843524),e.box(0,.3,.42,2.8,.05,.05,1843524);for(let t of[-1.3,1.3])e.box(t,.3,.21,.05,.05,.46,1843524),e.box(t,.75,.21,.03,.9,.03,1843524);for(let t=0;t<8;t++){let n=-1.15+t*.33,r=t%2?.42:0,i=[0xd9854a,0xaeb8c8,3818080][t%3];e.box(n,.2,r,.02,.2,.02,0xaeb8c8),e.cylinder(n,0,r,.11+t%3*.03,.13+t%3*.03,.18,i,12),e.box(n+.24,.05,r,.26,.03,.03,i)}})}function Yh(){return Q(e=>{e.cylinder(0,.36,0,.4,.3,.72,8207138,12),e.cylinder(0,.74,0,.62,.62,.05,0xfffdf2,18);for(let t=0;t<6;t++){let n=.46-t*.07,r=.86+t*.2,i=Math.max(3,Math.round(n*20));for(let a=0;a<i;a++){let o=a/i*Math.PI*2+t*.4;e.cylinder(Math.sin(o)*n,r,Math.cos(o)*n,.1,.075,.16,a%3?0xe2a45a:0xf2c987,7)}e.cylinder(0,r,0,n,n-.05,.2,0xc4722f,12)}e.cylinder(0,2.12,0,.05,.01,.2,0xf5384f,6)})}function Xh(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new Vo(r);return i.colorSpace=Dn,i.anisotropy=4,i}function Zh(e,t,n,r,i,a){e.fillStyle=a;for(let a=0;a<i;a++){let o=a/i*Math.PI*2,s=Math.PI/i*.92;e.beginPath(),e.moveTo(t,n),e.lineTo(t+Math.cos(o)*r,n+Math.sin(o)*r),e.lineTo(t+Math.cos(o+s)*r,n+Math.sin(o+s)*r),e.fill()}}function Qh(e,t,n){e.fillStyle=t,e.beginPath();for(let[t,r]of n)e.lineTo(t,r);e.fill()}var $h=1.6,eg=48,tg=-8,ng=8,rg=3.7,ig=-64,ag=-84,og=1845852,sg=0xfff3dc,cg=0xd3748c,lg=0xc2637f,ug=9063212,dg=0xffc338,fg=3131826,pg=0xf5384f,mg=[4157380,3121070,6059209],hg=[{at:0,x:.3,z:3.8,yaw:.08},{at:1.6,x:0,z:0,yaw:.6},{at:3.7,x:1.15,z:-5.6,yaw:.1},{at:6.4,x:-.3,z:-14,yaw:-.62},{at:8.9,x:-1.1,z:-20.4,yaw:-.02},{at:11.6,x:.4,z:-28,yaw:.62},{at:14.2,x:2.4,z:-34.4,yaw:.06},{at:17,x:1.8,z:-42,yaw:.42},{at:18.7,x:3.7,z:-46.6,yaw:.12},{at:20.2,x:2.1,z:-50.6,yaw:-.24},{at:22.4,x:-.8,z:-57,yaw:-1.35},{at:24.6,x:-.3,z:-62,yaw:-.1},{at:27.4,x:0,z:-69,yaw:0},{at:30,x:0,z:-76,yaw:0}],gg=[{at:0,x:0,z:4.2,yaw:0},{at:2.4,x:0,z:0,yaw:0,pitch:-.02},{at:6,x:0,z:-1.4,yaw:0}],_g={sun:[-.8,.4,.44],sunColor:0xffe2b8,sunStrength:1.16,skyShade:0x9a8fd8,groundShade:8019878,rim:0xffb56b,shafts:.1,ceiling:3.3,bloom:.36,saturation:1.16,shadowReach:12};function vg(){return Xh(2048,768,e=>{let t=e.createLinearGradient(0,0,0,768);for(let[e,n]of[[0,`#3c3a8f`],[.3,`#8d56a8`],[.52,`#ef6f7f`],[.7,`#ffb063`],[1,`#ffe39a`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,2048,768),Zh(e,1240,520,2200,24,`#ffd98a55`),e.fillStyle=`#fff1c4`,e.beginPath(),e.arc(1240,520,96,0,7),e.fill(),e.fillStyle=`#ff9d8a`;for(let[t,n,r]of[[200,210,420],[760,150,300],[1500,240,460],[300,360,360],[1700,390,300]])e.beginPath(),e.moveTo(t,n),e.lineTo(t+r,n-14),e.lineTo(t+r*.7,n+16),e.lineTo(t+r*.2,n+20),e.fill();for(let[t,n]of[`#b0628f`,`#7a4a8c`,`#4a3a7c`].entries()){e.fillStyle=n;for(let r=0;r<34;r++){let i=(r*73+t*41)%100,a=44+i*.7,o=70+t*46+i*7%100*(1.5+t*.4),s=r*64-20+t*17;if(e.fillRect(s,768-o,a,o),i%5==0&&e.fillRect(s+a/2-3,768-o-46,6,46),t)for(let t=0;t<18;t++)(t*37+i)%3||(e.fillStyle=`#ffd98a`,e.fillRect(s+8+t%4*(a-16)/4,768-o+14+Math.floor(t/4)*26,7,12),e.fillStyle=n)}}})}function yg(e,t){let n=new jh(e);for(let e=0;e<15;e++){let r=(e*61+17)%100,i=-24-r%5*6,a=12-e*t/13,o=10+r*.22,s=5+r%4*1.4;n.box(i,o/2-14,a,s,o,s,[5521535,6571914,4536435][e%3]);for(let e=0;e<26;e++)(e*29+r)%3!=0&&n.box(i+s/2+.02,o-15.2-Math.floor(e/4)*1.3,a-s/2+.8+e%4*(s-1.2)/4,.05,.62,.5,(e*7+r)%4?0xffcf7a:0xff9d6b,.8)}n.finish(e).layers.set(2)}function bg(e,t){let n=vg();Ah(e,n,t+90,56,{x:-66,y:9,z:-t/2+8,yaw:Math.PI/2}),Ah(e,n,t+90,56,{x:-66+t/2,y:9,z:-t-60}),yg(e,t)}function xg(e,t,n,r,i){let a=n-r,o=(n+r)/2;e.box(t-i*.12,.27,o,.3,.54,a,0xe8dcc8),e.box(t+i*.06,.57,o,.34,.07,a,sg),e.box(t-i*.05,3.54,o,.3,.34,a,og),e.box(t,2.62,o,.09,.07,a,og);for(let i=n;i>=r-.01;i-=1.9)e.box(t,2.0500000000000003,i,.14,3.3000000000000003,.11,og);for(let a=n-7.6;a>r;a-=7.6)e.box(t+i*.1,rg/2,a,.5,rg,.7,0xd9cbe6),e.box(t+i*.37,1.5,a,.04,.42,.3,pg)}function Sg(e,t,n,r){let i=(n+r)/2,a=n-r;e.box(0,3.7800000000000002,i,t,.16,a,5922714);for(let i=n-2;i>r;i-=4.4){e.box(0,3.58,i,t,.24,.2,4014978);for(let n of[-3.6,0,3.6])if(!(Math.abs(n)>t/2-1)){e.box(n,3.16,i-2.2,.26,.07,2.6,0xfff6dc,1),e.box(n,3.23,i-2.2,.34,.08,2.7,og);for(let t of[-1.1,1.1])e.box(n,3.46,i-2.2+t,.02,.42,.02,og)}}if(!(t<10)){e.at(5.4,3.42,i,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.24,.24,a,0x9aa6cf,10));for(let t=n-1;t>r;t-=3.1)e.at(5.4,3.42,t,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.27,.27,.09,7306160,10))}}function Cg(){let e=Xh(2048,96,e=>{e.fillStyle=`#0c1130`,e.fillRect(0,0,2048,96),e.font=`62px Anton, sans-serif`;let t=20;for(let[n,r]of[[`ATLAS`,`▲ 47.0`],[`SYNERGY`,`▼ 12.4`],[`COFFEE`,`▲ 88.1`],[`SLEEP`,`▼ 99.9`],[`EBITDA*`,`▲ 3.3`],[`MORALE`,`▼ 41.7`]])e.fillStyle=`#fff3cf`,e.fillText(n,t,72),t+=e.measureText(n).width+18,e.fillStyle=r[0]===`▲`?`#3ff0b0`:`#ff5a68`,e.fillText(r,t,72),t+=e.measureText(r).width+52});return e.wrapS=it,e}function wg(e){return Xh(512,320,t=>{t.fillStyle=`#0d1638`,t.fillRect(0,0,512,320),t.strokeStyle=`#27407c`,t.lineWidth=2;for(let e=0;e<512;e+=48)t.strokeRect(e,0,1,320);for(let e=20;e<320;e+=48)t.strokeRect(0,e,512,1);if(t.lineJoin=`round`,e===2)for(let[e,n]of[`#ffc338`,`#f5384f`,`#2fc9b2`,`#3d72d8`].entries())t.fillStyle=n,t.beginPath(),t.moveTo(180,170),t.arc(180,170,112,e*1.57,e*1.57+1.4+e*.05),t.fill(),t.fillRect(340,70+e*52,130-e*22,28);else{t.strokeStyle=e?`#ff5a68`:`#3ff0b0`,t.lineWidth=9,t.beginPath();for(let n=0;n<=16;n++){let r=e?60+n*13:270-n*13;t[n?`lineTo`:`moveTo`](n*32,r+Math.sin(n*2.4+e)*26)}t.stroke(),t.fillStyle=`#fff3cf`,t.font=`44px Anton, sans-serif`,t.fillText(e?`WEEKEND PLANS`:`PROJECT ATLAS`,24,56)}})}function Tg(){return Xh(1820,432,e=>{e.fillStyle=`#e39a55`,e.fillRect(0,0,1820,432),e.fillStyle=`#c97f41`;for(let t=0;t<420;t++)e.fillRect(t*137%1820,t*89%432,5,4);let t=[[`BRAD`,150,150,`#4b2a1c`,`#ffd0a1`],[`LEGAL`,420,270,`#9aa3bf`,`#bb6d4a`],[`THE CLIENT`,700,140,`#1c2144`,`#ffbd83`],[`OLIVER`,1040,270,`#1c2144`,`#8a4b2c`],[`BOTH VPS`,1330,140,`#ffc338`,`#ffd0a1`],[`YOU?`,1640,250,`#233a7a`,`#ffbd83`]];for(let[n,[r,i,a,o,s]]of t.entries())e.save(),e.translate(i,a),e.rotate((n%2?1:-1)*(.04+n*.008)),e.fillStyle=`#8f5528`,e.fillRect(-72,-82,156,196),e.fillStyle=`#fffdf2`,e.fillRect(-78,-90,156,196),e.fillStyle=[`#2fc9b2`,`#8f86c8`,`#f5a83c`][n%3],e.fillRect(-66,-78,132,128),Qh(e,`#1c2a5c`,[[-58,50],[-34,14],[34,14],[58,50]]),Qh(e,`#fffdf2`,[[-12,14],[12,14],[0,36]]),Qh(e,s,[[-26,-42],[26,-42],[24,2],[0,20],[-24,2]]),Qh(e,o,[[-32,-14],[-34,-52],[-6,-68],[34,-56],[32,-14],[22,-36],[-18,-34]]),e.fillStyle=`#1c2144`,e.fillRect(-18,-18,12,6),e.fillRect(6,-18,12,6),e.font=`34px Anton, sans-serif`,e.textAlign=`center`,e.fillText(r,0,92,146),e.restore();e.strokeStyle=`#f5384f`,e.lineWidth=6,e.lineJoin=`round`,e.beginPath();for(let n of[0,1,2,3,4,5,3,1,4,2,0])e.lineTo(t[n][1],t[n][2]-78);e.stroke(),e.fillStyle=`#f5384f`;for(let[,n,r]of t)e.beginPath(),e.arc(n,r-78,11,0,7),e.fill();e.textAlign=`center`;for(let[t,n,r,i]of[[`V12`,290,96,`#ffe066`],[`FINAL`,560,330,`#8ff0c8`],[`FINAL 2`,860,70,`#ffb0c0`],[`REAL FINAL`,1186,330,`#ffe066`],[`V47?!`,1486,330,`#8ff0c8`]])e.fillStyle=i,e.fillRect(n-62,r-44,124,88),e.fillStyle=`#1c2144`,e.font=`40px Anton, sans-serif`,e.fillText(t,n,r+16,112)})}var Eg={expression:`out`,feet:{spread:.13,forward:.34,height:0},pose:{hipY:-.44,hipPitch:.1,chestPitch:.95,headPitch:1.1,headRoll:.5,leftX:.16,leftY:.1,leftZ:.42,rightX:-.18,rightY:.1,rightZ:.42,leftTwist:1,rightTwist:1,leftElbow:1,rightElbow:1}},Dg={expression:`worried`,feet:{spread:.13,forward:.34,height:0},pose:sp},Og={expression:`tired`,feet:{spread:.13,forward:.4,height:0},pose:{hipY:-.3,chestPitch:.1,headPitch:-.06,leftX:.14,leftY:-.3,leftZ:.4,rightX:-.14,rightY:-.26,rightZ:.4,leftTwist:1,rightTwist:1}},kg={expression:`shout`,pose:{leftX:.2,leftY:.16,leftZ:.08,leftElbow:.8,rightX:-.46,rightY:.1,rightZ:.3,rightGrip:0,chestPitch:-.04}},Ag={expression:`shocked`,pose:{leftX:.24,leftY:.3,leftZ:.08,rightX:-.24,rightY:.3,rightZ:.08,leftElbow:1,rightElbow:1,chestPitch:.08}},jg={...q.oliver,outfit:`suit`,eyewear:`none`,suit:`#dfe8fb`,dark:`#6f86b8`,light:`#ffffff`},Mg=[q.oliver,{...jg,hair:`bob`,hairColor:`#a4502c`,hairLight:`#e08a4c`,skin:`#ffd9b5`,shade:`#e59a7a`,tie:`#2fc9b2`},{...jg,hair:`part`,hairColor:`#2a2038`,hairLight:`#5b4a6c`,skin:`#e79a68`,shade:`#a95a44`,tie:`#f5384f`,build:`square`},{...jg,hair:`bun`,hairColor:`#e0a63e`,hairLight:`#ffd77a`,skin:`#c98058`,shade:`#8f4d40`,tie:`#8f6bd6`,eyewear:`glasses`}],Ng=new Map([[21,[1,Og]],[31,[2,Dg]],[45,[3,Ag]],[79,[0,kg]],[83,[3,Og]],[91,[2,kg]],[98,[1,Eg]],[101,[0,Ag]],[129,[2,Og]],[133,[1,Ag]],[143,[3,kg]]]);function Pg(e,t,n,r,i,a){let o=th(t,n);o.position.set(r,0,i),o.rotation.y=a,e.add(o)}function Fg(e,t,n){Ph(hg,e,$h,eg,n)}function Ig(e,t,n){Ph(gg,e,$h,eg,n)}function Lg(e,t,n,r,i){return e.some((e,a)=>e.some(e=>Math.hypot(e.x-n,e.z-r)<i+.55||Ug(n,r,t[a].x,t[a].z,e.x,e.z)<i))||hg.some((e,t)=>t>0&&Ug(n,r,hg[t-1].x,hg[t-1].z,e.x,e.z)<i)}function Rg(e,t){let n=Lh(t,Fg,()=>0),r=t.encounters.map(({at:e})=>{let t={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:eg};return Fg(e,0,t),t}),i=new jh(e);bg(e,96),i.merged(()=>{i.mat(0,0,-28,16,72,cg);for(let e=6;e>ig;e-=4)for(let t=-7;t<ng;t+=4)i.mat(t+(e%8?1:0),.003,e-1,2,2,lg)}),xg(i,tg,7,ig,1),Sg(i,16,8,ig),i.box(8.1,rg/2,-28,.2,rg,72,0xe9dff0),i.box(7.98,.5,-28,.1,1,72,9406152),i.box(7.96,1.02,-28,.12,.07,72,sg);let a=Cg(),o=[-15,-39].map(e=>{i.box(7.92,3.02,e,.14,.62,19,og);let t=i.panel(a,7.84,3.02,e,18.6,.5,-Math.PI/2,.82);return t.window.value.z=2.4,t});for(let e=0;e<8;e++){let t=-6-e*5.4;i.box(7.94,2.02,t,.1,1.28,2.1,og),i.panel(wg(e%3),7.87,2.02,t,1.96,1.14,-Math.PI/2,.8)}i.box(0,rg/2,8.1,16,rg,.2,0xe9dff0);for(let[a,o]of n.entries())for(let[n,s]of o.entries()){if(a===5)continue;let o=a===4?-Math.PI/2:0;if(s.stance===`desk`){if(a===4)continue;let t={x:Math.sin(s.yaw),z:Math.cos(s.yaw)};if(i.at(s.x+t.x*.42,0,s.z+t.z*.5,{yaw:o},()=>{a===2?Sh(i):gh(i,mg[(a+n)%3],sg,a*3+n)}),a!==2){let r=n%2?.55:-.55;X(e,`monitorBack`,s.x+t.x*.42+r,.79,s.z+t.z*.5-.02,o+(n%2?-.3:.3)),n%2&&X(e,`lamp`,s.x+t.x*.42-.78,.79,s.z+t.z*.5-.1)}}else if(s.stance!==`open`){let e=s.stance===`left`?-1:1,{x:o,z:c}=Ih(r[a],s.right+e*1.28*Mh(),t.encounters[a].posts[n][1]-.5);i.at(o,0,c,{},()=>vh(i,1.05,.7,rg,0xd9cbe6,og)),i.at(o,1.62,c+.37,{},()=>{i.box(0,0,0,.5,.62,.03,pg),i.box(0,.06,.02,.3,.32,.02,sg)})}}for(let t=0;t<24;t++){let a=4-t*2.9;for(let[o,s]of[-6.3,-4.1,3.4,5.7].entries()){if(a<-62||a<-48&&s>0||Lg(n,r,s,a,1.5))continue;let c=t*7+o*3,l=Ng.get(c);i.at(s,0,a,{yaw:c%4==0?Math.PI:0},()=>{gh(i,mg[c%3],sg,c),i.at(.1,0,-.85,{yaw:c*1.3},()=>_h(i,c%2?og:7031706))}),l&&Pg(e,Mg[l[0]],l[1],s+.1,a-.72,(c%5-2)*.16),c%3&&X(e,`monitor`,s-.42,.79,a-.08,Math.PI+(c%5-2)*.12),c%5==1&&X(e,`plant`,s+.95,1.16,a+.44,0,.5),c%4==2&&X(e,`lamp`,s+.7,.79,a)}}for(let[t,i]of[[-7.2,-9],[-7.2,-36],[7.2,-22],[7.2,-47]])Lg(n,r,t,i,.9)||X(e,`plant`,t,0,i,0,1.35);for(let[t,n]of[[7.4,-1.5],[7.4,-27]])X(e,`cooler`,t,0,n,-Math.PI/2);Pg(e,Mg[0],Eg,-6.2,-20.2,.2),Pg(e,Mg[2],Eg,5.6,-6.4,Math.PI-.4),Pg(e,Mg[1],Dg,-6.6,-46.5,.8),i.sign(`THE BULLPEN`,-1.9,3.02,-8.6,3.2,.52,og,dg),i.box(-1.9,3.02,-8.66,3.4,.64,.08,og),i.sign(`NO EXIT BEFORE MIDNIGHT`,-2.2,3.02,-34.6,4,.44,pg,0xffffff),i.box(-2.2,3.02,-34.66,4.2,.64,.08,og),zg(i,e),Bg(i,e,n[5],r[5],t),i.dress();let s=new Map([[1,new zh(Uh(),r[1],5.4,.75)],[4,new Vh(Kh(),r[4],6,2.75,.86,1.1)]]);for(let t of s.values())e.add(t.object);return e.background=new U(0xffb98a),e.fog=new Ci(0xb886bd,22,86),{lighting:{..._g,lamps:[0,1,2,3,4,5,6,7,8,9,10,11].flatMap(e=>[[3.6,3,1-e*6,5.4],[-2.6,3,-2-e*6,3.6]]).concat([[0,2.7,-67,4.6],[0,2.7,-73,4.6],[0,2.7,-79,4.6],[5.4,2.8,-57,5]])},view:Fg,floor:()=>0,place(e,t,r,i){Object.assign(i,n[e][t])},animate(e,t){for(let e of o)e.window.value.x=t*.06},piece:e=>s.get(e)}}function zg(e,t){let n=2.5,r=-51.6,i=-62.6,a=-57.1;e.mat(5.25,.006,a,5.5,11,9390708);for(let t of[r,i])e.box(5.25,rg/2,t,5.5,rg,.14,0xd9cbe6);e.box(n,.09,a,.12,.18,11,og),e.box(n,2.72,a,.12,.12,11,og),e.box(n,3.2,a,.1,.86,11,0xd9cbe6);for(let t of[r,-53.4,-60.8,i])e.box(n,1.4,t,.12,2.8,.12,og);for(let e of[-52.5,-61.7]){let r=wp(new lc(1.7,2.5),{color:0xbfe9ff,opacity:.2});r.position.set(n,1.44,e),r.rotation.y=-Math.PI/2,t.add(r)}e.box(5.3,2.02,-51.5,3.5,1.7,.06,og),e.sign(`DAYS SINCE LAST WEEKEND`,5.3,2.56,-51.46,3.1,.4,og,sg),e.sign(`214`,5.3,1.76,-51.46,1.7,.96,sg,pg,0,.2),e.sign(`DEAL ROOM · ATLAS`,2.42,2.7,-57,3.1,.36,og,dg,-Math.PI/2),e.box(3.9,.78,a,1.15,.07,7.6,0xc97f45),e.box(3.62,.4,a,.08,.76,7.2,ug);for(let t=0;t<6;t++)e.box(3.75,.83,-54-t*1.2,.34,.05,.26,0xfffdf2),e.box(4.05,.87,-54.4-t*1.2,.26,.12,.32,[4027096,pg,fg][t%3]);for(let e=0;e<4;e++)X(t,e%2?`vase`:`monitorBack`,3.66,.82,-53.9-e*2.05,-Math.PI/2);e.box(7.9,rg/2,a,.08,rg,11,5005252),e.box(7.86,.5,a,.06,1,11,3818392),e.box(7.84,1.98,a,.06,2.36,9.3,og),e.panel(Tg(),7.8,1.98,a,9.1,2.16,-Math.PI/2)}function Bg(e,t,n,r,i){let a=ig,o=ag;e.box(0,-.05,-74,6,.1,20,5909052),e.merged(()=>{e.mat(0,.004,-74,2.2,20,0xb5304a);for(let t of[-1.02,1.02])e.mat(t,.008,-74,.08,20,dg)}),Sg(e,6,a,o);for(let t of[-1,1]){e.box(t*6,rg/2,a,5.6,rg,.24,0xe9dff0),e.box(t*3.1,rg/2,-74,.2,rg,20,ug),e.box(t*2.97,1.02,-74,.08,.09,20,dg),e.box(t*2.98,.12,-74,.06,.24,20,5975326),e.box(t*2.97,3.4000000000000004,-74,.08,.12,20,dg);for(let n=-65.6;n>o;n-=2.6)e.box(t*2.98,.58,n,.05,.62,1.9,0xa8623a),Math.round((a-n)/2.6)%2?Vg(e,t*2.95,n,t):(e.cylinder(t*2.84,2.1,n,.05,.11,.22,0xffe9a3,8,1),e.box(t*2.94,2,n,.06,.3,.1,dg),e.glow(t*2.7,2.1,n,1.3,1.6,0xffc46b,.3))}for(let[a,o]of n.entries()){if(o.stance===`open`)continue;let n=o.stance===`left`?-1:1,{x:s,z:c}=Ih(r,o.right+n*1.3*Mh(),i.encounters[5].posts[a][1]-.45);e.at(s,0,c,{},()=>vh(e,1.1,.62,rg,8011556,dg)),X(t,`trophy`,s-n*.62,0,c+.2,0,2)}e.at(0,0,-83.6,{},()=>{e.box(0,rg/2,-.2,6,rg,.1,ug);for(let t of[-1,1])e.at(t*.68,0,0,{},()=>xh(e,1.25,2.7,7025695,dg))}),e.sign(`MANAGING DIRECTOR`,0,3.12,-83.58,3,.4,dg,og)}function Vg(e,t,n,r){e.at(t,2.02,n,{yaw:-r*Math.PI/2},()=>{e.box(0,0,0,.94,1.16,.06,dg),e.box(0,0,.02,.78,1,.04,2572412),e.box(0,-.28,.045,.52,.4,.02,og),e.box(0,.1,.05,.26,.34,.02,[0xffbd83,0xbb6d4a,0xffd0a1][Math.abs(Math.round(n))%3]),e.box(0,.27,.055,.32,.12,.02,[0xd8deef,4466241,0x9aa3bf][Math.abs(Math.round(n*.7))%3]),e.box(0,-.2,.058,.06,.24,.01,pg)})}function Hg(e,t){let n=Lh(t,Ig,()=>0),r=new jh(e),i=5.6,a=-9.4;bg(e,60),Ah(e,vg(),130,50,{x:8,y:8,z:-61.4}),r.box(0,-.05,-2,i*2,.1,15,7025695),r.merged(()=>{r.mat(0,.004,-4.4,7.4,6.4,2572412),r.mat(0,.008,-4.4,6.8,5.8,4020899),r.mat(0,.012,-4.4,2.1,1.9,dg)}),r.box(0,3.7800000000000002,-2,i*2,.16,15,5922714),r.box(0,3.6500000000000004,-4.4,6,.1,4.6,4014978);for(let e of[-1.9,0,1.9])r.box(e,3.5700000000000003,-4.4,.5,.06,3.4,0xfff6dc,.95);xg(r,-5.6,5,a,1),r.box(0,.27,-9.5,i*2,.54,.3,0xe8dcc8),r.box(0,.57,-9.34,i*2,.07,.34,dg),r.box(0,3.54,a,i*2,.34,.3,ug);for(let e=-5.6;e<=5.609999999999999;e+=1.4)r.box(e,2.0500000000000003,a,.1,3.3000000000000003,.14,og);for(let e of[-1,1])r.at(e*3.7,0,-9.05,{},()=>vh(r,.6,.6,rg,ug,dg));r.box(5.699999999999999,rg/2,-2,.2,rg,15,8011556);for(let e of[-1.4,-4.2,-7])r.at(5.3999999999999995,0,e,{yaw:-Math.PI/2},()=>bh(r,2.4,2.9,5975326,Math.abs(e*10)));for(let[i,a]of n[0].entries()){let n=t.encounters[0].posts[i][1];if(a.stance===`desk`)r.at(a.x,0,a.z+.72,{},()=>{hh(r,3.1,0xc97f45,ug,.82,1),r.box(0,.52,.5,3,1.02,.08,ug),r.box(0,1.05,.5,3.1,.05,.14,dg),r.box(0,.55,.55,1.1,.34,.02,dg),r.box(0,.55,.565,.98,.24,.01,og)}),r.sign(`BRAD · STILL ONLINE`,a.x,.55,a.z+.72+.58,.92,.2,og,dg,0,.3),X(e,`monitorBack`,a.x-1.05,.86,a.z+.7,.3),X(e,`monitorBack`,a.x+1.05,.86,a.z+.7,-.3),X(e,`trophy`,a.x+.62,1.08,a.z+1.2),X(e,`trophy`,a.x-.62,1.08,a.z+1.2);else{let e=a.stance===`left`?-1:1,t=a.right+e*1.25*Mh(),i=-(n-.5);r.at(t,0,i,{},()=>bh(r,1.15,2.7,5975326,e+5)),r.box(t,1.35,i+.21,1.2,2.76,.03,7025695),r.box(t,1.75,i+.23,.72,.9,.03,dg),r.box(t,1.75,i+.25,.6,.78,.03,e<0?fg:pg)}}for(let[e,t,n]of[[-4.2,-6.6,pg],[4.1,-7.6,fg]])r.cylinder(e,.42,t,.2,.42,.42,n,12),r.cylinder(e,.74,t,.42,.2,.36,n,12);return r.at(-4.4,0,-3.2,{yaw:.5},()=>{r.box(0,.42,0,.42,.1,1.3,og);for(let e of[-.5,.5])r.box(0,.2,e,.5,.4,.08,0xb9c4da);r.at(0,.98,-.42,{roll:Math.PI/2},()=>{r.cylinder(0,0,0,.025,.025,1.8,0xb9c4da,8);for(let e of[-.75,.75])r.cylinder(0,e,0,.24,.24,.12,og,12)});for(let e of[-.3,.3])r.box(e,.55,-.42,.06,1.1,.06,0xb9c4da)}),r.at(3.6,0,-2.8,{},()=>wh(r,.46,0xfffdf2,dg)),r.at(4.7,0,.6,{},()=>yh(r)),X(e,`vase`,3.6,.82,-2.8),X(e,`plant`,-4.9,0,-8.6,0,1.5),X(e,`plant`,4.7,0,-9,0,1.5),r.dress(),e.background=new U(0xffb98a),e.fog=new Ci(0xc58fb8,20,90),{lighting:{..._g,sun:[-.72,.42,-.12],shafts:.14,lamps:[[0,3.2,-4.4,6],[3,3,-2,4.5],[-3,3,-2,4],[0,3,1,4.4]]},view:Ig,floor:()=>0,place(e,t,r,i){Object.assign(i,n[e][t])}}}function Ug(e,t,n,r,i,a){let o=i-n,s=a-r,c=Math.min(1,Math.max(0,((e-n)*o+(t-r)*s)/(o*o+s*s||1)));return Math.hypot(e-n-o*c,t-r-s*c)}function Wg(e,t){return t.id===`corner`?Hg(e,t):Rg(e,t)}var Gg=1.56,Kg=48,qg=2.4,Jg=-8.6,Yg=1.02,Xg=1.22,Zg=2.95,Qg=1845852,$g=0xf3e6d2,e_=3825588,t_=2572412,n_=0xc9703f,r_=0xffc338,i_=3131826,a_=0xf5384f,o_=7028600,s_={sun:[.84,.36,.3],sunColor:0xffd3a0,sunStrength:1.18,skyShade:0x9a96de,groundShade:9071792,rim:0xffbf8a,shafts:.12,ceiling:2.2,bloom:.4,saturation:1.14,shadowReach:7,lamps:[[0,2.2,-1,3.4],[0,2.2,-4.6,3.8],[0,2,-7.8,3]]},c_=[{at:0,x:-.5,z:1.7,yaw:-.16},{at:2,x:0,z:0,yaw:0,pitch:-.02},{at:6,x:.1,z:-.8,yaw:.02}],l_=[[2.73,0,0xcdbfd6],[Zg,.72,$g],[2.91,1.56,$g],[2.6500000000000004,1.84,0xe2d3c4],[2.06,1.86,0xf3efe6],[1.78,2.02,0xf3efe6],[1.8,2.24,0xd9e0f4],[1.24,2.42,0xc7d2f0],[0,2.48,0xc7d2f0]];function u_(){let e=Xh(1024,256,e=>{let t=e.createLinearGradient(0,0,0,256);for(let[e,n]of[[0,`#4f6fd0`],[.45,`#e58ab0`],[.7,`#ffb872`],[1,`#ffe6ae`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,1024,256),Zh(e,512,176,900,22,`#ffe0a055`),e.fillStyle=`#fff4cf`,e.beginPath(),e.arc(512,176,34,0,7),e.fill();for(let[t,n]of[[186,`#f7b7b4`],[208,`#fbd2bd`],[232,`#fff0dc`]]){e.fillStyle=n,e.beginPath(),e.moveTo(0,256);for(let n=0;n<=1024;n+=64)e.quadraticCurveTo(n-32,t-26-(n*7+t)%5*5,n,t);e.lineTo(1024,256),e.fill()}});return e.wrapS=it,e}function d_(){return Xh(512,300,e=>{e.fillStyle=`#163a6b`,e.fillRect(0,0,512,300),e.fillStyle=`#2fa58c`;for(let t of[[[0,40],[110,30],[150,90],[96,150],[120,230],[40,300],[0,300]],[[400,20],[512,10],[512,150],[440,140],[410,90]]]){e.beginPath();for(let[n,[r,i]]of t.entries())e[n?`lineTo`:`moveTo`](r,i);e.fill()}e.strokeStyle=`#ffc338`,e.lineWidth=7,e.setLineDash([18,12]),e.beginPath(),e.moveTo(130,130),e.quadraticCurveTo(270,20,430,96),e.stroke(),e.fillStyle=`#fff3dc`,e.font=`40px Anton, sans-serif`,e.fillText(`LONDON 6:59`,150,214),e.fillStyle=`#ff6b78`,e.fillText(`DEADLINE 0:45`,150,262)})}function f_(e,t){for(let e=qg;e>-8.59;e-=Yg*2){let n=Math.max(Jg,e-Yg*2);for(let r=1;r<l_.length;r++){let[i,a]=l_[r-1],[o,s,c]=l_[r];t.polygon([[i,a,n],[i,a,e],[o,s,e],[o,s,n]],c),t.polygon([[-i,a,e],[-i,a,n],[-o,s,n],[-o,s,e]],c)}}for(let t of[-1,1]){e.box(t*1.76,2.06,-3.0999999999999996,.03,.035,11,0xffb98a,.95),e.box(t*2.9000000000000004,.74,-3.0999999999999996,.05,.04,11,r_);for(let n=1.7999999999999998;n>-8;n-=Yg*2)e.at(t*1.79,2.13,n-.45,{yaw:-t*Math.PI/2},()=>{e.box(0,0,.02,1.86,.2,.02,0xe6e9f2),e.box(0,-.07,.035,.3,.03,.02,9279416)})}}function p_(e,t,n){let r=Array.from({length:18},(e,t)=>[Math.cos(t/9*Math.PI)*.2,Math.sin(t/9*Math.PI)*.285]),i=new jh(e),a=[],o=new Ko(1,22);i.box(3.0500000000000003,.45,-3.0999999999999996,.06,.95,11,0xffffff),i.box(3.0500000000000003,1.95,-3.0999999999999996,.06,.9,11,0xffffff);let s=0;for(let c=1.9;c>-8.299999999999999;c-=Yg){i.box(3.0500000000000003,Xg,c-Yg/2,.06,.8,.66,0xffffff);for(let i of[-1,1]){t.at(i*2.9400000000000004,Xg,c,{yaw:-i*Math.PI/2},()=>t.prism(r,-.02,.05,0xfffaf0));let l=new yp({map:n,glow:.8});l.window.value.set(s*.071+(i>0?.4:0),.02,.14,.96),a.push(l);let u=new Va(o,l);u.position.set(i*2.9050000000000002,Xg,c),u.rotation.y=-i*Math.PI/2,u.scale.set(.162,.246,1),u.layers.set(2),e.add(u),(s*5+i+7)%6==0&&t.at(i*2.9000000000000004,1.31,c,{yaw:-i*Math.PI/2},()=>t.box(0,0,0,.34,.3,.012,0xe9dcc8))}s++}return i.finish(e).layers.set(3),a}function m_(e,t,n,r,i,a){e.at(t,0,n,{},()=>{e.prism([[-r/2,0],[r/2,0],[r/2,.96],[r/2-.16,1.12],[-r/2+.16,1.12],[-r/2,.96]],-.1,.18,i),e.box(0,1.1,-.02,r-.28,.06,.24,r_),e.box(0,.46,.095,r-.24,.05,.03,$g),e.box(-r/2+.24,.27,.1,.28,.3,.04,t_),e.box(-r/2+.22,.34,.125,.18,.26,.02,a_),e.box(r/2-.24,.3,.12,.26,.36,.06,$g),e.box(r/2-.24,.38,.155,.16,.06,.012,i_);for(let t of[-1,1])e.box(t*(r/2-.05),.42,-.62,.1,.84,1.05,i);e.box(0,.4,-.55,r-.24,.2,.8,n_),e.box(0,.86,-.18,r-.4,.62,.14,n_),e.box(0,1.16,-.18,.42,.24,.13,$g),e.box(0,.78,.092,r*.56+.06,.44,.02,Qg)}),e.panel(a,t,.78,n+.106,r*.56,.38,0,.78)}var h_={expression:`out`,feet:{spread:.14,forward:.55,height:.02},pose:{hipY:-.46,chestPitch:-.14,headRoll:.46,headPitch:.16,leftX:.2,leftY:-.42,leftZ:.34,rightX:-.2,rightY:-.42,rightZ:.34}},g_={expression:`shocked`,feet:{spread:.14,forward:.5,height:.02},pose:{hipY:-.4,chestPitch:.1,headYaw:.6,leftX:.24,leftY:.12,leftZ:.2,rightX:-.24,rightY:.12,rightZ:.2,leftGrip:0,rightGrip:0}};function __(e){for(let[t,n,r,i,a]of[[q.traveller,h_,-2.24,-5.3,Math.PI-.2],[q.consultant,h_,2.3,-2.55,Math.PI+.3],[q.oliver,g_,2.28,-7.1,Math.PI+.4]]){let o=th(t,n);o.position.set(r,0,i),o.rotation.y=a,e.add(o)}}function v_(e,t){e.box(0,1.25,-8.54,5.8,2.5,.12,o_),e.box(0,2.3,-8.459999999999999,5.6,.05,.06,r_);for(let t of[-1,1])e.box(t*2,1.02,-8.45,.92,2.04,.06,0xe9dcf0),e.box(t*2,1.02,-8.43,.8,1.92,.04,13484e3),e.sign(t<0?`OCCUPIED: ON A CALL`:`QUIET CABIN`,t*2,1.62,-8.4,.74,.15,t<0?a_:Qg,0xffffff,0,.6);for(let t=0;t<9;t++)e.cylinder(-.6+t*.15,1.1,-8.4,.085,.075,2.2,t%2?0xd2495f:0xb93a55,7);e.box(0,2.2,-8.379999999999999,1.5,.05,.1,r_),e.panel(t,0,2.02,-8.28,1.05,.44,0,.8),e.box(0,2.02,-8.31,1.14,.52,.04,Qg)}function y_(e){for(let[t,n,r]of[[-1.3,-2.3,.5],[.9,-2.9,.42],[-.62,-6.4,.55],[1.5,-5.4,.6],[2.2,-3.7,.36],[-2.1,-3.1,.44]])e.box(t,2.38-r/2,n,.008,r,.008,0xfffaf0),e.cylinder(t,2.36-r,n,.045,.06,.09,r_,9)}function b_(e,t,n){Ph(c_,e,Gg,Kg,n),Z.matches||(n.y+=Math.sin(t*2.1)*.012+Math.sin(t*5.3)*.004,n.roll+=Math.sin(t*.9)*.014,n.pitch+=Math.sin(t*1.3)*.005)}function x_(e,t){let n=Lh(t,b_,()=>0),r=new jh(e),i=new jh(e),a=d_();r.mat(0,0,-3.0999999999999996,6,11,6113940);for(let e of[-.98,.98]){r.mat(e,.004,-3.0999999999999996,.62,11,8020916);for(let t of[-.3,.3])r.mat(e+t,.008,-3.0999999999999996,.03,11,i_,.7)}f_(r,i),i.finish(e).layers.set(2);let o=p_(e,r,u_());for(let[e,{x:t,z:i}]of n[0].entries())e&&m_(r,t,i+.62,1.3,e%2?e_:3119776,a);S_(r,e,n[0][0],a);for(let[e,t]of[[-2.2,-1.7],[2.25,-2],[-2.24,-4.7],[2.28,-6.5],[-2.3,-7.6]])m_(r,e,t,1.1,t_,a);__(e),v_(r,a),y_(r),r.box(0,2.4,-3.2,.66,.05,.3,0xe9ecf6),r.sign(`FASTEN SEATBELT · STAY ON CALL`,0,2.24,-3.05,1.3,.15,Qg,r_,0,.75);for(let[t,n,r]of[[-1.62,-3.1,`glasses`],[1.72,-3.3,`glasses`],[-2.3,-1.66,`lamp`],[2.3,-1.98,`vase`],[-1.55,-5.6,`glasses`],[2,-5.1,`lamp`]])X(e,r,t,1.13,n+.02,0,r===`glasses`?1:.8);for(let[t,n,r]of[[-.98,-6.9,.4],[1,-7.3,-.3]])X(e,`suitcase`,t,0,n,r,.8);return r.dress(),e.background=new U(0xf3b79a),e.fog=new Ci(0xd9a0b8,9,30),{lighting:s_,view:b_,floor:()=>0,place(e,t,r,i){Object.assign(i,n[e][t])},animate(e,t){let n=Z.matches?0:t*.004;for(let[e,t]of o.entries())t.window.value.x=Math.floor(e/2)*.071+(e%2?.4:0)+n}}}function S_(e,t,n,r){let{x:i,z:a}=n;e.at(i,0,a+.66,{},()=>{e.prism([[-1.02,0],[1.02,0],[1.02,.9],[.8,1.1],[-.8,1.1],[-1.02,.9]],-.14,.26,8011556),e.box(0,1.1,-.02,1.68,.07,.34,r_);for(let t of[-1,1])e.box(t*1.06,.55,-.4,.1,1.1,1.1,5975326),e.box(t*1.06,1.12,-.4,.16,.06,1.14,r_),e.cylinder(t*1.06,1.24,.14,.06,.09,.2,r_,10);e.box(0,.62,.13,1.24,.66,.03,r_),e.box(0,.62,.142,1.14,.56,.02,Qg)}),e.panel(r,i,.62,a+.66+.158,1.08,.5,0,.8),e.sign(`1A · RICHARD`,i,1,a+.66+.128,.9,.13,r_,Qg,0,.4),e.box(i,1.75,-8.44,2,1.1,.04,9065110),X(t,`glasses`,i-.55,1.14,a+.64),X(t,`trophy`,i+.6,1.14,a+.64,0,.8)}var C_=-3.6,w_=1845852,T_=0xfff0d6,E_=0xf4f1ff;function D_(){return Xh(2048,512,e=>{let t=e.createLinearGradient(0,0,0,440);for(let[e,n]of[[0,`#5b8fe8`],[.5,`#a9c4f2`],[.8,`#ffd0a4`],[1,`#ffe9b4`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,2048,512),Zh(e,820,392,1900,26,`#fff0b84d`),e.fillStyle=`#fff6d6`,e.beginPath(),e.arc(820,392,74,0,7),e.fill(),e.fillStyle=`#fffaf0`;for(let[t,n,r]of[[90,150,340],[560,96,260],[1180,170,420],[1660,110,300],[1500,260,240]]){for(let i=0;i<4;i++)e.beginPath(),e.ellipse(t+r*(i+.6)/4,n-i%2*16,r/5.4,26-i%3*5,0,0,7),e.fill();e.fillRect(t+r*.06,n,r*.92,18)}for(let[t,n]of[`#8d9be0`,`#6f7cc8`].entries()){e.fillStyle=n,e.beginPath(),e.moveTo(0,512);for(let n=0;n<=2048;n+=64)e.lineTo(n,432-t*-22-n*(7+t*4)%90*.7);e.lineTo(2048,512),e.fill()}e.fillStyle=`#4d5bb0`,e.fillRect(1290,250,34,220),e.beginPath();for(let[t,[n,r]]of[[1262,250],[1352,250],[1372,206],[1242,206]].entries())e[t?`lineTo`:`moveTo`](n,r);e.fill(),e.fillStyle=`#ffe08a`,e.fillRect(1254,214,106,20)})}function O_(e,t,n){e.merged(()=>{e.at(-24,.9,t,{roll:-Math.PI/2},()=>e.cylinder(0,0,0,2.1,2.1,23,E_,20)),e.at(-11.1,.78,t,{roll:-Math.PI/2},()=>e.cylinder(0,0,0,2.1,1.2,2.8,E_,20)),e.at(-9.35,.68,t,{roll:-Math.PI/2},()=>e.cylinder(0,0,0,1.2,.3,.8,E_,20))}),e.at(-10.75,1.85,t,{roll:-.42},()=>e.box(0,0,0,1.2,.46,2.3,w_)),e.box(-23.4,.98,t,24,.42,4.24,n);for(let n=0;n<11;n++)for(let r of[-1,1])e.box(-14-n*1.7,1.52,t+r*2.03,.7,.42,.14,3820166);for(let r of[-1,1])e.at(-24,0,t+r*8.4,{yaw:r*.42},()=>e.box(0,0,0,4.2,.32,14.6,0xd7dcf2)),e.at(-20.6,-.85,t+r*6.4,{roll:-Math.PI/2},()=>{e.cylinder(0,0,0,1.02,1.14,3.4,n,14),e.cylinder(0,1.74,0,.86,.86,.06,w_,14)});e.prism([[-37,2.4],[-31,2.4],[-34.6,9],[-37.4,9]],t-.18,.36,n),e.box(-35.6,6.7,t,1.5,.9,.42,T_);for(let[n,r]of[[-12.6,0],[-25,-1],[-25,1]])e.box(n,-2.1,t+r*2,.28,1.9,.28,9279416),e.at(n,-3,t+r*2,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.6,.6,.7,w_,12))}var k_=1.5,A_=.45,j_=1845852,M_=0xffc338;function N_(e){let t=Q(e=>{e.box(0,0,0,4.6,.7,.12,M_);for(let t=0;t<12;t++)for(let n of[-.29,.29])e.at(-2.2+t*.4,n,.07,{roll:-.5},()=>e.box(0,0,0,.15,.2,.02,j_));for(let t of[-1,1])e.box(t*2,2.8,0,.05,5,.05,j_)});return new jh(t).sign(e,0,0,.08,3,.38,M_,j_,0,.5),t}var P_=class{object;at;low;high;constructor(e,t,n,r,i,a){this.object=t,this.at=n,this.low=r.y+.14,this.high=i;let{x:o,z:s}=Ih(r,0,a);this.object.position.set(o,i,s),this.object.rotation.y=r.yaw,this.object.userData.ghost=!0,e.add(this.object)}animate(e){let t=k_-(this.at-e),n=Math.min(1,Math.max(0,t/.34)),r=t>.34?Math.exp((.34-t)*5)*Math.sin((t-.34)*17):0,i=Math.min(1,Math.max(0,(t-k_-A_)/.5));this.object.position.y=this.high+(this.low-this.high)*n*n*(1-i)+Math.abs(r)*.22,this.object.rotation.z=r*.09}},F_=1.7,I_=class{items;speed;slope;constructor(e,t,n,r,i){this.speed=n,this.slope=r,this.items=(t.hazards??[]).map(n=>{let r=i(t.hazard??``);return r.visible=!1,r.userData.ghost=!0,e.add(r),{at:n,object:r}})}animate(e,t){for(let{at:n,object:r}of this.items){let i=n-e;if(r.visible=i<=F_&&i>=-.25,!r.visible)continue;let a=i*this.speed,{x:o,z:s}=Ih(t,0,a);r.position.set(o,t.y+.12-a*this.slope,s),r.rotation.y=t.yaw}}};function L_(e,t,n,r,i=.5,a=N_){return(t.hazards??[]).map(o=>{let s={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:50};return n(o,0,s),new P_(e,a(t.hazard??``),o,s,r(s),i)})}var R_=1.66,z_=60,B_=11,V_=28,H_=5.4,U_=4.5,W_=1845852,G_=0xfff0d6,K_=0xf4f1ff,q_=0xffc338,J_=0xf5384f,Y_=3131826,X_=0xff8a5c,Z_=5210070,Q_={sun:[-.76,.44,.3],sunColor:0xffd9a2,sunStrength:1.2,skyShade:0x98a0ea,groundShade:9402560,rim:0xffc78a,shafts:.14,ceiling:3.6,bloom:.36,saturation:1.18,shadowReach:13};function $_(e){let t=new jh(e);t.mat(-50,C_,-14,88,V_,0xb7b6e2);for(let e of[-9.4,-40])t.mat(e,C_+.02,-14,.5,V_,q_);t.mat(-24,C_+.02,-9,30,.5,q_),O_(t,-9,J_),t.at(-9.5,1.2,-4.2,{yaw:-.12},()=>{t.box(0,0,0,8,2.6,2.2,0xe8ebfb),t.box(0,.2,1.12,7.4,.8,.04,W_),t.box(0,-1.1,1.12,8,.3,.04,q_),t.box(1,-3.2,0,.6,4,.6,9279416)});for(let[e,n,r]of[[-13,-19,q_],[-17,-21.4,Y_],[-15,-24.6,X_]]){t.box(e,C_+.75,n,3.2,1,1.7,r),t.box(e+.9,C_+1.6,n,1.1,.8,1.6,W_);for(let[r,i]of[[-1,-.8],[1,-.8],[-1,.8],[1,.8]])t.at(e+r,C_+.35,n+i,{pitch:Math.PI/2},()=>t.cylinder(0,0,0,.35,.35,.3,W_,10))}for(let e=0;e<3;e++)t.box(-20.4-e*2.6,C_+.6,-21.4,2.2,.3,1.4,9279416),t.box(-20.4-e*2.6,C_+1.1,-21.4,1.8,.8,1.2,[J_,Z_,q_][e]);t.finish(e).layers.set(2)}function e1(e){e.box(-5.4,.26,-14,.34,.52,V_,G_),e.box(-5.36,.55,-14,.44,.08,V_,W_),e.box(-5.4,4.26,-14,.34,.5,V_,W_),e.box(-5.4,3.1,-14,.1,.1,V_,K_);for(let t=-1.75;t>-28;t-=3.5)e.box(-5.4,2.45,t,.16,4.1,.16,K_);for(let t of[-3.5,-17.5])e.at(-4.25,0,t,{},()=>{e.cylinder(0,1.5,0,.24,.2,3,K_,12),e.cylinder(0,.2,0,.34,.3,.4,q_,12);for(let t of[-.52,.52])e.at(0,3.64,t*1.5,{pitch:t},()=>e.cylinder(0,0,0,.13,.17,1.9,K_,10))})}function t1(e,t,n,r,i){e.at(t,0,n,{yaw:-Math.PI/2},()=>{e.box(0,.34,0,r*.62,.06,.12,W_);for(let t=0;t<r;t++){let n=(t-(r-1)/2)*.62;e.box(n,.44,.02,.54,.09,.52,i),e.at(n,.76,-.27,{pitch:-.16},()=>e.box(0,0,0,.54,.6,.08,i))}for(let t of[-1,1])e.box(t*r*.25,.16,0,.07,.32,.44,W_)})}var n1=9;function r1(e,t,n,r){e.at(4.800000000000001,0,t,{yaw:-Math.PI/2},()=>{e.box(0,1.5,-.5,6,3,.1,0xffe0a8,.34);for(let t of[-1,1])e.box(t*3,1.55,-.1,.24,3.1,.9,n);e.box(0,.5,.1,5.8,1,.34,n),e.box(0,1.04,.1,6,.08,.5,G_);for(let t=0;t<4;t++)e.box(-2.1+t*1.4,.5,.29,1.1,.62,.03,G_);for(let t=0;t<2;t++){e.box(0,1.52+t*.62,-.36,5.6,.06,.24,W_);for(let n=0;n<15;n++){let r=.22+(n*7+t*3)%5*.05;e.box(-2.6+n*.37,1.55+t*.62+r/2,-.34,.2+n%3*.04,r,.16,[J_,Z_,q_,Y_,0x9c6bd6,G_][(n*5+t)%6])}}e.at(0,2.98,.42,{pitch:.42},()=>{for(let t=0;t<n1;t++)e.box((t-4)*6.2/n1,0,0,6.2/n1,.05,1.1,t%2?G_:n)}),e.box(0,3.62,0,6.2,.72,.2,n)}),e.sign(r,4.680000000000001,3.62,t,5.2,.58,n,0xffffff,-Math.PI/2,.55)}var i1=[[`SLEEP IS A`,`NON-GAAP MEASURE`,`#7a4fd0`],[`ALWAYS BE`,`CLOSING LAPTOPS`,`#f5384f`]];function a1([e,t,n]){return Xh(768,384,r=>{r.fillStyle=n,r.fillRect(0,0,768,384),Zh(r,640,300,900,18,`#ffffff24`),r.fillStyle=`#ffc338`,r.font=`112px Anton, sans-serif`,r.fillText(e,38,150,690),r.fillStyle=`#fff6e0`,r.font=`74px Anton, sans-serif`,r.fillText(t,38,248,690),r.fillStyle=`#ffffffaa`,r.font=`34px Anton, sans-serif`,r.fillText(`BULL & BEAR · WE NEVER LAND`,38,336)})}var o1={expression:`angry`,pose:{chestPitch:.12,rightX:-.2,rightY:.12,rightZ:.62,rightPoint:1,leftX:.36,leftY:-.3,leftZ:.02,leftElbow:.6,headPitch:-.04}},s1={expression:`shocked`,feet:{spread:.34,forward:-.1,height:0},pose:{hipY:-.1,chestRoll:.34,leftX:.5,leftY:.42,leftZ:.1,rightX:-.46,rightY:.36,rightZ:.16,leftGrip:0,rightGrip:0}},c1={expression:`out`,feet:{spread:.13,forward:.5,height:0},pose:{hipY:-.42,chestPitch:-.1,headRoll:.5,headPitch:.2,leftY:-.42,leftZ:.3,rightY:-.42,rightZ:.3,leftX:.18,rightX:-.18}},l1={expression:`shout`,pose:{chestPitch:-.04,headYaw:.3,leftX:.2,leftY:.16,leftZ:.1,leftElbow:.8,rightX:-.5,rightY:.1,rightZ:.3,rightGrip:0}};function u1(e){for(let[t,n,r,i,a]of[[q.traveller,s1,4.1,-7.4,-1.1],[q.oliver,s1,-4.2,-12.4,1.2],[q.waiter,o1,4,-15.6,-.9],[q.traveller,c1,4.5,-9.55,-Math.PI/2],[q.consultant,c1,4.5,-11.4,-Math.PI/2],[q.director,l1,-4.2,-24.4,1.4],[q.vp,s1,4.1,-24,-1.3]]){let o=th(t,n);o.position.set(r,0,i),o.rotation.y=a,e.add(o)}}function d1(e){for(let[t,[n,r]]of[[4,-6.2],[3.8,-8.3],[-4.4,-11],[-3.9,-13.6],[3.9,-23],[-4,-26]].entries())e.at(n,.3,r,{yaw:t*1.3,roll:t%2?0:1.5},()=>{e.box(0,0,0,.46,.62,.26,[X_,Z_,Y_,q_,J_,0x9c6bd6][t]),e.box(0,.34,0,.2,.06,.05,W_);for(let t of[-1,1])e.box(t*.14,0,.135,.04,.6,.02,G_)})}function f1(e,t){e.mat(0,0,-14,H_*2,V_,0xffe2ba);for(let t=-1.75;t>-28;t-=3.5)e.mat(0,.002,t,H_*2,.06,0xe8b67c);e.mat(0,.004,-14,4.4,V_,5932784,.38);for(let t of[-2.2,2.2])e.mat(t,.007,-14,.16,V_,G_);for(let t=-2;t>-28;t-=4)e.polygon([[0,.008,t],[.8,.008,t+.8],[.8,.008,t+.3],[0,.008,t-.5]],q_),e.polygon([[0,.008,t-.5],[-.8,.008,t+.3],[-.8,.008,t+.8],[0,.008,t]],q_);e1(e),e.box(5.5,U_/2,-14,.2,U_,V_,0xffb98a),e.box(5.36,.16,-14,.1,.32,V_,W_),e.box(0,4.58,-14,11.200000000000001,.16,V_,0xa3b2f4);for(let t=-1.75;t>-28;t-=3.5){e.box(0,4.37,t,H_*2,.26,.22,7176920);for(let n of[-3.4,3.4])e.box(n,4.44,t-1.75,.34,.06,2.5,0xfff6dc,1)}r1(e,-3.6,J_,`DUTY-FREE BONUS`),r1(e,-19.4,Y_,`THIRD ESPRESSO`),t1(e,4.55,-10.5,5,X_),e.box(5.380000000000001,2.3,-10.5,.1,1.9,4.1,W_),e.panel(a1(i1[0]),5.3100000000000005,2.3,-10.5,3.9,1.76,-Math.PI/2,.62),e.box(5.380000000000001,2.3,-26,.1,1.8,3.5,W_),e.panel(a1(i1[1]),5.3100000000000005,2.3,-26,3.3,1.6,-Math.PI/2,.62),e.at(4.2,0,-14.4,{yaw:-Math.PI/2},()=>{Th(e,2.2,W_,G_,q_,1.05),e.box(.4,1.3,-.1,.5,.36,.05,W_),e.box(-.5,1.12,0,.3,.06,.24,q_)});for(let[t,n]of[[4.6,-7.6],[4.6,-23.6],[-4.6,-10.4],[-4.6,-21]])e.at(t,0,n,{},()=>yh(e));d1(e),$_(t),u1(t)}var p1=class{boards;group=new hi;constructor(e){let t=new lc(3.6,.9);this.boards=Array.from({length:27},(e,n)=>{let r=Xh(512,128,e=>{e.fillStyle=`#1c2a5c`,e.fillRect(0,0,512,128),e.fillStyle=`#ffc338`,e.fillRect(0,0,128,128),e.fillStyle=`#1c2a5c`,e.font=`98px Anton, sans-serif`,e.fillText(`↑`,34,100),e.fillStyle=`#fff6e0`,e.fillText(`GATE F${61+n}`,150,102,340)});return new Va(t,new yp({map:r,glow:.6}))});let n=Q(e=>{e.box(0,0,-.06,3.76,1.04,.08,W_);for(let t of[-1,1])e.box(t*1.4,.78,-.06,.05,.6,.05,W_)});for(let e of this.boards)e.add(n.clone());this.group.add(...this.boards),e.add(this.group)}animate(e){let t=Math.floor(e/V_);for(let[e,n]of this.boards.entries()){let r=e-t;n.visible=r>=0&&r<4,n.position.set(0,3.55,-(e+1)*V_+9)}if(t>=this.boards.length-1){let e=this.boards[this.boards.length-1];e.visible=!0,e.position.z=-(t+1)*V_+9}}},m1={expression:`worried`,feet:{spread:.13,forward:.42,height:.4},pose:{hipY:-.32,chestPitch:.1,leftX:.18,leftY:-.26,leftZ:.42,rightX:-.18,rightY:-.26,rightZ:.42}};function h1(){let e=Q(e=>{e.merged(()=>{e.prism([[-.62,.26],[.62,.26],[.62,.5],[.5,.62],[-.5,.62],[-.62,.5]],-1.35,1.9,q_),e.box(0,.32,.66,1.2,.12,.5,q_)}),e.box(0,.4,.93,1.3,.14,.06,W_);for(let t=0;t<6;t++)e.box(-.5+t*.2,.4,.965,.1,.13,.01,t%2?W_:G_);for(let t of[-1,1]){e.box(t*.5,.54,.56,.16,.1,.03,J_,1);for(let n of[-.95,.42])e.at(t*.6,.22,n,{roll:Math.PI/2},()=>{e.cylinder(0,0,0,.22,.22,.18,W_,14),e.cylinder(0,-t*.1,0,.1,.1,.02,0xd7dcf2,10)});e.cylinder(t*.52,1.3,-.34,.03,.03,1.5,0xd7dcf2,8),e.cylinder(t*.52,1.3,-1.2,.03,.03,1.5,0xd7dcf2,8);for(let n=0;n<4;n++)e.box(t*.63,.42,-1.1+n*.4,.01,.14,.18,n%2?J_:G_)}e.box(0,.68,.08,1.02,.12,.52,J_),e.at(0,.98,-.22,{pitch:-.12},()=>e.box(0,0,0,1.02,.52,.1,J_)),e.box(0,.68,-.66,1,.12,.4,J_),e.box(0,.74,-1.22,1,.36,.14,W_),e.prism([[-.7,0],[.7,0],[.6,.12],[-.6,.12]],-1.4,1.5,G_),e.at(0,2.06,-.6,{},()=>{e.prism([[-.68,0],[.68,0],[.56,.12],[-.56,.12]],-.9,1.5,G_),e.box(0,-.05,.6,1.3,.12,.04,J_),e.cylinder(0,.2,-.1,.09,.07,.14,0xffa62b,10,1)})}),t=th(q.traveller,m1);return t.position.set(0,.02,-.72),t.rotation.y=Math.PI,e.add(t),e}var g1={mount:h1,hip:-.2,feet:[.17,.38,.6],pose:{chestPitch:.06,leftX:.3,leftY:-.34,leftZ:.24,rightX:-.3,rightY:-.34,rightZ:.24,leftGrip:.8,rightGrip:.8}};function _1(){return Q(e=>{e.merged(()=>{e.box(0,.5,1.95,1,.44,1.1,q_),e.box(0,.86,2.2,.9,.36,.5,q_)}),e.box(0,1.16,2.1,.94,.06,.7,W_),e.box(0,.62,2.52,.8,.14,.03,G_);for(let t of[-.32,.32])e.cylinder(t,.66,2.5,.09,.09,.08,0xfff0b0,10,1);for(let t of[-.46,.46])for(let n of[1.62,2.3])e.at(t,.24,n,{roll:Math.PI/2},()=>e.cylinder(0,0,0,.24,.24,.16,W_,12));for(let t=0;t<3;t++){let n=.9-t*1.42;e.box(0,.34,n,1.04,.14,1.24,W_);for(let t of[-.44,.44])for(let r of[-.4,.4])e.at(t,.16,n+r,{roll:Math.PI/2},()=>e.cylinder(0,0,0,.16,.16,.12,3820166,10));for(let t of[-.48,.48])for(let r of[-.58,.58])e.box(t,.86,n+r,.05,.92,.05,0xd7dcf2);for(let r=0;r<7;r++){let i=.26+(r*7+t*3)%4*.06;e.at(-.26+r%2*.5,.42+Math.floor(r/2)*.31+i/2,n-.26+r*3%4*.17,{yaw:(r%3-1)*.24},()=>{e.box(0,0,0,.46,i,.34,[J_,Z_,Y_,X_,0x9c6bd6,q_][(r+t*2)%6]),e.box(0,i/2+.02,0,.16,.04,.05,W_),e.box(0,0,.175,.06,i,.01,G_)})}}})}function v1(e,t){let n={x:0,y:R_,z:0,yaw:0,pitch:0,roll:0,fov:z_},r=new Rh(e,V_,5,f1),i=new p1(e),a=Ah(e,D_(),420,70,{yaw:Math.PI/2-.12}),o=new Bh(_1(),n,()=>0,{side:3.1,forward:6.4,centre:.8,radius:1.15,heading:Math.PI*.06}),s=new I_(e,t,B_,0,N_);return e.background=new U(0xffdcb0),e.fog=new Ci(0xffdcb0,26,104),{lighting:Q_,ride:g1,rush:.2,floor:()=>0,view(e,t,r){let i=+!Z.matches,a=Math.sin(t*.52)*.8*i,o=Math.cos(t*.52)*.8*.52*i,s=(Math.sin(t*23)*.007+Math.sin(t*41)*.004)*i;Object.assign(r,{x:a,y:R_+s,z:-t*B_,yaw:-o*.17,pitch:-.035+s*.3,roll:-o*.1,fov:z_}),Object.assign(n,r)},place(e,r,i,a){let[o,s]=t.encounters[e].posts[r],c=Z.matches?0:Math.sin(i*1.3+r*2.1)*.24,{x:l,z:u}=Ih(n,(o+c)*Mh(),s+Math.sin(i*.9+r)*.25);a.x=l,a.y=0,a.z=u,a.yaw=Math.atan2(n.x-l,n.z-u)*.55},animate(e,t){r.animate(t*B_),i.animate(t*B_),a.position.set(-96,18,n.z-40),s.animate(e,n)},piece:e=>e===1?o:void 0}}var y1=1.62,b1=58,x1=8.6,S1=8,C1=-51,w1=7.3,T1=1845852,E1=0xfff3e0,D1=0xf6f2ff,O1=0xd4473f,k1=0xf5384f,A1=0xffc338,j1=2402204,M1=0xff8a5c,N1=4027096,P1={sun:[.84,.36,.36],sunColor:0xffe0bc,sunStrength:1.14,skyShade:0x9c9ce8,groundShade:9730244,rim:0xffc28a,shafts:.16,ceiling:5.5,bloom:.36,saturation:1.12,shadowReach:14,lamps:[[-6.4,2.6,-6,4],[-4.6,3,-28,5],[0,2.6,-48,5]]},F1=[{at:0,x:2.8,z:5.4,yaw:.36},{at:2.2,x:1,z:0,yaw:.7},{at:4.8,x:.8,z:-5,yaw:.06},{at:7.2,x:-.4,z:-9.4,yaw:-.62},{at:9.8,x:2.1,z:-13.8,yaw:.02},{at:13,x:.8,z:-19,yaw:.5},{at:15.6,x:2.9,z:-24,yaw:.06},{at:18.2,x:-.4,z:-28.6,yaw:-.45},{at:20.6,x:1.2,z:-33,yaw:-.02},{at:24,x:0,z:-37.6,yaw:0,pitch:.035},{at:27,x:0,z:-42.6,yaw:0}],I1=[[x1,0],[x1,3.4],[8.1,4.7],[6.9,5.8],[5.1,6.6],[3.1,7.1],[1.3,w1]];function L1(e){for(let t=S1;t>C1;t-=4){let n=Math.max(C1,t-4);for(let r=1;r<I1.length;r++){let[i,a]=I1[r-1],[o,s]=I1[r],c=r%2?0xfbf4fb:0xf0e8fa;e.polygon([[-i,a,t],[-i,a,n],[-o,s,n],[-o,s,t]],c),r>3&&e.polygon([[i,a,n],[i,a,t],[o,s,t],[o,s,n]],c)}for(let n of[-1,1])for(let r=1;r<I1.length;r++){let[i,a]=I1[r-1],[o,s]=I1[r],c=Math.hypot(o-i,s-a);e.at(n*(i+o)/2,(a+s)/2,t-.01,{roll:Math.atan2(-(o-i)*n,s-a)},()=>e.box(0,0,0,.36-r*.03,c+.1,.34,D1))}e.box(0,7.319999999999999,t,2.6,.18,.24,D1)}for(let t of[-1,1])e.box(t*1.34,7.28,-21.5,.16,.24,59,A1)}function R1(e,t){let n=D_();Ah(e,n,300,64,{x:92,y:17,z:-34,yaw:-Math.PI/2}),Ah(e,n,300,64,{x:130,y:17,z:-180});let r=Ah(e,Xh(8,64,e=>{let t=e.createLinearGradient(0,0,0,64);t.addColorStop(0,`#8fbcf5`),t.addColorStop(1,`#cfe4ff`),e.fillStyle=t,e.fillRect(0,0,8,64)}),9,79,{y:10.3,z:-21.5});r.rotation.x=Math.PI/2;let i=new jh(e);i.mat(56,C_,-22,92,110,0xb9b8e6);for(let e of[13,44])i.mat(e,C_+.02,-22,.6,110,A1);i.at(0,0,0,{yaw:Math.PI},()=>{i.at(-4,0,0,{},()=>O_(i,19,k1)),i.at(-6,0,0,{},()=>O_(i,43,j1))});for(let[e,t,n]of[[15,-31,A1],[17,-6,M1],[21,-8,A1]]){i.box(e,C_+.8,t,3.2,1.1,1.8,n),i.box(e-.9,C_+1.7,t,1.1,.8,1.7,T1);for(let[n,r]of[[-1,-.8],[1,-.8],[-1,.8],[1,.8]])i.at(e+n,C_+.35,t+r,{pitch:Math.PI/2},()=>i.cylinder(0,0,0,.35,.35,.3,T1,10))}i.finish(e).layers.set(2);let a=-21.5;t.box(x1,.24,a,.5,.48,59,E1),t.box(8.5,.52,a,.72,.09,59,O1),t.box(8.58,5.5,a,.4,.5,59,D1),t.box(x1,2.9,a,.1,.09,59,T1);for(let e=S1;e>C1;e-=2)t.box(x1,2.9,e,e%4?.1:.2,5,e%4?.1:.24,e%4?T1:D1)}function z1(e,t,n,r,i){let a=e[Math.max(0,t-1)],o=e[Math.min(e.length-1,t+1)],s=Math.hypot(o.x-a.x,o.z-a.z)||1;return[e[t].x-n*(o.z-a.z)/s*r,i,e[t].z+n*(o.x-a.x)/s*r]}function B1(e,t,n,r){let i={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:b1},a=Array.from({length:64},(e,t)=>(Ph(F1,t/63*30,y1,b1,i),{x:i.x,z:i.z-Math.max(0,t-57)*1.6}));e.merged(()=>{for(let i=1;i<a.length;i++)e.polygon([z1(a,i-1,-1,t/2,r),z1(a,i-1,1,t/2,r),z1(a,i,1,t/2,r),z1(a,i,-1,t/2,r)],n)})}function V1(e,t,n){e.at(0,0,0,{scale:n},()=>e.merged(()=>{e.prism([[-.11,.07],[.11,.07],[.08,-.15],[0,-.22],[-.08,-.15]],0,.03,t);for(let n of[-1,1]){let r=[[.09,.06],[.2,.05],[.3,.24],[.18,.15],[.09,.13]].map(([e,t])=>[e*n,t]);e.prism(n>0?r:r.reverse(),0,.03,t);let i=[[.1,.04],[.2,-.02],[.1,-.05]].map(([e,t])=>[e*n,t]);e.prism(n>0?i.reverse():i,0,.03,t)}}))}function H1(e,t,n=.6){e.box(0,n/2+.04,0,.44,n,.26,t);for(let t of[-.12,.12])e.box(t,n/2+.04,.135,.04,n*.9,.015,E1);e.box(0,n+.1,0,.18,.1,.04,T1)}var U1=[[O1,A1],[j1,E1],[N1,A1],[8015812,E1]];function W1(e,t,n){let[r,i]=U1[n%U1.length];e.at(t.x+Math.sin(t.yaw)*.6,0,t.z+Math.cos(t.yaw)*.6,{yaw:t.yaw},()=>{e.prism([[-.8,0],[.8,0],[.92,.16],[.92,.98],[-.92,.98],[-.92,.16]],-.32,.62,r),e.prism([[-.98,.98],[.98,.98],[1.06,1.1],[-1.06,1.1]],-.4,.8,E1),e.box(0,.86,.31,1.84,.06,.02,i),e.at(-.3,.5,.3,{},()=>V1(e,i,1.15)),e.box(.52,.52,.31,.5,.36,.02,T1);for(let t=0;t<3;t++)e.box(.52,.62-t*.1,.325,.36,.035,.01,t?E1:i,.4);let t=n%2?-1:1;e.box(t*1.32,.09,.02,.66,.18,.7,0xb9c4ea),e.box(t*1.32,.19,.02,.6,.03,.64,T1),e.at(t*1.32,.2,.04,{yaw:t*.2},()=>H1(e,[M1,A1,j1,k1][n%4],.62)),e.box(t*1.02,.7,.3,.26,.16,.05,T1),e.box(t*1.02,.7,.33,.2,.08,.01,8257456,1)})}var G1=[`BULL AIR`,`BEAR JET`,`ECONOMY`,`ECONOMY, BUT WORSE`];function K1(e,t){e.at(-8.6+.05,0,-7,{yaw:Math.PI/2},()=>{e.box(0,1.75,.06,27,3.5,.12,j1);for(let t=0;t<9;t++)e.box(-12+t*3,1.75,.14,.12,3.5,.06,1870468);e.box(0,.32,.72,27,.64,.7,0xb9c4ea),e.box(0,.66,.72,27,.05,.56,T1),e.box(0,.7,.36,27,.1,.06,A1),e.box(0,2.74,.4,27,.78,.5,T1),e.box(0,2.3,.42,27,.07,.62,A1)});for(let[n,r]of G1.entries()){let i=2.9000000000000004-n*6.6;e.sign(r,-7.829999999999999,2.74,i,5,.52,T1,U1[n][1],Math.PI/2,.85),e.at(-6.449999999999999,0,i,{yaw:Math.PI/2},()=>{e.prism([[-1.5,0],[1.5,0],[1.6,.14],[1.6,.96],[-1.6,.96],[-1.6,.14]],-.3,.6,U1[n][0]),e.box(0,1,0,3.4,.09,.8,E1),e.at(0,.5,.3,{},()=>V1(e,U1[n][1],1.4)),e.box(.9,1.24,-.1,.5,.34,.05,T1)});let a=th(n%2?q.waiter:q.vp,n===3?e0:$1);a.position.set(-7.099999999999999,0,i),a.rotation.y=Math.PI/2,t.add(a)}}var q1=class{bags=new hi;z;pitch=9;constructor(e,t,n,r){this.z=n,this.bags.add(Q(e=>{let n=e;for(let i=-r/2;i<r/2-this.pitch;i+=this.pitch)for(let r=0;r<6;r++)e.at(t,.69,i+r*1.5,{yaw:Math.PI/2+(r%3-1)*.3},()=>H1(n,[M1,A1,N1,k1,0x9c6bd6,j1][r],.34+r%3*.12))})),e.add(this.bags)}animate(e){this.bags.position.z=this.z+(Z.matches?0:e*.7%this.pitch)}},J1=[`ZURICH`,`SINGAPORE`,`THE OFFSITE`,`LONDON`,`THE CLIENT`,`BED`,`CAYMAN, BRIEFLY`,`DAVOS`,`HOME`],Y1=[`DELAYED`,`V3 PENDING`,`BOARDING`,`REPRICED`,`CANCELLED`,`ON A CALL`,`GATE F87`,`GATE F87`],X1=class{ctx;texture;flips=0;constructor(e,t,n,r,i){let a;this.texture=Xh(1024,460,e=>{a=e}),this.ctx=a,this.ctx.fillStyle=`#141d44`,this.ctx.fillRect(0,0,1024,460),this.ctx.fillStyle=`#ffc338`,this.ctx.font=`58px Anton, sans-serif`,this.ctx.fillText(`DEPARTURES`,28,66),this.ctx.fillStyle=`#8fd8ff`,this.ctx.fillText(`06:10`,884,66);for(let e=0;e<7;e++)this.line(e,e,e);this.texture.needsUpdate=!0,e.panel(this.texture,t,n,r,6.4,2.86,i,.7),e.at(t,n,r,{yaw:i},()=>{e.box(0,0,-.16,6.8,3.2,.28,T1);for(let t of[-1,1])e.box(t*3.45,0,-.12,.12,3.3,.4,A1);for(let t of[-2.6,2.6])e.box(t,2.9,-.16,.04,2.8,.04,T1)})}animate(e){let t=Math.floor(e/.8);t===this.flips||Z.matches||(this.flips=t,this.line(t*3%7,t*5+3,t*7+1),this.texture.needsUpdate=!0)}line(e,t,n){let{ctx:r}=this,i=90+e*52;r.fillStyle=e%2?`#1d2a60`:`#243370`,r.fillRect(20,i,984,46),r.font=`40px Anton, sans-serif`,r.fillStyle=`#fff3dc`,r.fillText(`BB ${101+e*113}`,36,i+38),r.fillText(J1[t%J1.length],220,i+38,380);let a=Y1[n%Y1.length];r.fillStyle=a===`BOARDING`?`#7dffb0`:a.startsWith(`GATE`)?`#8fd8ff`:`#ff8a94`,r.fillText(a,640,i+38,340),r.fillStyle=`#141d4466`,r.fillRect(20,i+22,984,2)}};function Z1(){return Q(e=>{e.merged(()=>{e.at(0,0,0,{roll:-Math.PI/2},()=>e.cylinder(0,0,0,.62,.62,4.6,D1,18)),e.at(3,-.03,0,{roll:-Math.PI/2},()=>e.cylinder(0,0,0,.62,.2,1.4,D1,18)),e.at(-3.3,.1,0,{roll:-Math.PI/2},()=>e.cylinder(0,0,0,.14,.62,2,D1,18))}),e.at(3.76,-.03,0,{roll:-Math.PI/2},()=>e.cylinder(0,0,0,.2,.06,.14,O1,12)),e.box(-.3,.06,0,6,.16,1.25,O1),e.at(2.6,.36,0,{roll:-.3},()=>e.box(0,0,0,.44,.24,.7,T1));for(let t=0;t<9;t++)for(let n of[-1,1])e.box(1.7-t*.46,.22,n*.6,.18,.16,.06,T1);for(let t of[-1,1]){e.at(.5,-.3,t*2.7,{yaw:t*.1},()=>e.box(0,0,0,1.3,.12,4.4,E1));for(let n of[1.5,3]){e.at(1.3,-.34,t*n,{roll:-Math.PI/2},()=>{e.cylinder(0,0,0,.26,.2,1,O1,12),e.cylinder(0,.56,0,.1,.03,.16,A1,8)});for(let r of[0,1.05,2.1])e.at(1.86,-.34,t*n,{pitch:r+n},()=>e.box(0,0,0,.03,1.2,.1,T1))}}e.box(-3.8,.3,0,.8,.08,3,E1);for(let t of[-1.4,0,1.4])e.prism([[-4.3,.2],[-3.5,.2],[-3.8,1.1],[-4.3,1.1]],t-.05,.1,O1)})}function Q1(e,t){e.cylinder(0,1.7,0,.7,.52,3.4,D1,16),e.cylinder(0,4.3,0,.52,1.5,1.8,D1,16),e.cylinder(0,5.6,0,1.5,2.4,.8,D1,16),e.cylinder(0,.2,0,.84,.78,.4,t,16),e.cylinder(0,1.36,0,.66,.64,.1,t,16)}var $1={expression:`tired`,pose:{chestPitch:.16,headPitch:.12,leftX:.14,leftY:-.34,leftZ:.34,rightX:-.14,rightY:-.3,rightZ:.34,leftTwist:1,rightTwist:1}},e0={expression:`smug`,pose:{leftX:.44,leftY:-.12,leftZ:.2,rightX:-.44,rightY:-.12,rightZ:.2,leftGrip:0,rightGrip:0,headRoll:.2,leftTwist:-1,rightTwist:-1}},t0={expression:`out`,feet:{spread:.14,forward:.5,height:0},pose:{hipY:-.5,chestPitch:.7,headPitch:.7,headRoll:.4,leftX:.2,leftY:-.1,leftZ:.4,rightX:-.2,rightY:-.1,rightZ:.4}},n0={expression:`worried`,pose:{chestPitch:.12,leftX:.2,leftY:.02,leftZ:.46,rightX:-.2,rightY:.02,rightZ:.46,leftGrip:0,rightGrip:0}},r0={expression:`angry`,pose:{headPitch:.34,headYaw:.2,leftX:.12,leftY:-.04,leftZ:.34,leftElbow:.9,rightX:-.34,rightY:-.36,rightZ:-.04}},i0={expression:`shocked`,feet:{spread:.12,forward:.3,height:0},pose:{chestPitch:.24,hipY:-.05,leftX:.3,leftY:.3,leftZ:.1,rightX:-.3,rightY:.36,rightZ:.12,leftGrip:0,rightGrip:0}};function a0(e){for(let[t,n,r,i,a]of[[q.traveller,n0,-5.5,3,-Math.PI/2],[q.oliver,r0,-4.6,-7.2,-1.2],[q.traveller,t0,6.7,-5.4,-1.4],[q.consultant,i0,6.4,-18.4,-.4],[q.director,r0,-5.2,-15.4,.6],[q.traveller,i0,-4.4,-34.4,.9],[q.ceo,e0,6.6,-26,-1.6],[q.waiter,n0,4.6,-47.4,-.5],[q.vp,t0,-6.4,-45,1.2]]){let o=th(t,n);o.position.set(r,0,i),o.rotation.y=a,e.add(o)}}function o0(e){return Array.from({length:17},(t,n)=>{let r=-.38+n/16*(Math.PI+.76);return[Math.cos(r)*e,1.7+Math.sin(r)*e*.94]})}function s0(e){let t=C1,n=[[9,0],[9,7.8999999999999995],[-9,7.8999999999999995],[-9,0]],r=o0(2.5),i=r.length>>1;e.merged(()=>{e.prism([[r[0][0],0],n[0],n[1],[0,7.8999999999999995],...r.slice(0,i+1).reverse()],-51.3,.3,E1),e.prism([n[3],[r[16][0],0],...r.slice(i).reverse(),[0,7.8999999999999995],n[2]],-51.3,.3,E1)});for(let n=1;n<r.length;n++){let i=o0(2.86);e.prism([r[n-1],i[n-1],i[n],r[n]],t,.12,n%2?O1:A1)}for(let t=0;t<9;t++){let n=-51.3-t*1.5,r=o0(2.5);for(let i=1;i<r.length;i++){let[a,o]=r[i-1],[s,c]=r[i];e.polygon([[a,o,n-1.5],[a,o,n],[s,c,n],[s,c,n-1.5]],t%2?0xfff6ec:0xf0e4f6)}e.box(0,3.9,n-.75,.5,.08,1,0xfff3d0,1)}e.mat(0,.012,-57.6,4.6,13.4,O1),e.polygon([[-2.6,0,-64.8],[2.6,0,-64.8],[2.6,4.2,-64.8],[-2.6,4.2,-64.8]],0xffd890,.86),e.sign(`GATES F1–F87 · 40 MIN WALK`,0,5.2,-50.9,7,.74,T1,A1,0,.8),e.box(0,5.2,-50.97,7.4,1,.1,T1);for(let t of[-1,1])e.at(t*5.6,0,-49.4,{yaw:-t*.5},()=>{for(let t=0;t<4;t++)e.box(-1.05+t*.7,.4,0,.62,.14,.6,O1),e.at(-1.05+t*.7,.76,-.3,{pitch:-.16},()=>e.box(0,0,0,.62,.66,.1,O1));e.box(0,.2,0,2.9,.2,.12,T1)}),e.at(t*3.5,0,-50,{scale:1.4},()=>yh(e))}function c0(e){for(let[t,[n,r]]of[[`NEW YORK`,6.2],[`LONDON`,11.2],[`CLIENT`,11.9],[`YOU`,3]].entries()){let i=3.4-t*2.1;e.at(-7.88,4.24,i,{yaw:Math.PI/2},()=>{e.at(0,0,0,{pitch:Math.PI/2},()=>{e.cylinder(0,0,0,.52,.52,.1,T1,20),e.cylinder(0,.06,0,.44,.44,.04,E1,20,.4)}),e.at(0,0,.1,{roll:-r*.52},()=>e.box(0,.12,0,.05,.26,.02,T1)),e.at(0,0,.11,{roll:-(r%1)*6.28},()=>e.box(0,.16,0,.035,.36,.02,k1))}),e.sign(n,-8.6+.74,3.5,i,1.1,.22,0xf3eafa,T1,Math.PI/2,.2)}}function l0(e,t,n){Ph(F1,e,y1,b1,n)}function u0(e,t){let n=Lh(t,l0,()=>0),r=t.encounters.map(({at:e})=>{let t={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:b1};return l0(e,0,t),t}),i=new jh(e),a=-21.5;i.mat(0,0,a,18.2,59,0xfbe9da);for(let e=S1;e>C1;e-=4)i.mat(0,.002,e,x1*2,.07,0xe6c3b0);for(let e=-8;e<9;e+=4)i.mat(e,.002,a,.07,59,0xe6c3b0);B1(i,3.9,A1,.006),B1(i,3.6,O1,.01),L1(i),R1(e,i),K1(i,e),c0(i),s0(i),i.box(0,w1/2,8.1,17.8,8.3,.2,E1);let o=new q1(e,-8.6+.78,-7,32),s=new X1(i,-4.4,4,-31.4,.34),c=0;for(let[a,o]of n.entries())for(let[n,s]of o.entries())if(s.stance===`desk`){let t=c%2?.5:-.5;W1(i,s,c++),X(e,`monitorBack`,s.x+Math.sin(s.yaw)*.52+Math.cos(s.yaw)*t,1.1,s.z+Math.cos(s.yaw)*.52-Math.sin(s.yaw)*t,s.yaw)}else if(s.stance!==`open`){let e=s.stance===`left`?-1:1,{x:o,z:c}=Ih(r[a],s.right+e*1.2*Mh(),t.encounters[a].posts[n][1]-.5);i.at(o,0,c,{},()=>Q1(i,n?j1:O1))}for(let[e,t]of[[-6.4,-19.6],[-6.2,-24.6]])i.at(e,0,t,{yaw:Math.PI/2},()=>{i.box(0,.5,0,3.4,1,1.1,0xb9c4ea),i.box(0,1.3,0,1.5,1,1.3,j1),i.box(0,1.3,.66,.8,.5,.04,T1),i.box(0,.98,.62,3.4,.06,.06,A1),i.at(-1.1,1,0,{yaw:.3},()=>H1(i,M1)),i.at(1.2,1,0,{yaw:-.4},()=>H1(i,A1,.44))});for(let e of[-1.6,.6,2.8]){let{x:t,z:n}=Ih(r[3],e,9.6);i.at(t,0,n,{yaw:r[3].yaw},()=>{for(let e of[-1,1])i.box(e*.6,1.2,0,.24,2.4,.7,D1);i.box(0,2.45,0,1.5,.3,.7,j1);for(let t of[-1,1])i.box(t*.6,1.4,.36,.08,1.4,.02,e>0?8257456:k1,1)})}let l=Ih(r[3],.6,9.8);i.sign(`LAPTOPS OUT. KEEP TYPING.`,l.x,3.24,l.z+.1,5.2,.5,T1,A1,r[3].yaw,.8),i.at(l.x,3.24,l.z,{yaw:r[3].yaw},()=>i.box(0,0,0,5.5,.72,.12,T1));for(let[e,t,n]of[[6.9,-3],[6.8,-9.2],[-6.6,-13],[6.8,-23.4],[-6.8,-38.6],[6.6,-40]].map(([e,t],n)=>[e,t,n]))i.at(e,0,t,{yaw:n},()=>{H1(i,[M1,j1,N1,A1,k1,0x9c6bd6][n%6],.7),i.at(.5,0,.14,{yaw:.5},()=>H1(i,[A1,k1,M1,j1][n%4],.46))});for(let[t,n]of[[7.4,1.6],[7.4,-13.6],[-7.2,-29.4],[7.2,-33.6]])X(e,`plant`,t,0,n,0,1.6);for(let[e,t]of[[-3.6,2.6],[-3.6,.9]])i.at(e,0,t,{},()=>{i.cylinder(0,.5,0,.04,.04,1,A1,8),i.cylinder(0,.03,0,.2,.16,.06,A1,12),i.cylinder(0,1.03,0,.06,.06,.08,T1,8)});i.box(-3.6,.92,1.75,.03,.08,1.7,O1),a0(e),i.dress();let u=Z1();u.position.set(.2,5.75,-46.8),u.rotation.set(.12,.5,.1),e.add(u);let d=new Map([[1,new zh(Wh(),r[1],5.4,.8)],[4,new zh(Wh(),r[4],5.6,.8,0,-1)]]);for(let t of d.values())e.add(t.object);let f=L_(e,t,l0,()=>6.1);return e.background=new U(6000616),e.fog=new Ci(0xf4d8c8,30,110),{lighting:P1,view:l0,floor:()=>0,place(e,t,r,i){Object.assign(i,n[e][t])},animate(e,t){o.animate(t),s.animate(t);for(let t of f)t.animate(e)},piece:e=>d.get(e)}}var d0=0xfff3dc,f0=0xffc338,p0=0xd3daf4,m0=0xf5384f,h0=9062954;function g0(e,t){e.cylinder(0,.012,0,t*1.18,t*1.18,.024,p0,16),e.merged(()=>{e.cylinder(0,t*.3,0,t,t*.9,t*.52,p0,16),e.cylinder(0,t*.68,0,t*.9,t*.52,t*.26,p0,16),e.cylinder(0,t*.86,0,t*.52,.02,t*.12,p0,16)}),e.cylinder(0,t*.99,0,t*.1,t*.13,t*.16,f0,8)}function _0(e,t,n=d0){e.cylinder(0,.11,0,.042,.042,.22,t,9),e.cylinder(0,.25,0,.042,.016,.07,t,9),e.cylinder(0,.32,0,.016,.016,.09,t,7),e.box(0,.11,.038,.055,.1,.012,n)}function v0(e,t=.16){e.cylinder(0,.012,0,.06,.05,.024,f0,10),e.cylinder(0,.02+t/2,0,.022,.022,t,d0,8),e.cylinder(0,.05+t,0,.018,.002,.06,0xffd05a,6,1)}function y0(e,t){e.cylinder(0,.008,0,.15,.17,.016,d0,16),e.cylinder(0,.02,0,.1,.1,.01,0xe8dcf2,14),e.cylinder(0,.04,0,.05,.03,.04,t,7)}function b0(e,t){e.box(0,.45,0,.46,.08,.44,t),e.at(0,.78,-.22,{pitch:-.1},()=>{e.prism([[-.22,-.3],[.22,-.3],[.24,.2],[.12,.34],[-.12,.34],[-.24,.2]],-.03,.06,t),e.prism([[-.14,-.2],[.14,-.2],[.15,.14],[.08,.22],[-.08,.22],[-.15,.14]],.031,.012,f0)});for(let t of[-.19,.19])for(let n of[-.18,.18])e.box(t,.21,n,.04,.42,.04,h0)}function x0(e,t,n,r,i){e.cylinder(0,.38,0,t*1.06,t*.96,.74,n,14),e.cylinder(0,.1,0,t*1.09,t*1.07,.07,r,14),e.cylinder(0,.77,0,t,t,.035,d0,20),e.at(0,.79,0,{},()=>v0(e,.2));for(let n=0;n<3;n++){let r=i+n*2.1;e.at(Math.sin(r)*t*.6,.79,Math.cos(r)*t*.6,{},()=>{(n+i)%2?g0(e,.17):y0(e,[m0,5750906,0xe2a45a][n])})}e.at(Math.sin(i+1)*t*.4,.79,Math.cos(i+1)*t*.4,{},()=>_0(e,i%2?3115612:0xb5342f))}function S0(e,t,n,r){e.at(0,.66,0,{pitch:Math.PI/2},()=>{e.cylinder(0,0,0,.76,.76,.07,n,22),e.cylinder(0,.04,0,.69,.69,.02,t,22);for(let t=0;t<3;t++){let n=r*1.7+t*2.2;e.at(Math.sin(n)*.38,.05,Math.cos(n)*.36,{yaw:n},()=>y0(e,[m0,5750906,f0][(t+r)%3]))}}),e.at(.1-r%2*.3,.52,.09,{roll:.5+r},()=>{e.box(0,0,0,.022,.24,.012,p0),e.box(0,.15,0,.05,.09,.012,p0)}),e.at(0,.66,-.05,{pitch:Math.PI/2},()=>e.cylinder(0,-.34,0,.06,.05,.62,h0,9));for(let t of[-1,1])e.at(t*.3,.2,-.66,{yaw:t*.5},()=>e.box(0,0,0,.5,.06,.07,h0));e.prism([[-.52,.94],[-.3,.74],[-.16,.92],[.02,.68],[.2,.9],[.38,.8],[.56,.96],[.4,1.36],[0,1.48],[-.4,1.36]],.055,.03,r%2?m0:d0)}function C0(e,t,n,r){let i=t/2;e.prism([[-i,0],[i,0],[i,.92],[i-.2,1.14],[-i+.2,1.14],[-i,.92]],-.1,.24,n),e.prism([[-i+.08,.24],[i-.08,.24],[i-.08,.88],[i-.24,1.05],[-i+.24,1.05],[-i+.08,.88]],.141,.02,r),e.prism([[-i+.13,.29],[i-.13,.29],[i-.13,.86],[i-.27,1],[-i+.27,1],[-i+.13,.86]],.15,.03,n);let a=Math.round(t/.3);for(let t=0;t<2;t++)for(let n=0;n<a;n++){let o=(n-(a-1)/2+t%2*.5)*.27;Math.abs(o)<i-.24&&e.at(o,.5+t*.27,.18,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.02,.02,.016,r,7))}e.box(0,.08,.03,t+.06,.16,.3,4008540),e.box(0,.42,-.42,t-.1,.14,.6,n);for(let t of[-1,1])e.at(t*(i-.14),1.13,.02,{},()=>{e.cylinder(0,.05,0,.05,.03,.1,r,8),e.cylinder(0,.18,0,.1,.07,.14,0xffe9b0,10,.95)})}var w0=[[-.05,0],[.05,0],[.15,.12],[.17,.28],[.1,.42],[.13,.6],[.02,.84],[-.04,.58],[-.12,.44],[-.17,.26],[-.14,.1]],T0={expression:`shocked`,feet:{spread:.2,forward:.06,height:0},pose:{chestPitch:-.1,chestYaw:.1,leftX:.3,leftY:-.26,leftZ:.16,rightX:-.12,rightY:.02,rightZ:.6,rightTwist:1,headPitch:-.08}},E0=.8,D0=class{at;group=new hi;tongues;constructor(e,t,n,r){this.at=t;let{x:i,z:a}=Ih(n,r*1.25,.7);this.group.position.set(i,0,a),this.group.rotation.y=n.yaw-r*Math.PI/2;let o=th(q.waiter,T0),s=Q(e=>{e.cylinder(0,0,.16,.2,.25,.09,4016768,14),e.at(0,.01,-.2,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.025,.03,.5,h0,8))});s.position.set(-.1,1.5,.78),this.tongues=[[0xff6a3a,1.5],[0xffa62b,1.05],[0xffe27a,.62]].map(([e,t],n)=>{let r=Q(n=>{for(let r of[0,1.2])n.at(0,0,0,{yaw:r,scale:t},()=>n.prism(w0,-.03,.06,e,1))});return r.position.set(-.1,1.54,.94+n*.01),r}),this.group.add(o,s,...this.tongues),this.group.userData.ghost=!0,e.add(this.group)}animate(e,t){let n=this.at-e,r=Math.max(0,1-Math.abs(n-.1)/E0),i=+!Z.matches;for(let[e,n]of this.tongues.entries()){let a=Math.sin(t*(11+e*3)+e)*.12*i;n.scale.set(.34+r*.9+a*.3,.3+r*1.05+a,.34+r*.9),n.rotation.y=t*(1.4+e*.6)*i}}};function O0(e,t,n){return(t.hazards??[]).map((t,r)=>{let i={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:50};return n(t,0,i),new D0(e,t,i,r%2?-1:1)})}var k0=1.6,A0=58,j0=6.2,M0=-28,N0=4.5,P0=4,F0=2895724,I0=0xa8559a,L0=0xfff0d6,R0=0xffc338,z0=0xe0529c,B0=3133632,V0=0xf5384f,H0=8208432,U0={sun:[.2,.93,.32],sunColor:0xffd9b0,sunStrength:1.16,skyShade:9472210,groundShade:9726132,rim:8384740,shafts:.2,ceiling:4.1,bloom:.42,saturation:1.1,shadowReach:12,lamps:[[4.4,2.2,-15.4,4.4],[0,2.4,-26,5]]},W0=[{at:0,x:.3,z:4.4,yaw:.1},{at:2,x:1,z:0,yaw:.74,pitch:.01},{at:3.5,x:2.3,z:-2.6,yaw:.46},{at:5.2,x:1.8,z:-5.6,yaw:.16},{at:7.4,x:.1,z:-7.9,yaw:-.2},{at:9.6,x:-1.1,z:-9.6,yaw:-.76,pitch:.01},{at:13,x:-1.6,z:-14.6,yaw:-.26},{at:15,x:-.9,z:-17,yaw:0},{at:17.4,x:0,z:-19,yaw:0},{at:20,x:0,z:-21.4,yaw:0}],G0=10,K0=-6.6;function q0(){return Xh(1280,440,e=>{let t=e.createLinearGradient(0,0,0,440);for(let[e,n]of[[0,`#8ff5e6`],[.4,`#33c3d8`],[1,`#2a62c4`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,1280,440),e.fillStyle=`#eafff64a`;for(let t=0;t<9;t++)e.beginPath(),e.moveTo(60+t*150,0),e.lineTo(130+t*150,0),e.lineTo(20+t*150,440),e.lineTo(-90+t*150,440),e.fill();for(let t=0;t<22;t++){let n=t*62+t*37%30,r=60+t*53%130;e.fillStyle=[`#ff7d8f`,`#ffb35c`,`#9c5fd0`,`#2f8fa8`][t%4],e.beginPath(),e.moveTo(n-26,440),e.bezierCurveTo(n-50,440-r*.6,n-8,440-r*.7,n,440-r),e.bezierCurveTo(n+14,440-r*.7,n+44,440-r*.5,n+28,440),e.fill()}e.fillStyle=`#ffe2a6`,e.beginPath(),e.moveTo(0,440);for(let t=0;t<=1280;t+=80)e.quadraticCurveTo(t-40,396+t*3%22,t,412);e.lineTo(1280,440),e.fill()})}function J0(){return Q(e=>{e.prism([[-1.5,.1],[-1.2,-.12],[-.4,-.36],[.7,-.3],[1.3,0],[.9,.22],[.2,.4],[-.8,.24],[-1.2,.16]],-.03,.06,7309016,.55),e.prism([[-.3,-.35],[.7,-.3],[1.25,-.02],[.4,-.14]],.031,.01,0xf4f1ff,.7),e.prism([[-.05,.36],[.35,.34],[-.12,.8]],-.03,.06,7309016,.55),e.prism([[-1.42,.06],[-1.2,.08],[-1.72,.62]],-.03,.06,7309016,.55),e.prism([[-1.42,.04],[-1.72,-.34],[-1.2,.02]],-.03,.06,7309016,.55),e.prism([[.1,-.3],[.42,-.3],[-.1,-.72]],.02,.05,5796036,.55),e.box(.92,.1,.045,.09,.09,.02,F0),e.box(.92,.17,.05,.2,.035,.02,F0),e.prism([[.62,-.3],[.76,-.3],[.8,-.62],[.69,-.76],[.58,-.62]],.05,.03,V0,.6);for(let t=0;t<4;t++)e.prism([[.86+t*.09,-.06],[.94+t*.09,-.06],[.9+t*.09,-.13]],.05,.015,L0,.9)})}var Y0=[0xffc338,0xff7d5c,0xf4f1ff,0xe0529c],X0=class{shark=J0();school;tank=new hi;constructor(e,t){this.tank.position.set(-6.08,2.15,K0),this.tank.rotation.y=Math.PI/2,this.school=Array.from({length:12},(e,t)=>Q(e=>{e.prism([[-.16,0],[-.02,-.1],[.14,-.02],[.16,.02],[-.02,.11]],-.01,.02,Y0[t%4],.7),e.prism([[-.14,0],[-.27,-.09],[-.27,.09]],-.01,.02,Y0[t%4],.7),e.box(.08,.025,.012,.025,.025,.008,F0)})),this.tank.add(this.shark,...this.school),this.tank.traverse(e=>e.layers.set(2)),e.add(this.tank),t.panel(q0(),-6.16,2.15,K0,G0,3.3,Math.PI/2,.88),t.at(-6.2+.1,0,K0,{yaw:Math.PI/2},()=>{t.box(0,.25,.1,10.5,.5,.5,F0),t.box(0,.52,.16,10.6,.08,.62,R0),t.box(0,3.98,.1,10.5,.4,.5,F0),t.box(0,3.78,.16,10.6,.06,.62,R0);for(let e of[-1,1])t.box(e*5.12,2.1,.1,.26,3.5,.5,F0);for(let e of[-10/6,G0/6])t.box(e,2.1,.3,.1,3.3,.06,F0)}),t.sign(`PLEASE DO NOT FEED THE LENDERS`,-5.8,4,K0,4.6,.28,F0,R0,Math.PI/2,.8),this.animate(0)}animate(e){let t=Z.matches?3:e,n=t*.16,r=Math.cos(n)>=0?1:-1;this.shark.position.set(Math.sin(n)*3.4,.42+Math.sin(t*.9)*.12,.14),this.shark.scale.set(r,1+Math.sin(t*4)*.02,1);for(let[e,n]of this.school.entries()){let r=t*(.22+e%4*.05)+e*1.9;n.position.set(Math.sin(r)*4.5,-1.05+e*.37%1*2.3+Math.sin(t*1.7+e)*.08,.1+e%3*.02),n.scale.set(Math.cos(r)>=0?1:-1,1,1)}}};function Z0(e,t){let n=new ws([[-12,-12],[12,-12],[12,36],[-12,36]].map(([e,t])=>new z(e,t))),[r,i,a]=U0.sun;for(let{x:e,z:o,radius:s}of t){let t=new Cs;t.absarc(e+r/i*P0,-(o+a/i*P0),s,0,Math.PI*2,!0),n.holes.push(t)}let o=new Va(new uc(n,24),new yp);o.rotation.x=-Math.PI/2,o.position.y=P0,o.layers.set(3),e.add(o)}var Q0=[[`AIR`,`£85`],[`FOAM OF SYNERGY`,`£110`],[`A SINGLE PEA`,`£95`],[`REGRET, ON ICE`,`£140`],[`DECONSTRUCTED BILL`,`£900`],[`SMOKE`,`£70`],[`GARNISH ONLY`,`£65`],[`LEFTOVERS, 2008`,`£320`]];function $0(e,t,n){let[r,i]=Q0[n%Q0.length],a=[z0,B0,R0][n%3],o=t.x+Math.sin(t.yaw)*.58,s=t.z+Math.cos(t.yaw)*.58;e.at(o,0,s,{yaw:t.yaw},()=>{e.prism([[-.62,.1],[.62,.1],[.8,.94],[.8,1.06],[-.8,1.06],[-.8,.94]],-.28,.56,0xf0dcd0),e.box(0,.05,0,1.18,.1,.5,a,.9),e.box(0,1.08,0,1.64,.05,.62,F0),e.box(0,.62,.29,.86,.36,.02,F0),e.box(0,.4,.29,1.1,.02,.02,a,.6),e.cylinder(-.46,1.12,.02,.22,.24,.03,0xf4f1ff,18),e.cylinder(-.46,1.16,.02,.035,.02,.05,[5750906,z0,R0][n%3],7),e.at(.42,1.1,.02,{yaw:-.2},()=>e.prism([[-.16,0],[.16,0],[.12,.24],[-.12,.24]],-.01,.02,a))}),e.sign(`${r} ${i}`,o+Math.sin(t.yaw)*.305,.66,s+Math.cos(t.yaw)*.305,.8,.16,F0,R0,t.yaw,.7)}function ev(){return Xh(512,720,e=>{e.fillStyle=`#232f70`,e.fillRect(0,0,512,720),e.fillStyle=`#ffc338`,e.textAlign=`center`,e.font=`70px Anton, sans-serif`,e.fillText(`19 COURSES`,256,96),e.fillRect(60,122,392,6);for(let[t,[n,r]]of Q0.entries())e.fillStyle=t%2?`#8ff5e6`:`#fff0d6`,e.font=`42px Anton, sans-serif`,e.textAlign=`left`,e.fillText(n,40,190+t*58,310),e.textAlign=`right`,e.fillText(r,472,190+t*58);e.fillStyle=`#ff7d8f`,e.textAlign=`center`,e.font=`36px Anton, sans-serif`,e.fillText(`SERVICE CHARGE: YES`,256,676)})}var tv={expression:`focus`,feet:{spread:.12,forward:0,height:0},pose:{chestPitch:-.12,leftX:.12,leftY:.4,leftZ:.4,rightX:-.3,rightY:-.1,rightZ:.34,rightGrip:1,headPitch:-.3}},nv={expression:`focus`,pose:{chestPitch:.5,headPitch:.3,leftX:.18,leftY:-.28,leftZ:.4,rightX:-.1,rightY:-.2,rightZ:.46,leftTwist:1,rightTwist:1,rightPoint:1}},rv={expression:`wince`,feet:{spread:.15,forward:.42,height:0},pose:{hipY:-.4,chestPitch:-.34,headPitch:-.4,headRoll:.3,leftX:.42,leftY:-.42,leftZ:-.06,rightX:-.18,rightY:.24,rightZ:.1,rightElbow:.8}},iv={expression:`worried`,feet:{spread:.13,forward:.4,height:0},pose:{hipY:-.4,chestPitch:.3,headPitch:.2,leftX:.2,leftY:-.18,leftZ:.42,rightX:-.12,rightY:-.02,rightZ:.38,rightGrip:.9}};function av(e,t){let n=-15.6;e.at(6.140000000000001,0,n,{yaw:-Math.PI/2},()=>{e.box(0,2.1,0,11,3.9,.1,0xff9a6a,.42);let t=.92;for(let n=0;n<4;n++)for(let r=0;r<12;r++){let i=(r-5.5)*t,a=.28+t*(n+.5);for(let n of[-1,1])e.at(i,a,.18,{roll:n*Math.PI/4},()=>e.box(0,0,0,.05,t*1.4,.22,H0))}for(let n=0;n<9;n++)for(let r=-6;r<=6;r++){let i=(r+n%2*.5)*t,a=.42+n*t/2;Math.abs(i)>5.2||a>3.9||e.at(i,a,.24,{pitch:Math.PI/2},()=>{e.cylinder(0,0,0,.1,.1,.16,[3115612,9056082,3115612,4020932][(r*3+n*5+40)%4],10),e.cylinder(0,.1,0,.045,.045,.06,[R0,V0,L0][(r+n+20)%3],8)})}for(let t of[-1,1])e.box(t*5.6,2.2,.2,.4,4.4,.5,F0);e.box(0,4.2,.2,11.6,.6,.5,F0),e.box(0,.14,.2,11.6,.28,.5,F0),e.box(0,3.88,.4,11,.06,.12,R0),e.at(2.9,0,.7,{pitch:-.14},()=>{for(let t of[-.24,.24])e.box(t,1.9,0,.06,3.8,.07,R0);for(let t=0;t<10;t++)e.box(0,.3+t*.37,0,.44,.045,.06,R0)})}),e.sign(`PAIRS WELL WITH ANOTHER BOTTLE`,5.87,4.2,n,5.6,.42,F0,R0,-Math.PI/2,.8);let r=th(q.waiter,tv);r.position.set(5.26,1.02,-12.7),r.rotation.y=Math.PI/2,t.add(r)}function ov(e,t){e.box(0,.5,-27.5,j0*2,1,.7,F0),e.box(0,1.03,-27.44,j0*2,.08,.9,L0),e.box(0,.86,-27.13,j0*2,.05,.03,R0),e.box(0,3.66,-27.7,j0*2,1.7,.5,I0),e.box(0,2.8,-27.5,j0*2,.1,.6,R0),e.box(0,1.9,-29.6,j0*2,2.2,.1,0xffdca0,.62);for(let t=0;t<9;t++)e.box(-5.5+t*1.36,1.86,-29.5,.06,1.7,.06,0xf0a860,.5);for(let t of[1.62,2.2]){e.box(0,t,-29.4,j0*2,.05,.3,0xc98a5a);for(let n=0;n<17;n++)e.cylinder(-5.4+n*.67,t+.13,-29.4,.13,.15,.2+n%3*.04,[0xe08a4c,0xd3daf4,0xe08a4c][n%3],10)}for(let t=0;t<7;t++){let n=-3.9+t*1.3;e.box(n,2.5,-27.4,.025,.5,.025,R0),e.cylinder(n,2.22,-27.4,.2,.06,.18,V0,12),e.cylinder(n,2.12,-27.4,.13,.13,.03,0xffe7a8,12,1),e.glow(n,2.05,-27.3,.7,.6,0xffa04a,.4)}e.sign(`NO SUBSTITUTIONS · NO WEEKENDS`,0,3.6,-27.43,7,.6,8010368,R0,0,.7);for(let[e,n]of[[-3.2,nv],[-.7,nv],[2.9,nv]]){let r=th(q.chef,n);r.position.set(e,.12,-28.35),t.add(r)}for(let[e,n]of[[-2.4,`cloche`],[-1.6,`cloche`],[.6,`cloche`],[1.5,`bottles`],[3.6,`cloche`],[4.4,`cloche`]])X(t,n,e,1.07,-27.38)}function sv(e){e.mat(0,0,-11,12.6,34,0xb092d0);for(let t=5;t>M0;t-=2)e.mat(0,.002,t,j0*2,.05,8677556);for(let t=-6;t<j0;t+=2)e.mat(t,.002,-11,.05,34,8677556);for(let t of[-1,1])e.box(t*6.3,N0/2,-11,.2,N0,34,I0),e.box(t*6.17,.1,-11,.08,.2,34,R0);e.box(0,N0/2,6.1,12.8,N0,.2,I0),e.box(0,4.6,-11,12.8,.2,34,7299764);for(let t=4.4;t>M0;t-=3.2)e.box(0,4.38,t,j0*2,.24,.16,F0);for(let t of[-3.1,0,3.1])e.box(t,4.24,-11,.12,.06,34,R0)}function cv(e,t,n){Ph(W0,e,k0,A0,n)}function lv(e,t){let n=Lh(t,cv,()=>0),r=new jh(e);sv(r);let i=new X0(e,r);av(r,e),ov(r,e),r.panel(ev(),-6.08,2.3,-16.6,1.9,2.7,Math.PI/2,.6),r.box(-6.15,2.3,-16.6,.08,2.86,2.06,R0),r.panel(ev(),6.08,2.3,-5,1.9,2.7,-Math.PI/2,.6),r.box(6.15,2.3,-5,.08,2.86,2.06,R0);let a=n.flat().map(({x:e,z:t,yaw:n})=>({x:e+Math.sin(n)*.3,z:t+Math.cos(n)*.3,radius:1.24})),o=[[4.4,2.2],[4.5,-1.6],[4.4,-6.8],[-4.6,-11.6],[-4.4,-15],[-4.5,-19.4],[4.4,-20.4],[-4.6,-23.6]];for(let[e,t]of o)a.push({x:e,z:t,radius:1.2});let s=a.filter((e,t)=>a.slice(0,t).every(t=>Math.hypot(t.x-e.x,t.z-e.z)>t.radius+e.radius+.02));Z0(e,s);for(let{x:e,z:t,radius:n}of s)r.cylinder(e,.004,t,n+.12,n+.12,.006,R0,28),r.cylinder(e,.007,t,n+.04,n+.04,.008,0xf0c4c8,28),r.glow(e,4.2,t,.9,.7,0xffe0a8,.35),r.cylinder(e,4.16,t,.17,.12,.26,F0,10),r.cylinder(e,4.02,t,.13,.13,.03,0xfff0c8,10,1);let c=0;for(let t of n)for(let n of t)n.stance===`desk`&&($0(r,n,c++),X(e,`cloche`,n.x+Math.sin(n.yaw)*.58,1.1,n.z+Math.cos(n.yaw)*.58,0,.95));for(let[e,[t,n]]of o.entries())r.at(t,0,n,{},()=>{x0(r,.74,e%2?z0:0xf4f1ff,e%2?R0:B0,e);for(let t of[e,e+2.7])r.at(Math.sin(t)*1.1,0,Math.cos(t)*1.1,{yaw:t+Math.PI},()=>b0(r,e%2?B0:z0))});for(let[t,n,r,i,a]of[[q.director,rv,4.4,-.4,Math.PI-.4],[q.ceo,iv,3.3,-6.4,1.7],[q.vp,iv,-3.5,-15.3,-1.4],[q.consultant,rv,-3.6,-19.9,-1.9]]){let o=th(t,n);o.position.set(r,0,i),o.rotation.y=a,e.add(o)}for(let[e,t]of[[5.6,3.6],[-5.6,.6],[5.5,-23.4],[-5.6,-13.2]])r.at(e,0,t,{scale:1.25},()=>yh(r,2335108));r.dress();let l=new Map([[1,new Hh(Yh(),uv(cv,t,1),6,1.3)]]);for(let t of l.values())e.add(t.object);let u=O0(e,t,cv);return e.background=new U(5917340),e.fog=new Ci(0x9a6cc0,18,62),{lighting:U0,view:cv,floor:()=>0,place(e,t,r,i){Object.assign(i,n[e][t])},animate(e,t){i.animate(t);for(let n of u)n.animate(e,t)},piece:e=>l.get(e)}}function uv(e,t,n){let r={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:A0};return e(t.encounters[n].at,0,r),r}var dv=1.62,fv=58,pv=-6.6,mv=6,hv=-32,gv=5.4,_v=3.8,vv=1845852,yv=0xfff0d6,bv=0xffc338,xv=0xf5384f,Sv=0xcc4466,Cv=2335108,wv=9062954,Tv=8075910,Ev={sun:[-.8,.4,.36],sunColor:0xffc6a0,sunStrength:1.2,skyShade:9211110,groundShade:0x9a62ae,rim:0xffa873,shafts:.12,ceiling:4.7,bloom:.44,saturation:1.18,shadowReach:12,lamps:[[0,3.6,-3,4.6],[0,3.6,-11,4.6],[5.6,2.4,-16,4.6],[0,3.6,-19,4.6],[0,3.2,-28,5.4]]},Dv=[{at:0,x:2.6,z:3.6,yaw:.2},{at:2,x:1.2,z:0,yaw:.62,pitch:.01},{at:3.5,x:2.5,z:-2.5,yaw:.4},{at:5.2,x:2.2,z:-5.6,yaw:.12},{at:7.6,x:.1,z:-8.5,yaw:-.1},{at:10,x:-1.7,z:-10.6,yaw:-.84},{at:13.5,x:-2,z:-15.6,yaw:-.3},{at:17,x:0,z:-19.4,yaw:0,pitch:.02},{at:20,x:0,z:-22.4,yaw:0}];function Ov(){return Xh(2048,768,e=>{let t=e.createLinearGradient(0,0,0,500);for(let[e,n]of[[0,`#4a4fc0`],[.35,`#a35ac0`],[.66,`#ff7d8f`],[.9,`#ffb86e`],[1,`#ffdf94`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,2048,768),Zh(e,1130,452,2100,26,`#ffd98a4a`),e.fillStyle=`#fff2c4`,e.beginPath(),e.arc(1130,452,104,0,7),e.fill(),e.fillStyle=`#ff9fa6`;for(let[t,n,r]of[[160,170,420],[620,110,300],[1360,150,480],[330,300,330],[1650,300,320]])e.beginPath(),e.moveTo(t,n),e.lineTo(t+r,n-16),e.lineTo(t+r*.72,n+18),e.lineTo(t+r*.2,n+22),e.fill();for(let[t,n]of[`#b35f9c`,`#7f4a9a`].entries()){e.fillStyle=n;for(let n=0;n<40;n++){let r=(n*73+t*37)%100;e.fillRect(n*54-20,454-t*-16-r*(1-t*.3),30+r*.36,200)}}e.beginPath();for(let[t,[n,r]]of[[1450,520],[1490,190],[1502,190],[1548,520]].entries())e[t?`lineTo`:`moveTo`](n,r);e.ellipse(1690,470,36,130,0,Math.PI,0),e.ellipse(1870,430,60,62,0,Math.PI,0),e.fill(),e.fillRect(1865,320,10,60),e.strokeStyle=`#6a3f92`,e.lineWidth=12,e.beginPath(),e.arc(520,330,150,0,7),e.stroke(),e.lineWidth=3;for(let t=0;t<14;t++){let n=t/14*Math.PI*2;e.beginPath(),e.moveTo(520,330),e.lineTo(520+Math.cos(n)*150,330+Math.sin(n)*150),e.stroke(),e.fillStyle=`#ffe08a`,e.beginPath(),e.arc(520+Math.cos(n)*158,330+Math.sin(n)*158,9,0,7),e.fill()}e.lineWidth=12,e.beginPath(),e.moveTo(440,510),e.lineTo(520,330),e.lineTo(600,510),e.stroke(),e.fillStyle=`#ffd98a`;for(let t=0;t<150;t++)e.fillRect(t*137%2048,430+t*53%70,7,10);e.fillStyle=`#7a5bc4`,e.fillRect(0,512,2048,256),e.fillStyle=`#ffb27fcc`;for(let t=0;t<26;t++)e.fillRect(980+t*61%90-t*3,520+t*9,220-t*37%120,4);e.fillStyle=`#ff9db066`;for(let t=0;t<60;t++)e.fillRect(t*211%2048,524+t*31%230,90+t*17%80,3)})}function kv(e){let t=new jh(e);t.at(-25,-9,-9.5,{yaw:.5},()=>{t.box(0,8,0,3.6,17,3.6,0xb0709a);for(let e of[-1.2,-.4,.4,1.2])t.box(e,8,1.82,.18,16,.08,9393546);t.box(0,17.6,0,4.2,3.8,4.2,0xc27fa2);for(let e of[0,Math.PI/2])t.at(0,17.6,0,{yaw:e},()=>{t.at(0,0,2.14,{pitch:Math.PI/2},()=>{t.cylinder(0,0,0,1.62,1.62,.12,bv,24),t.cylinder(0,.06,0,1.42,1.42,.06,0xfff3c8,24,.9)}),t.at(0,0,2.3,{roll:-.5},()=>t.box(0,.5,0,.14,1.1,.05,vv)),t.at(0,0,2.3,{roll:1.2},()=>t.box(0,.34,0,.16,.75,.05,vv))});t.box(0,19.8,0,4.5,.5,4.5,bv),t.cylinder(0,21.4,0,2.7,1.5,2.8,7162516,4),t.cylinder(0,24.6,0,1.5,.06,3.8,7162516,4),t.box(6.6,2.5,-.4,9.6,6,3.4,0xa3648f);for(let e=0;e<7;e++)t.cylinder(2.6+e*1.35,6.4,.9,.34,.05,2.2,9393546,5),t.box(2.6+e*1.35,3.2,1.34,.5,2.6,.06,0xffd98a,.75)}),t.finish(e).layers.set(2)}function Av(e){let t=_v/2,n=1.42,r=.5,i=Array.from({length:9},(e,t)=>{let r=Math.PI/2*(1-t/8);return[Math.cos(r)*n,3+Math.sin(r)*n]});e.merged(()=>{e.prism([[n,0],[t,0],[t,gv],[0,gv],...i],-.2,.4,Cv),e.prism([[-1.42,0],...i.map(([e,t])=>[-e,t]).reverse(),[0,gv],[-1.9,gv],[-1.9,0]],-.2,.4,Cv),e.box(0,r/2,0,n*2,r,.4,Cv)}),e.box(0,.53,.12,3.08,.08,.5,yv);for(let t=0;t<16;t++){let r=Math.PI*t/8/2,i=Math.PI*(t+1)/8/2,a=1.5699999999999998;e.prism([[Math.cos(r)*n,3+Math.sin(r)*n],[Math.cos(r)*a,3+Math.sin(r)*a],[Math.cos(i)*a,3+Math.sin(i)*a],[Math.cos(i)*n,3+Math.sin(i)*n]],.2,.07,bv)}for(let n of[-1,1]){e.box(n*1.4949999999999999,1.75,.235,.15,2.5,.07,bv),e.box(n*t,gv/2,.26,.5,gv,.16,yv),e.box(n*t,4.9,.3,.62,.3,.24,bv),e.box(n*t,.2,.3,.62,.4,.24,bv);for(let t=0;t<4;t++){let r=n*(1.4-t*.11);e.prism([[r-.06,.55],[r+.06,.55],[r+.06-n*0,1.7],[r+.07,3.5],[r-.07,3.5],[r-.06,1.7]],.26+t%2*.03,.07,t%2?xv:Sv)}e.box(n*1.24,1.72,.36,.46,.09,.06,bv)}for(let t of[-.47,.47])e.box(t,2.35,0,.05,3.7,.06,vv);for(let t of[1.3,2.15,3])e.box(0,t,0,n*2,t===3?.1:.05,.06,vv);for(let t of[-.7,0,.7])e.at(0,3,0,{roll:t},()=>e.box(0,.7,0,.05,1.4,.06,vv))}function jv(e,t){e.at(6.94,0,-16.4,{yaw:-Math.PI/2},()=>{e.box(0,2.1,-.02,9.6,4.2,.12,wv);for(let t of[-3.2,0,3.2]){e.box(t,2.3,.05,2.7,2.5,.04,0xffc98a,.55);for(let n=0;n<4;n++)if(e.box(t,1.14+n*.62,.2,2.7,.05,.32,bv),n!==3)for(let r=0;r<12;r++)e.at(t-1.2+r*.218,1.17+n*.62,.2,{scale:1+(r*5+n)%4*.12},()=>_0(e,[3115612,0xc23a3a,4027096,bv,0x9c4fc0][(r*3+n+t*2)%5|0]));e.at(t,3.62,.06,{},()=>e.prism([[-1.5,-.14],[1.5,-.14],[1.2,.34],[.4,.56],[-.4,.56],[-1.2,.34]],0,.12,bv))}for(let t of[-4.8,-1.6,1.6,4.8])e.box(t,2.1,.16,.3,4.2,.4,7025700);e.box(0,.55,1.36,9,1.1,.5,7025700),e.box(0,1.13,1.36,9.3,.08,.72,yv),e.box(0,.14,1.64,9,.07,.07,bv);for(let t=0;t<9;t++)e.box(-4+t,.6,1.62,.74,.7,.04,Cv);for(let t of[-3.4,-2.2,2.4,3.6])e.cylinder(t,.38,2.1,.04,.05,.74,bv,8),e.cylinder(t,.78,2.1,.21,.21,.1,xv,12),e.cylinder(t,.03,2.1,.2,.16,.05,bv,12)}),e.sign(`OPEN BAR · CLOSED BOOKS`,6.76,4.62,-16.4,5.6,.62,vv,bv,-Math.PI/2,.8);for(let[e,n]of[[-13.4,`glasses`],[-15,`lamp`],[-17.6,`glasses`],[-19.4,`vase`]])X(t,n,5.58,1.18,e)}var Mv={expression:`grin`,pose:{leftX:.12,leftY:.3,leftZ:.24,rightX:-.12,rightY:.42,rightZ:.24,leftElbow:.7,rightElbow:.7,chestRoll:.12}},Nv={expression:`shocked`,feet:{spread:.15,forward:.3,height:0},pose:{hipY:-.36,chestPitch:.2,leftX:.22,leftY:.22,leftZ:.14,rightX:-.22,rightY:.22,rightZ:.14,leftGrip:0,rightGrip:0,leftElbow:1,rightElbow:1}},Pv={expression:`out`,feet:{spread:.14,forward:.34,height:0},pose:{hipY:-.42,hipPitch:.1,chestPitch:.92,headPitch:1,headRoll:.5,leftX:.24,leftY:.04,leftZ:.36,rightX:-.24,rightY:.04,rightZ:.36,leftTwist:1,rightTwist:1}},Fv={expression:`smug`,feet:{spread:.12,forward:.4,height:0},pose:{hipY:-.38,chestPitch:.26,chestRoll:.1,headPitch:-.24,headRoll:-.14,leftX:.2,leftY:-.2,leftZ:.46,rightX:-.2,rightY:-.14,rightZ:.46,leftTwist:1,rightTwist:1,leftGrip:.1,rightGrip:.1}},Iv={expression:`grin`,pose:{rightX:-.3,rightY:.34,rightZ:.26,rightGrip:1,leftX:.3,leftY:-.36,leftZ:.12,chestRoll:-.06,headPitch:-.1}};function Lv(e){for(let[t,n,r,i,a]of[[q.waiter,Mv,6.05,-16.2,-Math.PI/2],[q.consultant,Nv,-5.3,-10.5,1.9],[q.director,Pv,-5.4,-17.2,1.3],[q.ceo,Iv,5.7,-5.6,-1.2],[q.oliver,Nv,5.4,-1.4,-1.7],[q.vp,Pv,5.6,-25.2,-1.5],[q.brad,Fv,1.35,-29.9,-1.45]]){let o=th(t,n);o.position.set(r,i===-29.9?.36:0,i),o.rotation.y=a,e.add(o)}}function Rv(e,t){e.box(0,.18,-29.6,8.4,.36,4.4,wv),e.box(0,.38,-29.6,8.5,.05,4.5,bv),e.box(0,.2,-27.36,8.4,.26,.04,Sv),e.at(-.4,.4,-30,{yaw:.12},()=>{e.prism([[-1.1,0],[1.05,0],[1.05,.5],[.5,1.2],[-.3,1.5],[-1.1,1.4]].map(([e,t])=>[e,t]),.62,.34,vv),e.at(0,1,0,{pitch:-Math.PI/2},()=>e.prism([[-1.1,-.3],[1.05,-.3],[1.05,.2],[.4,1.1],[-.4,1.35],[-1.1,1.25]],-.42,.4,vv)),e.at(-1.08,1,-.4,{roll:.95},()=>e.at(1,0,0,{pitch:-Math.PI/2},()=>e.prism([[-1,-.5],[1,-.5],[1,0],[.4,.8],[-.4,1],[-1,.9]],-.02,.05,2899840))),e.box(1.16,.72,.02,.3,.08,1.1,yv);for(let t=0;t<12;t++)t%7!=2&&e.box(1.12,.78,-.46+t*.085,.18,.05,.04,vv);for(let[t,n]of[[-.9,.2],[.9,.2],[-.6,-1]])e.cylinder(t,.3,n,.05,.08,.62,bv,8)}),e.at(0,3.3,-31.84,{},()=>{e.at(0,0,0,{pitch:Math.PI/2},()=>{e.cylinder(0,0,0,1.92,1.92,.1,bv,28),e.cylinder(0,.06,0,1.7,1.7,.06,0xffc27a,28,.9)});for(let t=0;t<12;t++)e.at(0,0,.12,{roll:t*Math.PI/6},()=>e.box(0,.86,0,.07,1.62,.05,vv));e.at(0,0,.12,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.42,.42,.07,bv,16))});for(let t of[-1,1]){for(let n=0;n<7;n++)e.cylinder(t*(4.6-n*.3),2.6,-31.58,.19,.15,5.2,n%2?xv:Sv,8);e.box(t*3.7,2.1,-31.38,2.2,.12,.12,bv),e.at(t*3.4,.4,-28.6,{},()=>yh(e))}e.box(0,5.04,-31.5,10,.72,.3,Sv),e.box(0,4.66,-31.38,10,.08,.12,bv),e.sign(`LIVE MUSIC UNTIL WE CLOSE`,0,5.04,-31.32,5,.5,Sv,bv,0,.6),X(t,`vase`,-1.1,1.44,-30.1,0,1.2),X(t,`glasses`,.2,1.44,-30)}function zv(e){e.mat(0,0,-13,14,38,0xffd9bc);for(let t=0;t<38/1.5;t++)for(let n=t%2;n<10;n+=2)e.mat(-5.85+n*1.5,.002,5.25-t*1.5,1.5,1.5,0xe88f9a);e.mat(-.1,.005,-13,3.3,38,Sv);for(let t of[-1.6,1.4])e.mat(t,.008,-13,.12,38,bv);for(let t=mv-_v/2;t>hv;t-=_v)e.at(pv,0,t,{yaw:Math.PI/2},()=>Av(e));e.box(7.1,gv/2,-13,.2,gv,38,Cv),e.box(6.97,.5,-13,.1,1,38,yv),e.box(6.95,1.03,-13,.14,.08,38,bv),e.box(6.95,5.1000000000000005,-13,.16,.24,38,bv),e.box(0,gv/2,-32.1,14.2,gv,.2,Tv),e.box(0,gv/2,6.1,14.2,gv,.2,Tv),e.box(0,5.5,-13,14.2,.2,38,0xb06cc0);for(let t=mv;t>hv;t-=_v)e.box(.2,5.260000000000001,t,13.6,.28,.3,bv);for(let t of[-2.4,2.8])e.box(t,5.29,-13,.24,.22,38,bv)}function Bv(e){return Xh(256,380,t=>{t.fillStyle=e<0?`#23a184`:`#7b3a86`,t.fillRect(0,0,256,380),t.fillStyle=`#fff0d6`,t.textAlign=`center`,t.font=`56px Anton, sans-serif`;for(let[n,r]of(e<0?[`NO`,`LAPTOPS`,`EXCEPT`,`YOURS`]:[`TIPS`,`ARE NOT`,`CARRIED`,`INTEREST`]).entries())t.fillText(r,128,92+n*78,216)})}var Vv=[[`OUR FOUNDER`,`#3d72d8`],[`HIS LAWYER`,`#7a4fd0`],[`THEIR YACHT`,`#2fa58c`]];function Hv([e,t]){return Xh(256,320,n=>{if(n.fillStyle=t,n.fillRect(0,0,256,320),Zh(n,128,150,300,14,`#ffffff2e`),n.fillStyle=`#1c2a5c`,e===`THEIR YACHT`){n.beginPath();for(let[e,[t,r]]of[[30,180],[226,180],[190,226],[64,226]].entries())n[e?`lineTo`:`moveTo`](t,r);n.fill(),n.fillStyle=`#fff3dc`,n.beginPath();for(let[e,[t,r]]of[[120,60],[120,170],[50,170]].entries())n[e?`lineTo`:`moveTo`](t,r);n.fill(),n.fillRect(130,80,8,96)}else n.beginPath(),n.ellipse(128,262,86,66,0,Math.PI,0),n.fill(),n.fillStyle=`#ffbd8a`,n.beginPath(),n.ellipse(128,138,42,54,0,0,7),n.fill(),n.fillStyle=`#eef0ff`,n.beginPath(),n.ellipse(128,100,48,30,0,Math.PI,0),n.fill(),n.fillRect(104,158,48,12),n.fillStyle=`#1c2a5c`,n.fillRect(102,126,18,7),n.fillRect(136,126,18,7);n.fillStyle=`#ffc338`,n.fillRect(0,264,256,56),n.fillStyle=`#1c2a5c`,n.font=`40px Anton, sans-serif`,n.textAlign=`center`,n.fillText(e,128,307,230)})}function Uv(e,t,n){Ph(Dv,e,dv,fv,n)}function Wv(e,t){let n=Lh(t,Uv,()=>0),r=t.encounters.map(({at:e})=>{let t={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:fv};return Uv(e,0,t),t}),i=new jh(e),a=Ov();Ah(e,a,270,101,{x:-66,y:16,z:-62,yaw:Math.PI/2}),Ah(e,a,270,101,{x:-122,y:16,z:-150}),kv(e),zv(i),jv(i,e),Rv(i,e);for(let[e,t]of[-1,-5.6,-24.4].entries())i.box(6.94,2.7,t,.1,1.86,1.5,bv),i.panel(Hv(Vv[e]),6.88,2.7,t,1.34,1.7,-Math.PI/2,.35);for(let[e,a]of n.entries())for(let[n,o]of a.entries()){let a={x:Math.sin(o.yaw),z:Math.cos(o.yaw)};if(o.stance===`desk`)i.at(o.x+a.x*.56,0,o.z+a.z*.56,{yaw:o.yaw},()=>{(e+n)%2?C0(i,1.72,e?4027096:Sv,bv):S0(i,wv,bv,e*2+n)});else if(o.stance!==`open`){let a=o.stance===`left`?-1:1,{x:s,z:c}=Ih(r[e],o.right+a*1.24*Mh(),t.encounters[e].posts[n][1]-.5);i.at(s,0,c,{},()=>{vh(i,1,.8,gv,yv,bv),i.box(0,1.86,.42,.72,1.02,.05,bv)}),i.panel(Bv(a),s,1.86,c+.455,.62,.92,0,.35)}}for(let[t,[n,r]]of[[-4.9,1.2],[-4.8,-7.8],[-4.9,-11.8],[-4.7,-16.2],[-4.4,-21.4],[4.6,1.8],[4.9,-2.6],[4.7,-6.6],[4.5,-22.6],[3.9,-26.2]].entries())i.at(n,0,r,{},()=>{x0(i,.78,t%2?yv:0xff8f8a,t%2?Cv:bv,t);for(let e of[t*.7,t*.7+2.6])i.at(Math.sin(e)*1.15,0,Math.cos(e)*1.15,{yaw:e+Math.PI},()=>b0(i,t%2?Sv:Cv))}),t%3&&X(e,`glasses`,n+.3,.8,r+.34);i.at(-1.6,0,1,{},()=>{x0(i,.5,yv,bv,1),i.at(0,.79,.2,{},()=>v0(i,.1))});for(let[t,n]of[[6.4,2.8],[6.4,-9.6],[-5.9,-25.6],[6.3,-27.4]])X(e,`plant`,t,0,n,0,1.4);Lv(e),i.dress();for(let t of[-3,-11,-18.6,-23.4]){let n=qh();n.position.set(0,t<-20?4.1:3.7,t),n.scale.setScalar(1.15),e.add(n)}let o=new Map([[1,new zh(Gv(),r[1],5.2,.9,0,-1)]]);for(let t of o.values())e.add(t.object);let s=O0(e,t,Uv);return e.background=new U(4870080),e.fog=new Ci(0xe08fae,24,90),{lighting:Ev,view:Uv,floor:()=>0,place(e,t,r,i){Object.assign(i,n[e][t])},animate(e,t){for(let n of s)n.animate(e,t)},piece:e=>o.get(e)}}function Gv(){let e=Gh();return e.add(Q(e=>{for(let t=0;t<4;t++)for(let n=0;n<4-t;n++)for(let r=0;r<4-t;r++){let i=(n-(3-t)/2)*.13,a=(r-(3-t)/2)*.13,o=1.38+t*.17;e.cylinder(i,o,a,.02,.055,.09,0xffe08a,8,.35),e.cylinder(i,o-.08,a,.008,.008,.08,0xe6f1ff,5)}e.box(0,1.28,0,.62,.03,.62,bv)})),e}var Kv=0xffd38a;function qv(){return Xh(2048,900,e=>{let t=e.createLinearGradient(0,0,0,640);for(let[e,n]of[[0,`#3548b8`],[.34,`#7a6fe0`],[.6,`#ff8fa6`],[.82,`#ffc07a`],[1,`#ffe9a8`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,2048,900),Zh(e,1024,560,2400,28,`#ffe2944d`),e.fillStyle=`#fff6d0`,e.beginPath(),e.arc(1024,560,128,0,7),e.fill(),e.fillStyle=`#ffc9c0`;for(let[t,n,r]of[[90,230,460],[620,150,340],[1290,200,420],[1700,320,300],[380,380,320]])e.beginPath(),e.moveTo(t,n),e.lineTo(t+r,n-18),e.lineTo(t+r*.74,n+18),e.lineTo(t+r*.22,n+24),e.fill();for(let[t,n]of[`#d487ac`,`#9a68b8`,`#6a52a8`].entries()){e.fillStyle=n;for(let n=0;n<44;n++){let r=(n*73+t*37)%100,i=34+r*.4,a=60+t*44+r*(1.5-t*.2),o=n*50-20+t*13,s=Math.max(0,1-Math.abs(o-1010)/260);e.fillRect(o,900-a-130+t*36+s*70,i,900),r%7==0&&e.fillRect(o+i/2-3,900-a-180+t*36+s*70,6,60)}}e.fillStyle=`#7d5bb2`,Qh(e,`#7d5bb2`,[[430,900],[506,360],[514,372],[520,346],[600,900]]),Qh(e,`#7d5bb2`,[[668,900],[668,560],[650,500],[760,500],[744,560],[744,900]]),e.beginPath(),e.ellipse(850,640,48,150,0,Math.PI,0),e.fill(),e.fillRect(802,640,96,260),e.fillRect(1356,640,170,260),e.beginPath(),e.ellipse(1441,640,64,76,0,Math.PI,0),e.fill(),e.fillRect(1435,520,12,60);for(let t of[1640,1800])e.fillRect(t,560,54,340),Qh(e,`#7d5bb2`,[[t-4,560],[t+27,500],[t+58,560]]);e.fillRect(1660,590,180,16),e.fillRect(1560,700,360,18),e.fillStyle=`#ffdf96`;for(let t=0;t<260;t++)e.fillRect(t*137%2048,690+t*53%200,6,10)})}function Jv(e,t,n,r,i,a,o,s){let c=2+o%2,l=n;for(let n=0;n<c;n++){let u=i*(1-n*.24),d=a*(n===0?.62:.38/(c-1));e.box(t,l+d/2,r,u,d,u,s),e.box(t,l+d,r,u+.3,.4,u+.3,0xffc9a0);let f=Math.min(12,Math.floor(d/2.6)),p=Math.max(2,Math.floor(u/2.2));e.merged(()=>{for(let n=0;n<f;n++)for(let i=0;i<p;i++){if((n*7+i*5+o*3)%4==0)continue;let a=l+d-1.6-n*2.6,s=(i-(p-1)/2)*(u/p);e.box(t+s,a,r+u/2+.03,u/p*.56,1.3,.06,Kv,.7),e.box(t+(t>0?-1:1)*(u/2+.03),a,r+s,.06,1.3,u/p*.56,Kv,.7)}}),l+=d}o%3==0&&e.cylinder(t,l+a*.09,r,.3,.05,a*.18,0xffc9a0,6)}var Yv=[[-3.2,0],[3.4,0],[3.9,.5],[3.4,1.05],[2.7,1.1],[2.5,1.7],[1.7,2.05],[.9,1.8],[.3,2.5],[-.8,2.6],[-1.5,1.9],[-2.3,1.8],[-2.8,1.1],[-3.6,.9],[-3.8,.4]];function Xv(e,t,n,r,i){e.at(t,n,r,{scale:i},()=>e.merged(()=>{e.prism(Yv,-.3,.6,0xffe9e4,.35),e.at(1.6,-.2,.5,{scale:.7},()=>e.prism(Yv,-.3,.6,0xfff4ea,.45))}))}function Zv(e,t,n,r,i=.06){e.at(0,0,0,{scale:t},()=>{e.at(0,0,0,{pitch:Math.PI/2},()=>{e.cylinder(0,0,0,1.1,1.1,.08,r,28),e.cylinder(0,.05,0,.98,.98,.04,n,28)}),e.merged(()=>{e.prism([[-.34,.14],[.34,.14],[.26,-.4],[0,-.62],[-.26,-.4]],.07,i,r);for(let t of[-1,1]){let n=[[.28,.12],[.56,.1],[.8,.62],[.5,.36],[.28,.34]].map(([e,n])=>[e*t,n]);e.prism(t>0?n:n.reverse(),.07,i,r)}});for(let t of[-1,1])e.box(t*.13,-.04,.075+i,.1,.07,.01,n)})}var Qv=1.62,$v=60,ey=4.1,ty=2305902,ny=0xfff0dc,ry=0xffc338,iy=0xe8a23c,ay=0xf5384f,oy=8014492,sy=2402204,cy={sun:[.46,.42,-.66],sunColor:0xffc99a,sunStrength:1.18,skyShade:0x9a92e8,groundShade:0x9a6cc0,rim:0xffb27a,shafts:.16,ceiling:3.9,bloom:.44,saturation:1.16,shadowReach:11},ly=[{at:0,x:0,z:2,yaw:.5},{at:2,x:0,z:.6,yaw:0,pitch:.03},{at:7,x:.9,z:.6,yaw:.24},{at:10,x:1.5,z:.5,yaw:.46,pitch:.03},{at:14,x:.2,z:.6,yaw:.06},{at:17,x:-1.1,z:.7,yaw:-.3,pitch:.03},{at:20,x:0,z:-.4,yaw:0,pitch:.1}],uy=[[-5,3.4],[-5,-5.4],[-2.9,-8.2],[2.9,-8.2],[5,-5.4],[5,3.4]];function dy(e,t,n){return[Math.sin(e)*t,n,Math.cos(e)*t]}function fy(e,t){let n=[...uy].reverse();e.polygon(n.map(([e,t])=>[e,0,t]),ny),e.at(0,.004,-2.6,{},()=>{for(let[t,n]of[[4.1,ry],[3.94,ty],[2.7,ry],[2.6,0xf2c9b0],[1.5,ry],[1.42,ty]])e.cylinder(0,(4.1-t)*.004,0,t,t,.01,n,36);for(let t=0;t<16;t++){let n=t/16*Math.PI*2,r=n+Math.PI/16,i=n-Math.PI/16;e.polygon([dy(i,2.74,.022),dy(r,2.74,.022),dy(n,3.8,.022)],t%2?ry:iy)}e.at(0,.03,0,{pitch:-Math.PI/2},()=>Zv(e,1.2,ty,ry,.004))});for(let n=1;n<uy.length;n++){let[r,i]=uy[n-1],[a,o]=uy[n],s=Math.hypot(a-r,o-i),c=Math.atan2(a-r,o-i)-Math.PI/2;e.at((r+a)/2,0,(i+o)/2,{yaw:c},()=>{e.box(0,.2,0,s,.4,.16,ty),e.box(0,.42,0,s+.04,.06,.24,iy),e.box(0,1.06,.06,s,.09,.14,iy),e.box(0,3.8999999999999995,0,s+.1,.44,.3,ty),e.box(0,3.6599999999999997,0,s+.1,.07,.36,iy);let t=Math.round(s/1.45);for(let n=0;n<=t;n++)e.box((n/t-.5)*s,ey/2,0,n%t?.07:.16,ey,n%t?.07:.18,iy);for(let n=0;n<t;n++)for(let r of[-.7,-.35,0,.35,.7])e.at(((n+.5)/t-.5)*s,3.1,0,{roll:r},()=>e.box(0,.32,0,.035,.62,.04,iy))});let l=wp(new lc(s,2.6),{color:0xcfe2ff,opacity:.09});l.position.set((r+a)/2,1.75,(i+o)/2),l.rotation.y=c,l.userData.ghost=!0,t.add(l)}e.box(0,4.26,-2.4,10.6,.2,12,oy);for(let t=0;t<20;t++){let n=t/20*Math.PI*2,r=n+Math.PI/20;e.at(0,4.1499999999999995,-2.6,{},()=>e.polygon([dy(n,1.3,0),dy(r,1.3,0),dy(r,5,0),dy(n,5,0)],t%2?ry:iy))}e.cylinder(0,4.119999999999999,-2.6,1.4,1.5,.14,iy,26),e.cylinder(0,4.02,-2.6,1.2,1.2,.08,0xffefc8,26,1),e.box(0,2,3.5,10.4,4.2,.2,oy)}var py=class{needle;constructor(e,t){let n=[0,2.72,-7.96],r=Xh(768,400,e=>{e.fillStyle=`#232f6e`,e.fillRect(0,0,768,400),e.fillStyle=`#fff0dc`,e.beginPath(),e.arc(384,372,336,Math.PI,0),e.fill(),e.fillStyle=`#f5384f`,e.beginPath(),e.moveTo(384,372),e.arc(384,372,336,-.5,0),e.fill(),e.fillStyle=`#fff0dc`,e.beginPath(),e.arc(384,372,226,Math.PI,0),e.fill(),e.fillStyle=`#232f6e`,e.font=`58px Anton, sans-serif`,e.textAlign=`center`;for(let[t,n]of[`L`,`20`,`40`,`60`,`87`].entries()){let r=Math.PI*(1-(t+.5)/5);e.fillText(n,384+Math.cos(r)*280,392-Math.sin(r)*280)}e.font=`44px Anton, sans-serif`,e.fillText(`EXPRESS TO REGRET`,384,300,330)});t.panel(r,n[0],n[1],n[2],2.5,1.3,0,.45),t.box(n[0],n[1],n[2]-.07,2.7,1.5,.1,iy),t.box(n[0],n[1]+.98,n[2]-.05,.09,.6,.09,iy);let i=new jh(e);i.prism([[-.05,0],[.05,0],[.012,.92],[-.012,.92]],0,.03,ay,.3),this.needle=i.finish(e),this.needle.position.set(n[0],n[1]-.55,n[2]+.03)}point(e){this.needle.rotation.z=1.4-e*2.8}},my={expression:`tired`,pose:{chestPitch:.2,headPitch:.2,leftX:.14,leftY:-.3,leftZ:.36,rightX:-.14,rightY:-.28,rightZ:.36,leftTwist:1,rightTwist:1}},hy={expression:`shocked`,pose:{leftX:.34,leftY:.3,leftZ:.3,rightX:-.34,rightY:.3,rightZ:.3,leftGrip:0,rightGrip:0,chestPitch:.1}},gy={expression:`grin`,pose:{rightX:-.32,rightY:.42,rightZ:.16,rightGrip:0,leftX:.3,leftY:-.44}},_y={expression:`wince`,feet:{spread:.13,forward:.3,height:0},pose:{hipY:-.12,chestPitch:.6,headPitch:.4,leftX:.24,leftY:-.1,leftZ:.4,rightX:-.24,rightY:-.1,rightZ:.4,leftGrip:1,rightGrip:1}},vy=4,yy=5,by=class{blocks;constructor(e){let t=new hi,n=new jh(t);for(let e=0;e<yy;e++){let r=e*vy;n.box(-9.4,r+.35,-4,3.4,.7,26,6970040),n.box(-7.7,r+.72,-4,.4,.1,26,ry),n.box(-10.9,r+2.3,-4,.2,3.4,26,e%2?0xffc27a:0xffe0a8,.5);for(let e=0;e<7;e++)n.box(-7.9,r+2.35,5-e*3.6,.34,3.3,.5,8746192);for(let i=0;i<6;i++){let a=3.2-i*3.6;if(n.box(-9.4,r+1.5,a,.8,.06,1.6,0xc98a5a),n.box(-9.4,r+1.1,a,.7,.7,1.5,[sy,ay,ty][(i+e)%3]),n.box(-9.2,r+1.78,a+.2,.05,.42,.62,0x9fe6ff,.8),(i*3+e)%4)continue;let o=th([q.oliver,q.consultant,q.vp,q.brad][(i+e)%4],i%2?hy:my);o.position.set(i%2?-8.3:-10.1,r+.7,a),o.rotation.y=Math.PI/2,t.add(o)}}n.dress(),this.blocks=[t,t.clone(),t.clone()];for(let t of this.blocks)t.traverse(e=>e.layers.set(2)),e.add(t)}animate(e){let t=e%20;for(let[e,n]of this.blocks.entries())n.position.y=(e-.5)*20-t}};function xy(e){return 34+170*(1-Math.exp(-e/42))}function Sy(e,t,n){Ph(ly,e,Qv,$v,n),Z.matches||(n.y+=Math.sin(t*7.3)*.004,n.roll+=Math.sin(t*.8)*.007)}function Cy(e,t){let n=Lh(t,Sy,()=>0),r=new jh(e);fy(r,e);let i=new py(e,r),a=new by(e);for(let[e,t]of[[-4.2,-4.9],[4.2,-4.9]])r.at(e,0,t,{scale:1.1},()=>yh(r));for(let[t,n,r]of[[4.2,-.6,`suitcase`],[4.3,-1.3,`suitcase`],[-4.3,1.2,`suitcase`],[-2.6,-7.4,`vase`],[2.6,-7.4,`vase`]])X(e,r,t,0,n,t*.4);for(let e of[-1,1]){for(let t of[-1.8,-3.6])r.cylinder(e*4.1,.5,t,.05,.04,1,ry,10),r.cylinder(e*4.1,.03,t,.2,.17,.06,ry,14),r.cylinder(e*4.1,1.04,t,.08,.08,.1,ry,10);r.at(e*4.1,.8,-2.7,{},()=>{for(let e=0;e<6;e++)r.box(0,-.18+Math.abs(e-2.5)*.07,(e-2.5)*.3,.06,.08,.34,ay)})}r.sign(`CAPACITY: 12, OR ONE EGO`,3.8,1.9,-6.9,1.7,.24,ty,ry,-.93,.6);for(let[t,n,r,i,a]of[[q.waiter,_y,4.3,-3.6,1.2],[q.traveller,gy,-3.6,-6.6,-2.6],[q.director,_y,-4.2,-.6,-1.4]]){let o=th(t,n);o.position.set(r,0,i),o.rotation.y=a,e.add(o)}r.dress();let o=qv(),s=new hi;Ah(s,o,460,202,{x:58,z:-190});for(let e of[-1,1])Ah(s,o,460,202,{x:e*230,z:-40,yaw:-e*Math.PI/2});e.add(s);let c=new hi,l=new jh(c);for(let e=0;e<34;e++){let t=(e*61+17)%100,n=e%2?1:-1,r=e*37%100/100;Jv(l,n*(11+r*60)+(n<0?-6:3),-30,-34-e*53%100*1.05,7+t%4*2,46+t*1.1+r*70+e%5*9,t,[9269192,0xa878c4,7692472,0xc286b8][e%4])}l.finish(c).layers.set(2);let u=new jh(c);for(let e=0;e<16;e++)Xv(u,(e*47%100-50)*1.1,30+e*11,-26-e*31%100*.6,1.6+e%3*.7);u.finish(c).layers.set(2),e.add(c);let d=L_(e,t,Sy,()=>3.5999999999999996,2);return e.background=new U(3492024),e.fog=new Ci(0xf0a0b4,40,230),{lighting:cy,view:Sy,floor:(e,t)=>Math.abs(e)<5.1&&t>-8.4?0:-60,wind:new B(0,-1.4,0),place(e,t,r,i){Object.assign(i,n[e][t])},animate(e,n){let r=xy(n);a.animate(r),c.position.y=-r,s.position.y=30-r*.13,i.point(Math.min(1,e/t.duration));for(let t of d)t.animate(e)}}}var wy=1.62,Ty=60,Ey=7.4,Dy=7,Oy=-1.6,ky=6.6,Ay=-33,jy=14.2,My=2.2,Ny=1845852,Py=0xfbf1ec,Fy=0xf6f2ff,Iy=0xd4473f,Ly=0xf5384f,Ry=0xffc338,zy=2402204,By=0xff8a5c,Vy=9072600,Hy={sun:[.72,.58,.3],sunColor:0xffe0bc,sunStrength:1.16,skyShade:0x9aa0ec,groundShade:9598660,rim:0xffc28a,shafts:.2,ceiling:13.2,bloom:.38,saturation:1.14,shadowReach:14,lamps:[[0,8.4,-24,6]]},Uy=[{at:0,x:0,z:4.4,pitch:.05},{at:2.4,x:0,z:-.2,pitch:.24},{at:5.4,x:0,z:-3.6,pitch:.26},{at:8.4,x:0,z:-7.4,pitch:.25},{at:12,x:0,z:-13.2,pitch:.16},{at:14,x:0,z:-16.8,pitch:.03},{at:16,x:0,z:-19.4,pitch:.03},{at:20,x:0,z:-23.4}];function Wy(e){return ky*Math.min(1,Math.max(0,(Oy-e)/15.000000000000002))}var Gy=34;function Ky(e,t,n){let r=15.000000000000002/Gy,i=ky/Gy;for(let n=0;n<Gy;n++)e.box(t,i*(n+1)/2,Oy-r*(n+.5),1.72,i*(n+1),r,n%2?0xa8b2ea:9411288),e.box(t,i*(n+1)+.004,Oy-r*n-.03,1.72,.012,.06,Ry);let a=Math.hypot(15.000000000000002,ky),o=Math.atan2(ky,15.000000000000002);for(let r of[-1,1])e.at(t+r*1,3.7199999999999998,-9.100000000000001,{pitch:o},()=>{e.box(0,-.1,0,.26,1,a,n?zy:Iy),e.box(0,.47,0,.34,.12,a+1.1,Ny),e.box(0,.54,0,.1,.03,a+1.1,Ly);for(let t=0;t<9;t++)e.box(r*-.135,-.05,(t/8-.5)*(a-1.4),.02,.5,.9,n?1870468:0xb93a40)})}function qy(){return Xh(1536,768,e=>{e.fillStyle=`#ff8a5c`,e.fillRect(0,0,1536,768),Zh(e,760,620,1700,26,`#ffc33877`),Qh(e,`#6a4fc0`,[[60,768],[90,470],[190,330],[330,290],[350,230],[400,220],[420,270],[520,262],[545,220],[595,236],[590,300],[640,380],[690,430],[650,480],[560,490],[520,620],[560,768]]),Qh(e,`#4a3aa0`,[[60,768],[150,560],[330,470],[440,520],[430,768]]),Qh(e,`#24a79c`,[[980,768],[940,560],[880,500],[850,430],[900,390],[930,300],[860,250],[850,160],[910,220],[1010,262],[1100,262],[1190,220],[1250,160],[1240,250],[1170,300],[1300,360],[1440,480],[1490,768]]),Qh(e,`#1c8a84`,[[1100,768],[1150,560],[1330,500],[1430,600],[1470,768]]),Qh(e,`#fff3dc`,[[560,360],[604,350],[596,378]]),Qh(e,`#fff3dc`,[[930,350],[980,336],[976,366]]),e.strokeStyle=`#fff3dc`,e.lineWidth=26,e.lineJoin=`miter`,e.beginPath();for(let[t,[n,r]]of[[0,700],[260,610],[420,680],[700,470],[820,560],[1120,300],[1260,390],[1536,60]].entries())e[t?`lineTo`:`moveTo`](n,r);e.stroke()})}function Jy(e){let t=D_();for(let[n,r,i,a]of[[74,-10,-Math.PI/2,230],[0,-108,0,300]])Ah(e,t,a,a/4,{x:n,y:a/8-9,z:r,yaw:i});let n=new jh(e);n.mat(0,-4,-60,180,110,0xb9b8e6),n.at(0,9.7,-23.4,{yaw:-Math.PI/2,scale:1.5},()=>O_(n,0,Ly)),n.finish(e).layers.set(2)}function Yy(e,t,n){let r=[zy,Vy,Iy][n%3];e.at(t.x+Math.sin(t.yaw)*.52,t.y,t.z+Math.cos(t.yaw)*.52,{yaw:t.yaw},()=>{e.cylinder(0,.52,0,.86,.98,1.04,r,18),e.cylinder(0,1.08,0,1.06,1.06,.08,Py,18),e.cylinder(0,.08,0,.92,.9,.16,Ny,18),e.cylinder(0,.94,0,.985,.985,.06,Ry,18),e.at(0,.56,.99,{},()=>{e.at(0,0,0,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.25,.25,.1,Py,18)),e.box(0,-.05,.06,.08,.2,.02,r),e.box(0,.12,.06,.08,.07,.02,r)});for(let t of[-1,1])e.at(t*.56,.54,.74,{yaw:t*.65},()=>{e.box(0,0,0,.36,.44,.03,Ny);for(let t=0;t<3;t++)e.box(0,.12-t*.11,.02,.26,.035,.01,t?Py:Ry)})})}var Xy=class{planes;constructor(e){this.planes=Array.from({length:18},(t,n)=>{let r=Q(e=>{let t=[0xfffdf6,0xffe27a,0xffb3b9,0xbfe9ff][n%4];e.polygon([[0,0,.9],[-.62,.16,-.5],[0,0,-.5]],t),e.polygon([[0,0,.9],[0,0,-.5],[.62,.16,-.5]],t),e.polygon([[0,0,.9],[0,0,-.5],[-.62,.16,-.5]],t),e.polygon([[0,0,.9],[.62,.16,-.5],[0,0,-.5]],t),e.polygon([[0,0,.9],[0,-.3,-.5],[0,0,-.5]],0xd7dcf2),e.polygon([[0,0,.9],[0,0,-.5],[0,-.3,-.5]],0xd7dcf2),e.box(0,2.4,0,.012,4.8,.012,Ny)}),i=-1-n*29%100/100*24;return r.position.set(n*37%100/100*10-5,(i<-12?11.4:8.6)+n*53%100/100*(i<-12?1.6:2.9),i),r.scale.setScalar(.9+n%3*.25),e.add(r),r}),this.animate(0)}animate(e){let t=Z.matches?0:e;for(let[e,n]of this.planes.entries())n.rotation.set(-.12,e*1.7+Math.sin(t*.3+e)*.7,Math.sin(t*.5+e*2)*.1)}},Zy={expression:`worried`,feet:{spread:.13,forward:.24,height:0},pose:{chestPitch:.3,leftX:.3,leftY:-.34,leftZ:-.2,leftGrip:1,rightX:-.24,rightY:-.16,rightZ:.3,headPitch:-.24}},Qy={expression:`shout`,pose:{leftX:.2,leftY:.16,leftZ:.08,leftElbow:.8,rightX:-.46,rightY:.06,rightZ:.34,rightGrip:0,chestPitch:-.04}},$y={expression:`out`,feet:{spread:.15,forward:.42,height:-.1},pose:{hipY:-.52,chestPitch:.4,headPitch:.5,leftX:.2,leftY:-.3,leftZ:.4,rightX:-.2,rightY:-.3,rightZ:.4}},e2={expression:`smug`,pose:{rightX:-.34,rightY:.3,rightZ:.2,rightGrip:0,leftX:.3,leftY:-.4,leftZ:.1}};function t2(e,t){return Wy(t)}function n2(e,t,n){Ph(Uy,e,wy,Ty,n);let r=Wy(n.z);n.y+=r,!Z.matches&&r>0&&r<ky&&(n.y+=Math.abs(Math.sin(n.z*7.2))*.035)}function r2(e,t){let n=Lh(t,n2,t2),r=new jh(e);r.mat(0,0,2.7-2,15.4,12.6,0xfbe9da);for(let e=0;e<4;e++)for(let t=0;t<7;t++)(e+t)%2&&r.mat(-6.4+t*2.1,.003,6-e*2.1,2.1,2.1,0xf0c4b0);for(let e of[-2.2,0,My])Ky(r,e,+!!e);r.box(0,6.449999999999999,-24.82,15.4,.3,16.4,Py),r.mat(0,6.606,-24.8,5.4,16.4,Iy);for(let e of[-2.7,2.7])r.mat(e,6.609999999999999,-24.8,.14,16.4,Ry);for(let e of[-1,1]){let t=e*10.8/2;r.box(t,7.1,-16.560000000000002,4,.9,.1,0xbfd4ff),r.box(t,7.58,-16.560000000000002,4.1000000000000005,.1,.16,Ny),r.box(t,6.3999999999999995,-16.5,4.1000000000000005,.5,.16,Ry),r.box(t,3.0999999999999996,-17.8,4,6.199999999999999,.3,e<0?Vy:zy)}r.sign(`BAGGAGE CLAIM: NOT OUR FAULT`,-5.4,3.1,-17.580000000000002,3.4,.42,Vy,Py,0,.5),r.sign(`ARRIVALS: UNLIKELY`,5.4,3.1,-17.580000000000002,3.2,.42,zy,Py,0,.5),r.box(-7.4-.2,jy/2,-13,.3,jy,40,By),r.panel(qy(),-7.4+.02,5.6,-9.4,20,10,Math.PI/2,.3),r.box(-7.4,.5,-13,.2,1,40,Ny);for(let e=Dy;e>-33.1;e-=2.6)r.box(7.5,jy/2,e,.2,jy,.2,Fy);for(let e of[.4,3.6,6.8,10,13.2])r.box(7.5,e,-13,e===.4?.5:.12,e===.4?.8:.12,40,e===.4?Py:Ny);r.box(0,jy/2,7.1,15.4,jy,.2,Py);for(let e=-7.4;e<=7.5;e+=Ey/4)r.box(e,10.399999999999999,Ay,.16,7.6,.2,Fy);for(let e of[6.8999999999999995,11])r.box(0,e,Ay,Ey*2,e>7.6?.14:.6,.24,Ny);for(let e=Dy;e>Ay;e-=3.6){r.box(0,14,e,15.200000000000001,.5,.3,Fy);for(let t of[-3.7,Ey/2])r.box(t,14,e-1.8,.2,.3,3.4,Ry)}r.box(0,14.799999999999999,-13,15.4,.2,40,0x9fb0f4),r.box(0,11.1,-17.200000000000003,Ey*2,1.15,.4,Ny),r.box(0,10.459999999999999,-17.200000000000003,Ey*2,.1,.5,Ry),r.sign(`DEPARTURES · DO NOT LOOK BACK`,0,11.1,-16.98,9,.76,Ny,Ry,0,.85),r.at(0,9.7,-17.200000000000003,{},()=>r.at(0,0,0,{pitch:Math.PI/2},()=>{r.cylinder(0,0,0,.6,.6,.2,Ny,22),r.cylinder(0,.11,0,.5,.5,.04,Py,22,.5)}));for(let[e,t,n]of[[-2.8,.3,Ny],[.35,.42,Ly]])r.at(0,9.7,-17.05,{roll:e},()=>r.box(0,t/2,0,.06,t,.02,n));for(let e of[-1,1])r.at(e*1.05,0,.2,{},()=>{r.at(0,.5,.12,{pitch:-.2},()=>r.box(0,0,0,.7,1,.04,Ry)),r.at(0,.5,-.12,{pitch:.2},()=>r.box(0,0,0,.7,1,.04,Ry))});Jy(e);for(let[t,i]of n[2].entries())Yy(r,i,t),t!==1&&X(e,t?`vase`:`monitorBack`,i.x+Math.sin(i.yaw)*.5+(t?.5:-.5),i.y+1.12,i.z+Math.cos(i.yaw)*.5,i.yaw,.9);r.sign(`INFORMATION: BEHIND A PAYWALL`,0,9.5,-28.4,5,.46,Ny,Ry,0,.8),r.box(0,9.5,-28.47,5.3,.66,.1,Ny);for(let e of[-2.2,2.2])r.box(e,12,-28.47,.05,4.6,.05,Ny);for(let[t,n]of[[-6.2,-21],[6.2,-20.6],[-6,-30.6],[6,-30.8]])X(e,`plant`,t,ky,n,0,1.6);for(let[e,t]of[[-6.2,1.6],[6.3,-.6]])r.at(e,0,t,{scale:1.5},()=>yh(r));for(let[t,n,r]of[[-5.4,0,-2],[5.2,0,2.4],[4.4,ky,-27.8],[-4.6,ky,-24.4]])X(e,`suitcase`,t,n,r,t);for(let[t,n,r,i,a]of[[q.traveller,Zy,5.4,-1.6,-2.4],[q.oliver,$y,-5.2,.6,.8],[q.director,Qy,-4.6,-17.6,.4],[q.waiter,e2,4.8,-17.6,-.5],[q.ceo,Qy,5.2,-28.6,-2.2],[q.traveller,$y,-5.4,-28,1.8]]){let o=th(t,n);o.position.set(r,Wy(i),i),o.rotation.y=a,e.add(o)}r.dress();let i=new Xy(e),a=L_(e,t,n2,({y:e})=>e+3.2);return e.background=new U(6000616),e.fog=new Ci(0xf4d8d0,30,130),{lighting:Hy,view:n2,floor:t2,place(e,t,r,i){Object.assign(i,n[e][t])},animate(e,t){i.animate(t);for(let t of a)t.animate(e)}}}var i2=1.62,a2=60,o2=15,s2=13.4,c2=-9.4,l2=2305902,u2=0xfff0dc,d2=0xfbf4fb,f2=0xffc338,p2=0xf5384f,m2=0xcc3f5c,h2=2402204,g2=0xb06a42,_2=0x9a90dc,v2=0xb6bdea,y2={sun:[.5,.46,-.6],sunColor:0xffcf9c,sunStrength:1.2,skyShade:0x9a96ee,groundShade:0x9c70c0,rim:0xffb06a,shafts:.1,bloom:.42,saturation:1.17,shadowReach:14},b2=[{at:0,x:-1.2,z:3,yaw:-.26,pitch:.06},{at:2.4,x:0,z:0,yaw:0,pitch:.045},{at:8,x:.2,z:-1.4,yaw:0,pitch:.045}];function x2(e){let t=7.1,n=-20.5,r=Xh(1536,300,e=>{e.fillStyle=`#232f6e`,e.fillRect(0,0,1536,300),e.font=`232px Anton, sans-serif`,e.textAlign=`center`;for(let[t,n,r]of[[10,10,`#f5384f`],[0,0,`#ffe27a`]])e.fillStyle=r,e.fillText(`BULL & BEAR`,768+t,238+n,1380)});e.panel(r,0,t,n,15,2.9,0,.74),e.box(0,t,-20.7,15.7,3.6,.3,m2),e.box(0,t,-20.62,15.3,3.2,.2,f2);for(let n=0;n<34;n++)for(let r of[-1,1])e.at(-7.6+n*.46,t+r*1.68,-20.48,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.09,.09,.12,0xfff0b4,8,1));for(let t of[-6.4,-2.2,2.2,6.4])e.box(t,2.8,-21,.26,5.6,.26,l2),e.at(t,3,-21.8,{pitch:-.5},()=>e.box(0,0,0,.2,6.4,.2,l2));for(let t of[-4.3,0,4.3])for(let n of[-1,1])e.at(t,2.8,-21,{roll:n*.66},()=>e.box(0,0,0,.12,5.4,.12,l2));e.at(0,9.8,n,{},()=>Zv(e,1.15,l2,f2,.1))}function S2(e){e.cylinder(0,-.5,c2,o2,15.5,1,_2,40),e.cylinder(0,-3,c2,15.5,14,4,l2,40);for(let[t,[n,r]]of[[7.4,f2],[7.1,8353484],[5.6,u2],[5.35,8353484]].entries())e.cylinder(0,.006*(t+1),c2,n,n,.02,r,40);e.merged(()=>{for(let t of[-1.9,1.9])e.mat(t,.045,c2,1.05,5.6,u2);e.mat(0,.045,c2,3,1.05,u2)}),e.mat(0,.05,.6,3.1,9.4,m2);for(let t of[-1.6,1.6])e.mat(t,.054,.6,.12,9.4,f2);for(let t=0;t<40;t++){let n=t/40*Math.PI*2;e.at(Math.sin(n)*s2,0,c2+Math.cos(n)*s2,{yaw:n},()=>{e.box(0,.5,0,2.14,.06,.08,f2),e.box(0,.95,0,2.14,.08,.1,f2),e.box(1.06,.5,0,.09,1,.09,l2),t%4==0&&(e.cylinder(0,.12,-.6,.14,.16,.22,l2,10),e.cylinder(0,.27,-.6,.11,.08,.1,t%8?p2:8257456,10,1))})}}function C2(e){e.at(-9.6,0,-13.6,{},()=>{for(let t of[-1.1,1.1])for(let n of[-1.1,1.1])e.box(t,1.6,n,.2,3.2,.2,l2);for(let t of[-1,1])e.at(0,1.6,1.1,{roll:t*.7},()=>e.box(0,0,0,.1,3.6,.1,l2));e.box(0,3.24,0,3,.16,3,l2),e.cylinder(0,4.9,0,1.75,1.65,3.2,g2,18);for(let t of[3.7,4.6,5.5,6.3])e.cylinder(0,t,0,1.79,1.78,.1,l2,18);e.cylinder(0,7.2,0,1.95,.06,1.4,m2,18),e.box(-1.9,4,.9,.08,6.4,.4,v2)}),e.sign(`LIQUID ASSETS`,-9.2,5.05,-11.78,2.5,.5,u2,l2,.12,.3)}function w2(){let e=Q(e=>{e.merged(()=>{e.at(0,1.7,.4,{pitch:Math.PI/2},()=>{e.cylinder(0,0,0,1.06,1.06,2.2,p2,16),e.cylinder(0,1.7,0,1.06,.5,1.2,p2,16),e.cylinder(0,-1.6,0,.6,1.06,1,p2,16)}),e.at(0,2.1,-3.2,{pitch:Math.PI/2-.06},()=>e.cylinder(0,0,0,.18,.5,3.8,p2,12))}),e.at(0,1.96,1.85,{pitch:.34},()=>e.box(0,0,0,1.5,.8,1.1,0x9fe0ff,.25)),e.box(0,1.5,.4,2.16,.26,2.4,u2);for(let t of[-1,1]){e.box(t*1.05,2.04,.5,.06,.7,1.5,0x9fe0ff,.25),e.box(t*.95,.12,.4,.14,.12,3.6,l2);for(let n of[-.6,1.4])e.at(t*.84,.6,n,{roll:t*.24},()=>e.box(0,0,0,.1,1,.1,l2))}e.prism([[-.05,2],[.05,2],[.05,3.5],[-.05,3.5]],-5.4,.8,f2),e.box(0,2.2,-4.7,1.7,.08,.5,f2),e.cylinder(0,2.94,.3,.34,.24,.5,l2,12),e.cylinder(0,3.3,.3,.09,.09,.4,v2,8)}),t=Q(e=>{for(let t of[0,Math.PI/2])e.at(0,0,0,{yaw:t},()=>e.box(0,0,0,8.4,.05,.3,l2));e.cylinder(0,.05,0,.22,.16,.18,f2,10)});t.position.set(0,3.5,.3);let n=Q(e=>{for(let t of[0,Math.PI/2])e.at(0,0,0,{roll:t},()=>e.box(0,0,0,1.6,.18,.04,l2))});return n.position.set(.24,2.9,-5),n.rotation.y=Math.PI/2,e.add(t,n),{group:e,rotors:[t,n]}}function T2(e,t,n){e.at(t.x+Math.sin(t.yaw)*.62,0,t.z+Math.cos(t.yaw)*.62,{yaw:t.yaw},()=>{for(let[t,n,r,i]of[[-.46,.27,.06,g2],[.46,.27,-.05,0xc98250],[0,.81,.09,g2]])e.at(t,n,0,{yaw:r},()=>{e.box(0,0,0,.88,.52,.66,i);for(let t of[-.18,.02,.2])e.box(0,t,.335,.88,.05,.02,8012840);for(let t of[-.4,.4])e.box(t,0,.34,.08,.52,.03,8012840);e.at(0,0,.35,{},()=>Zv(e,.15,i,l2,.04))});for(let t=0;t<5;t++)e.at(-.3+t*.15,1.08,t%2*.16-.08,{},()=>{e.cylinder(0,.1,0,.05,.045,.2,n?3115612:h2,8),e.cylinder(0,.24,0,.045,.018,.1,n?3115612:h2,8),e.cylinder(0,.32,0,.026,.026,.09,f2,8)});e.at(E2(n)*.94,.36,.2,{yaw:.4},()=>{e.cylinder(0,0,0,.26,.2,.44,v2,12),e.cylinder(0,.2,0,.27,.27,.05,f2,12)})})}function E2(e){return e%2?1:-1}function D2(e){e.at(4.4,0,-3.2,{yaw:-.6},()=>{e.box(0,.82,0,2.4,.1,1.1,u2),e.box(0,.42,.5,2.4,.78,.04,m2),e.box(0,.1,.53,2.4,.08,.03,f2);for(let t=0;t<13;t++)e.at(-.5+(t*7%5-2)*.02,.93+t*.11,0,{yaw:(t*13%7-3)*.05},()=>e.box(0,0,0,.62,.1,.8,t%4==3?0xffd9dc:d2));e.at(.62,.98,.1,{yaw:.3},()=>{e.box(0,0,0,.5,.03,.66,d2),e.box(.05,.03,.1,.04,.03,.4,l2)})})}var O2={expression:`worried`,pose:{chestPitch:.1,leftX:.24,leftY:.06,leftZ:.42,rightX:-.24,rightY:.06,rightZ:.42,leftGrip:0,rightGrip:0}},k2={expression:`shocked`,pose:{chestPitch:-.12,chestRoll:.14,rightX:-.14,rightY:.4,rightZ:.06,leftX:.44,leftY:.04,leftZ:-.1,leftGrip:0}},A2={expression:`smug`,feet:{spread:.13,forward:.4,height:0},pose:{hipY:-.38,rightX:-.3,rightY:.3,rightZ:.3,rightPoint:1,leftX:.24,leftY:-.36,leftZ:.24}};function j2(e,t,n){Ph(b2,e,i2,a2,n),Z.matches||(n.x+=Math.sin(t*1.7)*.012,n.y+=Math.sin(t*2.9)*.008,n.roll+=Math.sin(t*1.1)*.007)}function M2(e,t){let n=Lh(t,j2,()=>0),r=new jh(e);S2(r),x2(r),C2(r),D2(r);let i=0;for(let e of n[0])e.stance===`desk`&&T2(r,e,i++);r.box(6.2,1.5,2.6,3.4,3,3,_2),r.box(6.2,3.06,2.6,3.6,.16,3.2,l2);for(let[e,t]of[[-7.4,-4],[8.6,-6.6]])r.at(e,0,t,{yaw:e},()=>{r.box(0,.7,0,2,1.4,1.5,v2);for(let e=0;e<5;e++)r.box(0,.3+e*.2,.76,1.7,.07,.03,l2);r.cylinder(0,1.46,0,.6,.6,.12,l2,16)});for(let[t,n,r,i,a]of[[q.oliver,k2,-5.6,-2.4,.9],[q.waiter,k2,-6.8,-8.8,1.4],[q.director,O2,5.6,-1.6,-2],[q.traveller,O2,-3.6,-15.6,.3]]){let o=th(t,n);o.position.set(r,0,i),o.rotation.y=a,e.add(o)}for(let[t,n,r]of[[-4.6,-.8,`bottles`],[2.9,-1.9,`trophy`],[-5.4,-5.8,`suitcase`],[5.4,-7.6,`suitcase`]])X(e,r,t,0,n,t);r.dress();let a=w2();a.group.position.set(7.2,.05,-13.6),a.group.rotation.y=-.75,a.group.traverse(e=>{e.userData.ghost=!0});let o=th(q.ceo,A2);o.position.set(.55,1.1,.7),o.rotation.y=.9,a.group.add(o),e.add(a.group);let s=Q(e=>{for(let t=0;t<5;t++)e.at(.3+t*.42,-t*t*.012,0,{roll:Math.PI/2+.06*t},()=>e.cylinder(0,0,0,.2-t*.022,.22-t*.022,.42,t%2?u2:p2,10))});s.position.set(-6.2,4.2,-17);let c=Q(e=>{e.cylinder(0,2.2,0,.05,.05,4.4,l2,8)});c.position.set(-6.2,0,-17),e.add(s,c);let l=qv();Ah(e,l,460,202,{x:4,y:24,z:-190});for(let t of[-1,1])Ah(e,l,460,202,{x:t*226,y:24,z:-20,yaw:-t*Math.PI/2});let u=new jh(e);for(let e=0;e<30;e++){let t=(e*61+17)%100,n=e%2?1:-1,r=e*37%100/100;Jv(u,n*(24+r*64),-70,-34-e*53%100*1.1,9+t%4*2.4,56+t*.24+r*34,t,[9269192,0xa878c4,7692472,0xc286b8][e%4])}for(let e=0;e<15;e++)Xv(u,(e*47%100-50)*1.5,-13+e*29%10*.8,-30-e*31%100*.9,1.9+e%3*.8);return u.finish(e).layers.set(2),e.background=new U(3492024),e.fog=new Ci(0xf0a0b4,46,240),{lighting:y2,view:j2,floor:(e,t)=>Math.hypot(e,t-c2)<o2?0:-60,wind:new B(-3.4,.5,1.6),place(e,t,r,i){Object.assign(i,n[e][t])},animate(e,t){let n=Z.matches?0:t;a.rotors[0].rotation.y=n*13,a.rotors[1].rotation.x=n*19,s.rotation.set(Math.sin(n*6)*.08,2.7+Math.sin(n*1.3)*.16,Math.sin(n*4.1)*.05)}}}var N2=1.6,P2=58,F2=5.8,I2=-31,L2=4.4,R2=2503284,z2=0xfff3e2,B2=8379588,V2=2337178,H2=0xc6cdf0,U2=9411282,W2=0xe8854a,G2=0xffb27a,K2=0xffc338,q2=0xf5384f,J2={sun:[-.5,.78,.38],sunColor:0xffe6c4,sunStrength:1.12,skyShade:0x9aa2ea,groundShade:0x9a78c0,rim:0xffa05c,shafts:.1,ceiling:4,bloom:.44,saturation:1.16,shadowReach:11,lamps:[[-4.6,1.6,-6.4,3.4],[4.4,2,-14.6,3.6],[0,2.2,-29,5.2],[0,3,-20,4]]},Y2=[{at:0,x:.4,z:4.6,yaw:-.1},{at:2.4,x:1,z:0,yaw:.6},{at:3.9,x:2.4,z:-2.4,yaw:.36},{at:5.6,x:2.2,z:-5.2,yaw:.1},{at:8,x:.2,z:-8,yaw:-.1},{at:11,x:-1.1,z:-10,yaw:-.62},{at:14.6,x:-2,z:-15.2,yaw:-.2},{at:19,x:0,z:-20.2,yaw:0,pitch:.02},{at:22,x:0,z:-22.4,yaw:0}],X2=[[-.05,0],[.05,0],[.11,.09],[.08,.2],[.1,.3],[0,.52],[-.05,.3],[-.11,.2],[-.1,.08]],Z2=class{rows=[];add(e,t,n,r,i,a,o=1){let s=Q(e=>{for(let[t,n]of a.entries())for(let r=0;r<5;r++){let i=r*1.257+t;e.at(n+Math.sin(i)*.13,0,Math.cos(i)*.13,{yaw:i,scale:o*(.62+(r+t)%3*.18)},()=>{e.prism(X2,-.015,.03,r%2?0xff8a3a:0xffc247,1)})}});s.position.set(t,n,r),s.rotation.y=i,s.userData.ghost=!0,this.rows.push(s),e.add(s)}animate(e){if(!Z.matches)for(let[t,n]of this.rows.entries())n.scale.y=1+Math.sin(e*13+t*2)*.14+Math.sin(e*29+t)*.1}};function Q2(e,t,n,r,i,a,o){e.at(r,0,i,{yaw:a},()=>{e.box(0,.46,0,2.3,.92,.86,H2),e.box(0,.95,.02,2.36,.07,.94,R2);for(let t of[-.56,.56])e.box(t,.44,.44,1,.56,.03,R2),e.box(t,.44,.46,.72,.32,.02,0xffa04a,.8),e.box(t,.76,.49,.8,.05,.06,U2);for(let t=0;t<6;t++)e.at(-.9+t*.36,.87,.45,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.04,.04,.04,t%3?z2:q2,8));for(let t of[-.7,0,.7])e.cylinder(t,1,0,.2,.2,.03,U2,12);o%2&&e.at(.7,1.12,0,{},()=>{e.cylinder(0,.14,0,.24,.25,.28,W2,14),e.cylinder(0,.29,0,.27,.27,.03,G2,14);for(let t of[-1,1])e.box(t*.3,.2,0,.1,.04,.14,R2)}),e.at(0,2.26,-.02,{},()=>{e.prism([[-1.2,0],[1.2,0],[1.2,.22],[.52,.98],[.52,2],[-.52,2],[-.52,.98],[-1.2,.22]],-.42,.9,W2),e.box(0,.1,.5,2.46,.16,.05,G2);for(let t=0;t<9;t++)e.at(-1.04+t*.26,.1,.535,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.022,.022,.02,R2,6));e.box(0,-.01,0,1.9,.03,.6,0xffe2ac,.9)})});let s=Math.cos(a),c=Math.sin(a);t.add(n,r,1.02,i,a,o%2?[-.7,0]:[-.7,0,.7]),e.glow(r+c*.2,1.3,i+s*.2,2.2,1.1,0xff8a3a,.34)}var $2=[[q2,.075],[5750906,.09],[K2,.07],[0x9c5fd0,.085],[W2,.06]];function e4(e,t,n){let r=t.x+Math.sin(t.yaw)*.6,i=t.z+Math.cos(t.yaw)*.6;e.at(r,0,i,{yaw:t.yaw},()=>{e.box(0,1.04,0,1.86,.08,.74,H2),e.box(0,1.1,-.31,1.86,.06,.06,U2);for(let t of[-1,1])e.box(t*.86,.52,.28,.07,1,.07,U2),e.box(t*.86,.52,-.28,.07,1,.07,U2);if(e.box(0,.54,-.06,1.66,.9,.5,n%2?V2:B2),n%3==0)for(let[t,n]of[-.42,.42].entries())for(let r of[.36,.72])e.box(n,r,.21,.74,.3,.04,z2),e.box(n,r+.06,.25,.3,.04,.04,t?q2:K2);else if(n%3==1){e.box(0,.52,.2,1.5,.74,.03,R2);for(let t=0;t<5;t++){let r=.24+(t*7+n)%3*.08;e.cylinder(-.58+t*.29,.2+r/2,.32,.12,.13,r,[W2,H2,G2][(t+n)%3],12),e.box(-.58+t*.29,.2+r+.02,.32,.05,.04,.05,R2)}}else{e.box(-.36,.56,.21,.8,.66,.04,z2),e.box(-.36,.74,.235,.6,.1,.02,q2);for(let t=0;t<3;t++)e.box(-.36,.58-t*.1,.235,.6,.035,.02,R2);e.at(.46,.72,.3,{roll:.04},()=>{e.box(0,0,0,.42,.6,.03,z2);for(let t of[-.2,-.12])e.box(0,t,.02,.42,.03,.01,q2)})}e.at(-.5,1.08,.06,{yaw:.2},()=>{e.box(0,.02,0,.52,.04,.32,0xd9985a);for(let t=0;t<4;t++){let[r,i]=$2[(t+n)%$2.length];e.cylinder(-.17+t*.11,.04+i*.8,t%2*.09-.04,i*.7,i*.8,i*1.6,r,8)}}),e.at(.2,1.08,.14,{},()=>y0(e,[q2,5750906,K2][n%3])),e.at(.8,1.08,-.1,{},()=>_0(e,n%2?3115612:0xc23a3a))})}function t4(){let e=Xh(512,512,e=>{e.fillStyle=`#e7dcf4`,e.fillRect(0,0,512,512);for(let t=0;t<8;t++)for(let n=0;n<5;n++)e.fillStyle=t===6?`#23a99a`:t===5||t===7?`#ffc338`:(n*3+t*5)%7==0?`#cfeee6`:`#fff3e2`,e.fillRect(((n+t%2*.5)*128+3)%640-64,t*64+3,122,58)});return e.wrapS=e.wrapT=it,e}function n4(e,t,n,r,i,a){let o=t.clone();o.repeat.set(i/2.4,L2/2.4);let s=new Va(new lc(i,L2),new yp({map:o,glow:.34}));s.position.set(n,L2/2,r),s.rotation.y=a,e.add(s)}function r4(e,t,n,r,i,a,o){e.at(t,n,r,{yaw:a},()=>{e.box(0,0,0,i,.06,.06,U2);let t=Math.floor(i/.34);for(let n=0;n<t;n++){let t=.34+(n*5+o)%4*.09;e.at(-i/2+.2+n*.34,-.02,.05,{roll:((n*7+o)%5-2)*.04},()=>{e.box(0,-t/2,0,.24,t,.012,(n+o)%5==0?0xffb3b9:z2);for(let t=0;t<3;t++)e.box(0,-.1-t*.08,.01,.16,.02,.006,t===0?q2:R2)})}})}function i4(e){let t=-16.4;e.at(5.72,0,t,{yaw:-Math.PI/2},()=>{e.box(0,1.55,-.02,3.2,3.1,.1,U2),e.box(0,1.45,.06,2.1,2.8,.06,0x9fe6ff,.75);for(let t of[.7,1.35,2]){e.box(0,t,.14,2,.05,.18,z2);for(let n=0;n<7;n++)e.box(-.82+n*.27,t+.15,.16,.2,.24,.14,[5932784,z2,B2,0x9fb8ff][(n*3+Math.round(t*7))%4])}e.at(1.12,1.45,.1,{yaw:-1.05},()=>{e.box(1.02,0,0,2.04,2.76,.18,H2),e.box(1.02,0,.1,1.7,2.4,.02,0xdfe4ff),e.box(1.78,0,.17,.1,.6,.1,q2)}),e.box(0,3.24,.1,3.3,.34,.2,R2),e.pool(4.8,.01,t,3,3,0xcff4ff,.5)}),e.sign(`WALK-IN · NO WALK-OUTS`,5.4799999999999995,3.24,t,3,.26,R2,0x9fe6ff,-Math.PI/2,.9)}function a4(){return Xh(1024,420,e=>{let t=e.createLinearGradient(0,0,0,420);for(let[e,n]of[[0,`#4a3fb0`],[.6,`#b44fae`],[1,`#ff9a6e`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,1024,420),Zh(e,512,420,900,24,`#ffc86a3a`),e.fillStyle=`#fff3d0`,e.beginPath(),e.arc(760,110,46,0,7),e.fill(),e.fillStyle=`#5b3f9c`;for(let t=0;t<26;t++)e.fillRect(t*42-10,330-t*73%100*1.5,38,300);e.fillStyle=`#ffd98a`;for(let t=0;t<70;t++)e.fillRect(t*137%1024,300+t*53%100,8,11)})}function o4(e,t,n){e.at(0,0,-30.8,{},()=>{for(let[t,n,r,i]of[[2.35,.5,W2,0],[2.05,.56,G2,0],[1.8,.6,9056060,.3],[1.55,.64,0xff7a35,.9],[1.1,.68,0xffc247,1]]){let a=Array.from({length:13},(e,n)=>[Math.cos(n/12*Math.PI)*t,1.35+Math.sin(n/12*Math.PI)*t]);e.prism([[-t,.9],[t,.9],...a],0,n,r,i)}for(let t=0;t<11;t++){let n=Math.PI*(t+.5)/11;e.at(Math.cos(n)*2.2,1.35+Math.sin(n)*2.2,.52,{roll:n-Math.PI/2},()=>e.box(0,0,0,.42,.26,.06,t%2?q2:K2))}e.box(0,.45,.4,5.2,.9,.9,V2),e.box(0,.92,.44,5.4,.08,1,z2);for(let t of[-1,1]){e.box(t*4.2,1.02,.42,2.8,2.04,.8,H2);for(let n=0;n<3;n++){e.box(t*4.2,.36+n*.64,.84,2.5,.05,.12,R2);for(let r=0;r<8;r++)e.cylinder(t*4.2-1.1+r*.31,.5+n*.64,.86,.1,.12,.2+(r+n)%3*.05,[W2,z2,B2,U2][(r+n)%4],9)}e.box(t*4.2,2.1,.44,2.9,.1,.9,z2)}}),n.add(t,0,1,-29.85,0,[-1,-.4,.3,.95],2.1),e.glow(0,1.9,-29.7,6,4.4,0xff8a3a,.4),e.sign(`ORDER UP: V17`,0,3.98,-30.400000000000002,3.4,.52,R2,q2,0,1),e.box(0,3.98,-30.5,3.6,.68,.14,R2),r4(e,-4.1,3.3,-30.400000000000002,3,0,2),r4(e,4.1,3.3,-30.400000000000002,3,0,5)}var s4={expression:`shocked`,pose:{chestPitch:-.14,headPitch:-.4,leftX:.34,leftY:.3,leftZ:.3,rightX:-.2,rightY:-.12,rightZ:.5,leftGrip:0,rightGrip:1}},c4={expression:`focus`,pose:{chestPitch:.24,chestYaw:.12,leftX:.2,leftY:-.24,leftZ:.4,rightX:-.14,rightY:-.08,rightZ:.44,rightGrip:1}},l4={expression:`shocked`,feet:{spread:.16,forward:.24,height:0},pose:{hipY:-.5,chestPitch:.3,leftX:.2,leftY:.24,leftZ:.14,rightX:-.2,rightY:.24,rightZ:.14,leftElbow:1,rightElbow:1}};function u4(e,t){let n=-12.5;e.mat(0,0,n,11.799999999999999,37,0xfff0dc),e.merged(()=>{for(let t=0;t<37/.9;t++)for(let n=t%2;n<13;n+=2)e.mat(-5.35+n*.9,.002,5.55-t*.9,.9,.9,6276276)});let r=t4();for(let i of[-1,1])n4(t,r,i*F2,n,37,-i*Math.PI/2),e.box(i*6,L2/2,n,.2,L2,37,z2),e.box(i*5.76,.12,n,.1,.24,37,R2);n4(t,r,0,I2,F2*2,0),e.box(0,L2/2,6.1,F2*2,L2,.2,z2),e.box(0,4.5,n,12,.2,37,0xb3b6f0);for(let t=4.5;t>I2;t-=3){e.box(0,4.300000000000001,t,F2*2,.2,.16,8358104);for(let n of[-1.9,1.9])e.box(n,4.0600000000000005,t-1.5,.44,.08,1.9,0xfff6dc,1),e.box(n,4.140000000000001,t-1.5,.56,.1,2,R2)}e.at(0,3.9800000000000004,n,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.32,.32,37,H2,12));for(let t=5;t>I2;t-=2.2)e.at(0,3.9800000000000004,t,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.36,.36,.1,U2,12))}function d4(e,t,n){Ph(Y2,e,N2,P2,n)}function f4(e,t){let n=Lh(t,d4,()=>0),r=t.encounters.map(({at:e})=>{let t={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:P2};return d4(e,0,t),t}),i=new jh(e),a=new Z2;u4(i,e);for(let[t,n]of[2.6,-.6,-4.2,-6.8,-9.4,-13.2,-15.8,-18.6].entries())Q2(i,a,e,-5.18,n,Math.PI/2,t);i4(i),o4(i,e,a);let o=new Va(new lc(5.2,1.9),bp(a4()));o.position.set(5.7,2.6,-7.6),o.rotation.y=-Math.PI/2,o.layers.set(2),e.add(o),i.at(5.72,2.6,-7.6,{yaw:-Math.PI/2},()=>{for(let e of[-1,1])i.box(0,e,.04,5.5,.12,.16,R2);for(let e of[-2.7,-.9,.9,2.7])i.box(e,0,.04,.12,2,.14,R2)});for(let[e,t]of[[5.18,2],[5.18,-1.4],[5.18,-5.6],[5.18,-9.6],[5.18,-21.6],[5.18,-24.4]])i.at(e,0,t,{yaw:-Math.PI/2},()=>{i.box(0,.46,0,2.6,.92,.84,B2),i.box(0,.95,.02,2.7,.07,.92,z2);for(let e of[-.86,0,.86])i.box(e,.46,.43,.78,.68,.03,z2),i.box(e+.28,.5,.46,.04,.24,.04,R2)});for(let[t,n]of[[5.18,1.6],[5.1,-1.6],[5.18,-21.4]])X(e,`stockpot`,t,.98,n);for(let[t,n]of[[5.2,-5.2],[5.2,-9.8],[5.2,-24.6]])X(e,`bottles`,t,.98,n);for(let[t,n]of[[5.2,-6.2],[5.2,-10.4],[5.2,-22.4],[5.2,-.8]])X(e,`cloche`,t,.98,n);r4(i,5.64,3.3,-1,6,-Math.PI/2,1),r4(i,5.64,3.3,-23,7,-Math.PI/2,3),i.sign(`YES CHEF · YES CLIENT`,5.66,3.86,-1,4.6,.5,q2,0xffffff,-Math.PI/2,.7);let s=0;for(let t of n)for(let n of t)n.stance===`desk`&&(e4(i,n,s),s%2&&X(e,`stockpot`,n.x+Math.sin(n.yaw)*.6+.42*Math.cos(n.yaw),1.08,n.z+Math.cos(n.yaw)*.6-.42*Math.sin(n.yaw),n.yaw,.72),s++);for(let[t,n,r,i,a]of[[q.chef,s4,-5.8+1.6,-9.2,-Math.PI/2],[q.waiter,l4,4.199999999999999,-3.6,-1.9],[q.chef,c4,-5.8+1.6,-15.8,-Math.PI/2],[q.oliver,l4,-4.1,2.6,2.2],[q.chef,l4,3.9,-26.6,-2.4]]){let o=th(t,n);o.position.set(r,0,i),o.rotation.y=a,e.add(o)}i.dress();let c=new Map([[1,new Vh(Jh(),r[1],6.2,2.9,1)]]);for(let t of c.values())e.add(t.object);let l=Jh();l.position.set(1.8,3,-3.4),l.rotation.y=.3,e.add(l);let u=O0(e,t,d4);return e.background=new U(0xb9a8e8),e.fog=new Ci(0xe8c4d8,22,80),{lighting:J2,view:d4,floor:()=>0,place(e,t,r,i){Object.assign(i,n[e][t])},animate(e,t){a.animate(t);for(let n of u)n.animate(e,t)},piece:e=>c.get(e)}}var p4=0xe9eeff,m4=7305405,h4=5660070,g4=0x9a5a38,_4=1845852;function v4(e,t,n,r,[i,a,o,s]){for(let c=-1;c<10;c++){let l=((c*47+r*31)%100+100)%100/100,u=c*250+l*120,d=n*(.6+l*.55),f=200+l*130,p=t-d,m=u+f*.16;Qh(e,o,[[u-f,t+4],[u,p],[m,t-d*.42],[u+f*.05,t+4]]),Qh(e,s,[[u,p],[u+f,t+4],[u+f*.05,t+4],[m,t-d*.42]]),Qh(e,i,[[u,p],[u+f*.1,t-d*.62],[u+f*.02,t-d*.5],[u-f*.1,t-d*.6],[u-f*.2,t-d*.44],[u-f*.32,t-d*.55],[u-f*.42,t-d*.52]]),Qh(e,a,[[u,p],[u+f*.44,t-d*.52],[u+f*.32,t-d*.46],[u+f*.24,t-d*.56],[u+f*.14,t-d*.4],[u+f*.1,t-d*.62]])}}function y4({air:e,sun:t,disc:n,rays:r,cloud:i,ranges:a}){return Xh(2048,900,o=>{let s=o.createLinearGradient(0,0,0,820);for(let[t,n]of e)s.addColorStop(t,n);o.fillStyle=s,o.fillRect(0,0,2048,900),Zh(o,t[0],t[1],2400,26,r),o.fillStyle=n,o.beginPath(),o.arc(t[0],t[1],78,0,7),o.fill(),o.fillStyle=i;for(let[e,t,n]of[[120,210,420],[760,120,300],[1360,240,460],[1780,140,320]]){for(let r=0;r<5;r++)o.beginPath(),o.ellipse(e+n*(r+.5)/5,t-r%2*22-(r===2?14:0),n/6.4,30-r%3*5,0,0,7),o.fill();o.fillRect(e+n*.04,t,n*.94,20)}for(let[e,t]of a.entries())v4(o,780+e*50,430-e*110,e*3+2,t);o.fillStyle=a[a.length-1][1],o.fillRect(0,824,2048,80)})}var b4=class{group=new hi;constructor(e,t,n){Ah(this.group,y4(t),460,202,{y:68-n,z:-170}),e.add(this.group)}follow(e,t){this.group.position.set(e.x*.9,e.y+t*170,e.z)}},x4=14;function S4(e,t,n,r,i,a){return Array.from({length:x4},(o,s)=>{let c=s/x4*Math.PI*2+a,l=r*(1+Math.sin(s*2.7+a*5)*.16);return[e+Math.sin(c)*l,t+(s%2?i:-i),n+Math.cos(c)*l]})}function C4(e,t,n,r,i,a,o){let s=S4(t,n,r,i,0,o),c=S4(t,n+a*.5,r,i*.5,a*.075,o),l=[t+Math.sin(o)*i*.08,n+a,r];e.merged(()=>{for(let t=0;t<s.length;t++){let n=(t+1)%s.length;e.polygon([s[t],s[n],c[n],c[t]],t%3?m4:h4)}}),e.merged(()=>{for(let t=0;t<c.length;t++)e.polygon([c[t],c[(t+1)%c.length],l],p4)})}function w4(e,t,n=3116906){e.cylinder(0,t*.1,0,t*.045,t*.035,t*.2,g4,6);for(let r=0;r<3;r++){let i=t*(.18+r*.24),a=t*(.25-r*.055),o=t*.36;e.cylinder(0,i+o/2,0,a,.01,o,r%2?n:2456156,7),e.cylinder(0,i+o*.72,0,a*.72,.01,o*.6,p4,7)}}function T4(e,t,n){let r=t/2;e.box(0,1.1,0,t,2.2,t*.8,g4),e.box(0,.3,0,t+.1,.6,t*.8+.1,9278156),e.prism([[-r,2.2],[r,2.2],[0,2.2+r*.8]],-t*.4,t*.8,g4);for(let n of[-1,1])e.at(n*r*.56,2.3+r*.42,0,{roll:-n*.68},()=>{e.box(0,0,0,r*1.62,.12,t*.98,8011562),e.box(0,.2,0,r*1.6,.3,+t,p4)});for(let i of[-r*.5,r*.5])for(let r of[.95,1.85]){e.box(i,r,t*.4+.02,.5,.5,.04,0xffd070,n);for(let n of[-1,1])e.box(i+n*.36,r,t*.4+.04,.16,.56,.04,0xd2495f)}e.box(0,1.42,t*.4+.24,t*.96,.08,.5,8011562),e.box(0,.62,t*.4+.03,.6,1.24,.05,_4)}var E4=22,D4=new mi,O4=class{mesh;seeds;constructor(e,t,n){let r=.034;this.mesh=new mo(new Go(r,r,r+n*.012),new Cp({color:0xffffff,opacity:.85}),t),this.seeds=Float32Array.from({length:t*3},(e,t)=>{let n=Math.sin(t*127.1+311.7)*43758.5453;return n-Math.floor(n)}),this.mesh.frustumCulled=!1,this.mesh.layers.set(1),this.mesh.userData.ghost=!0,e.add(this.mesh)}animate(e,t,n,r){if(this.mesh.visible=!Z.matches,Z.matches)return;let{seeds:i,mesh:a}=this;for(let o=0;o<a.count;o++){let s=(i[o*3]*E4+t)%E4,c=6-(i[o*3+1]*8+n*(.7+i[o*3]*.5))%8,l=s-E4;D4.position.set(e.x+(i[o*3+2]-.5)*17+Math.sin(n*.8+o)*.4,e.y+c+l*r-1.4,e.z+l),D4.updateMatrix(),a.setMatrixAt(o,D4.matrix)}a.instanceMatrix.needsUpdate=!0}};function k4({slope:e,shape:t},n,r){return r*e+t(n,r)}function A4(e,t,n,r=0){return[t,k4(e,t,n)+r,n]}function j4(e,t,n,r,i,a){let o=t.length/r;e.merged(()=>{for(let n=0;n<r;n++)for(let[r,s]of i){let i=-n*o,c=i-o;e.polygon([A4(t,r,i,.025),A4(t,r+s,i,.025),A4(t,r+s,c,.025),A4(t,r,c,.025)],a)}for(let i=0;i<r;i++)for(let r=1;r<n.length;r++){let a=-i*o,s=a-o,c=n[r-1],l=n[r],u=A4(t,c,a),d=A4(t,l,a),f=A4(t,c,s),p=A4(t,l,s);(i+r)%2?(e.polygon([u,d,p],p4),e.polygon([u,p,f],p4)):(e.polygon([u,d,f],p4),e.polygon([d,p,f],p4))}})}var M4=class{group=new hi;constructor(e,t){let n=new jh(this.group);for(let[e,[r,i,a,o,s]]of t.entries())C4(n,r,i,a,o,s,e*1.3+.4);n.finish(this.group).layers.set(2),e.add(this.group)}follow(e,t,n){this.group.position.set(0,e.y+n*70,e.z+Math.min(40,t*.04))}},N4=p4,P4=1845852,F4=0xfff3dc,I4=0xffc338,L4=0xf5384f,R4=2404516,z4=0xff7d4f,B4=9072608,V4=0xb4bdea,H4=0x9a5a38,U4=4027096,W4={expression:`grin`,pose:{leftX:.34,leftY:.42,leftZ:.1,rightX:-.34,rightY:.36,rightZ:.14,leftGrip:0,rightGrip:0,chestPitch:-.08}},G4={expression:`focus`,pose:{leftX:.1,leftY:.08,leftZ:.4,rightX:-.1,rightY:.08,rightZ:.4,leftElbow:.6,rightElbow:.6}},K4={expression:`shout`,pose:{leftX:.14,leftY:.1,leftZ:.22,rightX:-.14,rightY:.1,rightZ:.22,leftElbow:.9,rightElbow:.9,chestPitch:.14}},q4={expression:`shocked`,feet:{spread:.4,forward:.2,height:.2},pose:{hipY:-.3,chestPitch:-.3,chestRoll:.3,leftX:.5,leftY:.4,leftZ:0,rightX:-.5,rightY:.2,rightZ:.1,leftGrip:0,rightGrip:0}};function J4(e,t,n){let r=t/n*Math.PI*2;return Math.sin(r*2+e*.7)*.6+Math.sin(r*3-e*1.3)*.4}function Y4(e,t,n=.17,r=1.7){for(let i of[-1,1])e.box(i*n,.03,0,.13,.04,r,t),e.at(i*n,.1,r/2+.1,{pitch:-.62},()=>e.box(0,0,0,.12,.04,.3,t)),e.box(i*n,.06,-.05,.1,.05,.34,P4),e.box(i*n,.052,r*.3,.08,.01,.3,F4)}var X4=3.4,Z4=40,Q4=1.42,$4=3.1,e3=2.1,t3={length:Z4,slope:-.17,shape(e,t){let n=Math.abs(e);return-7.4+(n<6?0:(n-6)*.42+(n-6)**2*.012)+J4(e,t,Z4)*Math.min(1.6,.25+n*.07)}},n3={air:[[0,`#2f6fe0`],[.45,`#74b0f7`],[.8,`#cfe6ff`],[1,`#fff0d2`]],sun:[420,250],disc:`#fffbe6`,rays:`#ffffff2b`,cloud:`#ffffff`,ranges:[[`#f4f6ff`,`#b9c8f8`,`#9fb0ec`,`#8798dd`],[`#ffffff`,`#a6b8f5`,`#8292dc`,`#6a78c8`]]},r3={sun:[-.62,.66,.42],sunColor:0xfff0d8,sunStrength:1.1,skyShade:0x9db0f8,groundShade:0x9a96e8,rim:0xffe0b0,bloom:.26,saturation:1.14,shadowReach:15};function i3(){return Q(e=>{e.box(0,.44,.02,1.36,.1,.54,z4),e.at(0,.82,-.28,{pitch:-.14},()=>{e.box(0,0,0,1.36,.7,.09,z4);for(let t of[-.16,.16])e.box(0,t,.05,1.3,.05,.02,F4)});for(let t of[-1,1])e.box(t*.7,.62,-.02,.08,.5,.6,P4),e.box(t*.7,.88,.04,.12,.06,.66,F4),e.box(t*.38,.26,.38,.05,.34,.05,P4);e.box(0,.1,.44,1,.06,.16,P4),e.box(0,.5,-.4,1.4,.08,.08,P4),e.box(0,1.84,-.42,.1,2.7,.1,V4),e.at(0,1.2,-.42,{},()=>{for(let t of[-1,1])e.at(t*.34,-.3,0,{roll:t*.9},()=>e.box(0,0,0,.07,.9,.07,V4))}),e.box(0,$4,-.42,.34,.22,.56,P4);for(let t of[-.6,-.24])e.at(0,3.15,t,{roll:Math.PI/2},()=>e.cylinder(0,0,0,.12,.12,.16,I4,10));e.box(0,.06,.53,.5,.2,.02,I4)})}var a3={mount:i3,hip:-.34,feet:[.15,.16,.44],pose:{chestPitch:.04,leftX:.3,leftY:-.36,leftZ:.24,rightX:-.3,rightY:-.36,rightZ:.24,leftGrip:.8,rightGrip:.8}};function o3(e,t){let n=-t*.17;for(let r of[-1,1])e.at(r*4.8,n-1.6,t,{},()=>{e.cylinder(0,0,0,.34,.22,12.4,R4,12);for(let t=0;t<5;t++)e.cylinder(0,-4.6+t*2.3,0,.36,.36,.24,F4,12)}),e.at(r*4.1,n+3.2,t,{roll:r*.7},()=>e.box(0,0,0,.18,2.2,.2,R4));e.box(0,n+4.2,t,10.2,.34,.4,R4),e.box(0,n+4.5,t,10.4,.24,.5,N4);for(let r of[-2.1,0,e3]){e.box(r*Mh(),n+3.7,t,.5,.8,.12,P4);for(let i of[-.5,-.17,.17,.5])e.at(r*Mh(),n+$4-.04,t+i,{roll:Math.PI/2},()=>e.cylinder(0,0,0,.14,.14,.12,I4,10))}}function s3(e,t,n,r,i=0){e.at(t,k4(t3,t,n),n,{yaw:i},r)}function c3(e,t){j4(e,t3,[-34,-24,-17,-12,-8,-5,-2,1,4,7,10,14,19,26,34],10,[[-1.6,.16],[-1.2,.16],[.5,.16],[.9,.16],[2.2,.16],[2.6,.16]],0xb9c8f8);for(let t=0;t<30;t++)s3(e,(t%2?1:-1)*(7+t*37%100*.2),-(t*61%100)/100*Z4,()=>w4(e,4.6+t*29%100*.045,t%3?3116906:3644285));for(let[t,n,r]of[[-13.5,-9,.9],[14.5,-29,-1]])s3(e,t,n,()=>T4(e,5,.9),r);for(let[n,r,i,a,o]of[[q.traveller,q4,-1.4,-7,.5],[q.oliver,K4,3.2,-13,-.6],[q.consultant,W4,-4.4,-22,.9],[q.director,G4,4.6,-26,-.8],[q.ceo,q4,.8,-33,2.4]]){let s=th(n,r);s.position.set(i,k4(t3,i,a)+.05,a),s.rotation.y=o,t.add(s),s3(e,i,a,()=>Y4(e,[L4,I4,R4,U4,z4][Math.abs(Math.round(a))%5]),o)}s3(e,5.6,-6,()=>{e.cylinder(0,.5,0,.62,.62,1,N4,12),e.cylinder(0,1.3,0,.44,.44,.7,N4,12),e.cylinder(0,1.92,0,.32,.32,.5,N4,12),e.cylinder(0,2.24,0,.4,.4,.05,P4,12),e.cylinder(0,2.44,0,.26,.26,.4,P4,12),e.prism([[-.07,1.5],[.07,1.5],[.1,1],[0,.86],[-.1,1]],.42,.04,L4)},-.4),o3(e,-22)}function l3(){let e=Q(e=>{e.prism([[-1,.2],[1,.2],[1.16,.6],[1.16,1.9],[.9,2.2],[-.9,2.2],[-1.16,1.9],[-1.16,.6]],-.9,1.8,L4);for(let t of[-.91,.91])e.box(0,1.42,t,1.9,.8,.04,0xffe2a0,.7),e.box(0,1.42,t*1.02,.07,.84,.04,F4),e.box(0,.72,t*1.02,1.7,.36,.04,F4);for(let t of[-1,1])e.box(t*1.17,1.4,0,.04,.8,1.4,0xffe2a0,.7);e.box(0,2.3,0,2.1,.2,2,N4),e.box(0,2.74,0,.12,.9,.12,V4),e.box(0,3.16,0,.4,.24,.7,P4),e.cylinder(0,.3,1.2,.34,.4,.4,I4,14),e.cylinder(0,.5,1.2,.37,.37,.06,0xffe27a,14,.4),e.box(0,.1,1.1,1.5,.08,.6,P4)});new jh(e).sign(`FONDUE`,0,.72,.95,1.5,.28,F4,L4,0,.4);let t=th(q.chef,W4);return t.scale.setScalar(.8),t.position.set(0,.2,.1),e.add(t),e}function u3(){let e=Q(e=>{e.at(0,-.66,-1.06,{pitch:Math.PI/2},()=>{for(let t of[-1,1])e.box(t*.86,.3,0,.07,.7,.07,P4)}),e.at(0,-.66,-1.1,{roll:Math.PI/2},()=>e.cylinder(0,0,0,.045,.045,1.74,I4,10)),e.at(0,-1.5,-2.2,{yaw:Math.PI,pitch:.08},()=>Y4(e,L4,.24,1.8))});return e.userData.ghost=!0,e}function d3(){return Q(e=>{for(let t of[-2.1,0,e3,4.4])e.at(t*Mh(),$4-40*t3.slope,-40,{pitch:Math.atan(-t3.slope)+Math.PI/2},()=>e.cylinder(0,0,0,.05,.05,130,P4,6))})}function f3(e,t){return t*t3.slope}function p3(e,t){let n={x:0,y:Q4,z:0,yaw:0,pitch:0,roll:0,fov:58},{slope:r}=t3,i=new Rh(e,Z4,4,c3,Z4*r),a=new b4(e,n3,10),o=new M4(e,[[-46,-26,-88,30,46],[38,-28,-104,34,58],[-4,-34,-130,40,54],[74,-24,-92,26,36],[-82,-22,-104,28,42]]),s=new O4(e,90,X4),c=d3(),l=u3();e.add(c,l);let u=new Bh(l3(),n,f3,{side:4.4,forward:7,centre:1.3,radius:1.25,spin:1.2,hop:-.5}),d=new I_(e,t,X4*1.6,r,N_);return e.background=new U(3108832),e.fog=new Ci(0xd5e4ff,34,140),{lighting:r3,ride:a3,wind:new B(-1.4,0,2.4),floor:(e,t)=>k4(t3,e,t),view(e,t,r){let i=+!Z.matches,a=-t*X4;Object.assign(r,{x:0,y:f3(0,a)+Q4+Math.sin(t*1.1)*.03*i,z:a,yaw:Math.sin(t*.33)*.03*i,pitch:.1+Math.sin(t*.8)*.008*i,roll:Math.sin(t*.9)*.016*i,fov:58}),Object.assign(n,r)},place(e,r,i,a){let[o,s]=t.encounters[e].posts[r],c=Z.matches?0:Math.sin(i*1.3+r*2)*.05;a.x=o*Mh(),a.z=n.z-s,a.y=f3(0,a.z)+c,a.yaw=Math.atan2(n.x-a.x,n.z-a.z)*.5},animate(e,t){let u=t*X4;i.animate(u),a.follow(n,-r),o.follow(n,u,-r),s.animate(n,u,t,-r),c.position.set(0,f3(0,n.z),n.z),l.position.set(n.x,n.y,n.z),l.rotation.set(0,n.yaw,n.roll),d.animate(e,n)},piece:e=>e===1?u:void 0}}var m3=13,h3=36,g3=1.6,_3={length:h3,slope:.2,shape(e,t){let n=Math.abs(e);return n<4.7?0:Math.min(.8,(n-4.7)*.9)+Math.max(0,n-6)*.34+J4(e,t,h3)*Math.min(1.4,(n-4.7)*.14)}},v3={air:[[0,`#3f63d8`],[.4,`#8a9cf0`],[.72,`#ffc7a8`],[1,`#ffe6b0`]],sun:[1240,470],disc:`#fff6d2`,rays:`#ffe6a842`,cloud:`#fff1e2`,ranges:[[`#ffe9d6`,`#c3b8f0`,`#b3a5e2`,`#9789d2`],[`#fff6ea`,`#ab9ff0`,`#9384d6`,`#7768c2`]]},y3={sun:[.66,.5,.36],sunColor:0xffe0b4,sunStrength:1.12,skyShade:0x9a9ff4,groundShade:0x9f8ae0,rim:0xffc890,bloom:.3,saturation:1.16,shadowReach:14},b3=[[0,0],[.5,0],[.9,.14],[1.06,.36],[.84,.32],[.76,.54],[.54,.38],[.36,.5],[.2,.26]];function x3(){return Q(e=>{_h(e,P4),e.box(0,1.06,-.29,.5,.06,.1,L4);for(let t of[-1,1])e.box(t*.29,.66,-.02,.06,.05,.36,F4),e.box(t*.29,.57,-.1,.05,.16,.05,V4);e.box(0,.1,0,.62,.05,.4,I4),Y4(e,L4,.27,1.7);for(let t of[-1,1])e.at(t*.36,.04,-.1,{yaw:t>0?-.9:Math.PI+.9,scale:.8},()=>e.prism(b3,-.03,.06,0xffffff,.5))})}var S3={mount:x3,hip:-.34,feet:[.27,.2,.36],pose:{chestPitch:.1,leftX:.34,leftY:-.3,leftZ:.26,rightX:-.34,rightY:-.3,rightZ:.26,leftGrip:.8,rightGrip:.8}};function C3(e,t){return k4(_3,e,t)}function w3(e,t,n,r){e.at(t,C3(t,n),n,{},()=>{for(let t of[-.42,.42])e.cylinder(t,.85,0,.03,.03,1.7,r,6);e.box(0,1.2,0,.84,.7,.03,r),e.box(0,1.2,.02,.84,.12,.01,F4)})}function T3(e,t){j4(e,_3,[-34,-24,-17,-12,-8.4,-6,-4.7,-1.6,1.6,4.7,6,8.4,12,17,24,34],9,Array.from({length:12},(e,t)=>[-4.3+t*.74,.3]),0xcfd8fc);for(let t=0;t<30;t++){let n=(t%2?1:-1)*(8.4+t*37%100*.18),r=-(t*61%100)/100*h3;e.at(n,C3(n,r),r,{},()=>w4(e,3.8+t*29%100*.04,t%3?3116906:4169596))}for(let[t,n,r]of[[-4.5,-4,L4],[4.5,-13,U4],[-4.5,-22,L4],[4.5,-31,U4]])w3(e,t,n,r);for(let t of[-1,1])for(let n=0;n<6;n++){let r=-3-n*6,i=t*5.9;e.at(i,C3(i,r)+.36,r,{yaw:t*-Math.PI/2,roll:t*.2},()=>{e.box(0,.16,0,5.4,.74,.06,[L4,I4,R4,B4,z4,U4][(n+(t>0?3:0))%6]),e.box(0,.55,0,5.5,.06,.1,F4);for(let t of[-2.6,0,2.6])e.box(t,.02,-.05,.08,1.1,.08,P4)})}for(let[e,n,r,i]of[[q.oliver,W4,-6.7,-5],[q.consultant,K4,-6.8,-8],[q.traveller,W4,6.7,-7.4],[q.director,G4,6.8,-15],[q.vp,K4,-6.7,-19.4],[q.ceo,W4,6.8,-23],[q.waiter,W4,-6.8,-27.6],[q.brad,G4,6.7,-32.4]]){let a=th(e,n);a.position.set(r,C3(r,i)-.05,i),a.rotation.y=-Math.sign(r)*Math.PI/2+.4*Math.sign(r),t.add(a)}let n=C3(0,-18);for(let t=0;t<12;t++){let r=Math.PI*(t+.5)/12;e.at(Math.cos(r)*6.4,n+.6+Math.sin(r)*4.7,-18,{roll:r},()=>e.cylinder(0,0,0,.56,.56,1.72,t%2?L4:F4,12))}e.box(0,n+4.2,-17.6,6.4,.86,.12,P4),e.sign(`STRATEGY OFFSITE ↓ DOWN AS PLANNED`,0,n+4.2,-17.52,6.1,.62,P4,I4,0,.6),e.at(13.5,C3(13.5,-10),-10,{yaw:-.9},()=>T4(e,5,.7)),e.at(-15,C3(-15,-29),-29,{yaw:.9},()=>T4(e,5.6,.7))}function E3(){let e=new hi,t=Q(e=>{let t=new cc(1.15,2),n=t.attributes.position;e.merged(()=>{for(let t=0;t<n.count;t+=3){let r=[0,1,2].map(e=>{let r=1+Math.sin(n.getX(t+e)*5)*Math.cos(n.getY(t+e)*4+n.getZ(t+e)*3)*.05;return[n.getX(t+e)*r,n.getY(t+e)*r,n.getZ(t+e)*r]});e.polygon(r,N4)}}),t.dispose();for(let[t,n,r]of[[.4,.3,U4],[1.6,2,z4],[2.8,4,P4],[4.2,1.1,L4],[5.2,3.1,R4]])e.at(0,0,0,{pitch:t,yaw:n},()=>{e.box(0,1.36,0,.13,.62,.13,r),e.box(0,1.68,.06,.14,.1,.3,P4)});e.at(0,0,0,{pitch:2.1,yaw:.8},()=>{e.box(0,1.2,0,.7,.44,.2,9062954),e.box(0,1.46,0,.22,.1,.05,P4)}),e.at(0,0,0,{pitch:3.6,yaw:2.4},()=>e.box(0,1.3,0,.1,1.3,.04,I4))});return t.position.y=1.1,e.add(t),e}function D3(){let e=Q(e=>e.at(0,-1.52,-2.15,{yaw:Math.PI,pitch:-.05},()=>Y4(e,B4,.26,1.9)));return e.userData.ghost=!0,e}function O3(e,t){let n={x:0,y:g3,z:0,yaw:0,pitch:0,roll:0,fov:62},{slope:r}=_3,i=new Rh(e,h3,5,T3,h3*r),a=new b4(e,v3,26),o=new M4(e,[[-58,-34,-110,32,52],[52,-36,-120,36,60],[4,-44,-150,46,52],[90,-30,-110,28,44]]),s=new O4(e,120,m3),c=D3();e.add(c);let l=E3(),u=new Bh(l,n,C3,{side:3.9,forward:6.8,centre:1.1,radius:1.3,spin:.6,hop:.5}),d=new I_(e,t,m3,r,N_);return e.background=new U(4154328),e.fog=new Ci(0xf2d6e2,34,150),{lighting:y3,ride:S3,rush:.26,floor:C3,wind:new B(0,.6,7),view(e,t,i){let a=+!Z.matches,o=Math.sin(t*.72)*1.15*a,s=Math.cos(t*.72)*1.15*.72*a,c=-t*m3;Object.assign(i,{x:o,y:c*r+g3+Math.abs(Math.sin(t*5.1))*.03*a,z:c,yaw:-s*.12,pitch:-.17,roll:-s*.13,fov:62}),Object.assign(n,i)},place(e,r,i,a){let[o,s]=t.encounters[e].posts[r],c=Z.matches?0:Math.sin(i*1.5+r*2.1)*.32,{x:l,z:u}=Ih(n,(o+c)*Mh(),s+Math.sin(i*.9+r)*.25);a.x=l,a.z=u,a.y=C3(l,u),a.yaw=Math.atan2(n.x-l,n.z-u)*.6+(Z.matches?0:Math.cos(i*1.5+r*2.1)*.16)},animate(e,t){let u=t*m3;i.animate(u),a.follow(n,-r),o.follow(n,u,-r),s.animate(n,u,t,-r),l.children[0].rotation.x=-u/1.15,c.position.set(n.x,n.y,n.z),c.rotation.set(n.pitch*.6,n.yaw,n.roll,`YXZ`),d.animate(e,n)},piece:e=>e===1?u:void 0}}var k3=16,A3=40,j3={length:A3,slope:.05,shape(e,t){let n=Math.abs(e);return n<4.6?0:Math.min(.9,(n-4.6)*1.1)+Math.max(0,n-6)*.2+J4(e,t,A3)*Math.min(1.1,(n-4.6)*.16)}},M3={air:[[0,`#3a2f9a`],[.4,`#8a48b4`],[.68,`#f0648c`],[.88,`#ff9c6a`],[1,`#ffcf88`]],sun:[1e3,640],disc:`#ffe9b8`,rays:`#ffb87a3a`,cloud:`#ff8fa0`,ranges:[[`#ffb9b0`,`#9a72cc`,`#a56ab8`,`#7d55b0`],[`#ffa7a2`,`#7a5cc4`,`#7c4fae`,`#5c3f9c`]]},N3={sun:[-.5,.42,-.62],sunColor:0xffa988,sunStrength:1.14,skyShade:9340652,groundShade:9857228,rim:0xff9a70,bloom:.46,saturation:1.2,shadowReach:15};function P3(){let e=Q(e=>{e.merged(()=>{e.prism([[-.46,.34],[.46,.34],[.5,.6],[.34,.82],[-.34,.82],[-.5,.6]],-1.5,1.5,L4),e.at(0,.56,-1.62,{pitch:.5},()=>e.box(0,0,0,.72,.34,.7,L4))}),e.box(0,.8,.02,.62,.16,.72,P4),e.box(0,.8,-.8,.6,.16,.7,P4),e.at(0,1.1,-1.3,{pitch:-.5},()=>e.box(0,0,0,.66,.5,.03,0xbfe9ff,.3)),e.box(0,.5,.5,1,.1,.34,F4),e.box(0,.34,.68,1.1,.2,.06,P4);for(let t of[-1,1])e.box(t*.36,.5,.71,.2,.12,.03,0xff4a3a,1),e.at(t*.5,.12,-1.5,{pitch:0},()=>{e.box(0,0,0,.16,.06,1.2,I4),e.at(0,.1,-.68,{pitch:.6},()=>e.box(0,0,0,.15,.05,.34,I4))}),e.box(t*.42,.3,-1.4,.06,.4,.06,V4),e.at(t*.46,.02,.5,{yaw:t>0?-.8:Math.PI+.8,scale:.95},()=>e.prism(b3,-.03,.06,0xffe6f0,.4));e.box(0,.2,-.2,.5,.3,1.7,P4);for(let t=0;t<7;t++)e.box(0,.05,-1+t*.26,.52,.06,.08,5924528);e.box(0,.62,-1.96,.4,.1,.04,0xfff0b8,1)}),t=th(q.traveller,{expression:`focus`,feet:{spread:.2,forward:.26,height:.36},pose:{hipY:-.12,chestPitch:.3,leftX:.26,leftY:-.24,leftZ:.42,rightX:-.26,rightY:-.24,rightZ:.42}});return t.position.set(0,.02,-.72),t.rotation.y=Math.PI,e.add(t),e}var F3={mount:P3,hip:-.06,feet:[.2,.52,.46],pose:{chestPitch:.08,leftX:.32,leftY:-.34,leftZ:.2,rightX:-.32,rightY:-.34,rightZ:.2,leftGrip:.8,rightGrip:.8}};function I3(e,t){return k4(j3,e,t)}function L3(e,t,n){let r=I3(t,n);e.at(t,r,n,{},()=>{e.cylinder(0,.85,0,.05,.04,1.7,H4,6),e.cylinder(0,1.72,0,.09,.14,.2,P4,8);for(let[t,n,r]of[[0,1,0xff7a35],[1.1,.8,0xffa62b],[2.2,.56,0xffe27a]])e.at(0,1.8,0,{yaw:t,scale:n},()=>{e.prism([[-.06,0],[.06,0],[.17,.2],[.1,.4],[.02,.74],[-.08,.42],[-.17,.2]],-.03,.06,r,1)})}),e.glow(t,r+2.1,n,2.6,2.6,0xff8a3a,.42),e.pool(t,r+.03,n,5,5,0xff9a50,.34)}function R3(e,t){j4(e,j3,[-34,-24,-16,-11,-8,-6,-4.6,-1.6,1.6,4.6,6,8,11,16,24,34],10,[-3.1,-2.5,-1.2,-.6,.6,1.2,2.5,3.1].map(e=>[e,.26]),0xbdb8f6);for(let t=0;t<46;t++){let n=(t%2?1:-1)*(7+t*37%100*.17),r=-(t*61%100)/100*A3;e.at(n,I3(n,r),r,{},()=>w4(e,5.4+t*29%100*.05,t%3?2785148:3511178))}for(let t=0;t<5;t++)L3(e,-5.2,-4-t*8),L3(e,5.2,-8+-t*8+4);let n=I3(0,-26);for(let t of[-1,1])e.cylinder(t*5,n+2.4,-26,.3,.24,4.8,H4,8),e.at(t*4.2,n+4,-26,{roll:t*.8},()=>e.box(0,0,0,.2,2,.2,H4));e.at(0,n+4.7,-26,{roll:Math.PI/2},()=>e.cylinder(0,0,0,.28,.28,11.6,H4,8)),e.box(0,n+5.04,-26,11.4,.24,.6,N4),e.box(0,n+3.9,-25.9,5.4,.78,.12,P4),e.sign(`TRUST EXERCISE AHEAD`,0,n+3.9,-25.82,5.1,.56,P4,I4,0,.7);for(let t of[-3.6,3.6])e.box(t,n+4.2,-26,.03,.7,.03,P4),e.box(t,n+3.7,-26,.34,.42,.34,0xffd070,1),e.box(t,n+3.94,-26,.42,.08,.42,P4),e.glow(t,n+3.7,-25.8,1.6,1.6,0xffb060,.4);e.at(11,I3(11,-13),-13,{yaw:-1},()=>T4(e,5,1)),e.at(-12,I3(-12,-34),-34,{yaw:1},()=>T4(e,5.6,1));for(let[e,n,r,i]of[[q.waiter,q4,5.9,-18],[q.consultant,W4,-6,-10.6],[q.oliver,G4,-6,-20.4],[q.director,K4,6,-36]]){let a=th(e,n);a.position.set(r,I3(r,i)-.05,i),a.rotation.y=-Math.sign(r)*1.1,t.add(a)}}function z3(){return Q(e=>{for(let t of[-1,1]){e.box(t*.5,.14,0,.1,.08,2.9,I4),e.at(t*.5,.34,1.62,{pitch:-.8},()=>e.box(0,0,0,.1,.07,.6,I4));for(let n of[-1,0,1])e.box(t*.5,.28,n,.07,.24,.07,H4)}e.box(0,.44,0,1.24,.1,2.7,H4);for(let[t,n,r]of[[-.3,.8,.1],[.3,.86,-.1],[-.28,.1,0]])e.at(t,.74,n,{yaw:r},()=>{e.box(0,0,0,.54,.5,.54,0xc98a4a);for(let t of[-.14,.1])e.box(0,t,.275,.54,.06,.02,H4);for(let t=0;t<4;t++)e.cylinder(-.13+t%2*.26,.34,-.13+(t>>1)*.26,.06,.03,.24,3115612,8)});e.at(.12,1.12,-.6,{pitch:-1.2,yaw:.2},()=>{e.cylinder(0,0,0,.42,.42,1.5,3115612,14),e.cylinder(0,.98,0,.42,.14,.5,3115612,14),e.cylinder(0,1.44,0,.14,.14,.5,I4,12),e.cylinder(0,.05,0,.43,.43,.6,F4,14)})})}function B3(){let e=Q(e=>{e.prism([[-.62,-1.5],[.62,-1.5],[.5,-1.02],[.28,-.86],[-.28,-.86],[-.5,-1.02]],-2.3,.9,B4),e.box(0,-.88,-1.86,.3,.03,.8,I4),e.at(0,-.76,-1.36,{roll:Math.PI/2},()=>e.cylinder(0,0,0,.035,.035,1.24,P4,8));for(let t of[-1,1])e.at(t*.6,-.76,-1.36,{roll:Math.PI/2},()=>e.cylinder(0,0,0,.06,.06,.2,L4,10));e.box(0,-.9,-2.32,.44,.12,.04,0xfff0b8,1)});return e.userData.ghost=!0,e}function V3(e,t){let n={x:0,y:1.7,z:0,yaw:0,pitch:0,roll:0,fov:64},{slope:r}=j3,i=new Rh(e,A3,4,R3,A3*r),a=new b4(e,M3,14),o=new M4(e,[[-60,-20,-120,34,48],[56,-22,-126,36,56],[100,-18,-110,26,40]]),s=new O4(e,140,k3),c=B3();e.add(c);let l=new Bh(z3(),n,I3,{side:3.3,forward:6.6,centre:.9,radius:1.2}),u=new I_(e,t,k3,r,N_);return e.background=new U(3813274),e.fog=new Ci(0xd878a8,30,130),{lighting:N3,ride:F3,rush:.32,floor:I3,wind:new B(0,.4,8),view(e,t,i){let a=+!Z.matches,o=+Math.sin(t*.62)*a,s=Math.cos(t*.62)*.62*a,c=-t*k3,l=(Math.sin(t*27)*.008+Math.sin(t*43)*.005)*a,u=Math.max(0,Math.sin(t*1.9))*.05*a;Object.assign(i,{x:o,y:c*r+1.7+l+u,z:c,yaw:-s*.15,pitch:-.07+l*.3,roll:-s*.12,fov:64}),Object.assign(n,i)},place(e,r,i,a){let[o,s]=t.encounters[e].posts[r],c=Z.matches?0:Math.sin(i*1.2+r*2.1)*.28,{x:l,z:u}=Ih(n,(o+c)*Mh(),s+Math.sin(i*.8+r)*.3);a.x=l,a.z=u,a.y=I3(l,u)+(Z.matches?0:Math.max(0,Math.sin(i*3.1+r*1.7))*.07),a.yaw=Math.atan2(n.x-l,n.z-u)*.6},animate(e,t){let l=t*k3;i.animate(l),a.follow(n,-r),o.follow(n,l,-r),s.animate(n,l,t,-r),c.position.set(n.x,n.y,n.z),c.rotation.set(n.pitch*.5,n.yaw,n.roll*1.6,`YXZ`),u.animate(e,n)},piece:e=>e===1?l:void 0}}var H3=1.62,U3=58,W3=8,G3=7,K3=-31.5,q3=6.2,J3=2305902,Y3=0xfff0dc,X3=0xffc338,Z3=0xf5384f,Q3=0xc23a58,$3=2402204,e6=8019920,t6=0xa85a3a,n6=0xd98a4a,r6={sun:[.78,.38,.42],sunColor:0xffd2a0,sunStrength:1.18,skyShade:9867494,groundShade:0x9c66b4,rim:0xffb27a,shafts:.14,ceiling:5.4,bloom:.4,saturation:1.15,shadowReach:13,lamps:[[-5.4,3,-18,5.4],[0,4,-11,5],[0,2.8,-29,5]]},i6=[{at:0,x:-2.4,z:4.6,yaw:-.2},{at:2,x:-1.8,z:0,yaw:-.7,pitch:.02},{at:4.8,x:-2.6,z:-4.6,yaw:-.16},{at:7.6,x:-.3,z:-8.2,yaw:.2},{at:10,x:2.2,z:-10.8,yaw:.7,pitch:.03},{at:13.2,x:3.1,z:-15.4,yaw:.2},{at:15.6,x:1.7,z:-18,yaw:.03},{at:18.4,x:0,z:-20,yaw:0,pitch:.02},{at:22,x:0,z:-23.8,yaw:0}];function a6(){return Xh(1536,640,e=>{e.fillStyle=`#141d4a`,e.fillRect(0,0,1536,640),e.strokeStyle=`#2c3f86`,e.lineWidth=3;for(let t=0;t<1536;t+=96)e.strokeRect(t,0,1,640);for(let t=40;t<640;t+=80)e.strokeRect(0,t,1536,1);e.fillStyle=`#ffc338`,e.font=`96px Anton, sans-serif`,e.fillText(`PROJECT ATLAS`,44,118),e.fillStyle=`#fff3dc`,e.font=`168px Anton, sans-serif`,e.fillText(`$4.7B`,44,310),e.fillStyle=`#7dffb0`,e.font=`58px Anton, sans-serif`,e.fillText(`▲ SYNERGIES 47%`,44,392),e.fillStyle=`#ff7d8a`,e.fillText(`▼ SLEEP 100%`,44,470);for(let t=0;t<13;t++){e.fillStyle=t===12?`#f5384f`:t%2?`#2fc9b2`:`#3d72d8`;let n=60+t*t*2.4;e.fillRect(690+t*62,560-n,46,n)}e.strokeStyle=`#ffc338`,e.lineWidth=14,e.beginPath();for(let t=0;t<13;t++)e[t?`lineTo`:`moveTo`](713+t*62,500-t*t*2.5+Math.sin(t*2)*16);e.stroke(),e.fillStyle=`#f5384f`,e.fillRect(0,576,1536,64),e.fillStyle=`#ffffff`,e.font=`44px Anton, sans-serif`,e.fillText(`SIGNING 09:00  ·  DRAFT 47  ·  FINAL_FINAL_V2  ·  DO NOT PRINT  ·  PRINTING…`,36,624,1470)})}function o6(){return Xh(480,640,e=>{e.fillStyle=`#c23a58`,e.fillRect(0,0,480,640),Zh(e,240,300,700,20,`#ffc33855`),Qh(e,`#232f6e`,[[40,640],[70,470],[190,400],[290,400],[410,470],[440,640]]),Qh(e,`#fff3dc`,[[190,400],[240,520],[290,400]]),Qh(e,`#f5384f`,[[226,420],[254,420],[264,540],[240,580],[216,540]]),Qh(e,`#a8623a`,[[160,210],[320,210],[300,350],[270,420],[210,420],[180,350]]),Qh(e,`#fff0dc`,[[160,220],[80,190],[40,90],[110,150],[170,170]]),Qh(e,`#fff0dc`,[[320,220],[400,190],[440,90],[370,150],[310,170]]),Qh(e,`#7d4427`,[[200,350],[280,350],[270,420],[210,420]]),e.strokeStyle=`#ffc338`,e.lineWidth=9,e.beginPath(),e.arc(240,418,26,.2,Math.PI-.2),e.stroke(),Qh(e,`#1b2142`,[[186,262],[226,274],[222,288],[186,280]]),Qh(e,`#1b2142`,[[294,262],[254,274],[258,288],[294,280]])})}function s6(e,t){e.prism([[-.54,.16],[.54,.16],[.64,.62],[.62,1.12],[.42,1.36],[-.42,1.36],[-.62,1.12],[-.64,.62]],-.13,.26,t),e.prism([[-.42,.3],[.42,.3],[.5,.64],[.48,1.06],[.34,1.24],[-.34,1.24],[-.48,1.06],[-.5,.64]],.131,.02,X3),e.prism([[-.38,.34],[.38,.34],[.46,.64],[.44,1.04],[.31,1.2],[-.31,1.2],[-.44,1.04],[-.46,.64]],.14,.03,t),e.at(0,.82,.17,{},()=>Zv(e,.24,t,X3,.05));for(let n of[-1,1])e.box(n*.58,.56,-.4,.16,.5,.76,t),e.box(n*.58,.82,-.4,.2,.06,.8,X3);e.box(0,.44,-.4,1,.2,.72,t),e.cylinder(0,.24,-.3,.07,.07,.28,J3,10);for(let t=0;t<5;t++)e.at(Math.sin(t*1.257)*.2,.08,-.3+Math.cos(t*1.257)*.2,{yaw:t*1.257},()=>e.box(0,0,0,.07,.07,.42,J3))}function c6(e,t,n){e.at(t.x+Math.sin(t.yaw)*.62,0,t.z+Math.cos(t.yaw)*.62,{yaw:t.yaw},()=>{e.prism([[-.86,.1],[.86,.1],[.98,.92],[-.98,.92]],-.3,.6,t6),e.box(0,.05,0,1.6,.1,.5,X3),e.box(0,.97,0,2.16,.12,.92,9060148),e.box(0,1.04,0,2.1,.03,.86,0xc9734a),e.box(0,.86,.31,1.86,.04,.02,X3),e.at(0,.5,.3,{},()=>Zv(e,.25,J3,X3,.04));for(let t of[-1,1])e.box(t*.6,.5,.305,.4,.46,.02,9060148);e.box(.5,1.13,.1,.42,.14,.3,Y3),e.box(.5,1.23,.1,.38,.06,.27,[Z3,$3,e6][n%3]),e.box(-.52,1.1,.26,.36,.1,.03,X3),e.box(-.52,1.1,.28,.28,.05,.01,J3)})}function l6(e){e.merged(()=>{e.at(0,1.5,0,{pitch:Math.PI/2-.12},()=>{e.cylinder(0,0,0,.72,.62,2,n6,12),e.cylinder(0,1.1,0,.62,.4,.5,n6,12)}),e.at(0,1.62,1.2,{pitch:.5},()=>e.box(0,0,.2,.62,.8,.8,n6)),e.at(0,1.34,1.82,{pitch:.66},()=>e.prism([[-.3,.34],[.3,.34],[.2,-.36],[-.2,-.36]],-.2,.42,n6)),e.at(0,1.18,2.12,{pitch:.5},()=>e.box(0,-.12,.02,.34,.24,.2,0xb56f38))});for(let t of[-1,1]){e.at(t*.34,1.68,1.8,{},()=>{e.at(t*.16,.06,0,{roll:-t*1.1},()=>e.cylinder(0,.1,0,.1,.07,.34,X3,8)),e.at(t*.42,.3,.12,{roll:-t*.2,pitch:.3},()=>e.cylinder(0,.1,0,.07,.01,.44,X3,8))}),e.at(t*.4,.62,.74,{pitch:-.24},()=>e.box(0,0,0,.26,1.2,.34,n6)),e.at(t*.36,.62,-.8,{pitch:.3},()=>e.box(0,0,0,.26,1.2,.4,n6));for(let n of[.94,-1.02])e.box(t*.38,.07,n,.3,.14,.36,9263668)}e.at(0,2.1,-1.1,{pitch:-.7},()=>e.cylinder(0,.3,0,.05,.03,.9,0xb56f38,6)),e.at(0,2.42,-1.5,{},()=>e.cylinder(0,0,0,.1,.02,.24,9263668,6))}function u6(e){e.merged(()=>{e.cylinder(0,1.1,0,.7,.56,1.5,n6,12),e.cylinder(0,2,0,.56,.4,.4,n6,12),e.at(0,2.44,.06,{},()=>{e.cylinder(0,0,0,.44,.4,.56,n6,12),e.box(0,-.08,.4,.32,.24,.34,0xb56f38)});for(let t of[-1,1]){e.at(t*.28,2.78,.02,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.13,.13,.1,n6,10)),e.at(t*.66,1.9,.34,{roll:t*-.5,pitch:-1},()=>e.cylinder(0,.24,0,.2,.16,1,n6,8)),e.cylinder(t*.34,.28,.04,.3,.26,.56,n6,10);for(let n=-1;n<=1;n++)e.box(t*.98+n*.07,2.1,.9,.03,.16,.06,Y3)}}),e.box(0,2.4,.66,.12,.09,.06,J3)}function d6(e,t){e.box(0,.34,0,t,.68,t,J3),e.box(0,.72,0,t+.16,.1,t+.16,X3),e.box(0,.06,0,t+.2,.12,t+.2,X3)}var f6={expression:`grin`,pose:{leftX:.06,leftY:-.04,leftZ:.36,rightX:-.06,rightY:-.02,rightZ:.38,leftGrip:0,rightGrip:0,headPitch:-.08}},p6={expression:`out`,feet:{spread:.14,forward:.5,height:0},pose:{hipY:-.42,chestPitch:-.12,headRoll:.5,headPitch:.2,leftX:.2,leftY:-.42,leftZ:.3,rightX:-.2,rightY:-.42,rightZ:.3}},m6={expression:`worried`,pose:{chestPitch:.42,headPitch:.3,leftX:.18,leftY:-.3,leftZ:.42,rightX:-.1,rightY:-.24,rightZ:.44,rightPoint:1,rightTwist:1}},h6={expression:`shocked`,pose:{leftX:.22,leftY:.28,leftZ:.06,rightX:-.22,rightY:.28,rightZ:.06,leftElbow:1,rightElbow:1,chestPitch:.1}};function g6(e,t){let n=-12.25,r=38.5;e.mat(0,0,n,16.4,r,0xffdcc6);for(let t=0;t<r/2.2;t++)for(let n=0;n<7;n++){let r=-6.6+n*2.2+t%2*1.1,i=5.9-t*2.2;r<7&&e.polygon([[r,.003,i+.8],[r+.8,.003,i],[r,.003,i-.8],[r-.8,.003,i]],(t+n)%3?0xf2b9a8:e6)}for(let t of[-7.5,7.5])e.mat(t,.004,n,.2,r,X3);e.box(W3,.14,n,.4,.28,r,J3),e.box(W3,5.9,n,.4,.7,r,J3),e.box(W3,3.5,n,.12,.12,r,X3);for(let t=G3;t>=K3;t-=2.4)e.box(W3,q3/2,t,t%4.8?.1:.24,q3,t%4.8?.1:.3,X3);e.box(-8.1,q3/2,n,.2,q3,r,t6);for(let t=5.4;t>K3;t-=3.2)e.box(-7.94,2.6,t,.12,4.2,.24,9060148),e.box(-7.97,1.1,t-1.6,.06,1.4,2.5,0xc9734a);e.box(-7.95,2,n,.16,.1,r,X3),e.box(-7.95,5.7,n,.2,.16,r,X3),e.box(0,6.3,n,16.4,.2,r,9402584);for(let t=5.8;t>K3;t-=2.4)e.box(0,6.04,t,16,.32,.26,7034552);for(let t of[-3.4,3.4])e.box(t,5.86,n,.2,.12,r,X3);e.box(0,q3/2,7.1,16.6,q3,.2,t6);let i=o6();e.panel(i,-7.84,3.3,-3.2,1.9,2.5,Math.PI/2,.3),e.box(-7.92,3.3,-3.2,.12,2.8,2.2,X3);let a=a6();e.box(-7.9,3.1,-17.6,.2,4,9.2,J3),e.panel(a,-7.78,3.1,-17.6,8.8,3.66,Math.PI/2,.88),e.box(-7.8,1,-17.6,.4,.1,9.4,X3);let o=qv();Ah(t,o,420,184,{x:150,y:18,z:-26,yaw:-Math.PI/2}),Ah(t,o,420,184,{x:180,y:18,z:-210});let s=new jh(t);for(let e=0;e<20;e++){let t=(e*61+17)%100;Jv(s,36+e*37%100*.6,-64,14-e*4.6,9+t%4*2,44+t*.3+e*37%100*.22,t,[9269192,0xa878c4,7692472,0xc286b8][e%4])}for(let e=0;e<9;e++)s.at(24+e%3*9,-9+e*5%7,8-e*6.4,{yaw:-Math.PI/2},()=>Xv(s,0,0,0,1.3+e%3*.5));s.finish(t).layers.set(2)}function _6(e){e.box(0,q3/2,-31.6,16.6,q3,.2,e6);for(let t of[-1,1])e.at(t*1.05,0,-31.38,{},()=>{e.box(0,1.7,0,2,3.4,.14,t6),e.box(0,2.5,.08,1.5,1.2,.05,0xc9734a),e.box(0,.9,.08,1.5,1.2,.05,0xc9734a),e.box(-t*.84,1.6,.14,.08,.9,.1,X3)}),e.box(t*2.3,1.9,-31.3,.36,3.8,.4,X3),e.box(t*5,2.6,-31.4,2.8,3.6,.1,0x9f7fe0),e.box(t*5,2.6,-31.38,2.4,3.2,.1,7034552);e.box(0,3.86,-31.3,5,.36,.5,X3),e.at(0,4.85,-31.38,{},()=>{e.prism(Array.from({length:13},(e,t)=>[Math.cos(t/12*Math.PI)*1.9,-.8+Math.sin(t/12*Math.PI)*1.9]),0,.1,0xffc27a,.9);for(let t=0;t<7;t++)e.at(0,-.8,.12,{roll:(t-3)*.45},()=>e.box(0,.98,0,.07,1.9,.05,X3))}),e.sign(`BOARD APPROVAL REQUIRED`,0,3.42,-31.04,3.8,.4,Z3,Y3,0,.7)}function v6(){return Q(e=>{e.box(0,0,0,1.1,.4,.8,Y3),e.box(0,-.02,.42,1,.28,.04,J3),e.at(-.24,0,.48,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.17,.2,.2,J3,14)),e.at(-.24,0,.59,{pitch:Math.PI/2},()=>e.cylinder(0,0,0,.14,.14,.02,0xfff3c8,14,1)),e.box(.26,.04,.445,.28,.06,.01,8257456,1),e.box(0,2.4,0,.08,4.4,.08,J3),e.box(0,.26,0,.5,.14,.5,X3)})}function y6(e,t,n){Ph(i6,e,H3,U3,n)}function b6(e,t){let n=Lh(t,y6,()=>0),r=t.encounters.map(({at:e})=>{let t={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:U3};return y6(e,0,t),t}),i=new jh(e);g6(i,e),_6(i);let a=0;for(let[o,s]of n.entries())for(let[n,c]of s.entries()){let s={x:Math.sin(c.yaw),z:Math.cos(c.yaw)};if(c.stance===`desk`)(o+n)%2?i.at(c.x+s.x*.56,0,c.z+s.z*.56,{yaw:c.yaw},()=>s6(i,[Q3,$3,J3][a%3])):(c6(i,c,a),X(e,a%3?`glasses`:`bottles`,c.x+s.x*.6,1.06,c.z+s.z*.6,c.yaw)),a++;else if(c.stance!==`open`){let e=c.stance===`left`?-1:1,{x:a,z:s}=Ih(r[o],c.right+e*1.24*Mh(),t.encounters[o].posts[n][1]-.5);i.at(a,0,s,{},()=>{vh(i,1,.84,q3,Y3,X3),i.at(0,1.9,.44,{},()=>Zv(i,.34,J3,X3))})}}i.at(6.2,0,-10.8,{yaw:-1.9},()=>{d6(i,2.6),i.at(0,.77,0,{scale:1.05},()=>l6(i))}),i.at(-5.4,0,-28.4,{yaw:.6},()=>{d6(i,1.9),i.at(0,.77,0,{scale:.95},()=>u6(i))}),i.at(5.4,0,-28.4,{yaw:-.6,scale:.72},()=>{d6(i,2.6),i.at(0,.77,0,{},()=>l6(i))});for(let[e,t,n,r]of[[5.6,.4,2.2,$3],[6.2,-4.8,1.7,Q3],[-6,-7.8,-1.8,J3],[5.9,-17.6,1.6,e6],[5.8,-21.4,1.4,Q3]])i.at(e,0,t,{yaw:n},()=>s6(i,r));for(let[e,t]of[[-6.8,1.4],[6.9,2.6],[-6.9,-23.6],[6.8,-24.4]])i.at(e,0,t,{scale:1.7},()=>yh(i));for(let[t,n,r]of[[-6.6,-10.4,`vase`],[-6.6,-24.8,`lamp`]])i.at(t,0,n,{},()=>{i.cylinder(0,.45,0,.3,.24,.9,t6,12),i.cylinder(0,.92,0,.36,.36,.05,X3,14)}),X(e,r,t,.95,n,0,1.3);for(let[t,n,r,i,a]of[[q.ceo,p6,5.7,.2,-.9],[q.director,m6,-5.6,-11.8,-1.9],[q.oliver,h6,5.2,-14.4,-2.4],[q.waiter,f6,-6.6,-4.8,1.4],[q.vp,h6,-3.6,-29.6,.3]]){let o=th(t,n);o.position.set(r,0,i),o.rotation.y=a,e.add(o)}i.dress();let o=new Map([[1,new Vh(qh(),r[1],6.2,3.9,.5,1.15)]]);for(let t of o.values())e.add(t.object);for(let t of[-1.6,-24.6]){let n=qh();n.position.set(0,4.7,t),e.add(n)}let s=L_(e,t,y6,()=>5.2,.6,v6);return e.background=new U(3492024),e.fog=new Ci(0xf0a8b8,30,150),{lighting:r6,view:y6,floor:()=>0,place(e,t,r,i){Object.assign(i,n[e][t])},animate(e){for(let t of s)t.animate(e)},piece:e=>o.get(e)}}var x6=1.62,S6=58,C6=4,w6=1.35,T6=9.4,E6=-22.5,D6=7,O6=-47,k6=1845852,A6=0xfbf1ec,j6=0xf6f2ff,M6=0xd4473f,N6=0xf5384f,P6=0xffc338,F6=2402204,I6=0xff8a5c,L6={sun:[.82,.44,.34],sunColor:0xffe0bc,sunStrength:1.16,skyShade:0x9a96e4,groundShade:9859264,rim:0xff9fc4,shafts:.18,ceiling:4.9,bloom:.46,saturation:1.14,shadowReach:11,lamps:[[0,3,-2,3.6],[0,3,-9,3.6],[0,3.4,-23,5],[0,3,-36,3.6],[0,3,-44,4.6]]},R6=[{at:0,x:0,z:4,yaw:0},{at:2,x:0,z:0,yaw:0},{at:6,x:0,z:-7,yaw:0},{at:7.6,x:0,z:-10,yaw:0},{at:10,x:-.6,z:-14.4,yaw:-.16,pitch:.05},{at:12.4,x:.9,z:-18.6,yaw:-.06},{at:14.6,x:2.9,z:-23.6,yaw:.1},{at:16.8,x:0,z:-29.6,yaw:0},{at:19,x:0,z:-34.4,yaw:0},{at:22,x:0,z:-40,yaw:0}],z6=[4643048,5938421,9074928,0xc46ae0,0xf5609c,0xff8a5c,0xffc338],B6=(e,t)=>[Math.cos(e)*t,w6+Math.sin(e)*t],V6=18,H6=-.35,U6=e=>H6+e/V6*(Math.PI-2*H6);function W6(e,t,n,r,i){let a=[];for(let o=n;o>r+.01;o-=i){let r=o-i,s=Math.round((n-o)/i)%2==1;for(let e=0;e<V6;e++){if(s&&e>=1&&e<=4)continue;let[n,i]=B6(U6(e),C6),[a,c]=B6(U6(e+1),C6);t.polygon([[n,i,r],[n,i,o],[a,c,o],[a,c,r]],e%2?A6:0xf1e8f8)}s&&(a.push((o+r)/2),G6(t,(o+r)/2,i));let c=z6[Math.abs(Math.round(o/i))%z6.length];for(let t=0;t<V6;t++){let n=U6(t),r=U6(t+1),i=3.9;e.prism([B6(n,i),B6(n,C6),B6(r,C6),B6(r,i)],o-.09,.18,c,.92)}}return a}function G6(e,t,n){let[r,i]=B6(U6(1),C6),[a,o]=B6(U6(5),C6),s=Math.hypot(a-r,o-i),c=n/2,l=1.02,u=Array.from({length:13},(e,t)=>{let n=Math.PI*(t/12-.5);return[Math.cos(n)*l,Math.sin(n)*l]});e.at((r+a)/2,(i+o)/2,t,{yaw:-Math.PI/2},()=>e.at(0,0,0,{pitch:Math.atan2(r-a,o-i)},()=>{e.merged(()=>{e.prism([[0,-s/2],[c,-s/2],[c,s/2],[0,s/2],...[...u].reverse()],-.1,.12,j6),e.prism([[0,s/2],[-c,s/2],[-c,-s/2],[0,-s/2],...u.map(([e,t])=>[-e,t])],-.1,.12,j6)});for(let t=0;t<24;t++){let n=t/24*Math.PI*2,r=(t+1)/24*Math.PI*2,i=1.1600000000000001;e.prism([[Math.cos(n)*l,Math.sin(n)*l],[Math.cos(n)*i,Math.sin(n)*i],[Math.cos(r)*i,Math.sin(r)*i],[Math.cos(r)*l,Math.sin(r)*l]],.02,.07,P6)}}))}function K6(e,t,n,r){let i=new ws([[n,-2],[n,7],[r,7],[r,-2]].map(([e,t])=>new z(-e,t)));for(let e of t){let t=new Cs;t.absarc(-e,2.3,1.05,0,Math.PI*2,!0),i.holes.push(t)}let a=new Va(new uc(i,20),new yp({doubleSided:!0}));a.rotation.y=Math.PI/2,a.position.x=3.9,a.layers.set(3),e.add(a)}function q6(){let e=Xh(128,256,e=>{e.fillStyle=`#5663a8`,e.fillRect(0,0,128,256);for(let t=0;t<4;t++)e.fillStyle=`#7d8ad0`,e.fillRect(0,t*64,128,50),e.fillStyle=`#ffc338`,e.fillRect(0,t*64+50,128,5)});return e.wrapS=e.wrapT=it,e}var J6=class{material=new yp({map:q6(),glow:.16});length;constructor(e,t,n,r){this.length=n-r;let i=(n+r)/2;for(let a of[-1,1]){let o=new Va(new lc(1.5,this.length),this.material);o.rotation.x=-Math.PI/2,o.position.set(a*2.1,.05,i),e.add(o);for(let n of[a*1.24,a*2.96]){t.box(n,.04,i,.2,.12,this.length,k6),t.box(n,.98,i,.12,.09,this.length,k6),t.box(n,1.03,i,.05,.02,this.length,N6);let r=wp(new lc(this.length,.86),{color:0xbfe9ff,opacity:.16});r.position.set(n,.52,i),r.rotation.y=a*-Math.PI/2,r.userData.ghost=!0,e.add(r)}for(let e of[n,r])t.box(a*2.1,.03,e,1.9,.06,.5,P6)}}animate(e){this.material.window.value.set(0,Z.matches?0:e*.42%1,1,this.length/2.4)}};function Y6(){let e=Xh(1024,512,e=>{e.fillStyle=`#3f8fe0`,e.fillRect(0,0,1024,512),e.fillStyle=`#57c98f`;for(let t of[[[70,120],[200,70],[330,90],[290,190],[230,230],[250,280],[190,240],[120,210]],[[250,290],[340,300],[350,360],[290,470],[262,400]],[[470,110],[560,80],[590,140],[520,190],[470,170]],[[470,210],[580,200],[640,270],[590,400],[540,440],[520,330],[460,280]],[[600,100],[800,60],[940,120],[900,210],[820,250],[780,300],[720,230],[640,200]],[[820,340],[930,330],[950,400],[850,420]]]){e.beginPath();for(let[n,[r,i]]of t.entries())e[n?`lineTo`:`moveTo`](r,i);e.fill()}e.strokeStyle=`#ffffff44`,e.lineWidth=3;for(let t=0;t<=12;t++)e.strokeRect(t*85.3,0,1,512);for(let t=1;t<6;t++)e.strokeRect(0,t*85.3,1024,1);e.fillStyle=`#ff4d5e`;for(let[t,n]of[[250,170],[500,140],[540,180],[790,230],[900,370],[700,200],[300,360],[180,190]])e.beginPath(),e.arc(t,n,11,0,7),e.fill()});return e.wrapS=it,e}var X6=24;function Z6(e,t=T6){let n=e/X6*Math.PI*2;return[Math.sin(n)*t,E6+Math.cos(n)*t]}function Q6(e,t){for(let e=0;e<X6;e++){let[n,r]=Z6(e),[i,a]=Z6(e+1),o=(e+.5)/X6*Math.PI*2,s=Math.abs(Math.sin(o))<.42;t.polygon([[0,0,E6],[n,0,r],[i,0,a]],e%2?0xfbe9da:0xf0cdbd);let c=Math.hypot(i-n,a-r);if(s){let e=Math.sign(Math.cos(o));t.at((n+i)/2,5.9,(r+a)/2,{yaw:o},()=>t.box(0,0,0,c+.06,1.2,.3,e>0?A6:j6))}else t.at((n+i)/2,0,(r+a)/2,{yaw:o},()=>{t.box(0,.3,0,c,.6,.34,j6),t.box(0,.62,-.06,c+.04,.08,.5,M6),t.box(0,6.2,0,c+.05,.9,.3,j6);for(let e of[2.4,4.2])t.box(0,e,0,c,.07,.08,k6);t.box(c/2,3.3,0,.14,5.6,.2,k6)});t.polygon([[i,6.5,a],[n,6.5,r],[n*.42,7.7,E6+(r-E6)*.42],[i*.42,7.7,E6+(a-E6)*.42]],e%2?0xf0e8fa:A6);let[l,u]=Z6(e,T6*.42),[d,f]=Z6(e+1,T6*.42);t.at((l+d)/2,7.6,(u+f)/2,{yaw:o},()=>t.box(0,0,0,Math.hypot(d-l,f-u)+.05,.24,.2,z6[e%z6.length],.9))}for(let[e,n]of[[5.4,P6],[5.2,M6],[2.4,P6],[2.2,A6]])t.cylinder(0,.004+(5.4-e)*.002,E6,e,e,.008,n,36);let n=new Va(new fc(2.05,28,18),new yp({map:Y6(),glow:.22,group:.3}));n.position.set(0,4.5,-24.1),n.rotation.z=.3,e.add(n),t.at(0,4.5,-24.1,{},()=>{for(let e=0;e<30;e++){let n=e/30*Math.PI*2;t.at(Math.sin(n)*2.6,Math.cos(n)*2.6,0,{roll:-n},()=>t.box(0,0,0,.56,.1,.16,P6))}t.box(0,2.8,0,.06,1.6,.06,k6)}),t.sign(`87 OFFICES · ONE STAPLER`,0,1.42+.4,-23.7,3.6,.34,k6,P6,0,.8),t.box(0,1.82,-23.77,3.8,.5,.1,k6);for(let e of[-1,1])t.box(e*1.4,.8,-23.77,.08,1.7,.08,k6);return n}function $6(e){let t=D_();for(let n of[-1,1])Ah(e,t,260,58,{x:n*80,y:15,z:-24,yaw:-n*Math.PI/2});Ah(e,t,260,58,{y:15,z:-150});let n=new jh(e);n.mat(0,C_,-22,170,120,0xb9b8e6);for(let e of[-16,16,-44,44])n.mat(e,C_+.02,-22,.6,120,P6);n.at(0,0,0,{yaw:Math.PI},()=>{for(let[e,t]of[[2,N6],[27,F6]])n.at(-7,0,0,{},()=>O_(n,e,t))}),n.at(-7,0,0,{},()=>O_(n,-24,8015812)),n.finish(e).layers.set(2)}var eb=[[`LEVERAGE`,`IS A LOVE|LANGUAGE`,`#f5609c`],[`WE BUY`,`THE DIP.|AND THE CHIPS.`,`#7a4fd0`],[`REST IS`,`A RUNNER-UP|PRIZE`,`#24a79c`]];function tb([e,t,n]){return Xh(290,640,r=>{r.fillStyle=n,r.fillRect(0,0,290,640),Zh(r,250,90,800,18,`#ffffff2e`),r.fillStyle=`#ffffff`,r.font=`88px Anton, sans-serif`,r.fillText(e,20,330,250),r.fillStyle=`#ffe27a`,r.font=`46px Anton, sans-serif`;for(let[e,n]of t.split(`|`).entries())r.fillText(n,20,404+e*56,250);r.fillStyle=`#ffffffc0`,r.font=`28px Anton, sans-serif`,r.fillText(`BULL & BEAR`,20,606)})}var nb={expression:`out`,pose:{chestPitch:.1,headPitch:.4,headRoll:.3,leftX:.3,leftY:-.46,rightX:-.3,rightY:-.46}},rb={expression:`shocked`,feet:{spread:.12,forward:.3,height:0},pose:{chestPitch:.2,leftX:.3,leftY:-.1,leftZ:.4,rightX:-.3,rightY:-.2,rightZ:-.1,leftGrip:1,rightGrip:1}},ib={expression:`shocked`,pose:{chestPitch:-.1,leftX:.56,leftY:.1,leftZ:-.06,rightX:-.56,rightY:.16,rightZ:-.06,leftGrip:0,rightGrip:0}};function ab(e){for(let t of[-2.1,0,2.1]){for(let n=0;n<16;n++)e.box(t,.1+n*.24,-44-n*.42,1.5,.24,.44,n%2?9411282:0xb9c4ea);for(let n of[-1,1])e.at(t+n*.86,2.3,-47.3,{pitch:Math.atan2(.24,.42)},()=>{e.box(0,0,0,.14,.9,8.2,t?F6:M6),e.box(0,.52,0,.18,.12,8.3,k6)})}e.polygon([[-5,0,-51.2],[5,0,-51.2],[5,7,-51.2],[-5,7,-51.2]],0xffd890,.8),e.sign(`DEPARTURES ↑`,0,3.5,-43.5,3.6,.6,k6,P6,0,.9),e.box(0,3.5,-43.57,3.8,.78,.1,k6)}function ob(e,t,n){Ph(R6,e,x6,S6,n)}function sb(e,t){let n=Lh(t,ob,()=>0),r=t.encounters.map(({at:e})=>{let t={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:S6};return ob(e,0,t),t}),i=new jh(e),a=new jh(e),o=2.6,s=E6+Math.sqrt(T6**2-C6**2),c=E6-Math.sqrt(T6**2-C6**2),l=[...W6(i,a,D6,s-.4,o),...W6(i,a,c+.6,O6,o)];a.finish(e).layers.set(2),K6(e,l,11,s),K6(e,l,c,-53);for(let[e,t]of[[9,s],[c,O6]]){i.mat(0,0,(e+t)/2,7.6,e-t,0xf0cdbd),i.mat(0,.012,(e+t)/2,2.1,e-t,M6);for(let n of[-1.05,1.05])i.mat(n,.016,(e+t)/2,.1,e-t,P6)}let u=[new J6(e,i,D6,s-.2),new J6(e,i,c+.2,-42.4)],d=Q6(e,i);$6(e),ab(i),i.box(0,2,7.6,9,7,.2,A6);for(let[e,a]of n.entries())for(let[n,o]of a.entries()){if(o.stance===`open`||o.stance===`desk`)continue;let a=o.stance===`left`?-1:1,{x:s,z:c}=Ih(r[e],o.right+a*1.02*Mh(),t.encounters[e].posts[n][1]-.5);i.at(s,0,c,{yaw:r[e].yaw},()=>{i.box(0,1.4,0,.96,2.8,.56,k6),i.box(0,2.76,0,1.04,.12,.64,P6),i.box(0,.12,0,1.04,.24,.64,P6)}),i.panel(tb(eb[(e+n)%eb.length]),s+Math.sin(r[e].yaw)*.29,1.6,c+Math.cos(r[e].yaw)*.29,.86,1.9,r[e].yaw,.75)}for(let[t,n]of[[-6.9,-19],[6.9,-19.4],[-7,-26.4],[7,-26]])X(e,`plant`,t,0,n,0,1.5);for(let[t,n,r]of[[-5.4,-28.4,`suitcase`],[5.2,-28.8,`suitcase`],[5.8,-16.4,`suitcase`],[0,-24.9,`trophy`]])X(e,r,t,0,n,t);for(let e of[-1,1])i.at(e*6.2,0,-22.3,{yaw:-e*Math.PI/2},()=>{for(let t=0;t<4;t++)i.box(-1.05+t*.7,.4,0,.62,.14,.6,e>0?F6:I6),i.at(-1.05+t*.7,.76,-.3,{pitch:-.16},()=>i.box(0,0,0,.62,.66,.1,e>0?F6:I6));i.box(0,.2,0,2.9,.2,.12,k6)});for(let e of[-3.4,3.4])i.at(e,0,-42.6,{scale:1.2},()=>yh(i));for(let[t,n,r,i,a,o]of[[q.traveller,nb,2.1,-9.4,0,.06],[q.oliver,rb,-2.1,-11.4,Math.PI,.06],[q.director,ib,-5.9,-22.6,Math.PI/2,0],[q.traveller,ib,5.9,-21.6,-Math.PI/2,0],[q.waiter,rb,-3.4,-25.6,2.4,0],[q.consultant,nb,-2.1,-42,0,.06]]){let s=th(t,n);s.position.set(r,o,i),s.rotation.y=a,e.add(s)}i.dress();let f=new Map([[1,new zh(Wh(),r[1],5.6,.8)]]);for(let t of f.values())e.add(t.object);let p=L_(e,t,ob,()=>4.6);return e.background=new U(6000616),e.fog=new Ci(0xf4d8d8,26,100),{lighting:L6,view:ob,floor:()=>0,place(e,t,r,i){Object.assign(i,n[e][t])},animate(e,t){for(let e of u)e.animate(t);for(let t of p)t.animate(e);d.rotation.y=Z.matches?0:t*.18},piece:e=>f.get(e)}}var cb={bullpen:Wg,corner:Wg,checkin:u0,walkway:sb,escalator:r2,chase:v1,cabin:x_,dining:Wv,courses:lv,kitchen:f4,lift:p3,piste:O3,pursuit:V3,elevator:Cy,penthouse:b6,helipad:M2},lb={brad:`Brad · Associate`,victoria:`Victoria · VP`,richard:`Richard · MD`,oliver:`Oliver · Intern`,ceo:`The CEO`,you:`You · Analyst`},ub={intro:[{kind:`card`,loc:`THE BULLPEN`,time:`FRIDAY · 5:59 PM · NEW YORK`,awake:11},{kind:`beat`,text:`Project Atlas. A $47 billion acquisition nobody understands. You’ve just packed your bag.`},{kind:`line`,speaker:`brad`,text:`Still online?`,mood:`smug`,zoom:!0},{kind:`line`,speaker:`you`,text:`Just heading out.`},{kind:`line`,speaker:`brad`,text:`Perfect.`,mood:`smug`,zoom:!0},{kind:`beat`,text:`DECK PANIC!`,zoom:!0,stamp:!0},{kind:`card`,loc:`THE BULLPEN`,time:`FRIDAY · 6:01 PM`,awake:11}],airport:[{kind:`line`,speaker:`richard`,text:`Great work, Brian. London presentation tomorrow.`},{kind:`line`,speaker:`you`,text:`Who’s presenting?`},{kind:`line`,speaker:`richard`,text:`We are. Bring your laptop.`,mood:`urgent`,zoom:!0},{kind:`card`,loc:`JFK AIRPORT`,time:`SATURDAY · 6:03 AM · NEW YORK`,awake:23},{kind:`line`,speaker:`victoria`,text:`Left a few comments. Don’t be overwhelmed by the number.`,mood:`annoyed`},{kind:`beat`,text:`347 unread comments.`,zoom:!0,stamp:!0},{kind:`beat`,text:`Flight 2207 to London. Final boarding. Four minutes.`,zoom:!0}],gate:[{kind:`beat`,text:`GATE A2 → GATE F87.`,zoom:!0,stamp:!0},{kind:`beat`,text:`Nine terminals. Three minutes. One tray of spilled hummus.`}],cabin:[{kind:`card`,loc:`BUSINESS CLASS`,time:`SATURDAY · 7:40 AM · OVER THE ATLANTIC`,awake:25},{kind:`beat`,text:`Silence. Then the seat in front reclines.`},{kind:`line`,speaker:`richard`,text:`Have you got a minute?`,mood:`smug`,zoom:!0}],dinner:[{kind:`line`,speaker:`richard`,text:`The flight’s seven hours.`},{kind:`line`,speaker:`you`,text:`Finally.`},{kind:`line`,speaker:`richard`,text:`Plenty of time to rebuild the model.`},{kind:`card`,loc:`LONDON`,time:`SATURDAY · 8:30 PM`,awake:33},{kind:`line`,speaker:`richard`,text:`Lovely restaurant, isn’t it?`,mood:`relaxed`},{kind:`beat`,text:`A table for twelve. And a separate table for you and your laptop.`},{kind:`line`,speaker:`you`,text:`Yep. On it.`,mood:`exhausted`,zoom:!0}],alps:[{kind:`card`,loc:`SWISS ALPS`,time:`SUNDAY · 7:00 AM`,awake:42},{kind:`line`,speaker:`richard`,text:`The CEO’s skiing, Kevin. Present on the way down.`},{kind:`line`,speaker:`ceo`,text:`Keep up!`,mood:`relaxed`,zoom:!0},{kind:`beat`,text:`Pitching Project Atlas mid-descent, laptop balanced on a ski pole.`},{kind:`line`,speaker:`you`,text:`Yep. On it.`,mood:`exhausted`}],closing:[{kind:`card`,loc:`LONDON HQ`,time:`MONDAY · 8:59 AM`,awake:69},{kind:`line`,speaker:`richard`,text:`Ladies and gentlemen — Project Atlas.`,mood:`urgent`,zoom:!0},{kind:`beat`,text:`Four complete rebuilds. One signature left.`},{kind:`line`,speaker:`you`,text:`Yep. On it.`,mood:`delirious`,zoom:!0}],ending:[{kind:`card`,loc:`LONDON HQ`,time:`MONDAY · 9:00 AM`,awake:69},{kind:`line`,speaker:`ceo`,text:`Interesting.`},{kind:`line`,speaker:`richard`,text:`Thank you.`},{kind:`line`,speaker:`ceo`,text:`We’ve decided to pursue organic growth.`,mood:`flat`},{kind:`beat`,text:`DEAL CANCELLED.`,zoom:!0,stamp:!0},{kind:`line`,speaker:`brad`,text:`Still online?`,mood:`smug`,zoom:!0},{kind:`beat`,text:`Written by everyone who missed dinner. Directed by exhaustion. Starring you — still online.`}]},db={office:[[`brad`,`Just at the gym. The client loved the deck.`],[`you`,`Seriously?`],[`brad`,`Yeah. They just want everything changed.`]],chase:[[`brad`,`You sound out of breath.`],[`you`,`I’m running to the gate!`],[`brad`,`Right. While you’re doing that, could you pull some comps?`]],dinner:[[`victoria`,`These blues aren’t the same blue.`],[`oliver`,`I restored the master. I’ll fix the colours.`]],alps:[[`richard`,`How’s the model, Trevor?`],[`oliver`,`Already rebuilt it. And got legal to sign off.`]],closing:[[`oliver`,`I found a billion-dollar error in their math. Fixed it.`],[`brad`,`Great. Anyway, back to my massage.`]],accurate:[[`oliver`,`You cleared six in a row. Can you teach me that?`]],miss:[[`oliver`,`Wrong recipient! I’ll recall it.`]],damage:[[`victoria`,`Please take me off this email chain.`]],reload:[[`oliver`,`I think I saved over the master.`]],dodge:[[`brad`,`Great timing. Just getting out of the pool.`]]},fb=2200,pb=`<svg viewBox="0 0 24 24"><path d="M6 3q4 0 4 4t2 5 5 2 4 4q0 3-3 3Q4 21 3 7q0-4 3-4z"/></svg>`;function mb(e){return Math.min(7e3,Math.max(1200,e.length*48+700))}function hb(e){if(e.kind===`card`){let t=e.awake>=48?` critical`:``;return`<div class="panel card"><div class="loc">${e.loc}</div><div class="time">${e.time}</div><div class="awake${t}">AWAKE <b>${e.awake}H</b></div></div>`}return e.kind===`beat`?`<div class="panel beat${e.zoom?` zoom`:``}${e.stamp?` stamp`:``}"><p class="cap">${e.text}</p></div>`:`<div class="panel line speaker-${e.speaker}${e.zoom?` zoom`:``}">
    <div class="bubble"><b class="name">${lb[e.speaker]}</b><p class="sub">${e.text}</p></div>
  </div>`}var gb=class{active=!1;panel;paused=!1;panels=[];index=0;doneFn;timer=0;deadline=0;pendingFn=null;remaining=0;modalEl;stage;dots;phoneEl;constructor(){let e=document.createElement(`div`);e.innerHTML=`
      <div class="story-modal" hidden>
        <div class="bars"></div>
        <div class="stage"></div>
        <div class="dots"></div>
        <div class="controls">
          <button class="skip">Skip ▸▸</button>
        </div>
      </div>
      <div class="story-phone" hidden><div class="card">
        <div class="ring">${pb}</div>
        <img class="portrait" alt="">
        <div class="info"><b class="name"></b><p class="sub"></p></div>
        <button class="dismiss" aria-label="Dismiss">×</button>
      </div></div>`,document.body.append(...e.children),this.modalEl=document.querySelector(`.story-modal`),this.stage=this.modalEl.querySelector(`.stage`),this.dots=this.modalEl.querySelector(`.dots`),this.phoneEl=document.querySelector(`.story-phone`),this.modalEl.addEventListener(`pointerdown`,e=>e.stopPropagation()),this.modalEl.addEventListener(`pointerup`,e=>e.stopPropagation()),this.modalEl.addEventListener(`click`,e=>{e.stopPropagation(),e.target.closest(`button`)||this.skipCurrent()}),this.modalEl.querySelector(`.skip`).onclick=e=>{e.stopPropagation(),this.skipAll()},window.addEventListener(`keydown`,e=>{this.active&&[`Escape`,`Space`,`Enter`].includes(e.code)&&(e.code===`Enter`&&this.modalEl.contains(e.target)||(e.preventDefault(),e.stopImmediatePropagation(),e.repeat||(e.code===`Escape`?this.skipAll():this.skipCurrent())))},!0),this.phoneEl.querySelector(`.dismiss`).onclick=e=>{e.stopPropagation(),this.dismissCall()}}scene(e,t){this.dismissCall(),this.panels=ub[e],this.index=0,this.doneFn=t,this.active=!0,this.modalEl.hidden=!1,this.updateDots(),this.panels.length?this.renderPanel():this.finish()}call(e){this.active||(this.dismissCall(),this.phoneEl.hidden=!1,this.phoneLine(e,0))}phoneLine(e,t){let n=db[e],[r,i]=n[t];this.phoneEl.querySelector(`.name`).textContent=lb[r],this.phoneEl.querySelector(`.sub`).textContent=i,this.phoneEl.querySelector(`.portrait`).src=we[r],this.schedule(mb(i),()=>{t+1<n.length?this.phoneLine(e,t+1):this.schedule(900,()=>this.dismissCall())})}reset(){this.dismissCall(),this.pause(!1),this.modalEl.hidden=!0,this.active=!1,this.panels=[],this.index=0,this.doneFn=void 0}pause(e){e!==this.paused&&(this.paused=e,this.modalEl.classList.toggle(`paused`,e),e?(this.remaining=Math.max(0,this.deadline-Date.now()),this.clearTimer()):this.pendingFn&&this.schedule(this.remaining,this.pendingFn))}renderPanel(){let e=this.panels[this.index];this.panel=e,this.stage.innerHTML=hb(e),this.modalEl.dataset.panel=e.kind,this.updateDots();let t=this.stage.firstElementChild;requestAnimationFrame(()=>t.classList.add(`in`)),this.schedule(e.kind===`card`?fb:mb(e.text),()=>this.advance())}schedule(e,t){this.clearTimer(),this.pendingFn=t,this.deadline=Date.now()+e,this.remaining=e,this.paused||(this.timer=window.setTimeout(()=>{this.stopLine(),t()},e))}clearTimer(){this.timer&&=(clearTimeout(this.timer),0)}stopLine(){this.clearTimer(),this.pendingFn=null}skipCurrent(){this.stopLine(),this.advance()}skipAll(){this.finish()}advance(){this.index++,this.index>=this.panels.length?this.finish():this.renderPanel()}finish(){this.stopLine(),this.modalEl.hidden=!0,this.active=!1;let e=this.doneFn;this.doneFn=void 0,e?.()}updateDots(){this.dots.innerHTML=this.panels.map((e,t)=>`<i class="${t===this.index?`on`:``}"></i>`).join(``)}dismissCall(){this.stopLine(),this.phoneEl.hidden=!0}},_b=0xfffdf2,vb=1843524,yb=0xf5384f,bb=4027096,xb=0xffc338,Sb=3131826;function Cb(e,t,n,r,i){for(let[a,o]of[.4,.62,.5,.9].entries())e.box(t+a*.26*i,n+o*i/2,r,.18*i,o*i,.004,a===3?yb:bb)}function wb(e,t,n,r,i,a,o,s=8688568){for(let c=0;c<a;c++)e.box(t-(c%3==2?i*.14:0),n-c*o,r,i*(c%3==2?.72:1),o*.34,.004,s)}var Tb={redline(e){e.box(0,0,0,.23,.31,.012,_b),wb(e,0,.105,.008,.17,6,.036),e.at(.01,-.005,.011,{roll:.5},()=>e.box(0,0,0,.24,.022,.004,yb)),e.at(.01,-.005,.011,{roll:-.55},()=>e.box(0,0,0,.24,.022,.004,yb))},slide(e){e.box(0,0,0,.36,.23,.014,_b),e.box(0,.085,.009,.3,.026,.004,vb),Cb(e,-.13,-.085,.009,.13),e.cylinder(.09,-.015,.007,.05,.05,.002,xb,12),wb(e,.09,-.03,.009,.12,3,.026)},memo(e){e.box(0,0,0,.24,.32,.014,_b),e.box(-.04,.12,.009,.12,.026,.004,vb),wb(e,0,.07,.009,.18,5,.034),e.at(.035,-.115,.011,{roll:.18},()=>e.box(0,0,0,.13,.05,.006,yb))},deck(e){e.box(0,0,0,.4,.28,.055,_b),e.box(0,0,.031,.41,.29,.01,2575262),e.box(0,.03,.038,.28,.07,.006,xb),wb(e,0,-.05,.038,.22,2,.036,0x9fc0ff),e.box(-.185,0,.004,.035,.3,.08,yb)},binder(e){e.box(0,0,0,.5,.62,.085,3103940),e.box(.012,0,0,.49,.58,.06,_b),e.box(-.235,0,0,.05,.63,.1,1915526),e.box(.02,.1,.046,.3,.16,.008,_b),wb(e,.02,.145,.052,.24,4,.03,vb),e.box(.02,-.12,.046,.3,.05,.008,xb);for(let t of[.2,0,-.2])e.box(-.2,t,.05,.05,.02,.016,0xc8d2e6)},tome(e){e.box(0,0,0,.52,.66,.24,_b);for(let t=0;t<5;t++)e.box(0,0,-.095+t*.047,.526,.666,.006,0xb9c4dc);e.box(0,0,.125,.54,.68,.018,yb),e.box(0,0,-.125,.54,.68,.018,yb),e.box(0,.12,.138,.36,.16,.008,_b),e.box(0,.12,.144,.26,.04,.006,vb),e.box(0,0,0,.08,.7,.29,xb)},phone(e){e.box(0,0,0,.085,.17,.018,1712450),e.box(0,0,.0105,.074,.15,.002,9431551,.85),e.box(-.02,.055,-.011,.03,.034,.006,4831439)},mug(e){e.cylinder(0,0,0,.05,.055,.12,_b,10),e.cylinder(0,.052,0,.045,.045,.02,5975326,10),e.box(.072,0,0,.03,.07,.02,_b),e.box(0,0,.05,.05,.05,.014,yb)},stapler(e){e.box(0,-.03,0,.07,.022,.24,vb),e.at(0,.014,-.01,{pitch:.14},()=>e.box(0,0,0,.062,.045,.22,yb)),e.box(0,-.004,.09,.05,.03,.03,0xc8d2e6)},suitcase(e){e.box(0,0,0,.34,.46,.17,0xe8653a);for(let t of[-.1,0,.1])e.box(t,0,.088,.02,.4,.012,0xffa062);e.box(0,.26,0,.12,.06,.03,vb),e.box(.08,-.1,.095,.12,.08,.008,Sb)},pillow(e){for(let t=0;t<9;t++){let n=-2.3+t*.575;e.at(Math.sin(n)*.12,Math.cos(n)*.12,0,{roll:-n},()=>e.cylinder(0,0,0,.062,.062,.1,0x9c6bd6,8))}},pass(e){e.box(0,0,0,.32,.14,.012,_b),e.box(-.12,0,.008,.08,.14,.004,bb),wb(e,.05,.035,.009,.16,3,.034)},plate(e){e.at(0,0,0,{pitch:Math.PI/2},()=>{e.cylinder(0,0,0,.09,.17,.03,_b,18),e.cylinder(0,.017,0,.115,.115,.004,0x9fc0ff,18),e.cylinder(0,.03,0,.05,.04,.03,8207138,9),e.cylinder(.03,.05,.01,.016,.01,.03,5746778,6)})},roll(e){e.at(0,0,0,{roll:Math.PI/2},()=>{e.cylinder(0,0,0,.055,.055,.26,0xd98b45,9),e.cylinder(0,.155,0,.055,.02,.05,0xc4722f,9),e.cylinder(0,-.155,0,.02,.055,.05,0xc4722f,9)});for(let t of[-.08,0,.08])e.at(t,.03,.045,{roll:.5},()=>e.box(0,0,0,.02,.07,.016,0xffd9a0))},bottle(e){e.cylinder(0,-.05,0,.055,.055,.24,3111500,10),e.cylinder(0,.1,0,.055,.022,.06,3111500,10),e.cylinder(0,.18,0,.022,.022,.11,xb,8),e.box(0,-.05,.048,.08,.1,.02,_b)},snowball(e){e.cylinder(0,0,0,.11,.11,.09,0xf4fbff,9),e.cylinder(0,.075,0,.11,.05,.06,0xffffff,9),e.cylinder(0,-.075,0,.05,.11,.06,0xd5e6f7,9)},boot(e){e.box(0,-.09,.04,.11,.09,.3,0xe8453c),e.box(0,.05,-.05,.11,.22,.13,0xe8453c);for(let t of[-.02,.06,.13])e.box(0,t,.022,.12,.022,.02,xb);e.box(0,-.145,.04,.12,.025,.33,vb)},ingot(e){e.prism([[-.17,-.05],[.17,-.05],[.13,.05],[-.13,.05]],-.06,.12,xb),e.box(0,0,.063,.14,.03,.006,0xffe9a3)},club(e){e.box(0,0,0,.022,.95,.022,0xc8d2e6),e.box(0,.36,0,.036,.26,.036,vb),e.box(.06,-.47,0,.14,.06,.06,vb)},pole(e){e.cylinder(0,-.3,0,.008,.014,1.1,0xc8d2e6,6),e.cylinder(0,.24,0,.024,.024,.16,vb,8),e.cylinder(0,-.76,0,.06,.06,.015,yb,9)},tray(e){e.cylinder(0,0,0,.24,.26,.02,0xc8d2e6,16),e.cylinder(0,.05,0,.16,.15,.08,0xeef4ff,14),e.cylinder(0,.11,0,.15,.05,.06,0xffffff,14),e.cylinder(0,.155,0,.018,.018,.03,xb,8)},coffee(e){e.cylinder(0,0,0,.075,.105,.27,_b,14),e.cylinder(0,0,0,.096,.106,.1,0xb0703a,14),e.cylinder(0,.148,0,.115,.11,.03,vb,14),e.cylinder(0,.17,0,.09,.095,.02,vb,14)},espresso(e){e.cylinder(0,0,0,.06,.06,.27,3103940,12),e.cylinder(0,.01,0,.0605,.0605,.09,0xe9edf6,12),e.at(0,.01,.062,{roll:.35},()=>e.box(0,0,0,.05,.13,.01,xb)),e.cylinder(0,.142,0,.055,.05,.02,0xc8d2e6,12)}},Eb=new Map,Db=new yp({group:pp+.02});function Ob(e){let t=Eb.get(e);if(!t){let n=new uh;Tb[e](n),t=n.geometry(),Eb.set(e,t)}return t}function kb(e,t=Db){let n=new Va(Ob(e),t);return n.userData.shared=!0,n}var Ab=[[`redline`,`mug`,`stapler`],[`suitcase`,`pass`,`pillow`],[`plate`,`roll`,`bottle`],[`snowball`,`boot`,`redline`],[`binder`,`ingot`,`bottle`]],jb=[[Y.hips,0,0,0,.15],[Y.head,0,0,0,.12],[Y.head,0,.4,0,.13],[Y.armL,0,0,0,.09],[Y.foreL,0,0,0,.06],[Y.handL,0,0,0,.06],[Y.armR,0,0,0,.09],[Y.foreR,0,0,0,.06],[Y.handR,0,0,0,.06],[Y.thighL,0,0,0,.09],[Y.shinL,0,0,0,.07],[Y.footL,0,0,0,.09],[Y.thighR,0,0,0,.09],[Y.shinR,0,0,0,.07],[Y.footR,0,0,0,.09]],[Mb,Nb,Pb,Fb,Ib,Lb,Rb,zb,Bb,Vb,Hb,Ub,Wb,Gb,Kb]=jb.keys(),qb=[[Mb,Nb],[Nb,Pb],[Fb,Rb],[Nb,Fb],[Nb,Rb],[Mb,Fb],[Mb,Rb],[Pb,Fb],[Pb,Rb],[Vb,Wb],[Mb,Vb],[Mb,Wb],[Nb,Vb],[Nb,Wb],[Fb,Vb],[Rb,Wb],[Fb,Wb],[Rb,Vb],[Fb,Ib],[Ib,Lb],[Rb,zb],[zb,Bb],[Vb,Hb],[Hb,Ub],[Wb,Gb],[Gb,Kb]],Jb=[[Y.armL,Fb,Ib,Lb],[Y.armR,Rb,zb,Bb],[Y.thighL,Vb,Hb,Ub],[Y.thighR,Wb,Gb,Kb]],Yb=1/90,Xb=-13,Zb=new B,Qb=new B,$b=new B,e8=new B,t8=new B(0,-1,0),n8=new H,r8=new H,i8=new yr,a8=new yr,o8=new yr,s8=new yr,c8=class{figure;masses;lengths;floor;spare=0;constructor(e,t){this.figure=e,this.floor=t-e.root.position.y,e.root.updateWorldMatrix(!0,!0),r8.copy(e.root.matrixWorld).invert(),this.masses=jb.map(([t,n,r,i,a])=>{let o=new B(n,r,i).applyMatrix4(e.bones[t].matrixWorld).applyMatrix4(r8);return{at:o,was:o.clone(),radius:a}}),this.lengths=qb.map(([e,t])=>this.masses[e].at.distanceTo(this.masses[t].at))}push(e,t,n){let r=.2+t*1.6;for(let{at:t,was:i}of this.masses){let a=.72+.75*Math.max(0,1-Math.abs(t.y-r));i.x-=(e.x*a+n*t.z)*Yb,i.y-=e.y*a*Yb,i.z-=(e.z*a-n*t.x)*Yb}}animate(e){for(this.spare=Math.min(this.spare+e,.1);this.spare>=Yb;)this.spare-=Yb,this.advance();this.write()}advance(){for(let{at:e,was:t,radius:n}of this.masses){let r=(e.x-t.x)*.994,i=(e.y-t.y)*.994,a=(e.z-t.z)*.994;t.copy(e),e.x+=r,e.y+=i+Xb*Yb*Yb,e.z+=a,e.y<this.floor+n&&(e.y=this.floor+n,t.y=e.y+i*.35,t.x+=(e.x-t.x)*.3,t.z+=(e.z-t.z)*.3)}for(let e=0;e<7;e++)for(let[e,[t,n]]of qb.entries()){let r=this.masses[t].at,i=this.masses[n].at;e8.subVectors(i,r);let a=e8.length()||1e-4;e8.multiplyScalar((a-this.lengths[e])/a*.5),r.add(e8),i.sub(e8)}}write(){let{bones:e}=this.figure;e[Y.hips].position.copy(this.at(Mb)),this.frame(this.at(Mb),this.at(Nb),this.at(Wb),this.at(Vb),a8),this.frame(this.at(Mb),this.at(Nb),this.at(Rb),this.at(Fb),o8),e[Y.hips].quaternion.copy(a8),e[Y.chest].quaternion.copy(i8.copy(a8).invert()).multiply(o8),this.frame(this.at(Nb),this.at(Pb),this.at(Rb),this.at(Fb),s8),e[Y.head].quaternion.copy(i8.copy(o8).invert()).multiply(s8);for(let[t,n,r,i]of Jb){let a=t>=Y.thighL?a8:o8;i8.copy(a).invert(),e[t].quaternion.setFromUnitVectors(t8,e8.subVectors(this.at(r),this.at(n)).normalize().applyQuaternion(i8)),s8.copy(a).multiply(e[t].quaternion),i8.copy(s8).invert(),e[t+1].quaternion.setFromUnitVectors(t8,e8.subVectors(this.at(i),this.at(r)).normalize().applyQuaternion(i8))}}at(e){return this.masses[e].at}frame(e,t,n,r,i){Qb.subVectors(t,e).normalize(),Zb.subVectors(r,n),Zb.addScaledVector(Qb,-Zb.dot(Qb)).normalize(),$b.crossVectors(Zb,Qb),i.setFromRotationMatrix(n8.makeBasis(Zb,Qb,$b))}},l8=1.25,u8=3.4,d8=9,f8=.85,p8=.55,m8=new B,h8=new B,g8=new B,_8=new B,v8=new B,y8=new B,b8=new B(0,1,0),x8=[[Y.hips,Y.head,.25],[Y.armL,Y.foreL,.1],[Y.foreL,Y.handL,.09],[Y.armR,Y.foreR,.1],[Y.foreR,Y.handR,.09],[Y.thighL,Y.shinL,.12],[Y.shinL,Y.footL,.1],[Y.thighR,Y.shinR,.12],[Y.shinR,Y.footR,.1]],S8=.25,C8=.2,w8=class{enemy;rig;thrown;spot={x:0,y:0,z:0,yaw:0};origin={x:0,y:0,z:0,yaw:0};held;tome;binder;phone;ride;vehicle;side;idle;size;shown;wasAt=new B;stride=0;age=Math.random()*6;gloat=0;guard=1;ragdoll;drift=new B;constructor(e,t,n,r,i){this.enemy=e,this.thrown=n,this.rig=new Zm(t),this.side=r<0?-1:1,this.size=e.kind===`boss`?1.16:e.kind===`md`?1.06:e.kind===`vp`?1.02:e.kind===`intern`?.92:1,this.rig.root.scale.setScalar(this.size),this.ride=e.stance===`ride`?i:void 0;let{bones:a}=this.rig;this.held=kb(e.kind===`intern`?`mug`:n),this.held.position.set(0,-.17,.05),this.held.scale.setScalar(1.15),a[Y.handR].add(this.held),this.tome=kb(`tome`),this.tome.visible=!1,this.tome.position.set(0,.88,.1),a[Y.chest].add(this.tome),e.guarding&&(this.binder=kb(`binder`),a[Y.chest].add(this.binder));let o=e.kind!==`intern`&&e.kind!==`vp`&&e.serial%4==1;o&&(this.phone=kb(`phone`),this.phone.position.set(0,-.1,.02),this.phone.rotation.set(.2,0,0),a[Y.handL].add(this.phone)),this.idle=e.kind===`intern`?cp:o?ep:$f[e.serial%$f.length],this.ride&&(this.vehicle=this.ride.mount(),this.rig.root.add(this.vehicle))}get root(){return this.rig.root}get falling(){return this.ragdoll!==void 0}animate(e,t,n,r){let{enemy:i,rig:a}=this;this.age+=e,a.material.flash.value=Math.max(0,a.material.flash.value-e*7),this.ragdoll?(a.root.position.addScaledVector(this.drift,e),this.ragdoll.animate(e),a.material.dissolve.value=vr.clamp((i.clock-f8)/p8,0,1)):(Object.assign(this.spot,t),Object.assign(this.origin,n),this.gloat=Math.max(0,this.gloat-e),this.travel(e),this.act(e),this.watch(r),a.animate(e))}travel(e){let{enemy:t,spot:n}=this,{root:r}=this.rig,{stance:i,state:a,clock:o}=t,s=a===`enter`&&t.thrown===0?1-E8(o/t.enterSeconds):0,c=Math.cos(n.yaw),l=Math.sin(n.yaw),u=n.x,d=n.y,f=n.z,p=n.yaw,m=0,h=0;if(a===`dash`){let e=E8(o/.85);u=vr.lerp(this.origin.x,n.x,e),d=vr.lerp(this.origin.y,n.y,e),f=vr.lerp(this.origin.z,n.z,e)}else if(i===`left`||i===`right`){let e=a===`hide`?E8(o/.3):a===`enter`?1-E8(o/(t.enterSeconds*.8)):a===`leave`?E8(o/.9)*1.6:0;m=(i===`left`?-1:1)*l8*e}else if(i===`open`)m=this.side*u8*(s+(a===`leave`?E8(o/1.3):0)),h=s*1.2;else if(i===`ride`){let e=s+(a===`leave`?E8(o/1.3):0);h=d8*e,m=this.side*1.6*e}u+=c*m-l*h,f+=-l*m-c*h,r.position.set(u,d,f);let g=u-this.wasAt.x,_=f-this.wasAt.z,v=Math.hypot(g,_);this.wasAt.set(u,d,f);let y=!this.ride&&e>0&&v>.004&&v<.6&&(a===`enter`||a===`dash`||a===`leave`||a===`hide`);y&&(p=Math.atan2(g,_)),r.rotation.y=y?D8(r.rotation.y,p,e*14):D8(r.rotation.y,p,e*10),this.step(y?v/Math.max(e,.001):0,v)}step(e,t){let{left:n,right:r}=this.rig;if(this.ride){let[e,t,i]=this.ride.feet;n.x=e,r.x=-e,n.y=r.y=t,n.z=r.z=i;return}let i=Math.min(1,e/3);this.stride+=t*3.1;let a=.3*i,o=.2*i,{kind:s}=this.enemy,c=s===`boss`||s===`md`?.17:.13;n.x=c,r.x=-c,n.z=Math.sin(this.stride)*a+(i?0:.06),r.z=-Math.sin(this.stride)*a-(i?0:.07),n.y=Math.max(0,Math.cos(this.stride))*o,r.y=Math.max(0,-Math.cos(this.stride))*o,n.pitch=i*Math.sin(this.stride)*-.5,r.pitch=i*Math.sin(this.stride)*.5,!i&&this.enemy.state===`ready`&&this.enemy.serial%3==0&&(n.pitch=-.22*Math.max(0,Math.sin(this.age*11)))}act(e){let{enemy:t,rig:n}=this,{state:r}=t,i=r!==this.shown;this.shown=r;let a=this.ride?.pose,o=t.guarding&&r!==`aim`&&r!==`throw`;this.guard=vr.damp(this.guard,+!!o,14,e),r===`aim`?(n.strike({...a,...t.heavy?rp:tp},130,.6),t.aim>.72&&(n.goal.rightX+=Math.sin(this.age*70)*.03),n.goal.chestPitch-=t.aim*.1,n.express(`shout`),i&&n.jolt(`hipY`,-1.4)):r===`throw`?(n.strike({...a,...t.heavy?ip:np},720,.6),n.express(`angry`)):r===`stagger`?(n.strike({...a,...t.kind===`boss`&&t.clock>.25?up:op},t.kind===`boss`?220:300,.45),n.express(t.kind===`boss`&&t.clock>.25?`shout`:`wince`)):r===`hide`||r===`enter`&&t.stance===`desk`&&t.clock<.08?(n.strike(t.stance===`desk`?{...sp,hipY:sp.hipY-.12}:$f[2],t.stance===`desk`?260:160,.8),i&&r===`enter`&&n.settle()):this.gloat>0?(n.strike({...a,...lp},200,.5),n.express(`smug`)):(n.strike({...a,...o?ap:this.idle},t.stance===`desk`&&r===`enter`?210:120,.55),n.express(t.kind===`intern`?`worried`:o?`smug`:r===`enter`?`focus`:`angry`)),n.goal.chestPitch+=Math.sin(this.age*2.3)*.018,n.goal.hipY+=Math.sin(this.age*2.3)*.006,this.ride&&(n.goal.hipY+=this.ride.hip),(r===`dash`||r===`leave`||r===`enter`&&t.stance===`open`)&&this.pump(),this.tome.visible=t.heavy&&r===`aim`,this.held.visible=!this.tome.visible&&r!==`throw`&&r!==`hide`&&!o,this.carry()}pump(){let{goal:e}=this.rig,t=Math.sin(this.stride);e.rightX=-.3,e.leftX=.3,e.rightY=e.leftY=-.2,e.rightZ=.12+t*.3,e.leftZ=.12-t*.3,e.rightGrip=e.leftGrip=1,e.chestPitch=.3,e.hipY=-.05+Math.abs(t)*.05}carry(){if(!this.binder)return;if(!this.enemy.guarding&&this.guard<.02){this.binder.visible=!1;return}let e=this.guard;this.binder.position.set(vr.lerp(.44,0,e),vr.lerp(.02,.2,e),vr.lerp(.2,.43,e)),this.binder.rotation.set(0,vr.lerp(1.1,0,e),vr.lerp(.4,.06,e))}watch(e){let{root:t,goal:n}=this.rig;y8.copy(e).sub(t.position);let r=Math.atan2(y8.x,y8.z)-t.rotation.y;n.headYaw+=vr.clamp(Math.atan2(Math.sin(r),Math.cos(r)),-1.2,1.2),n.headPitch+=vr.clamp(Math.atan2(1.7*this.size-y8.y,Math.hypot(y8.x,y8.z)),-.4,.4)}boast(){this.gloat=.9}flinch(e,t){let{rig:n}=this;n.material.flash.value=1,n.jolt(`chestPitch`,e===`body`?-7:-4),n.jolt(`headPitch`,e===`head`?-16:-5),n.jolt(`chestYaw`,t*8),n.jolt(`headYaw`,t*7),n.jolt(`hipZ`,-1.6),e===`paper`&&n.jolt(`rightY`,9)}fall(e,t,n,r,i){let{rig:a}=this,{root:o}=a;a.express(`out`),a.material.flash.value=1,this.held.visible=this.tome.visible=!1,this.binder&&(this.binder.visible=!1),this.drift.copy(i),o.scale.setScalar(this.size),this.ragdoll=new c8(a,r);let s=t===2?1.45:1;h8.copy(n).setY(0).normalize().multiplyScalar(4.6*s),h8.y=(e===`head`?4:3.3)*s,h8.applyAxisAngle(b8,-o.rotation.y),this.ragdoll.push(h8,e===`head`?1:e===`paper`?.75:.6,(this.enemy.serial%2?1:-1)*(e===`paper`?7:2.4)*s)}hand(e){return(this.enemy.heavy?this.tome:this.held).getWorldPosition(e)}top(e){return e.set(0,.52,0).applyMatrix4(this.rig.bones[Y.head].matrixWorld)}chest(e){return e.set(0,.24,.1).applyMatrix4(this.rig.bones[Y.chest].matrixWorld)}aimed(e,t){let{enemy:n,rig:r}=this;if(!n.exposed||this.ragdoll)return;let i;m8.set(0,.2,.01).applyMatrix4(r.bones[Y.head].matrixWorld);let a=t*e.origin.distanceTo(m8);if(n.state===`aim`&&(this.hand(h8),i=T8(i,e,h8,h8,(n.heavy?.42:C8)*this.size+a,`paper`)),i=T8(i,e,m8,m8,S8*this.size+a,`head`))return i;for(let[t,n,o]of x8)h8.setFromMatrixPosition(r.bones[t].matrixWorld),g8.setFromMatrixPosition(r.bones[n].matrixWorld),i=T8(i,e,h8,g8,o*this.size+a,`body`);return i}dispose(){this.rig.dispose()}};function T8(e,t,n,r,i,a){if(t.distanceSqToSegment(n,r,v8,_8)>i*i)return e;let o=v8.distanceTo(t.origin)-i;return e&&e.distance<=o?e:{distance:o,zone:a}}function E8(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function D8(e,t,n){return e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*Math.min(1,n)}var O8={chestPitch:.24,headPitch:.16,headRoll:.1,hipY:-.03,leftX:.26,leftY:-.5,rightX:-.26,rightY:-.5},k8={rightX:-.06,rightY:-.02,rightZ:.5,rightPoint:1,rightGrip:1,rightTwist:.6,chestPitch:.2,chestYaw:.16,leftX:.32,leftY:-.32,leftZ:.14,leftGrip:1,leftElbow:.8,headPitch:.04},A8={leftX:.34,leftY:-.12,leftZ:.36,leftGrip:.1,rightX:-.3,rightY:-.3,rightZ:.26,rightGrip:.2,headRoll:.06,chestYaw:-.08},j8={...O8,rightX:-.14,rightY:-.1,rightZ:.3,rightGrip:.7},M8={flat:{face:`focus`,mouth:`talk`,pose:A8},smug:{face:`grin`,mouth:`talk`,pose:lp},relaxed:{face:`smug`,mouth:`talk`,pose:$f[2]},urgent:{face:`angry`,mouth:`shout`,pose:k8},annoyed:{face:`angry`,mouth:`talk`,pose:ep},exhausted:{face:`tired`,mouth:`tired`,pose:O8},delirious:{face:`shocked`,mouth:`worried`,pose:j8}},N8=1.95,P8=32,F8=1.7,I8=.1,L8=new B,R8=class{cast=new Map;panel;age=0;side=1;frame(e,t,n,r,i,a,o){e!==this.panel&&this.cut(e,n,i,a),this.age+=o,i.streaks=Math.max(0,i.streaks-o*1.6),i.impact=Math.max(0,i.impact-o*7),i.split=Math.max(0,i.split-o*20),i.hurt=i.crouch=0;let s=r.aspect<.85;r.zoom=1,e.kind===`line`?this.closeUp(e,t,r,s,o):this.wide(e,t,r,s),r.updateProjectionMatrix(),r.updateMatrixWorld()}cut(e,t,n,r){this.panel=e,this.age=0;for(let e of this.cast.values())e.root.removeFromParent();if(e.kind===`beat`&&e.stamp&&!Z.matches&&(n.impact=1,n.split=14),e.kind!==`line`)return;this.side=e.speaker===`you`?1:-1,e.zoom&&!Z.matches&&(n.streaks=1);let i=this.cast.get(e.speaker);i||(i=new Zm(z8(e.speaker,r)),i.root.userData.ghost=!0,this.cast.set(e.speaker,i));let a=M8[e.mood??`flat`];i.strike(a.pose,90,.6),i.settle(),i.jolt(`chestPitch`,e.zoom?3:1),i.jolt(`headPitch`,-1.6),t.add(i.root)}closeUp(e,t,n,r,i){let a=this.cast.get(e.speaker),o=M8[e.mood??`flat`],s=this.side*(r?.06:.3),{x:c,z:l}=Ih(t,s,N8),u=t.y-1.6;a.root.position.set(c,u,l),a.root.rotation.y=t.yaw-this.side*.22;let d=this.age<.3+e.text.length*.034;a.express(d&&Math.floor(this.age/I8)%2?o.mouth:o.face),a.strike(o.pose,90,.6);let{goal:f}=a;f.headYaw+=this.side*.2,d&&(f.headPitch+=Math.sin(this.age*13)*.035,f.leftY+=Math.sin(this.age*7)*.04),e.mood===`delirious`&&(f.headRoll+=Math.sin(this.age*3)*.24),e.mood===`exhausted`&&(f.headPitch+=.1+Math.sin(this.age*1.6)*.05),a.animate(i);let p=Z.matches?0:Math.min(1,this.age/3.2)*.12,m=Z.matches?0:Math.sin(this.age*.8)*.012;n.position.set(t.x,u+1.58+m,t.z),L8.set(c,u+F8-.1,l).sub(n.position);let h=Ih(t,s*.42,N8);n.position.addScaledVector(L8,p),n.lookAt(h.x,u+F8-.12,h.z);let g=e.zoom&&!Z.matches?Math.max(0,1-this.age/.2)**2*22:0;n.fov=(r?P8*1.5:P8)+g}wide(e,t,n,r){let i=Z.matches?0:this.age;n.position.set(t.x,t.y+.5-Math.min(.4,i*.08),t.z),n.rotation.set(t.pitch-.06,t.yaw+(Z.matches?0:.1-i*.045),0,`YXZ`);let a=e.kind===`beat`&&e.stamp&&!Z.matches?Math.max(0,.4-this.age)*.05:0;n.rotation.z=Math.sin(this.age*70)*a,n.fov=r?66:50}clear(){for(let e of this.cast.values())e.root.removeFromParent(),e.dispose();this.cast.clear(),this.panel=void 0}};function z8(e,t){let n=e===`you`?q.analyst:q[e],r=t===4&&e!==`you`&&e!==`oliver`?`parka`:void 0;return r?{...n,outfit:r}:n}var B8=[0xffffff,0xfffbe8,0xe6f1ff,0xffffff,0xfff0b8].map(e=>new U(e)),V8=new Zr,H8=new yr,U8=new B,W8=new B,G8=new H,K8=new U,q8=class{mesh;nature;at;speed;angle;spin;left;scale;next=0;constructor(e,t,n){this.nature=n,this.mesh=new mo(e,new yp({group:pp+.04,glow:n.glow}),t),this.mesh.instanceMatrix.setUsage(Nn),this.mesh.frustumCulled=!1,this.at=new Float32Array(t*3),this.speed=new Float32Array(t*3),this.angle=new Float32Array(t*3),this.spin=new Float32Array(t*3),this.left=new Float32Array(t),this.scale=new Float32Array(t),G8.makeScale(0,0,0);for(let e=0;e<t;e++)this.mesh.setMatrixAt(e,G8),this.mesh.setColorAt(e,B8[e%B8.length])}throw(e,t,n,r,i){let a=this.next;this.next=(a+1)%this.left.length;let o=a*3;e.toArray(this.at,o),this.speed[o]=t.x+(Math.random()-.5)*n,this.speed[o+1]=t.y+(Math.random()-.35)*n,this.speed[o+2]=t.z+(Math.random()-.5)*n;for(let e=0;e<3;e++)this.angle[o+e]=Math.random()*6.28,this.spin[o+e]=(Math.random()-.5)*16;this.left[a]=this.nature.life*(.75+Math.random()*.5),this.scale[a]=r*(.8+Math.random()*.4),this.mesh.setColorAt(a,i===void 0?B8[a%B8.length]:K8.set(i)),this.mesh.instanceColor.needsUpdate=!0}animate(e,t,n){let{at:r,speed:i,angle:a,spin:o,left:s,scale:c,nature:l}=this,u=Math.exp(-l.drag*e);for(let d=0;d<s.length;d++){if(s[d]<=0)continue;s[d]-=e;let f=d*3,p=t(r[f],r[f+2])+.012;if(r[f+1]>p+.001||i[f+1]>0){i[f]=i[f]*u+(n?n.x*e:0),i[f+1]=i[f+1]*u-l.gravity*e,i[f+2]=i[f+2]*u+(n?n.z*e:0);let t=Math.sin(s[d]*5+d)*l.flutter;r[f]+=(i[f]+t)*e,r[f+1]+=i[f+1]*e,r[f+2]+=(i[f+2]+t*.6)*e;for(let t=0;t<3;t++)a[f+t]+=o[f+t]*e;if(r[f+1]<=p){r[f+1]=p,i[f+1]=i[f+1]<-1.2?-i[f+1]*l.bounce:0,i[f]*=.4,i[f+2]*=.4,a[f]=Math.PI/2,a[f+1]=0;for(let e=0;e<3;e++)o[f+e]=0}}let m=s[d]<=0?0:c[d]*Math.min(1,s[d]*2.5);this.mesh.setMatrixAt(d,G8.compose(U8.fromArray(r,f),H8.setFromEuler(V8.set(a[f],a[f+1],a[f+2],`YXZ`)),W8.setScalar(m)))}this.mesh.instanceMatrix.needsUpdate=!0}clear(){this.left.fill(0),G8.makeScale(0,0,0);for(let e=0;e<this.left.length;e++)this.mesh.setMatrixAt(e,G8);this.mesh.instanceMatrix.needsUpdate=!0}};function J8(){let e=new uh;e.box(0,0,0,.17,.23,.004,0xffffff);for(let t=0;t<4;t++)for(let n of[1,-1])e.box(t%2?-.014:0,.07-t*.045,n*.003,t%2?.1:.13,.014,.002,9412806);return e.geometry()}function Y8(){let e=new uh;return e.prism([[-.04,-.03],[.045,-.02],[.02,.045]],-.012,.024,0xffffff),e.geometry()}var X8=.2;function Z8(e){let t=new uh;for(let[n,r,i]of[[1,0,0xffc52e],[.62,.02,0xfffbe6]]){let a=Array.from({length:e*2},(t,r)=>{let i=r/(e*2)*Math.PI*2,a=n*(r%2?.5+.08*Math.sin(r*5):.86+.16*Math.sin(r*3.7));return[Math.cos(i)*a,Math.sin(i)*a]});t.prism(a,r,.01,i,1)}return t.geometry()}var Q8=class{root=new hi;sheets=new q8(J8(),260,{gravity:3.6,drag:1.9,flutter:.55,bounce:0,life:7,glow:.45});chips=new q8(Y8(),200,{gravity:11,drag:.4,flutter:0,bounce:.32,life:2.2,glow:.25});pops;nextPop=0;constructor(){let e=[Z8(9),Z8(12)];this.pops=Array.from({length:10},(t,n)=>{let r=new Va(e[n%2],new yp({group:0,glow:1}));return r.visible=!1,r.frustumCulled=!1,{mesh:r,age:1,size:1,roll:0}}),this.root.add(this.sheets.mesh,this.chips.mesh,...this.pops.map(e=>e.mesh))}paper(e,t,n,r,i=1){for(let a=0;a<n;a++)this.sheets.throw(e,t,r,i)}shatter(e,t,n,r,i,a=1){for(let o=0;o<n;o++)this.chips.throw(e,t,r,a,i[o%i.length])}pop(e,t){let n=this.pops[this.nextPop];this.nextPop=(this.nextPop+1)%this.pops.length,n.age=0,n.size=t,n.mesh.position.copy(e),n.roll=Math.random()*6.28,n.mesh.visible=!0}animate(e,t,n,r){this.sheets.animate(e,n,r),this.chips.animate(e,n);for(let n of this.pops){if(!n.mesh.visible)continue;n.age+=e;let r=n.age/X8;r>=1?n.mesh.visible=!1:(n.mesh.quaternion.copy(t.quaternion),n.mesh.rotateZ(n.roll+r*.3),n.mesh.scale.setScalar(n.size*(r<.3?.35+r/.3*.8:1.15-(r-.3)*.9)))}}clear(){this.sheets.clear(),this.chips.clear();for(let e of this.pops)e.mesh.visible=!1}},$8=.8,ex=[`Projected synergies`,`Adjusted EBITDA`,`Weekend plans`,`Strategic options`,`Coffee per share`,`The upside case`],tx={rightX:-.27,rightY:-.12,rightZ:.46,rightGrip:.3,rightTwist:.1,rightWrist:.1,rightElbow:.3,leftX:.26,leftY:-.44,leftZ:.16},nx={...tx,rightX:-.26,rightY:-.26,rightZ:.42},rx={rightX:-.1,rightY:-.1,rightZ:.5,rightTwist:.92,rightGrip:.34,rightWrist:-.12,rightElbow:.5,leftX:.1,leftY:-.1,leftZ:.5,leftTwist:.92,leftGrip:.34,leftWrist:-.12,leftElbow:.5},ix={...rx,rightX:-.1,rightY:-.02,rightZ:.42,rightPoint:1,rightGrip:1,rightTwist:.8,leftX:.2,leftY:-.3},ax=new B(-.03,.04,.03),ox=`#fffdf2`,sx=`#10132d`,cx=class{root=new hi;lid=new hi;ctx;screen;drawn=``;constructor(){let e=new uh,t=2303802;e.box(0,0,0,.38,.018,.25,t),e.box(0,.0095,-.028,.345,.002,.125,1316650);for(let t=0;t<5;t++){let n=13-Number(t===4)*5;for(let r=0;r<n;r++){let n=t===4&&r===3?5.2:1,i=t===4?[-.152,-.126,-.1,-.01,.08,.106,.132,.156][r]:-.156+r*.026;e.box(i,.0125,-.078+t*.025,.022*n,.005,.02,3883616)}}e.cylinder(-.012,.017,-.027,.0055,.0065,.008,0xf5384f,8),e.box(0,.0102,.085,.1,.002,.055,2962256);for(let t of[-.034,0,.034])e.box(t,.012,.051,.03,.004,.012,t?2962256:4870774);e.box(-.034,.0145,.0465,.028,.002,.0025,0xf5384f),e.box(.034,.0145,.0465,.028,.002,.0025,0xf5384f),e.finish(this.root);let n=new uh;n.box(0,.12,-.006,.38,.245,.012,t),n.box(-.12,.05,-.0125,.07,.014,.002,0xc8d2e6),n.box(-.153,.0645,-.0135,.004,.004,.002,0xf5384f,1),n.finish(this.lid);let r=document.createElement(`canvas`);r.width=640,r.height=400,this.ctx=r.getContext(`2d`),this.screen=new Vo(r),this.screen.colorSpace=Dn;let i=new Va(new lc(.352,.216),new yp({map:this.screen,glow:.8,group:.49}));i.position.set(0,.122,.0012),this.lid.add(i),this.lid.position.set(0,.008,-.122),this.root.add(this.lid)}animate(e,t){let n=t.ammo===6;this.lid.rotation.x=vr.damp(this.lid.rotation.x,n?Math.PI/2-.02:-.24,n?16:11,e),n||this.paint(t.ammo,Math.floor(t.time*14))}paint(e,t){let n=`${e}:${t}`;if(n===this.drawn)return;this.drawn=n;let{ctx:r}=this;r.fillStyle=`#d9e2f3`,r.fillRect(0,0,640,400),r.fillStyle=`#c8452f`,r.fillRect(0,0,640,38),r.fillStyle=`#fff`,r.font=`22px Anton, sans-serif`,r.fillText(`ATLAS_FINAL_v7 (2).pptx`,16,28);for(let t=0;t<6;t++){let n=48+t*58;if(r.fillStyle=t<=e?ox:`#b7c4de`,r.fillRect(16,n,88,50),r.strokeStyle=t===e?`#c8452f`:sx,r.lineWidth=t===e?5:2,r.strokeRect(16,n,88,50),!(t>e)){r.fillStyle=`#3d72d8`,r.fillRect(24,n+8,44,6);for(let e=0;e<4;e++)r.fillRect(26+e*16,n+42-(8+(t*7+e*5)%16),10,8+(t*7+e*5)%16)}}r.fillStyle=ox,r.fillRect(124,56,496,324),r.strokeStyle=sx,r.lineWidth=4,r.strokeRect(124,56,496,324),r.fillStyle=sx,r.font=`40px Anton, sans-serif`;let i=ex[e];r.fillText(i.slice(0,1+t*3%(i.length*2)),148,112);for(let[e,n]of[`#3d72d8`,`#3d72d8`,`#2fc9b2`,`#f5384f`].entries()){let i=60+130*Math.abs(Math.cos(e*4+t*.5));r.fillStyle=n,r.fillRect(156+e*62,350-i,44,i),r.strokeRect(156+e*62,350-i,44,i)}for(let[e,n]of[`#ffc338`,`#f5384f`,`#2fc9b2`].entries())r.fillStyle=n,r.beginPath(),r.moveTo(518,250),r.arc(518,250,72,e*2.1+t*.35,e*2.1+2.1+t*.35),r.closePath(),r.fill(),r.stroke();this.screen.needsUpdate=!0}},lx={desk:{color:8350376,trim:0xe6d3b4},case:{color:0xe8653a,trim:0xffa062},cart:{color:0xf3f0e2,trim:0xffc338},seat:{color:4862546,trim:0xc9a24a},table:{color:0xf7f2e6,trim:0xd1495b},steel:{color:0xaeb8c8,trim:0xdfe7f2},ski:{color:0xe8453c,trim:0xfffdf2},board:{color:5910302,trim:0xffc338}},ux={bullpen:`desk`,corner:`desk`,checkin:`case`,walkway:`case`,escalator:`case`,chase:`cart`,cabin:`seat`,dining:`table`,courses:`table`,kitchen:`steel`,lift:`ski`,piste:`ski`,pursuit:`ski`,elevator:`case`,penthouse:`board`,helipad:`case`},dx=class{root=new hi;rig=new Zm(q.analyst);held=[kb(`slide`),kb(`memo`),kb(`deck`)];grip=new hi;laptop=new cx;slab=new hi;flick=0;age=0;constructor(){let{bones:e,root:t}=this.rig;t.rotation.y=Math.PI,t.position.set(0,-1.44*$8-.075,.1),t.scale.setScalar($8),e[Y.head].scale.setScalar(.001),this.grip.add(...this.held);let n=new uh;n.at(.1,-.1,.045,{roll:.75,pitch:-.12},()=>{n.merged(()=>{n.prism([[-.034,-.09],[.034,-.09],[.036,.02],[.02,.062],[-.018,.062],[-.036,.02]],-.02,.036,0xfaad79),n.prism([[-.018,.012],[.018,.012],[.014,.05],[-.014,.05]],.014,.006,0xffd9b8)})}),this.grip.add(new Va(n.geometry(),new yp({group:.84}))),this.laptop.root.position.set(0,-.5,-.45),this.root.add(t,this.grip,this.laptop.root,this.slab),this.root.traverse(e=>e.layers.set(2))}equip(e){for(let e of[...this.slab.children])this.slab.remove(e),e instanceof Va&&e.geometry.dispose();let{color:t,trim:n}=lx[ux[e]],r=new uh;r.box(0,-.42,0,3.4,.8,.05,t),r.box(0,-.005,.01,3.46,.045,.11,n);for(let e of[-1.2,-.4,.4,1.2])r.box(e,-.36,.03,.6,.5,.012,n);r.finish(this.slab).layers.set(2)}fire(){this.flick=1;let{rig:e}=this;e.jolt(`rightZ`,2.6),e.jolt(`rightY`,.9),e.jolt(`rightWrist`,18)}animate(e,t,n,r){let{rig:i}=this;this.age+=e,this.flick=Math.max(0,this.flick-e*9);let a=t.cover>.3,o=t.pace>.05||t.intro<1,s=a?t.ammo===6?ix:rx:o&&!t.fighting?nx:tx;i.strike(s,a?240:190,.62);let{goal:c}=i;if(a&&t.ammo<6){let e=this.age*21;c.rightY+=Math.max(0,Math.sin(e))*.02,c.leftY+=Math.max(0,Math.sin(e+2.4))*.02,c.rightX+=Math.sin(e*.31)*.028,c.leftX+=Math.cos(e*.37)*.028,c.rightGrip+=Math.sin(e*1.7)*.12,c.leftGrip+=Math.sin(e*1.9+1)*.12}else if(!a){let e=o?1:.25;c.rightX+=n.x*-.07+Math.sin(this.age*7)*.012*e,c.rightY+=n.y*.045+Math.abs(Math.cos(this.age*7))*.016*e,c.chestYaw=n.x*-.1,c.rightWrist+=n.y*.3}i.animate(e);let l=Number(r<.6)*(1-t.cover);this.root.position.set(-.07*l,-.13*l,0);let u=i.bones[Y.gripR];this.root.updateWorldMatrix(!0,!0),this.root.worldToLocal(u.getWorldPosition(this.grip.position)),this.grip.position.add(ax),this.grip.rotation.set(-.42-this.flick*1.1,-.3+n.x*.1,.08),this.grip.scale.setScalar(.31*(1-this.flick*.4));let d=!a&&t.ammo>0&&this.flick<.55;this.grip.visible=d;for(let[e,n]of this.held.entries())n.visible=d&&e===t.document;if(this.laptop.root.visible=t.cover>.02,this.slab.visible=t.cover>.02,!t.cover)return;let f=1-t.cover;this.laptop.root.position.y=-.17-f*.34,this.laptop.root.rotation.x=.16,this.slab.position.set(0,-.05-f*.75,-.72),this.laptop.animate(e,t)}},fx=new va;fx.setAttribute(`position`,new W([-1,-1,0,3,-1,0,-1,3,0],3));var px=new qc(-1,1,1,-1,0,1),mx=`
in vec3 position;
out vec2 uv;
void main() { uv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,hx=class{uniforms;material;scene=new wi;constructor(e,t,n={}){this.uniforms=e,this.material=new Sc({glslVersion:Pn,uniforms:e,defines:n,vertexShader:mx,depthTest:!1,depthWrite:!1,fragmentShader:`precision highp float;
precision highp int;
in vec2 uv;
out vec4 result;
${t}`});let r=new Va(fx,this.material);r.frustumCulled=!1,this.scene.add(r)}draw(e,t){e.setRenderTarget(t),e.render(this.scene,px)}},gx=()=>({value:null}),_x=`
uniform highp sampler2D uSceneDepth;
uniform vec2 uDepthRange;
uniform vec2 uFrustum;
float eyeDepth(vec2 at) {
  float depth = texture(uSceneDepth, at).x;
  return uDepthRange.x * uDepthRange.y / (uDepthRange.y - depth * (uDepthRange.y - uDepthRange.x));
}
vec3 eyePosition(vec2 at) {
  float z = eyeDepth(at);
  return vec3((at * 2. - 1.) * uFrustum * z, -z);
}
vec3 unfold(vec2 packed) {
  packed = packed * 2. - 1.;
  vec3 n = vec3(packed, 1. - abs(packed.x) - abs(packed.y));
  float under = max(-n.z, 0.);
  n.xy += vec2(n.x >= 0. ? -under : under, n.y >= 0. ? -under : under);
  return normalize(n);
}
float dither(vec2 at) { return fract(52.9829189 * fract(dot(at, vec2(.06711056, .00583715)))); }`,vx={value:new z(1,1)};function yx(){return new hx({uSceneDepth:xp.uSceneDepth,uDepthRange:xp.uDepthRange,uFrustum:vx,uLines:gx()},`
${_x}
uniform sampler2D uLines;
void main() {
  vec3 here = eyePosition(uv);
  vec3 normal = unfold(texture(uLines, uv).xy);
  float reach = min(.16, .42 / -here.z);
  float turn = dither(gl_FragCoord.xy) * 6.2831853;
  float sum = 0.;
  for (int i = 0; i < 9; i++) {
    float step = (float(i) + .5) / 9.;
    float angle = turn + float(i) * 2.399963;
    vec2 at = uv + vec2(cos(angle), sin(angle)) * reach * step * vec2(uFrustum.y / uFrustum.x, 1.);
    vec3 toward = eyePosition(at) - here;
    float gap = dot(toward, toward);
    sum += max(0., dot(toward, normal) - .015 - .002 * -here.z) / (gap + .02) * max(0., 1. - gap / .36);
  }
  result = vec4(clamp(sum * .2, 0., 1.), 0., 0., 1.);
}`)}function bx(e,t){return new hx({uSceneDepth:xp.uSceneDepth,uDepthRange:xp.uDepthRange,uFrustum:vx,uSunMatrix:e,uShadowMap:t,uViewToWorld:{value:new H},uShaftReach:{value:16},uShadowCeiling:{value:1e4}},`
${_x}
uniform highp sampler2DShadow uShadowMap;
uniform mat4 uSunMatrix;
uniform mat4 uViewToWorld;
uniform float uShaftReach;
uniform float uShadowCeiling;
void main() {
  vec3 end = eyePosition(uv);
  float span = min(length(end), uShaftReach);
  vec3 ray = normalize(end);
  float sum = 0.;
  for (int i = 0; i < 18; i++) {
    float along = (float(i) + dither(gl_FragCoord.xy)) / 18.;
    vec3 world = (uViewToWorld * vec4(ray * span * along, 1.)).xyz;
    vec3 at = (uSunMatrix * vec4(world, 1.)).xyz;
    if (at.x > .01 && at.x < .99 && at.y > .01 && at.y < .99 && at.z < 1. && world.y < uShadowCeiling) sum += texture(uShadowMap, at);
  }
  result = vec4(sum / 18. * span / uShaftReach, 0., 0., 1.);
}`)}function xx(){return new hx({uSceneDepth:xp.uSceneDepth,uDepthRange:xp.uDepthRange,uFrustum:vx,uPaint:gx(),uLines:gx(),uOcclusion:gx(),uShafts:gx(),uResolution:xp.uResolution,uScale:{value:1},uViewToWorld:{value:new V},uSunView:{value:new B},uSunColor:{value:new U},uSkyShade:{value:new U},uGroundShade:{value:new U},uFillDirection:{value:new B(-.55,.1,.83)},uInk:{value:new U(790312)},uRim:{value:new U},uBackground:{value:new U},uFogColor:{value:new U},uFogRange:{value:new z(10,60)},uShaftColor:{value:new U},uDots:{value:1}},`
${_x}
uniform sampler2D uPaint;
uniform sampler2D uLines;
uniform sampler2D uOcclusion;
uniform sampler2D uShafts;
uniform vec2 uResolution;
uniform float uScale;
uniform mat3 uViewToWorld;
uniform vec3 uSunView;
uniform vec3 uSunColor;
uniform vec3 uSkyShade;
uniform vec3 uGroundShade;
uniform vec3 uFillDirection;
uniform vec3 uInk;
uniform vec3 uRim;
uniform vec3 uBackground;
uniform vec3 uFogColor;
uniform vec2 uFogRange;
uniform vec3 uShaftColor;
uniform float uDots;

vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow(max(c + .055, 0.) / 1.055, vec3(2.4)), step(.04045, c));
}

// Coverage of a rotated dot screen. The tone is read at each dot's centre by
// the caller so dots stay round across a shadow edge.
float screen(vec2 at, float pitch, float tone) {
  vec2 cell = fract(at / pitch) - .5;
  float radius = sqrt(clamp(tone, 0., 1.)) * .74;
  float soft = .9 / pitch;
  return 1. - smoothstep(radius - soft, radius + soft, length(cell));
}

float softOcclusion(vec2 at) {
  vec2 o = 1.5 / uResolution;
  return .25 * (texture(uOcclusion, at + o).x + texture(uOcclusion, at - o).x
    + texture(uOcclusion, at + vec2(o.x, -o.y)).x + texture(uOcclusion, at + vec2(-o.x, o.y)).x);
}

void main() {
  vec4 paint = texture(uPaint, uv);
  vec4 lines = texture(uLines, uv);
  float depth = texture(uSceneDepth, uv).x;
  float z = eyeDepth(uv);
  vec3 albedo = toLinear(paint.rgb);
  vec3 color;

  if (depth >= 1.) color = uBackground;
  else if (lines.z < .01) color = albedo;
  else {
    vec3 normal = unfold(lines.xy);
    vec3 world = uViewToWorld * normal;
    mat2 turn = mat2(.866, .5, -.5, .866);
    float pitch = max(3.2, 6.2 * uScale);
    vec2 rotated = turn * gl_FragCoord.xy;
    vec2 centre = (transpose(turn) * ((floor(rotated / pitch) + .5) * pitch)) / uResolution;
    float occluded = softOcclusion(uv);
    float occludedDot = softOcclusion(centre);

    float shade = 1. - lines.w;
    // Penumbras and glancing light print as dots; full light and full shade stay flat.
    float dotted = mix(shade, screen(rotated, pitch, smoothstep(.2, .84, shade)), uDots);
    float lit = 1. - dotted;
    vec3 ambient = mix(uGroundShade, uSkyShade, world.y * .5 + .5) * (1. + .26 * dot(world, uFillDirection));
    color = albedo * mix(ambient, uSunColor, lit);
    float contact = screen(rotated, pitch, smoothstep(.1, .75, occludedDot) * .82);
    color *= 1. - .34 * contact * uDots - .3 * occluded;

    if (lines.z > ${(pp-.01).toFixed(2)}) {
      float edge = smoothstep(.45, .8, 1. - normal.z) * smoothstep(-.1, .5, dot(normal, uSunView));
      color = mix(color, (albedo * 1.5 + .1) * uRim, edge * .8);
    }
    // Screens and windows light themselves; only lamps are bright enough to bloom.
    color = mix(color, albedo * (1. + .75 * smoothstep(.8, 1., paint.a)), paint.a);
    color = mix(color, uFogColor, smoothstep(uFogRange.x, uFogRange.y, z) * (1. - .55 * paint.a));
  }

  // Plane-aware outlines: on a flat surface device depth is linear across the
  // screen, so its second difference vanishes however steep the view.
  float reach = clamp(5.4 / z, .8, 2.3) * max(uScale, .62);
  vec2 px = reach / uResolution;
  float crease = 0.;
  float jump = 0.;
  float nearest = z;
  for (int i = 0; i < 4; i++) {
    vec2 o = (i == 0 ? vec2(1., 0.) : i == 1 ? vec2(0., 1.) : i == 2 ? vec2(.7, .7) : vec2(.7, -.7)) * px;
    float a = texture(uSceneDepth, uv + o).x;
    float b = texture(uSceneDepth, uv - o).x;
    vec4 la = texture(uLines, uv + o);
    vec4 lb = texture(uLines, uv - o);
    jump = max(jump, abs(a + b - 2. * depth) * z * z / uDepthRange.x);
    nearest = min(nearest, min(eyeDepth(uv + o), eyeDepth(uv - o)));
    vec3 na = unfold(la.xy);
    vec3 nb = unfold(lb.xy);
    float bothInked = step(.01, min(la.z, lb.z));
    crease = max(crease, smoothstep(.42, .8, 1. - dot(na, nb)) * bothInked);
    crease = max(crease, step(.006, abs(la.z - lb.z)) * bothInked * .85);
  }
  float apart = .03 + .014 * z;
  float silhouette = smoothstep(apart, apart * 2.4, jump);
  float far = smoothstep(uFogRange.x * .55, uFogRange.y * .75, nearest);
  float line = max(silhouette, crease * (1. - smoothstep(7., 17., nearest))) * (1. - .88 * far);
  color = mix(color, mix(uInk, uFogColor * .5, far), line);

  vec2 o = 2. / uResolution * 2.;
  float shaft = .25 * (texture(uShafts, uv + o).x + texture(uShafts, uv - o).x
    + texture(uShafts, uv + vec2(o.x, -o.y)).x + texture(uShafts, uv + vec2(-o.x, o.y)).x);
  color += uShaftColor * shaft;
  result = vec4(color, 1.);
}`)}function Sx(){return new hx({uSource:gx(),uTexel:{value:new z}},`
uniform sampler2D uSource;
uniform vec2 uTexel;
void main() {
  vec3 sum = vec3(0.);
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(i < 2 ? -1. : 1., i % 2 == 0 ? -1. : 1.) * uTexel;
    // The clamp also keeps one bad pixel from spreading across the whole frame.
    vec3 c = clamp(texture(uSource, uv + o).rgb, 0., 6.);
    float peak = max(c.r, max(c.g, c.b));
    sum += c * smoothstep(1.12, 1.8, peak);
  }
  result = vec4(sum * .25, 1.);
}`)}function Cx(){return new hx({uSource:gx(),uTexel:{value:new z}},`
uniform sampler2D uSource;
uniform vec2 uTexel;
void main() {
  vec3 sum = texture(uSource, uv).rgb * 4.;
  sum += texture(uSource, uv + uTexel).rgb + texture(uSource, uv - uTexel).rgb;
  sum += texture(uSource, uv + vec2(uTexel.x, -uTexel.y)).rgb + texture(uSource, uv + vec2(-uTexel.x, uTexel.y)).rgb;
  result = vec4(sum / 8., 1.);
}`)}function wx(){let e=new hx({uSource:gx(),uTexel:{value:new z}},`
uniform sampler2D uSource;
uniform vec2 uTexel;
void main() {
  vec3 sum = vec3(0.);
  sum += texture(uSource, uv + vec2(-2., 0.) * uTexel).rgb + texture(uSource, uv + vec2(2., 0.) * uTexel).rgb;
  sum += texture(uSource, uv + vec2(0., -2.) * uTexel).rgb + texture(uSource, uv + vec2(0., 2.) * uTexel).rgb;
  sum += 2. * (texture(uSource, uv + vec2(-1., 1.) * uTexel).rgb + texture(uSource, uv + uTexel).rgb);
  sum += 2. * (texture(uSource, uv + vec2(1., -1.) * uTexel).rgb + texture(uSource, uv - uTexel).rgb);
  result = vec4(sum / 12., 1.);
}`);return e.material.blending=2,e.material.transparent=!0,e}function Tx(){return new hx({uSource:gx(),uBloom:gx(),uResolution:xp.uResolution,uScale:{value:1},uTime:{value:0},uBloomStrength:{value:.8},uSaturation:{value:1},uGrade:{value:new U(1,1,1)},uSplit:{value:0},uHurt:{value:0},uStreaks:{value:0},uFocus:{value:new z(.5,.5)},uImpact:{value:0},uImpactPaper:{value:new U(0xfff3cf)},uImpactInk:{value:new U(1313580)},uCrouch:{value:0},uFade:{value:0}},`
uniform sampler2D uSource;
uniform sampler2D uBloom;
uniform vec2 uResolution;
uniform float uScale;
uniform float uTime;
uniform float uBloomStrength;
uniform float uSaturation;
uniform vec3 uGrade;
uniform float uSplit;
uniform float uHurt;
uniform float uStreaks;
uniform vec2 uFocus;
uniform float uImpact;
uniform vec3 uImpactPaper;
uniform vec3 uImpactInk;
uniform float uCrouch;
uniform float uFade;

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

vec3 encode(vec3 c) {
  c = max(c, 0.);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
}

void main() {
  vec2 fromFocus = (uv - uFocus) * vec2(uResolution.x / uResolution.y, 1.);
  vec3 color = texture(uSource, uv).rgb;
  if (uSplit > .001) {
    // Misregistered colour plates, like a badly aligned comic print.
    vec2 slip = vec2(uSplit, uSplit * -.45) * uScale / uResolution;
    color.r = texture(uSource, uv + slip).r;
    color.b = texture(uSource, uv - slip).b;
  }
  color += texture(uBloom, uv).rgb * uBloomStrength;
  float luma = dot(color, vec3(.2126, .7152, .0722));
  color = mix(vec3(luma), color, uSaturation) * uGrade;
  // Roll off highlights only, so the flat comic colours keep their exact hue.
  color = min(color, .82) + (1. - exp(-max(color - .82, 0.) * 5.5)) * .18;

  if (uStreaks > .001) {
    // atan is undefined at the exact centre, which a pixel can land on.
    float angle = atan(fromFocus.y, fromFocus.x + 1e-5);
    float sector = floor((angle + 3.14159) * 21.);
    float beat = floor(uTime * 20.);
    float pick = hash(sector + beat * 13.7);
    float inside = abs(fract((angle + 3.14159) * 21.) - .5) * 2.;
    float start = mix(.42, .95, hash(sector * 3.1 + beat)) + (1. - uStreaks) * .5;
    float radius = length(fromFocus);
    float streak = step(.52, pick) * smoothstep(start, start + .34, radius) * step(inside, .2 + .6 * smoothstep(start, start + .8, radius));
    color = mix(color, vec3(1., .965, .8), streak * uStreaks * .8);
  }

  float edge = dot(uv - .5, uv - .5);
  color *= 1. - smoothstep(.2, .62, edge) * .42;
  color = mix(color, vec3(.86, .02, .09), uHurt * smoothstep(.05, .42, edge) * .85);
  color *= 1. - uCrouch * .22;

  color = encode(color);
  if (uImpact > .001) {
    float tone = dot(color, vec3(.3, .59, .11));
    float ink = smoothstep(.40, .46, tone);
    color = mix(color, mix(uImpactInk, uImpactPaper, ink), uImpact);
  }
  color = mix(color, vec3(.04, .05, .13), uFade);
  result = vec4(color, 1.);
}`)}function Ex(){return new hx({uSource:gx(),uTexel:{value:new z}},`
uniform sampler2D uSource;
uniform vec2 uTexel;
float luma(vec3 c) { return dot(c, vec3(.299, .587, .114)); }
void main() {
  vec3 centre = texture(uSource, uv).rgb;
  float nw = luma(texture(uSource, uv + vec2(-1., 1.) * uTexel).rgb);
  float ne = luma(texture(uSource, uv + uTexel).rgb);
  float sw = luma(texture(uSource, uv - uTexel).rgb);
  float se = luma(texture(uSource, uv + vec2(1., -1.) * uTexel).rgb);
  float here = luma(centre);
  float low = min(here, min(min(nw, ne), min(sw, se)));
  float high = max(here, max(max(nw, ne), max(sw, se)));
  if (high - low < max(.05, high * .125)) { result = vec4(centre, 1.); return; }
  vec2 along = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se));
  float ease = max((nw + ne + sw + se) * .03125, .0078125);
  along = clamp(along / (min(abs(along.x), abs(along.y)) + ease), -8., 8.) * uTexel;
  vec3 a = .5 * (texture(uSource, uv - along * .16667).rgb + texture(uSource, uv + along * .16667).rgb);
  vec3 b = a * .5 + .25 * (texture(uSource, uv - along * .5).rgb + texture(uSource, uv + along * .5).rgb);
  float lb = luma(b);
  result = vec4(lb < low || lb > high ? a : b, 1.);
}`)}var Dx=48,Ox=1/36,kx=1/54,Ax=1/58,jx=1/60,Mx=.1,Nx=.5,Px=.08,Fx=.07,Ix=.93,Lx=class{scale=1;window=new Float32Array(Dx);filled=0;slowWindows=0;calmWindows=0;trial;rest=0;patience=24;climbAfter=12;climbed=!1;measure(e){if(e>Mx||(this.window[this.filled++]=e,this.filled<Dx))return!1;this.filled=0,this.window.sort();let t=0;for(let e=0;e<44;e++)t+=this.window[e]/44;return this.judge(t)}judge(e){this.rest&&this.rest--;let{trial:t}=this;return this.trial=void 0,t&&e>t.average*Ix?(this.rest=this.patience,this.patience*=2,this.change(t.scale)):(this.slowWindows=e>kx?this.slowWindows+1:0,this.calmWindows=e<Ax?this.calmWindows+1:0,(e>Ox||this.slowWindows>1)&&this.scale>Nx&&!this.rest?(this.climbed&&(this.climbAfter*=2),this.climbed=!1,this.trial={scale:this.scale,average:e},this.change(Math.max(Nx,Math.min(this.scale-Px,this.scale*Math.sqrt(jx/e))))):this.scale<1&&this.calmWindows>=this.climbAfter&&(this.climbed=!0,this.change(Math.min(1,this.scale+Fx))))}change(e){return this.scale=e,this.slowWindows=this.calmWindows=0,!0}};function Rx(){return{split:0,hurt:0,streaks:0,impact:0,crouch:0,fade:0,focusX:.5,focusY:.5}}var zx=2048,Bx=34,Vx=5,Hx=new B(0,1,0),Ux=new H().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Wx=class{gl;quality=new Lx;lite=matchMedia(`(pointer: coarse)`).matches;surfaces;beauty;occluded;shafts;graded;glow;sunMap;sunCamera=new qc(-1,1,1,-1,1,68);occlusion=yx();shaft=bx(fp.uSunMatrix,fp.uShadowMap);ink=xx();bright=Sx();shrink=Cx();grow=wx();finish=Tx();smooth=Ex();focus=new B;forward=new B;turn=new yr;lampOrder=[];lampSource;blockers=[];surfacesOf=[];constructor(e){this.gl=new Nf({canvas:e,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`}),this.gl.autoClear=!1,this.gl.info.autoReset=!1;let t={type:this.gl.extensions.has(`EXT_color_buffer_half_float`)||this.gl.extensions.has(`EXT_color_buffer_float`)?bt:pt,depthBuffer:!1};this.surfaces=new zr(1,1,{count:2,samples:this.lite?0:4,depthTexture:new Ho(1,1,vt)}),this.surfaces.textures[1].minFilter=this.surfaces.textures[1].magFilter=st,this.beauty=new zr(1,1,t),this.graded=new zr(1,1,{depthBuffer:!1}),this.occluded=new zr(1,1,{depthBuffer:!1,format:jt}),this.shafts=new zr(1,1,{depthBuffer:!1,format:jt}),this.glow=Array.from({length:Vx},()=>new zr(1,1,t)),this.sunMap=new zr(zx,zx,{format:jt,generateMipmaps:!1});let n=new Ho(zx,zx,vt);n.compareFunction=515,n.minFilter=n.magFilter=ut,this.sunMap.depthTexture=n,this.sunCamera.layers.enable(3),this.resize()}resize(){let e=Math.min(devicePixelRatio,this.lite?1.5:2)*this.quality.scale;this.gl.setPixelRatio(e),this.gl.setSize(innerWidth,innerHeight,!1);let{width:t,height:n}=this.gl.domElement;for(let e of[this.surfaces,this.beauty,this.graded])e.setSize(t,n);this.occluded.setSize(Math.ceil(t/2),Math.ceil(n/2)),this.shafts.setSize(Math.ceil(t/4),Math.ceil(n/4)),this.glow.forEach((e,r)=>e.setSize(Math.max(2,t>>r+1),Math.max(2,n>>r+1))),xp.uResolution.value.set(t,n);let r=Math.min(1.4,Math.max(.8,Math.min(innerWidth,innerHeight)/810));this.ink.uniforms.uScale.value=this.finish.uniforms.uScale.value=e*r}adapt(e){this.quality.measure(e)&&this.resize()}render(e,t,n,r,i){let{gl:a}=this;a.info.reset(),fp.uTime.value=i%3600,t.updateMatrixWorld(),fp.uEye.value.copy(t.position),this.lightSun(e,t,n),this.lightLamps(t,n),this.drawSurfaces(e,t),this.drawInk(e,t,n),this.drawVeils(e,t),this.drawBloom(),this.drawFinish(n,r,i)}lightSun(e,t,n){let r=n.shadowReach??11,i=fp.uSunDirection.value.fromArray(n.sun).normalize();t.getWorldDirection(this.forward),this.focus.copy(t.position).addScaledVector(this.forward.setY(0).normalize(),r*.62);let a=this.sunCamera;a.left=a.bottom=-r,a.right=a.top=r,a.up.copy(Hx),a.position.copy(this.focus).addScaledVector(i,Bx),a.lookAt(this.focus);let o=2*r/zx;this.focus.applyQuaternion(this.turn.copy(a.quaternion).invert()),this.focus.set(Math.round(this.focus.x/o)*o,Math.round(this.focus.y/o)*o,this.focus.z).applyQuaternion(a.quaternion),a.position.copy(this.focus).addScaledVector(i,Bx),a.updateProjectionMatrix(),a.updateMatrixWorld(),fp.uSunMatrix.value.copy(Ux).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),fp.uShadowTexel.value=1/zx,fp.uShadowCeiling.value=this.shaft.uniforms.uShadowCeiling.value=n.ceiling??1e4,fp.uShadowMap.value=this.sunMap.depthTexture,this.gl.setRenderTarget(this.sunMap),this.gl.clear(),this.disguise(e),this.gl.render(e,a);for(let[e,t]of this.blockers.entries())t.material=this.surfacesOf[e];this.blockers.length=this.surfacesOf.length=0}disguise(e){if(e.visible){e instanceof Va&&e.material instanceof yp&&e.layers.test(this.sunCamera.layers)&&(this.blockers.push(e),this.surfacesOf.push(e.material),e.material=e.material.caster);for(let t of e.children)this.disguise(t)}}lightLamps(e,t){if(this.lampSource!==t.lamps){this.lampSource=t.lamps,this.lampOrder.length=0;for(let e of t.lamps??[])this.lampOrder.push({lamp:e,distance:0})}for(let t of this.lampOrder){let[n,r,i]=t.lamp;t.distance=Math.hypot(n-this.focus.x,r-e.position.y,i-this.focus.z)}this.lampOrder.sort((e,t)=>e.distance-t.distance);let n=this.lampOrder[10]?.distance??1/0;for(let e=0;e<10;e++){let t=this.lampOrder[e],r=fp.uLamps.value[e];t?r.set(t.lamp[0],t.lamp[1],t.lamp[2],t.lamp[3]*Math.min(1,Math.max(.01,(n-t.distance)/3))):r.set(0,-1e4,0,1)}}drawSurfaces(e,t){t.layers.set(0),t.layers.enable(2),this.gl.setRenderTarget(this.surfaces),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(e,t),xp.uSceneDepth.value=this.surfaces.depthTexture,xp.uDepthRange.value.set(t.near,t.far),vx.value.set(1/t.projectionMatrix.elements[0],1/t.projectionMatrix.elements[5])}drawInk(e,t,n){let{gl:r}=this;this.occlusion.uniforms.uLines.value=this.surfaces.textures[1],this.occlusion.draw(r,this.occluded);let i=this.lite?0:n.shafts??0;i&&(this.shaft.uniforms.uViewToWorld.value.copy(t.matrixWorld),this.shaft.uniforms.uShaftReach.value=(n.shadowReach??11)*1.5,this.shaft.draw(r,this.shafts));let{uniforms:a}=this.ink;a.uPaint.value=this.surfaces.textures[0],a.uLines.value=this.surfaces.textures[1],a.uOcclusion.value=this.occluded.texture,a.uShafts.value=this.shafts.texture,a.uViewToWorld.value.setFromMatrix4(t.matrixWorld),a.uSunView.value.copy(fp.uSunDirection.value).transformDirection(t.matrixWorldInverse),a.uSunColor.value.set(n.sunColor).multiplyScalar(n.sunStrength??1.12),a.uSkyShade.value.set(n.skyShade),a.uGroundShade.value.set(n.groundShade),a.uRim.value.set(n.rim??n.sunColor),a.uShaftColor.value.set(n.sunColor).multiplyScalar(i),e.background instanceof U&&a.uBackground.value.copy(e.background),e.fog instanceof Ci&&(a.uFogColor.value.copy(e.fog.color),a.uFogRange.value.set(e.fog.near,e.fog.far)),this.ink.draw(r,this.beauty)}drawVeils(e,t){t.layers.set(1);let n=e.background;e.background=null,this.gl.setRenderTarget(this.beauty),this.gl.render(e,t),e.background=n,t.layers.set(0)}drawBloom(){let{gl:e,glow:t}=this;this.bright.uniforms.uSource.value=this.beauty.texture,this.bright.uniforms.uTexel.value.set(.5/t[0].width,.5/t[0].height),this.bright.draw(e,t[0]);for(let n=1;n<Vx;n++)this.shrink.uniforms.uSource.value=t[n-1].texture,this.shrink.uniforms.uTexel.value.set(1/t[n-1].width,1/t[n-1].height),this.shrink.draw(e,t[n]);for(let n=4;n>0;n--)this.grow.uniforms.uSource.value=t[n].texture,this.grow.uniforms.uTexel.value.set(.5/t[n].width,.5/t[n].height),this.grow.draw(e,t[n-1])}drawFinish(e,t,n){let{uniforms:r}=this.finish;r.uSource.value=this.beauty.texture,r.uBloom.value=this.glow[0].texture,r.uTime.value=n%600,r.uBloomStrength.value=e.bloom??.5,r.uSaturation.value=e.saturation??1.06,r.uGrade.value.set(e.grade??0xffffff),r.uSplit.value=t.split,r.uHurt.value=t.hurt,r.uStreaks.value=t.streaks,r.uImpact.value=t.impact,r.uCrouch.value=t.crouch,r.uFade.value=t.fade,r.uFocus.value.set(t.focusX,t.focusY);let i=this.gl.getPixelRatio()>=1.6;this.finish.draw(this.gl,i?null:this.graded),i||(this.smooth.uniforms.uSource.value=this.graded.texture,this.smooth.uniforms.uTexel.value.set(1/this.graded.width,1/this.graded.height),this.smooth.draw(this.gl,null))}},Gx=matchMedia(`(pointer: coarse)`).matches?26:9,Kx=62,qx=26,Jx=.62,Yx=new B,Xx=new B,Zx=new B,Qx=new B,$x=new B(0,0,1),e5={x:0,y:0,z:0,yaw:0},t5={x:0,y:0,z:0,yaw:0},n5=new B;function r5(e,t,n){return Math.sin(e*t+n)*Math.sin(e*t*.63+n*2)}var i5=class{effects=Rx();markers=[];renderer;travelTime=0;stages;scene=new wi;camera=new Kc(58,1,.05,250);stage;bankers=new Map;throws=new Map;debris=new Q8;player=new dx;cinema=new R8;view={x:0,y:1.6,z:0,yaw:0,pitch:0,roll:0,fov:58};ray=new fl;pages=[];nextPage=0;shots=[];splats=[];piece;pickup;struckAt=new B;struckNormal=new B;struckObject;look={x:0,y:0};velocity=new B;wasAt=new B;trauma=0;freeze=0;slow=0;clock=0;nearest=1/0;candidate;punch=0;subject;zoom=0;constructor(e,t){this.renderer=new Wx(e),this.stages=t;for(let e=0;e<qx;e++){let t=kb(e%3==0?`slide`:e%3==1?`memo`:`deck`);t.visible=!1,this.pages.push(t)}}resize(){this.renderer.resize()}enter(e){this.leave(),this.scene=new wi,this.camera=new Kc(48,innerWidth/innerHeight,.05,320),this.camera.rotation.order=`YXZ`,this.stage=this.stages[e.id](this.scene,e),this.scene.add(this.debris.root,this.camera,...this.pages),this.camera.add(this.player.root),this.player.equip(e.id);for(let e of this.pages)e.visible=!1;this.debris.clear(),this.clock=0,this.stage.view(0,0,this.view),this.wasAt.set(this.view.x,this.view.y,this.view.z)}leave(){this.cinema.clear(),this.scene.remove(this.debris.root,...this.pages),this.camera.remove(this.player.root);for(let e of this.bankers.values())e.dispose();this.bankers.clear(),this.throws.clear(),this.shots=[],this.splats=[],this.piece=this.pickup=void 0,this.scene.traverse(a5)}tempo(e){return this.freeze=Math.max(0,this.freeze-e),this.slow=Math.max(0,this.slow-e),this.freeze?e*.03:this.slow?e*.32:e}hear(e,t){let n=+!Z.matches;switch(e.type){case`stop`:this.dress(t);break;case`enter`:this.introduce(e.enemy,t);break;case`shot`:this.shoot(e.document,e.struck);break;case`hit`:case`out`:this.react(e.enemy,e.zone,e.document,e.type===`out`,t.hostiles===0);break;case`unguarded`:this.dropGuard(e.enemy);break;case`blocked`:this.later(()=>{this.debris.paper(this.struckAt.clone(),Zx.set(0,1.2,0),5,2.6),this.bankers.get(e.enemy)?.rig.jolt(`chestPitch`,-3)});break;case`complaint`:this.react(e.enemy,`body`,0,!0);break;case`throw`:this.launch(e.flight,t);break;case`rejected`:this.reject(e.flight);break;case`hurt`:this.trauma=.75*n,this.effects.hurt=1,this.effects.split=9*n,e.flight?this.splat(e.flight):this.freeze=.06;for(let e of this.bankers.values())e.boast();break;case`dodged`:this.trauma=Math.max(this.trauma,.22*n),e.flight&&this.deflect(e.flight),e.perfect&&(this.slow=.28);break;case`slam`:this.piece?.trigger(),this.trauma=.6*n;break;case`pickup`:this.pickup&&=(this.pickup.getWorldPosition(Yx),this.debris.pop(Yx,.6),this.debris.shatter(Yx,Zx.set(0,2,0),14,4,[0xffc338,0xfffdf2]),this.pickup.removeFromParent(),void 0);break;case`special`:this.slow=.5,this.effects.streaks=n,this.punch=1;break;case`phase`:this.freeze=.09,this.effects.impact=n*.9,this.trauma=.6*n;break;case`clear`:this.piece=void 0,this.pickup?.removeFromParent(),this.pickup=void 0}}get dragging(){return this.slow>0}spotlight(e){this.subject=e,e&&!Z.matches&&(this.effects.streaks=1)}pick(e,t,n){this.camera.updateMatrixWorld(),this.ray.setFromCamera(new z(e/innerWidth*2-1,1-t/innerHeight*2),this.camera);let{ray:r}=this.ray,i=Gx/this.pixels(1);this.nearest=1/0,this.candidate=void 0;let a=this.wall();for(let[e,{at:t}]of this.throws){let n=t.distanceTo(r.origin);r.distanceToPoint(t)<(e.heavy?.42:.24)+i*n&&this.claim(n,{flight:e})}for(let[e,t]of this.bankers){let n=t.aimed(r,i);n&&n.distance<a+(n.zone===`body`?.12:.7)&&this.claim(n.distance,{enemy:e,zone:n.zone})}if(this.piece&&n.propReady){let e=this.piece.centre.distanceTo(r.origin);r.distanceToPoint(this.piece.centre)<this.piece.radius+i*e&&this.claim(e,`prop`)}if(this.pickup){this.pickup.getWorldPosition(Yx);let e=Yx.distanceTo(r.origin);r.distanceToPoint(Yx)<.24+i*e&&this.claim(e,`pickup`)}return this.candidate?(r.at(this.nearest,this.struckAt),this.struckNormal.copy(r.direction).negate(),this.struckObject=void 0):a===1/0&&r.at(24,this.struckAt),this.candidate}claim(e,t){e>=this.nearest||(this.nearest=e,this.candidate=t)}wall(){this.struckObject=void 0;let[e]=this.ray.intersectObjects(this.scene.children.filter(e=>!e.userData.ghost&&e!==this.camera&&e!==this.debris.root),!0).filter(({object:e})=>e.visible&&!e.userData.ghost);return e?(this.struckAt.copy(e.point),this.struckNormal.copy(e.face?.normal??$x).transformDirection(e.object.matrixWorld),this.struckNormal.dot(this.ray.ray.direction)>0&&this.struckNormal.negate(),this.struckObject=e.object,e.distance):1/0}draw(e,t,n){let{stage:r,camera:i,view:a,effects:o}=this;r&&(this.clock+=t,this.settleEffects(e,t),r.view(e.rail,this.clock,a),r.animate?.(e.rail,this.clock,t),this.frame(e,t,n),this.velocity.set(a.x,a.y,a.z).sub(this.wasAt).divideScalar(Math.max(t,.001)),this.wasAt.set(a.x,a.y,a.z),this.moveBankers(e,t),this.moveThrows(e,t),this.moveShots(t),this.moveSplats(t),this.piece?.animate(t),this.pickup&&(this.pickup.rotation.y+=t*2.4,this.pickup.position.y+=Math.sin(this.clock*3)*t*.08),this.debris.animate(t,i,r.floor,r.wind),this.mark(e),this.renderer.render(this.scene,i,r.lighting,o,this.clock))}film(e,t,n){let{stage:r,camera:i,view:a}=this;r&&(this.clock+=n,r.view(0,this.clock,a),r.animate?.(0,this.clock,n),i.aspect=innerWidth/innerHeight,this.player.root.visible=!1,this.cinema.frame(e,a,this.scene,i,this.effects,t,n),this.debris.animate(n,i,r.floor,r.wind),this.renderer.render(this.scene,i,r.lighting,this.effects,this.clock))}resume(){this.cinema.clear(),this.player.root.visible=!0,Object.assign(this.effects,Rx())}settleEffects(e,t){let{effects:n}=this,r=e.life===1&&e.mode===`play`?.3+(Z.matches?0:.1*Math.sin(this.clock*6)):0;n.hurt=Math.max(r,n.hurt-t*1.7),n.split=Math.max(0,n.split-t*22);let i=Z.matches?0:this.stage?.rush??0;n.streaks=Math.max(e.special||this.subject?n.streaks*.75:i,n.streaks-t*3),n.impact=Math.max(0,n.impact-t*9),n.crouch=e.cover,this.trauma=Math.max(0,this.trauma-t*1.9),this.punch=vr.damp(this.punch,+!!e.special,9,t)}frame(e,t,n){let{camera:r,view:i}=this,a=n.x/innerWidth*2-1,o=1-n.y/innerHeight*2;this.look.x=vr.damp(this.look.x,a,7,t),this.look.y=vr.damp(this.look.y,o,7,t);let s=this.trauma*this.trauma,c=this.clock,l=1-e.intro;r.position.set(i.x,i.y-Jx*e.cover+l*l*.25,i.z),r.rotation.set(i.pitch+this.look.y*.05-e.cover*.03+e.kick*.012+r5(c,61,1)*s*.07-l*l*.16,i.yaw-this.look.x*.085+r5(c,53,4)*s*.07,i.roll+r5(c,47,8)*s*.09-this.look.x*.012);let u=innerWidth/innerHeight,d=Mh()<1?.43:.79;this.zoom=vr.damp(this.zoom,Number(this.subject!==void 0),this.subject?11:8,Math.max(t,1/120));let f=this.subject&&this.bankers.get(this.subject);if(f){f.top(Yx).y-=.34;let{x:e,y:t,z:n}=Yx.sub(r.position),i=Math.hypot(e,n);r.rotation.x=vr.lerp(r.rotation.x,Math.atan2(t,i),this.zoom),r.rotation.y+=Math.atan2(Math.sin(Math.atan2(-e,-n)-r.rotation.y),Math.cos(Math.atan2(-e,-n)-r.rotation.y))*this.zoom-.11*this.zoom*Number(u>1)}r.fov=i.fov-this.punch*7-e.kick*.6-this.zoom*i.fov*(u>1?.46:.3),r.aspect=u,r.zoom=Math.min(1,Math.tan(vr.degToRad(i.fov/2))*u/d),r.updateProjectionMatrix(),r.updateMatrixWorld(),this.player.root.visible=this.zoom<.3,this.player.root.scale.setScalar(1/r.zoom**.72),this.player.animate(t,e,{x:this.look.x,y:this.look.y},d)}dress(e){let t=e.place;if(this.piece=t.prop?this.stage.piece?.(e.encounter):void 0,this.piece&&!this.piece.object.parent&&this.scene.add(this.piece.object),!t.pickup)return;this.pickup=kb(t.pickup),this.pickup.scale.setScalar(1.5),this.pickup.userData.ghost=!0;let n=t.posts[0][0]<0?1:-1,{x:r,z:i}=Ih(this.view,n*1.15*Mh(),3.6);this.pickup.position.set(r,this.stage.floor(r,i)+1.3,i),t.posts.some(e=>e[2]===`ride`)?(this.pickup.position.set(n*.95*Mh(),.28,-3.6),this.camera.add(this.pickup)):this.scene.add(this.pickup)}introduce(e,t){let{beat:n}=t,r=Ab[n.chapter-1],i=e.kind===`vp`||e.kind===`boss`?`redline`:r[e.serial%r.length],a=new w8(e,Qf(e.kind,n.chapter,n.id,e.serial),i,t.place.posts[e.post][0],this.stage.ride);a.root.traverse(e=>{e.userData.ghost=!0}),this.bankers.set(e,a),this.scene.add(a.root)}moveBankers(e,t){let n=this.stage;for(let[r,i]of this.bankers)e.enemies.includes(r)?(n.place(e.encounter,r.post,this.clock,e5),r.state===`dash`&&n.place(e.encounter,r.from,this.clock,t5),i.animate(t,e5,t5,this.camera.position)):(i.root.removeFromParent(),i.dispose(),this.bankers.delete(r))}launch(e,t){let n=this.bankers.get(e.enemy);if(!n)return;let r=kb(e.heavy?`tome`:n.thrown,new yp({group:pp+.1}));r.scale.setScalar(e.heavy?1:1.3);let i=wp(new lc(1,1).translate(0,-.5,0),{color:e.heavy?0xff3348:0xffb13d,opacity:.5,additive:!0}),a=new hi;a.add(r,i),a.userData.ghost=!0,this.scene.add(a);let o=n.hand(new B),s=(e.enemy.throwsLeft-1)*(e.enemy.kind===`md`||e.enemy.kind===`boss`?.5:0);this.throws.set(e,{root:a,item:r,streak:i,from:o,at:o.clone(),curve:s+(e.serial%2?.22:-.22),spin:e.serial%2?9:-9}),t.cover<.5&&(this.effects.split=Math.max(this.effects.split,e.heavy?2.4:0))}moveThrows(e,t){for(let[n,r]of this.throws){if(!e.flights.includes(n)){this.remove(r),this.throws.delete(n);continue}let i=n.progress*(.7+.3*n.progress);Xx.set(r.curve*.25,-.06,-.42).applyMatrix4(this.camera.matrixWorld),this.stage.ride&&r.from.addScaledVector(this.velocity,t),Yx.lerpVectors(r.from,Xx,i),Zx.set(r.curve*Math.sin(Math.PI*i),Math.sin(Math.PI*i)*(n.heavy?.55:.3),0).applyQuaternion(this.camera.quaternion),Yx.add(Zx),Zx.subVectors(Yx,r.at),r.at.copy(Yx),r.root.position.copy(Yx),r.item.rotation.x+=t*(n.heavy?2.4:5),r.item.rotation.z+=t*r.spin*(n.heavy?.25:1);let a=n.progress>.62;r.item.material.flash.value=a?.5+.5*Math.sin(this.clock*60):0,this.streak(r,n,Zx)}}streak(e,t,n){let{streak:r}=e;n.lengthSq()<1e-8||(n.normalize(),Xx.subVectors(this.camera.position,e.at).normalize(),Qx.crossVectors(n,Xx).normalize(),Xx.crossVectors(Qx,n),r.quaternion.setFromRotationMatrix(new H().makeBasis(Qx,n,Xx)),r.scale.set(t.heavy?.55:.2,Math.min(1.5,t.progress*4),1))}remove(e){e.root.removeFromParent(),e.item.material.dispose(),e.streak.geometry.dispose(),e.streak.material.dispose()}reject(e){let t=this.throws.get(e);if(!t)return;let n=t.at.clone();this.debris.pop(n,e.health>0?.3:.55),e.health>0?t.item.material.flash.value=1:(this.debris.paper(n,Zx.copy(this.ray.ray.direction).multiplyScalar(3).setY(2.2),e.heavy?22:8,4),this.debris.shatter(n,Zx.set(0,2.4,0),8,5,[0xf5384f,0xffc338,0xfffdf2]),this.trauma=Math.max(this.trauma,Z.matches?0:.2),this.freeze=.035)}splat(e){let t=this.throws.get(e),n=kb(e.heavy?`tome`:this.bankers.get(e.enemy)?.thrown??`redline`);n.position.set((t?.curve??0)*.18,.03,-.36),n.rotation.set(.1,.15,(e.serial%5-2)*.22),n.scale.setScalar(e.heavy?.34:.62),n.userData.ghost=!0,this.camera.add(n),this.splats.push({mesh:n,age:0}),this.freeze=.07,n.getWorldPosition(Yx),this.debris.paper(Yx,Zx.set(0,1,0),10,3,.5)}moveSplats(e){for(let t of this.splats){t.age+=e;let n=Math.max(0,t.age-.16);t.mesh.position.y-=n*e*3.4,t.mesh.rotation.z+=e*n*2}this.splats=this.splats.filter(e=>e.age<.75||(e.mesh.removeFromParent(),!1))}deflect(e){let t=this.throws.get(e);t&&(this.debris.paper(t.at,Zx.set(0,2.4,0),e.heavy?14:5,3.4),this.debris.shatter(t.at,Zx.set(0,2,0),7,4,[0xd99a56,0xfffdf2]))}shoot(e,t){this.player.fire();let n=new B(.17,-.1,-.5).applyMatrix4(this.camera.matrixWorld),r=this.struckAt.clone(),i=vr.clamp(n.distanceTo(r)/Kx,.03,.16);this.travelTime=i;let a=kb([`slide`,`memo`,`deck`][e]);a.userData.ghost=!0,this.scene.add(a);let o=t?void 0:this.struckObject,s=this.struckNormal.clone(),c=this.ray.ray.direction.clone();this.shots.push({mesh:a,from:n,to:r,age:0,seconds:i,land:()=>this.land(r,s,c,e,o,t)}),e===2&&(this.punch=Math.max(this.punch,.18))}land(e,t,n,r,i,a){let o=r===2;if(a){this.debris.pop(e,o?1.05:.5),this.debris.paper(e,Zx.copy(n).multiplyScalar(1.6).setY(o?3.2:1.9),o?20:4,o?5.5:2.6);return}if(!i)return;let{breaks:s}=i.userData;if(s){i.visible=!1,i.getWorldPosition(Yx),this.debris.shatter(Yx,Zx.copy(n).multiplyScalar(2).setY(2.4),16,5,s,1.3),this.debris.pop(Yx,.6);return}let c=this.pages[this.nextPage];this.nextPage=(this.nextPage+1)%this.pages.length,c.geometry=kb([`slide`,`memo`,`deck`][r]).geometry,c.position.copy(e).addScaledVector(t,.02),c.quaternion.setFromUnitVectors($x,t),c.rotateZ(this.nextPage*1.7%2-1),c.scale.setScalar(.8),c.visible=!0,this.debris.shatter(e,Zx.copy(t).multiplyScalar(1.6),4,2.4,[0xfffdf2])}moveShots(e){for(let t of this.shots){t.age+=e;let n=Math.min(1,t.age/t.seconds);t.mesh.position.lerpVectors(t.from,t.to,n),t.mesh.quaternion.copy(this.camera.quaternion),t.mesh.rotateX(-1.1+n*.7),t.mesh.rotateZ(t.age*42),t.mesh.scale.setScalar(.75),n<1||(t.mesh.removeFromParent(),t.land())}this.shots=this.shots.filter(e=>e.age<e.seconds)}later(e){let t=this.shots[this.shots.length-1];if(!t){e();return}let{land:n}=t;t.land=()=>{n(),e()}}react(e,t,n,r,i=!1){let a=this.ray.ray.direction.clone();this.later(()=>{let o=this.bankers.get(e);if(!o)return;if(!r){o.flinch(t,(e.serial+n)%2?1:-1),this.freeze=Math.max(this.freeze,n===2?.05:.02);return}let{x:s,z:c}=o.root.position;o.fall(t,n,a,this.stage.floor(s,c),n5.copy(this.velocity).multiplyScalar(this.stage.ride?.35:0)),o.chest(Yx),this.debris.paper(Yx,Zx.copy(a).multiplyScalar(2.4).setY(2.8),t===`head`?14:9,4);let l=e.kind===`boss`;this.freeze=Math.max(this.freeze,l?.16:t===`head`||n===2?.065:.04),l?this.slow=1.1:i&&(this.slow=.42),Z.matches||(this.trauma=Math.max(this.trauma,l?.9:n===2?.42:.2),(l||n===2)&&(this.effects.split=l?12:4),l&&(this.effects.impact=1))})}dropGuard(e){this.later(()=>{let t=this.bankers.get(e);t&&(t.chest(Yx),this.debris.shatter(Yx,Zx.set(0,3,0),16,6,[3103940,1915526,0xfffdf2,0xffc338],1.7),this.debris.paper(Yx,Zx.set(0,3.4,0),22,5.5),this.debris.pop(Yx,1.1))})}locate(e){let t=this.bankers.get(e);return t&&this.project(t.top(Yx))}aims(){let e=[];for(let[t,n]of this.bankers)t.exposed&&!n.falling&&t.kind!==`intern`&&(this.addAim(e,`head`,n.top(Yx).lerp(n.chest(new B),.45),t),this.addAim(e,`body`,n.chest(Yx),t),t.state===`aim`&&this.addAim(e,`paper`,n.hand(Yx),t));for(let{at:t}of this.throws.values())this.addAim(e,`flight`,t);return this.piece&&this.addAim(e,`prop`,this.piece.centre),this.pickup&&this.addAim(e,`pickup`,this.pickup.getWorldPosition(Yx)),e}addAim(e,t,n,r){let i=this.project(n);i&&e.push({x:i.x,y:i.y,zone:t,enemy:r})}pixels(e){return innerHeight*this.camera.zoom/(2*Math.tan(vr.degToRad(this.camera.fov/2))*e)}project(e){let t=e.distanceTo(this.camera.position);if(Xx.copy(e).project(this.camera),!(Xx.z>1))return{x:(Xx.x+1)/2*innerWidth,y:(1-Xx.y)/2*innerHeight,size:this.pixels(t)}}mark(e){let{markers:t}=this;t.length=0;for(let[e,n]of this.bankers)if(!(n.falling||e.state===`hide`||e.state===`leave`)){if(e.state===`aim`){let r=this.project(n.hand(Yx));r&&t.push({kind:`aim`,enemy:e,...r})}if(e.state===`aim`||e.kind===`intern`){let r=this.project(n.top(Yx));r&&t.push({kind:`voice`,enemy:e,...r})}}for(let[e,{at:n}]of this.throws){let r=this.project(n);r&&t.push({kind:`flight`,flight:e,...r})}if(this.piece&&e.propReady){let n=this.project(this.piece.centre);n&&t.push({kind:`prop`,label:e.place?.prop??``,...n})}if(this.pickup){this.pickup.getWorldPosition(Yx);let n=this.project(Yx);n&&t.push({kind:`pickup`,label:e.pickup===`espresso`?`Rapid fire`:e.life<5?`+1 reputation`:`Coffee`,...n})}}};function a5(e){if((e instanceof Va||e instanceof Ro||e instanceof jo)&&(e instanceof mo&&e.dispose(),!(e.userData.shared||e instanceof $a))){e.geometry.dispose();for(let t of Array.isArray(e.material)?e.material:[e.material])t.dispose()}}var o5=`deck-panic-best`,s5=3.4,c5={boss:2.1,other:1.9},l5=`deck-panic-met`,u5=`deck-panic-chapter`,d5=14,f5=.05,p5={associate:[`The Associate`,`Wants it by end of day. One slide will do.`],consultant:[`The Consultant`,`Never stands still. Bills by the hour.`],vp:[`The VP`,`Hides behind a binder. Only a pitch deck gets through.`],md:[`The MD`,`Throws three at a time. Hit the raised hand.`],intern:[`The Intern`,`Unpaid. Do not shoot.`]},m5=F(`title`),h5=F(`game`),g5=F(`overlay`),_5=F(`banner`),v5=F(`hint`),y5=F(`hazard`),b5=F(`review`),x5=matchMedia(`(pointer: coarse)`),S5=new u,C5=new gb,w5={x:innerWidth/2,y:innerHeight/2},T5=new Set,E5=new Set,D5=Number(localStorage.getItem(o5)),O5,k5,$=new fe(U5),A5=0,j5=0,M5,N5=0,P5,F5=0,I5=new Set(JSON.parse(localStorage.getItem(l5)??`[]`)),L5=0,R5=``,z5,B5=0,V5=Math.max(1,Number(localStorage.getItem(u5))),H5=1;function U5(e){if(!O5||!k5)return;e.type===`travel`&&O5.enter($.beat),O5.hear(e,$);let{x:t,y:n}=(`enemy`in e&&($.special||e.type===`out`)?O5.locate(e.enemy):void 0)??w5,r=k5,i=e.type===`shot`||!(`zone`in e||e.type===`blocked`||e.type===`rejected`)?0:O5.travelTime;switch(i?window.setTimeout(()=>{r.hear(e,t,n),S5.hear(e,t)},i*1e3):(r.hear(e,t,n),S5.hear(e,t)),e.type){case`travel`:W5();break;case`enter`:e.enemy.kind===`boss`&&S5.score($.beat.id,!0),e.enemy.kind!==`boss`&&I5.has(e.enemy.kind)||(P5??=e.enemy);break;case`out`:E5.add(`fire`);break;case`rejected`:E5.add(`reject`);break;case`dodged`:E5.add(`duck`),J5(`dodge`);break;case`special`:E5.add(`reply`);break;case`miss`:J5(`miss`);break;case`loaded`:J5(`reload`);break;case`hurt`:J5(`damage`);break;case`review`:X5(e.review,e.bonus);break;case`won`:Y5(!0);break;case`lost`:Y5(!1)}$.combo>=8&&J5(`accurate`)}function W5(){let{beat:e}=$;e.chapter>V5&&(V5=e.chapter,localStorage.setItem(u5,String(V5))),Re(F(`location`),`${e.chapter} / 5   ${e.name}`),_5.innerHTML=`<small>${m[e.chapter-1]} · Project Atlas</small>${e.name}`,y5.textContent=e.hazard?`▼ ${e.hazard} · Duck! ▼`:``,R5=e.id===`chase`?`chase`:e.id===`bullpen`?`office`:e.scene&&e.chapter>=3?e.scene:``,L5=$.time+(e.id===`chase`?7:4),S5.score(e.id),e.scene&&G5(e.scene,()=>void 0)}function G5(e,t){a7(),S5.duck(!0),C5.scene(e,()=>{S5.duck(!1),O5?.resume(),t()}),s7()}function K5(e){let{boss:t}=$.beat,[n,r]=e.kind===`boss`?[t.name,t.title]:p5[e.kind];P5=void 0,I5.add(e.kind),localStorage.setItem(l5,JSON.stringify([...I5])),F5=e.kind===`boss`?c5.boss:c5.other,O5.spotlight(e),S5.sting(e.kind===`boss`);let i=F(`meet`);i.innerHTML=`<h3>${n}</h3><p>${r}</p>`,i.dataset.kind=e.kind,i.hidden=!1}function q5(){F5=0,O5?.spotlight(),F(`meet`).hidden=!0}function J5(e){$.time<L5||R5||T5.has(e)||(T5.add(e),C5.call(e),L5=$.time+14)}function Y5(e){$.score>D5&&(D5=$.score,localStorage.setItem(o5,String(D5))),C5.reset(),S5.score(e?`ending`:void 0),e?G5(`ending`,Q5):Q5()}function X5(e,t){let n=de(e),r=e.shots?Math.round(e.hits/e.shots*100):100,i=Math.floor(e.seconds/60),a=Math.floor(e.seconds%60);b5.innerHTML=`<small>Performance review · ${m[$.beat.chapter-1]}</small>
    <h3>${ue[n]}</h3>
    <dl><dt>Accuracy</dt><dd>${r}%</dd><dt>Headlines</dt><dd>${e.headlines}</dd><dt>Rejected</dt><dd>${e.rejected}</dd>
    <dt>Escalations</dt><dd>${e.hurt}</dd><dt>Best streak</dt><dd>${e.best}</dd><dt>Billable time</dt><dd>${i}:${String(a).padStart(2,`0`)}</dd></dl>
    <b>Bonus ${t?`+${t}`:`deferred`}</b>`,b5.dataset.grade=String(n),b5.hidden=!1,N5=s5}function Z5(){let e=F(`chapters`);e.hidden=V5===1,e.replaceChildren(...m.map((e,t)=>{let n=document.createElement(`button`);return n.textContent=String(t+1),n.title=e,n.setAttribute(`aria-label`,`Start from ${e}`),n.setAttribute(`aria-pressed`,String(H5===t+1)),n.disabled=t>=V5,n.onclick=()=>{H5=t+1,Z5()},n})),F(`chapter-name`).textContent=V5===1?``:m[H5-1]}function Q5(){let{mode:e}=$;if(document.body.dataset.mode=e,document.body.classList.remove(`filming`),m5.hidden=e!==`title`,h5.hidden=e===`title`,g5.hidden=e===`play`||e===`title`,F(`best`).textContent=`Best ${Be(D5)}`,Z5(),g5.hidden)return;let t=e===`pause`,n=e===`won`,r=e===`lost`&&$.vacation>0;F(`post-score`).hidden=t||r||H5!==1,F(`post-score`).textContent=$.score?`Post score / Top 10`:`Global top 10`,F(`over`).hidden=!r,F(`reason`).textContent=t?`Out of office`:r?`Too many escalations`:`Bull & Bear · Human Resources`,g5.querySelector(`h2`).textContent=t?`Shift paused`:n?`Promoted!`:r?`Burned out!`:`You’re fired!`,F(`summary`).textContent=t?`Shoot bankers, or the page in their raised hand.
Shoot down whatever they throw, or hold cover to dodge and reload.`:r?`Use a vacation day to carry on from here.
${$.vacation} left. Costs a fifth of your score.`:`${n?`New title: Analyst II. Same salary.`:`Please return your badge and your stapler.`}
${$.cleared} bankers handled  /  ${Be($.score)} points`,F(`again`).textContent=t?`Resume`:r?`Take a vacation day`:`New shift`}function $5(){return O5??=new i5(F(`office`),cb),k5??=new Ve,{view:O5,ui:k5}}function e7(){if($.mode!==`title`||document.querySelector(`dialog[open]`)||document.hidden)return;let{view:e,ui:t}=$5();m5.hidden=!0,h5.hidden=!1,document.body.classList.add(`demo`),e.resize(),t.resize(),z5=new ve(e,t),s7()}function t7(){window.clearTimeout(B5),z5&&(z5=void 0,o7(),document.body.classList.remove(`demo`),Q5()),$.mode===`title`&&(B5=window.setTimeout(e7,d5*1e3))}function n7(){let{view:e,ui:t}=$5();t.reset(),C5.reset(),T5.clear(),a7(),N5=0,b5.hidden=!0,P5=void 0,q5(),nt(),S5.enable(),$=new fe(U5),window.clearTimeout(B5),m5.hidden=!0,h5.hidden=!1,e.resize(),t.resize(),$.start(h.findIndex(({chapter:e})=>e===H5)),Q5(),H5===1&&G5(`intro`,()=>void 0)}function r7(){($.mode===`play`||$.mode===`pause`)&&(a7(),$.mode=$.mode===`play`?`pause`:`play`,S5.pause($.mode===`pause`),C5.pause($.mode===`pause`),Q5(),$.mode===`play`&&s7())}function i7(){$.mode===`pause`?r7():$.mode===`lost`&&$.vacation>0?($.resume(),S5.score($.beat.id,$.boss!==void 0),Q5(),s7()):n7()}function a7(){$.hiding=!1,M5=void 0}function o7(){cancelAnimationFrame(A5)}function s7(){o7(),j5=performance.now(),A5=requestAnimationFrame(c7)}function c7(e){if(!O5||!k5||$.mode!==`play`&&!C5.active&&!z5)return;let t=Math.max(0,(e-j5)/1e3),n=Math.min(f5,t);if(O5.renderer.adapt(t),j5=e,z5){z5.frame(n),A5=requestAnimationFrame(c7);return}if(document.body.classList.toggle(`filming`,C5.active),C5.active){O5.film(C5.panel,$.beat.chapter,n),k5.clear(),A5=requestAnimationFrame(c7);return}let r=O5.tempo(n);N5>0?(N5-=n,N5<=0&&(b5.hidden=!0)):F5>0?(F5-=n,F5<=0&&q5()):($.update(r),P5&&(!P5.exposed||$.mode!==`play`)?P5=$.enemies.includes(P5)&&P5.state===`enter`?P5:void 0:P5&&P5.state!==`enter`&&K5(P5)),C5.active?A5=requestAnimationFrame(c7):$.mode===`play`&&(R5&&$.time>=L5&&(C5.call(R5),R5=``,L5=$.time+16),O5.draw($,F5>0?r*.08:r,w5),F5>0?k5.clear():k5.draw($,O5.markers,w5,n),S5.follow($,O5.dragging),l7(),A5=requestAnimationFrame(c7))}function l7(){_5.hidden=$.intro===1||$.intro<.04,y5.hidden=!$.warning;let e=x5.matches?`Cover`:`Space`,t=``;$.intro<1||N5>0||F5>0?t=``:$.cover>.3?t=$.ammo===6?`Deck ready · Release ${e} to fire`:``:$.ammo?$.flights.length&&!E5.has(`duck`)&&!E5.has(`reject`)?t=`Shoot it down, or hold ${e} to duck`:E5.has(`fire`)?$.synergy===1&&!E5.has(`reply`)&&(t=x5.matches?`Tap Reply all`:`Press E to reply all`):t=`${x5.matches?`Tap`:`Click`} bankers to send them a slide`:t=`Empty! Hold ${e} to reload`,Re(v5,t)}F(`start`).onclick=n7,F(`leaders`).onclick=()=>tt(),F(`post-score`).onclick=()=>tt($.score),F(`pause`).onclick=r7,F(`again`).onclick=i7,F(`over`).onclick=()=>{$.vacation=0,Q5()},F(`menu`).onclick=()=>{C5.reset(),S5.score(),o7(),$.mode=`title`,Q5(),t7()},F(`audio`).onclick=()=>{let e=F(`audio`);S5.toggle(),e.classList.toggle(`off`,S5.muted),e.setAttribute(`aria-label`,S5.muted?`Enable sound`:`Mute sound`)},F(`synergy`).onpointerdown=e=>{e.stopPropagation(),$.replyAll()},h5.oncontextmenu=e=>e.preventDefault(),h5.onpointermove=e=>{e.pointerId!==M5&&(w5.x=e.clientX,w5.y=e.clientY)},h5.onpointerdown=e=>{C5.active||$.mode!==`play`||F(`pause`).contains(e.target)||(N5>0?N5=Math.min(N5,.05):F5>0?q5():e.button===2||e.target===F(`duck`)?($.hiding=!0,M5=e.pointerId):e.button===0&&O5&&(w5.x=e.clientX,w5.y=e.clientY,$.canFire&&$.fire($.ammo?O5.pick(w5.x,w5.y,$):void 0)))};function u7(e){e.pointerId===M5&&a7()}window.onpointerup=u7,window.onpointercancel=u7,window.onkeydown=e=>{C5.active||e.repeat||document.querySelector(`dialog[open]`)||(e.code===`KeyP`||e.code===`Escape`?r7():e.code===`KeyE`||e.code===`KeyF`?$.replyAll():e.code===`Space`&&$.mode===`play`?(e.preventDefault(),N5>0?N5=Math.min(N5,.05):F5>0?q5():$.hiding=!0):e.code===`Enter`&&!(e.target instanceof HTMLButtonElement)&&$.mode!==`play`&&i7())},window.onkeyup=e=>{e.code===`Space`&&($.hiding=!1)},window.onblur=()=>{$.mode===`play`&&!C5.active&&r7()},window.onresize=()=>{O5?.resize(),k5?.resize()};for(let e of[`pointerdown`,`pointermove`,`keydown`])window.addEventListener(e,t=>{let n=z5!==void 0;t7(),n&&e!==`pointermove`&&t.stopImmediatePropagation()},!0);Q5(),t7();