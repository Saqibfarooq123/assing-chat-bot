function calc(){
  let t = (Number(document.getElementById("s1").value)||0) + (Number(document.getElementById("s2").value)||0) + (Number(document.getElementById("s3").value)||0) + (Number(document.getElementById("s4").value)||0) + (Number(document.getElementById("s5").value)||0) + (Number(document.getElementById("s6").value)||0);
  let p = (t/600*100).toFixed(1);
  let g="F", r="Fail, haar mat mano";
  if(p>=90){g="A+"; r="Excellent Saqib!";}
  else if(p>=80){g="A"; r="Very Good!";}
  else if(p>=70){g="B"; r="Good!";}
  else if(p>=60){g="C"; r="Theek hai";}
  else if(p>=50){g="D"; r="Pass ho";}
  else if(p>=33){g="E"; r="Barely Pass";}
  document.getElementById("oT").innerText = t+" / 600";
  document.getElementById("oP").innerText = p+"%";
  document.getElementById("oG").innerText = g;
  document.getElementById("oR").innerText = r;
}

function send(){
  let inp = document.getElementById("msg");
  let txt = inp.value.trim();
  if(!txt) return;
  let chat = document.getElementById("chat");
  let u = document.createElement("div"); u.className="b right"; u.innerText=txt; chat.appendChild(u);
  inp.value="";
  let q = txt.toLowerCase();
  let ans = "Samajh nahi aaya. Try karo: 'mera grade kya hai?'";
  let g = document.getElementById("oG").innerText;
  let p = document.getElementById("oP").innerText;
  let t = document.getElementById("oT").innerText;
  if(q.includes("salam")||q.includes("hi")||q.includes("hello")) ans="Walaikum Salam Saqib! Kya haal hai?";
  else if(q.includes("grade")){
    if(g=="-") ans="Pehle upar marks daal ke Show My Result dabao, phir main grade bataunga.";
    else ans="Saqib, tumhara Grade "+g+" hai. Percentage "+p+" hai.";
  }
  else if(q.includes("pass")){
    if(g=="-") ans="Pehle result nikalo.";
    else if(g=="F") ans="Is dafa fail hai, agli dafa top karoge!";
    else ans="Mubarak ho Saqib! Tum Pass ho. Tumhare "+t+" marks aaye hain.";
  }
  else if(q.includes("topper")) ans="Topper banne ka raaz: Roz 2 ghanta parhai, mobile kam!";
  else if(q.includes("shukria")||q.includes("thanks")) ans="Welcome Saqib!";
  setTimeout(()=>{
    let b=document.createElement("div"); b.className="b left"; b.innerText=ans; chat.appendChild(b);
    chat.scrollTop=chat.scrollHeight;
  },500);
}

document.getElementById("msg").addEventListener("keydown",function(e){ if(e.key=="Enter") send(); });