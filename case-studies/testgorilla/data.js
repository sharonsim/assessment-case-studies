(function(){
  var EX='https://www.testgorilla.com';
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};

  window.CASES.testgorilla={
    slug:'testgorilla', name:'TestGorilla', product:'AI Fluency Framework and assessment suite',
    order:9, category:'AI fluency', evidence:'Desk research',
    badges:[['AI Fluency suite launched March 2026'],['Five-pillar framework with an AI Fluent badge'],['Candidate took a TestGorilla assessment (not AI-specific)',true]],
    summary:'A five-pillar AI Fluency Framework tested through conversational AI interviews and simulations, with a badge candidates earn on their profile.',
    glance:[['Vendor\'s term','AI fluency (five-pillar framework)'],
      ['AI-specific content','AI Fluency AI interview, Working with Generative AI test, 70+ role tests with AI questions'],
      ['Hands-on AI use','Conversational AI simulations with scenario-based tasks'],
      ['Checking AI output','Framework pillar: systems thinking and problem-solving includes verification'],
      ['Feedback to participant','Percentage correct, AI-tailored feedback report, AI Fluent badge on profile'],
      ['Time to complete','About 15 minutes for the AI Fluency badge; up to 51 minutes for a full assessment']],
    facts:[['5 pillars','AI Fluency Framework'],['15 min','to earn the AI Fluent badge'],['400+','tests in the library'],['3 levels','Developing, Functional, Advanced'],['From $0','free plan with 10 credits a month']],
    compare:{
      'Who it is for':'Employers screening job candidates; candidates building a profile with verified badges',
      'Length':'AI Fluency AI interview: 17 minutes, 5 questions. Full assessments up to 51 minutes with multiple tests.',
      'What it measures':'Five pillars: applied AI use, learning agility, systems thinking, responsible AI use, human-AI collaboration',
      'Question formats':'Conversational AI interview (spoken or written scenarios), multiple choice, video questions, job simulations',
      'AI-specific content':'Dedicated AI Fluency suite plus AI questions embedded in 70+ role-specific interviews',
      'Hands-on AI task':'Conversational AI simulations with realistic work scenarios (vendor claim)',
      'Assessment report':'Average score, percentile ranking, per-test skill breakdown, AI interview transcripts',
      'Feedback to participant':'Percentage correct, AI-tailored feedback report, AI Fluent badge at the 75th percentile on 3 of 5 pillars',
      'Monitoring':'Not detailed publicly for AI Fluency suite',
      'Price':'Free $0 (10 credits/month), Core from $215/month, Plus from $520/month'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>TestGorilla is a skills-based hiring platform with 400+ tests. In March 2026 it launched a dedicated AI Fluency suite built on a five-pillar framework, adding AI-specific interview questions to its conversational AI technology.</p><p>Candidates who score at or above the 75th percentile on at least 3 of 5 pillars earn an <b>AI Fluent badge</b> on their TestGorilla profile. The badge is a live state: retaking the test after a three-month lock with lower scores removes it.</p>'},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['A published five-pillar AI Fluency Framework with clear definitions and three scoring levels.','An AI Fluent badge that candidates earn and display on their profile.','AI fluency questions embedded in 70+ existing role-specific interviews.','A free plan with 10 credits a month, lowering the barrier to trial.','Published research: a survey of 1,928 hiring leaders on AI fluency in hiring.']},
        {title:'What it does not include',items:['No live AI tools open inside the test (unlike Canditech).','No public sample questions visible without an account.','Proctoring details for the AI Fluency suite are not published.','The badge is binary (earned or not); no granular level shown to employers beyond pass or fail on each pillar.']}]},
      {type:'figure',file:'site/framework-header.jpg',caption:'TestGorilla\'s AI Fluency Framework hero, showing the five pillars and a candidate with AI skill labels.'},
      {type:'callout',html:'<b>Evidence.</b> Desk research from TestGorilla\'s website, blog, framework page and support articles. The user took a TestGorilla assessment for a different role but has not taken the AI Fluency suite.'}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[
        ['Founded','2020, Amsterdam, Netherlands.'],
        ['Founders','Wouter Durville (CEO) and Otto Verhage.'],
        ['Funding','$70M Series A co-led by Atomico and Balderton Capital; about $80M total.'],
        ['Size','Not published; planned to hire 100+ in 2022.'],
        ['What else it sells','400+ skill tests, AI interviews, resume scoring, job simulations, candidate profiles with badges.']]},
      {type:'kv',title:'Business model',items:[
        ['Who buys','Hiring teams screening job candidates, from startups to enterprise.'],
        ['Why they buy','To replace CV screening with verified skills. Claims to eliminate hiring bias (vendor statement).'],
        ['How it charges','Free (10 credits/month), Core from $215/month, Plus from $520/month. Credits: 1 per candidate per test, 2 for AI interviews and simulations.'],
        ['Where the AI features sit','AI Fluency AI interview on Core and Plus. Full AI interview library (100+) and job simulations on Plus only.']]},
      {type:'prose',title:'Why employers trust it',html:'<ul><li>SOC 2 Type 2 certified (vendor statement).</li><li>Published research: State of Hiring for AI Fluency 2026, surveying 1,928 senior hiring leaders.</li><li>Customer logos include Sony, PepsiCo, Bain, Revolut, Oracle, H&M, NHS, PayPal.</li><li>G2 rating 4.5 out of 5 from 1,414 reviews.</li><li>Board includes partners from Atomico and Balderton Capital.</li></ul>'},
      {type:'timeline',title:'How that trust was built',items:[
        ['2020','Founded in Amsterdam.'],
        ['2022','$70M Series A; 5,300+ customers reported.'],
        ['2025','Working with Generative AI test added to the library.'],
        ['March 2026','AI Fluency suite launched: five-pillar framework, AI Fluent badge, 70+ updated role interviews.']]},
      {type:'kv',title:'How it is organised',items:[
        ['Assessment science','Not named publicly. Tests authored by subject-matter experts; the Generative AI test by "Gary R." (data science background).'],
        ['Product and technology','Not named publicly.'],
        ['Commercial','Enterprise sales plus self-serve free and paid plans. ATS integrations on Plus plan (Workday, Greenhouse, Lever, BambooHR, Ashby).'],
        ['Marketing and brand','Positioned as the platform that tests AI fluency, not just AI knowledge. Blog, webinars, published research reports.']]},
      {type:'prose',title:'Open questions',html:'<ul><li>No named I/O psychologist or science team lead found publicly.</li><li>No published validity or reliability figures for the AI Fluency suite.</li><li>Proctoring capabilities for the AI Fluency suite are not detailed.</li><li>Employee count is not published.</li></ul>'},
      {type:'links',title:'Company sources',items:[
        ['About page',EX+'/about-us/'],
        ['Series A announcement',EX+'/blog/testgorilla-secures-70m-series-a-funding-to-help-companies-eliminate-hiring-bias/'],
        ['Pricing',EX+'/pricing/']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'prose',title:'The AI Fluency Framework',html:'<p>TestGorilla published a '+a(EX+'/ai-fluency-framework/','five-pillar AI Fluency Framework')+' that underpins its assessments. Each pillar is scored at three levels: Developing, Functional and Advanced.</p>'},
      {type:'table',title:'The five pillars',head:['Pillar','What it measures'],rows:[
        ['Applied AI use and workflows','Choosing the right tool, breaking work into AI-suitable parts, executing end to end, explaining trade-offs.'],
        ['Learning and digital agility','Adapting as tools and models change, testing and iterating.'],
        ['Systems thinking and problem-solving','Framing ambiguous problems, anticipating downstream impacts, designing verification.'],
        ['Responsible and ethical AI use','Bias, privacy, governance, documenting decisions, implementing safeguards.'],
        ['Human-AI collaboration and communication','Treating AI as a teammate, documenting AI use, knowing when to hand off, when to verify.']],
        note:'Source: TestGorilla AI Fluency Framework page.'},
      {type:'table',title:'The three scoring levels',head:['Level','Description'],rows:[
        ['Developing','Basic tool awareness; needs guidance to verify output.'],
        ['Functional','Independently manages core workflows with reliable results.'],
        ['Advanced','Optimises complex systems and drives impact beyond their own output.']],
        note:'These levels are from the framework; platform scores show percentage correct and percentile ranking.'},
      {type:'prose',title:'How it works for candidates',html:'<p>An employer creates an assessment with up to five tests. The candidate receives a branded email invitation, reviews instructions and topic breakdown before the timer starts, then completes each section. After submission, they can create a TestGorilla profile to access results and earn the AI Fluent badge.</p>'},
      {type:'prose',title:'How it works for employers',html:'<p>The employer enters company details and how AI shows up in the role. TestGorilla recommends matching tests and interview questions. Results show average score, percentile ranking, per-test skill breakdown, time taken, and for AI interviews the full transcript.</p>'},
      {type:'figure',file:'site/skills-spotlight.jpg',caption:'TestGorilla\'s platform view showing AI skill assessments alongside other test categories.'},
      {type:'prose',title:'The AI Fluent badge',html:'<p>Candidates who score at or above the 75th percentile on at least 3 of 5 AI Fluency pillars earn the badge on their profile. It takes about 15 minutes. The badge is a live state, not permanent: retaking after a three-month lock with lower scores removes it.</p>'},
      {type:'gallery',title:'Candidate experience (from a YouTube walkthrough)',items:[
        {file:'site/yt-honesty-agreement.jpg',caption:'The honesty agreement screen shown before a TestGorilla assessment begins. Candidates confirm they will complete the test without outside help.'},
        {file:'site/yt-question-screen.jpg',caption:'A TestGorilla assessment question screen showing a scenario-based question with multiple-choice options, timer and progress indicator.'}]},
      {type:'gallery',title:'Candidate experience walkthrough (from the TestGorilla candidate guide)',items:[
        {file:'site/env-setup.jpg',caption:'Environment setup: camera check, device permissions and hardware checks (display, microphone) before the assessment begins.'},
        {file:'site/practice-questions.jpg',caption:'Practice questions at the start of each test help candidates get used to the format. Answers do not count toward the final score.'},
        {file:'site/skip-question.jpg',caption:'The skip-question confirmation dialog warns that skipped questions cannot be revisited. Skipped questions count as wrong answers.'},
        {file:'site/completion-screen.jpg',caption:'Assessment completion screen with the option to share background information (education, experience, identity) anonymously to support equal opportunities.'},
        {file:'site/feedback-screen.jpg',caption:'Assessment feedback screen where candidates rate their experience from 1 to 5. Feedback is anonymous and not shared with the employer.'},
        {file:'site/results-unlock.jpg',caption:'After submission, candidates can create a TestGorilla profile to access their results and earn the AI Fluent badge.'}]}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'gallery',title:'Working with Generative AI: preview questions',items:[
        {file:'site/preview-q1.jpg',caption:'Q1: Product development manager at a toy company, given access to a generative AI tool for ideation. Four options about how to use the tool strategically.'},
        {file:'site/preview-q2.jpg',caption:'Q2: IT manager whose custom AI tool is not recognising regional language variations. Four options about how to fix the problem.'},
        {file:'site/preview-q3.jpg',caption:'Q3: Creative director using generative AI to create product slogans. Four options about what data to compile first.'},
        {file:'site/preview-q4.jpg',caption:'Q4: Editor at a publishing house using AI for book summaries, criticised for lack of transparency. Four options about the ethical response.'}]},
      {type:'prose',title:'Preview from the test library',html:'<p>TestGorilla publishes four preview questions for its Working with Generative AI test. Each is a scenario-based, single-best-answer question with four options, covering AI strategy, troubleshooting, content creation and ethical responsibility.</p>'},
      {type:'table',title:'Interview approach from the framework blog',intro:'TestGorilla recommends replacing surface-level questions with scenario-based ones.',head:['Stop asking','Start asking'],rows:[
        ['Which AI tools do you use?','Walk me through the last workflow you redesigned with AI. What changed? What did you verify? What would you do differently?'],
        ['How comfortable are you with ChatGPT?','Tell me about a time building with AI when something went wrong rather than right. How did you detect it, what did you change, what did you learn?'],
        ['Do you understand prompt engineering?','Show me a prompt that failed and how you fixed it.']],
        note:'These are illustrative examples from the blog, not actual test items.'},
      {type:'table',title:'Function-specific scenarios mentioned',head:['Function','Scenario topic'],rows:[
        ['Marketing','Auditing AI-generated copy for bias.'],
        ['HR','Redesigning a screening workflow with AI.'],
        ['Finance','Verifying an AI-assisted analysis.']],
        note:'From the AI Fluency for Non-Technical Roles blog post.'},
      {type:'prose',title:'Working with Generative AI test',html:'<p>A 10-minute, intermediate-level test covering: understanding generative AI and its applications, managing generative AI content, ethical considerations and responsible use, AI delegation and collaboration. Format: not confirmed without taking the test.</p>'},
      {type:'callout',html:'Taking the AI Fluency Assessment ourselves would reveal the actual question formats and content. The user has a TestGorilla profile from a previous assessment.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'prose',title:'What employers see',html:'<ul><li><b>Average score:</b> mean across all tests in the assessment.</li><li><b>Percentile ranking:</b> how the candidate compares to other takers.</li><li><b>Per-test breakdown:</b> skill areas within each test.</li><li><b>Time taken:</b> per test.</li><li><b>AI interview transcripts:</b> full responses for conversational assessments.</li><li><b>Resume scoring:</b> raw score and percentile (if enabled).</li></ul><p>Assessment-level PDF reports have been retired; analytics are now in-platform. A '+a('https://assets.ctfassets.net/vztl6s0hp3ro/3uWPFayh9trr4aq184VTbK/51dd8de74729092227d645c8677c453b/Sample-Candidate-PDF.pdf','sample candidate PDF')+' is still available.</p>'},
      {type:'prose',title:'What candidates see',html:'<ul><li><b>Percentage correct</b> per test.</li><li><b>AI-tailored feedback report</b> on newer assessments (vendor claim).</li><li><b>AI Fluent badge</b> on their TestGorilla profile if they meet the threshold.</li></ul>'},
      {type:'gallery',title:'Sample candidate report (Customer Service Manager)',items:[
        {file:'site/report-summary.jpg',caption:'Page 1: candidate summary showing name, overall rating (5 stars), raw score (86%), percentile (87th), completion date, and a reviewer comment recommending an interview.'},
        {file:'site/report-scores.jpg',caption:'Page 3: test scores overview. Culture add (89th percentile, 92% raw) with values and behaviours chips. Customer Service (63rd percentile, 68% raw) with per-skill bar charts showing correct, incorrect and unanswered questions.'},
        {file:'site/report-skills.jpg',caption:'Page 4: Problem Solving (98th percentile, 91% raw) and Communication (98th percentile, 93% raw) with per-skill breakdowns and time taken per test.'}]},
      {type:'callout',html:'This is from a sample Customer Service Manager report, not an AI Fluency assessment. Assessment-level PDF reports have been retired; analytics are now in-platform. The report format may differ for the AI Fluency suite.'}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['A published, structured framework (five pillars) gives employers a shared vocabulary for AI fluency.','The AI Fluent badge is a candidate-facing credential, not just an employer score.','Embedding AI fluency questions in role-specific interviews ties AI skills to job context.','Free tier lowers the barrier: an employer can trial the platform at no cost.','Published research (1,928 hiring leaders) gives the framework external credibility.']},
        {title:'Questions to discuss',items:['The badge is binary (earned or not). Is a more granular score more useful for internal assessment?','No live AI tools in the test. Does testing about AI differ from testing with AI?','No named science team lead or validity data. How much does that matter for a fluency framework?','The three-month lock before retaking: appropriate for a fast-moving field?']}]},
      {type:'prose',title:'Research finding',html:'<p>TestGorilla\'s State of Hiring for AI Fluency 2026 survey (1,928 senior hiring leaders, US and UK): 59% made a bad AI hire in the past year, 53% now prioritise AI fluency over domain expertise, 95% list AI fluency as a hiring requirement, and 54% named defining AI fluency for non-technical roles as the top challenge.</p>'}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['AI Fluency Framework',EX+'/ai-fluency-framework/'],
        ['AI Fluency for Non-Technical Roles (blog)',EX+'/blog/ai-fluency-non-technical-roles/'],
        ['State of Hiring for AI Fluency 2026',EX+'/talent-discovery/state-hiring-ai-fluency/'],
        ['Working with Generative AI test',EX+'/test-library/software-skills-tests/generative-ai-test/'],
        ['AI Fluency AI interview',EX+'/ai-interviews-library/situational-judgment-tests/ai-fluency/'],
        ['Pricing',EX+'/pricing/'],
        ['Sample candidate PDF','https://assets.ctfassets.net/vztl6s0hp3ro/3uWPFayh9trr4aq184VTbK/51dd8de74729092227d645c8677c453b/Sample-Candidate-PDF.pdf'],
        ['Press release: State of Hiring for AI Fluency','https://www.businesswire.com/news/home/20260506155219/en/']]},
      {type:'prose',html:'<ul><li>The user received an assessment invitation from TestGorilla for a different role and completed it. The AI Fluency suite has not been taken.</li><li>No public sample questions are available without signing in.</li></ul>'}
    ]}
    ]
  };
})();
