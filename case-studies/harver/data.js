(function(){
  var EX='https://www.harver.com';
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};

  window.CASES.harver={
    slug:'harver', name:'Harver', product:'AI PREVAIL',
    order:13, category:'AI fluency', evidence:'Desk research',
    badges:[['AI PREVAIL launched April 2026'],['HR Executive 2026 Top HR Products winner'],['No test taken by us',true]],
    summary:'A job-relevant AI fluency assessment using interactive simulations that mirror real workplace scenarios, built on four dimensions and scored with a machine-learning engine.',
    glance:[['Vendor\'s term','AI fluency and AI proficiency (uses both terms)'],
      ['AI-specific content','Four dimensions: practical AI judgement, applied AI in role scenarios, learning agility, human-AI collaboration'],
      ['Hands-on AI use','Interactive simulations described; not confirmed whether a live AI tool is provided'],
      ['Checking AI output','Included in practical AI judgement: evaluating outputs, spotting errors, knowing limits'],
      ['Feedback to participant','Not confirmed; employer receives dimension scores and hiring recommendations'],
      ['Time to complete','Not published']],
    facts:[['4','scored dimensions'],['April 2026','AI PREVAIL launched'],['100M+','candidates assessed on the broader Harver platform'],['Top HR','HR Executive 2026 Top HR Products winner'],['Quote','enterprise pricing by request']],
    compare:{
      'Who it is for':'Enterprise hiring teams, especially high-volume roles in contact centres, retail, logistics and professional services',
      'Length':'Not published',
      'What it measures':'Practical AI judgement, applied AI in role scenarios, learning agility, human-AI collaboration',
      'Question formats':'Interactive simulations with realistic workplace scenarios (vendor description)',
      'AI-specific content':'Dedicated AI fluency assessment with four dimensions designed for non-technical roles',
      'Hands-on AI task':'Simulations described as job-relevant; not confirmed whether candidates interact with a live AI tool',
      'Assessment report':'Dimension scores, overall AI fluency rating, hiring recommendations, benchmarking against role norms',
      'Feedback to participant':'Not confirmed',
      'Monitoring':'Not described',
      'Price':'Enterprise pricing by request; no public tiers'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>Harver is an enterprise hiring platform that has assessed over 100 million candidates. In April 2026, it launched <b>AI PREVAIL</b> (Proficiency, Readiness, Evaluation, and Validation of AI Literacy), an assessment that measures whether candidates can work effectively with AI in their actual job context.</p><p>Unlike knowledge-based tests, AI PREVAIL uses interactive simulations that mirror real workplace scenarios. It won the HR Executive 2026 Top HR Products award, chosen by a panel of HR technology experts and practitioners.</p>'},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['A four-dimension framework focused on applied AI use in real job contexts, not abstract knowledge.','Interactive simulations rather than multiple-choice questions.','Role-specific scenario libraries for contact centre, retail, logistics and professional services.','Machine-learning scoring engine for consistency.','Part of a broader platform with cognitive, personality, cultural fit and job simulation assessments.']},
        {title:'What it does not include',items:['No public sample questions, screenshots or demo videos.','Assessment length not published.','No confirmed live AI tool use during the test (simulations could be scripted or interactive).','No public sample report screenshots.','No published validity coefficients for AI PREVAIL specifically.']}]},
      {type:'figure',file:'site/prevail-stats.jpg',caption:'Market context from Harver\'s AI PREVAIL page: 94% of CEOs cite AI as the top in-demand skill (IDC), $5.5T in global losses by 2026 at risk due to AI skills gaps (IDC), and 72% of employers report difficulty hiring for AI skills (Manpower).'},
      {type:'callout',html:'<b>Evidence.</b> Desk research from Harver\'s AI PREVAIL product page, help centre, assessments page, press release and HR Executive award announcement. No test taken. A recorded webinar exists but is gated behind registration.'}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[
        ['Founded','2015 as Harver (originally Seedlink Technology, 2013).'],
        ['Headquarters','Amsterdam, Netherlands and Atlanta, Georgia, US.'],
        ['CEO','Not named publicly; changed leadership after Rubicon acquisition.'],
        ['Funding','Backed by Rubicon Technology Partners; amount not disclosed.'],
        ['Size','Medium (100 to 500 employees per directories).'],
        ['Scale','100M+ candidates assessed on the platform.'],
        ['What else it sells','Cognitive assessments, personality questionnaires, situational judgement tests, cultural fit assessments, job simulations, structured interviews, reference checking, video interviews.']]},
      {type:'kv',title:'Business model',items:[
        ['Who buys','Enterprise HR teams, especially high-volume employers in contact centres, retail, logistics and financial services.'],
        ['Why they buy','To automate and standardise high-volume hiring. Claims to reduce time to hire by 40% and improve quality of hire (vendor statement).'],
        ['How it charges','Enterprise pricing by request. No public tiers.'],
        ['Where the AI features sit','AI PREVAIL is a new assessment module within the existing platform.']]},
      {type:'figure',file:'site/harver-2.jpg',caption:'Harver\'s State of AI Workforce Readiness 2026 report: a research-backed perspective on AI readiness across hiring, talent management and the broader workforce.'},
      {type:'prose',title:'Why employers trust it',html:'<ul><li>100M+ candidates assessed on the platform.</li><li>HR Executive 2026 Top HR Products award.</li><li>Acquired OutMatch (2021) and pymetrics (2022), adding neuroscience-based assessments.</li><li>Customers include McDonald\'s, Booking.com, Valvoline, Arvato, Heineken.</li><li>SOC 2 Type II, GDPR compliant (vendor claim).</li></ul>'},
      {type:'timeline',title:'How that trust was built',items:[
        ['2013','Founded as Seedlink Technology.'],
        ['2015','Rebranded as Harver.'],
        ['2019','Rubicon Technology Partners investment.'],
        ['2021','Acquired OutMatch (structured interviews and assessments).'],
        ['2022','Acquired pymetrics (neuroscience-based assessments).'],
        ['April 2026','AI PREVAIL launched; HR Executive Top HR Products winner.']]},
      {type:'kv',title:'How it is organised',items:[
        ['Assessment science','Acquired pymetrics team (Frida Polli, PhD, neuroscientist). I/O psychology team not individually named for AI PREVAIL.'],
        ['Product and technology','Machine-learning scoring engine. Integrates with major ATS platforms.'],
        ['Commercial','Enterprise sales. Named customers across contact centre, retail, logistics and professional services.'],
        ['Marketing and brand','Positioned as the platform for high-volume hiring. Blog, webinars, HR Executive award.']]},
      {type:'prose',title:'Open questions',html:'<ul><li>No published validity or reliability data for AI PREVAIL specifically.</li><li>No public sample questions, interface screenshots or demo videos (a recorded webinar is gated behind registration).</li><li>Assessment length and question count not disclosed.</li><li>Whether the simulations involve a live AI tool or are scripted scenarios is not confirmed.</li><li>Pillar names differ between the product page and help centre (for example, Applied AI in Role Scenarios versus Applied AI in Context).</li><li>Pricing is fully opaque.</li></ul>'},
      {type:'links',title:'Company sources',items:[
        ['About Harver',EX+'/about/'],
        ['Harver platform',EX+'/platform/'],
        ['Customers',EX+'/customers/']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'table',title:'The four dimensions',head:['Dimension','What it measures'],rows:[
        ['Practical AI judgement','Knowing when to use AI, evaluating AI outputs, recognising errors and limitations, making decisions with AI-generated information.'],
        ['Applied AI in role scenarios','Using AI tools effectively within specific job functions: drafting communications, analysing data summaries, triaging tasks with AI assistance.'],
        ['Learning agility','Adapting to new AI tools and updates, learning from AI interactions, transferring skills across tools.'],
        ['Human-AI collaboration','Knowing when to rely on AI and when to apply human judgement, communicating about AI decisions, maintaining accountability.']],
        note:'From Harver\'s product page and blog posts. These are described as job-relevant, not abstract.'},
      {type:'prose',title:'How it works',html:'<p>The vendor describes AI PREVAIL as using interactive simulations rather than traditional test questions. Candidates work through realistic workplace scenarios that require them to make decisions about AI use, evaluate AI-generated outputs, and collaborate with AI tools.</p><p>Scenarios are role-specific: a contact centre agent might triage customer queries with AI assistance, while a marketing professional might review AI-drafted content. The machine-learning scoring engine evaluates responses for consistency and job relevance.</p>'},
      {type:'figure',file:'site/prevail-dimensions.jpg',caption:'The four dimensions of AI PREVAIL with descriptions: Practical AI Judgment (trust, question and act on AI outputs), Applied AI in Context (use AI tools across job-relevant situations), Learning Agility (adapt as AI tools evolve), and Human-AI Effectiveness (amplify human judgement with AI).'},
      {type:'figure',file:'site/prevail-pillars.jpg',caption:'The four pillars of AI PREVAIL: Practical AI Judgment, Applied AI in Context, Learning Agility and Human-AI Effectiveness. Each pillar measures a distinct aspect of real-world AI readiness.'},
      {type:'figure',file:'site/harver-1.jpg',caption:'Harver\'s Talent Lifecycle platform diagram showing how AI PREVAIL fits alongside cognitive, personality, cultural fit and simulation assessments.'},
      {type:'prose',title:'The wider platform',html:'<p>Harver\'s platform includes cognitive assessments, personality questionnaires, situational judgement tests, cultural fit assessments, job simulations, structured interviews, reference checking and video interviews. AI PREVAIL sits alongside these as an additional module, so employers can combine AI fluency with other selection criteria.</p><p>The pymetrics acquisition (2022) added neuroscience-based gamified assessments that measure cognitive and emotional traits through short games. These are distinct from AI PREVAIL but part of the same candidate experience.</p>'}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'prose',title:'No public sample questions',html:'<p>Harver does not publish sample questions, demo videos or test previews for AI PREVAIL. The '+a('https://harver.com/ai-prevail/','product page')+' describes the framework and four pillars but shows no question content. A '+a('https://harver.com/resources/webinars/ai-prevail-webinar/','recorded webinar')+' promises a live look at the assessment but is gated behind registration.</p>'},
      {type:'table',title:'What the vendor describes',intro:'Scenario types inferred from the four dimensions and role-specific descriptions.',head:['Scenario type','Example context'],rows:[
        ['AI output evaluation','Reviewing an AI-generated customer response for accuracy and tone before sending.'],
        ['Tool selection','Choosing whether to use AI or manual methods for a specific task.'],
        ['Error detection','Spotting factual errors or hallucinations in AI-generated content.'],
        ['Workflow integration','Deciding how to incorporate AI assistance into an existing work process.'],
        ['Ethical judgement','Determining when AI use is inappropriate given privacy, bias or compliance concerns.'],
        ['Collaboration boundary','Knowing when to override an AI recommendation with human judgement.']],
        note:'These scenarios are inferred from the product description. Actual question content is not publicly available.'},
      {type:'callout',html:'The AI PREVAIL product page and help centre describe the four-pillar framework but show no question content, interface screenshots or demo videos. A sales demo or the gated webinar recording would be needed to see the actual simulation interface.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'prose',title:'What employers see',html:'<ul><li><b>Dimension scores:</b> each of the four dimensions scored individually.</li><li><b>Overall AI fluency rating:</b> composite score across all dimensions.</li><li><b>Hiring recommendations:</b> role-specific guidance based on AI fluency results.</li><li><b>Benchmarking:</b> candidate scores compared against role-specific norms.</li><li><b>Combined view:</b> AI PREVAIL results alongside cognitive, personality and other assessment data in one candidate profile.</li></ul>'},
      {type:'prose',title:'What candidates see',html:'<p>Not confirmed. The product page does not describe candidate-facing feedback for AI PREVAIL.</p>'},
      {type:'prose',title:'Scoring methodology',html:'<p>The vendor describes a machine-learning scoring engine that evaluates simulation responses. No published details on scoring rubrics, weighting or norm groups. The pymetrics-inherited approach uses algorithmic fairness constraints (bias auditing), but whether this applies to AI PREVAIL specifically is not confirmed.</p>'}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['Job-relevant simulations rather than abstract knowledge tests: the assessment mirrors real workplace AI use.','Role-specific scenario libraries mean the test adapts to the job, not a generic AI quiz.','Part of a mature platform (100M+ candidates) with established enterprise relationships.','HR Executive Top HR Products award provides third-party validation of the concept.','The pymetrics acquisition brings neuroscience-based assessment expertise to the team.']},
        {title:'Questions to discuss',items:['The least publicly documented product of any vendor reviewed. How much can we evaluate without seeing it?','No public sample questions, screenshots, demo videos or validity data.','Is the interactive simulation genuinely hands-on (live AI tool) or scripted branching scenarios?','Enterprise-only pricing with no self-serve option. Is this accessible for our evaluation?','The pymetrics team\'s expertise is in cognitive and emotional traits, not AI fluency specifically.']}]}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['AI PREVAIL product page','https://harver.com/ai-prevail/'],
        ['AI PREVAIL help centre','https://knowledge.harver.com/hc/en-us/articles/47079361705361-AI-Prevail-AI-Skills-Aptitude-Adaptability-Assessment'],
        ['AI PREVAIL webinar (gated)','https://harver.com/resources/webinars/ai-prevail-webinar/'],
        ['AI PREVAIL press release','https://www.businesswire.com/news/home/20260421417576/en/'],
        ['HR Executive Top HR Products 2026','https://hrexecutive.com/top-hr-products-2026/'],
        ['Assessments overview','https://harver.com/software/assessments/'],
        ['pymetrics acquisition','https://www.harver.com/blog/harver-acquires-pymetrics/']]},
      {type:'prose',html:'<ul><li>No test taken. All information is from public pages, blog posts and the HR Executive award.</li><li>AI PREVAIL has the least public documentation of any vendor reviewed. A sales demo or trial would be needed for deeper evaluation.</li></ul>'}
    ]}
    ]
  };
})();
