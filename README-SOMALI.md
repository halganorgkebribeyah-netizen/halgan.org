# HALGAN Organization — Website cusub

Kani waa website cusub oo HALGAN ah, kuna dhisan HTML, CSS iyo JavaScript. Waxaa loo diyaariyey in GitHub lagu kaydiyo, Netlify-na lagu daabaco.

## Waxa ku jira
- Home, About Us, Vision & Mission, Focus Areas
- Projects, Founders & Leadership (10 xubnood)
- Jobs & Opportunities, Volunteer, News, Gallery
- Partners, Contact
- Admin Dashboard: founders, jobs, news, projects iyo gallery
- English / Somali toggle
- Supabase database iyo image storage (waxaa loo baahan yahay in la habeeyo)

## 1. Ku daabac Netlify
1. Fur GitHub oo samee repository cusub, tusaale `halgan-new-website`.
2. Soo geli dhammaan faylasha ku jira ZIP-kan repository-ga.
3. Netlify ka dooro **Add new site → Import an existing project**.
4. Ku xidh GitHub repository-ga.
5. Build command ka tag madhan; Publish directory ku qor `.`.
6. Riix Deploy.

## 2. Samee Supabase (si admin-ku xogta online u maamulo)
1. Samee project cusub: https://supabase.com
2. Fur **SQL Editor**, ku dheji dhammaan `supabase.sql`, kadibna riix Run.
3. Fur **Project Settings → API**. Nuqul ka samee Project URL iyo anon/public key.
4. Ku fur `config.js`, kuna beddel:
   - `YOUR_SUPABASE_PROJECT_URL`
   - `YOUR_SUPABASE_ANON_PUBLIC_KEY`
5. GitHub ku commit garee isbeddelka. Netlify si toos ah ayuu u cusboonaysiin doonaa.
6. Supabase → Authentication → Users → Add user. Samee labada email ee Admin-ka HALGAN. Labadaas user ayaa geli kara Admin Dashboard-ka.
7. Hubi in Email confirmation settings-ka ay waafaqaan sida aad u samaynayso admin accounts.

## 3. Maamulka website-ka
- Fur `https://YOUR-SITE.netlify.app/admin.html`
- Ku gal email iyo password-ka Admin-ka.
- Founders: geli magac, jago iyo sawir; ama tirtir xubin.
- Jobs, News, Projects: geli xogta, dooro Publish si dadweynuhu u arkaan.
- Gallery: sawirro geli oo tirtir.

## Amniga
- `config.js` waxa la geliyaa Supabase **anon/public key** oo keliya. Waligaa ha gelin `service_role` key website-ka.
- Ilaali labada Admin email/password.
- Website-kan waa bilow diyaar ah; ka hor daabacaad rasmi ah, tijaabi login-ka iyo policies-ka Supabase.
- Foomka Contact wuxuu furayaa email app-ka booqdaha; uma kaydinayo fariimaha database-ka.

## Faylasha
- `index.html` — bogga dadweynaha
- `styles.css` — naqshadda iyo responsive layout
- `app.js` — bogga iyo xogta muuqata
- `admin.html` / `admin.js` — dashboard-ka maamulka
- `config.js` — xogta isku xirka Supabase
- `supabase.sql` — tables, permissions, media bucket iyo 10 xubnood oo N/A ah
- `netlify.toml` — dejinta Netlify
