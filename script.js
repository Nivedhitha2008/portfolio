const certs=[["NPTEL","Python for Data Science"],["AWS","Machine Learning for Natural Language Processing"],["AWS","Cloud Foundations"],["AWS","Cloud Operations"],["Cisco","Linux Unhatched"],["Cisco","Networking Essentials"],["Coursera","Cloud Computing Beginner"],["MongoDB","Building RAG Apps Using MongoDB"],["MongoDB","Building AI Agents with MongoDB"],["MongoDB","MongoDB Basics for Students"],["MongoDB","AI Data Strategy with MongoDB"],["MongoDB","AI-Powered Search with MongoDB Vector Search"],["NPTEL","Demystifying Networking"]];
document.getElementById("certgrid").innerHTML=certs.map(c=>`<div class="card cert"><svg class="i"><use href="#aw"/></svg><div><small>${c[0]}</small>${c[1]}</div></div>`).join("");
document.getElementById("yr").textContent=new Date().getFullYear();
const m=document.getElementById("menu"),l=document.getElementById("links");
m.onclick=()=>{const o=l.classList.toggle("open");m.setAttribute("aria-expanded",o)};
l.onclick=e=>{if(e.target.tagName==="A"){l.classList.remove("open");m.setAttribute("aria-expanded","false")}};
document.getElementById("cf").onsubmit=e=>{e.preventDefault();const f=e.target;
location.href="mailto:kumaresannivedhitha@gmail.com?subject="+encodeURIComponent("Portfolio message from "+f.n.value)+"&body="+encodeURIComponent(f.m.value+"\n\n"+f.n.value+" ("+f.e.value+")")};
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("on");io.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll(".rv").forEach(n=>io.observe(n));
const sp=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)l.querySelectorAll("a").forEach(a=>a.classList.toggle("act",a.getAttribute("href")==="#"+x.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section[id]").forEach(s=>sp.observe(s));

/* Resume: use resume.pdf if it exists, otherwise fall back to an email request */
const rb=document.getElementById("resume");
fetch("resume.pdf",{method:"HEAD"}).then(r=>{if(!r.ok)throw 0}).catch(()=>{rb.removeAttribute("download");rb.href="mailto:kumaresannivedhitha@gmail.com?subject=Resume%20request"});
