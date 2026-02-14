/* PASSWORD */
function cekPassword() {
  if (document.getElementById("password").value === "170825") {
    location.href = "love.html";
  } else {
    alert("Masak iya lupa ih,inget baik baik ya sayang🤍");
  }
}

/* SCROLL FADE */
const hiddenEls = document.querySelectorAll(".hidden");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    entry.target.classList.toggle("show", entry.isIntersecting);
  });
}, { threshold: 0.4 });

hiddenEls.forEach(el => observer.observe(el));

/* TYPEWRITER */
document.querySelectorAll(".typewriter").forEach(el => {
  const text = el.dataset.text;
  let i = 0;

  const typeObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        el.textContent = "";
        i = 0;
        const typing = setInterval(() => {
          if (i < text.length) {
            el.textContent += text[i++];
          } else clearInterval(typing);
        }, 55);
      } else {
        el.textContent = "";
      }
    });
  }, { threshold: 0.6 });

  typeObs.observe(el);
});

setInterval(() => {
  const love = document.createElement("div");
  love.className = "fall";
  love.innerHTML = ["❤️","🌸","🍫"][Math.floor(Math.random()*3)];
  love.style.left = Math.random() * 100 + "vw";
  love.style.top = "-20px";
  love.style.animation = "fall 6s linear";
  document.body.appendChild(love);

  setTimeout(() => love.remove(), 6000);
}, 400);

/* LOVE BUTTON */
document.getElementById("loveBtn").onclick = () => {
  for(let i=0;i<30;i++){
    const l = document.createElement("div");
    l.className="love-burst";
    l.innerHTML="❤️";
    l.style.left="50%";
    l.style.top="50%";
    l.style.transform=`translate(${(Math.random()-0.5)*600}px, ${(Math.random()-0.5)*600}px)`;
    document.body.appendChild(l);
    setTimeout(()=>l.remove(),2000);
  }
};