// Skaņas abām spēlēm. Lieto <audio> ar pašu ģenerētu WAV, nevis Web Audio:
// iPhone Safari Web Audio bieži paliek kluss (klusuma slēdzis, pieskāriena noteikumi).
const Skana={
 // gen(t) dod paraugu laikā t sekundēs; rezultātu izlīdzina līdz skaļumam peak
 wav(sek,gen,peak=.9){
  const r=44100,n=Math.round(sek*r),a=new Float32Array(n);let m=1e-9;
  for(let i=0;i<n;i++){a[i]=gen(i/r);m=Math.max(m,Math.abs(a[i]))}
  const v=new DataView(new ArrayBuffer(44+n*2)),s=(o,t)=>[...t].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
  s(0,"RIFF");v.setUint32(4,36+n*2,true);s(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,r,true);v.setUint32(28,r*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,"data");v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++)v.setInt16(44+i*2,a[i]/m*peak*32767,true);
  const e=new Audio(URL.createObjectURL(new Blob([v],{type:"audio/wav"})));e.preload="auto";e.setAttribute("playsinline","");return e},
 // Troksnis bez zemajām frekvencēm: d = cik blīvi sprakšķi (0..1)
 sprakst(d){let x=0,y=0;return()=>{const n=(Math.random()*2-1)*(Math.random()<d?1:.35);y=.75*(y+n-x);x=n;return y}},
 // Ja pārlūks atskaņošanu aizliedz, izsauc slikti()
 play(e,slikti){const p=e.play();if(p)p.catch(k=>{if(k.name!=="AbortError")slikti?.(k)})}
};
