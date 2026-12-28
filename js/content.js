/* Sanad — demo content.
   Every user-facing string is { ml, en }. English doubles as the judge-facing gloss.
   Rule text is illustrative demo data, labelled as such in the UI. */

window.SANAD = {

  ui: {
    status: {
      idle:       { ml: 'നിഷ്ക്രിയം', en: 'Idle' },
      intake:     { ml: 'തുടക്കം', en: 'Intake' },
      planning:   { ml: 'പ്ലാൻ', en: 'Planning' },
      consent:    { ml: 'അനുമതി', en: 'Consent' },
      filed:      { ml: 'ഫയൽ ചെയ്തു', en: 'Filed' },
      scheduled:  { ml: 'അപ്പോയിന്റ്മെന്റ്', en: 'Scheduled' },
      handoff:    { ml: 'കൈമാറ്റം', en: 'Handoff' },
      monitoring: { ml: 'നിരീക്ഷണം', en: 'Monitoring' },
      closed:     { ml: 'അടച്ചു', en: 'Closed' },
      protected:  { ml: 'സുരക്ഷിതം', en: 'Protected' },
      risk:       { ml: 'അപായം', en: 'High risk' },
      escalated:  { ml: 'ഉയർത്തി', en: 'Escalated' }
    },
    panel: {
      noCase:       { ml: 'കേസ് ഇല്ല', en: 'No case open' },
      start:        { ml: 'ഡെമോ തുടങ്ങുമ്പോൾ കേസ് തുറക്കും.', en: 'Start the demo to open a case.' },
      none:         { ml: 'ഒന്നുമില്ല', en: 'None yet' },
      nothing:      { ml: 'രേഖയില്ല', en: 'Nothing logged' },
      risk:         { ml: 'അപായ സൂചനകൾ', en: 'Risk & flags' },
      actions:      { ml: 'ബാക്കിയുള്ള നടപടികൾ', en: 'Outstanding actions' },
      timeline:     { ml: 'സമയരേഖ', en: 'Timeline' },
      sources:      { ml: 'ഉപയോഗിച്ച ഉറവിടങ്ങൾ', en: 'Sources used' },
      consent:      { ml: 'അനുമതി', en: 'Consent' },
      handoff:      { ml: 'കൈമാറ്റ സಾರാംശം', en: 'Handoff summary' },
      caseworker:   { ml: 'കേസ് വർക്കർ കാഴ്ച', en: 'Caseworker view' }
    },
    toast: {
      mic:    { ml: 'ഡെമോയിൽ റെക്കോർഡിംഗ് ഇല്ല — “Play demo” ഉപയോഗിക്കുക.', en: 'Recording is off in the demo — use “Play demo”.' },
      start:  { ml: 'ഡെമോ തുടങ്ങുന്നു…', en: 'Starting the demo…' },
      edit:   { ml: 'ഡെമോയിൽ തിരുത്തൽ ലഭ്യമല്ല.', en: 'Editing is disabled in the demo.' },
      change: { ml: 'ഡെമോയിൽ സ്ലോട്ട് മാറ്റം ലഭ്യമല്ല.', en: 'Changing the slot is disabled in the demo.' },
      generic:{ ml: 'ഈ ഡെമോയിൽ 3 സാഹചര്യങ്ങൾ ഉണ്ട് — താഴെ തിരഞ്ഞെടുക്കുക.', en: 'This demo covers three cases — pick one below.' }
    },
    demo: {
      play:   { ml: 'ഡെമോ', en: 'Play demo' },
      replay: { ml: 'വീണ്ടും', en: 'Replay' },
      pause:  { ml: 'നിർത്തുക', en: 'Pause' }
    }
  },

  /* ------------------------------------------------------------------ */
  scenarios: {

    /* ============================ WAGES ============================ */
    wages: {
      id: 'wages',
      label: { ml: 'ശമ്പളം കിട്ടിയിട്ടില്ല', en: 'Unpaid wages' },
      short: { ml: '2 മാസം ശമ്പളം മുടങ്ങി', en: '2 months unpaid' },

      chatSub: 'WhatsApp · Malayalam · case SN-2418',
      case: {
        id: 'SN-2418',
        title: { ml: 'ശമ്പളം കിട്ടിയിട്ടില്ല', en: 'Wage non-payment' },
        meta: { ml: 'ദുബൈ · അൽ ഖൂസ് · മലയാളം', en: 'Dubai · Al Quoz · Malayalam' },
        tiles: [
          { k: { ml: 'അടിയന്തരത', en: 'Urgency' }, v: 'Medium' },
          { k: { ml: 'ഘട്ടങ്ങൾ', en: 'Steps' }, v: '0 / 6' },
          { k: { ml: 'സമയം ലാഭം', en: 'Time saved' }, v: '0 min' }
        ]
      },

      privacy: { ml: 'സ്വകാര്യം · നിങ്ങളും നിങ്ങളുടെ കേസ് വർക്കറും മാത്രം', en: 'Private · only you and your caseworker' },

      voice: {
        sec: 14,
        ml: 'എന്റെ എംപ്ലോയർ രണ്ട് മാസമായി ശമ്പളം തന്നിട്ടില്ല. എന്താ ചെയ്യേണ്ടത് എന്ന് എനിക്ക് അറിയില്ല. ജോലി പോകുമോ എന്ന് ഭയമുണ്ട്.',
        en: 'My employer hasn’t paid me for two months. I don’t know what to do. I’m afraid of losing my job.'
      },

      intro: {
        ml: 'ഹലോ, ഞാൻ സനദ്. കേസ് ഏറ്റെടുത്തു. ഞാൻ അഭിഭാഷകനല്ല — ഔദ്യോഗിക വിവരങ്ങൾ മാത്രം തരും, നിങ്ങളുടെ അനുമതിയോടെ മാത്രം പ്രവർത്തിക്കും.',
        en: 'Hello, I’m Sanad. Case received. I’m not a lawyer — I give official information only, and act only with your consent.'
      },
      question: {
        ml: 'എത്ര മാസത്തെ ശമ്പളമാണ് കിട്ടാത്തത്? കരാർ അല്ലെങ്കിൽ ശമ്പള സ്ലിപ്പ് ഉണ്ടോ?',
        en: 'How many months of pay are missing — and do you have your contract or payslips?'
      },
      chips: [
        { label: { ml: '2 മാസം · കരാർ ഉണ്ട്', en: '2 months · contract in hand' }, tag: { ml: 'രണ്ടും ഉണ്ട്', en: 'both' } },
        { label: { ml: '3 മാസം · ഒന്നുമില്ല', en: '3 months · no papers' }, tag: { ml: 'ഒന്നുമില്ല', en: 'no papers' } },
        { label: { ml: 'എനിക്ക് ഉറപ്പില്ല', en: 'I’m not sure' }, tag: { ml: 'സഹായം വേണം', en: 'help me' } }
      ],
      ack: {
        ml: 'മനസ്സിലായി. ഇത് വേജ് പ്രൊട്ടക്ഷൻ സിസ്റ്റത്തിന്റെ പരിധിയിൽ വരും. ഒന്നും ഒറ്റയ്ക്ക് ചെയ്യേണ്ട — ഓരോ ഘട്ടവും ഞാൻ കൂടെ നിൽക്കാം.',
        en: 'Understood. This falls under the Wage Protection System. You won’t do any of it alone — I’ll walk each step with you.'
      },

      plan: {
        title: { ml: 'നിങ്ങളുടെ പ്ലാൻ', en: 'Your plan' },
        sub: { ml: 'ഏകദേശം 3 ആഴ്ച · 6 ഘട്ടങ്ങൾ', en: 'About 3 weeks · 6 steps' },
        steps: [
          { ml: 'തെളിവുകൾ ശേഖരിക്കുക — കരാർ, ശമ്പള സ്ലിപ്പ്, ബാങ്ക് സ്റ്റേറ്റ്മെന്റ്', en: 'Gather evidence — contract, payslips, bank statement' },
          { ml: 'പരാതി തയ്യാറാക്കി നിങ്ങൾക്ക് കാണിച്ചു തരുന്നു', en: 'Draft the complaint and show it to you' },
          { ml: 'അനുമതിക്ക് ശേഷം MOHRE-യിൽ ഫയൽ ചെയ്യുക', en: 'File with MOHRE after your approval' },
          { ml: 'അടുത്ത സർവീസ് സെന്ററിൽ അപ്പോയിന്റ്മെന്റ്', en: 'Book an appointment at the nearest service centre' },
          { ml: 'ഓരോ ഡെഡ്ലൈനും ഓർമ്മപ്പെടുത്തൽ', en: 'A reminder for every deadline' },
          { ml: 'ആവശ്യമെങ്കിൽ മനുഷ്യ കേസ് വർക്കറിലേക്ക് കൈമാറ്റം', en: 'Hand over to a human caseworker if needed' }
        ]
      },

      source: {
        kicker: { ml: 'ഔദ്യോഗിക വിവരം', en: 'Official rule' },
        title: { ml: 'വേജ് പ്രൊട്ടക്ഷൻ സിസ്റ്റം (WPS)', en: 'Wage Protection System (WPS)' },
        rule: {
          ml: 'ശമ്പളം നൽകേണ്ട തീയതി മുതൽ 30 ദിവസത്തിനുള്ളിൽ ബാങ്ക് വഴി കൈമാറണം. തുടർച്ചയായി 60 ദിവസം ശമ്പളം മുടങ്ങിയാൽ പരാതി ഫയൽ ചെയ്യാം.',
          en: 'Wages must be transferred through the bank within 30 days of the due date. Non-payment for 60 consecutive days is a reportable violation.'
        },
        meta: ['MOHRE', 'v4.2 · 12 Nov 2026', 'checked today'],
        verified: { ml: 'ഉറവിടം ഉറപ്പിച്ചത്', en: 'Verified source' },
        demo: { ml: 'ഡെമോ ഡാറ്റ', en: 'Demo data' },
        note: {
          ml: 'ഓരോ വിവരത്തിനും ഉറവിടവും തീയതിയും കാണാം — പഴയതാണെങ്കിൽ ഞാൻ പറയും.',
          en: 'Every rule carries its source and date — if it’s stale, I’ll say so.'
        }
      },

      consent: {
        title: { ml: 'നിങ്ങളുടെ അനുമതി', en: 'Your consent' },
        sub: { ml: 'എപ്പോൾ വേണമെങ്കിലും മാറ്റാം.', en: 'You can change this at any time.' },
        items: [
          { ml: 'എന്റെ കേസ് ഫയൽ സൂക്ഷിക്കുക — എൻക്രിപ്റ്റ് ചെയ്തത്', en: 'Keep my case file — encrypted', note: { ml: 'എപ്പോൾ വേണമെങ്കിലും ഡിലീറ്റ് ചെയ്യാം.', en: 'Delete it whenever you like.' }, on: true },
          { ml: 'എംപ്ലോയറെ നേരിട്ട് ബന്ധപ്പെടരുത്', en: 'Do not contact my employer', note: { ml: 'പകരം വീഴ്ത്തൽ സംരക്ഷണം.', en: 'Retaliation protection.' }, on: true, lock: true },
          { ml: 'Legal-aid കേസ് വർക്കറുമായി പങ്കിടുക', en: 'Share with a legal-aid caseworker', note: { ml: 'ആവശ്യമെങ്കിൽ മാത്രം.', en: 'Only if the case needs one.' }, on: true }
        ],
        btn: { ml: 'അനുമതി നൽകുക', en: 'Give consent' },
        foot: {
          ml: 'എംപ്ലോയറെ ബന്ധപ്പെടുന്നത് നിങ്ങൾ തിരഞ്ഞെടുത്താൽ മാത്രം — അല്ലാതെ ഒരിക്കലും.',
          en: 'We contact your employer only if you choose to — never otherwise.'
        }
      },

      draft: {
        title: { ml: 'പരാതിയുടെ കരട്', en: 'Complaint draft' },
        to: 'MOHRE — Wage Protection · Al Quoz',
        subject: { ml: 'ശമ്പളം നൽകാത്തത് · ഓഗസ്റ്റ്–സെപ്റ്റംബർ 2026', en: 'Unpaid wages · Aug–Sep 2026' },
        body: {
          ml: 'ബഹുമാനപ്പെട്ട വേജ് പ്രൊട്ടക്ഷൻ വിഭാഗത്തിന് — ഞാൻ അൽ നൂർ ടെക്നിക്കൽ സർവീസസിൽ 2023 മാർച്ച് മുതൽ ജോലി ചെയ്യുന്നു. 2026 ഓഗസ്റ്റ്, സെപ്റ്റംബർ മാസങ്ങളിലെ 8,400 ദിർഹം ശമ്പളം ലഭിച്ചിട്ടില്ല. കരാർ, ശമ്പള സ്ലിപ്പ്, ബാങ്ക് സ്റ്റേറ്റ്മെന്റ് എന്നിവ ഉൾപ്പെടുത്തിയിട്ടുണ്ട്. അന്വേഷണം അഭ്യർത്ഥിക്കുന്നു.',
          en: 'To the Wage Protection Department, MOHRE — I am employed by Al Noor Technical Services LLC as a site technician since 14 March 2023. My salary for August and September 2026 (AED 8,400) has not been paid. My contract, payslips and bank statements are attached. I request an investigation under the Wage Protection System.'
        },
        attachments: [
          { name: 'contract.pdf', size: '1.2 MB' },
          { name: 'payslip-aug.pdf', size: '240 KB' },
          { name: 'payslip-sep.pdf', size: '238 KB' },
          { name: 'bank-statement.pdf', size: '410 KB' }
        ],
        note: {
          ml: 'അയക്കുന്നതിന് മുമ്പ് നിങ്ങൾ വായിക്കണം. ഇഷ്ടമില്ലാത്തത് തിരുത്താം.',
          en: 'You read it before anything is sent. Edit anything you don’t like.'
        },
        approve: { ml: 'അംഗീകരിക്കുക', en: 'Approve' },
        edit: { ml: 'തിരുത്തുക', en: 'Edit' },
        approved: { ml: 'നിങ്ങൾ അംഗീകരിച്ചു · അയച്ചത് 09:45-ന്', en: 'Approved by you · sent 09:45' }
      },

      receipt: {
        title: { ml: 'MOHRE-യിൽ ഫയൽ ചെയ്തു', en: 'Filed with MOHRE' },
        ref: 'MOH-8842-2026',
        sub: 'Submitted 09:47 · Wage Protection',
        body: {
          ml: 'ആദ്യ മറുപടി 3–5 പ്രവൃത്തി ദിവസത്തിനുള്ളിൽ. എന്തെങ്കിലും മാറ്റമുണ്ടായാൽ ഞാൻ ഉടനെ അറിയിക്കും.',
          en: 'First response expected in 3–5 working days. I’ll tell you the moment anything changes.'
        }
      },

      appointment: {
        title: { ml: 'അപ്പോയിന്റ്മെന്റ്', en: 'Appointment' },
        place: 'MOHRE Service Centre · Al Quoz',
        sub: '4.2 km · bus 21 · 18 min',
        when: { ml: 'ചൊവ്വാഴ്ച, 24 നവംബർ · 10:30', en: 'Tuesday 24 Nov · 10:30' },
        need: { ml: 'കൊണ്ടുവരിക: എമിറേറ്റ്സ് ഐഡി, കരാർ പകർപ്പ്', en: 'Bring: Emirates ID, contract copy' },
        confirm: { ml: 'സ്ഥിരീകരിക്കുക', en: 'Confirm' },
        change: { ml: 'മാറ്റുക', en: 'Change' },
        confirmed: { ml: 'സ്ഥിരീകരിച്ചു · കലണ്ടറിൽ ചേർത്തു', en: 'Confirmed · added to your calendar' }
      },

      reminders: {
        title: { ml: 'ഓർമ്മപ്പെടുത്തലുകൾ', en: 'Reminders' },
        sub: { ml: 'ഞാൻ നിങ്ങൾക്ക് വേണ്ടി ഓർക്കും.', en: 'I’ll remember for you.' },
        items: [
          { when: '23 Nov · 18:00', ml: 'അപ്പോയിന്റ്മെന്റ് ഓർമ്മപ്പെടുത്തൽ', en: 'Appointment reminder' },
          { when: '27 Nov · 10:00', ml: 'മറുപടി വന്നില്ലെങ്കിൽ ഞാൻ MOHRE-യോട് ചോദിക്കും', en: 'I’ll chase MOHRE if there’s no reply' },
          { when: '8 Dec · 09:00', ml: 'ഇല്ലെങ്കിൽ കേസ് വർക്കറിലേക്ക് ഉയർത്തും', en: 'Escalate to your caseworker if still open' }
        ]
      },

      handoff: {
        title: { ml: 'മനുഷ്യ കൈമാറ്റം', en: 'Human handoff' },
        name: 'Fatima Rahman',
        role: 'Legal Aid Dubai · wage cases',
        ini: 'FR',
        body: {
          ml: 'കേസ് ഫയൽ, ടൈംലൈൻ, ബാക്കിയുള്ള നടപടികൾ എന്നിവ അയച്ചു. 24 മണിക്കൂറിനുള്ളിൽ വിളിക്കും. കഥ വീണ്ടും പറയേണ്ടതില്ല.',
          en: 'Case file, timeline and outstanding actions sent. She’ll call within 24 hours. You won’t have to retell your story.'
        },
        shared: [
          { ml: 'കേസ് ഫയൽ', en: 'Case file' },
          { ml: 'അനുമതി രേഖ', en: 'Consent record' },
          { ml: 'കരട് + രസീത്', en: 'Draft + receipt' }
        ]
      },

      followup: {
        label: { ml: '14 ദിവസം കഴിഞ്ഞ്', en: '14 days later' },
        text: {
          ml: 'ഹലോ, ഇത് സനദ്. MOHRE അന്വേഷണം തുടങ്ങി, എംപ്ലോയറിൽ നിന്ന് മറുപടി വന്നു. ശമ്പളം കിട്ടിയോ?',
          en: 'Hello, it’s Sanad. MOHRE opened the investigation and your employer responded. Has the salary arrived?'
        },
        yes: { ml: 'ശമ്പളം കിട്ടി', en: 'Yes — it arrived' },
        no: { ml: 'ഇല്ല, അടുത്ത നടപടി വേണം', en: 'No — next step please' }
      },

      closing: {
        title: { ml: 'കേസ് അടച്ചു', en: 'Case closed' },
        body: {
          ml: 'സന്തോഷം. രസീതും കേസ് ഫയലും ഡൗൺലോഡ് ചെയ്യാം, എപ്പോൾ വേണമെങ്കിലും ഡിലീറ്റ് ചെയ്യാം.',
          en: 'I’m glad. You can download the receipt and case file — and delete them whenever you want.'
        }
      },
      alt: {
        ml: 'മനസ്സിലായി. ഞാൻ ഇപ്പോൾ ഫാത്തിമയെ അറിയിക്കുന്നു, ലേബർ കോർട്ട് ഫയലിംഗ് തയ്യാറാക്കുന്നു. നിങ്ങൾ ഒന്നും ചെയ്യേണ്ട.',
        en: 'Understood. I’m notifying Fatima now and preparing the labour-court filing. You don’t need to do anything.'
      },

      tl: {
        opened:   { ml: 'വോയിസ് നോട്ട് ലഭിച്ചു · മലയാളം', en: 'Voice note received · Malayalam' },
        intake:   { ml: 'വിവരങ്ങൾ ശേഖരിച്ചു · 2 മാസം, കരാർ ഉണ്ട്', en: 'Intake complete · 2 months unpaid, contract on file' },
        plan:     { ml: 'പ്ലാൻ തയ്യാറായി · 6 ഘട്ടം', en: 'Plan created · 6 steps' },
        source:   { ml: 'വിവരം എടുത്തു · WPS v4.2 (12 Nov 2026)', en: 'Rule retrieved · WPS v4.2 (12 Nov 2026)' },
        consent:  { ml: 'അനുമതി രേഖപ്പെടുത്തി · എംപ്ലോയർ ബന്ധപ്പെടൽ ഓഫ്', en: 'Consent recorded · employer contact OFF' },
        filed:    { ml: 'പരാതി ഫയൽ ചെയ്തു · MOH-8842-2026', en: 'Complaint filed · MOH-8842-2026' },
        appt:     { ml: 'അപ്പോയിന്റ്മെന്റ് · 24 നവം 10:30', en: 'Appointment confirmed · 24 Nov 10:30' },
        rem:      { ml: '3 ഓർമ്മപ്പെടുത്തലുകൾ ക്രമീകരിച്ചു', en: '3 reminders scheduled' },
        handoff:  { ml: 'ഫാത്തിമ റഹ്‌മാന് കൈമാറി', en: 'Handed to Fatima Rahman' },
        followup: { ml: 'ഫോളോ-അപ്പ് · ദിവസം 14', en: 'Follow-up scheduled · day 14' },
        closed:   { ml: 'കേസ് അടച്ചു · ശമ്പളം ലഭിച്ചു', en: 'Case closed · salary recovered' }
      },

      risks: [
        { level: 'high', ml: 'പ്രതികാര ഭയം', en: 'Retaliation risk', note: { ml: 'എംപ്ലോയർ ബന്ധപ്പെടൽ ഓഫ്', en: 'Employer contact disabled' } },
        { level: '', ml: 'ഡെഡ്ലൈൻ', en: 'Deadline', note: { ml: '60 ദിവസത്തെ പരിധി 9 ദിവസം കൂടി', en: '60-day threshold in 9 days' } }
      ],
      actions: [
        { ml: 'സെപ്റ്റംബർ ശമ്പള സ്ലിപ്പ് ചേർക്കുക (നിർബന്ധമല്ല)', en: 'Upload September payslip (optional)' },
        { ml: 'അപ്പോയിന്റ്മെന്റിൽ ഹാജരാകുക · 24 നവം', en: 'Attend appointment · 24 Nov' }
      ],
      caseSources: [
        { name: 'MOHRE · Wage Protection System', meta: 'v4.2 · 12 Nov 2026', current: true }
      ],
      metrics: { closedDays: 14, humanMinutes: 48 }
    },

    /* =========================== MEDICAL =========================== */
    medical: {
      id: 'medical',
      label: { ml: 'ഇൻഷുറൻസ് ബിൽ', en: 'Medical bill' },
      short: { ml: '3,200 ദിർഹം നിരസിച്ചു', en: 'AED 3,200 rejected' },

      chatSub: 'WhatsApp · Malayalam · case SN-2431',
      case: {
        id: 'SN-2431',
        title: { ml: 'ഇൻഷുറൻസ് തർക്കം', en: 'Insurance dispute' },
        meta: { ml: 'ദുബൈ · അൽ ബർഷ · മലയാളം', en: 'Dubai · Al Barsha · Malayalam' },
        tiles: [
          { k: { ml: 'അടിയന്തരത', en: 'Urgency' }, v: 'Low' },
          { k: { ml: 'ഘട്ടങ്ങൾ', en: 'Steps' }, v: '0 / 4' },
          { k: { ml: 'സമയം ലാഭം', en: 'Time saved' }, v: '0 min' }
        ]
      },

      privacy: { ml: 'സ്വകാര്യം · നിങ്ങളും നിങ്ങളുടെ കേസ് വർക്കറും മാത്രം', en: 'Private · only you and your caseworker' },

      voice: {
        sec: 11,
        ml: 'ആശുപത്രി ബിൽ 3,200 ദിർഹം വന്നു. ഇൻഷുറൻസ് മുഴുവൻ കവർ ചെയ്തിട്ടില്ല. എന്താ ചെയ്യേണ്ടത്?',
        en: 'The hospital sent a bill for AED 3,200. My insurance didn’t cover all of it. What should I do?'
      },

      intro: {
        ml: 'ഹലോ, ഞാൻ സനദ്. ബിൽ ഒരുമിച്ച് പരിശോധിക്കാം. എന്റെ ഉത്തരങ്ങൾ ഔദ്യോഗിക വിവരങ്ങളെ അടിസ്ഥാനമാക്കിയതാണ്, നിയമോപദേശമല്ല.',
        en: 'Hello, I’m Sanad. Let’s look at the bill together. My answers come from official information, not legal advice.'
      },
      question: {
        ml: 'ഇൻഷുറൻസ് പോളിസിയും ഇനം തിരിച്ചുള്ള ബില്ലും കൈവശം ഉണ്ടോ?',
        en: 'Do you have the insurance policy and an itemised bill?'
      },
      chips: [
        { label: { ml: 'രണ്ടും ഉണ്ട്', en: 'I have both' }, tag: { ml: 'ബിൽ + പോളിസി', en: 'bill + policy' } },
        { label: { ml: 'ബിൽ മാത്രം', en: 'Bill only' }, tag: { ml: 'പോളിസി ഇല്ല', en: 'no policy' } },
        { label: { ml: 'ഒന്നുമില്ല, സഹായം വേണം', en: 'Neither — help me' }, tag: { ml: 'സഹായം', en: 'help' } }
      ],
      ack: {
        ml: 'നല്ലത്. ഇനം തിരിച്ചുള്ള ബിൽ ഉണ്ടെങ്കിൽ, നിരസിച്ച ഓരോ ഇനവും എന്തുകൊണ്ട് എന്ന് രേഖാമൂലം പറയാൻ ഇൻഷുററിനോട് ആവശ്യപ്പെടാം.',
        en: 'Good. With an itemised bill, your insurer can be asked to explain in writing why each item was rejected.'
      },

      plan: {
        title: { ml: 'നിങ്ങളുടെ പ്ലാൻ', en: 'Your plan' },
        sub: { ml: 'ഏകദേശം 1 ആഴ്ച · 4 ഘട്ടങ്ങൾ', en: 'About 1 week · 4 steps' },
        steps: [
          { ml: 'നിരസിച്ച ഇനങ്ങൾ ബില്ലിൽ അടയാളപ്പെടുത്തുക', en: 'Mark the rejected items on the bill' },
          { ml: 'ഇൻഷുററിന് രേഖാമൂലമുള്ള വിശദീകരണം ആവശ്യപ്പെടുക', en: 'Ask the insurer for a written explanation' },
          { ml: '5 ദിവസത്തിനുള്ളിൽ മറുപടി ഇല്ലെങ്കിൽ DHA-യിൽ പരാതി', en: 'If no reply in 5 working days, complain to the DHA' },
          { ml: 'തുക തിരികെ ലഭിക്കുന്നത് വരെ ഫോളോ-അപ്പ്', en: 'Follow up until the amount is refunded' }
        ]
      },

      source: {
        kicker: { ml: 'ഔദ്യോഗിക വിവരം', en: 'Official rule' },
        title: { ml: 'DHA · ഹെൽത്ത് ഇൻഷുറൻസ് പരാതികൾ', en: 'DHA · Health insurance complaints' },
        rule: {
          ml: 'നിരസിച്ച ഓരോ ഇനത്തിനും രേഖാമൂലമുള്ള വിശദീകരണം 5 പ്രവൃത്തി ദിവസത്തിനുള്ളിൽ നൽകണം. മറുപടി ഇല്ലെങ്കിൽ DHA-യിൽ പരാതി നൽകാം.',
          en: 'The insurer must give a written explanation for each rejected item within 5 working days. If not, you can complain to the DHA.'
        },
        meta: ['DHA', 'v3.1 · 4 Nov 2026', 'checked today'],
        verified: { ml: 'ഉറവിടം ഉറപ്പിച്ചത്', en: 'Verified source' },
        demo: { ml: 'ഡെമോ ഡാറ്റ', en: 'Demo data' },
        note: {
          ml: 'നിങ്ങളുടെ പോളിസിയുടെ വ്യവസ്ഥകൾക്ക് അനുസരിച്ച് ഇത് മാറാം.',
          en: 'Your specific policy terms may change how this applies.'
        }
      },

      consent: {
        title: { ml: 'നിങ്ങളുടെ അനുമതി', en: 'Your consent' },
        sub: { ml: 'ബില്ലും പോളിസിയും സൂക്ഷിക്കാൻ അനുമതി വേണം.', en: 'Storing the bill and policy needs your consent.' },
        items: [
          { ml: 'ബില്ലും പോളിസിയും സൂക്ഷിക്കുക — എൻക്രിപ്റ്റ് ചെയ്തത്', en: 'Keep the bill and policy — encrypted', note: { ml: 'ഇവ ഒരിക്കലും പങ്കിടില്ല.', en: 'Never shared without you.' }, on: true },
          { ml: 'ഇൻഷുററിന് എന്റെ പേരിൽ കത്ത് അയക്കുക', en: 'Send the letter to the insurer in my name', note: { ml: 'കരട് നിങ്ങൾ അംഗീകരിച്ചാൽ മാത്രം.', en: 'Only after you approve the draft.' }, on: true }
        ],
        btn: { ml: 'അനുമതി നൽകുക', en: 'Give consent' },
        foot: {
          ml: 'ഇൻഷുററിനോട് സംസാരിക്കുന്നത് നിങ്ങൾ അനുവദിച്ചാൽ മാത്രം.',
          en: 'We contact the insurer only with your permission.'
        }
      },

      draft: {
        title: { ml: 'കത്തിന്റെ കരട്', en: 'Letter draft' },
        to: 'Health Insurance Dispute · insurer portal',
        subject: { ml: 'നിരസിച്ച ഇനങ്ങൾ · ബിൽ 88213', en: 'Rejected items · bill 88213' },
        body: {
          ml: 'എന്റെ പോളിസി പ്രകാരം ബിൽ 88213-ലെ (3,200 ദിർഹം) ചില ഇനങ്ങൾ കാരണം പറയാതെ നിരസിച്ചിരിക്കുന്നു. ഓരോ ഇനത്തിന്റെയും രേഖാമൂലമുള്ള കാരണം 5 പ്രവൃത്തി ദിവസത്തിനുള്ളിൽ ആവശ്യപ്പെടുന്നു. തിരുത്തിയ സെറ്റിൽമെന്റ് പ്രതീക്ഷിക്കുന്നു.',
          en: 'Under my policy, several items on bill 88213 (AED 3,200) were rejected without explanation. I request a written reason for each rejected item within 5 working days, and a corrected settlement.'
        },
        attachments: [
          { name: 'bill-88213.pdf', size: '820 KB' },
          { name: 'policy.pdf', size: '1.4 MB' }
        ],
        note: {
          ml: 'അയക്കുന്നതിന് മുമ്പ് നിങ്ങൾ വായിക്കണം.',
          en: 'You read it before anything is sent.'
        },
        approve: { ml: 'അംഗീകരിക്കുക', en: 'Approve' },
        edit: { ml: 'തിരുത്തുക', en: 'Edit' },
        approved: { ml: 'നിങ്ങൾ അംഗീകരിച്ചു · അയച്ചത് 10:12-ന്', en: 'Approved by you · sent 10:12' }
      },

      receipt: {
        title: { ml: 'ഇൻഷുററിന് അയച്ചു', en: 'Sent to the insurer' },
        ref: 'INS-55219-2026',
        sub: 'Submitted 10:12 · Insurance dispute',
        body: {
          ml: '5 പ്രവൃത്തി ദിവസത്തിനുള്ളിൽ മറുപടി. ഇല്ലെങ്കിൽ DHA പരാതി ഞാൻ തയ്യാറാക്കും.',
          en: 'Reply due in 5 working days. If it doesn’t come, I’ll prepare the DHA complaint.'
        }
      },

      appointment: {
        title: { ml: 'അപ്പോയിന്റ്മെന്റ്', en: 'Appointment' },
        place: 'DHA Service Centre · Al Barsha',
        sub: '2.1 km · metro 12 min',
        when: { ml: 'വ്യാഴാഴ്ച, 26 നവംബർ · 09:15', en: 'Thursday 26 Nov · 09:15' },
        need: { ml: 'കൊണ്ടുവരിക: എമിറേറ്റ്സ് ഐഡി, ബിൽ പകർപ്പ്', en: 'Bring: Emirates ID, bill copy' },
        confirm: { ml: 'സ്ഥിരീകരിക്കുക', en: 'Confirm' },
        change: { ml: 'മാറ്റുക', en: 'Change' },
        confirmed: { ml: 'സ്ഥിരീകരിച്ചു · കലണ്ടറിൽ ചേർത്തു', en: 'Confirmed · added to your calendar' }
      },

      reminders: {
        title: { ml: 'ഓർമ്മപ്പെടുത്തലുകൾ', en: 'Reminders' },
        sub: { ml: 'ഞാൻ നിങ്ങൾക്ക് വേണ്ടി ഓർക്കും.', en: 'I’ll remember for you.' },
        items: [
          { when: '20 Nov · 09:00', ml: 'മറുപടി വന്നില്ലെങ്കിൽ DHA പരാതി തുടങ്ങും', en: 'DHA complaint starts if there’s no reply' },
          { when: '25 Nov · 18:00', ml: 'അപ്പോയിന്റ്മെന്റ് ഓർമ്മപ്പെടുത്തൽ', en: 'Appointment reminder' }
        ]
      },

      handoff: {
        title: { ml: 'മനുഷ്യ കൈമാറ്റം', en: 'Human handoff' },
        name: 'Mariam Al Suwaidi',
        role: 'DHA complaints · insurance',
        ini: 'MS',
        body: {
          ml: 'DHA പരാതി വിഭാഗത്തിലേക്ക് കൈമാറി. ബിൽ, പോളിസി, ഇൻഷുററുമായുള്ള കത്തിന്റെ സമയരേഖ എന്നിവ അയച്ചു.',
          en: 'Transferred to the DHA complaints team, with the bill, policy and the timeline of your letter to the insurer.'
        },
        shared: [
          { ml: 'ബിൽ + പോളിസി', en: 'Bill + policy' },
          { ml: 'കത്തിന്റെ സമയരേഖ', en: 'Letter timeline' }
        ]
      },

      followup: {
        label: { ml: '6 ദിവസം കഴിഞ്ഞ്', en: '6 days later' },
        text: {
          ml: 'സനദ്. ഇൻഷുററിൽ നിന്ന് മറുപടി വന്നോ? തുക തിരികെ ലഭിച്ചോ?',
          en: 'Sanad here. Did the insurer reply? Has the amount been refunded?'
        },
        yes: { ml: 'തുക കിട്ടി', en: 'Yes — refunded' },
        no: { ml: 'ഇല്ല, DHA-യിൽ പോകണം', en: 'No — go to the DHA' }
      },

      closing: {
        title: { ml: 'കേസ് അടച്ചു', en: 'Case closed' },
        body: {
          ml: 'തുക തിരികെ ലഭിച്ചു. രേഖകൾ ഡൗൺലോഡ് ചെയ്യാം, എപ്പോൾ വേണമെങ്കിലും ഡിലീറ്റ് ചെയ്യാം.',
          en: 'The amount is back with you. Download the records, or delete them whenever you want.'
        }
      },
      alt: {
        ml: 'ശരി. ഞാൻ DHA പരാതി ഇപ്പോൾ ഫയൽ ചെയ്യുന്നു — നിങ്ങൾ ഒന്നും ചെയ്യേണ്ട.',
        en: 'Right. I’m filing the DHA complaint now — you don’t need to do anything.'
      },

      tl: {
        opened:   { ml: 'വോയിസ് നോട്ട് ലഭിച്ചു · മലയാളം', en: 'Voice note received · Malayalam' },
        intake:   { ml: 'വിവരങ്ങൾ ശേഖരിച്ചു · ബിൽ 3,200 ദിർഹം', en: 'Intake complete · AED 3,200 bill' },
        plan:     { ml: 'പ്ലാൻ തയ്യാറായി · 4 ഘട്ടം', en: 'Plan created · 4 steps' },
        source:   { ml: 'വിവരം എടുത്തു · DHA v3.1', en: 'Rule retrieved · DHA v3.1' },
        consent:  { ml: 'അനുമതി രേഖപ്പെടുത്തി', en: 'Consent recorded' },
        filed:    { ml: 'കത്ത് അയച്ചു · INS-55219-2026', en: 'Letter sent · INS-55219-2026' },
        appt:     { ml: 'അപ്പോയിന്റ്മെന്റ് · 26 നവം 09:15', en: 'Appointment · 26 Nov 09:15' },
        rem:      { ml: '2 ഓർമ്മപ്പെടുത്തലുകൾ ക്രമീകരിച്ചു', en: '2 reminders scheduled' },
        handoff:  { ml: 'DHA പരാതി വിഭാഗത്തിലേക്ക് കൈമാറി', en: 'Handed to DHA complaints' },
        followup: { ml: 'ഫോളോ-അപ്പ് · ദിവസം 6', en: 'Follow-up scheduled · day 6' },
        closed:   { ml: 'കേസ് അടച്ചു · തുക തിരികെ ലഭിച്ചു', en: 'Case closed · refund received' }
      },

      risks: [
        { level: '', ml: 'സമയപരിധി', en: 'Deadline', note: { ml: '5 പ്രവൃത്തി ദിവസം മറുപടിക്ക്', en: '5 working days for a reply' } },
        { level: 'ok', ml: 'തുക ചെറുതല്ല', en: 'Amount is material', note: { ml: '3,200 ദിർഹം തിരികെ ലഭിക്കാം', en: 'AED 3,200 is recoverable' } }
      ],
      actions: [
        { ml: 'ബില്ലിലെ നിരസിച്ച ഇനങ്ങൾ അടയാളപ്പെടുത്തുക', en: 'Mark rejected items on the bill' }
      ],
      caseSources: [
        { name: 'DHA · Insurance complaints', meta: 'v3.1 · 4 Nov 2026', current: true }
      ],
      metrics: { closedDays: 6, humanMinutes: 20 }
    },

    /* ============================ SCAM ============================ */
    scam: {
      id: 'scam',
      label: { ml: 'തട്ടിപ്പ് കോൾ', en: 'Scam call' },
      short: { ml: '5,000 ദിർഹം ആവശ്യപ്പെട്ടു', en: 'AED 5,000 demanded' },

      chatSub: 'WhatsApp · Malayalam · case SN-2447',
      case: {
        id: 'SN-2447',
        title: { ml: 'സംശയാസ്പദ കോൾ', en: 'Suspected extortion call' },
        meta: { ml: 'ദുബൈ · ഡെയ്റ · മലയാളം', en: 'Dubai · Deira · Malayalam' },
        tiles: [
          { k: { ml: 'അപായം', en: 'Risk' }, v: 'High' },
          { k: { ml: 'ഘട്ടങ്ങൾ', en: 'Steps' }, v: '0 / 4' },
          { k: { ml: 'സമയം ലാഭം', en: 'Time saved' }, v: '0 min' }
        ]
      },

      privacy: { ml: 'സ്വകാര്യം · നിങ്ങളും നിങ്ങളുടെ കേസ് വർക്കറും മാത്രം', en: 'Private · only you and your caseworker' },

      voice: {
        sec: 16,
        ml: 'ഒരു ഫോൺ കോൾ വന്നു — എന്റെ ഇമിഗ്രേഷൻ റെക്കോർഡിൽ പ്രശ്നമുണ്ടെന്ന് പറഞ്ഞു, 5,000 ദിർഹം ആവശ്യപ്പെട്ടു. ഞാൻ പേടിക്കുന്നു.',
        en: 'Someone called me, said there’s a problem with my immigration record, and demanded AED 5,000. I’m scared.'
      },

      intro: {
        ml: 'ഞാൻ സനദ്. നിർത്തുക — ഒന്നും അയക്കരുത്, OTP പറയരുത്. ഇത് സർക്കാർ ഓഫീസിൽ നിന്നുള്ള കോൾ അല്ല.',
        en: 'Sanad here. Stop — don’t send anything, don’t share an OTP. This is not a call from a government office.'
      },
      question: {
        ml: 'അവർ എന്തെങ്കിലും അയച്ചിട്ടുണ്ടോ, അല്ലെങ്കിൽ നിങ്ങൾ എന്തെങ്കിലും അയച്ചിട്ടുണ്ടോ?',
        en: 'Did they send you anything — or did you send them anything?'
      },
      chips: [
        { label: { ml: 'നമ്പർ മാത്രം', en: 'Just the number' }, tag: { ml: 'കോൾ മാത്രം', en: 'call only' } },
        { label: { ml: 'WhatsApp-ൽ ID അയച്ചു', en: 'They sent an ID on WhatsApp' }, tag: { ml: 'ഐഡി കാർഡ്', en: 'ID card' } },
        { label: { ml: 'ഞാൻ പണം അയച്ചു', en: 'I sent money' }, tag: { ml: 'അടിയന്തരം', en: 'urgent' } }
      ],
      ack: {
        ml: 'ശരി. ഞാൻ ഇപ്പോൾ ഒരു സുരക്ഷാ പ്ലാൻ തരാം — 3 മിനിറ്റിൽ ചെയ്യാം. ഇത് നിങ്ങളുടെ കുറ്റമല്ല.',
        en: 'Okay. Here’s a safety plan you can finish in 3 minutes. This is not your fault.'
      },

      riskCard: {
        title: { ml: 'ഉയർന്ന അപായസൂചന', en: 'High-risk indicators' },
        items: [
          { ml: 'ഫോണിൽ പണം ആവശ്യപ്പെട്ടു — gift card, ക്രിപ്റ്റോ അല്ലെങ്കിൽ വ്യക്തിഗത അക്കൗണ്ട്', en: 'Money demanded by phone — gift card, crypto or a personal account' },
          { ml: 'ഇമിഗ്രേഷൻ റെക്കോർഡ് എന്ന് പറഞ്ഞ് സമ്മർദ്ദം', en: 'Pressure using an “immigration record”' },
          { ml: 'ഉടൻ തീരുമാനം ആവശ്യപ്പെട്ടു, OTP ചോദിച്ചു', en: 'Urgency, then a request for an OTP' }
        ]
      },

      plan: {
        title: { ml: 'സുരക്ഷാ പ്ലാൻ', en: 'Safety plan' },
        sub: { ml: '3 മിനിറ്റ് · 4 ഘട്ടങ്ങൾ', en: '3 minutes · 4 steps' },
        steps: [
          { ml: 'നമ്പർ ബ്ലോക്ക് ചെയ്യുക — മറുപടി നൽകരുത്', en: 'Block the number — don’t reply' },
          { ml: 'സ്ക്രീൻഷോട്ടും നമ്പറും സൂക്ഷിക്കുക', en: 'Save screenshots and the number' },
          { ml: 'Dubai Police eCrime-ൽ റിപ്പോർട്ട് ചെയ്യുക', en: 'Report it to Dubai Police eCrime' },
          { ml: 'പണം അയച്ചിട്ടുണ്ടെങ്കിൽ ബാങ്കിനെ ഉടൻ അറിയിക്കുക', en: 'If you paid, tell your bank immediately' }
        ]
      },

      source: {
        kicker: { ml: 'ഔദ്യോഗിക വിവരം', en: 'Official rule' },
        title: { ml: 'Dubai Police · eCrime', en: 'Dubai Police · eCrime' },
        rule: {
          ml: 'സർക്കാർ ഓഫീസുകൾ ഒരിക്കലും ഫോണിൽ പണമോ OTP-യോ ആവശ്യപ്പെടില്ല. പരാതികൾ eCrime പോർട്ടലിലൂടെ മാത്രം.',
          en: 'Government offices never request money or an OTP by phone. Reports go through the eCrime portal only.'
        },
        meta: ['Dubai Police', 'v2.0 · 20 Oct 2026', 'checked today'],
        verified: { ml: 'ഉറവിടം ഉറപ്പിച്ചത്', en: 'Verified source' },
        demo: { ml: 'ഡെമോ ഡാറ്റ', en: 'Demo data' },
        note: {
          ml: 'നിങ്ങൾ ഒരു കുറ്റവും ചെയ്തിട്ടില്ല — റിപ്പോർട്ട് ചെയ്യുന്നത് സുരക്ഷിതമാണ്.',
          en: 'You have done nothing wrong — reporting is safe.'
        }
      },

      consent: {
        title: { ml: 'നിങ്ങളുടെ അനുമതി', en: 'Your consent' },
        sub: { ml: 'റിപ്പോർട്ടിൽ നിങ്ങളുടെ വിവരങ്ങൾ ഉൾപ്പെടുത്താൻ അനുമതി വേണം.', en: 'The report needs your consent to include your details.' },
        items: [
          { ml: 'എന്റെ പേരിൽ eCrime റിപ്പോർട്ട് ഫയൽ ചെയ്യുക', en: 'File the eCrime report in my name', note: { ml: 'നിങ്ങൾ കരട് കാണും.', en: 'You’ll see the draft first.' }, on: true },
          { ml: 'ബാങ്കിനെ വിവരം അറിയിക്കുക', en: 'Notify my bank', note: { ml: 'പണം അയച്ചിട്ടുണ്ടെങ്കിൽ മാത്രം.', en: 'Only if money was sent.' }, on: false },
          { ml: 'എംപ്ലോയറെ അറിയിക്കരുത്', en: 'Do not inform my employer', note: { ml: 'നിങ്ങൾ തിരഞ്ഞെടുത്താൽ മാത്രം.', en: 'Only if you choose to.' }, on: true, lock: true }
        ],
        btn: { ml: 'അനുമതി നൽകുക', en: 'Give consent' },
        foot: {
          ml: 'അനുമതി ഇല്ലാതെ ഒരു വിവരവും പങ്കിടില്ല.',
          en: 'Nothing is shared without your consent.'
        }
      },

      draft: {
        title: { ml: 'eCrime റിപ്പോർട്ട്', en: 'eCrime report' },
        to: 'Dubai Police — eCrime portal',
        subject: { ml: 'ഫോൺ വഴി പണം ആവശ്യപ്പെട്ട സംഭവം', en: 'Extortion attempt by phone' },
        body: {
          ml: 'ഇന്ന് രാവിലെ ഒരു അജ്ഞാത നമ്പറിൽ നിന്ന് കോൾ വന്നു. എന്റെ ഇമിഗ്രേഷൻ റെക്കോർഡിൽ പ്രശ്നമുണ്ടെന്ന് പറഞ്ഞ് 5,000 ദിർഹം ആവശ്യപ്പെട്ടു. ഞാൻ പണം അയച്ചിട്ടില്ല, OTP നൽകിയിട്ടില്ല. സ്ക്രീൻഷോട്ടുകൾ ഉൾപ്പെടുത്തിയിട്ടുണ്ട്.',
          en: 'I received a call this morning from an unknown number. The caller claimed a problem with my immigration record and demanded AED 5,000. I did not pay and did not share any OTP. Screenshots are attached.'
        },
        attachments: [
          { name: 'call-log.png', size: '96 KB' },
          { name: 'whatsapp-chat.png', size: '212 KB' }
        ],
        note: {
          ml: 'അയക്കുന്നതിന് മുമ്പ് നിങ്ങൾ വായിക്കണം.',
          en: 'You read it before anything is sent.'
        },
        approve: { ml: 'റിപ്പോർട്ട് ഫയൽ ചെയ്യുക', en: 'File the report' },
        edit: { ml: 'തിരുത്തുക', en: 'Edit' },
        approved: { ml: 'റിപ്പോർട്ട് ഫയൽ ചെയ്തു · 11:02', en: 'Report filed · 11:02' }
      },

      receipt: {
        title: { ml: 'eCrime-ൽ ഫയൽ ചെയ്തു', en: 'Filed with eCrime' },
        ref: 'ECR-77120-2026',
        sub: 'Submitted 11:02 · Cybercrime',
        body: {
          ml: 'അന്വേഷണ ഉദ്യോഗസ്ഥൻ ആവശ്യമെങ്കിൽ വിളിക്കും. നമ്പർ ബ്ലോക്ക് ചെയ്തുകഴിഞ്ഞു.',
          en: 'An officer will call if needed. The number is already blocked.'
        }
      },

      appointment: {
        title: { ml: 'അപ്പോയിന്റ്മെന്റ്', en: 'Appointment' },
        place: 'Al Twar Police Station · Cybercrime desk',
        sub: '6.8 km · metro 22 min',
        when: { ml: 'ബുധനാഴ്ച, 19 നവംബർ · 14:00', en: 'Wednesday 19 Nov · 14:00' },
        need: { ml: 'കൊണ്ടുവരിക: എമിറേറ്റ്സ് ഐഡി, ഫോൺ', en: 'Bring: Emirates ID, your phone' },
        confirm: { ml: 'സ്ഥിരീകരിക്കുക', en: 'Confirm' },
        change: { ml: 'മാറ്റുക', en: 'Change' },
        confirmed: { ml: 'സ്ഥിരീകരിച്ചു · കലണ്ടറിൽ ചേർത്തു', en: 'Confirmed · added to your calendar' }
      },

      reminders: {
        title: { ml: 'ഓർമ്മപ്പെടുത്തലുകൾ', en: 'Reminders' },
        sub: { ml: 'ഞാൻ നിങ്ങൾക്ക് വേണ്ടി ഓർക്കും.', en: 'I’ll remember for you.' },
        items: [
          { when: '19 Nov · 12:00', ml: 'പോലീസ് സ്റ്റേഷൻ ഓർമ്മപ്പെടുത്തൽ', en: 'Police station reminder' },
          { when: '22 Nov · 09:00', ml: 'ബാങ്ക് അക്കൗണ്ടും വിസ സ്റ്റാറ്റസും പരിശോധിക്കുക', en: 'Check bank account and visa status' }
        ]
      },

      handoff: {
        title: { ml: 'മനുഷ്യ കൈമാറ്റം', en: 'Human handoff' },
        name: 'Officer K. Al Marri',
        role: 'Dubai Police · eCrime desk',
        ini: 'KM',
        body: {
          ml: 'റിപ്പോർട്ടും തെളിവുകളും കൈമാറി. ബാങ്ക് തടയൽ ആവശ്യമെങ്കിൽ ഉദ്യോഗസ്ഥൻ സഹായിക്കും.',
          en: 'The report and evidence are with the desk. The officer can help with a bank freeze if needed.'
        },
        shared: [
          { ml: 'റിപ്പോർട്ട്', en: 'Report' },
          { ml: 'സ്ക്രീൻഷോട്ടുകൾ', en: 'Screenshots' }
        ]
      },

      followup: {
        label: { ml: '3 ദിവസം കഴിഞ്ഞ്', en: '3 days later' },
        text: {
          ml: 'സനദ്. ആ നമ്പറിൽ നിന്ന് വീണ്ടും വിളിച്ചിട്ടുണ്ടോ? അക്കൗണ്ട് സുരക്ഷിതമാണോ?',
          en: 'Sanad here. Has that number called again? Is your account safe?'
        },
        yes: { ml: 'ഇല്ല, സുരക്ഷിതമാണ്', en: 'No — all safe' },
        no: { ml: 'വീണ്ടും വിളിച്ചു', en: 'They called again' }
      },

      closing: {
        title: { ml: 'കേസ് അടച്ചു', en: 'Case closed' },
        body: {
          ml: 'നല്ലത്. റിപ്പോർട്ട് രേഖ സൂക്ഷിക്കുക — ആവശ്യമെങ്കിൽ ഞാൻ വീണ്ടും തുറക്കാം.',
          en: 'Good. Keep the report record — I can reopen this any time you need.'
        }
      },
      alt: {
        ml: 'ഞാൻ ഉടൻ പോലീസ് ഡെസ്കിനെ അറിയിക്കുന്നു, ബാങ്കിന് തടയൽ അഭ്യർത്ഥന അയക്കുന്നു. നിങ്ങൾ ഒന്നും ചെയ്യേണ്ട.',
        en: 'I’m alerting the police desk now and sending the bank a freeze request. You don’t need to do anything.'
      },

      tl: {
        opened:   { ml: 'വോയിസ് നോട്ട് ലഭിച്ചു · മലയാളം', en: 'Voice note received · Malayalam' },
        intake:   { ml: 'അപായം തിരിച്ചറിഞ്ഞു · ഉയർന്നത്', en: 'Risk classified · high' },
        plan:     { ml: 'സുരക്ഷാ പ്ലാൻ · 4 ഘട്ടം', en: 'Safety plan created · 4 steps' },
        source:   { ml: 'വിവരം എടുത്തു · eCrime v2.0', en: 'Rule retrieved · eCrime v2.0' },
        consent:  { ml: 'അനുമതി രേഖപ്പെടുത്തി', en: 'Consent recorded' },
        filed:    { ml: 'റിപ്പോർട്ട് ഫയൽ ചെയ്തു · ECR-77120-2026', en: 'Report filed · ECR-77120-2026' },
        appt:     { ml: 'അപ്പോയിന്റ്മെന്റ് · 19 നവം 14:00', en: 'Appointment · 19 Nov 14:00' },
        rem:      { ml: '2 ഓർമ്മപ്പെടുത്തലുകൾ ക്രമീകരിച്ചു', en: '2 reminders scheduled' },
        handoff:  { ml: 'eCrime ഡെസ്കിന് കൈമാറി', en: 'Handed to the eCrime desk' },
        followup: { ml: 'ഫോളോ-അപ്പ് · ദിവസം 3', en: 'Follow-up scheduled · day 3' },
        closed:   { ml: 'കേസ് അടച്ചു · സുരക്ഷിതം', en: 'Case closed · safe' }
      },

      risks: [
        { level: 'high', ml: 'സജീവ ഭീഷണി', en: 'Active threat', note: { ml: 'പണം ആവശ്യപ്പെട്ടു · മറുപടി നൽകരുത്', en: 'Money demanded · do not reply' } },
        { level: 'high', ml: 'വിവരങ്ങൾ പങ്കിടരുത്', en: 'Do not share data', note: { ml: 'ഐഡി, OTP, രേഖകൾ ഒന്നും അയക്കരുത്', en: 'No ID, OTP or documents' } }
      ],
      actions: [
        { ml: '19 നവം 14:00-ന് പോലീസ് സ്റ്റേഷനിൽ', en: 'Police station · 19 Nov 14:00' },
        { ml: 'ബാങ്ക് സ്റ്റേറ്റ്മെന്റ് പരിശോധിക്കുക', en: 'Check bank statement' }
      ],
      caseSources: [
        { name: 'Dubai Police · eCrime', meta: 'v2.0 · 20 Oct 2026', current: true }
      ],
      metrics: { closedDays: 3, humanMinutes: 15 }
    }
  }
};
