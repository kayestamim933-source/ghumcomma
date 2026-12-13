const L=[
["ওকে মারো না ছেড়ে দাও",3,"মানুষটিকে বাঁচান","রাগ"],
["চোর ধরো না পালাতে দাও",2,"চোরকে ধরান","পালানোর পথ"],
["আলো নেভাও না জ্বালিয়ে রাখো",3,"আলো জ্বেলে রাখুন","অন্ধকার"],
["দরজা খোলো না বন্ধ রাখো",2,"দরজা খোলান","তালা"],
["ওকে যেতে দিও না আটকাও",3,"ওকে যেতে দিন","বিদায়ের ভয়"],
["ঘড়ি থামাও না চলতে দাও",3,"সময় চালু রাখুন","থেমে থাকা"]];
const $=id=>document.getElementById(id);
let n=0,noise=0,wakes=0,erased=[],busy=false;
function draw(){
 const [s,,goal]=L[n];$("lv").textContent=`স্বপ্ন ${n+1}/${L.length}`;$("goal").textContent="লক্ষ্য: "+goal;
 $("line").innerHTML="";const w=s.split(" ");
 w.forEach((t,i)=>{$("line").append(t);if(i<w.length-1){const b=document.createElement("button");b.className="gap";b.setAttribute("aria-label",t+" এর পরে কমা");b.onclick=()=>pick(b,i+1);$("line").append(b)}});
}
function wake(){busy=true;wakes++;$("moon").className="awake";$("msg").textContent="ফোন জেগে গেছে! শশশ…";
 setTimeout(()=>{noise=0;busy=false;$("moon").className="";draw()},2000)}
function pick(b,i){
 if(busy)return;noise+=30;
 if(i===L[n][1]){busy=true;b.textContent=",";erased.push(L[n][3]);$("mem").innerHTML=erased.map(x=>`<span>মুছে গেছে: ${x}</span>`).join("");
  $("msg").textContent="স্বপ্ন থেকে একটি স্মৃতি চুরি হলো!";
  setTimeout(()=>{busy=false;if(++n<L.length)draw();else end()},1400);return}
 noise+=25;$("msg").textContent="মানে উল্টে গেল! ধীরে আবার ভাবুন।";if(noise>=100)wake();
}
function end(){$("goal").textContent="সব স্বপ্ন শেষ";$("line").textContent="🌙";$("msg").textContent=`ফোন জেগেছে ${wakes} বার।`;$("share").hidden=false}
$("share").onclick=async()=>{const text=`ঘুমকমা শেষ করেছি, ফোন জেগেছে মাত্র ${wakes} বার। আপনি পারবেন?`;
 try{if(navigator.share)await navigator.share({text,url:location.href});else{await navigator.clipboard.writeText(text+" "+location.href);$("msg").textContent="কপি হয়েছে"}}catch(e){}};
setInterval(()=>{noise=Math.max(0,noise-2);$("noise").value=noise},150);
draw();
