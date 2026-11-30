
    const TABS = [
      { id: 'overview', label: 'Overview', icon: 'dashboard', sub: 'Monitor public requests, reviews, visitor cookies, and CMS content.' },
      { id: 'enquiries', label: 'Request', icon: 'inbox', sub: 'Review analytics and manage quote requests submitted through the public Contact form.' },
      { id: 'reviews', label: 'Reviews', icon: 'reviews', sub: 'Approve, edit, write, and post official admin replies to client feedback.' },
      { id: 'services', label: 'Services', icon: 'fire_extinguisher', sub: 'Add and edit fire protection services displayed on the public website.' },
      { id: 'team', label: 'Team', icon: 'groups', sub: 'Add and edit team profiles and portraits shown on the About page.' },
      { id: 'audit', label: 'WEB Analytics', icon: 'cookie', sub: 'Monitor public visitor events, page engagement, and cookie consent choices.' },
      { id: 'settings', label: 'Settings', icon: 'settings', sub: 'Configure Request statuses, Team departments, Social & Contact visibility, and links.' }
    ];

    const DATA = {
      activeTab: 'overview',
      enqFilter: 'All',
      reviewFilter: 'All',
      cookieFilter: 'All',
      cookieSearch: '',
      settings: {
        requestStatuses: ['New', 'Contacted', 'Quoted', 'Site Visit', 'Closed'],
        departments: ['Project Execution', 'Surveys & Audits', 'AMC & Maintenance'],
        autoPublishReviews: false
      },
      enquiries: [
        { id: 'WEB-1042', date: '2026-11-27 11:18', name: 'Rajeshwari Nair', phone: '+91 98204 11290', email: 'r.nair@apexlogistics.in', company: 'Apex Logistics Hub', building: 'Warehouse / Logistics', service: 'Fire Hydrant System', location: 'Bhiwandi, MH', pref: 'Phone Call', status: 'New', msg: 'Need Form-B audit and hydrant pressure upgrade.', notes: 'Follow up with site drawings before Friday.' },
        { id: 'WEB-1041', date: '2026-11-26 16:40', name: 'Siddharth Mehta', phone: '+91 98192 44810', email: 'siddharth@crescenthosp.org', company: 'Crescent Multispeciality', building: 'Hospital / Healthcare', service: 'Fire Alarm System', location: 'Pune, MH', pref: 'Email', status: 'Contacted', msg: 'ICU wing addressable panel check.', notes: 'Sent initial checklist via email.' },
        { id: 'WEB-1040', date: '2026-11-25 10:12', name: 'Ananya Chatterjee', phone: '+91 98301 77421', email: 'ananya@zenithtechpark.com', company: 'Zenith IT Park', building: 'Commercial Tower', service: 'Maintenance & Inspection', location: 'Navi Mumbai, MH', pref: 'WhatsApp', status: 'Quoted', msg: 'Annual AMC renewal for Tower B.', notes: 'AMC quote #Q-882 shared on WhatsApp.' }
      ],
      reviews: [
        { id: 'REV-09', reviewer: 'Rajeshwari Nair', company: 'Apex Logistics Hub', rating: 5, status: 'Approved', text: 'The hydrant ring main installation and pump room commissioning at our Bhiwandi warehouse were executed cleanly and documented thoroughly.', reply: 'Thank you, Rajeshwari. Our AMC team remains available for your quarterly pump checks.' },
        { id: 'REV-08', reviewer: 'Siddharth Mehta', company: 'Crescent Multispeciality', rating: 5, status: 'Approved', text: 'Reliable hospital safety audits and prompt AMC inspection visits across our main wing and critical care enclosures.', reply: 'We appreciate your trust in our hospital life-safety team.' },
        { id: 'REV-07', reviewer: 'Karanveer Gill', company: 'Aurora Mall', rating: 4, status: 'Pending', text: 'Detailed sprinkler inspection report and clear corrective checklist.', reply: '' }
      ],
      services: [
        { id: 'SRV-1', name: 'Fire Hydrant System', subName: 'External Ring Mains & Pump Rooms', img: 'https://lh3.googleusercontent.com/aida/ALJJyrDFszxgJ1PmcLjTnVhlMTIIxvFUdxOixZ4qVkKwxOKV4s5UkjpbV7zAnorDFpgY5VwmYCt_CJK76PqOazmH-9K56RoBYBWe1vIngxZnO0uEoenaBoEQXDg0oJ13frP82R9VUCwTP8FlHTAXsRmL3U2dyWlnKemA3__zIUpJNM8dKH5dmc80b2oPo5jesHV2cB09FL1qZZ5yBKDMylEJT40ZklZ1K5acjrbpaQimBQc75R5gdJKw_4aqVw', slug: '#hydrant', active: true, desc: 'High-pressure water supply networks engineered for rapid firefighting access across industrial plants and commercial towers.', points: ['IS 3844 & NBC compliant hydrant ring mains', 'Electric, diesel & jockey pump room commissioning', 'Landing valves, hose reels & pressure testing'] },
        { id: 'SRV-2', name: 'Fire Alarm System', subName: 'Addressable Detection & PA Integration', img: 'https://lh3.googleusercontent.com/aida/ALJJyrBBiB_fVAwP-7NRWM70NzVntN6Emucq0ktRGedoL1ohZ9lT61hGPXcEfD-NvF6XieNvRBTmEABLbNwt6zp3L3mhjZY3_onevmEs8u4LqMXomom9qsmCXtIkPOya8DLl7Erwk8Jg6oQlqPOFOVAFDVvk2Qb1pTPmCIzzLEBY-gWkjErTosm9jTjYRij8WAyYOfG4_PBAzmWCXOEydmYtmpKxby5wZbJp8zTVFHK56hM55Z98CErq', slug: '#alarm', active: true, desc: 'Early-warning smoke, heat, and flame detection loops with centralized control panels.', points: ['Addressable & conventional FACP loops', 'Voice evacuation & hooter synchronization', '24/7 fault monitoring & zone mapping'] },
        { id: 'SRV-3', name: 'Fire Sprinkler System', subName: 'Automated Wet & Deluge Networks', img: 'https://lh3.googleusercontent.com/aida/ALJJyrCOwdUeBbOp1G4B7kyrQ-S8rOCuoFT37FwzIjgBTNmXwqKp790LF3-qvotgc-OSrfduZhOFMwNLQJLLzrYvIbE4ndLMBy_Z-Zrsvgxc2OIMklkf2ONOREL1CZ6YvhGv_9AGfRxA2paqMsjHwa8BUwdQYpHGDJ8mhakeV4caYJYR9PDGGEtPwFx2P6u7eNLQXgqO1I4H0s2g23wn06J4hnrUwaM7wolVhewQw6KKo98QI96JctD5TwyL9rE', slug: '#sprinkler', active: true, desc: 'Thermal-activated automated water distribution networks for warehouses, malls, and offices.', points: ['Upright, pendent & ESFR warehouse heads', 'Alarm check valves & flow switch integration', 'Hydraulic calculation & zone isolation'] },
        { id: 'SRV-4', name: 'Fire Suppression System', subName: 'Clean Agent & Server Room Protection', img: 'https://lh3.googleusercontent.com/aida/ALJJyrCrQOaRHJzYpy4pPXzQVThbWdBq1sRFCT0jkaOONbgOgzWiuopWKRF5cRTk_IKtLbIs6rgPH_oZKKabDHG6kgmvAF41ZpjsKEcgT172BmbuhDhnp78WdCDswTg-ID_h1IJrWqdl0_YwLXsXe33wZjlm2wZ7oJbj1r78sARpgwY2mfWerHMHbdvDtCEFn1pJm2Q7Ks6p-vpJejho8E5bVNcXbK_JXJUSTDsCisIv4u2Vsjja2xHnzrwa9gSvtIk', slug: '#suppression', active: true, desc: 'Engineered gas and kitchen hood suppression for data centers, switchgear, and critical assets.', points: ['FM-200 / Novec 1230 clean agent flooding', 'CO2 & electrical panel tube suppression', 'Zero-residue discharge for IT & UPS rooms'] }
      ],
      team: [
        { id: 'TM-1', name: 'Vikram Deshmukh', role: 'Operations Lead', dept: 'Project Execution', phone: '+91 98204 51011', email: 'vikram@karmafireprotection.com', img: 'https://lh3.googleusercontent.com/aida/ALJJyrBp01NwGv-bIASB2qqymThvRV6ukD1IdlsTfAMoxn0ZptY4zGe1kvqHLWCJg1XWRuLAxiuiBdJWgrbFqDab25jeiExMkljuYSDssD8hcfgNJeIlyH8fUMpCvQ0fXTVZHm5CJMcfw4AzfGwQHd45vfclqwzr4aawclGvu5OWTsGgRshNxAWV5ir_Hm0OqGtSo6kO-uzr3MRCQEGnHMK8Olz0cdMyED9GHdYaG2DdmWiFGlfaBo0', active: true, bio: 'Coordinates site engineering, client handovers, and multi-site fire safety deployments.' },
        { id: 'TM-2', name: 'Rohan Kulkarni', role: 'Lead Survey Engineer', dept: 'Surveys & Audits', phone: '+91 98204 51022', email: 'rohan@karmafireprotection.com', img: 'https://lh3.googleusercontent.com/aida/ALJJyrDNJgECl8xMWQjPsKlfivLDDwq7ArHcySZfrMaDAsev-shq4RqtF02pIetX6z-kfSvofMspYxoTwpYlpDtcTdnshEneYkwGuCtVWmVURzA9l5_O00P9_Img4H9b7xmrpmkOVqQkGDaZOm70JS5PznH6lZ0S_09-5CEiousiH9V0uXMzKhl19hxtlTch_STIZpBhq1vAOvOIiAF5oWOfm3PuWWW8-UyTPcQY7-IiePg8NuQ3Dw', active: true, bio: 'Conducts building hazard assessments, hydraulic pressure checks, and audit reporting.' },
        { id: 'TM-3', name: 'Amitabh Verma', role: 'Senior Service Technician', dept: 'AMC & Maintenance', phone: '+91 98204 51033', email: 'amitabh@karmafireprotection.com', img: 'https://lh3.googleusercontent.com/aida/ALJJyrAB6L2LDp4V2EYlqxC791vaHgVeYJm5__aVh-PFuM8963bw6emCGRQ0hLNultr_6aw4aV5yDUTV9L6vzZkIItGrF5jd-avkEmMk65Ax7FtDCOQ868ePBtCmuIyk42JJW_9zHJCRFNS-zEopL24QJwEwJE2ha91H3TqW1USf_nxQsljMHw7f8r9OOBYvFF8Ife9XpOVJH2_6PffALTPo7QoVzEs-qTIw3_z90BZ2ohknyARTynBy', active: true, bio: 'Manages preventive maintenance schedules, pump testing, and breakdown resolution.' }
      ],
      social: {
        dockVisible: true,
        channels: [
          { id: 'whatsapp', label: 'WhatsApp', url: 'https://wa.me/912240189200', published: true },
          { id: 'facebook', label: 'Facebook', url: 'https://facebook.com/karmafireprotection', published: true },
          { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/karmafireprotection', published: true },
          { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/company/karma-fire-protection', published: false }
        ],
        phone: '+91 22 4018 9200',
        email: 'info@karmafireprotection.com',
        address: 'Turbhe / Navi Mumbai, Maharashtra 400703',
        coords: '19.0728° N, 73.0172° E',
        mapPublished: true
      },
      auditTrend: [
        { day: 'Mon', accepted: 38, essential: 14 },
        { day: 'Tue', accepted: 52, essential: 18 },
        { day: 'Wed', accepted: 46, essential: 12 },
        { day: 'Thu', accepted: 64, essential: 16 },
        { day: 'Fri', accepted: 71, essential: 19 },
        { day: 'Sat', accepted: 58, essential: 15 },
        { day: 'Sun', accepted: 84, essential: 21 }
      ],
      visitors: [
        { time: '2026-11-27 11:20', vid: 'v_98a1c4', cookieId: 'ck_8921af', page: '/contact', event: 'lead_form_submitted', consent: 'Accepted', device: 'Desktop · Chrome', referrer: 'google.com' },
        { time: '2026-11-27 11:14', vid: 'v_98a1c4', cookieId: 'ck_8921af', page: '/services#hydrant', event: 'service_view', consent: 'Accepted', device: 'Desktop · Chrome', referrer: 'google.com' },
        { time: '2026-11-27 11:05', vid: 'v_72b9e0', cookieId: 'ck_4410be', page: '/services#hydrant', event: 'service_view', consent: 'Essential Only', device: 'Mobile · Safari', referrer: 'direct' },
        { time: '2026-11-27 10:48', vid: 'v_51d3f2', cookieId: 'ck_7732cd', page: '/projects', event: 'review_modal_opened', consent: 'Accepted', device: 'Desktop · Edge', referrer: 'linkedin.com' },
        { time: '2026-11-27 10:15', vid: 'v_34f8a1', cookieId: 'ck_1194df', page: '/', event: 'whatsapp_dock_click', consent: 'Accepted', device: 'Mobile · Chrome', referrer: 'google.com' }
      ],
      editor: null
    };

    function badge(label) {
      const m = {
        'New': 'bg-info-container text-on-info-container',
        'Contacted': 'bg-success-container text-on-success-container',
        'Quoted': 'bg-warning-container text-on-warning-container',
        'Approved': 'bg-success-container text-on-success-container',
        'Accepted': 'bg-success-container text-on-success-container',
        'Pending': 'bg-warning-container text-on-warning-container',
        'Essential Only': 'bg-light-surface-container text-light-on-surface-variant',
        'Active': 'bg-success-container text-on-success-container',
        'Inactive': 'bg-light-surface-container-highest text-light-on-surface-variant'
      };
      return `<span class="inline-flex px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap ${m[label] || 'bg-light-surface-container text-light-on-surface-variant'}">${label}</span>`;
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      document.getElementById('toast-msg').textContent = msg;
      t.classList.remove('hidden');
      t.classList.add('flex');
      clearTimeout(window._tt);
      window._tt = setTimeout(() => { t.classList.add('hidden'); t.classList.remove('flex'); }, 2400);
    }

    function toggleAuth(signedIn) {
      if(!signedIn) sessionStorage.removeItem('karma_admin_preview');
      document.getElementById('login-view').classList.toggle('hidden', signedIn);
      document.getElementById('app-shell').classList.toggle('hidden', !signedIn);
    }

    function handleSignIn(e) {
      e.preventDefault();
      sessionStorage.setItem('karma_admin_preview','1'); toggleAuth(true); showToast('Local preview — not authenticated');
    }

    function selectTab(id) {
      location.href = id + '.html';
    }

    function renderSidebar() {
      document.getElementById('sidebar-nav').innerHTML = TABS.map(t => {
        const active = DATA.activeTab === t.id;
        return `<button type="button" onclick="selectTab('${t.id}')" class="w-full flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-DEFAULT font-label text-label-md transition-colors ${active ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface'}">
          <span class="material-symbols-outlined text-title-lg">${t.icon}</span>
          <span class="truncate">${t.label}</span>
        </button>`;
      }).join('');
    }

    function kpi(label, val, sub, icon, cls) {
      return `<article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex items-start justify-between gap-gutter-md h-full">
        <div>
          <span class="font-label text-label-md text-light-on-surface-variant">${label}</span>
          <p class="font-headline text-display-md text-light-on-surface tabular-nums mt-1">${val}</p>
          <span class="font-body text-body-sm text-light-on-surface-variant">${sub}</span>
        </div>
        <div class="w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${cls}">
          <span class="material-symbols-outlined text-headline-md">${icon}</span>
        </div>
      </article>`;
    }

    function renderView() {
      persist();
      const tab = TABS.find(t => t.id === DATA.activeTab);
      document.getElementById('page-title').textContent = tab.label;
      document.getElementById('page-subtitle').textContent = tab.sub;
      const root = document.getElementById('view-container');

      if (DATA.activeTab === 'overview') {
        const pendingRev = DATA.reviews.filter(r => r.status === 'Pending').length;
        const acceptedCookies = DATA.visitors.filter(v => v.consent === 'Accepted').length;
        const totalRev = DATA.reviews.length;
        const avgRev = totalRev ? (DATA.reviews.reduce((s, r) => s + Number(r.rating), 0) / totalRev).toFixed(1) : '0.0';
        const maxDay = Math.max(...DATA.auditTrend.map(d => d.accepted + d.essential));

        root.innerHTML = `
          <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch">
            ${kpi('Requests', DATA.enquiries.length, 'Submitted quote forms', 'inbox', 'bg-info-container text-on-info-container')}
            ${kpi('Pending Reviews', pendingRev, 'Awaiting moderation', 'reviews', 'bg-warning-container text-on-warning-container')}
            ${kpi('Cookie Consent', `${Math.round((acceptedCookies / DATA.visitors.length) * 100)}%`, `${acceptedCookies} of ${DATA.visitors.length} sessions`, 'cookie', 'bg-success-container text-on-success-container')}
            ${kpi('Active Team', DATA.team.length, `${DATA.services.length} published services`, 'groups', 'bg-purple-container text-on-purple-container')}
          </section>

          <section class="grid grid-cols-1 xl:grid-cols-2 gap-gutter-xl">
            <article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <div class="flex items-center justify-between">
                <div>
                  <h2 class="font-title text-title-lg text-light-on-surface">WEB Analytics Graph (7 Days)</h2>
                  <p class="font-body text-body-sm text-light-on-surface-variant">Accepted vs Essential Only cookie sessions</p>
                </div>
                <button type="button" onclick="selectTab('audit')" class="font-label text-label-sm text-light-primary hover:underline">Full Analytics →</button>
              </div>
              <svg viewBox="0 0 420 140" class="w-full h-36 overflow-visible" role="img" aria-label="Overview Web Analytics Graph">
                ${DATA.auditTrend.map((d, idx) => {
                  const x = 18 + idx * 56;
                  const accH = Math.round((d.accepted / maxDay) * 95);
                  const essH = Math.round((d.essential / maxDay) * 95);
                  const accY = 112 - accH;
                  const essY = accY - essH;
                  return `<g>
                    <rect x="${x}" y="${essY}" width="26" height="${essH}" rx="3" class="fill-current text-light-outline-variant" />
                    <rect x="${x}" y="${accY}" width="26" height="${accH}" rx="3" class="fill-current text-light-primary" />
                    <text x="${x + 13}" y="${essY - 5}" text-anchor="middle" class="fill-current text-light-on-surface font-mono text-[10px]">${d.accepted + d.essential}</text>
                    <text x="${x + 13}" y="130" text-anchor="middle" class="fill-current text-light-on-surface-variant font-label text-[11px]">${d.day}</text>
                  </g>`;
                }).join('')}
              </svg>
            </article>

            <article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-md">
              <div class="flex items-center justify-between">
                <div>
                  <h2 class="font-title text-title-lg text-light-on-surface">Reviews Rating Graph</h2>
                  <p class="font-body text-body-sm text-light-on-surface-variant">${avgRev} ★ average across ${totalRev} client reviews</p>
                </div>
                <button type="button" onclick="selectTab('reviews')" class="font-label text-label-sm text-light-primary hover:underline">Review Store →</button>
              </div>
              <div class="flex flex-col gap-gutter-xs">
                ${[5, 4, 3, 2, 1].map(star => {
                  const cnt = DATA.reviews.filter(r => Number(r.rating) === star).length;
                  const pct = totalRev ? Math.round((cnt / totalRev) * 100) : 0;
                  return `<div class="flex items-center gap-gutter-md font-body text-body-sm">
                    <span class="w-10 font-mono text-mono-sm">${star} ★</span>
                    <div class="flex-1 h-2.5 rounded-full bg-light-surface-container-highest overflow-hidden"><div class="h-full bg-light-primary" style="width: ${pct}%"></div></div>
                    <span class="w-14 text-right font-mono text-mono-sm text-light-on-surface-variant tabular-nums">${cnt} (${pct}%)</span>
                  </div>`;
                }).join('')}
              </div>
            </article>
          </section>

          <section class="grid grid-cols-1 xl:grid-cols-2 gap-gutter-xl">
            <article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <div class="flex items-center justify-between"><h2 class="font-title text-title-lg">Latest Requests</h2><button type="button" onclick="selectTab('enquiries')" class="font-label text-label-sm text-light-primary hover:underline">Manage →</button></div>
              ${DATA.enquiries.map(e => `<div class="flex items-center justify-between gap-gutter-sm p-gutter-md rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant"><div><p class="font-label text-label-md">${e.company} · ${e.name}</p><p class="font-body text-body-sm text-light-on-surface-variant">${e.service} · ${e.location}</p></div>${badge(e.status)}</div>`).join('')}
            </article>
            <article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <div class="flex items-center justify-between"><h2 class="font-title text-title-lg">Latest Reviews</h2><button type="button" onclick="selectTab('reviews')" class="font-label text-label-sm text-light-primary hover:underline">All Reviews →</button></div>
              ${DATA.reviews.map(r => `<div class="flex items-center justify-between gap-gutter-sm p-gutter-md rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant"><div class="min-w-0"><p class="font-label text-label-md truncate">${r.reviewer} · ${r.company} (${r.rating}★)</p><p class="font-body text-body-sm text-light-on-surface-variant truncate">${r.text}</p></div>${badge(r.status)}</div>`).join('')}
            </article>
          </section>`;
        return;
      }

      if (DATA.activeTab === 'enquiries') {
        const list = DATA.enqFilter === 'All' ? DATA.enquiries : DATA.enquiries.filter(e => e.status === DATA.enqFilter);
        const totalReq = DATA.enquiries.length;
        const newCount = DATA.enquiries.filter(e => e.status === 'New').length;
        const contactedCount = DATA.enquiries.filter(e => e.status === 'Contacted').length;
        const quotedCount = DATA.enquiries.filter(e => e.status === 'Quoted').length;
        const reqTrend = [
          { day: 'Mon', val: 4 }, { day: 'Tue', val: 7 }, { day: 'Wed', val: 5 },
          { day: 'Thu', val: 9 }, { day: 'Fri', val: 6 }, { day: 'Sat', val: 8 }, { day: 'Sun', val: 11 }
        ];
        const maxReq = Math.max(...reqTrend.map(d => d.val));

        root.innerHTML = `
          <section class="grid grid-cols-1 xl:grid-cols-3 gap-gutter-xl">
            <article class="xl:col-span-2 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <div class="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div>
                  <h2 class="font-title text-title-lg text-light-on-surface">Request Volume Analytics (7 Days)</h2>
                  <p class="font-body text-body-sm text-light-on-surface-variant">Daily quote &amp; site survey requests received from the public website.</p>
                </div>
                <span class="font-headline text-headline-md text-light-primary tabular-nums">${reqTrend.reduce((s, d) => s + d.val, 0)} Total</span>
              </div>
              <svg viewBox="0 0 560 170" class="w-full h-40 overflow-visible" role="img" aria-label="7-Day Request Volume Analytics">
                ${[0, 0.5, 1].map(r => {
                  const y = 135 - r * 105;
                  return `<line x1="32" y1="${y}" x2="548" y2="${y}" stroke="currentColor" class="text-light-outline-variant" stroke-dasharray="3 3" stroke-width="1" />
                          <text x="24" y="${y + 4}" text-anchor="end" class="fill-current text-light-on-surface-variant font-mono text-[11px]">${Math.round(maxReq * r)}</text>`;
                }).join('')}
                ${reqTrend.map((d, idx) => {
                  const x = 56 + idx * 72;
                  const h = Math.round((d.val / maxReq) * 105);
                  const y = 135 - h;
                  return `<g>
                    <rect x="${x}" y="${y}" width="32" height="${h}" rx="4" class="fill-current text-light-primary" />
                    <text x="${x + 16}" y="${y - 6}" text-anchor="middle" class="fill-current text-light-on-surface font-mono text-[11px]">${d.val}</text>
                    <text x="${x + 16}" y="156" text-anchor="middle" class="fill-current text-light-on-surface-variant font-label text-[12px]">${d.day}</text>
                  </g>`;
                }).join('')}
              </svg>
            </article>

            <article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-md">
              <div>
                <h2 class="font-title text-title-lg text-light-on-surface">Request Pipeline</h2>
                <p class="font-body text-body-sm text-light-on-surface-variant mt-1">${totalReq} active requests across stages.</p>
                <div class="flex flex-col gap-gutter-sm mt-gutter-lg">
                  ${[
                    { label: 'New', count: newCount, cls: 'bg-info' },
                    { label: 'Contacted', count: contactedCount, cls: 'bg-success' },
                    { label: 'Quoted', count: quotedCount, cls: 'bg-warning' }
                  ].map(st => {
                    const pct = totalReq ? Math.round((st.count / totalReq) * 100) : 0;
                    return `<div>
                      <div class="flex justify-between font-label text-label-sm mb-1"><span>${st.label}</span><span class="tabular-nums">${st.count} (${pct}%)</span></div>
                      <div class="w-full h-2 rounded-full bg-light-surface-container-highest overflow-hidden"><div class="h-full ${st.cls}" style="width: ${pct}%"></div></div>
                    </div>`;
                  }).join('')}
                </div>
              </div>
              <div class="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between font-body text-body-sm">
                <span class="text-light-on-surface-variant">Top Requested</span>
                <span class="font-label text-label-md text-light-on-surface">Fire Hydrant System</span>
              </div>
            </article>
          </section>

          <div class="flex items-center gap-gutter-sm flex-wrap">
            ${['All', ...DATA.settings.requestStatuses].map(s => `<button type="button" onclick="DATA.enqFilter='${s}'; renderView();" class="px-gutter-md py-gutter-xs rounded-DEFAULT font-label text-label-sm border ${DATA.enqFilter === s ? 'bg-light-primary text-light-on-primary border-light-primary' : 'bg-light-surface-container-lowest border-light-outline-variant'}">${s}</button>`).join('')}
          </div>
          <div class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-sm overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead><tr class="bg-light-surface-container-low border-b border-light-outline-variant font-label text-label-sm text-light-on-surface-variant uppercase"><th class="px-gutter-lg py-gutter-md">Ref</th><th class="px-gutter-lg py-gutter-md">Contact</th><th class="px-gutter-lg py-gutter-md">Service &amp; Site</th><th class="px-gutter-lg py-gutter-md">Admin Notes</th><th class="px-gutter-lg py-gutter-md">Status</th><th class="px-gutter-lg py-gutter-md">Actions</th></tr></thead>
              <tbody class="divide-y divide-light-outline-variant font-body text-body-md">
                ${list.map((e) => {
                  const idx = DATA.enquiries.indexOf(e);
                  return `<tr class="hover:bg-light-surface-container-low/60">
                    <td class="px-gutter-lg py-gutter-md font-mono text-mono-sm text-info"><button type="button" onclick="openRequestDetail(${idx})" class="hover:underline font-medium">${e.id}</button></td>
                    <td class="px-gutter-lg py-gutter-md"><button type="button" onclick="openRequestDetail(${idx})" class="text-left hover:underline font-medium">${e.name}</button><div class="text-body-sm text-light-on-surface-variant font-mono">${e.phone}</div></td>
                    <td class="px-gutter-lg py-gutter-md"><div>${e.service}</div><div class="text-body-sm text-light-on-surface-variant">${e.company} · ${e.location}</div></td>
                    <td class="px-gutter-lg py-gutter-md text-body-sm text-light-on-surface-variant max-w-xs">${e.notes || 'No notes yet'}</td>
                    <td class="px-gutter-lg py-gutter-md"><select onchange="DATA.enquiries[${idx}].status=this.value; renderView(); showToast('Updated ${e.id}');" class="rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-label text-label-sm py-gutter-xs">${DATA.settings.requestStatuses.map(st => `<option ${e.status===st?'selected':''}>${st}</option>`).join('')}</select></td>
                    <td class="px-gutter-lg py-gutter-md"><button type="button" onclick="openRequestDetail(${idx})" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container whitespace-nowrap">View &amp; Call</button></td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>`;
        return;
      }

      if (DATA.activeTab === 'reviews') {
        const total = DATA.reviews.length;
        const avg = total ? (DATA.reviews.reduce((s, r) => s + Number(r.rating), 0) / total).toFixed(1) : '0.0';
        const approvedCount = DATA.reviews.filter(r => r.status === 'Approved').length;
        const repliedCount = DATA.reviews.filter(r => r.reply && r.reply.trim()).length;

        root.innerHTML = `
          <section class="grid grid-cols-1 xl:grid-cols-3 gap-gutter-xl">
            <article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-md">
              <div>
                <span class="font-label text-label-sm text-light-on-surface-variant uppercase">Review Score</span>
                <div class="flex items-baseline gap-gutter-sm mt-1">
                  <span class="font-headline text-display-md text-light-on-surface tabular-nums">${avg}</span>
                  <span class="font-title text-title-lg text-warning">★</span>
                  <span class="font-body text-body-sm text-light-on-surface-variant">out of 5.0</span>
                </div>
                <p class="font-body text-body-sm text-light-on-surface-variant mt-1">${total} total reviews · ${approvedCount} live on website</p>
              </div>
              <div class="grid grid-cols-2 gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
                <div><span class="font-label text-label-sm text-light-on-surface-variant">Published</span><p class="font-title text-title-md tabular-nums">${approvedCount}/${total}</p></div>
                <div><span class="font-label text-label-sm text-light-on-surface-variant">Replied</span><p class="font-title text-title-md tabular-nums">${repliedCount}/${total}</p></div>
              </div>
            </article>

            <article class="xl:col-span-2 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-md">
              <div class="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div>
                  <h2 class="font-title text-title-lg text-light-on-surface">Review Store &amp; Rating Breakdown</h2>
                  <p class="font-body text-body-sm text-light-on-surface-variant">Distribution of client ratings across published &amp; pending reviews.</p>
                </div>
                <button type="button" onclick="openEditor('review', -1)" class="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95">
                  <span class="material-symbols-outlined text-title-md">add</span>
                  <span>Write Review</span>
                </button>
              </div>
              <div class="flex flex-col gap-gutter-xs">
                ${[5, 4, 3, 2, 1].map(star => {
                  const cnt = DATA.reviews.filter(r => Number(r.rating) === star).length;
                  const pct = total ? Math.round((cnt / total) * 100) : 0;
                  return `<div class="flex items-center gap-gutter-md font-body text-body-sm">
                    <span class="w-10 font-mono text-mono-sm text-light-on-surface">${star} ★</span>
                    <div class="flex-1 h-2.5 rounded-full bg-light-surface-container-highest overflow-hidden"><div class="h-full bg-light-primary" style="width: ${pct}%"></div></div>
                    <span class="w-16 text-right font-mono text-mono-sm text-light-on-surface-variant tabular-nums">${cnt} (${pct}%)</span>
                  </div>`;
                }).join('')}
              </div>
            </article>
          </section>

          <div class="flex items-center gap-gutter-sm flex-wrap">
            ${['All', 'Approved', 'Pending'].map(st => `<button type="button" onclick="DATA.reviewFilter='${st}'; renderView();" class="px-gutter-md py-gutter-xs rounded-DEFAULT font-label text-label-sm border ${DATA.reviewFilter === st ? 'bg-light-primary text-light-on-primary border-light-primary' : 'bg-light-surface-container-lowest border-light-outline-variant'}">${st}</button>`).join('')}
          </div>

          <div class="grid grid-cols-1 gap-gutter-lg">
            ${(DATA.reviewFilter === 'All' ? DATA.reviews : DATA.reviews.filter(r => r.status === DATA.reviewFilter)).map((r) => {
              const i = DATA.reviews.indexOf(r);
              return `
              <article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
                <div class="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div><span class="font-title text-title-md">${r.reviewer}</span> <span class="font-body text-body-sm text-light-on-surface-variant">· ${r.company} (${r.rating}★)</span></div>
                  <div class="flex flex-wrap items-center gap-gutter-xs">
                    ${badge(r.status)}
                    <button type="button" onclick="DATA.reviews[${i}].status='${r.status === 'Approved' ? 'Pending' : 'Approved'}'; renderView(); showToast('Updated review status');" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">${r.status === 'Approved' ? 'Set Inactive' : 'Set Active'}</button>
                    <button type="button" onclick="openEditor('review', ${i}, true)" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Preview</button>
                    <button type="button" onclick="openEditor('review', ${i}, false)" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Edit</button>
                    <button type="button" onclick="removeItem('reviews', ${i})" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border border-light-outline-variant font-label text-label-sm text-light-error hover:bg-light-error-container">Remove</button>
                  </div>
                </div>
                <p class="font-body text-body-md text-light-on-surface">${r.text}</p>
                <div class="flex flex-col gap-gutter-xs">
                  <label class="font-label text-label-sm text-light-on-surface-variant">Official Admin Reply</label>
                  <div class="flex gap-gutter-sm">
                    <input id="reply-${i}" type="text" value="${r.reply}" placeholder="Write an official response..." class="flex-1 rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-md" />
                    <button type="button" onclick="DATA.reviews[${i}].reply=document.getElementById('reply-${i}').value; showToast('Saved reply to ${r.id}');" class="px-gutter-lg py-gutter-xs rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-sm">Save Reply</button>
                  </div>
                </div>
              </article>`;
            }).join('')}
          </div>`;
        return;
      }

      if (DATA.activeTab === 'services') {
        root.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-gutter-md">
            <p class="font-body text-body-md text-light-on-surface-variant">${DATA.services.filter(s => s.active).length} active on public website · ${DATA.services.length} total</p>
            <button type="button" onclick="openEditor('service', -1)" class="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95">
              <span class="material-symbols-outlined text-title-md">add</span>
              <span>Add Service / Product</span>
            </button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            ${DATA.services.map((s, i) => `<article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden shadow-sm flex flex-col ${s.active ? '' : 'opacity-75'}">
              <img src="${s.img}" alt="${s.name}" class="w-full h-44 object-cover" />
              <div class="p-gutter-xl flex flex-col gap-gutter-sm flex-1">
                <div class="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <span class="font-label text-label-sm text-light-error">${s.subName || 'Fire Protection Service'}</span>
                    <h3 class="font-title text-title-lg text-light-on-surface">${s.name}</h3>
                  </div>
                  ${badge(s.active ? 'Active' : 'Inactive')}
                </div>
                <p class="font-body text-body-sm text-light-on-surface-variant">${s.desc}</p>
                <ul class="flex flex-col gap-gutter-xs text-body-sm text-light-on-surface list-disc pl-5 mt-1">
                  ${(s.points || []).map(pt => `<li>${pt}</li>`).join('')}
                </ul>
                <div class="mt-auto pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                  <button type="button" onclick="toggleItemActive('services', ${i})" class="px-gutter-md py-gutter-xs rounded-DEFAULT border font-label text-label-sm ${s.active ? 'border-light-outline-variant text-light-on-surface hover:bg-light-surface-container' : 'border-success bg-success-container text-on-success-container'}">${s.active ? 'Set Inactive' : 'Set Active'}</button>
                  <div class="flex items-center gap-gutter-xs">
                    <button type="button" onclick="openEditor('service', ${i}, true)" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Preview</button>
                    <button type="button" onclick="openEditor('service', ${i}, false)" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Edit</button>
                    <button type="button" onclick="removeItem('services', ${i})" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border border-light-outline-variant font-label text-label-sm text-light-error hover:bg-light-error-container">Remove</button>
                  </div>
                </div>
              </div>
            </article>`).join('')}
          </div>`;
        return;
      }

      if (DATA.activeTab === 'team') {
        root.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-gutter-md">
            <p class="font-body text-body-md text-light-on-surface-variant">${DATA.team.filter(t => t.active).length} active on public About page · ${DATA.team.length} total</p>
            <button type="button" onclick="openEditor('team', -1)" class="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95">
              <span class="material-symbols-outlined text-title-md">add</span>
              <span>Add Team Member</span>
            </button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            ${DATA.team.map((t, i) => `<article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden shadow-sm flex flex-col ${t.active ? '' : 'opacity-75'}">
              <img src="${t.img}" alt="${t.name}" class="w-full h-48 object-cover object-top" />
              <div class="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <div class="flex items-start justify-between gap-gutter-xs">
                  <div>
                    <span class="font-label text-label-sm text-light-error">${t.dept}</span>
                    <h3 class="font-title text-title-md text-light-on-surface">${t.name}</h3>
                    <p class="font-body text-body-sm text-light-on-surface-variant">${t.role}</p>
                  </div>
                  ${badge(t.active ? 'Active' : 'Inactive')}
                </div>
                <p class="font-mono text-mono-sm text-light-on-surface-variant mt-1">${t.phone || ''} · ${t.email || ''}</p>
                <p class="font-body text-body-sm text-light-on-surface-variant line-clamp-2">${t.bio || ''}</p>
                <div class="mt-auto pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-xs">
                  <button type="button" onclick="toggleItemActive('team', ${i})" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border font-label text-label-sm ${t.active ? 'border-light-outline-variant text-light-on-surface hover:bg-light-surface-container' : 'border-success bg-success-container text-on-success-container'}">${t.active ? 'Set Inactive' : 'Set Active'}</button>
                  <div class="flex items-center gap-gutter-xs">
                    <button type="button" onclick="openEditor('team', ${i}, true)" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Preview</button>
                    <button type="button" onclick="openEditor('team', ${i}, false)" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Edit</button>
                    <button type="button" onclick="removeItem('team', ${i})" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border border-light-outline-variant font-label text-label-sm text-light-error hover:bg-light-error-container">Remove</button>
                  </div>
                </div>
              </div>
            </article>`).join('')}
          </div>`;
        return;
      }


      if (DATA.activeTab === 'audit') {
        const q = DATA.cookieSearch.trim().toLowerCase();
        const list = DATA.visitors.filter(v => {
          const matchConsent = DATA.cookieFilter === 'All' || v.consent === DATA.cookieFilter;
          const matchCookie = !q || v.cookieId.toLowerCase().includes(q) || v.vid.toLowerCase().includes(q);
          return matchConsent && matchCookie;
        });
        const totalAccepted = DATA.auditTrend.reduce((s, d) => s + d.accepted, 0);
        const totalEssential = DATA.auditTrend.reduce((s, d) => s + d.essential, 0);
        const totalSessions = totalAccepted + totalEssential;
        const acceptPct = Math.round((totalAccepted / totalSessions) * 100);
        const maxDay = Math.max(...DATA.auditTrend.map(d => d.accepted + d.essential));

        root.innerHTML = `
          <section class="grid grid-cols-1 xl:grid-cols-3 gap-gutter-xl">
            <article class="xl:col-span-2 bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
              <div class="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div>
                  <h2 class="font-title text-title-lg text-light-on-surface">7-Day Visitor &amp; Cookie Consent Analytics</h2>
                  <p class="font-body text-body-sm text-light-on-surface-variant">Daily public sessions grouped by browser cookie consent status.</p>
                </div>
                <div class="flex items-center gap-gutter-md font-label text-label-sm">
                  <span class="inline-flex items-center gap-gutter-xs"><span class="w-2.5 h-2.5 rounded-sm bg-light-primary inline-block"></span>Accepted (${totalAccepted})</span>
                  <span class="inline-flex items-center gap-gutter-xs"><span class="w-2.5 h-2.5 rounded-sm bg-light-outline-variant inline-block"></span>Essential Only (${totalEssential})</span>
                </div>
              </div>
              <div class="w-full pt-gutter-sm">
                <svg viewBox="0 0 560 190" class="w-full h-48 overflow-visible" role="img" aria-label="7-Day Visitor and Cookie Consent Analytics Chart">
                  ${[0, 0.5, 1].map(ratio => {
                    const y = 150 - ratio * 120;
                    const val = Math.round(maxDay * ratio);
                    return `<line x1="36" y1="${y}" x2="548" y2="${y}" stroke="currentColor" class="text-light-outline-variant" stroke-dasharray="3 3" stroke-width="1" />
                            <text x="28" y="${y + 4}" text-anchor="end" class="fill-current text-light-on-surface-variant font-mono text-[11px]">${val}</text>`;
                  }).join('')}
                  ${DATA.auditTrend.map((d, idx) => {
                    const x = 56 + idx * 72;
                    const accH = Math.round((d.accepted / maxDay) * 120);
                    const essH = Math.round((d.essential / maxDay) * 120);
                    const accY = 150 - accH;
                    const essY = accY - essH;
                    return `<g>
                      <rect x="${x}" y="${essY}" width="32" height="${essH}" rx="4" class="fill-current text-light-outline-variant" />
                      <rect x="${x}" y="${accY}" width="32" height="${accH}" rx="4" class="fill-current text-light-primary" />
                      <text x="${x + 16}" y="${essY - 6}" text-anchor="middle" class="fill-current text-light-on-surface font-mono text-[11px]">${d.accepted + d.essential}</text>
                      <text x="${x + 16}" y="172" text-anchor="middle" class="fill-current text-light-on-surface-variant font-label text-[12px]">${d.day}</text>
                    </g>`;
                  }).join('')}
                </svg>
              </div>
            </article>

            <article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-lg">
              <div>
                <h2 class="font-title text-title-lg text-light-on-surface">Cookie Consent &amp; Top Pages</h2>
                <p class="font-body text-body-sm text-light-on-surface-variant mt-1">Weekly consent opt-in rate across ${totalSessions} tracked sessions.</p>
                <div class="mt-gutter-lg flex items-baseline justify-between">
                  <span class="font-headline text-display-md text-light-on-surface tabular-nums">${acceptPct}%</span>
                  <span class="font-label text-label-sm text-success">Accepted Cookies</span>
                </div>
                <div class="w-full h-2.5 rounded-full bg-light-surface-container-highest overflow-hidden mt-gutter-sm flex">
                  <div class="h-full bg-light-primary" style="width: ${acceptPct}%"></div>
                </div>
              </div>
              <div class="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md">
                <span class="font-label text-label-sm text-light-on-surface-variant uppercase">Most Visited Pages</span>
                ${[
                  { p: '/services#hydrant', c: '184 views' },
                  { p: '/contact', c: '142 views' },
                  { p: '/projects', c: '116 views' },
                  { p: '/', c: '86 views' }
                ].map(item => `<div class="flex items-center justify-between font-body text-body-sm"><span class="font-mono text-mono-sm text-light-on-surface">${item.p}</span><span class="text-light-on-surface-variant tabular-nums">${item.c}</span></div>`).join('')}
              </div>
            </article>
          </section>

          <div class="flex flex-wrap items-center justify-between gap-gutter-md">
            <div class="flex items-center gap-gutter-sm flex-wrap">
              ${['All', 'Accepted', 'Essential Only'].map(c => `<button type="button" onclick="DATA.cookieFilter='${c}'; renderView();" class="px-gutter-md py-gutter-xs rounded-DEFAULT font-label text-label-sm border ${DATA.cookieFilter === c ? 'bg-light-primary text-light-on-primary border-light-primary' : 'bg-light-surface-container-lowest border-light-outline-variant'}">Cookie: ${c}</button>`).join('')}
            </div>
            <div class="flex items-center gap-gutter-sm">
              <input type="search" value="${DATA.cookieSearch}" oninput="DATA.cookieSearch=this.value; renderView();" placeholder="Filter by Cookie ID (e.g. ck_8921af)..." class="w-64 rounded-DEFAULT border-light-outline-variant bg-light-surface-container-lowest font-mono text-mono-sm py-gutter-xs" />
              ${DATA.cookieSearch ? `<button type="button" onclick="DATA.cookieSearch=''; renderView();" class="px-gutter-sm py-gutter-xs rounded-DEFAULT border border-light-outline-variant font-label text-label-sm">Clear</button>` : ''}
            </div>
          </div>

          <div class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-sm overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead><tr class="bg-light-surface-container-low border-b border-light-outline-variant font-label text-label-sm text-light-on-surface-variant uppercase"><th class="px-gutter-lg py-gutter-md">Timestamp</th><th class="px-gutter-lg py-gutter-md">Cookie ID</th><th class="px-gutter-lg py-gutter-md">Visitor ID</th><th class="px-gutter-lg py-gutter-md">Page</th><th class="px-gutter-lg py-gutter-md">Event</th><th class="px-gutter-lg py-gutter-md">Cookie Consent</th><th class="px-gutter-lg py-gutter-md">Device</th><th class="px-gutter-lg py-gutter-md">Referrer</th></tr></thead>
              <tbody class="divide-y divide-light-outline-variant font-body text-body-md">
                ${list.map(v => `<tr><td class="px-gutter-lg py-gutter-md font-mono text-mono-sm tabular-nums">${v.time}</td><td class="px-gutter-lg py-gutter-md"><button type="button" onclick="DATA.cookieSearch='${v.cookieId}'; renderView();" title="Trace all events for ${v.cookieId}" class="px-gutter-sm py-gutter-xs rounded-DEFAULT bg-light-surface-container font-mono text-mono-sm text-light-primary hover:underline">${v.cookieId}</button></td><td class="px-gutter-lg py-gutter-md font-mono text-mono-sm">${v.vid}</td><td class="px-gutter-lg py-gutter-md font-mono text-mono-sm">${v.page}</td><td class="px-gutter-lg py-gutter-md font-medium">${v.event}</td><td class="px-gutter-lg py-gutter-md">${badge(v.consent)}</td><td class="px-gutter-lg py-gutter-md text-body-sm">${v.device}</td><td class="px-gutter-lg py-gutter-md font-mono text-mono-sm">${v.referrer}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>`;
        return;
      }

      if (DATA.activeTab === 'settings') {
        const pubCount = DATA.social.channels.filter(c => c.published).length;
        root.innerHTML = `
          <section class="grid grid-cols-1 xl:grid-cols-2 gap-gutter-xl">
            <article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <div>
                <h2 class="font-title text-title-lg text-light-on-surface">Request Status Options</h2>
                <p class="font-body text-body-sm text-light-on-surface-variant">Customize the status dropdown &amp; filter pills shown in the Request tab.</p>
              </div>
              <div class="flex flex-wrap gap-gutter-sm">
                ${DATA.settings.requestStatuses.map((st, idx) => `<span class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container font-label text-label-sm border border-light-outline-variant"><span>${st}</span>${DATA.settings.requestStatuses.length > 1 ? `<button type="button" onclick="removeSettingOption('requestStatuses', ${idx})" class="text-light-error hover:opacity-75">×</button>` : ''}</span>`).join('')}
              </div>
              <form onsubmit="addSettingOption(event, 'requestStatuses', 'new-req-status')" class="flex gap-gutter-sm">
                <input id="new-req-status" required type="text" placeholder="Add new status (e.g. Follow Up)..." class="flex-1 rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-sm" />
                <button type="submit" class="px-gutter-lg py-gutter-xs rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-sm">+ Add Status</button>
              </form>
            </article>

            <article class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <div>
                <h2 class="font-title text-title-lg text-light-on-surface">Team Departments</h2>
                <p class="font-body text-body-sm text-light-on-surface-variant">Manage department options used in Team Members &amp; About page profiles.</p>
              </div>
              <div class="flex flex-wrap gap-gutter-sm">
                ${DATA.settings.departments.map((dp, idx) => `<span class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container font-label text-label-sm border border-light-outline-variant"><span>${dp}</span>${DATA.settings.departments.length > 1 ? `<button type="button" onclick="removeSettingOption('departments', ${idx})" class="text-light-error hover:opacity-75">×</button>` : ''}</span>`).join('')}
              </div>
              <form onsubmit="addSettingOption(event, 'departments', 'new-dept-opt')" class="flex gap-gutter-sm">
                <input id="new-dept-opt" required type="text" placeholder="Add department (e.g. Engineering)..." class="flex-1 rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-sm" />
                <button type="submit" class="px-gutter-lg py-gutter-xs rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-sm">+ Add Dept</button>
              </form>
            </article>
          </section>

          <section class="bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
            <div class="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
              <div>
                <h2 class="font-title text-title-lg text-light-on-surface">Social &amp; Contact Settings</h2>
                <p class="font-body text-body-sm text-light-on-surface-variant">Edit social links &amp; office contact details, and choose what is published or hidden on the public website (${pubCount}/${DATA.social.channels.length} channels live).</p>
              </div>
              <div class="flex items-center gap-gutter-sm">
                <button type="button" onclick="DATA.social.dockVisible = !DATA.social.dockVisible; renderView(); showToast(DATA.social.dockVisible ? 'Social dock published on website' : 'Social dock hidden from website');" class="px-gutter-md py-gutter-xs rounded-DEFAULT border font-label text-label-sm ${DATA.social.dockVisible ? 'border-success bg-success-container text-on-success-container' : 'border-light-outline-variant bg-light-surface-container text-light-on-surface-variant'}">
                  ${DATA.social.dockVisible ? 'Website Dock: Published' : 'Website Dock: Hidden'}
                </button>
                <button type="button" onclick="DATA.social.mapPublished = !DATA.social.mapPublished; renderView(); showToast(DATA.social.mapPublished ? 'Map widget published on website' : 'Map widget hidden on website');" class="px-gutter-md py-gutter-xs rounded-DEFAULT border font-label text-label-sm ${DATA.social.mapPublished ? 'border-success bg-success-container text-on-success-container' : 'border-light-outline-variant bg-light-surface-container text-light-on-surface-variant'}">
                  ${DATA.social.mapPublished ? 'Office Map: Published' : 'Office Map: Hidden'}
                </button>
              </div>
            </div>

            <form onsubmit="saveSocialSettings(event)" class="flex flex-col gap-gutter-lg">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                ${DATA.social.channels.map((ch, idx) => `
                  <div class="p-gutter-md rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-xs ${ch.published ? '' : 'opacity-70'}">
                    <div class="flex items-center justify-between gap-gutter-sm">
                      <label for="soc-url-${idx}" class="font-label text-label-md text-light-on-surface">${ch.label} URL</label>
                      <button type="button" onclick="DATA.social.channels[${idx}].published = !DATA.social.channels[${idx}].published; renderView(); showToast('${ch.label} ' + (DATA.social.channels[${idx}].published ? 'published on website' : 'hidden from website'));" class="px-gutter-sm py-gutter-xs rounded-full border font-label text-label-sm ${ch.published ? 'border-success bg-success-container text-on-success-container' : 'border-light-outline-variant bg-light-surface-container text-light-on-surface-variant'}">
                        ${ch.published ? 'Published' : 'Hidden'}
                      </button>
                    </div>
                    <input id="soc-url-${idx}" type="url" value="${ch.url}" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-lowest font-mono text-mono-sm" />
                  </div>
                `).join('')}
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                <div>
                  <label for="soc-phone" class="font-label text-label-md block mb-1">Office Phone</label>
                  <input id="soc-phone" type="text" value="${DATA.social.phone}" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-mono text-mono-sm" />
                </div>
                <div>
                  <label for="soc-email" class="font-label text-label-md block mb-1">Support Email</label>
                  <input id="soc-email" type="email" value="${DATA.social.email}" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-mono text-mono-sm" />
                </div>
                <div>
                  <label for="soc-address" class="font-label text-label-md block mb-1">Office Address</label>
                  <input id="soc-address" type="text" value="${DATA.social.address}" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-sm" />
                </div>
                <div>
                  <label for="soc-coords" class="font-label text-label-md block mb-1">Google Maps Coordinates</label>
                  <input id="soc-coords" type="text" value="${DATA.social.coords}" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-mono text-mono-sm" />
                </div>
              </div>

              <div class="flex items-center justify-between flex-wrap gap-gutter-sm">
                <span class="font-body text-body-sm text-light-on-surface-variant">Changes apply to the website footer, contact page &amp; floating social dock.</span>
                <button type="submit" class="px-gutter-xl py-gutter-sm rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-md">Save &amp; Update Website</button>
              </div>
            </form>
          </section>`;
      }
    }

    function saveSocialSettings(e) {
      e.preventDefault();
      DATA.social.channels.forEach((ch, idx) => {
        const el = document.getElementById(`soc-url-${idx}`);
        if (el) ch.url = el.value.trim();
      });
      DATA.social.phone = document.getElementById('soc-phone').value.trim();
      DATA.social.email = document.getElementById('soc-email').value.trim();
      DATA.social.address = document.getElementById('soc-address').value.trim();
      DATA.social.coords = document.getElementById('soc-coords').value.trim();
      renderView();
      showToast('Social & Contact settings saved to website');
    }

    function addSettingOption(e, key, inputId) {
      e.preventDefault();
      const val = document.getElementById(inputId).value.trim();
      if (val && !DATA.settings[key].includes(val)) {
        DATA.settings[key].push(val);
        renderView();
        showToast(`Added "${val}" to Settings`);
      }
    }

    function removeSettingOption(key, index) {
      const removed = DATA.settings[key].splice(index, 1)[0];
      renderView();
      showToast(`Removed "${removed}"`);
    }

    function openRequestDetail(index) {
      const e = DATA.enquiries[index];
      const m = document.getElementById('cms-modal');
      m.classList.remove('hidden');
      const waNum = e.phone.replace(/\D/g, '');
      m.innerHTML = `
        <div class="w-full max-w-xl bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-xl overflow-hidden flex flex-col">
          <div class="px-gutter-xl py-gutter-md bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between">
            <div>
              <span class="font-mono text-mono-sm text-info">${e.id} · ${e.date}</span>
              <h2 class="font-headline text-headline-md text-light-on-surface">${e.name} — ${e.company}</h2>
            </div>
            <button type="button" onclick="closeEditor()" class="p-gutter-xs rounded-DEFAULT hover:bg-light-surface-container"><span class="material-symbols-outlined">close</span></button>
          </div>
          <div class="p-gutter-xl flex flex-col gap-gutter-md">
            <div class="grid grid-cols-2 gap-gutter-md text-body-sm bg-light-surface-container-low p-gutter-md rounded-DEFAULT border border-light-outline-variant">
              <div><span class="font-label text-label-sm text-light-on-surface-variant block">Service Requested</span><span class="font-medium">${e.service}</span></div>
              <div><span class="font-label text-label-sm text-light-on-surface-variant block">Building &amp; Location</span><span>${e.building} · ${e.location}</span></div>
              <div><span class="font-label text-label-sm text-light-on-surface-variant block">Phone</span><span class="font-mono text-mono-sm">${e.phone}</span></div>
              <div><span class="font-label text-label-sm text-light-on-surface-variant block">Email</span><span class="font-mono text-mono-sm">${e.email}</span></div>
            </div>
            <div>
              <span class="font-label text-label-sm text-light-on-surface-variant block mb-1">Client Message</span>
              <p class="font-body text-body-md p-gutter-md rounded-DEFAULT bg-light-surface-container-low border border-light-outline-variant">${e.msg}</p>
            </div>
            <div class="flex flex-wrap gap-gutter-sm">
              <a href="tel:${e.phone.replace(/\s+/g, '')}" onclick="showToast('Dialing ${e.phone}...')" class="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-md">
                <span class="material-symbols-outlined text-title-md">call</span>
                <span>Call Now</span>
              </a>
              <a href="https://wa.me/${waNum}" target="_blank" rel="noopener" class="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-DEFAULT bg-success-container text-on-success-container font-label text-label-md">
                <span class="material-symbols-outlined text-title-md">chat</span>
                <span>WhatsApp</span>
              </a>
              <a href="mailto:${e.email}" class="inline-flex items-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-DEFAULT border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container">
                <span class="material-symbols-outlined text-title-md">mail</span>
                <span>Send Email</span>
              </a>
            </div>
            <div class="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-xs">
              <label for="req-note-input" class="font-label text-label-sm text-light-on-surface-variant">Admin Internal Notes</label>
              <textarea id="req-note-input" rows="2" placeholder="Add follow-up notes..." class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-sm">${e.notes || ''}</textarea>
              <div class="flex items-center justify-between gap-gutter-sm mt-2">
                <select onchange="DATA.enquiries[${index}].status=this.value; renderView(); showToast('Updated status');" class="rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-label text-label-sm">${DATA.settings.requestStatuses.map(st => `<option ${e.status===st?'selected':''}>${st}</option>`).join('')}</select>
                <button type="button" onclick="DATA.enquiries[${index}].notes=document.getElementById('req-note-input').value; closeEditor(); renderView(); showToast('Saved note for ${e.id}');" class="px-gutter-xl py-gutter-sm rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-md">Save Note</button>
              </div>
            </div>
          </div>
        </div>`;
    }

    function toggleItemActive(listKey, index) {
      DATA[listKey][index].active = !DATA[listKey][index].active;
      renderView();
      showToast(DATA[listKey][index].active ? 'Set Active on public website' : 'Set Inactive (hidden from website)');
    }

    function removeItem(listKey, index) {
      const removed = DATA[listKey].splice(index, 1)[0];
      renderView();
      showToast(`Removed ${removed.name}`);
    }

    function openEditor(type, index, startInPreview = false) {
      const isEdit = index >= 0;
      const src = isEdit ? (type === 'service' ? DATA.services[index] : type === 'team' ? DATA.team[index] : DATA.reviews[index]) : null;
      const draft = type === 'service'
        ? (src ? { ...src, pointsText: (src.points || []).join('\n') } : { name: '', subName: '', img: 'https://lh3.googleusercontent.com/aida/ALJJyrDFszxgJ1PmcLjTnVhlMTIIxvFUdxOixZ4qVkKwxOKV4s5UkjpbV7zAnorDFpgY5VwmYCt_CJK76PqOazmH-9K56RoBYBWe1vIngxZnO0uEoenaBoEQXDg0oJ13frP82R9VUCwTP8FlHTAXsRmL3U2dyWlnKemA3__zIUpJNM8dKH5dmc80b2oPo5jesHV2cB09FL1qZZ5yBKDMylEJT40ZklZ1K5acjrbpaQimBQc75R5gdJKw_4aqVw', desc: '', pointsText: '', active: true })
        : type === 'team'
          ? (src ? { ...src } : { name: '', role: '', dept: '', phone: '', email: '', img: 'https://lh3.googleusercontent.com/aida/ALJJyrDNJgECl8xMWQjPsKlfivLDDwq7ArHcySZfrMaDAsev-shq4RqtF02pIetX6z-kfSvofMspYxoTwpYlpDtcTdnshEneYkwGuCtVWmVURzA9l5_O00P9_Img4H9b7xmrpmkOVqQkGDaZOm70JS5PznH6lZ0S_09-5CEiousiH9V0uXMzKhl19hxtlTch_STIZpBhq1vAOvOIiAF5oWOfm3PuWWW8-UyTPcQY7-IiePg8NuQ3Dw', bio: '', active: true })
          : (src ? { ...src } : { reviewer: '', company: '', rating: 5, status: 'Approved', text: '', reply: '' });
      DATA.editor = { type, index, preview: !!startInPreview, draft };
      renderModal();
    }

    function closeEditor() {
      DATA.editor = null;
      const m = document.getElementById('cms-modal');
      m.classList.add('hidden');
      m.innerHTML = '';
    }

    function syncDraftFromForm() {
      if (!DATA.editor || DATA.editor.preview) return;
      const d = DATA.editor.draft;
      if (DATA.editor.type === 'service') {
        d.name = document.getElementById('ed-name').value;
        d.subName = document.getElementById('ed-sub').value;
        d.desc = document.getElementById('ed-desc').value;
        d.pointsText = document.getElementById('ed-points').value;
      } else if (DATA.editor.type === 'team') {
        d.name = document.getElementById('ed-name').value;
        d.role = document.getElementById('ed-role').value;
        d.dept = document.getElementById('ed-dept').value;
        d.phone = document.getElementById('ed-phone').value;
        d.email = document.getElementById('ed-email').value;
        d.bio = document.getElementById('ed-bio').value;
      } else {
        d.reviewer = document.getElementById('ed-reviewer').value;
        d.company = document.getElementById('ed-company').value;
        d.rating = Number(document.getElementById('ed-rating').value);
        d.status = document.getElementById('ed-status').value;
        d.text = document.getElementById('ed-text').value;
        d.reply = document.getElementById('ed-reply').value;
      }
    }

    function handleEditorMedia(input) {
      if (input.files && input.files[0]) {
        syncDraftFromForm();
        DATA.editor.draft.img = URL.createObjectURL(input.files[0]);
        renderModal();
      }
    }

    function toggleEditorPreview(show) {
      if (show) syncDraftFromForm();
      DATA.editor.preview = show;
      renderModal();
    }

    function saveEditorItem(e) {
      if (e) e.preventDefault();
      syncDraftFromForm();
      const { type, index, draft } = DATA.editor;
      if (type === 'service') {
        const item = {
          id: index >= 0 ? DATA.services[index].id : 'SRV-' + (DATA.services.length + 1),
          name: draft.name || 'Untitled Service',
          subName: draft.subName,
          img: draft.img,
          slug: '#custom',
          active: draft.active !== false,
          desc: draft.desc,
          points: (draft.pointsText || '').split('\n').map(p => p.trim()).filter(Boolean)
        };
        if (index >= 0) DATA.services[index] = item;
        else DATA.services.unshift(item);
      } else if (type === 'team') {
        const item = {
          id: index >= 0 ? DATA.team[index].id : 'TM-' + (DATA.team.length + 1),
          name: draft.name || 'Team Member',
          role: draft.role,
          dept: draft.dept,
          phone: draft.phone,
          email: draft.email,
          img: draft.img,
          active: draft.active !== false,
          bio: draft.bio
        };
        if (index >= 0) DATA.team[index] = item;
        else DATA.team.push(item);
      } else {
        const item = {
          id: index >= 0 ? DATA.reviews[index].id : 'REV-' + String(DATA.reviews.length + 1).padStart(2, '0'),
          reviewer: draft.reviewer || 'Client',
          company: draft.company || 'Facility Partner',
          rating: Number(draft.rating) || 5,
          status: draft.status || 'Approved',
          text: draft.text,
          reply: draft.reply || ''
        };
        if (index >= 0) DATA.reviews[index] = item;
        else DATA.reviews.unshift(item);
      }
      closeEditor();
      renderView();
      showToast('Saved! Changes updated in Review Store.');
    }

    function renderModal() {
      const m = document.getElementById('cms-modal');
      if (!DATA.editor) return;
      const { type, index, preview, draft } = DATA.editor;
      m.classList.remove('hidden');

      const previewHtml = type === 'service' ? `
        <div class="bg-light-surface-container-low p-gutter-xl rounded-md border border-light-outline-variant">
          <p class="font-label text-label-sm text-light-on-surface-variant uppercase mb-gutter-md">Public Website Preview · Services Section</p>
          <article class="max-w-md mx-auto bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden shadow-md">
            <img src="${draft.img}" alt="${draft.name}" class="w-full h-48 object-cover" />
            <div class="p-gutter-xl flex flex-col gap-gutter-sm">
              <span class="font-label text-label-sm text-light-error">${draft.subName || 'Fire Protection Service'}</span>
              <h3 class="font-headline text-headline-md text-light-on-surface">${draft.name || 'Service Name'}</h3>
              <p class="font-body text-body-md text-light-on-surface-variant">${draft.desc || 'Short service summary will appear here.'}</p>
              <ul class="flex flex-col gap-gutter-xs text-body-sm text-light-on-surface list-disc pl-5 mt-1">
                ${(draft.pointsText || '').split('\n').map(p => p.trim()).filter(Boolean).map(p => `<li>${p}</li>`).join('') || '<li>Key capability point</li>'}
              </ul>
            </div>
          </article>
        </div>` : type === 'team' ? `
        <div class="bg-light-surface-container-low p-gutter-xl rounded-md border border-light-outline-variant">
          <p class="font-label text-label-sm text-light-on-surface-variant uppercase mb-gutter-md">Public Website Preview · About Team Card</p>
          <article class="max-w-sm mx-auto bg-light-surface-container-lowest rounded-md border border-light-outline-variant overflow-hidden shadow-md">
            <img src="${draft.img}" alt="${draft.name}" class="w-full h-56 object-cover object-top" />
            <div class="p-gutter-xl flex flex-col gap-gutter-xs">
              <span class="font-label text-label-sm text-light-error">${draft.dept || 'Department'}</span>
              <h3 class="font-headline text-headline-md text-light-on-surface">${draft.name || 'Full Name'}</h3>
              <p class="font-label text-label-md text-light-on-surface-variant">${draft.role || 'Designation'}</p>
              <p class="font-body text-body-sm text-light-on-surface-variant mt-1">${draft.bio || 'Team member bio will appear here.'}</p>
              <p class="font-mono text-mono-sm text-light-primary mt-2">${draft.phone || ''} ${draft.email ? '· ' + draft.email : ''}</p>
            </div>
          </article>
        </div>` : `
        <div class="bg-light-surface-container-low p-gutter-xl rounded-md border border-light-outline-variant">
          <p class="font-label text-label-sm text-light-on-surface-variant uppercase mb-gutter-md">Public Website Preview · Client Testimonial</p>
          <article class="max-w-md mx-auto bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-xl shadow-md flex flex-col gap-gutter-sm">
            <div class="text-warning font-title text-title-md">${'★'.repeat(Number(draft.rating) || 5)}</div>
            <p class="font-body text-body-md text-light-on-surface">“${draft.text || 'Client review text will appear here.'}”</p>
            <div class="pt-gutter-sm border-t border-light-outline-variant">
              <p class="font-title text-title-md">${draft.reviewer || 'Reviewer Name'}</p>
              <p class="font-body text-body-sm text-light-on-surface-variant">${draft.company || 'Company / Facility'}</p>
            </div>
            ${draft.reply ? `<div class="p-gutter-sm rounded-DEFAULT bg-light-surface-container-low text-body-sm text-light-on-surface-variant"><strong>Karma Fire Protection:</strong> ${draft.reply}</div>` : ''}
          </article>
        </div>`;

      const formHtml = type === 'service' ? `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <div><label class="font-label text-label-sm block mb-1">Service / Product Name</label><input id="ed-name" required type="text" value="${draft.name}" placeholder="e.g. Kitchen Hood Suppression" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-md" /></div>
          <div><label class="font-label text-label-sm block mb-1">Sub Name / Subtitle</label><input id="ed-sub" required type="text" value="${draft.subName || ''}" placeholder="e.g. UL 300 Commercial Kitchen" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-md" /></div>
          <div class="md:col-span-2 flex items-center gap-gutter-md">
            <img src="${draft.img}" alt="Preview" class="w-20 h-14 rounded-DEFAULT object-cover border border-light-outline-variant shrink-0" />
            <div class="flex-1">
              <label class="font-label text-label-sm block mb-1">Add / Change Media</label>
              <input type="file" accept="image/*" onchange="handleEditorMedia(this)" class="w-full text-body-sm file:mr-3 file:py-gutter-xs file:px-gutter-md file:rounded-DEFAULT file:border file:border-light-outline-variant file:bg-light-surface-container file:font-label file:text-label-sm" />
            </div>
          </div>
          <div class="md:col-span-2"><label class="font-label text-label-sm block mb-1">Short Summary / Info</label><textarea id="ed-desc" required rows="2" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-sm">${draft.desc}</textarea></div>
          <div class="md:col-span-2"><label class="font-label text-label-sm block mb-1">Key Points (one per line)</label><textarea id="ed-points" required rows="3" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-sm">${draft.pointsText || ''}</textarea></div>
        </div>` : type === 'team' ? `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <div><label class="font-label text-label-sm block mb-1">Full Name</label><input id="ed-name" required type="text" value="${draft.name}" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-md" /></div>
          <div><label class="font-label text-label-sm block mb-1">Designation</label><input id="ed-role" required type="text" value="${draft.role || ''}" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-md" /></div>
          <div><label class="font-label text-label-sm block mb-1">Department</label><input id="ed-dept" required type="text" value="${draft.dept || ''}" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-md" /></div>
          <div><label class="font-label text-label-sm block mb-1">Contact Phone</label><input id="ed-phone" required type="tel" value="${draft.phone || ''}" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-mono text-mono-sm" /></div>
          <div class="md:col-span-2"><label class="font-label text-label-sm block mb-1">Contact Email</label><input id="ed-email" required type="email" value="${draft.email || ''}" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-mono text-mono-sm" /></div>
          <div class="md:col-span-2 flex items-center gap-gutter-md">
            <img src="${draft.img}" alt="Portrait" class="w-16 h-16 rounded-full object-cover object-top border border-light-outline-variant shrink-0" />
            <div class="flex-1">
              <label class="font-label text-label-sm block mb-1">Add / Change Media (Portrait)</label>
              <input type="file" accept="image/*" onchange="handleEditorMedia(this)" class="w-full text-body-sm file:mr-3 file:py-gutter-xs file:px-gutter-md file:rounded-DEFAULT file:border file:border-light-outline-variant file:bg-light-surface-container file:font-label file:text-label-sm" />
            </div>
          </div>
          <div class="md:col-span-2"><label class="font-label text-label-sm block mb-1">Bio &amp; Field Experience</label><textarea id="ed-bio" required rows="3" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-sm">${draft.bio || ''}</textarea></div>
        </div>` : `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <div><label class="font-label text-label-sm block mb-1">Reviewer Name</label><input id="ed-reviewer" required type="text" value="${draft.reviewer}" placeholder="e.g. Suresh Patil" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-md" /></div>
          <div><label class="font-label text-label-sm block mb-1">Company / Facility</label><input id="ed-company" required type="text" value="${draft.company || ''}" placeholder="e.g. Metro Cold Storage" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-md" /></div>
          <div><label class="font-label text-label-sm block mb-1">Star Rating</label><select id="ed-rating" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-md">${[5,4,3,2,1].map(n => `<option value="${n}" ${Number(draft.rating)===n?'selected':''}>${n} Stars</option>`).join('')}</select></div>
          <div><label class="font-label text-label-sm block mb-1">Website Status</label><select id="ed-status" class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-md"><option value="Approved" ${draft.status==='Approved'?'selected':''}>Active (Published)</option><option value="Pending" ${draft.status==='Pending'?'selected':''}>Inactive (Pending)</option></select></div>
          <div class="md:col-span-2"><label class="font-label text-label-sm block mb-1">Review Text</label><textarea id="ed-text" required rows="3" placeholder="Write or edit the client review..." class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-sm">${draft.text || ''}</textarea></div>
          <div class="md:col-span-2"><label class="font-label text-label-sm block mb-1">Official Admin Reply (optional)</label><input id="ed-reply" type="text" value="${draft.reply || ''}" placeholder="Write an official response..." class="w-full rounded-DEFAULT border-light-outline-variant bg-light-surface-container-low font-body text-body-sm" /></div>
        </div>`;

      const titleLabel = type === 'service' ? 'Service / Product' : type === 'team' ? 'Team Member' : 'Client Review';
      m.innerHTML = `
        <div class="w-full max-w-2xl bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-xl overflow-hidden flex flex-col">
          <div class="px-gutter-xl py-gutter-md bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between">
            <h2 class="font-headline text-headline-md text-light-on-surface">${index >= 0 ? 'Edit' : 'Write / Add'} ${titleLabel}</h2>
            <button type="button" onclick="closeEditor()" class="p-gutter-xs rounded-DEFAULT hover:bg-light-surface-container"><span class="material-symbols-outlined">close</span></button>
          </div>
          <form onsubmit="saveEditorItem(event)" class="p-gutter-xl flex flex-col gap-gutter-lg">
            ${preview ? previewHtml : formHtml}
            <div class="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
              <button type="button" onclick="toggleEditorPreview(${!preview})" class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-DEFAULT border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container">
                <span class="material-symbols-outlined text-title-md">${preview ? 'edit' : 'visibility'}</span>
                <span>${preview ? 'Back to Form' : 'Preview on Website'}</span>
              </button>
              <div class="flex items-center gap-gutter-sm">
                <button type="button" onclick="closeEditor()" class="px-gutter-md py-gutter-sm rounded-DEFAULT border border-light-outline-variant font-label text-label-md">Cancel</button>
                <button type="submit" class="px-gutter-xl py-gutter-sm rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-md">Save</button>
              </div>
            </div>
          </form>
        </div>`;
    }

    DATA.enquiries=[]; DATA.reviews=[]; DATA.team=[]; DATA.visitors=[]; DATA.auditTrend=DATA.auditTrend.map(x=>({...x,accepted:0,essential:0})); DATA.social.phone='+91 95949 67751'; DATA.social.email='karmafireprotectionllp@gmail.com'; DATA.social.address='Vikhroli West, Mumbai'; DATA.social.coords=''; DATA.social.channels=DATA.social.channels.filter(x=>['whatsapp','instagram'].includes(x.id)); DATA.social.channels.find(x=>x.id==='whatsapp').url='https://wa.me/919594967751';
    const saved = localStorage.getItem('karma_admin_demo_v1');
    if(saved){try{Object.assign(DATA,JSON.parse(saved));}catch(e){}}
    DATA.activeTab = TABS.some(t=>t.id===document.body.dataset.tab)?document.body.dataset.tab:'overview';
    renderSidebar(); renderView(); toggleAuth(sessionStorage.getItem('karma_admin_preview')==='1');

  
function persist(){try{const {services,team,reviews,enquiries,settings,social}=DATA;localStorage.setItem('karma_admin_demo_v1',JSON.stringify({services,team,reviews,enquiries,settings,social}));}catch(e){console.error(e);}}
function exportContent(){persist();const {services,team,reviews,social}=DATA;const payload={services:services.filter(x=>x.active),team:team.filter(x=>x.active).map(({phone,email,...x})=>x),reviews:reviews.filter(x=>x.status==='Approved'),social};const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));a.download='content.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
