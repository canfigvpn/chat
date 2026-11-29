/** Voice capability guard. */
export function initVoice(){const b=document.getElementById("voiceBtn");if(b&&!navigator.mediaDevices?.getUserMedia)b.disabled=true;}
