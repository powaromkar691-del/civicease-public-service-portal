(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const home = $("#homeView"), workspace = $("#workspace"), auth = $("#authView");
  const toastStack = $("#toastStack"), modalRoot = $("#modalRoot");
  let grievanceNumber = 29;

  const services = [
    ["Income certificate","Certificates","Revenue Department","7–10 working days","₹50","i-file-check","Apply for an income certificate for education, benefits and official use."],
    ["Caste certificate","Certificates","Social Welfare Department","10–15 working days","₹30","i-award","Request a caste certificate with guided document requirements."],
    ["Residence / domicile certificate","Certificates","Revenue Department","7–10 working days","₹50","i-house","Establish your place of residence for official applications."],
    ["Birth certificate","Certificates","Municipal Corporation","3–5 working days","₹100","i-file","Request a birth record or a certified copy of an existing entry."],
    ["Death certificate","Certificates","Municipal Corporation","3–5 working days","₹100","i-file","Request a certified copy of a registered death record."],
    ["Property tax payment","Property","Municipal Revenue","Instant acknowledgement","Varies","i-landmark","Review property tax details and access your payment summary."],
    ["Water bill payment","Property","Public Utilities","Instant acknowledgement","As billed","i-globe","Review your water utility bill and payment history."],
    ["Land record extract","Property","Land Records Department","5–7 working days","₹25","i-folder","Access land record extracts and related property documents."],
    ["Scholarship application","Welfare","Education Department","30–45 working days","No fee","i-graduation","Explore student support and scholarship application pathways."],
    ["Senior citizen assistance","Welfare","Social Welfare","21–30 working days","No fee","i-heart","Find support programmes and assistance for senior citizens."],
    ["Driving licence renewal","Transport","Transport Department","As per appointment","Varies","i-car","Review the steps for renewing a driving licence."],
    ["Road and streetlight concern","Civic","Municipal Services","2–7 working days","No fee","i-bolt","Raise an issue about road conditions, streetlights or public spaces."],
    ["Waste collection request","Civic","Sanitation Department","1–3 working days","No fee","i-leaf","Report missed collection, waste overflow or sanitation concerns."],
    ["Public water supply issue","Civic","Water Department","1–5 working days","No fee","i-globe","Report a disruption or concern affecting public water supply."],
    ["Ration card update","Welfare","Food & Civil Supplies","15–20 working days","₹20","i-file","Explore updates to household ration card information."]
  ];

  const records = {
    "CE-2026-0182": {
      title:"Residence certificate", department:"Revenue Department", status:"In review", tone:"progress",
      steps:[
        ["Application submitted","20 December 2026 · Your request was received successfully.","done"],
        ["Documents checked","21 December 2026 · Initial document review completed.","done"],
        ["Department review","In progress · Your application is with the reviewing officer.","current"],
        ["Decision & certificate","Pending · We’ll show the next update here.","pending"]
      ]
    },
    "CE-2026-0148": {
      title:"Income certificate", department:"Revenue Department", status:"Approved", tone:"success",
      steps:[
        ["Application submitted","18 December 2026 · Your request was received successfully.","done"],
        ["Documents checked","19 December 2026 · Supporting documents verified.","done"],
        ["Department review","21 December 2026 · Review completed by the department.","done"],
        ["Decision & certificate","22 December 2026 · Your certificate has been approved.","done"]
      ]
    }
  };

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  function toast(message, icon) {
    const node = document.createElement("div");
    node.className = "toast";
    node.innerHTML = '<svg class="icon"><use href="#' + (icon || "i-check") + '"></use></svg><span></span>';
    $(".toast span", node).textContent = message;
    toastStack.appendChild(node);
    setTimeout(() => { node.style.opacity = "0"; node.style.transform = "translateY(8px)"; setTimeout(() => node.remove(), 220); }, 3400);
  }
  function setView(view) {
    $("#mobileNavToggle").setAttribute("aria-expanded", "false");
    const nav = $(".topnav");
    nav.style.display = "";
    nav.dataset.open = "false";
    if (view === "home") {
      home.classList.remove("hidden"); workspace.classList.add("hidden"); auth.classList.add("hidden");
      $$(".topnav [data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === "home"));
      window.scrollTo({top:0,behavior:"smooth"});
    } else if (view === "login" || view === "register") {
      home.classList.add("hidden"); workspace.classList.add("hidden"); auth.classList.remove("hidden");
      setAuthMode(view);
    } else {
      home.classList.add("hidden"); auth.classList.add("hidden"); workspace.classList.remove("hidden");
      $$(".view", workspace).forEach(v => v.classList.toggle("active", v.id === "view-" + view));
      $$(".side-link").forEach(b => b.classList.toggle("active", b.dataset.view === view));
      $$(".topnav [data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === view));
      if (window.matchMedia("(max-width:850px)").matches) workspace.scrollIntoView({behavior:"smooth",block:"start"});
    }
    $("#botBubble").classList.toggle("hidden", view === "login" || view === "register");
    document.title = view === "home" ? "CivicEase — Public services, made simpler" :
      ((view === "login" || view === "register") ? "Sign in — CivicEase" : view.charAt(0).toUpperCase() + view.slice(1) + " — CivicEase");
  }
  function setAuthMode(mode) {
    const registering = mode === "register";
    $("#authEyebrow").textContent = registering ? "Create your citizen account" : "Welcome back";
    $("#authHeading").textContent = registering ? "Join CivicEase" : "Sign in to CivicEase";
    $("#authDescription").textContent = registering ? "A few details to set up your demo citizen workspace." : "Continue where you left off. Your civic workspace is ready.";
    $("#loginForm").classList.toggle("hidden", registering);
    $("#registerForm").classList.toggle("hidden", !registering);
    $("#authSwitch").innerHTML = registering
      ? 'Already have an account? <button type="button" data-action="show-login">Sign in</button>'
      : 'New to CivicEase? <button type="button" data-action="show-register">Create an account</button>';
  }
  function updateName(name) {
    const clean = name.trim() || "Aarav Kulkarni";
    const first = clean.split(/\s+/)[0];
    const initials = clean.split(/\s+/).slice(0,2).map(x => x[0]).join("").toUpperCase();
    $("#welcomeName").textContent = first;
    $("#sideName").textContent = clean;
    $("#sideInitials").textContent = initials;
    $("#profileDisplayName").textContent = clean;
    $("#profileInitials").textContent = initials;
    $("#profileName").value = clean;
  }
  function renderServices() {
    const query = ($("#serviceSearch").value || "").trim().toLowerCase();
    const categorySelect = $("#serviceCategory").value;
    const filter = categorySelect !== "all" ? categorySelect : ($("#serviceFilters .active")?.dataset.filter || "all");
    const list = services.filter(s => (filter === "all" || s[1] === filter) && (!query || s.join(" ").toLowerCase().includes(query)));
    const grid = $("#serviceGrid");
    if (!list.length) {
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><svg class="icon icon-lg" style="margin:0 auto 12px"><use href="#i-search"></use></svg><strong>No matching services</strong><br>Try another keyword or category.</div>';
      return;
    }
    grid.innerHTML = list.map(s =>
      '<article class="service-card"><div class="service-card-top"><span class="service-card-icon"><svg class="icon"><use href="#' + s[5] + '"></use></svg></span><span class="status success">Available</span></div>' +
      '<h3>' + escapeHTML(s[0]) + '</h3><p>' + escapeHTML(s[6]) + '</p><div class="service-meta"><span>⏱ <b>' + escapeHTML(s[3]) + '</b></span><span>Fee <b>' + escapeHTML(s[4]) + '</b></span></div>' +
      '<button class="btn btn-soft btn-sm" style="margin-top:13px;width:100%" data-action="apply-service" data-service="' + escapeHTML(s[0]) + '">View service <svg class="icon icon-sm"><use href="#i-arrow"></use></svg></button></article>'
    ).join("");
  }
  function updateTracking(reference, quiet) {
    const ref = reference.trim().toUpperCase();
    const data = records[ref];
    if (!data) { if (!quiet) toast("No sample record found. Try CE-2026-0182 or CE-2026-0148.", "i-info"); return; }
    $("#trackTitle").textContent = data.title;
    $("#trackSubtitle").textContent = "Reference " + ref + " · " + data.department;
    $("#trackStatus").textContent = data.status;
    $("#trackStatus").className = "status " + data.tone;
    $("#trackingTimeline").innerHTML = data.steps.map((step,index) =>
      '<div class="timeline-item"><div class="timeline-rail"><span class="timeline-node ' + step[2] + '">' +
      (step[2] === "done" ? '<svg class="icon icon-sm"><use href="#i-check"></use></svg>' : step[2] === "current" ? '<span class="dot" style="width:5px;height:5px;background:#fff;box-shadow:none"></span>' : index + 1) +
      '</span>' + (index < data.steps.length - 1 ? '<span class="timeline-stem"></span>' : '') + '</div><div class="timeline-copy"><strong>' +
      escapeHTML(step[0]) + '</strong><span>' + escapeHTML(step[1]) + '</span></div></div>'
    ).join("");
    if (!quiet) toast("Sample application details loaded.");
  }
  function openModal(title, content) {
    modalRoot.innerHTML = '<div class="modal-backdrop" id="activeModalBackdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="activeModalTitle"><div class="modal-head"><h3 id="activeModalTitle">' +
      escapeHTML(title) + '</h3><button class="modal-close" type="button" data-action="close-modal" aria-label="Close">×</button></div>' + content + '</section></div>';
  }
  function closeModal() { modalRoot.innerHTML = ""; }
  function action(name, button) {
    if (name === "show-register") return setView("register");
    if (name === "show-login") return setView("login");
    if (name === "close-modal") return closeModal();
    if (name === "open-bot") { $("#botPanel").classList.remove("hidden"); $("#botInput").focus(); return; }
    if (name === "close-bot") return $("#botPanel").classList.add("hidden");
    if (name === "toggle-password") { const input = $("#loginPassword"); input.type = input.type === "password" ? "text" : "password"; return; }
    if (name === "forgot-password") return toast("Password reset is not connected in this frontend preview.", "i-info");
    if (name === "apply-service") {
      const service = button.dataset.service || "Public service";
      openModal("Start an application",
        '<p style="font-size:11px;color:var(--muted);margin:0 0 14px">You selected <strong style="color:var(--ink)">' + escapeHTML(service) + '</strong>.</p>' +
        '<div class="demo-note">This is a UI preview. Application submission and document verification are not connected to a server.</div>' +
        '<div class="field"><label>Applicant name</label><input value="Aarav Kulkarni" id="demoApplicant"></div><div class="field"><label>Contact email</label><input value="aarav.kulkarni@example.com" type="email" id="demoContact"></div>' +
        '<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px"><button class="btn btn-outline btn-sm" data-action="close-modal">Cancel</button><button class="btn btn-primary btn-sm" data-action="submit-demo-application">Continue <svg class="icon icon-sm"><use href="#i-arrow"></use></svg></button></div>');
      return;
    }
    if (name === "submit-demo-application") { closeModal(); toast("Demo application flow opened. No information was submitted or stored.", "i-info"); setView("track"); return; }
    if (name === "pay-demo") {
      openModal("Payment preview",
        '<div class="demo-note">Demo-only payment screen. No payment gateway is connected and no money will be charged.</div><div style="padding:15px;background:var(--page-2);border-radius:12px;margin:14px 0"><div style="font-size:10px;color:var(--muted)">Property tax · sample bill</div><strong style="display:block;font:800 26px Manrope,sans-serif;margin-top:5px">₹150.00</strong><span style="font-size:9px;color:var(--muted)">Reference: CE-TX-2026-051</span></div><div class="field"><label>Payment method</label><select><option>UPI</option><option>Debit / credit card</option><option>Net banking</option></select></div><div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn btn-outline btn-sm" data-action="close-modal">Cancel</button><button class="btn btn-primary btn-sm" data-action="confirm-demo-payment">Continue</button></div>');
      return;
    }
    if (name === "confirm-demo-payment") { closeModal(); return toast("Payment preview complete. No transaction was made.", "i-info"); }
    if (name === "document-info") return toast("Document details are illustrative. Files are not stored by this frontend.", "i-info");
    if (name === "review-demo") {
      openModal("Review application · CE-2026-0217",
        '<div class="demo-note">Administrator interaction preview. No real application record will be changed.</div><div class="activity-list"><div class="activity-item"><div class="activity-copy"><span>Applicant</span><strong>Meera Joshi</strong></div></div><div class="activity-item"><div class="activity-copy"><span>Service</span><strong>Caste certificate</strong></div></div><div class="activity-item"><div class="activity-copy"><span>Received</span><strong>22 December 2026</strong></div></div></div><div class="field" style="margin-top:15px"><label>Officer note</label><textarea placeholder="Add a review note..."></textarea></div><div style="display:flex;justify-content:flex-end;gap:8px"><button class="btn btn-outline btn-sm" data-action="close-modal">Close</button><button class="btn btn-primary btn-sm" data-action="save-review">Save preview</button></div>');
      return;
    }
    if (name === "save-review") { closeModal(); return toast("Review saved in this UI preview only."); }
    if (name === "mark-read") {
      $$(".notification.unread").forEach(n => n.classList.remove("unread"));
      $$(".side-count").forEach(b => { if (b.textContent.trim() === "3") b.remove(); });
      return toast("Notifications marked as read.");
    }
    if (name === "save-profile") return $("#profileForm").requestSubmit();
  }

  document.addEventListener("click", event => {
    const viewButton = event.target.closest("[data-view]");
    if (viewButton) { event.preventDefault(); setView(viewButton.dataset.view); return; }
    const actionButton = event.target.closest("[data-action]");
    if (actionButton) { event.preventDefault(); action(actionButton.dataset.action, actionButton); return; }
    const filter = event.target.closest("#serviceFilters .filter-chip");
    if (filter) {
      $$("#serviceFilters .filter-chip").forEach(b => b.classList.toggle("active", b === filter));
      $("#serviceCategory").value = "all"; renderServices();
    }
    if (event.target.id === "activeModalBackdrop") closeModal();
  });

  $("#themeToggle").addEventListener("click", () => {
    const dark = document.body.dataset.theme !== "dark";
    document.body.dataset.theme = dark ? "dark" : "light";
    $("#themeToggle").innerHTML = '<svg class="icon"><use href="#' + (dark ? "i-sun" : "i-moon") + '"></use></svg>';
    try { localStorage.setItem("civicease-theme", dark ? "dark" : "light"); } catch (_) {}
  });
  try {
    if (localStorage.getItem("civicease-theme") === "dark") {
      document.body.dataset.theme = "dark";
      $("#themeToggle").innerHTML = '<svg class="icon"><use href="#i-sun"></use></svg>';
    }
  } catch (_) {}

  $("#mobileNavToggle").addEventListener("click", () => {
    const nav = $(".topnav"), open = nav.dataset.open === "true";
    nav.dataset.open = String(!open);
    nav.style.display = open ? "none" : "flex";
    if (!open) {
      Object.assign(nav.style, {position:"absolute",top:"calc(var(--topbar) - 1px)",left:"12px",right:"12px",padding:"10px",flexDirection:"column",alignItems:"stretch",background:"var(--surface-solid)",border:"1px solid var(--line)",borderRadius:"14px",boxShadow:"var(--shadow)"});
    } else {
      ["position","top","left","right","padding","flexDirection","alignItems","background","border","borderRadius","boxShadow"].forEach(k => nav.style[k] = "");
    }
  });

  $("#serviceSearch").addEventListener("input", renderServices);
  $("#serviceCategory").addEventListener("change", () => {
    $$("#serviceFilters .filter-chip").forEach(b => b.classList.toggle("active", b.dataset.filter === $("#serviceCategory").value));
    renderServices();
  });
  $("#trackForm").addEventListener("submit", event => { event.preventDefault(); updateTracking($("#trackReference").value); });

  $("#grievanceAttachment").addEventListener("change", event => {
    const file = event.target.files && event.target.files[0];
    $("#grievanceFileName").textContent = file ? file.name : "Add a photo or document";
    if (file) toast("File selected for this preview. It has not been uploaded.", "i-info");
  });
  $("#grievanceForm").addEventListener("submit", event => {
    event.preventDefault();
    const category = $("#grievanceCategory").value, ward = $("#grievanceWard").value.trim(), subject = $("#grievanceSubject").value.trim();
    if (!category || !ward || !subject || !$("#grievanceDescription").value.trim()) return toast("Complete the required fields before continuing.", "i-info");
    const ref = "CE-GR-" + String(grievanceNumber++).padStart(3, "0");
    const row = document.createElement("div");
    row.className = "activity-item";
    row.innerHTML = '<span class="activity-ico"><svg class="icon"><use href="#i-message"></use></svg></span><div class="activity-copy"><strong></strong><span></span><div style="margin-top:7px"><span class="status pending">Received · demo</span></div></div>';
    $("strong", row).textContent = subject;
    $(".activity-copy span", row).textContent = ref + " · " + ward + " · " + category;
    $("#grievanceList").prepend(row);
    $("#grievanceCount").textContent = (2 + grievanceNumber - 29) + " open";
    event.target.reset();
    $("#grievanceFileName").textContent = "Add a photo or document";
    toast("Grievance " + ref + " created in this preview.", "i-check");
  });

  $("#addDocumentButton").addEventListener("click", () => $("#documentInput").click());
  $("#documentInput").addEventListener("change", event => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const card = document.createElement("article");
    card.className = "doc-card";
    card.innerHTML = '<span class="doc-icon"><svg class="icon icon-lg"><use href="#i-file"></use></svg></span><strong></strong><small>Selected for this session · Not uploaded</small><div class="doc-bottom"><span class="status neutral">Local preview</span></div>';
    $("strong", card).textContent = file.name;
    $("#documentGrid").prepend(card);
    toast("File added to the visible demo list only. It was not uploaded.", "i-info");
    event.target.value = "";
  });

  $("#loginForm").addEventListener("submit", event => {
    event.preventDefault();
    const email = $("#loginEmail").value.trim();
    if (!email || !$("#loginPassword").value) return;
    const name = email.split("@")[0].replace(/[._-]+/g," ").replace(/\b\w/g,c => c.toUpperCase());
    updateName(name.length > 1 ? name : "Aarav Kulkarni");
    toast("Demo sign-in complete. No account was authenticated.", "i-info");
    setView("dashboard");
  });
  $("#registerForm").addEventListener("submit", event => {
    event.preventDefault();
    const name = ($("#registerFirst").value + " " + $("#registerLast").value).trim();
    if (!name) return;
    updateName(name);
    toast("Demo account created for this session only.", "i-info");
    setView("dashboard");
  });
  $("#profileForm").addEventListener("submit", event => {
    event.preventDefault();
    const name = $("#profileName").value.trim();
    if (name) updateName(name);
    toast("Profile changes applied in this demo session.", "i-check");
  });

  $("#botToggle").addEventListener("click", () => {
    $("#botPanel").classList.toggle("hidden");
    if (!$("#botPanel").classList.contains("hidden")) $("#botInput").focus();
  });
  $("#botForm").addEventListener("submit", event => {
    event.preventDefault();
    const input = $("#botInput"), question = input.value.trim();
    if (!question) return;
    const messages = $("#botMessages"), user = document.createElement("div");
    user.className = "bot-message user"; user.textContent = question; messages.appendChild(user); input.value = "";
    const q = question.toLowerCase();
    let reply = "I can help you explore services, track applications, find your document vault or raise a grievance. Choose one of those areas from the portal navigation to continue.";
    if (q.includes("track") || q.includes("status")) reply = "Open Track application and enter CE-2026-0182 or CE-2026-0148 to see sample progress.";
    else if (q.includes("certificate") || q.includes("apply") || q.includes("service")) reply = "Open Browse services to search the directory. Each card shows the department, indicative processing time and fee.";
    else if (q.includes("complaint") || q.includes("grievance") || q.includes("road") || q.includes("water")) reply = "Open Grievances, choose a category and locality, then describe the issue. This preview does not send a real complaint.";
    else if (q.includes("document")) reply = "The Document vault lets you select a local file for preview. File uploads are not connected.";
    else if (q.includes("payment") || q.includes("pay")) reply = "Open Payments to review sample bills and transactions. The payment flow is a visual preview only.";
    setTimeout(() => { const bot = document.createElement("div"); bot.className = "bot-message"; bot.textContent = reply; messages.appendChild(bot); messages.scrollTop = messages.scrollHeight; }, 350);
    messages.scrollTop = messages.scrollHeight;
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), {threshold:.12});
    $$(".reveal").forEach(item => observer.observe(item));
  } else $$(".reveal").forEach(item => item.classList.add("visible"));

  $("#todayDate").textContent = new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
  renderServices();
  setView("home");
})();