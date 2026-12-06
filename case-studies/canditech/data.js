(function(){
  var rec=function(f,l){return {file:'recording/'+f+'.jpg',label:l}};
  var vid=function(f,l){return {file:'video/'+f+'.jpg',label:l}};
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};
  var H='https://helpcenter.canditech.io/en/articles/';
  // Frames captured from Canditech's YouTube videos; filled in by the capture step.
  var VIDEO={platform:[],questions:[],report:[]};

  var gallery=function(title,items,intro){return items.length?[{type:'gallery',variant:'wide',title:title,intro:intro,limit:4,items:items}]:[]};

  window.CASES.canditech={
    slug:'canditech', name:'Canditech', product:'Job simulations with an AI Literacy Assessment',
    order:4, category:'AI fluency', evidence:'Vendor demo',
    badges:[['Screens from Canditech\'s demo to us (13 October 2026)'],['Plus frames from its YouTube videos'],['No test taken by us yet',true]],
    summary:'Candidates do pieces of real work, and for AI they write actual prompts with ChatGPT or Claude open inside the test.',
    glance:[["Vendor's term","AI literacy; AI skills (literacy, judgment, prompting, validation)"],
      ["AI-specific content","20-question AI literacy quiz plus 3 applied tasks"],
      ["Hands-on AI use","ChatGPT and Claude open inside the test; chat recorded"],
      ["Checking AI output","Tasks ask how the candidate would verify the result"],
      ["Feedback to participant","None by default; report goes to the hiring team"],
      ["Time to complete","About 50 minutes for the two AI sections"]],
    facts:[['20 + 3','AI questions: quiz plus applied tasks'],['50 min','for the two AI sections'],['4 skills','literacy, judgment, prompting, validation'],['500+','ready-made test sections'],['From $150','per month']],
    compare:{
      'Who it is for':'Employers screening job candidates; some internal skills checks',
      'Length':'AI Literacy Assessment: 20-minute quiz plus 30 minutes of applied tasks. Other tests 30 to 90 minutes.',
      'What it measures':'AI literacy, judgment, prompting and validation, alongside job skills',
      'Question formats':'Multiple choice, written answer, spreadsheet task, voice-note brief, video answer',
      'AI-specific content':'AI literacy quiz; write a prompt from a manager\'s voice note; say how you would check the output',
      'Hands-on AI task':'Yes. ChatGPT and Claude open as a side panel; the hiring team sees the conversation.',
      'Assessment report':'Total and section scores, comparison with other takers, per-question scoring, cheating flags, AI chat record',
      'Feedback to participant':'None by default',
      'Monitoring':'Tab switches, pasted text, multiple devices, optional webcam snapshots',
      'Price':'Team $150 and Pro $200 a month; AI tools and AI scoring on Enterprise (custom price)'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>Canditech is a hiring-test platform built on job simulations. It does not try to block AI: it puts ChatGPT and Claude inside the test, tells candidates their prompts are recorded, and shows the conversation to the reviewer.</p><p>Its AI framework has four skills: <b>literacy</b> (how AI works), <b>judgment</b> (when to use it), <b>prompting</b> and <b>validation</b> (checking the result).</p>'},
      {type:'two',title:"Observations",cols:[
        {title:"What it includes",items:["A ready-made AI Literacy Assessment: a quiz plus applied tasks.","Briefs arrive the way work does, such as a manager's voice note or a messy file.","ChatGPT and Claude open inside the test; the chat is recorded for the reviewer.","The report shows marks per question, pasted text and time away from the tab."]},
        {title:"What it does not include",items:["No feedback to the person taking the test.","No practice round or public sample questions.","Scores are compared only with other takers of the same test.","Built-in AI tools and AI scoring are on the top plan only."]}]},
      {type:'callout',html:'<b>Evidence.</b> Screens are from the recording of Canditech\'s demo to us, in a demo account branded for Walnut Education. We have not taken a test ourselves, so product claims are the vendor\'s.'}
    ]},
    {"id":"company","title":"Company","blocks":[{"type":"kv","title":"Snapshot","items":[["Founded","2019, Tel Aviv, Israel."],["Founders","Guy Barel (CEO), Nir Dovrat (President and CTO), Knaan Braz."],["Funding","$9m seed round in June 2022, led by Insight Partners with StageOne Ventures. No later round found."],["Size","11 to 50 employees per directories; revenue not published."],["What else it sells","500+ ready-made tests, an AI test builder, AI scoring, video interviews, cheating prevention."]]},{"type":"kv","title":"Business model","items":[["Who buys","Hiring teams and hiring managers, from small teams to enterprise."],["Why they buy","To hire on skills instead of CVs, and to see how candidates actually use AI. Claims 50% shorter time to hire (vendor figure)."],["How it charges","Team $150 and Pro $200 a month for 100 candidates a year; Enterprise by quote. A free start is offered."],["Where the AI features sit","Monitored ChatGPT and AI scoring are listed under Enterprise."]]},{"type":"prose","title":"Why employers trust it","html":"<ul><li>Tasks look like the real job, so results are easy to relate to the role.</li><li>The candidate's full AI conversation is logged for the reviewer.</li><li>Cheating signals: pasted text, tab switching, multiple devices.</li><li>Tests developed by in-house experts led by Dr Moran Sela, Head of Test Development (vendor statement).</li><li>Customer logos include monday.com, EY, Wix, Fiverr and Payoneer; review-site badges on G2 and Capterra.</li></ul>"},{"type":"timeline","title":"How that trust was built","items":[["2019","Founded."],["2022","$9m seed round; monday.com and EY quoted as customers."],["2025","Built-in ChatGPT for candidates described in a sponsored article (October)."],["2026","AI skills assessment article (February) and AI skills webinar (August)."]]},{"type":"kv","title":"How it is organised","items":[["Assessment science","Dr Moran Sela, Head of Test Development, with subject experts."],["Product and technology","Eyal Badash, VP R&D; Nir Dovrat, President and CTO."],["Commercial","Ellie Angell, Head of Customer Success (she ran our demo). No sales leader named publicly; 40+ recruiting-system integrations as partner channels."],["Marketing and brand","Positioned as \"The Skill Assessment Platform for the AI-age\". Blog, webinars, YouTube, review sites and sponsored articles."],["Who leads marketing","Hila Melamed, Director of Marketing; Lena Sernoff, Head of Content."]]},{"type":"prose","title":"Open questions","html":"<ul><li>Small, seed-stage company with no funding announced since 2022.</li><li>No published validity or reliability figures and no technical manual; its validity page cites general research.</li><li>How the AI scoring works and how it is checked for bias is not described.</li></ul>"},{"type":"links","title":"Company sources","items":[["Company page","https://www.canditech.io/company/"],["Seed round announcement (Insight Partners)","https://www.insightpartners.com/ideas/canditech-raises-9-million-seed-round-from-insight-partners-and-stageone-ventures-to-create-a-world-without-resumes/"],["Pricing","https://www.canditech.io/pricing-md/"],["Validity and reliability page","https://www.canditech.io/validity-and-reliability-in-assessments/"],["AI skills assessment article","https://www.canditech.io/blog/ai-skill-assessment-ai-skills-test/"]]}]},
    {id:'platform',title:'Platform',blocks:[
      {type:'steps',title:'Candidate: before the test',items:[
        {file:'recording/02-welcome.jpg',title:'Branded welcome page',text:'Company logo, a welcome message and video, and the total time.'},
        {file:'recording/03-instructions.jpg',title:'Instructions',text:'No pausing, one tab only, autosave, and a note that the built-in ChatGPT use is reviewed by the hiring team.'},
        {file:'recording/04-proctoring-rules.jpg',title:'Monitoring rules',text:'Tab switches and pasted text are reported; webcam snapshots may be taken.'},
        {file:'recording/05-summary-and-details.jpg',title:'Section list and details',text:'A table of sections with format and time, then name, email and acceptance of terms.'}]},
      {type:'steps',title:'Candidate: during the test',items:[
        {file:'recording/10-spreadsheet-task.jpg',title:'Test screen',text:'Sections shown as steps across the top, a countdown in the corner, and ChatGPT and Claude buttons on the right edge.'},
        {file:'recording/06-tab-change-warning.jpg',title:'Leaving the tab',text:'A pop-up says the tab change was detected and the hiring team is monitoring it.'},
        {file:'recording/07-submit-confirm.jpg',title:'Finishing a section',text:'A confirmation before each section is submitted.'}]},
      {type:'steps',title:'Employer side',items:[
        {file:'recording/01-dashboard.jpg',title:'Assessments dashboard',text:'One card per test with average score, average minutes, candidates and a score chart.'},
        {file:'recording/08-assessment-builder.jpg',title:'AI Literacy Assessment',text:'Built from sections: a 20-question AI literacy quiz and three applied tasks on judgment, prompting and validation. Settings for welcome page, branding, monitoring and language.'},
        {file:'video/tour-test-library.jpg',title:'Test library',text:'Ready-made sections by category, each with its length, difficulty and a preview. From the product tour video.'}]}
    ].concat(gallery('From Canditech\'s product tour video',VIDEO.platform,'Frames from the official YouTube tour.'))},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'figure',title:'AI prompting: write a prompt from a voice note',file:'recording/13-ai-prompt-voice-note.jpg',caption:'Listen to a 34-second voice note from your manager, then write the single prompt you would give an AI tool to draft a professional email to a client.'},
      {type:'table',title:'AI tasks Canditech demonstrates',head:['Task','What the candidate does'],rows:[
        ['AI literacy quiz','20 multiple-choice questions on how AI tools work, their risks and which tasks suit them'],
        ['Prompt from a voice note','Write the prompt for a client email, from a spoken brief'],
        ['Prepare data with AI','Write the first prompt to clean a messy dataset, then describe how you would check the result'],
        ['Marketing plan with AI','Say which AI tool you would use for which part of the job, and why'],
        ['Customer success','Pick the task where AI adds most value and justify it']],
        note:'The first two were seen in the demo recording; the rest are from Canditech\'s '+a('https://www.youtube.com/watch?v=elpn5iotbaY&t=998s','AI-skills webinar')+'.'},
      {type:'steps',title:'More AI tasks, from Canditech\'s webinar',items:[
        {file:'video/webinar-ai-literacy-quiz.jpg',title:'AI literacy quiz',text:'Multiple-choice questions such as what a generative AI model does and what its main limitation is.'},
        {file:'video/webinar-data-prompt-task.jpg',title:'Prompt, then validate',text:'Write the first prompt you would use to clean a messy dataset. The next question asks how you would check the AI\'s result.'}]},
      {type:'steps',title:'Other non-technical tasks in the demo',items:[
        {file:'recording/10-spreadsheet-task.jpg',title:'Spreadsheet scenario',text:'It is your first day as an analyst: fill in the missing cells of a campaign report inside the test.'},
        {file:'recording/11-email-follow-up.jpg',title:'Email follow-up',text:'Then write an email to your manager with your insights and suggested actions.'},
        {file:'recording/12-marketing-plan-brief.jpg',title:'Marketing plan',text:'Watch a short video brief, then explain how you would plan the campaign for a given budget and targets.'}]}
    ].concat(gallery('From Canditech\'s AI-skills webinar',VIDEO.questions,'Frames from the official YouTube webinar demo.'))},
    {id:'report',title:'Assessment report',blocks:[
      {type:'figure',title:'The candidate report',file:'recording/21-report-score.jpg',caption:'A total score, a score and time for each section, and how each compares with other candidates. Buttons to proceed, export and share.'},
      {type:'steps',title:'What else the reviewer sees',items:[
        {file:'recording/25-scoring-details.jpg',title:'Marks per question',text:'For the spreadsheet task, each cell is marked right or wrong, with the score and time taken.'},
        {file:'recording/22-proctoring-insights.jpg',title:'Monitoring summary',text:'Four checks, each flagged or cleared: suspicious paste, tab switching, multiple devices, webcam snapshots.'},
        {file:'recording/23-paste-timeline.jpg',title:'Pasted text',text:'What was pasted and when. The reviewer decides whether it counts as improper.'},
        {file:'recording/24-tab-switching.jpg',title:'Leaving the tab',text:'Which section, how many times and for how long.'},
        {file:'recording/20-candidates-list.jpg',title:'All candidates',text:'Everyone who took the test, with status and score.'}]},
      {type:'steps',title:'How written answers are scored by AI',intro:'From Canditech\'s product tour video.',items:[
        {file:'video/tour-ai-scoring-rules.jpg',title:'Scoring rules',text:'The employer writes plain rules, such as "answer mentions a refund for the customer". Each rule is marked pass or fail.'},
        {file:'video/tour-ai-scoring-examples.jpg',title:'Example answers',text:'Or the employer gives sample answers with a star rating to teach the scoring.'}]},
      {type:'prose',title:'Also in the report',html:'<ul><li><b>AI and search record:</b> the candidate\'s full ChatGPT or Claude conversation, and web searches, per section.</li><li><b>AI scoring results:</b> a star rating with the reasoning shown; a person can override it.</li><li><b>Feedback to the candidate:</b> none found. An "interview mode" hides scores so the report can be shown to the candidate.</li></ul>'}
    ].concat(gallery('From Canditech\'s videos',VIDEO.report,'Frames from the official YouTube tour and webinar.'))},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:"For the team to weigh",cols:[
        {title:"Ideas seen here",items:["A short knowledge quiz combined with applied tasks.","Briefs given as a voice note or a messy file.","Asking for the prompt and for how the result would be checked.","AI allowed inside the test, with the chat kept as evidence.","Marks shown per question."]},
        {title:"Questions to discuss",items:["Should participants receive feedback, and how much?","Is recording the AI chat acceptable to our participants?","What should scores be compared against?","Which term fits this product best: readiness, fluency or literacy?"]}]},
      {type:'prose',title:'Next step',html:'<p>Canditech offers a free start. Taking the AI Literacy Assessment ourselves would replace the vendor demo with first-hand evidence.</p>'}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['Recording of Canditech\'s demo to us','https://wrpnn3mat2.feishu.cn/wiki/JFJHwMyiWiuS2skdj6UcP4tJnRc','13 October 2026, 28 minutes; 18 frames in case-studies/canditech/recording'],
        ['Canditech Product Tour (YouTube)','https://www.youtube.com/watch?v=WYT4jZUngNc','23:00'],
        ['Evaluating AI Skills: A Practical Framework (YouTube)','https://www.youtube.com/watch?v=elpn5iotbaY','58:41'],
        ['Pricing','https://www.canditech.io/pricing/'],
        ['AI Literacy test (library page)','https://www.canditech.io/test-library/ai-literacy-intermediate-knowledge-test/'],
        ['How monitoring works',H+'8679988-how-does-proctoring-work-in-canditech'],
        ['Built-in ChatGPT, Claude and search',H+'11860695-what-are-the-embedded-chatgpt-claude-and-google-search-features-in-canditech'],
        ['Reviewing a candidate session',H+'8679897-how-do-you-review-and-analyze-a-candidate-s-session-in-canditech'],
        ['How AI scoring works',H+'13762380-how-does-ai-auto-scoring-work-in-canditech']]},
      {type:'prose',html:'<ul><li>The demo also showed coding and database tasks; they are left out because this review covers non-technical roles.</li><li>Demo data in the report (scores, "better than 100%") comes from a preview account and is not a real candidate.</li></ul>'}
    ]}
    ]
  };
})();
