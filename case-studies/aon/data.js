(function(){
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};
  var ul=function(x){return '<ul>'+x.map(function(i){return '<li>'+i+'</li>'}).join('')+'</ul>'};
  var q=function(n,label){return {file:'trial/q'+(n<10?'0'+n:n)+'.jpg',label:'Q'+n+': '+label}};

  window.CASES.aon={
    slug:'aon', name:'Aon', product:'AI Readiness and Potential (trial)',
    order:2, category:'AI literacy', evidence:'First-hand',
    badges:[['Both parts taken by us on Aon\'s trial link'],['Product described by Aon as in development',true],['Report from our own run included']],
    summary:'Two untimed parts: 50 pairs of statements on willingness to learn, then 50 questions on AI knowledge, judgement and experience.',
    glance:[["Vendor's term","AI readiness; the trial is named AI Literacy Assessment Suite"],
      ["AI-specific content","50 questions: AI knowledge, workplace scenarios and self-ratings"],
      ["Hands-on AI use","None: no AI tool is used in either part"],
      ["Checking AI output","Asked about in scenarios and self-ratings; not performed"],
      ["Feedback to participant","Six-page report: a five-step level per AI area, plus learning resources"],
      ["Time to complete","About 38 minutes stated (13 plus 25); untimed"]],
    facts:[['50','statement pairs on learning style'],['50','AI questions'],['13 + 25 min','times stated on the trial'],['5','AI knowledge areas'],['0','tasks using an AI tool']],
    compare:{
      'Who it is for':'Employers checking the AI readiness of candidates and current staff',
      'Length':'About 38 minutes stated on the trial: 13 for behaviour, 25 for AI. Neither part is timed',
      'What it measures':'Learning agility, growth mindset and agile mindset; plus knowledge of AI in five areas',
      'Question formats':'Pairs of statements on a six-step agreement scale; multiple-choice knowledge questions, workplace scenarios and self-ratings',
      'AI-specific content':'Conceptual understanding, practical application, critical thinking and ethics, data literacy, communication and collaboration',
      'Hands-on AI task':'None',
      'Assessment report':'Six-page AI Readiness Feedback Report for the participant; group report by business unit (flyer)',
      'Feedback to participant':'Yes: written feedback on six learning behaviours, a five-step level for five AI areas, and learning resources',
      'Monitoring':'None on the trial; optional remote monitoring on Aon\'s platform',
      'Price':'Not published'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>Aon\'s flyer says it is "developing a solution" to show how ready a workforce is for AI. It joins a short version of Aon\'s personality questionnaire (ADEPT-15) to a new AI knowledge test. The trial we took calls the pair the "AI Literacy Assessment Suite"; Aon also uses "AI Readiness Assessment". There is no public product page yet.</p>'},
      {type:'callout',html:'<b>Taken by us in November 2026.</b> Both parts were completed on Aon\'s trial link. Answers were entered to move through the screens, so any scores in the resulting report do not describe a real person.'},
      {type:'figure',file:'flyer/model.jpg',caption:'Aon\'s model: behaviour (interest and desire to use AI) plus knowledge and awareness (understanding of AI). From Aon\'s flyer.'},
      {type:'table',title:'The two parts',head:['Part','What it measures','What we saw','Time'],rows:[
        ['Learning Agility (behaviour)','How a person approaches learning and applying new skills such as AI','50 pairs of statements over 10 pages, from a shortened ADEPT-15. None mention AI','13 min stated; untimed'],
        ['AI Awareness Assessment','Ability to understand, use and critically evaluate AI','50 questions: knowledge, workplace scenarios and self-ratings','25 min stated; untimed']]},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['A behaviour part and an AI part, reported together.','Three kinds of AI question: knowledge, workplace scenarios and self-ratings.','Three untimed practice questions before the scored ones.','A report for the individual with learning resources.','A group report that compares business units (flyer).']},
        {title:'What it does not include',items:['No task that uses an AI tool; confirmed on the trial.','No score or feedback on screen at the end; results come only in the report.','No timer, camera or identity check on the trial.','No published validity evidence for the AI test.','No public price or launch date.']}]}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[['Founded','The assessment business began as cut-e, founded in Hamburg in 2002; Aon bought it in May 2017.'],['Owner','Aon plc, Dublin: 2025 revenue $17.2bn, about 60,000 staff, 120+ countries.'],['Where it sits','In Aon\'s Human Capital business, under Talent Solutions.'],['Scale','30 million+ assessments a year in 90 countries and 40+ languages (vendor figures).'],['What else it sells','Personality, ability and situational tests for hiring and development; its flagship personality tool is ADEPT-15.']]},
      {type:'kv',title:'Business model',items:[['Who buys','Large employers, for hiring and for developing current staff. Buyers are heads of HR, talent and learning.'],['Why they buy','Lower cost of pre-selection, fewer interviews and faster hiring (vendor claims). For AI: to see who is ready and where to target training.'],['How it charges','Not published for the AI solution. In Norway, Aon sells prepaid units per candidate (minimum 25) on a 12-month licence; amounts are not public.'],['How it sells','Through Aon\'s regional assessment heads and consultants, plus resellers and paid certification courses for users.']]},
      {type:'prose',title:'Why employers trust it',html:ul(['The Aon name and its consulting relationships with large employers.','ADEPT-15 won the 2016 M. Scott Myers Award from the Society for Industrial and Organizational Psychology, and is reviewed in the Buros Mental Measurements Yearbook.','ISO 27001 security certification; certified by DNV in Norway (2023).','"500+ colleagues with assessment expertise" (vendor statement). Named customers include easyJet, Deloitte and Siemens.','One counterpoint: in May 2024 the ACLU filed a complaint with the US Federal Trade Commission about "bias-free" marketing of ADEPT-15. The outcome was not found.'])},
      {type:'timeline',title:'How that trust was built',items:[['2002','cut-e founded in Hamburg as an online assessment company.'],['2016','ADEPT-15 team wins a professional award for applied research.'],['2017','Aon acquires cut-e (250+ staff, 12 million assessments a year at the time).'],['2018','ISO 27001 certification renewed.'],['2025','Aon article (July) describes new AI literacy assessments.'],['2026','AI readiness assessment offered as a trial suite; no formal launch announcement found.']]},
      {type:'kv',title:'How it is organised',items:[['Assessment science','Business psychologists inside Aon\'s assessment practice. ADEPT-15 was authored by Aon psychologists (Boyce, Caputo, Conway, Capman).'],['Product','Marius Grindeman, Head of Product Strategy, Assessment Solutions, EMEA.'],['Commercial','Regional heads of assessment: John McLaughlin (EMEA, also Chief Commercial Officer), Melissa Champine (North America), Charlotte Schaller (UK).'],['Marketing and brand','Thought-leadership articles, the "On Aon" podcast, annual studies such as the 2026 Human Capital Trends Study, webinars and conferences.'],['Who leads marketing','Not found for the assessment business.']]},
      {type:'prose',title:'Open questions',html:ul(['Is the AI solution released, in pilot or still in development? Aon\'s flyer says "developing".','Aon uses several names for it: AI Readiness, AI Literacy and Fluency, AI Awareness, AI Literacy Assessment Suite.','No validity evidence or technical manual is public for the AI knowledge test.'])},
      {type:'links',title:'Company sources',items:[['Aon acquires cut-e (2017)','https://www.consultancy.uk/news/13493/aon-acquires-psychometric-and-advisory-firm-cut-e'],['Aon 2025 annual report','https://www.sec.gov/Archives/edgar/data/315293/000162828026008116/aon-20251231.htm'],['Aon talent assessment products','https://www.aon.com/en/capabilities/talent-and-rewards/talent-assessment-products-and-tools'],['ADEPT-15 review (Buros)','https://marketplace.unl.edu/buros/test-reviews/alphabetical-list/adaptive-employee-personality-test.html'],['Pricing model, Aon Norway','https://aonassessment.deskpro.com/en-US/kb/articles/var-prismodell'],['ACLU complaint (2024)','https://www.aclu.org/press-releases/aclu-files-ftc-complaint-against-major-hiring-technology-vendor-for-deceptively-marketing-online-hiring-tests-as-bias-free']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'steps',title:'What the participant sees',intro:'Screens from our own run of the trial.',items:[
        {file:'trial/la-instructions.jpg',title:'Part 1 instructions',text:'Four short rules: work behaviour is assessed, pick the statement you agree with more, take as much time as you need, avoid interruptions.'},
        {file:'trial/la-tutorial.jpg',title:'Tutorial and practice pair',text:'An animation shows how to pick a point on the scale between two statements. One practice pair follows before the questionnaire starts.'},
        {file:'trial/ai-intro.jpg',title:'Part 2 introduction',text:'Says the test asks about knowledge of and experience with AI, and offers practice questions that do not count.'},
        {file:'trial/ai-rules.jpg',title:'Rules before the scored questions',text:'50 questions, untimed, "most people finish in less than 30 minutes". Once you move on you cannot go back.'},
        {file:'trial/ai-complete.jpg',title:'End screen',text:'Confirms the responses are saved. No score or feedback is shown on screen.'}]},
      {type:'prose',title:'How the trial runs',html:ul(['The link in Aon\'s flyer opens a privacy notice, an "About You" form and optional background questions. We completed these; they are not shown here.','An "Activity Hub" lists the two parts with stated times: Learning Agility 13 minutes, AI Awareness Assessment 25 minutes. The second part unlocks after the first.','One question per screen in the AI part, five pairs per page in the behaviour part, each with a progress counter.','No timer, camera or identity check on the trial.','After both parts a short optional feedback survey appears, and the report becomes available under "Reports".','On Aon\'s platform generally: 40+ languages, optional remote monitoring, and adjustments such as extra time arranged through the employer.'])}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'prose',title:'Part 1: Learning Agility (behaviour)',html:'<p>Ten pages of five statement pairs, 50 pairs in all. For each pair the person picks one of six points, from "strongly agree" with the left statement to "strongly agree" with the right. The statements are about work habits: finishing tasks, trying new ways of working, curiosity, reacting to setbacks and career ambition. None mention AI.</p>'},
      {type:'figure',file:'trial/la-pairs.jpg',caption:'First page of the behaviour questionnaire, before any answer is chosen.'},
      {type:'table',title:'The three behaviours',intro:'Definitions from Aon\'s group report preview.',note:'The participant report uses six different behaviour names; see the Assessment report tab.',head:['Behaviour','Meaning'],rows:[
        ['Learning agility','How willing a person is to learn and adapt to new ideas and technologies'],
        ['Growth mindset','Belief in improving one\'s skills through effort and learning'],
        ['Agile mindset','Readiness to embrace change and respond quickly to new developments']]},
      {type:'table',title:'Part 2: AI Awareness Assessment',intro:'50 questions in a mixed order. The counts are our own tally from one run; Aon does not publish them.',head:['Kind','Count','Format','Topics, in our words'],rows:[
        ['AI knowledge','18','One best answer from five','What AI is, kinds of machine learning, biased data, improving a prompt, ethical concerns'],
        ['Workplace scenarios','12','Most reasonable action from four','Next step after an AI first draft, using customer data without consent, an AI system that shows bias'],
        ['Self-ratings','20','Five-point scales','How often you use AI and check its output, confidence writing prompts, views on ethics']]},
      {type:'steps',title:'The three practice questions',intro:'Shown before the scored questions, one of each kind.',items:[
        {file:'trial/example-1.jpg',title:'Knowledge',text:'A definition-style question with five options.'},
        {file:'trial/example-2.jpg',title:'Self-rating',text:'How often the person has used AI at work, on a five-point scale.'},
        {file:'trial/example-3.jpg',title:'Workplace scenario',text:'Asked to evaluate a new AI scheduling tool: what is the most reasonable first step? Four options.'}]},
      {type:'gallery',variant:'wide',title:'Knowledge questions',limit:3,items:[q(15,'Improving an incomplete AI answer'),q(19,'Giving an AI tool context'),q(4,'Ethical risk of personalised recommendations'),q(5,'What AI is'),q(10,'How AI helps with learning'),q(16,'Reinforcement learning'),q(18,'Algorithmic transparency'),q(21,'Biased training data'),q(23,'What makes predictions accurate'),q(24,'AI built for one task'),q(25,'What AI cannot do for productivity'),q(35,'Supervised learning'),q(38,'Machine learning versus fixed rules'),q(39,'Natural language processing'),q(44,'AI in decision-making'),q(46,'Benefit of AI translation'),q(47,'Training and test data'),q(49,'Concern with facial recognition')]},
      {type:'gallery',variant:'wide',title:'Workplace scenarios',limit:3,items:[q(1,'Next step after an AI first draft'),q(20,'Collecting customer data without consent'),q(43,'Relying only on AI for strategy'),q(6,'Judging the value of an AI writing tool'),q(9,'Cutting routine communication work'),q(14,'An AI system shows bias'),q(22,'Faster customer service'),q(27,'Version confusion in a shared document'),q(28,'What to ask before training on customer data'),q(37,'Fairness in training data'),q(40,'Falling team morale'),q(41,'An AI model underperforms')]},
      {type:'gallery',variant:'wide',title:'Self-ratings',limit:3,items:[q(7,'How often AI output is reviewed'),q(42,'Confidence writing prompts'),q(31,'Considering ethics in projects'),q(2,'Use of AI in daily life'),q(3,'Confidence explaining AI concepts'),q(8,'Working with others on AI tasks'),q(11,'Enjoyment of learning new AI tools'),q(12,'View on AI in decisions'),q(13,'Confidence explaining data accuracy'),q(17,'AI learning activities in the past year'),q(26,'Time per day using AI'),q(29,'How often AI data is checked'),q(30,'Keeping up with AI news'),q(32,'Spotting tasks AI could improve'),q(33,'Reading charts in AI reports'),q(34,'Comfort judging data quality'),q(36,'AI projects in the past year'),q(45,'Familiarity with AI concepts'),q(48,'AI use in current or past roles'),q(50,'AI use in a typical week')]},
      {type:'chips',title:'The five knowledge areas',note:'From Aon\'s flyer. The test does not show which area a question belongs to.',items:[['Conceptual understanding of AI'],['Practical application of AI'],['Critical thinking and ethics'],['Data literacy'],['Communication and collaboration']]},
      {type:'callout',html:'<b>Seen in the trial.</b> Some knowledge questions use terms such as supervised learning, reinforcement learning, and training and test data. No question asks the person to write a prompt or use an AI tool.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'callout',html:'<b>From our own run.</b> Answers were entered to move through the screens, so the levels shown do not describe a real person. The participant name is removed.'},
      {type:'table',title:'AI Readiness Feedback Report',intro:'A PDF of a cover and six pages. It unlocks on the hub once both parts are complete; nothing is shown on screen before that.',head:['Section','What it shows'],rows:[
        ['Introduction','Explains the two parts and says the report is based only on the person\'s own responses'],
        ['Learning Agility','An overall statement, then six behaviours in words only: Flexibility, Conceptual, Mastery, Ambition, Positivity and Awareness. Each has one tip'],
        ['AI Awareness, overall','A level on a five-step bar (ours showed 5, "High") and a sentence about the share of questions answered correctly'],
        ['AI Awareness, five areas','The same five-step bar for each area, one sentence, and three learning resources such as talks, courses, books and podcasts'],
        ['Conclusion','Four general learning habits, such as trying AI tools directly and sharing what you learn with colleagues']]},
      {type:'figure',file:'report/p4.jpg',caption:'AI Awareness: the overall level and the first two areas, each with three learning resources. From our own run.'},
      {type:'gallery',variant:'doc',title:'The other pages',limit:4,items:[
        {file:'report/p2.jpg',label:'Learning Agility: overall and four behaviours'},
        {file:'report/p5.jpg',label:'AI Awareness: three more areas'},
        {file:'report/p6.jpg',label:'Conclusion'},
        {file:'report/p1.jpg',label:'Introduction'},
        {file:'report/p3.jpg',label:'Learning Agility: two more behaviours'},
        {file:'report/cover.jpg',label:'Cover (name removed)'}]},
      {type:'prose',title:'What we noticed in the report',html:ul(['Learning Agility is reported in words only. AI Awareness uses a five-step level. There are no percentages or raw scores.','No single "AI readiness" score combines the two parts.','The six behaviours named differ from the three in Aon\'s flyer.','The report says the AI level reflects questions "answered correctly". It does not say how the 20 self-rating questions count.','All learning resources are from outside Aon: talks, online courses, a book, podcasts and articles.','Our run showed level 5 in every area, so the wording for lower levels was not seen.'])},
      {type:'figure',title:'Group report',file:'flyer/aggregate-report.jpg',caption:'Preview from Aon\'s flyer: average percentage of correct answers in each knowledge area, the same split by business unit, and how behaviour scores are spread across people.'},
      {type:'prose',title:'Related public statements',html:ul(['Aon Pacific says its AI Readiness Assessment "groups a workforce by how ready people actually are". Among its own Australian staff, 19% came out as "AI Champions".','Aon\'s learning arm lists the deliverables as an assessment, workforce segmentation, a readiness dashboard and executive insights.','On Aon\'s platform generally, results go to the employer, which is expected to pass a feedback report to the individual.'])},
      {type:'callout',html:'<b>Not found.</b> The names of the four lower levels, how self-ratings count towards the level, and a real group report.'}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['Pairing "willingness to learn" with "what you know about AI" in under 40 minutes.','Mixing knowledge, scenarios and self-ratings in one 50-question test.','Scenario questions about first steps and judgement at work.','Practice questions of each kind before the scored ones.','Three outside learning resources for each AI area in the participant report.','A group report that compares business units.']},
        {title:'Questions to discuss',items:['Is a knowledge test enough, or should people also show they can use a tool?','Self-ratings are 20 of the 50 AI questions: how should self-reported use and confidence count?','How much machine-learning vocabulary belongs in a test for non-technical staff?','Should behaviour and knowledge be one score or two?','Which term fits this product best: readiness, fluency or literacy?']}]}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['Aon trial: AI Literacy Assessment Suite','https://maptq.com/homehub/','taken by us in November 2026; needs the link in Aon\'s flyer; all screens and our report PDF are in case-studies/aon'],
        ['Aon flyer: AI Readiness Solution overview (in case-studies/aon)','https://www.aon.com/en/capabilities/talent-and-rewards/talent-assessment-products-and-tools','two pages, received from Aon'],
        ['Aon: AI and workforce skills (July 2025)','https://www.aon.com/en/insights/articles/ai-and-workforce-skills-who-should-act-and-why-now'],
        ['Aon Pacific: from change fatigue to change capability','https://aoninsights.com.au/from-change-fatigue-to-change-capability/'],
        ['Aon Learning Center: AI Workforce Academy','https://www.aonlearningcenter.com/bespoke-solutions/ai-workforce-academy'],
        ['Aon: prepare for your online assessment','https://www.aon.com/en/capabilities/talent-and-rewards/prepare-for-your-online-assessment'],
        ['ADEPT-15 candidate video (1:36)','https://players.brightcove.net/1509269527/default_default/index.html?videoId=6330365378112'],
        ['ADEPT-15 overview, Aon UK','https://www.aon.com/unitedkingdom/trp/talent-tools/adept'],
        ['2026 Human Capital Trends Study','https://aon.mediaroom.com/2026-04-28-Nearly-90-percent-of-companies-believe-people-will-determine-AI-success,-but-far-fewer-are-investing-in-related-people-strategies,-Inaugural-Aon-Study-Finds']]},
      {type:'prose',html:ul(['No public Aon page, video or YouTube demo shows the AI assessment itself; the flyer and our trial run are the evidence.','The names "AI Literacy Report" and the five areas come from the flyer. Question counts by kind are our own tally from one run.'])}
    ]}
    ]
  };
})();
