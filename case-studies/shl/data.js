(function(){
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};
  var ul=function(x){return '<ul>'+x.map(function(i){return '<li>'+i+'</li>'}).join('')+'</ul>'};
  var AIR='https://www.shl.com/hr-priorities/ai-readiness/', GSA='https://www.shl.com/products/assessments/behavioral-assessments/global-skills-assessment-gsa/';

  window.CASES.shl={
    slug:'shl', name:'SHL', product:'AI Readiness profiles (workforce and leader)',
    order:5, category:'AI readiness', evidence:'Desk research',
    badges:[['Screens from SHL\'s public pages and YouTube, captured 23 November 2026'],['Company tab from our own SHL report'],['No test taken by us',true]],
    summary:'AI readiness is read from a 15-minute behaviour questionnaire: no AI quiz and no AI task.',
    glance:[["Vendor's term","AI readiness"],
      ["AI-specific content","No AI test; readiness is read from 8 behavioural skills"],
      ["Hands-on AI use","None"],
      ["Checking AI output","Not tested; \"Thinks critically\" is one of the eight skills"],
      ["Feedback to participant","A development report with tips for the individual"],
      ["Time to complete","About 15 minutes"]],
    facts:[['15 min','questionnaire'],['96','behavioural skills measured'],['8','skills used for AI readiness'],['4','AI readiness factors'],['2','profiles: workforce and leader']],
    compare:{
      'Who it is for':'Large employers: hiring, development, high-potential and succession decisions',
      'Length':'About 15 minutes (Global Skills Assessment)',
      'What it measures':'Workplace behaviours. AI readiness uses 8 of 96 skills in 4 factors: AI literacy, analytical ability, continuous learning, AI promotion.',
      'Question formats':'Pick the statement that describes you best, from three',
      'AI-specific content':'No AI questions as such; statements describe general work behaviour',
      'Hands-on AI task':'None',
      'Assessment report':'Recruiter report with a percentile per skill; development report with tips; team dashboard; leader view',
      'Feedback to participant':'Development report written to the individual',
      'Monitoring':'Nothing specific to this questionnaire; SHL generally offers randomised questions and optional remote monitoring',
      'Price':'No public price for AI readiness. SHL sells by solution and volume; a 2022 UK government price list implies about US$29 per candidate at 5,000 candidates.'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>SHL does not sell a separate AI test. People take its Global Skills Assessment, a 15-minute behaviour questionnaire, and SHL applies an "AI Readiness Profile" to the results. There are two profiles: one for the workforce and one for leaders.</p><p>SHL\'s own line is that the profiles measure "the capabilities employees need to work effectively with AI", described as adaptability, judgment, problem-solving with AI and the confidence to experiment. SHL also states that it "does not measure technical skills or current AI usage".</p>'},
      {type:'figure',title:'The model, in SHL\'s own slide',file:'video/talk-ai-readiness-model.jpg',caption:'Four factors and eight skills. From an SHL talk on YouTube (November 2025).'},
      {type:'table',title:'AI-Ready Workforce Profile: four factors, eight skills',head:['Factor','Skills'],rows:[
        ['AI literacy','Understands AI skills · Applies AI skills'],
        ['Analytical ability','Thinks critically · Reimagines solutions'],
        ['Continuous learning','Embraces new technology · Exhibits a trailblazer mindset'],
        ['AI promotion','Champions AI · Shares AI knowledge']]},
      {type:'table',title:'AI-Ready Leader Profile: four capabilities, eight behaviours',head:['Capability','Behaviours'],rows:[
        ['People leadership','Inspires commitment · Develops and communicates'],
        ['Forward thinking','Imagines and innovates · Embraces challenges and adapts'],
        ['Decision making','Assesses with wisdom · Makes ethical decisions'],
        ['AI collaboration','Fosters an AI-ready climate · Applies network leadership']],
        note:'The workforce profile uses the Global Skills Assessment. The leader profile is measured with SHL\'s personality questionnaire (OPQ) and was built from 1,600 leaders rated by their managers and teams.'},
      {type:'figure',title:'Leader behaviours SHL finds weakest',file:'video/talk-leader-behaviours.jpg',caption:'In SHL\'s data, the grey boxes need the most development: develops and communicates, fosters an AI-ready climate, applies network leadership. From SHL\'s AI-ready leaders webinar (March 2026).'},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['A 15-minute questionnaire that feeds hiring, development and workforce planning.','Separate reports for recruiters, for the individual and for the organisation.','A percentile for each of the eight AI readiness skills.','A matching profile for leaders.']},
        {title:'What it does not include',items:['No questions that test knowledge of AI.','No task using an AI tool, and no check of AI output.','Results rest on how people describe their own behaviour.','No public price, and no public sample of the current AI readiness report.']}]}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'callout',html:'<b>Source.</b> This tab is a short version of our own SHL report (in the ASSESSMENT 3 folder), not fresh research.'},
      {type:'kv',title:'Snapshot',items:[['Founded','1977 in Surrey, UK, by psychologists; first test in 1978, flagship personality questionnaire (OPQ) in 1984.'],['Owner','Exponent Private Equity since 2018, bought from Gartner for US$400m. Owned by five different parties in twenty years.'],['Size','About 2,465 staff in 2025; just over half in India, where engineering and operations are based.'],['Scale','Used by about 80% of the FTSE 100 and over half of the Fortune Global 500.'],['What it does','Measures people for work decisions: hiring, promotion, succession and reskilling. It calls this "talent intelligence".']]},
      {type:'kv',title:'Business model',items:[['Who buys','Global enterprises first; also high-volume employers (banks, contact centres, retail), governments, universities and small firms through an online shop. Buyers are heads of hiring and HR.'],['Why they buy','A standard, defensible signal for hiring and promotion: prediction of performance, efficiency at volume, legal defensibility and comparison with norms.'],['How it charges','Subscriptions by solution and candidate volume; consulting-led programmes; services; and paid training that certifies HR practitioners to use its tests.'],['Reference prices','No global price list. UK government list (2022): about US$4,000 to US$10,000 a year for up to 100 graduate candidates; roughly US$29 per candidate at 5,000. Practitioner certification about US$3,870 a person.']]},
      {type:'prose',title:'Why employers trust it',html:ul(['Academic roots: the founders were publishing psychologists.','Named instruments (OPQ, Verify) that HR professionals learn by name.','Alignment with standards bodies: the Global Skills Assessment holds British Psychological Society Registered Test status, and HR users take SHL qualification courses.','ISO 27001 and SOC 2 security certification; SHL cites 300+ "people scientists" and 15+ validation studies for the questionnaire.','Tests that have stood up to legal and regulatory scrutiny, backed by very large comparison data.'])},
      {type:'timeline',title:'How that trust was built',items:[['1977','Founded as a psychology consultancy that became a test publisher.'],['1984','OPQ personality questionnaire launched; still the flagship.'],['2011','Merger with PreVisor adds a US footprint and volume testing.'],['2012','Bought by CEB for US$660m; passed to Gartner in 2017.'],['2018','Exponent buys SHL from Gartner and relaunches the brand.'],['2020','Acquires Aspiring Minds (India): AI interviewing, simulations, AMCAT.'],['2025','AI readiness model published in October; workforce reports live on SHL\'s platform on 5 December. Named an "AI Trailblazer" by the Josh Bersin Company.'],['2026','AI-Ready Leader profile and a guide for HR leaders released.']]},
      {type:'kv',title:'How it is organised',items:[['Assessment science','An in-house science organisation ("SHL Labs") of psychologists and psychometricians writes the tests and the validity evidence. Sara Gutierrez is Chief Science Officer; Kristin Allen, Director of Psychometrics, and Jeff Johnson, Principal Research Scientist, front the AI readiness research.'],['Product and technology','Brenden Mielke, Chief Product Officer, covers product and science; Engineering builds the platform (TalentCentral+).'],['Commercial','Arthur Rassias, Chief Revenue Officer (global sales); Bryan Whelan, Chief Growth Officer (offering, pricing, go-to-market); Ciara Jordan, Chief Operating Officer (operations, customer services). CEO: Andy Bradshaw.'],['Marketing and brand','No consumer advertising. Built through HR professional channels: research reports and guides, webinars, a virtual summit with Gartner speakers, analyst recognition, case studies and a free practice-test site.'],['Who leads marketing','Marketing sits inside a combined Sales and Marketing team under the Chief Revenue Officer and Chief Growth Officer. No Chief Marketing Officer is listed on SHL\'s leadership page.']]},
      {type:'prose',title:'Open questions',html:ul(['No technical manual found for either AI readiness profile; SHL cites nearly one million questionnaire results and the 1,600-leader study.','Pricing for AI readiness is not published.','Premium pricing is the reason mid-size buyers most often give for choosing alternatives.'])}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'figure',title:'What the participant sees',file:'site/question-screen.jpg',caption:'One question per screen: "Which statement describes you best?" with three statements, a Back button and a progress bar. Source: SHL\'s Global Skills Assessment page.'},
      {type:'prose',html:ul(['Takes about 15 minutes, on SHL\'s TalentCentral+ platform. The AI readiness reports went live there on 5 December 2025.','A practice version ("Video Interview and Global Skills") is on SHL\'s practice-test site; it needs registration.','Screen-reader support, larger print and extra time are available on request.','Languages: 19 to 31, depending on which SHL page is read.','Not found: invitation wording, instruction screens, and whether it is timed.'])},
      {type:'figure',title:'From questionnaire to report',file:'video/talk-report-flow.jpg',caption:'SHL\'s own summary: a 15-minute questionnaire, the eight skills, a personal AI readiness report, then team-level data. From an SHL talk on YouTube.'},
      {type:'steps',title:'What the employer sees',items:[
        {file:'site/report-organisation.jpg',title:'Team dashboard',text:'Headlines such as how many people show a strength in "Embraces new technology", with a button to compare one person with the team.'},
        {file:'site/page-what-it-measures.jpg',title:'Two profiles',text:'SHL\'s AI readiness page presents a workforce profile and a leader profile as one view of the organisation.'}]},
      {type:'prose',title:'Where it is offered',html:'<p>SHL lists AI readiness as available with its solutions for skills development, graduate, volume, professional and manager hiring, high-potential identification, succession planning and leader development.</p>'}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'callout',html:'<b>How to read this tab.</b> SHL does not ask about AI. The questions are general behaviour statements. SHL\'s psychometric model maps the responses to the eight AI readiness skills (shown in the Overview tab) using patterns in how people describe their work habits. The Assessment report tab shows the AI readiness scores that come out of these same behavioural answers.'},
      {type:'prose',title:'Format',html:'<p>People compare short statements about how they behave at work, pick the one most like them, then choose again among those left. SHL calls this a forced-choice format and says it reduces the tendency to give flattering answers. The assessment measures 96 behavioural skills from SHL\'s Universal Competency Framework; eight of those 96 feed the AI Readiness Profile.</p><p>SHL\'s own presenter says the statements are "not talking about AI specifically". The one example SHL shows has three statements: taking responsibility for your actions, adjusting to a listener\'s level of knowledge, and seeking out technology tools to finish work faster. Only the third relates to technology.</p>'},
      {type:'figure',file:'site/question-screen.jpg',caption:'SHL\'s own preview of a question screen. Three behavioural statements; pick the one most like you, then pick again from the two remaining.'},
      {type:'prose',title:'Why these generic statements produce AI readiness scores',html:'<p>SHL\'s model assumes that everyday work behaviours predict how someone will respond to AI. For example, a person who consistently picks statements about seeking out new technology tools and experimenting with unfamiliar methods is likely to score higher on "Embraces new technology" and "Exhibits a trailblazer mindset" than someone who picks statements about following established procedures.</p><p>SHL does not publish the mapping rules, the item bank or the statistical model behind this inference. Its public claim is that the method rests on 15 or more validation studies and nearly one million completed questionnaires.</p>'},
      {type:'table',title:'The eight AI readiness skills and what SHL looks for',intro:'Paraphrased from SHL\'s report previews and published descriptions. The behavioural statements in the questionnaire are designed to surface these patterns without naming AI.',head:['Skill','What SHL looks for in the behavioural answers'],rows:[
        ['Understands AI skills','Understands concepts and methods, sees how tools can save time and support long-term goals'],
        ['Applies AI skills','Takes responsibility for using tools responsibly, checks what the system produces, follows rules'],
        ['Thinks critically','Questions assumptions, weighs evidence, looks beyond the obvious'],
        ['Reimagines solutions','Looks for new ways to solve problems rather than repeating what worked before'],
        ['Embraces new technology','Seeks out unfamiliar tools, experiments with new methods'],
        ['Exhibits a trailblazer mindset','Champions new approaches, comfortable being the first to try something'],
        ['Champions AI','Advocates for AI adoption across the team or organisation'],
        ['Shares AI knowledge','Passes on what they learn to colleagues, builds collective capability']]},
      {type:'figure',title:'Leader profile: personality questionnaire format',file:'site/personality-example.jpg',caption:'SHL\'s public example for the leader profile: blocks of three statements; mark one most like you (M) and one least like you (L). Statements include trying out new activities, considering other people\'s feelings and having original ideas. None mention AI.'},
      {type:'callout',html:'<b>Gap.</b> No public list of the questions exists, and no question tests AI knowledge or asks the person to use an AI tool. SHL\'s practice-test site offers a "Video Interview and Global Skills" test behind a registration wall but does not offer an AI readiness practice test. The methodology that converts behavioural answers into AI readiness percentiles is not published.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'prose',html:'<p>The reports below are produced from the same 15-minute behavioural questionnaire shown in the Sample questions tab. No separate AI test is taken. SHL\'s model reads the pattern of behavioural choices and assigns a percentile for each of the eight AI readiness skills.</p>'},
      {type:'steps',title:'Four outputs from the same answers',intro:'Previews published on SHL\'s AI readiness page.',items:[
        {file:'site/report-recruiter.jpg',title:'Recruiter report',text:'Each skill gets a bar and a percentile (for example 30th percentile for "Understands AI skills"), a definition and a paragraph about the candidate.'},
        {file:'site/report-development.jpg',title:'Development report',text:'Written to the individual ("You use your current job knowledge..."), with practical tips such as noticing repetitive tasks and asking colleagues how they use AI.'},
        {file:'site/report-organisation.jpg',title:'Organisation view',text:'A dashboard of strengths and development needs across a group, in graph or table form.'},
        {file:'site/report-leadership.jpg',title:'Leader view',text:'A radar chart of the eight leader behaviours on a five-point scale, comparing one person with the group.'}]},
      {type:'prose',title:'What stands out in the format',html:ul(['Scores are percentiles: where the person sits against a comparison group.','The same result is worded differently for the recruiter and for the individual.','Development tips are small, concrete actions.','SHL\'s headline finding from its own data: "Only 1 in 3 employees and 1 in 5 leaders are ready for AI". The cut-off behind "ready" is not published.','A full sample AI readiness report is not public; two related public samples are shown below.'])},
      {type:'gallery',variant:'doc',title:'Public sample: AI Skills Candidate Report (2024, 5 pages)',intro:'SHL\'s earlier AI report, published as a sample. Seven skills, each with a 10-point marker, a definition, a sentence about the person and two development tips: applies sensible guardrails, champions AI, embraces AI, engineers prompts, identifies opportunities, integrates solutions, strategically inspired. The current eight-skill profile replaced it.',limit:5,items:[
        {file:'report/ai-skills-p1.jpg',label:'Page 1: cover and instructions'},{file:'report/ai-skills-p2.jpg',label:'Page 2: guardrails, champions AI'},{file:'report/ai-skills-p3.jpg',label:'Page 3: embraces AI, engineers prompts'},{file:'report/ai-skills-p4.jpg',label:'Page 4: opportunities, integrates solutions'},{file:'report/ai-skills-p5.jpg',label:'Page 5: strategically inspired'}]},
      {type:'gallery',variant:'doc',title:'Public sample: Global Skills Development Report (14 pages)',intro:'The report an individual receives from the 15-minute questionnaire: a chart of eight skill areas, then two strengths, two opportunities and tick-box development tips per area, and a personal development plan.',limit:4,items:[
        {file:'report/skills-dev-p04.jpg',label:'Summary of skill areas'},{file:'report/skills-dev-p06.jpg',label:'Detail: strengths, opportunities, tips'},{file:'report/skills-dev-p03.jpg',label:'Introduction and goal setting'},{file:'report/skills-dev-p14.jpg',label:'Personal development plan'},
        {file:'report/skills-dev-p01.jpg',label:'Cover'},{file:'report/skills-dev-p02.jpg',label:'Contents'},{file:'report/skills-dev-p05.jpg',label:'Reflection questions'},{file:'report/skills-dev-p07.jpg',label:'Supporting and co-operating'},{file:'report/skills-dev-p08.jpg',label:'Interacting and presenting'},{file:'report/skills-dev-p09.jpg',label:'Analysing and interpreting'},{file:'report/skills-dev-p10.jpg',label:'Creating and conceptualising'},{file:'report/skills-dev-p11.jpg',label:'Organising and executing'},{file:'report/skills-dev-p12.jpg',label:'Adapting and coping'},{file:'report/skills-dev-p13.jpg',label:'Enterprising and performing'}]}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['AI readiness as a lens on a questionnaire people already take, with no extra test.','A 15-minute, one-question-per-screen format with a progress bar.','A percentile per skill, with a plain definition of each skill.','Two reports from one result: one for the recruiter, one for the individual.','A team dashboard and a separate leader profile.']},
        {title:'Questions to discuss',items:['Is self-described behaviour enough evidence of AI readiness without a knowledge check or a task?','Do we want a leader version as well as a workforce version?','Should results be percentiles against a group, or scores against a standard?','Which term fits this product best: readiness, fluency or literacy?']}]}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['SHL AI Readiness page',AIR,'report previews and profiles'],
        ['SHL Global Skills Assessment page',GSA,'format, timing, question preview'],
        ['SHL practice tests','https://www.shl.com/shldirect/en/practice-tests/'],
        ['Release notes: AI readiness reports (December 2025)','https://support.shl.com/documents/1090/attachments/7316'],
        ['The AI Readiness Guide for HR Leaders (PDF)','https://www.shl.com/assets/premium-content/the-ai-readiness-guide-for-hr-leaders-en.pdf'],
        ['Empowering the Superworker (PDF, skill definitions)','https://www.shl.com/assets/premium-content/Empowering-the-Superworker-Unlocking-Critical-Skills-In-An-AI-Era-v2.pdf'],
        ['Sample development report for the questionnaire (PDF)','https://service.shl.com/docs/Global%20Skills%20Development%20Report%20International%20English.pdf'],
        ['Sample AI Skills Candidate Report (2024, PDF)','https://service.shl.com/docs/Sample_Candidate_sample.candidate@shl931.com_AISkillsCandidateReport_1572760.pdf'],
        ['SHL example questions: personality questionnaire','https://www.shl.com/shldirect/en/example-questions/personality-questionnaire/'],
        ['SHL leadership team','https://www.shl.com/about/company/leadership-team/'],
        ['Video: Building the AI-ready workforce (UAE talk)','https://youtu.be/5p877sj9nOg','model at 10:00, report flow at 21:46'],
        ['Video: AI-Ready Leader','https://youtu.be/9WR4NqDOO6E'],
        ['Video: Global Skills Assessment','https://youtu.be/EfiKV9ig2Hs']]},
      {type:'prose',html:ul(['Your notes (SHL Assessment Offerings and Sample Questions) are filed in case-studies/shl.','Your notes also cover SHL\'s reasoning, personality, coding and call-centre products; they are left out because this review covers non-technical AI-related assessment.','Images in your notes carry a Feishu watermark, so the screens here were captured fresh from SHL\'s public pages.','Company facts come from our own SHL report and were not re-checked today.'])}
    ]}
    ]
  };
})();
