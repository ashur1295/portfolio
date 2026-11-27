const $ = (s, root=document) => root.querySelector(s);
const defaults = {
  name: 'Rajarshi Golder',
  intro: 'I’m Rajarshi Golder, a Computer Science student at Daffodil International University. I enjoy exploring technology, shaping useful digital experiences, and turning ideas into practical solutions.',
  summary: 'A curious Computer Science student interested in technology, product thinking, data, and collaborative problem-solving.',
  about: 'I am studying Computer Science at Daffodil International University. I enjoy learning how digital products are planned and built, exploring new tools, and working with people to turn early ideas into clear, useful experiences.',
  location: 'Dhaka, Bangladesh', email: 'golder23105101421@diu.edu.bd',
  degree: 'Computer Science Student', school: 'Daffodil International University', result: 'Learning · Exploring · Building',
  photoURL: '', cvURL: '',
  skills: ['Web Fundamentals|HTML · CSS · JavaScript','Programming & Logic|Problem solving · Programming concepts','Data & Analytics|Data exploration · Visualization','Product Thinking|Research · UX awareness · Iteration','Collaboration|Communication · Teamwork · Presentation'],
  projects: [
    {title:'Ho.M.E.S.',category:'FEATURED PROJECT · CONCEPT',description:'A digital product concept exploring how a simple online experience could bring useful services and information together. The portfolio presents this as an exploratory project; specific features and implementation details should be added after confirming the original project scope.',link:''},
    {title:'Ho.M.E.S. 2.0',category:'PRODUCT ITERATION · CONCEPT',description:'A proposed next iteration of Ho.M.E.S. focused on improving information structure, usability, and the overall experience. This entry is intentionally described as a concept until the implemented changes are documented.',link:''},
    {title:'Campus Navigator',category:'WEB APP · CONCEPT STUDY',description:'A campus information experience designed to help students discover academic buildings, offices, facilities, and useful locations through a clear directory and simple navigation.',link:''},
    {title:'Student Performance Insights',category:'DATA DASHBOARD · CONCEPT STUDY',description:'A dashboard concept for presenting academic progress through clear summaries and visual indicators, helping students understand performance patterns and identify areas for improvement.',link:''}
  ],
  experience: [
    {date:'2026 — PRESENT',role:'Student & Technology Enthusiast',organisation:'Daffodil International University'},
    {date:'ONGOING',role:'Project Exploration & Collaboration',organisation:'Academic and personal learning'}
  ],
  socials: {linkedin:'',github:'',facebook:'',website:''}
};
let currentContactEmail = defaults.email;
const safe = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(data={}) {
  const d={...defaults,...data, socials:{...defaults.socials,...(data.socials||{})}};
  $('#nav-name').textContent=(d.name||'YOUR NAME').toUpperCase();
  $('.footer .wordmark span:last-child').textContent=(d.name||'YOUR NAME').toUpperCase();
  $('.footer .mark').textContent=(d.name||'Y').trim().charAt(0).toUpperCase();
  $('#hero-intro').textContent=d.intro; $('#about-summary').textContent=d.summary; $('#about-body').textContent=d.about;
  $('#hero-location').textContent=d.location; $('#contact-location').textContent=d.location;
  $('#education-degree').textContent=d.degree; $('#education-school').textContent=d.school; $('#education-result').textContent=d.result;
  currentContactEmail=d.email||defaults.email;
  const email=$('#contact-email'); email.textContent=(d.email||'Add your email')+' ↗'; email.href=d.email?'mailto:'+d.email:'#contact';
  if ($('#cv-link')) { $('#cv-link').hidden=!d.cvURL; $('#cv-link').href=d.cvURL||'#'; }
  if ($('#hero-photo')) { $('#hero-photo').src=d.photoURL||''; $('#hero-photo').hidden=!d.photoURL; }
  const skills=Array.isArray(d.skills)?d.skills:defaults.skills;
  $('#skills-list').innerHTML=skills.map((s,i)=>{const [title,desc]=String(s).split('|');return `<div class="skill-item"><span>${String(i+1).padStart(2,'0')}</span><strong>${safe(title)}</strong><small>${safe(desc||'')}</small></div>`}).join('');
  const projects=Array.isArray(d.projects)?d.projects:defaults.projects;
  const art=['visual-robo','visual-data','visual-research','visual-campus'];
  $('#projects-list').innerHTML=projects.map((p,i)=>`<article class="project-card ${i===0?'project-featured':''}"><div class="project-visual ${art[i%art.length]}"><span class="visual-tag">${String(i+1).padStart(2,'0')} / ${safe(p.category||'PROJECT')}</span><div class="project-art-symbol">${i===0?'H':i===1?'↗':i===2?'⌖':'▥'}</div><span class="visual-caption">${safe((p.category||'SELECTED WORK').toUpperCase())}</span></div><div class="project-info"><div><span class="project-type">${safe(p.category||'PROJECT')}</span><h3>${safe(p.title)}</h3><p>${safe(p.description)}</p></div><a class="round-arrow" href="${p.link&&/^https?:\/\//i.test(p.link)?safe(p.link):'#contact'}" ${p.link&&/^https?:\/\//i.test(p.link)?'target="_blank" rel="noopener"':''} aria-label="Open ${safe(p.title)}">↗</a></div></article>`).join('');
  $('#experience-list').innerHTML=(d.experience||[]).map(e=>`<div class="timeline-item"><span class="timeline-date">${safe(e.date)}</span><div><h3>${safe(e.role)}</h3><p>${safe(e.organisation)}</p></div><span class="timeline-mark">↗</span></div>`).join('');
  const experienceSection=$('#experience'); if(experienceSection) experienceSection.hidden=!(d.experience||[]).length;
  const links=Object.entries(d.socials).filter(([,url])=>url&&/^https?:\/\//i.test(url));
  if ($('#social-links')) $('#social-links').innerHTML=links.map(([name,url])=>`<a href="${safe(url)}" target="_blank" rel="noopener">${safe(name)} ↗</a>`).join('');
  document.title=`${d.name||'Portfolio'} — Portfolio`;
}
$('#year').textContent=new Date().getFullYear();
render(defaults);

// Contact form: works on a static site without a backend.
const contactForm=$('#contact-form');
contactForm?.addEventListener('submit', event=>{
  event.preventDefault();
  if(!contactForm.reportValidity()) return;
  const name=$('#visitor-name').value.trim();
  const from=$('#visitor-email').value.trim();
  const message=$('#visitor-message').value.trim();
  const subject=encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body=encodeURIComponent(`Name: ${name}\nEmail: ${from}\n\n${message}`);
  $('#form-feedback').textContent='Opening your email application…';
  window.location.href=`mailto:${currentContactEmail}?subject=${subject}&body=${body}`;
});

// Load Firebase only after a real project config is supplied. Static preview needs no Firebase.
import('./firebase-config.js').then(async ({firebaseConfig})=>{
  if(!firebaseConfig?.apiKey || firebaseConfig.apiKey==='YOUR_API_KEY') return;
  try {
    const [{initializeApp},{getFirestore,doc,onSnapshot}]=await Promise.all([
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js')
    ]);
    const app=initializeApp(firebaseConfig); const db=getFirestore(app);
    onSnapshot(doc(db,'portfolio','public'),snap=>render(snap.exists()?snap.data():defaults),err=>console.error('Portfolio live update failed:',err));
  } catch(err) { console.error('Firebase connection unavailable; showing local portfolio content.',err); }
}).catch(()=>console.info('Firebase config not found; showing static portfolio content.'));
