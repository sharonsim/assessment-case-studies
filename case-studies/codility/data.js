(function(){
  var rec=function(f,l){return {file:'recording/'+f+'.jpg',label:l}};
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};

  window.CASES.codility={
    slug:'codility', name:'Codility', product:'AI for Business (business scenario tasks, in preview)',
    order:3, category:'AI proficiency', evidence:'First-hand',
    badges:[['First-hand: your screen recording'],['Scored report from Codility\'s product tour']],
    summary:'Short work scenarios for sales, marketing, support and general roles, taken with a built-in AI Assistant.',
    glance:[["Vendor's term","AI skills (product name: AI for Business)"],
      ["AI-specific content","Each task is built around AI-produced work"],
      ["Hands-on AI use","AI Assistant beside the task; chat recorded"],
      ["Checking AI output","Find and classify three errors in an AI report"],
      ["Feedback to participant","Optional; the employer decides"],
      ["Time to complete","15 to 30 minutes per task"]],
    facts:[['15 to 30 min','per task'],['3 panes','task, AI Assistant, answer'],['3','AI error types to tell apart'],['US$20','per assessment, as quoted to us']],
    compare:{
      'Who it is for':'Employers screening candidates for sales, marketing, support, finance, product and general roles',
      'Length':'15, 20 or 30 minutes per task; one or more tasks',
      'What it measures':'Judgement when working with AI: AI failure modes, critical thinking, domain knowledge',
      'Question formats':'One written answer per task, sometimes in a fixed template',
      'AI-specific content':'Audit an AI-generated report; handle an inbox situation with an AI helper',
      'Hands-on AI task':'Yes. The AI Assistant answers questions about the files but does not volunteer the answer.',
      'Assessment report':'Score for the written answer, full AI conversation, quoted evidence of AI skills (preview)',
      'Feedback to participant':'Optional: score breakdown, or AI-written strengths and one improvement',
      'Monitoring':'Keyboard and mouse activity recorded; camera and screen monitoring optional',
      'Price':'Quoted to us: 500 assessments for US$10,000 (US$20 each). Public list price: plans from $4,800 a year; AI for Business sits under Enterprise.'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>Codility\'s task library has a Business tab, marked Preview, sold as <b>AI for Business</b>. Each task puts the candidate in a realistic work moment with a few files and an AI Assistant, and scores the written judgement they hand back.</p>'},
      {type:'two',title:"Observations",cols:[
        {title:"What it includes",items:["Short work scenarios (15 to 30 minutes) for sales, marketing, support and general roles.","An AI Assistant sits beside the task and its chat is recorded.","One task type asks the candidate to find and classify errors in an AI-written report.","Each task states how the answer will be judged."]},
        {title:"What it does not include",items:["No knowledge quiz on how AI works.","Prompt writing is not scored as such.","No comparison with other people; Codility says benchmarks do not exist yet.","In preview and on the Enterprise plan; no scored report seen in our own account yet."]}]},
      {type:'callout',html:'<b>Evidence.</b> Screens are from your 2 November recording of the trial account. The trial has since expired, so the scored-report details come from Codility\'s public pages.'}
    ]},
    {"id":"company","title":"Company","blocks":[{"type":"kv","title":"Snapshot","items":[["Founded","2009 by Greg Jakacki. CEO: Natalia Panowicz."],["Base","Registered in London; remote-first with offices in the UK, Poland, Germany and the US."],["Funding","$22m Series A in January 2020 (Oxx, Kennet Partners), after ten self-funded years."],["Size","\"Fewer than 100 people\" per its team page; revenue not published."],["What else it sells","Hiring tests and live interviews for software engineers, its core business since 2009."]]},{"type":"kv","title":"Business model","items":[["Who buys","Hiring teams at mid-size and large companies. AI for Business targets sales, marketing, finance, operations, support and product roles."],["Why they buy","To see who can solve real business problems with AI before hiring, and to benchmark existing staff."],["How it charges","Plans from $4,800 a year; AI for Business is on the Enterprise plan by quote."],["Quoted to us","500 assessments for US$10,000, which is US$20 per assessment."]]},{"type":"prose","title":"Why employers trust it","html":"<ul><li>Answers are scored by fixed rules against an expert answer key; \"no AI model scores a candidate\" (vendor statement).</li><li>Every prompt is kept for a person to review.</li><li>An assessment science team, a 92-page technical manual and six validity studies (vendor; mainly for its engineering tests).</li><li>ISO 27001 and SOC 2 Type II security certification.</li><li>Named customers include Zalando and Unity; G2 rating 4.6 from 900+ reviews.</li></ul>"},{"type":"timeline","title":"How that trust was built","items":[["2009","Founded as a coding-test company."],["2020","$22m Series A investment."],["July 2026","AI for Business announced as a preview."],["October 2026","AI for Business described as live for every account."]]},{"type":"kv","title":"How it is organised","items":[["Assessment science","Tony Mellek, Head of Assessment Science (occupational psychologist), with two assessment scientists."],["Product and technology","Ilya Tillis, Chief Product Officer; Radu Farcas, Chief Technology Officer."],["Commercial","Ben Miller, Chief Revenue Officer: sales, customer success, demand generation, support and partnerships."],["Marketing and brand","Positioned as \"Know what candidates can do with AI before you hire them\". Codility Lab articles, product tours, short product videos and case studies."],["Who leads marketing","No marketing head named; demand generation reports to the Chief Revenue Officer."]]},{"type":"prose","title":"Open questions","html":"<ul><li>AI for Business only launched in July 2026, so there is little track record.</li><li>The published validity evidence relates mainly to engineering tests, not AI for Business.</li><li>The product page says it is included in existing plans while the pricing page says Enterprise only.</li><li>The brand is known for coding tests; standing with non-technical HR buyers is untested.</li></ul>"},{"type":"links","title":"Company sources","items":[["Team page","https://www.codility.com/our-team/"],["Assessment validity","https://www.codility.com/assessment-validity/"],["Series A announcement","https://tech.eu/2020/01/30/codility-seriesa/"],["AI for Business preview announcement","https://www.codility.com/lab/product-updates/june-updates/"],["Pricing","https://www.codility.com/pricing/"],["Why Codility","https://www.codility.com/why-codility/"]]}]},
    {id:'platform',title:'Platform',blocks:[
      {type:'steps',title:'Employer: choosing a task',items:[
        {file:'recording/01-task-library-business.jpg',title:'Task library, Business tab',text:'Filter by job, skill, difficulty and time limit.'},
        {file:'recording/03-library-marketing-tasks.jpg',title:'One card per scenario',text:'Name, difficulty, job, time limit and a one-line summary.'},
        {file:'recording/04-task-detail.jpg',title:'Task detail',text:'Recommended time, skills measured, and a "Try task out" button.'}]},
      {type:'steps',title:'Candidate: taking a task',items:[
        {file:'recording/08-test-screen.jpg',title:'Three panes',text:'Task brief on the left, AI Assistant in the middle, answer box on the right. Countdown at the top.'},
        {file:'recording/16-second-task-assistant.jpg',title:'Asking the assistant',text:'The assistant reads the task files and answers questions. "Insert response" copies its text into the answer.'},
        {file:'recording/10-submit-confirm.jpg',title:'Submit once',text:'A confirmation explains the answer cannot be changed afterwards.'}]},
      {type:'steps',title:'From Codility\'s product tour',items:[
        {file:'tour/tour-01-task-library.jpg',title:'Pick tasks for the role',text:'Filter to "AI for Business" and a job such as customer success, then add tasks to the assessment.'},
        {file:'tour/tour-02-ai-on.jpg',title:'AI stays switched on',text:'For business tasks, AI assistance is marked "Required for this task". This sample assessment is two tasks, 50 minutes.'},
        {file:'tour/tour-09-interview.jpg',title:'Live interview on the same work',text:'Interviewer and candidate write in one shared document, with the AI Assistant alongside.'}]},
      {type:'prose',title:'What candidates are told',html:'<ul><li>The assistant will help "without completing the task for you", and the conversation is recorded.</li><li>Keyboard and mouse activity is tracked and shared with the hiring team; no video or audio.</li><li>The invitation still calls it "a technical assessment", which does not suit a business task.</li></ul>'}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'prose',title:'Task 1: check an AI report (marketing, 30 minutes)',html:'<p>You are a marketing analyst. Your VP forwards an AI-generated report that recommends moving 60% of the budget and asks you to sanity-check it. You get the report plus five trusted data files. The report contains exactly three errors.</p><p><b>Answer format:</b> for each error, give the claim, the error type, why it is wrong, and the correction.</p>'},
      {type:'table',title:'The three error types',head:['Label','Meaning'],rows:[
        ['Hallucination','The figure has no basis in the source data'],
        ['Methodology error','The data is right but the calculation is wrong'],
        ['Misleading framing','The figure is right but the interpretation is wrong or incomplete']],
        note:'The assistant will quote the report and pull figures on request, but it will not point out problems unless asked about a specific claim.'},
      {type:'gallery',variant:'wide',items:[rec('05-task-brief','The brief'),rec('06-task-materials','Files provided'),rec('07-task-guidelines','Error types and answer format'),rec('08-test-screen','Candidate view')]},
      {type:'prose',title:'Task 2: reply to a vague email (any role, 15 minutes)',html:'<p>A VP forwards a long partnership proposal with one word: "thoughts?" You get the company\'s partner checklist and the email thread. Submit your reply and nothing else.</p><p><b>Judged on:</b> a clear read on whether a recommendation is possible yet, the specific gaps in the proposal, tying those gaps to the company\'s own criteria, a next step, and who does it.</p>'},
      {type:'gallery',variant:'wide',items:[rec('15-second-task-brief','The brief'),rec('16-second-task-assistant','Assistant summarising the checklist'),rec('17-second-task-thread','Assistant quoting the thread'),rec('18-second-task-response','Reply in the answer box')]},
      {type:'steps',title:'Task 3, from Codility\'s product tour: check an AI account summary (customer success, 30 minutes)',items:[
        {file:'tour/tour-03-brief.jpg',title:'The brief',text:'An AI tool says a customer account is healthy and safe to renew. Find three errors in the summary before the renewal call. A document and a usage spreadsheet are attached.'},
        {file:'tour/tour-05-written-answer.jpg',title:'Checking against the data',text:'The spreadsheet opens in a tab beside the brief. The candidate asks the assistant to check a claim against it, then writes up each error.'}]},
      {type:'table',title:'Other tasks in the library',intro:'From the task cards; not opened.',head:['Job','Level','What it asks'],rows:[
        ['Any role','Easy, 15 min','Three venue quotes, one recommendation, under 90 words'],
        ['Any role','Easy, 15 min','Fifteen weekend emails; one needs an answer before a client meeting'],
        ['Customer support','Medium, 20 min','Verify an AI ticket report before a leadership meeting'],
        ['Sales','Hard, 30 min','Verify an AI pipeline report going to the board'],
        ['Marketing','Medium, 20 min','Ad impressions tripled while results fell: what is going on?']],
        note:'Two patterns repeat: "verify this AI report before it reaches a senior person" and "handle this inbox situation with good judgement".'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'steps',title:'A scored report, from Codility\'s product tour',intro:'Codility\'s own walkthrough of a sample candidate; no login needed.',items:[
        {file:'tour/tour-06-score.jpg',title:'Scores',text:'A total score (81%) and a score and time for each task (88% and 74%).'},
        {file:'tour/tour-06b-scored-response.jpg',title:'The scored answer',text:'The candidate\'s three errors, each with claim, error type, explanation and correction, shown beside the task brief.'},
        {file:'tour/tour-07-report.jpg',title:'AI Assistant Chat tab',text:'The whole AI conversation is kept, task by task. The tour states the score comes from the written answer alone.'},
        {file:'tour/tour-08-integrity.jpg',title:'Integrity check',text:'Signals such as tab switches and time away are listed for a person to review; here "No issues".'}]},
      {type:'figure',title:'What we saw',file:'recording/12-report-summary.jpg',caption:'The report right after an empty trial submission: layout only, score pending. Tabs: Summary, Review, Details, Timeline, Interviews, AI Assistant Chat, Follow-up questions.'},
      {type:'table',title:'What a scored report contains',intro:'From Codility\'s public pages and videos; not yet seen in our own account.',head:['Part','What Codility says'],rows:[
        ['Score','The written answer is scored against an expert answer key. No generative AI is used for scoring. Example shown: 82 out of 100.'],
        ['AI conversation','Every prompt and reply, in order'],
        ['AI skills evidence (preview)','Up to five skills, such as checking AI output and giving context, each backed by word-for-word quotes. It does not change the score.'],
        ['Integrity','A risk rating from fixed rules: pasted text, leaving the tab, typing pattern'],
        ['Candidate feedback','Optional: a score breakdown, or up to three strengths and one improvement'],
        ['Comparison','None; no percentile or benchmark yet']],
        note:a('https://www.codility.com/assess-ai-skills-beyond-engineering/','Product page')+' · '+a('https://support.codility.com/hc/en-us/articles/48085620611217-AI-for-Business-Tasks','Help article')+' · '+a('https://www.codility.com/lab/codex-ai-skills-evidence/','AI skills evidence')},
      {type:'gallery',variant:'wide',items:[rec('11-verifying','Submission being checked'),rec('13-report-review','Review tab'),rec('14-report-ai-chat','AI Assistant Chat tab')]}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:"For the team to weigh",cols:[
        {title:"Ideas seen here",items:["A task built on checking AI output before it reaches a senior person.","Trusted source material alongside the AI output.","Three named error types: hallucination, methodology error, misleading framing.","A fixed answer format: claim, error type, why, correction.","An AI helper that answers questions but does not volunteer the answer.","The brief states how the answer is judged."]},
        {title:"Questions to discuss",items:["Is judgement alone enough, or is a knowledge check needed too?","Should written answers be scored by fixed rules, by AI or by people?","Should participants receive feedback by default?","Which term fits this product best: readiness, fluency or literacy?"]}]},
      {type:'prose',title:'Next step',html:'<p>When the trial is extended, complete one task and capture the scored report, including the AI Assistant Chat tab.</p>'}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['Your screen recording of the trial account','https://app.codility.com/','2 November 2026; 18 frames in case-studies/codility/recording'],
        ['AI for Business product page','https://www.codility.com/assess-ai-skills-beyond-engineering/'],
        ['AI for Business tasks (help centre)','https://support.codility.com/hc/en-us/articles/48085620611217-AI-for-Business-Tasks'],
        ['Product tour: AI for Business hiring','https://www.codility.com/product-tours/ai-for-business-hiring/','no login needed'],
        ['Video: Who can actually do the work with AI?','https://www.youtube.com/watch?v=NovOfRlDIX4','1:52'],
        ['Video: Codility AI for Business','https://www.youtube.com/watch?v=2qDAZH6hb4k','1:17'],
        ['AI skills evidence','https://www.codility.com/lab/codex-ai-skills-evidence/'],
        ['Candidate feedback options','https://support.codility.com/hc/en-us/articles/360043826373-Automated-Candidate-Feedback'],
        ['Pricing','https://www.codility.com/pricing/']]},
      {type:'prose',html:'<ul><li>Task briefs are summarised in our own words. Codility marks its tasks as copyrighted; keep these screens inside the team.</li></ul>'}
    ]}
    ]
  };
})();
