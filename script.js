/* ==========================
   Configuration (replace!)
   ========================== */

// If you want form submissions to go to a server/service (Formspree/Getform), paste the endpoint here.
// Example Formspree endpoint looks like: "https://formspree.io/f/mayvlkna"
// const FORM_ENDPOINT = ""; // <-- optional: set this if you configure a form service

// const CONTACT_EMAIL = "your.email@example.com"; // <-- replace with your real email for mailto fallback
const GITHUB_URL = "https://github.com/github-username"; // replace
const LEETCODE_URL = "https://leetcode.com/leetcode-username"; // replace
const HACKERRANK_URL = "https://www.hackerrank.com/hackerrank-username"; // replace

/* ==========================
   Matrix background (subtle)
   ========================== */

const canvas = document.getElementById("matrix-canvas");
const ctx = canvas.getContext("2d");
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;
const cols = Math.floor(width / 18);
const drops = new Array(cols).fill(1);

const letters = "01{}[]()<>=+-/*abcdefghijklmnopqrstuvwxyz"; // coding feel
function drawMatrix(){
  ctx.fillStyle = "rgba(2,8,12,0.25)";
  ctx.fillRect(0,0,width,height);
  ctx.fillStyle = "rgba(0,255,204,0.12)";
  ctx.font = "14px 'Fira Code', monospace";

  for(let i=0;i<drops.length;i++){
    const text = letters.charAt(Math.floor(Math.random()*letters.length));
    const x = i * 18;
    const y = drops[i] * 18;
    ctx.fillText(text, x, y);
    if(y > height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  }
}

let matrixInterval = setInterval(drawMatrix, 60);
window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

/* ==========================
   Typing animation (hero)
   ========================== */
const typingEl = document.querySelector(".typing");
const roles = ["Python Developer", "AI/ML Enthusiast", "Competitive Programmer", "Problem Solver"];
let rIndex = 0, lIndex = 0;
function typeRole(){
  const word = roles[rIndex];
  lIndex++;
  typingEl.textContent = word.slice(0, lIndex);
  if(lIndex === word.length){
    setTimeout(() => {
      // erase
      const eraseInterval = setInterval(() => {
        lIndex--;
        typingEl.textContent = word.slice(0, lIndex);
        if(lIndex === 0){
          clearInterval(eraseInterval);
          rIndex = (rIndex + 1) % roles.length;
          setTimeout(typeRole, 200);
        }
      }, 40);
    }, 900);
  } else {
    setTimeout(typeRole, 80);
  }
}
typeRole();

/* ==========================
   Smooth scroll for nav
   ========================== */
document.querySelectorAll('.nav a[href^="#"]').forEach(a => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute("href"));
    if(target) target.scrollIntoView({behavior:"smooth", block:"start"});
  });
});

/* ==========================
   Contact Form: POST or mailto fallback
   ========================== */
const FORM_ENDPOINT = "https://formspree.io/f/mandyzak"; // Replace with your form endpoint
const CONTACT_EMAIL = "biswaprakashbiswal09@gmail.com"; // fallback email

const form = document.getElementById("contactForm");
const statusP = document.getElementById("formStatus");
const mailtoBtn = document.getElementById("mailtoFallback");

function openMailClient(data){
  const subject = encodeURIComponent(data.subject || "Portfolio Contact");
  const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

if(mailtoBtn){
  mailtoBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    openMailClient(data);
  });
}

if(form){
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusP.textContent = "Sending...";
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try{
      const resp = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: formData
      });

      if(resp.ok){
        statusP.textContent = "Message sent — I'll get back to you soon!";
        form.reset();
      } else {
        statusP.textContent = "Failed to send via Formspree. Opening email client as fallback.";
        openMailClient(data);
      }
    } catch(err){
      console.error(err);
      statusP.textContent = "Error sending — opening email client as fallback.";
      openMailClient(data);
    }

    setTimeout(() => { statusP.textContent = ""; }, 7000);
  });
}


/* ==========================
   Small defensive checks
   ========================== */
document.addEventListener("visibilitychange", () => {
  if(document.hidden) clearInterval(matrixInterval);
  else matrixInterval = setInterval(drawMatrix, 60);
});
