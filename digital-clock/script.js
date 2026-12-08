const SEGMENTS = {
  0:[1,2,3,5,6,7], 1:[3,6], 2:[1,3,4,5,7], 3:[1,3,4,6,7], 4:[2,3,4,6],
  5:[1,2,4,6,7], 6:[1,2,4,5,6,7], 7:[1,3,6], 8:[1,2,3,4,5,6,7], 9:[1,2,3,4,6,7]
};
class DigitalClock {
  constructor(){
    this.hours=document.querySelectorAll(".hours .digit");
    this.minutes=document.querySelectorAll(".minutes .digit");
    this.seconds=document.querySelectorAll(".seconds .digit");
    this.colons=document.querySelectorAll(".colons");
    this.dateEl=document.getElementById("date");
    this.timeText=document.getElementById("time-text");
    this.alarmInput=document.getElementById("alarm-time");
    this.setBtn=document.getElementById("set-alarm");
    this.clearBtn=document.getElementById("clear-alarm");
    this.statusEl=document.getElementById("alarm-status");
    this.formatBtn=document.getElementById("toggle-format");
    this.secondsBtn=document.getElementById("toggle-seconds");
    this.is24h=true; this.showSeconds=true; this.alarmFiredFor=""; this.audioCtx=null;
    const yearEl=document.getElementById("year"); if(yearEl) yearEl.textContent=new Date().getFullYear();
    this.buildDigits(); this.restoreAlarm(); this.updateClock();
    setInterval(()=>this.updateClock(),250);
    this.setBtn.addEventListener("click",()=>this.setAlarm());
    this.clearBtn.addEventListener("click",()=>this.clearAlarm());
    this.formatBtn.addEventListener("click",()=>{this.is24h=!this.is24h; this.formatBtn.textContent=this.is24h?"Switch to 12-hour":"Switch to 24-hour"; this.updateClock();});
    this.secondsBtn.addEventListener("click",()=>{this.showSeconds=!this.showSeconds; document.body.classList.toggle("hide-seconds",!this.showSeconds); this.secondsBtn.textContent=this.showSeconds?"Hide seconds":"Show seconds";});
    document.addEventListener("click",()=>this.unlockAudio(),{once:true});
    this.bindShare(".facebook-share",u=>`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(u)}`);
    this.bindShare(".twitter-share",u=>`https://twitter.com/intent/tweet?url=${encodeURIComponent(u)}&text=${encodeURIComponent("Check out this Digital Clock")}`);
    this.bindShare(".whatsapp-share",u=>`https://api.whatsapp.com/send?text=${encodeURIComponent("Check out this Digital Clock "+u)}`);
    this.bindShare(".linkedin-share",u=>`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(u)}`);
  }
  buildDigits(){
    document.querySelectorAll("[data-digit]").forEach(d=>{
      d.innerHTML="";
      for(let i=1;i<=7;i++){ const s=document.createElement("div"); s.className=`segment segment-${i}`; d.appendChild(s); }
    });
  }
  setNumber(el,n){ const on=SEGMENTS[n]||[]; el.querySelectorAll(".segment").forEach((seg,i)=>seg.classList.toggle("active",on.includes(i+1))); }
  unlockAudio(){ if(!this.audioCtx){ try{ this.audioCtx=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } if(this.audioCtx&&this.audioCtx.state==="suspended") this.audioCtx.resume(); }
  beep(){ this.unlockAudio(); if(!this.audioCtx) return; const t=this.audioCtx.currentTime; for(let i=0;i<3;i++){ const o=this.audioCtx.createOscillator(),g=this.audioCtx.createGain(); o.connect(g); g.connect(this.audioCtx.destination); o.frequency.value=880; g.gain.setValueAtTime(0.0001,t+i*0.4); g.gain.exponentialRampToValueAtTime(0.2,t+i*0.4+0.02); g.gain.exponentialRampToValueAtTime(0.0001,t+i*0.4+0.3); o.start(t+i*0.4); o.stop(t+i*0.4+0.32); } }
  updateClock(){
    const now=new Date(); let h=now.getHours(); const m=now.getMinutes(), s=now.getSeconds();
    const ampm = this.is24h ? "" : (h>=12?" PM":" AM"); if(!this.is24h){ h=h%12||12; }
    this.setNumber(this.hours[0],Math.floor(h/10)); this.setNumber(this.hours[1],h%10);
    this.setNumber(this.minutes[0],Math.floor(m/10)); this.setNumber(this.minutes[1],m%10);
    this.setNumber(this.seconds[0],Math.floor(s/10)); this.setNumber(this.seconds[1],s%10);
    this.colons.forEach(c=>c.style.opacity = s%2===0 ? "1" : "0.15");
    this.dateEl.textContent = now.toLocaleDateString(undefined,{weekday:"long",year:"numeric",month:"long",day:"numeric"});
    this.timeText.textContent = `Current time ${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}${ampm}`;
    this.checkAlarm(now);
  }
  setAlarm(){ const v=this.alarmInput.value; if(!v){ this.statusEl.textContent="Please pick a time first."; return; } localStorage.setItem("alarmTime",v); this.statusEl.textContent=`Alarm set for ${v}. Keep this tab open.`; this.alarmFiredFor=""; }
  clearAlarm(){ localStorage.removeItem("alarmTime"); this.alarmInput.value=""; this.statusEl.textContent="No alarm set."; this.alarmFiredFor=""; }
  restoreAlarm(){ const v=localStorage.getItem("alarmTime"); if(v){ this.alarmInput.value=v; this.statusEl.textContent=`Alarm set for ${v}. Keep this tab open.`; } }
  checkAlarm(now){
    const alarm=localStorage.getItem("alarmTime"); if(!alarm) return;
    const key=`${alarm}-${now.toDateString()}`; if(this.alarmFiredFor===key) return;
    const [ah,am]=alarm.split(":").map(Number);
    if(now.getHours()===ah && now.getMinutes()===am){ this.alarmFiredFor=key; this.beep(); this.statusEl.textContent=`Alarm! It is ${alarm}.`; }
  }
  bindShare(sel,fn){ const el=document.querySelector(sel); if(!el) return; el.addEventListener("click",e=>{ e.preventDefault(); window.open(fn(window.location.href),"_blank","noopener,width=600,height=540"); }); }
}
new DigitalClock();
