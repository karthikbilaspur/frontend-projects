(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const STORAGE = { saved: "careerbridge_saved_jobs", apps: "careerbridge_applications", profile: "careerbridge_profile" };
  const jobs = [
    {id:1,title:"Frontend Developer",company:"Northstar Digital",location:"Bengaluru",category:"Technology",type:"Full-time",level:"Mid-level",salary:"₹6–10 LPA",description:"Build accessible, responsive interfaces with a collaborative product team.",date:6},
    {id:2,title:"Product Designer",company:"Pixel & Form",location:"Remote",category:"Design",type:"Full-time",level:"Mid-level",salary:"₹7–12 LPA",description:"Shape user journeys, prototypes and design systems for digital products.",date:5},
    {id:3,title:"Marketing Associate",company:"BrightPath",location:"Mumbai",category:"Marketing",type:"Full-time",level:"Entry-level",salary:"₹3–5 LPA",description:"Support campaigns, content planning and performance reporting.",date:4},
    {id:4,title:"Data Analyst",company:"Insight Works",location:"Hyderabad",category:"Analytics",type:"Full-time",level:"Junior",salary:"₹4–7 LPA",description:"Turn business data into clear dashboards and actionable insights.",date:3},
    {id:5,title:"HR Coordinator",company:"PeopleFirst",location:"Pune",category:"Human Resources",type:"Contract",level:"Entry-level",salary:"₹3–4 LPA",description:"Help coordinate hiring, onboarding and employee experience.",date:2},
    {id:6,title:"Backend Engineer",company:"Cloudline Systems",location:"Remote",category:"Technology",type:"Full-time",level:"Senior",salary:"₹12–18 LPA",description:"Develop reliable APIs and services for a growing platform.",date:1}
  ];
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  let savedJobs = read(STORAGE.saved, []);
  let currentStep = 0;

  function populateFilters() {
    const locations = [...new Set(jobs.map(j => j.location))].sort();
    const categories = [...new Set(jobs.map(j => j.category))].sort();
    locations.forEach(v => $("#locationFilter").add(new Option(v, v)));
    categories.forEach(v => $("#categoryFilter").add(new Option(v, v)));
  }
  function renderJobs() {
    const term = $("#searchTerm").value.trim().toLowerCase();
    const location = $("#locationFilter").value;
    const category = $("#categoryFilter").value;
    const sort = $("#sortJobs").value;
    let filtered = jobs.filter(j => (!term || [j.title,j.company,j.description,j.category].join(" ").toLowerCase().includes(term)) && (!location || j.location === location) && (!category || j.category === category));
    if (sort === "title") filtered.sort((a,b) => a.title.localeCompare(b.title));
    else filtered.sort((a,b) => a.date - b.date);
    $("#resultsCount").textContent = `${filtered.length} role${filtered.length === 1 ? "" : "s"}`;
    $("#filterSummary").textContent = filtered.length ? "Showing matching sample jobs" : "Try changing your search or filters";
    $("#jobList").innerHTML = filtered.length ? filtered.map(j => `
      <article class="job-card">
        <div class="job-card-top"><div class="company-logo">${escapeHTML(j.company.split(/\s/).map(w=>w[0]).join("").slice(0,2))}</div><span class="mini-tag">${escapeHTML(j.level)}</span></div>
        <h3>${escapeHTML(j.title)}</h3><div class="company">${escapeHTML(j.company)}</div>
        <p class="muted">${escapeHTML(j.description)}</p>
        <div class="job-meta"><span>⌖ ${escapeHTML(j.location)}</span><span>${escapeHTML(j.type)}</span><span>${escapeHTML(j.salary)}</span></div>
        <div class="job-card-actions"><button class="btn btn-primary apply-job" data-id="${j.id}">Apply now</button><button class="btn save-btn" data-id="${j.id}">${savedJobs.includes(j.id) ? "★ Saved" : "☆ Save job"}</button></div>
      </article>`).join("") : `<div class="card"><h3>No roles found</h3><p class="muted">Try a different keyword or remove a filter.</p></div>`;
    renderSaved();
  }
  function renderSaved() {
    const list = jobs.filter(j => savedJobs.includes(j.id));
    $("#savedJobs").innerHTML = list.length ? list.map(j => `<div class="saved-item">${escapeHTML(j.title)}<button aria-label="Remove ${escapeHTML(j.title)}" data-remove="${j.id}">×</button></div>`).join("") : `<p class="muted">No saved jobs yet.</p>`;
  }
  function escapeHTML(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

  $("#jobSearch").addEventListener("submit", e => { e.preventDefault(); renderJobs(); });
  $("#sortJobs").addEventListener("change", renderJobs);
  $("#jobList").addEventListener("click", e => {
    const apply = e.target.closest(".apply-job"), save = e.target.closest(".save-btn");
    if (apply) { const job = jobs.find(j => j.id === Number(apply.dataset.id)); $("#appJobTitle").value = job.title; setStep(0); $("#apply").scrollIntoView({behavior:"smooth"}); }
    if (save) { const id = Number(save.dataset.id); savedJobs = savedJobs.includes(id) ? savedJobs.filter(x=>x!==id) : [...savedJobs,id]; write(STORAGE.saved,savedJobs); renderJobs(); }
  });
  $("#savedJobs").addEventListener("click", e => { if (e.target.dataset.remove) { savedJobs=savedJobs.filter(id=>id!==Number(e.target.dataset.remove)); write(STORAGE.saved,savedJobs); renderJobs(); } });

  // Portfolio editor: local-only preview.
  const profile = read(STORAGE.profile, null);
  function renderProfile(data) {
    if (!data) return;
    $("#profileName").textContent = data.fullName || "Your Name";
    $("#profileMonogram").textContent = (data.fullName || "Your Name").split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase();
    $("#profileHeadline").textContent = data.headline || "Your professional headline";
    $("#profileAbout").textContent = data.about || "Add a short introduction about your background and strengths.";
    $("#profileExperience").innerHTML = `<p>${escapeHTML(data.experience || "Add your experience details.")}</p>`;
    $("#profileEducation").innerHTML = `<p>${escapeHTML(data.education || "Add your education details.")}</p>`;
    $("#profileSkills").innerHTML = (data.skills || "").split(",").map(x=>x.trim()).filter(Boolean).map(x=>`<span>${escapeHTML(x)}</span>`).join("") || "<span>Add skills</span>";
    $("#profileProjects").textContent = data.projects || "Add project examples to show your work.";
  }
  if (profile) { renderProfile(profile); Object.entries(profile).forEach(([k,v]) => { const field = $(`#profileForm [name="${k}"]`); if(field) field.value=v; }); }
  $("#profileForm").addEventListener("submit", e => { e.preventDefault(); const data=Object.fromEntries(new FormData(e.currentTarget)); write(STORAGE.profile,data); renderProfile(data); alert("Portfolio preview updated on this device."); });

  // Resume preview and print.
  $("#resumeForm").addEventListener("submit", e => {
    e.preventDefault(); const d=Object.fromEntries(new FormData(e.currentTarget));
    $("#resumePreview").innerHTML = `<p class="eyebrow">RESUME PREVIEW</p><h2>${escapeHTML(d.name)}</h2><p class="muted">${escapeHTML([d.email,d.phone,d.location].filter(Boolean).join(" · "))}</p><hr><h3>Professional summary</h3><p>${escapeHTML(d.summary || "Not provided")}</p><h3>Experience</h3><p>${escapeHTML(d.experience || "Not provided")}</p><h3>Education</h3><p>${escapeHTML(d.education || "Not provided")}</p><h3>Skills</h3><p>${escapeHTML(d.skills || "Not provided")}</p>`;
  });
  $("#printResume").addEventListener("click", () => window.print());

  // Multi-step application form.
  function setStep(index) {
    currentStep = Math.max(0, Math.min(3,index));
    $$(".app-step").forEach((el,i)=>el.classList.toggle("active",i===currentStep));
    $$("[data-step-indicator]").forEach((el,i)=>{el.classList.toggle("active",i===currentStep);el.classList.toggle("done",i<currentStep);});
    $("#prevStep").disabled = currentStep===0;
    $("#nextStep").classList.toggle("hidden",currentStep===3);
    $("#submitApplication").classList.toggle("hidden",currentStep!==3);
  }
  function addExperienceRow() {
    const row=document.createElement("div"); row.className="experience-row";
    row.innerHTML='<input name="experienceRole[]" aria-label="Role and company" placeholder="Role — Company"><input name="experienceDates[]" aria-label="Dates and achievements" placeholder="Dates / achievements"><button type="button" aria-label="Remove experience">×</button>';
    row.querySelector("button").addEventListener("click",()=>row.remove()); $("#experienceFields").append(row);
  }
  function addSkillRow() {
    const row=document.createElement("div"); row.className="skill-row";
    row.innerHTML='<input name="applicationSkills[]" aria-label="Skill" placeholder="e.g. JavaScript"><button type="button" aria-label="Remove skill">×</button>';
    row.querySelector("button").addEventListener("click",()=>row.remove()); $("#applicationSkillFields").append(row);
  }
  $("#addExperience").addEventListener("click",addExperienceRow);
  $("#addSkill").addEventListener("click",addSkillRow);
  addExperienceRow(); addSkillRow();
  $("#nextStep").addEventListener("click",()=>{
    if(currentStep===0){const form=$("#applicationForm"); for(const name of ["appName","appEmail","appLocation","appJobTitle"]){const input=form.elements[name]; if(!input.value.trim()||!input.reportValidity()){input.focus();return;}}}
    setStep(currentStep+1);
  });
  $("#prevStep").addEventListener("click",()=>setStep(currentStep-1));
  $("#appPassword").addEventListener("input",e=>{
    const p=e.target.value; const score=[p.length>=8,/[A-Z]/.test(p),/[a-z]/.test(p),/\d/.test(p),/[^A-Za-z0-9]/.test(p)].filter(Boolean).length;
    $("#passwordStrength").textContent=p ? `Password strength: ${["Very weak","Weak","Fair","Good","Strong"][score-1] || "Very weak"}` : "";
  });
  $("#applicationForm").addEventListener("submit",e=>{
    e.preventDefault(); const form=e.currentTarget;
    if(!form.elements.appName.value.trim()||!form.elements.appEmail.reportValidity()||!form.elements.appLocation.value.trim()||!form.elements.appJobTitle.value.trim()) {setStep(0);return;}
    const data={name:form.elements.appName.value,email:form.elements.appEmail.value,location:form.elements.appLocation.value,jobTitle:form.elements.appJobTitle.value,experience:[...form.querySelectorAll('[name="experienceRole[]"]')].map((el,i)=>`${el.value} ${form.querySelectorAll('[name="experienceDates[]"]')[i]?.value||""}`.trim()).filter(Boolean),skills:[...form.querySelectorAll('[name="applicationSkills[]"]')].map(el=>el.value.trim()).filter(Boolean),coverLetter:form.elements.coverLetter.value,date:new Date().toLocaleString()};
    const apps=read(STORAGE.apps,[]); apps.unshift(data); write(STORAGE.apps,apps.slice(0,20));
    $("#applicationMessage").textContent="Application saved in this browser. No employer or server has received it.";
    form.reset(); $("#experienceFields").innerHTML=""; $("#applicationSkillFields").innerHTML=""; addExperienceRow();addSkillRow();setStep(0);renderApplications();
  });
  function renderApplications(){const apps=read(STORAGE.apps,[]);$("#applicationHistory").innerHTML=apps.length?apps.map(a=>`<div class="application-record"><b>${escapeHTML(a.jobTitle)}</b> · ${escapeHTML(a.name)}<br><span class="muted">${escapeHTML(a.date)}</span></div>`).join(""):"No applications saved yet.";}
  renderApplications();

  // Contact form opens an email draft; it does not send or store credentials.
  $("#contactForm").addEventListener("submit",e=>{
    e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget));
    const subject=encodeURIComponent(`CareerBridge message from ${d.name}`);
    const body=encodeURIComponent(`${d.message}\n\nFrom: ${d.name} (${d.email})`);
    window.location.href=`mailto:?subject=${subject}&body=${body}`;
  });
  const shareUrl=encodeURIComponent(location.href.split("#")[0]); const shareText=encodeURIComponent("Explore CareerBridge — a job search and career toolkit demo.");
  $("#shareLinkedIn").href=`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`;
  $("#shareFacebook").href=`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
  $("#shareX").href=`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`;

  // Demo account notice and mobile navigation.
  const dialog=$("#accountDialog");
  $("#accountButton").addEventListener("click",()=>dialog.showModal());
  $("#closeDialog").addEventListener("click",()=>dialog.close());
  $("#continueDemo").addEventListener("click",()=>dialog.close());
  $("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav");nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",nav.classList.contains("open"));});
  $$("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));

  populateFilters(); renderJobs();
})();