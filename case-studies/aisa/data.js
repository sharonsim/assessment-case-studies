(function(){
  var EX='https://aisa.to';
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};

  window.CASES.aisa={
    slug:'aisa', name:'AISA', product:'AI Fluency Assessment',
    order:6, category:'AI fluency', evidence:'First-hand',
    badges:[['Conversational assessment, not a quiz: 14 minutes in our test'],['Free assessment and certificate; $19 AI Fluency Map; enterprise custom'],['No live AI tool used by the candidate during the assessment',true]],
    summary:'A conversational AI fluency assessment that scores five dimensions through an adaptive behavioural interview, using a dual-track architecture with a separate evaluator AI and Claude Opus calibration.',
    glance:[['Vendor\'s term','AI fluency (uses the term explicitly throughout)'],
      ['AI-specific content','Five dimensions: prompting and communication, critical thinking, technical understanding, workflow and application, safety and responsibility'],
      ['Hands-on AI use','No: the candidate talks about AI use, not inside a live AI tool'],
      ['Checking AI output','Critical thinking dimension includes evaluating AI-generated outputs'],
      ['Feedback to participant','Yes: full report with persona, dimension scores, criteria breakdown, evidence quotes and personalised growth plan; free'],
      ['Time to complete','20 to 40 minutes']],
    facts:[['5','scored dimensions, 11 criteria'],['55/100','our test score (Developing tier, The Tactician)'],['14 min','our assessment length, 14 turns'],['3,800+','assessments completed'],['Free','assessment and certificate; paid add-ons from $19']],
    compare:{
      'Who it is for':'Individuals assessing their own AI fluency; enterprise teams benchmarking workforce AI skills',
      'Length':'20 to 40 minutes (adaptive conversation)',
      'What it measures':'Prompting and communication (23%), critical thinking (22%), technical understanding (20%), workflow and application (25%), safety and responsibility (10%)',
      'Question formats':'Adaptive conversation with an AI interviewer; no multiple-choice questions',
      'AI-specific content':'Dedicated AI fluency assessment covering five dimensions and 11 criteria, designed for all roles',
      'Hands-on AI task':'No: the candidate discusses AI use in conversation, but does not interact with a live AI tool during the assessment',
      'Assessment report':'Full report: AI persona, composite score 0 to 100, five-dimension breakdown, 11 criteria scores, evidence quotes from the conversation, personalised growth plan',
      'Feedback to participant':'Yes: comprehensive free report with persona, scores, strengths, gaps and growth plan',
      'Monitoring':'Integrity flags built into the dual-track architecture; claims 98% same or adjacent tier on retest',
      'Price':'Free assessment and certificate. AI Fluency Map $19 (one-time). AI Coach $19 per month. Master bundle $49. Enterprise pricing by request.'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>AISA is a conversational AI fluency assessment that measures how well someone actually works with AI. Instead of multiple-choice questions, it runs a 20-to-40-minute adaptive behavioural interview: a conversationalist AI asks about real AI use, while a separate evaluator AI silently scores every response against a published rubric of 11 criteria across five dimensions.</p><p>The result is a composite AISA Score (0 to 100), an AI persona (one of ten types), and a detailed report with dimension breakdowns, evidence quotes and a personalised growth plan. The assessment, report and LinkedIn certificate are free.</p>'},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['A published, auditable rubric with 11 criteria and five weighted dimensions.','Conversational format that adapts to role and depth, not a fixed question bank.','Free assessment, full report and LinkedIn-ready certificate.','Claims 93% overlap with Anthropic\'s AI Fluency Index and 100% coverage of the US DOL AI Literacy Framework.','Dual-track architecture separating conversation from evaluation for objectivity.','3,800+ assessments completed with 89.5% completion rate.']},
        {title:'What it does not include',items:['No hands-on AI task: candidates talk about AI use, not use a live AI tool.','No published validity coefficients, reliability data or technical manual.','Very new company (founded 2026) with no disclosed funding.','Enterprise product is early: team dashboard described but not publicly demonstrated.','No published adverse-impact data or fairness audits.']}]},
      {type:'figure',file:'site/hero.jpg',caption:'AISA\'s home page: the assessment runs as an adaptive conversation with an AI interviewer, not a quiz. The chat preview shows the conversational interface candidates interact with.'},
      {type:'callout',html:'<b>Evidence.</b> First-hand: we completed the full assessment (scored 55 out of 100, Developing tier, The Tactician persona). Assessment screenshots and report below. Also desk research from AISA\'s product pages, methodology page, sample reports, blog and AI Fluency Index.'}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[
        ['Founded','2026, United Kingdom.'],
        ['Founder','Ozan Dagdeviren (CEO).'],
        ['Funding','Not disclosed; no publicly announced funding rounds.'],
        ['Size','Small (startup; team size not published).'],
        ['Scale','3,800+ assessments completed. Claims professionals from Google, Apple, Mondelez, Reckitt, NY State Office, Cox Communications, Teva UK.'],
        ['What else it sells','AI Fluency Map ($19 one-time), AI Coach on WhatsApp ($19 per month), Master bundle ($49), enterprise team assessments.']]},
      {type:'kv',title:'Business model',items:[
        ['Who buys','Individuals (free assessment) and enterprise teams (custom pricing).'],
        ['Why they buy','To benchmark AI fluency with a conversational assessment that is more valid than quizzes (vendor claim).'],
        ['How it charges','Freemium: assessment and certificate are free. Revenue from AI Fluency Map, AI Coach and enterprise contracts.'],
        ['Where the AI features sit','The assessment itself is an AI product: conversational AI interviewer with AI evaluator and AI calibration.']]},
      {type:'prose',title:'Why employers trust it',html:'<ul><li>Published, auditable rubric with 11 criteria and scoring methodology openly documented.</li><li>Claims cross-referencing against Anthropic\'s AI Fluency Index (93%), US DOL AI Literacy Framework (100% of 25 sub-competencies) and Alan Turing Institute AI Skills for Business (15 of 16 skills).</li><li>UKAI (UK AI) member (vendor claim).</li><li>Advisory board includes Mehmet Yalcin (The Guardian), Andrew Olaleye (Remarkable AI), Dilan Yamunar (EY), Basima Tewfik (MIT Sloan).</li><li>No published validity coefficients, peer-reviewed research or independent audits.</li></ul>'},
      {type:'timeline',title:'How that trust was built',items:[
        ['2026','AISA founded in the UK by Ozan Dagdeviren.'],
        ['2026','AI Fluency Assessment launched (free, conversational format).'],
        ['2026','AI Fluency Index launched with monthly benchmarking reports (N = 1,800+).'],
        ['2026','Enterprise product (AISA for Teams) announced.'],
        ['November 2026','AI Fluency Index November 2026 edition published.']]},
      {type:'kv',title:'How it is organised',items:[
        ['Assessment science','Methodology published on the website. Advisory board with academic and industry figures. No named I/O psychologists or psychometricians.'],
        ['Product and technology','Dual-track AI architecture (conversationalist + evaluator). Claude Opus calibration pass. Built on behavioural science principles (vendor claim).'],
        ['Commercial','Freemium model for individuals; enterprise sales for teams.'],
        ['Marketing and brand','Positioned as the credible alternative to AI quizzes. Active blog, AI Fluency Index benchmarking reports, methodology page.']]},
      {type:'prose',title:'Open questions',html:'<ul><li>No published validity coefficients, reliability data or technical manual.</li><li>No disclosed funding; long-term viability of a free product from an unfunded startup.</li><li>No published adverse-impact or fairness data.</li><li>Advisory board is named but their specific contributions to assessment design are not described.</li></ul>'},
      {type:'links',title:'Company sources',items:[
        ['About AISA',EX+'/about'],
        ['Methodology',EX+'/methodology'],
        ['Enterprise (AISA for Teams)',EX+'/ai-fluency-for-teams']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'table',title:'The five dimensions',head:['Dimension','Weight','What it measures'],rows:[
        ['Prompting & communication','23%','Giving AI clear context, constraints and examples. Refining across turns. Prompt design, iterative dialogue, context and memory management.'],
        ['Critical thinking','22%','Evaluating AI outputs for accuracy, bias and relevance. Source verification, output assessment, limitation awareness.'],
        ['Technical understanding','20%','Knowing how AI tools work, their capabilities and limits. Tool landscape awareness, capability boundaries, integration patterns.'],
        ['Workflow & application','25%','Applying AI to real work: task selection, process integration, output quality. Task-AI fit, process design, quality assurance.'],
        ['Safety & responsibility','10%','Using AI ethically and safely: data privacy, bias awareness, appropriate boundaries.']],
        note:'Each dimension contains two or three criteria (11 total), scored 1 to 10 with behavioural anchors. The composite AISA Score is a weighted sum scaled to 0 to 100.'},
      {type:'table',title:'The 11 criteria',head:['Dimension','Criteria','Weight in dimension'],rows:[
        ['Prompting & communication','Prompt design','30%'],
        ['Prompting & communication','Iterative dialogue','15%'],
        ['Prompting & communication','Context and memory management','15%'],
        ['Critical thinking','Source verification','30%'],
        ['Critical thinking','Output assessment','30%'],
        ['Critical thinking','Limitation awareness','10%'],
        ['Technical understanding','Tool landscape','25%'],
        ['Technical understanding','Capability boundaries','20%'],
        ['Workflow & application','Task-AI fit','30%'],
        ['Workflow & application','Process integration','30%'],
        ['Safety & responsibility','Appropriate use and boundaries','10%']],
        note:'Weights are within-dimension percentages. Full rubric with band descriptions (1 to 10) is published on the AISA website.'},
      {type:'figure',file:'site/methodology.jpg',caption:'AISA\'s methodology page: the rubric is cross-referenced against three independent frameworks. 93% overlap with Anthropic\'s AI Fluency Index, 100% of the US DOL AI Literacy Framework sub-competencies, and 15 of 16 Alan Turing Institute AI Skills for Business.'},
      {type:'prose',title:'The dual-track architecture',html:'<p>AISA separates conversation from evaluation to prevent the bias that occurs when a single system both asks and judges. <b>Track A</b> (the conversationalist) is the warm, adaptive AI the candidate sees: natural dialogue at peer level, with steering notes from the evaluator but no access to scores. <b>Track B</b> (the evaluator) runs silently on every message, extracting evidence and scoring against the rubric using behavioural anchors.</p><p>A third layer, the <b>calibration pass</b>, uses a more capable model (Claude Opus) to review the full transcript and adjust scores the per-turn evaluator may have got wrong, providing disconfirming evidence for every adjustment.</p>'},
      {type:'figure',file:'site/scoring.jpg',caption:'How AISA scores: three layers of scoring (evidence extraction, confidence-weighted aggregation, holistic calibration) and the dual-track architecture separating the conversationalist AI from the evaluator AI.'},
      {type:'table',title:'Score tiers and personas',head:['Tier','Score range','Example personas'],rows:[
        ['Emerging','0 to 27','Bystander, Dabbler'],
        ['Developing','28 to 59','Copy-Paster, Sceptic, Enthusiast'],
        ['Proficient','60 to 79','Tactician'],
        ['Advanced','80 to 91','Builder, Conductor'],
        ['Expert','92 to 100','Oracle, Architect']],
        note:'Ten personas placed on a bell curve at their average score. The candidate receives one persona based on their score and profile.'},
      {type:'figure',file:'site/persona-curve.jpg',caption:'The persona distribution bell curve from AISA\'s home page, showing ten AI personas from Bystander (Emerging) to Architect (Expert), placed at their average scores across the five tiers.'},
      {type:'figure',file:'site/stats.jpg',caption:'Key statistics from the AISA product page: 19-point average gap between self-predicted and actual scores, 98% same or adjacent tier on retest, 89.5% completion rate, 93% grounded in recognised science, 3,000+ assessments.'}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'prose',title:'How the conversation works',html:'<p>AISA does not use pre-written questions. The assessment is an adaptive conversation where the AI interviewer asks about the candidate\'s real AI use, then follows up based on their answers. There is no question bank, no multiple-choice items and no fixed script.</p><p>Before the conversation starts, the candidate enters their role, years of experience, team size and industry. AISA shows three rules: (1) it adapts to whatever you share, (2) no ChatGPT, Claude or other AI helping you (AISA claims it can tell), and (3) answers can be voice or text.</p>'},
      {type:'figure',file:'site/assess-instructions.jpg',caption:'The three things to know before starting: AISA adapts to what you share, no AI assistance allowed, and answers can be voice or text.'},
      {type:'figure',file:'site/assess-start.jpg',caption:'The opening of the assessment: AISA greets the candidate by name and asks about their AI use across roles they have held.'},
      {type:'prose',title:'What AISA asked in our assessment',html:'<p>In our 14-turn assessment as a sales executive, the conversation covered:</p><ul><li><b>AI tool use:</b> which tools the candidate uses and for what tasks (proposals, emails, reports).</li><li><b>Prompt design:</b> how they structure prompts, what context they include, and how they refine outputs.</li><li><b>Workflow integration:</b> how AI fits into their daily work, what they still do manually, and why.</li><li><b>Critical evaluation:</b> how they verify AI output, spot errors, and decide what to trust.</li><li><b>Safety awareness:</b> how they handle client data, internal IP, and AI limitations with stakeholders.</li></ul>'},
      {type:'prose',title:'The mini-game',html:'<p>Partway through the conversation, AISA presented a mini-game: two AI-generated follow-up emails (Output A and Output B) written for a prospect after a demo. The candidate had to pick the better one and explain why. Output A was brief and vague; Output B was specific, referenced details from the demo, and ended with a concrete next step.</p>'},
      {type:'gallery',title:'Mini-game: compare two AI outputs',items:[
        {file:'site/assess-minigame-a.jpg',caption:'Output A: a brief, generic follow-up email with no specific references to the demo.'},
        {file:'site/assess-minigame-b.jpg',caption:'Output B: a detailed follow-up with specific references and a concrete next step.'}],limit:2},
      {type:'prose',title:'How the glass-fill mechanic works',html:'<p>The assessment uses a progress indicator that fills through three stages: Keep Chatting, Keep Going and Solid Report. The conversation continues until the evaluator has enough evidence for a reliable score. In our test, this took 14 turns and 14 minutes. AISA then offered to wrap up or continue for deeper analysis.</p>'},
      {type:'figure',file:'site/assess-wrap.jpg',caption:'The end of the assessment: AISA confirms the report is ready and invites the candidate to end the session.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'prose',title:'What the candidate receives',html:'<p>Every candidate receives a comprehensive, free report immediately after completing the assessment. In our test the report appeared within two minutes of ending the session and included:</p><ul><li><b>AI persona:</b> one of ten types with a description (we received "The Tactician: gets things done with AI, fast and reliably").</li><li><b>Composite AISA Score:</b> 0 to 100 with a tier label and percentile. Ours: 55 out of 100, Developing tier, top 37% of everyone assessed.</li><li><b>Five-dimension breakdown:</b> each dimension scored with sub-criteria. Ours: Prompting and Comms 55, Critical Thinking 62, Technical Understanding 28, Workflow and Application 51, Safety and Responsibility 57.</li><li><b>Evidence quotes:</b> verbatim quotes from the conversation justifying each criterion score, with turn numbers.</li><li><b>AISA certificate:</b> a shareable credential with a verifiable page, valid for 12 months. Includes an email-signature badge.</li><li><b>Leaderboard ranking:</b> position among all candidates (#627 in our case).</li></ul>'},
      {type:'figure',file:'site/report-score.jpg',caption:'Our assessment result: AISA Score 55 out of 100 (Developing tier), top 37% of everyone assessed. The prediction was 63 and the actual was a little under.'},
      {type:'figure',file:'site/report-persona-new.jpg',caption:'AI persona result: "The Tactician" with the tagline "Gets things done with AI, fast and reliably." Includes LinkedIn share and referral options.'},
      {type:'figure',file:'site/report-breakdown-new.jpg',caption:'The five-dimension breakdown with a snake chart: Prompting and Comms 55, Critical Thinking 62, Technical Understanding 28, Workflow and Application 51, Safety and Responsibility 57. Each dimension is expandable.'},
      {type:'figure',file:'site/report-criteria.jpg',caption:'Expanded Prompting and Comms dimension: three sub-criteria (Prompt Design 66%, Iterative Dialogue 45%, Context and Memory Management 45%) with a description of what a strong score looks like and a verbatim evidence quote from the conversation.'},
      {type:'prose',title:'What employers receive (enterprise)',html:'<p>The enterprise product (AISA for Teams) adds a team dashboard with:</p><ul><li><b>Team-level analytics:</b> average scores, dimension breakdowns and skill-gap heatmaps across the team.</li><li><b>Benchmarking:</b> team scores compared against the AISA AI Fluency Index global benchmarks.</li><li><b>Individual reports:</b> the same candidate report, with optional employer access.</li></ul>'},
      {type:'callout',html:'<b>Gap.</b> The enterprise dashboard is described on the product page but no public screenshots or demo are available. Team-level reporting features cannot be verified from desk research alone.'},
      {type:'prose',title:'Scoring methodology',html:'<p>Three layers of scoring, each adding reliability:</p><ol><li><b>Evidence extraction:</b> Track B scores every candidate message against the rubric, extracting verbatim quotes with confidence levels. Evidence is classified as demonstrated, described or managed.</li><li><b>Confidence-weighted aggregation:</b> multiple evidence pieces per criterion are blended by confidence (high, medium, low). Peak performance is weighted alongside sustained performance.</li><li><b>Holistic calibration:</b> Claude Opus reviews the full transcript and adjusts scores, providing disconfirming evidence for every adjustment.</li></ol><p>Each criterion is scored 1 to 10 with behavioural anchors. The composite score is a weighted sum scaled to 0 to 100.</p>'},
      {type:'prose',title:'Additional report features',html:'<p>The report also offers:</p><ul><li><b>Reveal Flow:</b> shows the full conversation and assessment flow.</li><li><b>AI Fluency Map ($19):</b> a personalised deep dive with a learning plan and day-by-day action items.</li><li><b>AI Coach ($19 per month):</b> daily WhatsApp lessons tailored from the assessment conversation.</li><li><b>Scoring Reasoning:</b> shows how 11 criteria were scored across 29 evidence items.</li><li><b>Full Transcript:</b> the complete conversation (29 messages, 14 turns in our case).</li></ul>'}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['Conversational format adapts to each candidate\'s role and depth, avoiding stale question banks.','Published, auditable rubric with 11 criteria and behavioural anchors: unusually transparent for the category.','Dual-track architecture separating conversation from evaluation is a novel approach to assessment objectivity.','Free assessment with comprehensive feedback: the most detailed candidate-facing report of any vendor reviewed.','Claims alignment with three independent frameworks (Anthropic, US DOL, Alan Turing Institute).','AI Fluency Index provides ongoing benchmarking data (average score 48 out of 100, N = 1,800+).']},
        {title:'Questions to discuss',items:['No hands-on AI task: does talking about AI use measure the same thing as doing it?','No published validity coefficients, reliability data or technical manual. How much does the published rubric compensate?','Very new, unfunded startup. What is the risk of relying on a product that may not be sustained?','Claims of framework alignment are self-reported; no independent audit or peer review.','No adverse-impact or fairness data published.']}]}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['AISA home page',EX+'/'],
        ['Methodology',EX+'/methodology'],
        ['Sample assessment reports',EX+'/sample-report'],
        ['AI Fluency Index',EX+'/ai-fluency-index'],
        ['AISA for Teams (enterprise)',EX+'/ai-fluency-for-teams'],
        ['Blog: AI literacy vs AI fluency',EX+'/blog/ai-literacy-test'],
        ['Published rubric',EX+'/rubric'],
        ['About AISA',EX+'/about']]},
      {type:'prose',html:'<ul><li>Assessment taken first-hand (December 2026). Score: 55 out of 100, Developing tier, The Tactician persona. 14-minute conversation, 14 turns.</li><li>Also includes desk research from public pages, methodology page, sample reports, blog posts and the AI Fluency Index.</li><li>The assessment is very new (2026) and the company has no disclosed funding. Claims of framework alignment and scoring reliability are the vendor\'s own and have not been independently verified.</li></ul>'}
    ]}
    ]
  };
})();
