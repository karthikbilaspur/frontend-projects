// ---------- RADIO (fixed) ----------
let audioCtx=null, oscillator=null, gainNode=null, analyser=null, animId=null;
let currentFreq=440, currentName="440 Hz • Tuning", isPlaying=false;

const canvas=document.querySelector('.visualizer');
const vctx=canvas.getContext('2d');
const statusEl=document.getElementById('radioStatus');
const nowPlaying=document.getElementById('nowPlaying');

function ensureAudio(){
  if(audioCtx) return;
  audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  gainNode=audioCtx.createGain(); gainNode.gain.value=0.5;
  analyser=audioCtx.createAnalyser(); analyser.fftSize=256;
  gainNode.connect(analyser); analyser.connect(audioCtx.destination);
}
function drawVisualizer(){
  const data=new Uint8Array(analyser.frequencyBinCount);
  analyser.getByteFrequencyData(data);
  vctx.fillStyle='#111'; vctx.fillRect(0,0,canvas.width,canvas.height);
  const barW=canvas.width/data.length;
  data.forEach((v,i)=>{
    const h=(v/255)*canvas.height;
    vctx.fillStyle=`hsl(${20+(v/255)*40},90%,55%)`;
    vctx.fillRect(i*barW, canvas.height-h, barW-2, h);
  });
  animId=requestAnimationFrame(drawVisualizer);
}
function startTone(){
  ensureAudio(); audioCtx.resume();
  stopTone(false);
  oscillator=audioCtx.createOscillator();
  oscillator.type='sine'; oscillator.frequency.value=currentFreq;
  oscillator.connect(gainNode); oscillator.start();
  isPlaying=true; statusEl.textContent='Playing'; statusEl.classList.add('on');
  nowPlaying.textContent='Station: '+currentName;
  cancelAnimationFrame(animId); drawVisualizer();
}
function stopTone(updateUI=true){
  if(oscillator){ try{oscillator.stop()}catch(e){} oscillator.disconnect(); oscillator=null; }
  cancelAnimationFrame(animId);
  if(updateUI){ isPlaying=false; statusEl.textContent='Stopped'; statusEl.classList.remove('on');
    vctx.fillStyle='#111'; vctx.fillRect(0,0,canvas.width,canvas.height);
    vctx.fillStyle='#888'; vctx.font='14px Arial'; vctx.fillText('Press Play to see visualizer',16,24);
  }
}
document.querySelector('.play-button').addEventListener('click', startTone);
document.querySelector('.pause-button').addEventListener('click', ()=>{
  if(!audioCtx) return; audioCtx.suspend(); isPlaying=false;
  statusEl.textContent='Paused'; statusEl.classList.remove('on');
});
document.getElementById('stopBtn').addEventListener('click', ()=>{ if(audioCtx) audioCtx.resume(); stopTone(); });
document.querySelectorAll('.station').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.station').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    currentFreq=Number(btn.dataset.freq); currentName=btn.dataset.name;
    nowPlaying.textContent='Station: '+currentName;
    if(isPlaying) startTone();
  });
});
const volumeSlider=document.querySelector('.volume-slider');
volumeSlider.addEventListener('input', ()=>{
  ensureAudio(); gainNode.gain.value=volumeSlider.value/100;
  document.querySelector('.volume-level').textContent=`Volume: ${volumeSlider.value}%`;
});
stopTone();

// ---------- CAMERA (fixed) ----------
const video=document.querySelector('.camera-feed');
const photoCanvas=document.querySelector('.photo-preview');
const pctx=photoCanvas.getContext('2d');
const takeBtn=document.querySelector('.take-photo-button');
const startCamBtn=document.getElementById('startCamBtn');
const stopCamBtn=document.getElementById('stopCamBtn');
const downloadBtn=document.getElementById('downloadBtn');
const camStatus=document.getElementById('camStatus');
const camError=document.getElementById('camError');
const videoEmpty=document.getElementById('videoEmpty');
let stream=null, lastPhotoURL=null;

pctx.fillStyle='#111'; pctx.fillRect(0,0,photoCanvas.width,photoCanvas.height);
pctx.fillStyle='#888'; pctx.font='16px Arial'; pctx.fillText('Your photo will appear here',16,30);

async function startCamera(){
  camError.textContent='';
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:true});
    video.srcObject=stream; await video.play();
    videoEmpty.style.display='none';
    takeBtn.disabled=false; stopCamBtn.disabled=false; startCamBtn.disabled=true;
    camStatus.textContent='Camera on'; camStatus.classList.add('on');
  }catch(err){ camError.textContent='Could not access camera: '+err.message+' — check permission / HTTPS.'; }
}
function stopCamera(){
  if(stream) stream.getTracks().forEach(t=>t.stop());
  stream=null; video.srcObject=null; videoEmpty.style.display='grid';
  takeBtn.disabled=true; stopCamBtn.disabled=true; startCamBtn.disabled=false;
  camStatus.textContent='Camera off'; camStatus.classList.remove('on');
}
startCamBtn.addEventListener('click', startCamera);
stopCamBtn.addEventListener('click', stopCamera);

takeBtn.addEventListener('click', ()=>{
  if(!stream || video.readyState < 2){ camError.textContent='Wait a second for the camera to load, then try again.'; return; }
  // draw video frame scaled to canvas, cover-fit
  const vw=video.videoWidth, vh=video.videoHeight;
  const scale=Math.max(photoCanvas.width/vw, photoCanvas.height/vh);
  const w=vw*scale, h=vh*scale;
  pctx.drawImage(video,(photoCanvas.width-w)/2,(photoCanvas.height-h)/2,w,h);
  // vintage filter tint
  pctx.fillStyle='rgba(194,65,12,0.12)'; pctx.fillRect(0,0,photoCanvas.width,photoCanvas.height);
  lastPhotoURL=photoCanvas.toDataURL('image/png');
  document.getElementById('photoMsg').textContent='Photo captured! Download it below.';
  downloadBtn.disabled=false; camError.textContent='';
});
downloadBtn.addEventListener('click', ()=>{
  if(!lastPhotoURL) return;
  const a=document.createElement('a'); a.href=lastPhotoURL; a.download='vintage-photo.png'; a.click();
});
// Share buttons wired ONCE, share the page (not a data URL)
document.querySelector('.share-facebook-button').addEventListener('click', ()=>{
  window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(location.href),'_blank');
});
document.querySelector('.share-twitter-button').addEventListener('click', ()=>{
  window.open('https://twitter.com/intent/tweet?text='+encodeURIComponent('My vintage photo from Vintage Radio & Camera')+'&url='+encodeURIComponent(location.href),'_blank');
});
