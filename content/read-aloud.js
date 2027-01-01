/* Read visible lesson text on request. Do not send learner input to a speech service. */
// Both lesson renderers use the same controls and on-device speech lifecycle.
function readingTools(words,large,early=false){
 const button=(action,key,label,attrs="")=>'<button type="button" '+(early?"data-"+key:'data-action="'+action+'"')+attrs+'>'+label+'</button>';
 return '<div class="reading-tools '+(early?'voice-tools':'learning-aid')+'" role="group" aria-label="Reading tools">'+
 button("reading","reading","Text size",' aria-pressed="'+large+'" title="Larger text"')+
 button("listen","listen","Listen")+
 button("stop-listen","stop","Stop reading",' data-voice-stop hidden')+
 words+'<span role="status" id="voice-status"></span></div>';
}
let learningVoiceActive=false,voiceRun=0,voiceScope=null;
function voiceControls(active){
 const stop=(voiceScope||document).querySelector?.("[data-voice-stop]");
 if(!active)voiceScope=null;
 if(stop)stop.hidden=!active;
}
function stopLearningVoice(){
 if(!learningVoiceActive)return;
 const status=voiceScope?voiceScope.querySelector('[role="status"]'):document.getElementById("voice-status");
 learningVoiceActive=false;voiceRun++;voiceControls(false);
 window.speechSynthesis?.cancel();
 if(status)status.textContent="";
}
function readLearningStep(section,controls=null){
 stopLearningVoice();
 const status=controls?controls.querySelector('[role="status"]'):document.getElementById("voice-status");
 const speech=window.speechSynthesis,Voice=window.SpeechSynthesisUtterance;
 const unavailable=()=>{status.textContent="No English voice is available here. Ask a partner or teacher to read with you.";};
 if(!section||!speech||!Voice)return unavailable();
 const voices=speech.getVoices().filter(v=>v.localService&&/^en\b/i.test(v.lang));
 if(!voices.length)return unavailable();
 const words=section.innerText.trim().split(/\n+|(?<=[.!?])\s+/).filter(Boolean);
 if(!words.length)return;
 const voice=voices[0];
 let n=0;
 voiceScope=controls;learningVoiceActive=true;const run=++voiceRun;voiceControls(true);
 status.textContent="Reading aloud…";
 function next(){
  if(run!==voiceRun||!learningVoiceActive||!status.isConnected)return;
  if(n>=words.length){learningVoiceActive=false;voiceControls(false);status.textContent="";return;}
  const part=new Voice(words[n++]);
  part.lang=voice.lang;
  part.voice=voice;
  part.rate=0.91;
  part.onend=next;
  part.onerror=()=>{if(run===voiceRun&&learningVoiceActive&&status.isConnected){learningVoiceActive=false;voiceControls(false);unavailable();}};
  try{speech.speak(part);}catch(_){part.onerror();}
 }
 next();
}
if(typeof window!=="undefined"){
 window.speechSynthesis?.getVoices?.();
 window.addEventListener("pagehide",stopLearningVoice);
}
