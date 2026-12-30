
const UPI_ID=""; // café UPI ID, e.g. name@bank
const WHATSAPP=""; // number with country code
const MENU=[["Espresso","Hot",120],["Cappuccino","Hot",170],["Café latte","Hot",190],["Cold coffee","Cold",210],["Americano","Hot",180],["Dessert plate","Food",160],["Croissant","Food",150],["Pasta","Food",260],["Masala chai","Hot",90]];
const THUMB={"Espresso": "images/img-801f8ebc.jpg", "Cappuccino": "images/img-7fbc5eb8.jpg", "Café latte": "images/img-29258e9c.jpg", "Cold coffee": "images/img-251a5da4.jpg", "Americano": "images/img-89c89286.jpg", "Dessert plate": "images/img-63bcb1c1.jpg", "Croissant": "images/img-a8013d98.jpg", "Pasta": "images/img-2dba51f5.jpg", "Masala chai": "images/img-35a5fb08.jpg"};
const DESC={"Espresso":"Small cup, bold kick","Cappuccino":"The frothy classic","Café latte":"Light and creamy","Cold coffee":"Chilled and rich","Americano":"Simple and strong","Dessert plate":"For your sweet mood","Croissant":"Flaky, buttery layers","Pasta":"Warm and filling","Masala chai":"With ginger and cardamom"};
const $=id=>document.getElementById(id),cart={};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}));
const watch=()=>document.querySelectorAll(".rv:not(.in)").forEach(x=>io.observe(x));
function show(c){$("list").innerHTML=MENU.map((m,i)=>c==="All"||m[1]===c?`<div class="item rv"><img src="${THUMB[m[0]]}" alt="${m[0]}"><div><span><b>${m[0]}</b><br><small>${DESC[m[0]]}</small><br>₹${m[2]}</span><button class="btn" data-i="${i}">Add</button></div></div>`:"").join("");
 document.querySelectorAll("#filters button").forEach(b=>b.classList.toggle("sel",b.textContent===c));watch()}
function draw(){let t=0;const rows=Object.entries(cart).map(([i,q])=>{t+=MENU[i][2]*q;return `<div class="row"><span>${MENU[i][0]}</span><span><button class="q" data-i="${i}" data-d="-1" aria-label="Decrease">−</button> ${q} <button class="q" data-i="${i}" data-d="1" aria-label="Increase">+</button></span></div>`});
 $("cart").innerHTML=rows.length?rows.join("")+`<p><b>Total ₹${t}</b></p>`:"<p>Add something from the menu.</p>";$("msg").textContent=""}
const total=()=>Object.entries(cart).reduce((t,[i,q])=>t+MENU[i][2]*q,0);
const method=()=>document.querySelector('input[name="pm"]:checked').value;
function pay(){const t=total();$("pay").hidden=!t;const on=t>0&&method()==="Online";$("qrbox").hidden=!on;if(!on)return;
 const link=UPI_ID?`upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=Barista&am=${t}&cu=INR`:`DEMO QR - no payment. Total Rs ${t}`;
 const q=qrcode(0,"M");q.addData(link);q.make();$("qr").innerHTML=q.createSvgTag({cellSize:4,margin:16,scalable:true});
 $("qrnote").textContent=UPI_ID?`Scan to pay ₹${t}`:`Demo QR (₹${t}). Add a UPI ID to accept real payments.`;
 $("upilink").hidden=!UPI_ID;if(UPI_ID)$("upilink").href=link}
$("pay").onchange=pay;
const add=(i,d)=>{cart[i]=(cart[i]||0)+d;if(cart[i]<1)delete cart[i];draw();pay()};
const send=t=>open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`,"_blank","noopener");
["All","Hot","Cold","Food"].forEach(c=>{const b=document.createElement("button");b.className="btn";b.style.margin="0 .4rem .4rem 0";b.textContent=c;b.onclick=()=>show(c);$("filters").append(b)});
$("list").onclick=e=>{if(e.target.dataset.i)add(e.target.dataset.i,1)};
$("cart").onclick=e=>{if(e.target.dataset.d)add(e.target.dataset.i,+e.target.dataset.d)};
function bill(){const k=Object.entries(cart),name=$("cname").value.trim();
 if(!k.length){$("msg").textContent="Please add an item first.";return null}
 if(!name){$("msg").textContent="Please enter the customer’s name.";$("cname").focus();return null}
 $("msg").textContent="Tap Send in WhatsApp.";
 return ["*BARISTA CAFÉ, SURAT*",`Naam: ${name}`,`Date: ${new Date().toLocaleString("en-IN")}`,"",...k.map(([i,q])=>`${MENU[i][0]} x ${q} = ₹${MENU[i][2]*q}`),"",`*Total: ₹${total()}*`,`Payment: ${method()}`,"","Thank you! Visit again ☕"].join("\n")}
$("order").onclick=()=>{const t=bill();if(t)send(t)};
$("clear").onclick=()=>{for(const k in cart)delete cart[k];$("cname").value=$("cphone").value="";document.querySelector('input[name="pm"]').checked=true;draw();pay()};
$("billbtn").onclick=()=>{const t=bill();if(!t)return;let n=$("cphone").value.replace(/\D/g,"").replace(/^0/,"");if(n.length===10)n="91"+n;
 if(n.length<11){$("msg").textContent="Please enter a valid customer WhatsApp number.";return}
 open(`https://wa.me/${n}?text=${encodeURIComponent(t)}`,"_blank","noopener")};
$("book").onsubmit=e=>{e.preventDefault();
 const name=$("n").value.trim(),when=new Date($("d").value),guests=$("p").value,req=$("request").value.trim();
 let n=$("phone").value.replace(/\D/g,"").replace(/^0/,"");if(n.length===10)n="91"+n;
 if(n.length<11){$("phone").setCustomValidity("Please enter a valid WhatsApp number");$("phone").reportValidity();return}
 const at=when.toLocaleString("en-IN",{dateStyle:"medium",timeStyle:"short"});
 const link=t=>`https://wa.me/${n}?text=${encodeURIComponent(t)}`;
 const ok=`Hello ${name}, your table at Barista Café is confirmed.\n${at}, ${guests} guests.\nThank you!`;
 const rem=`Reminder: ${name}, your table at Barista Café is booked for ${at}. See you soon! ☕`;
 send([`Table booking request`,`Name: ${name}`,`Date & time: ${at}`,`Guests: ${guests}`,`Phone: ${n}`,req?`Special request: ${req}`:"","",`To confirm: ${link(ok)}`,"",`To send a reminder: ${link(rem)}`].filter((x,i)=>x||i>5).join("\n"));
 const f=d=>d.toISOString().replace(/[-:]|\.\d+/g,"");
 $("remind").href=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Barista Café table")}&dates=${f(when)}/${f(new Date(+when+36e5))}&details=${encodeURIComponent(guests+" guests. Please wait for the café’s confirmation.")}`;
 $("done").hidden=false};
$("phone").oninput=()=>$("phone").setCustomValidity("");
addEventListener("scroll",()=>{const h=document.documentElement;$("bar").style.width=scrollY/(h.scrollHeight-h.clientHeight)*100+"%";0},{passive:true});
show("All");draw();watch();

// mobile dropdown menu
const nav=document.querySelector("nav"),navbtn=document.createElement("button");
navbtn.id="navbtn";navbtn.type="button";
function setNav(open){nav.classList.toggle("open",open);navbtn.textContent=open?"✕":"☰";navbtn.setAttribute("aria-expanded",open);navbtn.setAttribute("aria-label",open?"Close menu":"Open menu")}
nav.querySelector("b").after(navbtn);setNav(false);
navbtn.onclick=()=>setNav(!nav.classList.contains("open"));
nav.addEventListener("click",e=>{if(e.target.closest("a"))setNav(false)});
addEventListener("keydown",e=>{if(e.key==="Escape")setNav(false)});
