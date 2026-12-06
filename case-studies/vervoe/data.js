(function(){
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};
  var ul=function(x){return '<ul>'+x.map(function(i){return '<li>'+i+'</li>'}).join('')+'</ul>'};
  var tour=function(n,label){return {file:'tour/tour-'+(n<10?'0'+n:n)+'.jpg',label:label}};

  window.CASES.vervoe={
    slug:'vervoe', name:'Vervoe', product:'AI Readiness Assessment (built per role)',
    order:8, category:'AI fluency', evidence:'Desk research',
    badges:[['Vervoe\'s proposal to us, plus public pages'],['No ready-made AI test: built per role',true],['No AI assessment seen or taken by us',true]],
    summary:'Not a fixed test: Vervoe builds role-specific tasks where people use AI on realistic work, then scores the result with AI.',
    glance:[["Vendor's term","AI readiness; also AI fluency, AI skills and AI capability"],
      ["AI-specific content","Five named AI skills, tested through tasks built for each role"],
      ["Hands-on AI use","Described by Vervoe as tasks done with AI; not shown publicly"],
      ["Checking AI output","A named skill, for example critiquing an AI-generated analysis"],
      ["Feedback to participant","Optional PDF report card; off unless the employer turns it on"],
      ["Time to complete","Not fixed; the builder makes 9 to 12 questions"]],
    facts:[['5','AI skills named'],['9 to 12','questions per generated assessment'],['Under 30 min','to build one (vendor claim)'],['0','public AI sample questions'],['Not published','price']],
    compare:{
      'Who it is for':'Employers hiring for roles changed by AI, and enterprises checking the AI readiness of current staff',
      'Length':'Not fixed. The assessment builder generates 9 to 12 questions; simulations are timed (10 minutes in Vervoe\'s tour)',
      'What it measures':'Prompt construction and iteration, output evaluation, AI workflow integration, knowing when not to use AI, judgment on AI-generated content',
      'Question formats':'Text, video, audio, multiple choice, file upload, documents, spreadsheets, presentations and job simulations',
      'AI-specific content':'Tasks written for the role, for example a marketer briefing and refining AI campaign copy. No generic AI question bank',
      'Hands-on AI task':'Yes by Vervoe\'s description: tasks are done with an AI tool. No screen of this is public',
      'Assessment report':'Employer candidate card: rank, score per skill, AI summary and suggested interview questions. An "AI skills profile" is illustrated on the website',
      'Feedback to participant':'Optional PDF report card with low, average and high bands per skill; off by default',
      'Monitoring':'Plagiarism and AI-content flags, location flags and shuffled questions; webcam stills and identity checks as paid options',
      'Price':'Not published; none quoted to us yet'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>Vervoe is a skills-assessment platform built around job simulations. For AI it does not sell a ready-made test. It builds an assessment for each role, with tasks that mirror how that role uses AI, and scores what the person produces. Its proposal to us adds a consulting step first: agree what "good AI capability" means for each function, then test against it.</p>'},
      {type:'figure',file:'deck/generic-vs-role-based.jpg',caption:'Vervoe\'s own contrast between a generic AI literacy test and its role-based approach. From the proposal Vervoe sent us (vendor claims).'},
      {type:'table',title:'How Vervoe uses the three terms',intro:'From Vervoe\'s guide, September 2026.',head:['Term','Vervoe\'s meaning','How it says to measure it'],rows:[
        ['AI literacy','Understanding what AI can do and where it fails','Knowledge checks and scenario questions'],
        ['AI fluency','Using AI tools well on real tasks for a job','Realistic, task-based assessment for the role'],
        ['AI readiness','Where a whole workforce stands, built from both','Skills evidence added up across people and compared with role needs']]},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['Tasks built around a specific role, not one test for everyone.','Five named AI skills, including checking AI output and knowing when not to use AI.','A consulting step (Skills Advisory) to define the standard before testing.','The same assessment for new hires and current staff.','AI scoring with a score per skill and a written summary.']},
        {title:'What it does not include',items:['No public example of an AI task or question.','No ready-made AI assessment in its public library of 226 role templates.','No fixed length, score scale or benchmark for AI skills.','No published price.','Feedback to the participant only if the employer switches it on.']}]}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[['Founded','2016 in Melbourne, by Omer Molad (CEO) and David Weinberg (Chief Product Officer).'],['Owner or funding','Privately held. Known funding: US$1m in 2017 and US$3.5m led by SEEK in 2018. A US$3m round in 2019 is reported by one aggregator only. Nothing found since.'],['Size','Not stated by Vervoe. An aggregator showed 24 staff in October 2024. The team is described as fully remote.'],['Scale','"Trusted by 2,000+ global companies"; assessments "validated using data from millions of candidates" (vendor statements).'],['What else it sells','Job simulations, an AI screening agent, cognitive tests, interview scheduling, reference checking and Skills Advisory.']]},
      {type:'kv',title:'Business model',items:[['Who buys','Enterprise hiring and HR teams. For AI readiness: HR chiefs and heads of transformation.'],['Why they buy','To replace resume screening with samples of real work. For AI: to see who can actually use AI, at hire and among current staff.'],['How it charges','Not published; the pricing page says "Request pricing". No self-service trial for new customers. No price has been quoted to us yet.'],['How it sells','Sales-led demos. To us it proposed a pilot in one or two functions, starting with a Skills Advisory session.']]},
      {type:'prose',title:'Why employers trust it',html:ul(['Skills Advisory is led by Kasey Harboe Guentert, PhD, an occupational psychologist formerly at Airbnb, Meta, SHL and Korn Ferry.','Its AI scoring is audited for bias each year by a third party, Holistic AI (vendor statement; the figures were not readable).','ISO 27001:2022 security certification; data stored in the US, EU or Australia. SOC 2 is not mentioned.','Named customers include Australia Post, Walmart Mexico, Dentsu, Bank of Queensland and Medibank.','Vervoe told us Uber uses it globally for customer service teams (vendor statement).'])},
      {type:'timeline',title:'How that trust was built',items:[['2016','Founded in Melbourne.'],['2017','US launch with US$1m in funding.'],['2018','US$3.5m round led by the job site SEEK.'],['2021','Customer Service Simulator released.'],['2025','AI Assessment Builder (February): an assessment drafted from a job description.'],['2026','AI skills and AI readiness pages appear mid-year; Skills Advisory, with AI readiness advisory, announced in August.']]},
      {type:'kv',title:'How it is organised',items:[['Assessment science','Skills Advisory, led by Kasey Harboe Guentert, PhD. Vervoe also cites an in-house assessment and occupational psychology team (vendor statement).'],['Product and technology','David Weinberg, co-founder and Chief Product Officer. A separate head of technology was not found.'],['Commercial','Nick Bailey, Chief Revenue Officer. Our contact is the Director of Sales for APAC and EMEA.'],['Marketing and brand','Guides on its blog, webinars, customer stories and a self-guided product tour.'],['Who leads marketing','Ashish Shetty, Head of Growth. No chief marketing officer was found.']]},
      {type:'prose',title:'Open questions',html:ul(['No named AI product, length or sample task is public. The AI pages first appeared in mid-2026.','Whether an AI tool is built into the test, or people use their own, is not shown.','No reliability or validity figures are published, for AI tasks or in general.','Funding and headcount since 2019 are not public.'])},
      {type:'links',title:'Company sources',items:[['Vervoe: about','https://vervoe.com/about/'],['Press release: Skills Advisory (August 2026)','https://vervoe.com/press/vervoe-launches-skills-advisory-and-intelligent-interview-scheduling-to-extend-skills-validation-across-the-hiring-process/'],['Startup Daily: SEEK-led funding (2018)','https://www.startupdaily.net/2018/05/vervoe-seek-funding-recruitment/'],['Vervoe: trust and security','https://vervoe.com/trust-and-security/'],['Vervoe: AI bias audit results','https://vervoe.com/ai-bias-audit-results/'],['Vervoe: customers','https://vervoe.com/customers/'],['Vervoe: pricing','https://vervoe.com/pricing/']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'steps',title:'What the participant sees',intro:'Screens from Vervoe\'s own self-guided tour of a customer-service assessment. "ACMi" is the fictional company name Vervoe uses inside this tour, not a separate vendor. The dark boxes are the tour\'s captions.',items:[
        {file:'tour/tour-01.jpg',title:'Invitation',text:'A welcome message from the employer explains that answers may be multiple choice, text or video, and can be done at any time.'},
        {file:'tour/tour-04.jpg',title:'Guidelines',text:'The default guidelines ask people not to use AI tools such as ChatGPT, and say answers are checked for copied or AI-generated text.'},
        {file:'tour/tour-06.jpg',title:'Questions one at a time',text:'Each question has its own screen with "Save and continue". A list on the right shows progress.'},
        {file:'tour/tour-11.jpg',title:'Timed job simulation',text:'A mock help-desk inbox with tickets, a knowledge base and a countdown. The person answers as many tickets as they can in 10 minutes.'}]},
      {type:'gallery',variant:'wide',title:'More screens from the tour',limit:4,items:[tour(7,'Multiple-choice question'),tour(8,'Audio answer: "call simulation"'),tour(9,'Video answer, up to 3 minutes'),tour(10,'Start of the timed simulation'),tour(13,'Choosing a reply template'),tour(15,'Knowledge base article'),tour(2,'Screening question'),tour(5,'Microphone and camera check')]},
      {type:'prose',title:'How the platform works',html:ul(['An employer builds an assessment from a job description. Vervoe\'s builder drafts up to four skill groups and 9 to 12 questions (vendor statement).','Question types: text, audio, video, multiple choice, number, file upload, typing test, Google or Microsoft documents, spreadsheets and presentations, and simulations.','Answers are scored by AI against a rubric. Recruiters can re-grade answers from 0 to 10, which retrains the scoring for that assessment.','Questions and answers can be in any language; the candidate screens are in English or Spanish.','Integrity checks: copied-text and AI-content flags, location flags and shuffled questions. Webcam stills and identity checks are paid options.'])},
      {type:'callout',html:'<b>AI use is the employer\'s choice.</b> Vervoe\'s help centre gives two sample wordings: one that asks people to work alone, and one that permits tools such as ChatGPT. The tour shows the first. How an AI tool is provided inside an AI readiness assessment is not shown.'}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'figure',file:'site/four-questions.jpg',caption:'Vervoe\'s AI readiness framework: four dimensions from hiring skills through workforce mapping to impact modelling. The assessment tasks are built around these dimensions.'},
      {type:'callout',html:'<b>Not found.</b> Vervoe publishes no example of an AI task. What follows is its description of the tasks, and its general question formats.'},
      {type:'chips',title:'The five AI skills',note:'From Vervoe\'s AI skills assessment page.',items:[['Prompt construction and iteration'],['Output evaluation and refinement'],['AI workflow integration'],['Knowing when not to use AI'],['Applied judgment on AI-generated content']]},
      {type:'table',title:'Example tasks named by Vervoe',intro:'One-line descriptions from Vervoe\'s website. The full tasks are not public.',head:['Role','Task','Skill it is tied to'],rows:[
        ['Marketing manager','Write a brief, then improve a campaign prompt over three rounds','Prompt construction and iteration'],
        ['Marketing manager','Critique an AI-generated competitor analysis','Output evaluation and refinement'],
        ['Marketing manager','Plan the handover from an AI draft to human review','AI workflow integration'],
        ['Marketing manager','Respond to a scenario involving restricted data','Knowing when not to use AI'],
        ['Marketing manager','Edit an AI-written brief to fit the brand voice','Judgment on AI-generated content'],
        ['Data analyst','Check an analysis produced by AI','Output evaluation'],
        ['Customer success','Draft a reply to a customer with AI help','Not stated']]},
      {type:'prose',title:'How Vervoe says a task should be built',html:ul(['Start from the real role, not a general AI topic.','Give a realistic task, access to an AI tool and a clear goal.','Score what the person produces and how they used the tool.','Score judgment most of all: can they tell when the AI output is wrong or incomplete?','Make each result traceable to a task.'])},
      {type:'steps',title:'General question formats',intro:'From Vervoe\'s tour of a customer-service assessment. These show the format only, not AI content.',items:[
        {file:'tour/tour-06.jpg',title:'Written answer',text:'A short work situation and an open text box.'},
        {file:'tour/tour-07.jpg',title:'Multiple choice',text:'A customer problem with four possible ways to handle it.'},
        {file:'tour/tour-09.jpg',title:'Video answer',text:'A list of points to cover, then record or upload a video of up to three minutes.'},
        {file:'tour/tour-13.jpg',title:'Simulation',text:'Inside the mock help desk, the person picks and sends the best reply to each ticket.'}]}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'figure',title:'AI skills profile',file:'site/ai-skills-profile.jpg',caption:'Vervoe\'s illustration of an AI skills result: a score out of 100 for each of the five skills, each linked to the task that produced it. A website graphic, not a real report.'},
      {type:'steps',title:'What the employer sees',intro:'The real "candidate card", from Vervoe\'s help centre. The names are Vervoe\'s sample data.',items:[
        {file:'help/card-header.jpg',title:'Score and rank',text:'An overall percentage and a rank within everyone who took the same assessment, with time taken.'},
        {file:'help/card-summary.jpg',title:'AI summary',text:'A short written summary with areas of strength and areas for improvement.'},
        {file:'help/card-skill-scores.jpg',title:'Score per skill',text:'One bar per skill: green for 80% and above, orange for 40 to 79%, red below 40%. "Achievements" show top or bottom standing in the group.'},
        {file:'help/card-interview-questions.jpg',title:'Suggested interview questions',text:'Follow-up questions written from the person\'s own answers.'},
        {file:'help/card-answers.jpg',title:'Every answer, with grading',text:'The question, the answer and the AI\'s estimated score. A reviewer can confirm or change it on a 0 to 10 scale.'}]},
      {type:'steps',title:'What the participant can receive',intro:'A PDF "report card" sent by email, only if the employer turns feedback on. From Vervoe\'s help centre.',items:[
        {file:'help/feedback-p1.jpg',title:'Summary page',text:'Strongest and weakest skill in a sentence, a bar per skill, and where the person sits overall on a low, average or high curve.'},
        {file:'help/feedback-p2.jpg',title:'One curve per skill',text:'Each skill is placed in the low, average or high band, compared with others who took the same assessment.'}]},
      {type:'prose',title:'How scores work',html:ul(['Scores are relative: they compare a person with others who took the same assessment.','The employer can send feedback with or without the ranking.','Feedback is off by default and is sent when the assessment closes or 3 to 30 days after the last completion.','Vervoe says its scoring is audited for bias by a third party, Holistic AI (vendor statement).'])},
      {type:'figure',title:'Group view',file:'site/employer-outputs.jpg',caption:'Vervoe\'s illustration of ranking, score per skill group and an interviewer brief. A website graphic.'},
      {type:'callout',html:'<b>Not found.</b> A real AI readiness report, a workforce-level readiness report, and any fixed levels or benchmarks for AI skills.'}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['Testing AI skill inside the tasks of a specific role, not as a separate subject.','"Knowing when not to use AI" as a skill in its own right.','Scoring judgment about AI output above prompt writing.','Defining the standard for each function before building any test.','One assessment used for both hiring and current staff.','Each score linked back to the task that produced it.']},
        {title:'Questions to discuss',items:['Role-specific tasks or one common test: which fits our purpose?','Who would define "good AI capability" for each function?','How comparable are scores when each role has a different assessment?','Scores are relative to other test-takers: is that enough, or do we need a fixed standard?','Should participants always get feedback?']}]}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['Vervoe proposal to us: "Building AI capability" (in case-studies/vervoe)','https://vervoe.com/','four slides plus a covering email, October 2026; not published here in full'],
        ['Vervoe: AI skills assessment for hiring','https://vervoe.com/ai-skills-assessment/'],
        ['Vervoe: AI readiness for enterprise workforces','https://vervoe.com/ai-readiness/'],
        ['Vervoe guide: AI readiness assessments (October 2026)','https://vervoe.com/ai-readiness-assessment/'],
        ['Vervoe guide: AI literacy, AI fluency and AI readiness (September 2026)','https://vervoe.com/ai-literacy-vs-ai-fluency-vs-ai-readiness/'],
        ['Vervoe: self-guided product tour','https://vervoe.com/features/product-demos/'],
        ['Help centre: interpreting candidate cards','https://help.vervoe.com/hc/en-us/articles/360056630272-Interpreting-Candidate-Cards-and-Results-in-Vervoe'],
        ['Help centre: candidate feedback','https://help.vervoe.com/hc/en-us/articles/22667146745748-Enabling-the-Candidate-Feedback-Feature'],
        ['Help centre: communicating AI expectations to candidates','https://help.vervoe.com/hc/en-us/articles/39391539186580-Communicating-AI-Expectations-to-Candidates'],
        ['Help centre: anti-cheating features','https://help.vervoe.com/hc/en-us/articles/36678288677908'],
        ['Vervoe: how it uses AI (LLM information page)','https://vervoe.com/llm-info/'],
        ['YouTube: How Vervoe Works (2:08, April 2026)','https://www.youtube.com/watch?v=CLSwAi9Yaaw','general platform; no video about the AI assessment was found']]},
      {type:'prose',html:ul(['Everything about the AI assessment itself is Vervoe\'s description. No AI task, AI report or price has been seen.','The platform screens come from a tour of a customer-service assessment, not an AI assessment.'])}
    ]}
    ]
  };
})();
