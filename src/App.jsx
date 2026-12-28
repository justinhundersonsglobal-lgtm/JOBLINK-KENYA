import { useMemo, useState } from "react";

const sampleJobs = [
  {
    id: 1, title: "Junior Amazon Operations Associate (Remote)", company: "Verdica (Kasha Nutrition)", location: "Kenya · Remote", type: "Full-time", category: "Operations", posted: "Verified 28 Dec 2026",
    deadline: "31 January 2027, 11:59 p.m. EAT", source: "Work.ke — employer-confirmed listing", sourceUrl: "https://work.ke/jobs/junior-amazon-operations-associate-remote-verdica-kasha-nutrition-d6a923", applyUrl: "mailto:careers.kanut@proton.me",
    description: "Support the company's Amazon seller account, orders, inventory, product listings, advertising reports and supplier follow-ups. Full-time remote role with 3–4 hours of daily overlap with Canadian Eastern Time.",
    requirements: "1–2 years in a fast-paced workplace OR a degree; students may apply if available full-time. Daily use of AI tools, Google Sheets or Excel, good written English, reliable computer, internet and power backup. Amazon experience is not required."
  },
  {
    id: 2, title: "Assistant Executive Housekeeper", company: "Marriott International", location: "Nairobi", type: "Full-time", category: "Hospitality", posted: "Verified 27 Dec 2026",
    deadline: "6 January 2027, 10:23 a.m. EAT", source: "Work.ke — employer-published listing", sourceUrl: "https://work.ke/jobs/assistant-executive-housekeeper-marriott-international-bd1bf6", applyUrl: "https://ejwl.fa.us2.oraclecloud.com/",
    description: "Assist with daily housekeeping, recreation/health club and laundry operations; inspect rooms and public areas; coordinate teams and maintain guest satisfaction and operating standards.",
    requirements: "Diploma or degree in Hotel and Restaurant Management, Hospitality, Business Administration or a related field; 3–5 years' experience in a housekeeping management role, preferably in a five-star hotel."
  },
  {
    id: 3, title: "Artisan Mason, Sewerage Network", company: "Thika Water and Sewerage Company (THIWASCO)", location: "Thika", type: "Five-year contract", category: "Skilled Trades", posted: "Verified 28 Dec 2026",
    deadline: "12 January 2027, 11:59 p.m. EAT", source: "Official-source listing via Work.ke", sourceUrl: "https://work.ke/jobs/artisan-mason-sewerage-network-thika-water-and-sewerage-company-thiwasco-d67557", applyUrl: "https://thikawater.co.ke/",
    description: "Build and repair manholes, inspection chambers and sewer pipes; make sewer connections, clear blockages, estimate materials and supervise field attendants.",
    requirements: "Government Trade Test Grade 1 in Masonry or equivalent; KCSE mean grade D+ or better; at least two years' masonry experience, preferably on sewers or drains; ability to read simple drawings, set levels and estimate materials. The employer's advert lists the application documents and email route."
  },
  {
    id: 4, title: "Assistant Office Administrator", company: "Technical and Vocational Education and Training Authority (TVETA)", location: "Nairobi", type: "Permanent & pensionable", category: "Administration", posted: "Verified 25 Dec 2026",
    deadline: "22 January 2027, 5:00 p.m. EAT", source: "Official-source listing via Work.ke", sourceUrl: "https://work.ke/jobs/assistant-office-administrator-technical-and-vocational-education-and-training-authority-tveta-f95f8b", applyUrl: "https://tveta.go.ke/",
    description: "One Assistant Office Administrator post at TVETA Grade 8. The role supports office administration and secretarial operations.",
    requirements: "Diploma in Secretarial Studies from KNEC; OR the specified KNEC Business Education Single and Group Certificates, including the required typewriting, computerized document processing, shorthand, business English/communication, office practice, secretarial duties, commerce and office management units. Advert reference: TVETA/18/DEC/2026."
  },
  {
    id: 5, title: "Intern – Marketing", company: "Zetech University", location: "Kenya", type: "Internship", category: "Marketing & Digital Media", posted: "Verified 28 Dec 2026",
    deadline: "8 January 2027, 11:59 p.m. EAT", source: "Employer-published listing via Work.ke", sourceUrl: "https://work.ke/jobs/intern-marketing-zetech-university-2984e6", applyUrl: "https://careers.zetech.ac.ke/",
    description: "Assist with marketing artwork, campaign calendars, media placements, competitor research, campaign reporting, brand checks and university events.",
    requirements: "Final-year student or recent graduate in Marketing, Advertising, Graphic Design, Digital Media, Mass Communication or a related field. Skills in Adobe Photoshop and Illustrator; InDesign is an advantage. Working knowledge of Excel, PowerPoint and basic digital marketing analytics."
  },
  {
    id: 6, title: "International Consultant – Law Enforcement Expert", company: "United Nations Office on Drugs and Crime (UNODC)", location: "Home-based · Eastern Africa / Middle East", type: "Consultancy", category: "Consultancy", posted: "Verified 28 Dec 2026",
    deadline: "29 December 2026, 7:59 a.m. EAT", source: "Employer-published listing via Work.ke", sourceUrl: "https://work.ke/jobs/international-consultant-law-enforcement-expert-trafficking-in-persons-and-smuggling-of-migrants-united-nations-united-nations-office-on-drugs-and-crime-96200e", applyUrl: "https://careers.un.org/",
    description: "Provide specialist mentoring and training, support threat and trend assessments, and coordinate regional capacity-building work on trafficking in persons and migrant smuggling.",
    requirements: "Advanced university degree (Master's or equivalent) in criminal justice, criminology, law, political science, management or related field; OR a first-level degree plus two additional years of qualifying experience. Alternative recognised law-enforcement qualifications may be accepted with additional relevant experience."
  },
  {
    id: 7, title: "Human Resources Assistant", company: "Catholic Relief Services (CRS)", location: "Nairobi", type: "12-month contract", category: "Human Resources", posted: "Verified 28 Dec 2026",
    deadline: "31 December 2026, 11:55 p.m. EAT", source: "Employer-published listing via Work.ke", sourceUrl: "https://work.ke/jobs/human-resources-assistant-catholic-relief-services-crs-0e6396", applyUrl: "https://eipn.fa.us2.oraclecloud.com/",
    description: "Provide HR administration including personnel records, contracts, onboarding and offboarding, payroll inputs, statutory registrations, recruitment support and HR reporting.",
    requirements: "At least two years of HR experience, preferably in an NGO environment. Confirm the complete education, skills and experience requirements in the employer's advert."
  },
  {
    id: 8, title: "Accountant II (5 Posts)", company: "County Government of Narok", location: "Narok", type: "Permanent & pensionable", category: "Finance & Accounting", posted: "Verified 28 Dec 2026",
    deadline: "8 January 2027, 11:59 p.m. EAT", source: "Official-source listing via Work.ke", sourceUrl: "https://work.ke/jobs/accountant-ii-county-government-of-narok-7ad366", applyUrl: "https://narok.go.ke/",
    description: "Prepare payment and receipt vouchers, maintain cash books and ledgers, process payments, verify invoices and support preparation of financial reports and annual accounts.",
    requirements: "Bachelor's degree in Commerce (Accounting or Finance option), Business Administration (Accounting option) or an equivalent relevant qualification from a recognised institution; certificate in computer applications."
  },
  {
    id: 9, title: "Internship – HR, Finance, ICT, Communication & Administration", company: "Office of the Director of Public Prosecutions (ODPP)", location: "Kenya", type: "Six-month internship · 5 posts", category: "Internships", posted: "Verified 28 Dec 2026",
    deadline: "29 December 2026, 11:59 p.m. EAT", source: "Official-source listing via Work.ke", sourceUrl: "https://work.ke/jobs/internship-hr-finance-ict-communication-administration-office-of-the-director-of-public-prosecutions-odpp-c0eaee", applyUrl: "https://odpp.go.ke/",
    description: "Five internship places across human resources, finance/accounts/internal audit, ICT, public affairs/communication and administration. Six-month placement with a stated monthly allowance of KES 15,000.",
    requirements: "Kenyan citizen; relevant degree in HR, Commerce (Finance/Accounts), Information Science, ICT, Public Communication or Administration. Must have completed university in 2025 or earlier; DCI Certificate of Good Conduct; good English and Kiswahili; computer skills."
  },
  {
    id: 10, title: "Accountant", company: "Office of the Registrar of Political Parties (ORPP)", location: "Nairobi", type: "Permanent & pensionable", category: "Finance & Accounting", posted: "Verified 28 Dec 2026",
    deadline: "5 January 2027, 5:00 p.m. EAT", source: "Official-source listing via Work.ke", sourceUrl: "https://work.ke/jobs/accountant-office-of-the-registrar-of-political-parties-orpp-5c454b", applyUrl: "https://orpp.or.ke/",
    description: "Maintain accounting books, examine payment vouchers, reconcile bank accounts, prepare financial reports and statutory returns, and support budgeting and work plans.",
    requirements: "Bachelor's degree in Commerce (Finance or Accounting), Finance, Economics, Business Management (Finance or Accounting) or equivalent; computer skills; meet Chapter Six requirements. Advert reference ORPP/22/2026."
  }
  ,
  {
    id: 11, title: "Clerical Officer (Records Management)", company: "Technical and Vocational Education and Training Authority (TVETA)", location: "Nairobi", type: "Permanent & pensionable", category: "Administration", educationLevel: "KCSE", posted: "Verified 28 Dec 2026",
    deadline: "22 January 2027, 5:00 p.m. EAT", source: "Official TVETA career advert", sourceUrl: "https://tveta.go.ke/news/career-opportunities-dec-2026", applyUrl: "https://tveta.go.ke/news/career-opportunities-dec-2026",
    description: "Records-management support role within TVETA. The official advert lists one Clerical Officer (Records Management), reference TVETA/19/DEC/2026.",
    requirements: "KCSE mean grade C- (minus) or equivalent, as stated in the published advert. Check the official advert for the full duties, required documents and submission instructions."
  },
  {
    id: 12, title: "Assistant Office Administrator III", company: "Michuki National Polytechnic", location: "Nairobi", type: "Full-time", category: "Administration", educationLevel: "Diploma + KCSE", posted: "Verified 28 Dec 2026",
    deadline: "4 January 2027", source: "MyJobMag listing of institution vacancy", sourceUrl: "https://www.myjobmag.co.ke/jobs/vacancies-at-michuki-technical-training-institute-1", applyUrl: "https://www.themichukipoly.ac.ke/",
    description: "Office administration and secretarial support at Michuki National Polytechnic.",
    requirements: "KCSE mean grade D+ or above; diploma in Secretarial Studies, Office Administration, Business Administration, Human Resource Management or related field; CPA Part I or Part II is mandatory."
  },
  {
    id: 13, title: "Driver III (2 Posts)", company: "Michuki National Polytechnic", location: "Nairobi", type: "Full-time", category: "Driving & Transport", educationLevel: "KCSE + professional licence", posted: "Verified 28 Dec 2026",
    deadline: "4 January 2027", source: "MyJobMag listing of institution vacancy", sourceUrl: "https://www.myjobmag.co.ke/jobs/vacancies-at-michuki-technical-training-institute-1", applyUrl: "https://www.themichukipoly.ac.ke/",
    description: "Two driver vacancies supporting institutional transport operations.",
    requirements: "KCSE D plain or above; valid driving licence in the classes specified by the advert; relevant craft certificate in Motor Vehicle Mechanics or a valid Driving Instructor's licence/certification; NSA certificate; at least three years' relevant experience."
  },
  {
    id: 14, title: "Hairdressing Technologist III", company: "Michuki National Polytechnic", location: "Nairobi", type: "Full-time", category: "Beauty & Personal Care", educationLevel: "Diploma / vocational", posted: "Verified 28 Dec 2026",
    deadline: "4 January 2027", source: "MyJobMag listing of institution vacancy", sourceUrl: "https://www.myjobmag.co.ke/jobs/vacancies-at-michuki-technical-training-institute-1", applyUrl: "https://www.themichukipoly.ac.ke/",
    description: "Technical hairdressing and beauty-therapy role at a national polytechnic.",
    requirements: "Diploma in Hairdressing, Beauty Therapy, Cosmetology or equivalent relevant qualification, plus at least three years' relevant experience."
  },
  {
    id: 15, title: "Day Care Attendant Intern", company: "Michuki National Polytechnic", location: "Nairobi", type: "Internship / contract", category: "Childcare & Caregiving", educationLevel: "Certificate", posted: "Verified 28 Dec 2026",
    deadline: "4 January 2027", source: "MyJobMag listing of institution vacancy", sourceUrl: "https://www.myjobmag.co.ke/jobs/vacancies-at-michuki-technical-training-institute-1", applyUrl: "https://www.themichukipoly.ac.ke/",
    description: "Internship supporting day-care activities and child-care services.",
    requirements: "Certificate in Child Care and Protection, Childcare and Development, Community Health and Development, Social Work and Social Development, Caregiving or equivalent relevant qualification; valid medical certificate. First Aid training is an added advantage."
  },
  {
    id: 16, title: "Hairdressing and Cosmetology Trainer", company: "Michuki National Polytechnic", location: "Nairobi", type: "Full-time", category: "Teaching & Training", educationLevel: "Degree / HND + trainer licence", posted: "Verified 28 Dec 2026",
    deadline: "4 January 2027", source: "MyJobMag listing of institution vacancy", sourceUrl: "https://www.myjobmag.co.ke/jobs/vacancies-at-michuki-technical-training-institute-1", applyUrl: "https://www.themichukipoly.ac.ke/",
    description: "Deliver technical training in hairdressing, beauty therapy and cosmetology.",
    requirements: "Bachelor's degree or HND in Hairdressing, Beauty Therapy, Cosmetology or equivalent; mandatory pedagogical training and a valid TVETA trainer licence."
  },
  {
    id: 17, title: "Civil Engineering Trainers (2 Posts)", company: "Michuki National Polytechnic", location: "Nairobi", type: "Full-time", category: "Teaching & Engineering", educationLevel: "Degree / HND + trainer licence", posted: "Verified 28 Dec 2026",
    deadline: "4 January 2027", source: "MyJobMag listing of institution vacancy", sourceUrl: "https://www.myjobmag.co.ke/jobs/vacancies-at-michuki-technical-training-institute-1", applyUrl: "https://www.themichukipoly.ac.ke/",
    description: "Two trainer positions delivering civil engineering courses at the polytechnic.",
    requirements: "Bachelor's degree or Higher National Diploma in Civil Engineering or equivalent; mandatory pedagogical training and valid TVETA trainer licence."
  },
  {
    id: 18, title: "Journalism & Mass Media Communication Trainer", company: "Michuki National Polytechnic", location: "Nairobi", type: "Contract", category: "Teaching & Media", educationLevel: "Degree + trainer licence", posted: "Verified 28 Dec 2026",
    deadline: "4 January 2027", source: "MyJobMag listing of institution vacancy", sourceUrl: "https://www.myjobmag.co.ke/jobs/vacancies-at-michuki-technical-training-institute-1", applyUrl: "https://www.themichukipoly.ac.ke/",
    description: "Teach journalism and mass-media communication courses.",
    requirements: "Bachelor's degree in Journalism, Mass Communication, Communication Studies or equivalent; mandatory pedagogical training and valid TVETA trainer licence."
  },
  {
    id: 19, title: "Senior Housekeeper II", company: "Dedan Kimathi University of Technology", location: "Nyeri", type: "Permanent & pensionable", category: "Housekeeping & Hospitality", educationLevel: "Degree / Higher Diploma / Diploma + experience", posted: "Verified 28 Dec 2026",
    deadline: "31 December 2026, 5:00 p.m. EAT", source: "Official DeKUT December 2026 external advert", sourceUrl: "https://www.dkut.ac.ke/downloads/DeKUT-External-Advertisement-December-2026.pdf", applyUrl: "mailto:recruitment@dkut.ac.ke",
    description: "Coordinate university housekeeping, cleaning supplies, hostel inspections and follow-up of maintenance issues.",
    requirements: "Bachelor's degree or Higher Diploma in Institutional Management, Hospitality or related field with the experience specified in the advert; diploma holders require eight years' relevant experience. Send CV and supporting documents by email."
  },
  {
    id: 20, title: "Housekeepers / Domestic Workers", company: "Nani Employee Leasing Company (Nani EL)", location: "Nairobi", type: "Full-time · day or live-in placements", category: "Domestic Work & Housekeeping", educationLevel: "KCSE + experience", posted: "Verified 28 Dec 2026",
    deadline: "1 December 2027 (listing expiry; confirm placements are still open)", source: "MyJobMag listing for Nani Employee Leasing Company", sourceUrl: "https://www.myjobmag.co.ke/job/housekeepers-domestic-workers-nani-employee-leasing-company-nani-el", applyUrl: "mailto:hr@nani-el.co.ke",
    description: "Nani says it trains domestic assistants and matches suitable applicants with client households. The listing describes both day-work and live-in placement preferences. Adult applicants only; carefully review employment terms, pay, hours, rest days and accommodation arrangements before accepting any placement.",
    requirements: "Form Four education or above, at least two years' domestic-work experience, references and Certificate of Good Conduct. The company describes a four-day training programme in Nairobi without accommodation. Confirm any training costs directly before attending; do not pay a recruiter to secure a job."
  },
  {
    id: 21, title: "Office Cleaner (Facilities Care)", company: "Buildher", location: "Kenya", type: "Full-time", category: "Cleaning & Facilities", educationLevel: "KCSE + experience", posted: "Verified 28 Dec 2026",
    deadline: "23 January 2027", source: "Mabumbe listing for Buildher", sourceUrl: "https://jobs.mabumbe.com/jobs/office-cleaner-facilities-care-at-buildher-december-2026-bb907d/", applyUrl: "mailto:apply@buildher.org",
    description: "Clean and maintain office floors, surfaces, windows, washrooms, kitchens and shared spaces; manage cleaning schedules, supplies and waste; prepare rooms for meetings and events.",
    requirements: "KCSE certificate or equivalent and at least one year of cleaning experience in an office, institution, hospitality setting or cleaning company. Cleaning/housekeeping certification is an added advantage."
  },
  {
    id: 22, title: "Kitchen Steward", company: "Peoplelink Consultants Ltd", location: "Kenya", type: "Full-time", category: "Hospitality & Catering", educationLevel: "KCSE + experience", posted: "Verified 28 Dec 2026",
    deadline: "6 January 2027", source: "Mabumbe listing for Peoplelink Consultants Ltd", sourceUrl: "https://jobs.mabumbe.com/jobs/kitchen-steward-at-peoplelink-consultants-ltd-december-2026-723986/", applyUrl: "https://jobs.mabumbe.com/jobs/kitchen-steward-at-peoplelink-consultants-ltd-december-2026-723986/",
    description: "Maintain cleanliness and organisation in kitchen and dining areas, wash and sanitise utensils, handle waste, monitor supplies and support kitchen staff.",
    requirements: "KCSE certificate or equivalent; at least one year of similar experience; knowledge of food safety and sanitation; ability to operate standard kitchen equipment; valid Certificate of Good Conduct. Hospitality/food-production certificate is an advantage."
  }
];

export default function App() {
  const [jobs, setJobs] = useState(sampleJobs);
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("All Kenya");
  const [education, setEducation] = useState("All education levels");
  const [selected, setSelected] = useState(null);
  const [modal, setModal] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = useMemo(() => jobs.filter(j => (j.title + " " + j.company + " " + j.category + " " + j.requirements + " " + (j.educationLevel || "")).toLowerCase().includes(query.toLowerCase()) && (location === "All Kenya" || j.location === location) && (education === "All education levels" || (j.educationLevel || "").toLowerCase().includes(education.toLowerCase()))), [jobs, query, location, education]);
  function postJob(e) { e.preventDefault(); const f = new FormData(e.currentTarget); setJobs([{id:Date.now(),title:f.get("title"),company:f.get("company"),location:f.get("location"),type:f.get("type"),category:f.get("category"),posted:"Just now",description:f.get("description")},...jobs]); setModal(""); e.currentTarget.reset(); }
  return <><header className="topbar"><a className="brand" href="#"><span className="brandmark">J</span><span>JOBLINK <b>KENYA</b><small>OPPORTUNITY STARTS HERE</small></span></a><button className="menu" onClick={()=>setMenuOpen(!menuOpen)}>☰</button><nav className={menuOpen?"nav open":"nav"}><a href="#jobs" onClick={()=>setMenuOpen(false)}>Find jobs</a><a href="#how" onClick={()=>setMenuOpen(false)}>How it works</a><button className="navlink" onClick={()=>setModal("employer")}>For employers</button><button className="outline" onClick={()=>setModal("login")}>Sign in</button><button className="primary small" onClick={()=>setModal("register")}>Get started</button></nav></header>
  <main><section className="hero"><div className="hero-copy"><span className="eyebrow">KENYA-WIDE JOB OPPORTUNITIES</span><h1>Your next opportunity<br/><em>starts here.</em></h1><p>Discover opportunities, connect with employers and take the next step in your career — wherever you are in Kenya.</p><div className="hero-actions"><a className="primary" href="#jobs">Explore jobs <span>↗</span></a><button className="lightbtn" onClick={()=>setModal("employer")}>I'm an employer</button></div><div className="hero-note"><span>✓</span> Browse opportunities freely across Kenya</div></div><div className="hero-art"><div className="art-card"><div className="art-top"><span className="dot"></span><span className="dot"></span><span className="dot"></span><small>JOB MATCH</small></div><div className="art-icon">⌕</div><h3>Find work that<br/>moves you forward.</h3><div className="art-line"></div><div className="art-line short"></div><div className="art-bottom"><span>KENYA</span><b>↗</b></div></div><div className="floating-tag">✦ New opportunities</div></div></section>
  <section className="stats"><div><b>47</b><span>Counties covered</span></div><div><b>All sectors</b><span>Opportunities for every path</span></div><div><b>One platform</b><span>Connecting talent and employers</span></div></section>
  <section className="jobs-section" id="jobs"><div className="section-heading"><div><span className="eyebrow">TAKE THE NEXT STEP</span><h2>Explore latest jobs</h2><p>Search opportunities from across the country.</p></div><span className="count">{filtered.length} opportunities</span></div><div className="searchbar"><label>⌕ <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Job title, company or keyword"/></label><select value={location} onChange={e=>setLocation(e.target.value)}><option>All Kenya</option>{[...new Set(jobs.map(j=>j.location))].sort().map(x=><option key={x}>{x}</option>)}</select><select value={education} onChange={e=>setEducation(e.target.value)}><option>All education levels</option>{["KCSE","Certificate","Diploma","Degree","HND","Vocational"].map(x=><option key={x}>{x}</option>)}</select><button className="primary" onClick={()=>document.getElementById("joblist").scrollIntoView({behavior:"smooth"})}>Search jobs</button></div><div className="job-grid" id="joblist">{filtered.map(job=><article className="job-card" key={job.id}><div className="job-card-top"><span className="company-icon">{job.company.slice(0,1)}</span><span className="posted">{job.posted}</span></div><span className="category">{job.category}</span><h3>{job.title}</h3>{job.educationLevel&&<p className="education-level">Education: {job.educationLevel}</p>}<p className="company">{job.company}</p><div className="job-meta"><span>⌖ {job.location}</span><span>◷ {job.type}</span></div><p className="job-deadline">Deadline: {job.deadline}</p><button className="details" onClick={()=>setSelected(job)}>View details <span>→</span></button></article>)}</div>{filtered.length===0&&<div className="empty">No matching jobs yet. Try another keyword or location.</div>}</section>
  <section className="how" id="how"><span className="eyebrow">SIMPLE AND CLEAR</span><h2>Make your next move in three steps.</h2><div className="steps"><div><span>01</span><h3>Discover</h3><p>Browse job opportunities across Kenya without paying to search.</p></div><div><span>02</span><h3>Create your account</h3><p>Register as a job seeker when you are ready to apply.</p></div><div><span>03</span><h3>Apply with confidence</h3><p>Complete the one-time KES 500 registration payment, then submit applications.</p></div></div></section>
  <section className="employer-cta"><div><span className="eyebrow">HIRING IN KENYA?</span><h2>Find the people<br/>who move work forward.</h2><p>Employers can register and share opportunities at no registration charge.</p></div><button className="lightbtn" onClick={()=>setModal("employer")}>Post a job <span>↗</span></button></section></main><footer><a className="brand footerbrand" href="#"><span className="brandmark">J</span><span>JOBLINK <b>KENYA</b><small>OPPORTUNITY STARTS HERE</small></span></a><p>Connecting Kenyans to opportunities.</p><small>© {new Date().getFullYear()} JOBLINK KENYA. All rights reserved.</small></footer>
  {selected&&<div className="overlay" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}>×</button><span className="category">{selected.category}</span><h2>{selected.title}</h2><p className="company">{selected.company}</p><div className="job-meta"><span>⌖ {selected.location}</span><span>◷ {selected.type}</span></div><p>{selected.description}</p><h3>Qualifications</h3><p>{selected.requirements}</p><p><b>Education level:</b> {selected.educationLevel || "See advert"}</p><p><b>Application deadline:</b> {selected.deadline}</p><p><b>Source:</b> {selected.source}</p><div className="notice">Check the original advert before applying. JOBLINK KENYA does not guarantee selection and does not collect recruitment fees.</div><a className="primary full" href={selected.applyUrl} target="_blank" rel="noreferrer">Visit employer application page ↗</a><p className="fine"><a href={selected.sourceUrl} target="_blank" rel="noreferrer">View vacancy details and source ↗</a></p></div></div>}
  {modal&&<div className="overlay" onClick={()=>setModal("")}><div className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setModal("")}>×</button>{modal==="employer"?<><span className="eyebrow">EMPLOYER ACCESS</span><h2>Share an opportunity.</h2><p>Employer registration is free. Add a role below to preview the job-posting flow.</p><form onSubmit={postJob}><input name="company" placeholder="Company / organisation" required/><input name="title" placeholder="Job title" required/><input name="location" placeholder="Town or county" required/><input name="category" placeholder="Sector / category" required/><select name="type"><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option></select><textarea name="description" placeholder="Job description" required/><button className="primary full">Preview job listing</button></form><p className="fine">This is a front-end preview. Employer accounts and publishing will be connected to the database before launch.</p></>:<><span className="eyebrow">JOB SEEKER ACCESS</span><h2>{modal==="login"?"Welcome back.":"Start your job search."}</h2><p>Browse freely. Register and pay the one-time KES 500 fee when you are ready to apply.</p><form onSubmit={e=>{e.preventDefault();alert("Account authentication and M-Pesa payment will be enabled during backend setup.");}}><input type="email" placeholder="Email address" required/><input type="password" placeholder="Password" required/><button className="primary full">{modal==="login"?"Sign in":"Create account"}</button></form><div className="notice">M-Pesa payment will be integrated securely before launch. No payment is collected on this preview.</div><p className="fine">Do not enter real passwords on this preview.</p></>}</div></div>}</>;
}
