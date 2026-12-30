/* Read visible lesson text on request. Do not send learner input to a speech service. */
let learningVoiceActive=false;
function stopLearningVoice(){
 if(!learningVoiceActive)return;
 learningVoiceActive=false;
 window.speechSynthesis?.cancel();
 const status=document.getElementById("voice-status");
 if(status)status.textContent="";
}
function readLearningStep(section){
 stopLearningVoice();
 const status=document.getElementById("voice-status");
 const speech=window.speechSynthesis,Voice=window.SpeechSynthesisUtterance;
 const unavailable=()=>{status.textContent="No English voice is available here. Ask a partner or teacher to read with you.";};
 if(!section||!speech||!Voice)return unavailable();
 const voices=speech.getVoices().filter(v=>v.localService&&/^en\b/i.test(v.lang));
 if(!voices.length)return unavailable();
 const words=section.innerText.trim().split(/\n+|(?<=[.!?])\s+/).filter(Boolean);
 if(!words.length)return;
 const voice=voices[0];
 let n=0;
 learningVoiceActive=true;
 status.textContent="Reading aloud…";
 function next(){
  if(!learningVoiceActive||!status.isConnected)return;
  if(n>=words.length){learningVoiceActive=false;status.textContent="";return;}
  const part=new Voice(words[n++]);
  part.lang=voice.lang;
  part.voice=voice;
  part.rate=0.91;
  part.onend=next;
  part.onerror=()=>{if(learningVoiceActive&&status.isConnected){learningVoiceActive=false;unavailable();}};
  speech.speak(part);
 }
 next();
}
if(typeof window!=="undefined"){
 window.speechSynthesis?.getVoices?.();
 window.addEventListener("pagehide",stopLearningVoice);
}
