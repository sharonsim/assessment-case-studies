(function(){
  var EX='https://www.makipeople.com';
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};

  window.CASES.maki={
    slug:'maki', name:'Maki', product:'AI Proficiency Assessment inside a Hiring OS',
    order:12, category:'AI proficiency', evidence:'Desk research',
    badges:[['AI Proficiency Assessment launched April 2026'],['Four validated dimensions by a Cambridge-led science team'],['No test taken by us',true]],
    summary:'An AI-first hiring platform that added a four-dimension AI proficiency assessment, delivered through its AI screening agent (Shiro) and voice interviewer (Mochi).',
    glance:[['Vendor\'s term','AI proficiency (not literacy: explicitly distinguished by the vendor)'],
      ['AI-specific content','Four dimensions: AI tool agility, human-tool interactivity, ethical use, data and algorithmic literacy'],
      ['Hands-on AI use','Situational judgement tests and structured behavioural grids; conversational tasks coming'],
      ['Checking AI output','Included in human-tool interactivity: critically evaluating and refining outputs'],
      ['Feedback to participant','Instant feedback claimed; details not confirmed'],
      ['Time to complete','Not published']],
    facts:[['4','validated dimensions'],['April 2026','AI proficiency assessment launched'],['80+','enterprise clients in 60+ countries'],['$35M','total funding (Series A led by Blossom Capital)'],['Included','no extra cost for existing customers']],
    compare:{
      'Who it is for':'Enterprise hiring teams doing high-volume screening; existing workforce assessment',
      'Length':'Not published',
      'What it measures':'AI tool agility, human-tool interactivity, ethical use of AI, data and algorithmic literacy',
      'Question formats':'Situational judgement tests, structured behavioural grids, conversational cognitive tasks (coming in Mochi 3.5)',
      'AI-specific content':'Dedicated AI proficiency assessment with four dimensions explicitly designed for non-technical roles',
      'Hands-on AI task':'Not confirmed; described as practical scenarios, not live AI tool use',
      'Assessment report':'Structured results with score bands, radar charts, risk flags, hire recommendation with confidence level (vendor claim)',
      'Feedback to participant':'Instant feedback claimed; not detailed',
      'Monitoring':'Not described',
      'Price':'Included at no extra cost for existing Shiro or Mochi customers; custom pricing'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>Maki is an AI-first hiring platform built around five AI agents. In April 2026, it launched an AI proficiency assessment that measures whether candidates can actually work with AI, not just answer questions about it.</p><p>The vendor explicitly distinguishes "proficiency" from "literacy": it tests applied ability in realistic scenarios, not factual knowledge. The assessment is built into Shiro (the skills screener) and Mochi (the voice interviewer), so it appears as part of a broader candidate evaluation, not a standalone test.</p>'},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['A four-dimension framework developed by a Cambridge-led science team (Dr Aiden Loe, 50+ peer-reviewed papers).','Situational judgement tests with realistic work scenarios.','Structured behavioural grids to surface real past AI use.','Conversational cognitive tasks planned for the next release.','NYC Local Law 144 audit completed (Holistic AI, March 2026); EU AI Act conformity assessment in progress.']},
        {title:'What it does not include',items:['No public sample questions or test preview.','No confirmed live AI tool use during the test (unlike Canditech or Bryq).','No public sample report screenshots.','Assessment length not published.','No YouTube demos; video walkthroughs are registration-walled on a third-party host.']}]},
      {type:'figure',file:'site/ken-assessment-agent.jpg',caption:'Maki\'s Ken AI assessment agent: the deep assessment engine that delivers case studies, simulations and AI proficiency evaluations.'},
      {type:'callout',html:'<b>Evidence.</b> Desk research from Maki\'s website, blog and science page. No test taken. Demo recordings exist on getcontrast.io but require registration.'}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[
        ['Founded','2021 or 2022, Paris, France.'],
        ['CEO','Maxime Legardez Coquin (co-founder).'],
        ['Funding','Series A of about $28.6M (January 2025) led by Blossom Capital with DST Global; about $35M total.'],
        ['Size','Not published.'],
        ['Scale','80+ global enterprises, 60+ countries, 45+ languages.'],
        ['What else it sells','Five AI agents: Shiro (screener), Mochi (voice interviewer), Ken (deep assessment), Kumi (scheduling), Tomo (live interview co-pilot).']]},
      {type:'kv',title:'Business model',items:[
        ['Who buys','Enterprise HR teams doing high-volume hiring.'],
        ['Why they buy','To screen at scale with AI agents. Claims to cut hiring time while maintaining quality (vendor statement).'],
        ['How it charges','Custom pricing only. AI proficiency assessment is included at no extra cost for existing customers.'],
        ['Where the AI features sit','Integrated into Shiro and Mochi; not a standalone product.']]},
      {type:'prose',title:'Why employers trust it',html:'<ul><li>Science team led by Dr Aiden Loe: former Lead Psychometrician at Cambridge Psychometrics Centre, PhD Cambridge, 50+ peer-reviewed papers, John B. Carroll Award 2016.</li><li>Team includes Dr Mollie Tatlow (Senior Psychometrician), Nour Atik (Senior Business Psychologist), Jinji Shen (People Scientist).</li><li>NYC Local Law 144 audited by Holistic AI (March 2026).</li><li>Customer logos include Deloitte, Capgemini, BNP Paribas, Nespresso, PwC, H&M, Dior, IKEA, McDonald\'s.</li><li>G2 rating 4.7 out of 5 from about 100 reviews.</li></ul>'},
      {type:'timeline',title:'How that trust was built',items:[
        ['2021','Founded in Paris.'],
        ['2025','$28.6M Series A from Blossom Capital and DST Global.'],
        ['March 2026','NYC Local Law 144 audit completed.'],
        ['April 2026','AI proficiency assessment launched.']]},
      {type:'kv',title:'How it is organised',items:[
        ['Assessment science','Dr Aiden Loe, Head of Science. 12-step build process with IRT modelling, BARS scoring, bias auditing via DIF analysis. References ISO 10667 and AERA/APA/NCME Standards.'],
        ['Product and technology','Five AI agents, each named and specialised. 30+ ATS integrations.'],
        ['Commercial','Enterprise sales. Named customers across 60+ countries.'],
        ['Marketing and brand','Positioned as "AI-first hiring platform" and "Hiring OS". Blog content distinguishes proficiency from literacy.']]},
      {type:'prose',title:'Open questions',html:'<ul><li>No published validity coefficients or effect sizes for the AI proficiency assessment.</li><li>Assessment length and question count not disclosed.</li><li>Founding year unclear (2021 or 2022 depending on source).</li><li>No public test preview or sample report screenshots.</li></ul>'},
      {type:'links',title:'Company sources',items:[
        ['Company overview',EX+'/product-overview/'],
        ['Science page',EX+'/science/'],
        ['AI proficiency blog post',EX+'/blog/stop-guessing-who-can-work-with-ai/'],
        ['AI assessment page',EX+'/solutions/ai-assessment-software/'],
        ['Series A announcement (UNLEASH)','https://www.unleash.ai/artificial-intelligence/conversational-ai-startup-maki-secures-23-4-million-series-a-funding/']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'table',title:'The four dimensions',head:['Dimension','What it measures'],rows:[
        ['AI tool agility','Learning, adapting to and troubleshooting AI tools, including new and unfamiliar ones.'],
        ['Human-tool interactivity','Prompting, critically evaluating and refining outputs, integrating AI into daily workflow.'],
        ['Ethical use of AI','Awareness of risk and fairness, knowing when not to use AI, understanding consequences.'],
        ['Data and algorithmic literacy','Baseline understanding of how AI works, what affects output, spotting errors. Explicitly not a technical qualification.']],
        note:'From the AI proficiency blog post. The vendor says this is a framework for applied ability, not factual knowledge.'},
      {type:'table',title:'Three assessment methods',head:['Method','How it works','Status'],rows:[
        ['Situational judgement tests','Realistic work scenarios where the candidate decides how to use AI, what to delegate, what to verify.','Live'],
        ['Structured behavioural grids','Surface real past AI use through structured questions, not rehearsed answers.','Live'],
        ['Conversational cognitive tasks','Open-ended, complex problems discussed with an AI interviewer.','Coming in Mochi 3.5']],
        note:'The first two run in Shiro (skills screener); the third will run in Mochi (voice interviewer).'},
      {type:'prose',title:'The wider platform',html:'<p>Maki\'s five AI agents cover the hiring pipeline: Shiro screens skills, Mochi runs voice interviews in 45+ languages, Ken handles deep assessments with case studies and simulations, Kumi schedules interviews from the ATS, and Tomo co-pilots live interviews with real-time transcription and scoring.</p><p>The AI proficiency score appears in the candidate profile alongside other results, so it is part of a holistic view rather than a standalone test.</p>'},
      {type:'figure',file:'site/assessment-page.jpg',caption:'Maki\'s candidate welcome screen with a video introduction. The assessment itself is behind a demo request.'},
      {type:'figure',file:'site/ken-workflow.jpg',caption:'Ken\'s assessment workflow: from job brief through scenario generation, candidate evaluation and structured scoring.'},
      {type:'gallery',title:'Candidate experience (from a Foundever hiring assessment)',items:[
        {file:'site/yt-registration.jpg',caption:'The registration form for a Foundever assessment powered by Maki. Candidates enter their name, email and phone number before starting.'},
        {file:'site/yt-typing-test.jpg',caption:'A timed typing test within the Maki assessment. The candidate copies a customer-service text passage while a countdown timer tracks time remaining.'}]},
      {type:'prose',title:'Compliance',html:'<p>NYC Local Law 144 audited by Holistic AI (March 2026). EU AI Act conformity assessment being finalised. GDPR compliant. ISO 27001 certified. The science team references ISO 10667 and AERA/APA/NCME Standards for test construction.</p>'}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'prose',title:'No public sample questions',html:'<p>Maki does not publish sample questions or offer a public test preview. The blog describes scenario types in general terms: realistic work situations, decisions about AI delegation, evaluation of AI outputs. Demo recordings on getcontrast.io require registration.</p>'},
      {type:'table',title:'What the vendor describes',head:['Scenario type','Example topic'],rows:[
        ['AI delegation decision','Deciding which parts of a task to delegate to AI and which to keep human.'],
        ['Output evaluation','Reviewing AI-generated content for errors, bias or inappropriate conclusions.'],
        ['Tool selection','Choosing the right AI tool for a specific work situation.'],
        ['Ethical judgement','Deciding when not to use AI, even when it could be faster.'],
        ['Workflow integration','Incorporating AI into an existing work process without disrupting quality.']],
        note:'These topics are inferred from the four-dimension framework; actual question content is not publicly available.'},
      {type:'gallery',title:'Assessment screens (from a Foundever hiring assessment)',items:[
        {file:'site/yt-spoken-assessment.jpg',caption:'A spoken language assessment: the candidate listens to an audio prompt and records a verbal response. A progress bar and countdown timer are shown.'},
        {file:'site/yt-personality-question.jpg',caption:'A personality questionnaire using a Likert scale. The question asks how the candidate responds to failure at work, with a seven-point scale from "take a break and try something else" to "try again immediately".'}]},
      {type:'callout',html:'These screens are from a Foundever hiring assessment that uses Maki. The assessment includes spoken language, personality and typing modules. No AI proficiency questions were visible in the walkthrough; the AI assessment module may appear separately.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'prose',title:'What employers see',html:'<ul><li><b>Structured results</b> with clear score bands.</li><li><b>Radar charts</b> showing the four-dimension profile.</li><li><b>Risk flags</b> for areas of concern.</li><li><b>Hire recommendation</b> with confidence level.</li><li><b>Explainable scoring:</b> evidence shown for every score (vendor claim).</li></ul>'},
      {type:'prose',title:'What candidates see',html:'<p>The vendor claims "instant feedback" on its candidate-facing page and "branded, mobile-friendly tasks with clear instructions and immediate feedback" in its FAQ. No details on what the feedback contains.</p>'},
      {type:'prose',title:'Scoring methodology',html:'<p>AI-scored and benchmarked against expert ratings. The science team uses IRT (item response theory) modelling and BARS (behaviourally anchored rating scales) scoring. Bias is audited through DIF (differential item functioning) analysis. No published validity coefficients.</p>'}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['The explicit distinction between proficiency and literacy. Testing applied ability, not factual knowledge.','A Cambridge-led science team with named researchers and published credentials.','Assessment integrated into the hiring flow rather than standalone, reducing candidate friction.','NYC Local Law 144 compliance shows regulatory readiness.','Three different assessment methods (SJT, behavioural grid, conversational) for triangulation.']},
        {title:'Questions to discuss',items:['No public evidence of what the test actually looks like. How much should we trust the framework without seeing the items?','The product is very new (April 2026). How much validation is realistic at this stage?','Integration into the hiring OS means the AI assessment is bundled, not standalone. Is that an advantage or a lock-in risk?','Conversational cognitive tasks are still coming. Should we revisit when Mochi 3.5 launches?']}]}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['AI proficiency blog post',EX+'/blog/stop-guessing-who-can-work-with-ai/'],
        ['AI assessment page',EX+'/solutions/ai-assessment-software/'],
        ['Science page',EX+'/science/'],
        ['Product overview',EX+'/product-overview/'],
        ['Shiro demo (registration required)','https://watch.getcontrast.io/register/maki-people-live-demo-how-science-backed-skill-screening-agents-accelerate-quality-hiring-at-scale'],
        ['Mochi demo (registration required)','https://watch.getcontrast.io/register/maki-people-how-ai-voice-screening-agents-transform-high-volume-recruitment-replay-2025-09-23'],
        ['Series A (Silicon Canals)','https://siliconcanals.com/maki-people-raises-27-8m/']]},
      {type:'prose',html:'<ul><li>No test taken. All information is from public pages and vendor marketing.</li><li>Demo recordings on getcontrast.io require registration and have not been viewed.</li></ul>'}
    ]}
    ]
  };
})();
