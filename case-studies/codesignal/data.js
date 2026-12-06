(function(){
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};
  var ul=function(x){return '<ul>'+x.map(function(i){return '<li>'+i+'</li>'}).join('')+'</ul>'};
  var EX='https://app.codesignal.com/explore-assessments';

  window.CASES.codesignal={
    slug:'codesignal', name:'CodeSignal', product:'AI Literacy and Applied AI Fluency assessments',
    order:7, category:'AI fluency', evidence:'Desk research',
    badges:[['Screens from CodeSignal\'s public pages and demo video, captured 24 November 2026'],['Price quoted to us'],['No test taken by us',true]],
    summary:'A library of 65 AI literacy assessments, most tailored to one job, where people write prompts, judge AI output and talk a scenario through with an AI partner.',
    glance:[["Vendor's term","AI literacy; applied AI fluency"],
      ["AI-specific content","The whole assessment: 3 tasks on using and judging AI"],
      ["Hands-on AI use","Yes: prompts written and run in a built-in AI workspace"],
      ["Checking AI output","Yes: review AI-written text seeded with errors, then fix it"],
      ["Feedback to participant","Only if the employer chooses to share the score"],
      ["Time to complete","30 minutes per role version; 45 to 60 for the general ones"]],
    facts:[['65','AI literacy assessments'],['30 min','role version, 3 tasks'],['200 to 600','score scale'],['4','skill levels'],['US$30','per assessment, as quoted to us']],
    compare:{
      'Who it is for':'Employers assessing candidates and current staff in sales, marketing, HR, operations, support and admin roles',
      'Length':'Role versions 30 minutes, 3 tasks; general AI Literacy 45 minutes; Applied AI Fluency 60 minutes',
      'What it measures':'Awareness of what generative AI can and cannot do, proficiency in using it, prompt design, critical thinking, and one skill from the job',
      'Question formats':'Short written answers, prompt writing, reviewing and rewriting AI output, a spoken or typed conversation with an AI partner',
      'AI-specific content':'All of it',
      'Hands-on AI task':'Yes. In Applied AI Fluency, candidates prompt a built-in AI model and their prompting is captured and scored.',
      'Assessment report':'One score from 200 to 600, a level for each skill, an integrity verdict, and optional AI-written key takeaways',
      'Feedback to participant':'The employer decides whether the score is shared',
      'Monitoring':'Optional: camera, microphone and screen recorded, photo ID and face photo, reviewed by CodeSignal\'s team',
      'Price':'Quoted to us: US$15,000 a year for 500 assessments (US$30 each). Public plans start at US$79 a month; role versions are Enterprise only.'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>CodeSignal is known for coding tests. In April 2025 it launched an AI Literacy Assessment, and in July 2026 it expanded that into a library of role-specific versions for business functions. No coding background is needed.</p><p>Every assessment is built from three kinds of task: decide where AI fits in a piece of work, write or run a prompt, and check AI output before it is used. Most end with a short conversation with an AI partner playing a colleague.</p>'},
      {type:'table',title:'Three assessments to know',head:['Assessment','Length','Skills measured','Plan'],rows:[
        ['AI Literacy Assessment (general)','45 min, 10 tasks','Capability awareness, limitation awareness, proficiency and use','Build'],
        ['AI Literacy for a role, such as Marketing Manager','30 min, 3 tasks','The three above, plus critical thinking and one job skill','Enterprise'],
        ['Applied AI Fluency for Professionals','60 min, 3 tasks','The three above, plus prompt design and development','Enterprise']]},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['Role versions for about 40 non-technical jobs, from recruiter to receptionist.','Prompt writing against a live AI model, with the prompting captured.','AI-written text with planted errors for the candidate to find and rewrite.','A spoken conversation task with an AI partner.','One score on a fixed scale, plus a level per skill.']},
        {title:'What it does not include',items:['No practice version for these assessments.','No report written for the participant.','No published validity figures; reports are "available upon request".','No languages other than English found.']}]}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[['Founded','2015 in San Francisco as CodeFights; renamed CodeSignal in 2018.'],['Founders','Tigran Sloyan, Aram Shatakhtsyan and Felix Desroches; Sophia Baik is COO and co-founder.'],['Funding','Private and venture-backed: $25m in 2020 (Menlo Ventures) and $50m in 2021 (Index Ventures); about $90m in total.'],['Size','About 125 staff (third-party figure); revenue not published.'],['Scale','"21 million+ skill evaluations" (vendor figure).']]},
      {type:'kv',title:'Business model',items:[['Who buys','Hiring teams and learning leaders. Named customers include Capital One, Meta, Dropbox, Uber and Instacart.'],['Why they buy','To hire for AI skills, benchmark current staff and show that AI training spend is working (vendor statements).'],['How it charges','Annual subscription with credits; one credit is used when a candidate starts. Public plans: Build $79 a month, Grow $479 a month, Enterprise by quote.'],['Quoted to us','US$15,000 a year for 500 assessments, or US$18,000 with the developer add-on. That is US$30 per assessment, with a 500 minimum.']]},
      {type:'prose',title:'Why employers trust it',html:ul(['"Certified Assessments" are designed with subject experts and validated by in-house industrial-organisational psychologists (vendor statement).','A fixed 200 to 600 score that it has used for coding tests since 2018.','Monitoring reviewed by people at CodeSignal, with the verdict shown beside the score.','SOC 2 Type II security certification, and statements on adverse-impact analysis and US hiring law.','Well-known technology customers.'])},
      {type:'timeline',title:'How that trust was built',items:[['2015','Founded as CodeFights, a coding practice site.'],['2018','Renamed CodeSignal; introduces its standard score.'],['2019','Publishes the research framework behind its general coding test.'],['2024','Launches CodeSignal Learn with an AI guide called Cosmo.'],['April 2025','AI Literacy Assessment launched.'],['July 2026','Role-specific AI literacy library announced.']]},
      {type:'kv',title:'How it is organised',items:[['Assessment science','A Talent Science team of industrial-organisational psychologists; reports are signed "CodeSignal Skills Research". No named science leader found.'],['Product and content','Brian Genisio, VP Content Engineering.'],['Commercial','Steve Bailey, Chief Revenue Officer; Stéphanie Durand, VP Strategic Partnerships. Our contact is an account executive.'],['Marketing and brand','The "Certified Assessments" label, press releases, blog, YouTube, reports, ebooks and webinars.'],['Who leads marketing','Brenna Lenoir, Chief Marketing Officer.']]},
      {type:'prose',title:'Open questions',html:ul(['Who or what scores the written and spoken answers? The help centre says scores are "calculated automatically".','No validity figures, sample sizes or adverse-impact results are public for the AI literacy assessments.','The public sample result shows a score in the Intermediate band with every skill marked Advanced, so the sample is illustrative only.'])},
      {type:'links',title:'Company sources',items:[['Leadership','https://codesignal.com/leadership/'],['Talent Science','https://codesignal.com/talent-science/'],['Compliance and trust','https://codesignal.com/compliance-trust/'],['Pricing','https://codesignal.com/pricing/'],['AI literacy library announcement (July 2026)','https://codesignal.com/newsroom/press-releases/codesignals-ai-literacy-assessments-measure-effectiveness-of-ai-skills-across-the-workforce/'],['Company history (Wikipedia)','https://en.wikipedia.org/wiki/CodeSignal']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'steps',title:'Employer: choosing an assessment',items:[
        {file:'site/library-ai-literacy.jpg',title:'Assessment library',text:'Public and searchable. Searching "AI Literacy" returns 65 assessments, filtered by job category, role, skill and length.'},
        {file:'site/marketing-overview.jpg',title:'One assessment\'s page',text:'Length, number of tasks, the role it suits, what it evaluates and the skills measured, with a link to a research paper.'},
        {file:'video/demo-catalogue.jpg',title:'Inside the account',text:'The same catalogue for customers, with a built-in helper ("Chat with Cosmo") to suggest an assessment. From CodeSignal\'s demo video.'}]},
      {type:'steps',title:'Candidate: setup when monitoring is on',intro:'From CodeSignal\'s demo video.',items:[
        {file:'video/demo-prepare.jpg',title:'What to prepare',text:'A photo ID, a computer with camera and microphone, and enough uninterrupted time.'},
        {file:'video/demo-share-screen.jpg',title:'Step-by-step checks',text:'Browser check, camera and microphone, close other tabs and apps, share the whole screen, network check.'},
        {file:'video/demo-face-check.jpg',title:'Identity',text:'A photo of the face, then a photo of the ID. The timer starts only after setup is finished.'}]},
      {type:'steps',title:'Candidate: inside the assessment',intro:'From CodeSignal\'s help centre.',items:[
        {file:'help/welcome.jpg',title:'Welcome page',text:'Total time, number of questions and a practice link, with a note from the employer on the right.'},
        {file:'help/pledges.jpg',title:'Terms and pledges',text:'Tick boxes before starting: one screen only, no other devices, no copying of questions and no outside generative AI tools.'},
        {file:'help/conversation.jpg',title:'Conversation task',text:'A spoken role-play with an AI partner shown with a name, photo and timer. Rules stay visible on the left.'},
        {file:'help/try-again.jpg',title:'Review and retry',text:'After the role-play the candidate can play it back, try again or submit. The brief and objective sit on the left.'}]},
      {type:'prose',title:'During the assessment',html:ul(['An overview page shows total time, question types and number of questions.','Each question has its own timer. Instructions sit on the left and the work area on the right.','Written tasks open as a document. Conversation tasks are spoken: allow the microphone, start the conversation, and talk to an AI partner shown with a name and photo.','Extra time, keyboard use, zoom and screen readers are supported on request.','Recordings are reviewed by CodeSignal\'s team, deleted within 15 days and not shared with the employer.'])},
      {type:'steps',title:'From the research paper: how a role version is built',intro:'Each role-specific assessment has a published whitepaper explaining how it maps to occupational standards.',items:[
        {file:'whitepaper/recruiter-tasks.jpg',title:'Three sections per role',text:'Every role version follows the same structure: plan AI integration (about 10 min), evaluate AI-generated materials (about 13 min), and discuss AI tools with an AI colleague (about 7 min). The whitepaper names the two simulation types: written analysis and conversational simulation.'},
        {file:'whitepaper/scoring-formula.jpg',title:'Scoring formula',text:'The Job Fit Score (200 to 600) is calculated using an 80/20 formula tied to Bloom\'s Revised Taxonomy. 80% comes from proportional performance across work activities, 20% from bonus points for perfect task completion.'},
        {file:'whitepaper/score-levels.jpg',title:'What each level means',text:'The whitepaper gives recruiter-specific interpretations for each level: from "Developing" (struggles to say where AI fits, needs coaching) through "Expert" (sophisticated judgement, explicit bias-mitigation instructions, engages with edge cases).'}]}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'table',title:'Applied AI Fluency for Professionals (60 minutes)',intro:'From CodeSignal\'s research paper for this assessment.',head:['Task','Time','What the candidate does'],rows:[
        ['Advisory conversation','About 15 min','A spoken role-play: advise a colleague who is new to AI on data security, checking outputs, being open about AI use, and human judgement'],
        ['Project planning prompt','About 20 min','Prompt a built-in AI model to produce a project plan for rolling out a learning system, refining the prompt as needed'],
        ['Executive summary','About 25 min','Use AI to turn several source documents into a summary for senior leaders, then edit and verify it']]},
      {type:'figure',file:'site/fluency-overview.jpg',caption:'CodeSignal\'s public page for Applied AI Fluency for Professionals.'},
      {type:'table',title:'AI Literacy for a role: Account Executive (30 minutes)',head:['Task','What the candidate does'],rows:[
        ['Where AI fits','Write a plan of which steps of a sales proposal suit AI, and one prompt'],
        ['Check the AI\'s work','Review AI-written proposal text containing planted errors (made-up credentials, unproven return figures, risky claims about competitors) and rewrite it'],
        ['Discussion','An AI-led conversation with a "senior sales colleague" about the choices made']],
        note:'The Marketing Manager version follows the same pattern: campaign analysis planning, AI output validation and a reflective discussion.'},
      {type:'table',title:'AI Literacy for Recruiter (30 minutes)',intro:'From CodeSignal\'s research paper for this assessment. The scenario is a live job requisition.',head:['Section','Time','What the candidate does'],rows:[
        ['AI-assisted recruitment planning','About 10 min','Analyse a realistic requisition and plan where AI can accelerate high-volume screening and passive candidate identification. Write a prompt that reflects the hiring manager\'s priorities, with safeguards against common AI pitfalls.'],
        ['Evaluating AI-generated screening materials','About 13 min','Receive AI-generated screening criteria and interview questions. Identify where the output diverges from the hiring manager\'s requirements, introduces bias risks or methodology weaknesses. Rewrite the content to demonstrate quality standards.'],
        ['AI tools in recruiting discussion','About 7 min','A conversational simulation with a senior recruiter peer. Articulate a decision framework for AI use in recruiting, discuss risks and tradeoffs, and engage with novel scenarios and edge cases.']],
        note:'The same three-section pattern is used for every role version: plan AI use, check AI output, then discuss it with an AI colleague.'},
      {type:'figure',file:'site/recruiter-overview.jpg',caption:'CodeSignal\'s public page for AI Literacy for Recruiter, one of the role-specific versions.'},
      {type:'prose',title:'AI Literacy Assessment, general version (45 minutes)',html:'<p>One story about planning a company event runs through ten tasks. Candidates give 50 to 100 word answers on whether AI suits tasks such as summarising, venue research or financial reporting, compare tools, write one prompt, and finish with a conversation with an AI interviewer.</p>'},
      {type:'chips',title:'Non-technical roles with their own version',items:[['Account executive'],['Business development manager'],['Customer success manager'],['Marketing manager'],['Content marketer'],['Recruiter'],['HR manager'],['Project manager'],['Operations manager'],['Customer service rep'],['Administrative assistant'],['Receptionist']],
        note:'About 40 non-technical roles in all; see the '+a(EX+'?search=AI%20Literacy','public library')+'.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'steps',title:'Public sample results',intro:'Each assessment\'s public page shows a demo result. The question-level detail below it needs an account.',items:[
        {file:'site/fluency-sample-result.jpg',title:'Applied AI Fluency',text:'Score 424 on a 200 to 600 scale, "No integrity issues", time used, and a level for each of four skills.'},
        {file:'site/marketing-sample-result.jpg',title:'AI Literacy for Marketing Manager',text:'Five skills including one from the job (campaign planning). Score in Intermediate band, all skills marked Advanced.'},
        {file:'site/recruiter-sample-result.jpg',title:'AI Literacy for Recruiter',text:'Score 467 (Advanced), 13 of 30 minutes used. Five skills: GenAI capability, limitation, proficiency, candidate screening, and judgement. All marked Advanced.'},
        {file:'site/hr-manager-sample-result.jpg',title:'AI Literacy for HR Manager',text:'Score 389 (Intermediate), 22 of 30 minutes. Role-specific skill: employment law and compliance knowledge. All five skills at Intermediate.'},
        {file:'site/ops-manager-sample-result.jpg',title:'AI Literacy for Ops Manager',text:'Score 440 (Intermediate), 25 of 30 minutes. Role-specific skill: critical thinking. All five skills marked Advanced.'}]},
      {type:'table',title:'The four levels',head:['Level','Score range','What it means for a recruiter (from the whitepaper)'],rows:[
        ['Developing','200 to 325','Shows basic awareness that AI tools exist for recruiting but struggles to say when and where they are appropriate. Plans are generic, prompts are vague, and the candidate catches few issues in AI-generated screening materials. Needs coaching before using AI in workflows.'],
        ['Intermediate','326 to 450','Can identify appropriate use cases and catch some issues in AI output, but may miss compliance risks, methodology problems or bias. Prompts show awareness of role context but lack precision. Suitable where AI use is guided by experienced colleagues.'],
        ['Advanced','451 to 550','Clear, articulated framework for when AI is and is not appropriate. Well-reasoned integration plans that connect AI capabilities to specific task characteristics. Identifies most significant issues in AI-generated content and produces quality rewrites. May miss one nuance or edge case.'],
        ['Expert','551 to 600','Sophisticated judgement across the full recruiting lifecycle. Precisely structured prompts with explicit bias-mitigation instructions. Thorough evaluation of AI-generated materials, catching all significant issues including subtle misalignments. Engages deeply with edge cases and demonstrates intellectual honesty about uncertainty.']],
        note:'These descriptions are from the AI Literacy for Recruiter whitepaper. Each role version has its own interpretation; the score ranges are the same across all CodeSignal assessments.'},
      {type:'prose',title:'How the score is calculated',html:'<p>The Job Fit Score uses an 80/20 formula (from the whitepaper): 80% of the score comes from proportional performance across all work activities, and 20% is a bonus awarded only when a task is completed with perfect correctness. The result is scaled to the 200 to 600 range. Each assessment maps to work activities from the O*NET occupational database.</p>'},
      {type:'prose',title:'What else the report holds',html:ul(['An integrity verdict from the monitoring review, shown beside the score; monitoring does not change the score.','Optional "AI Insights": key takeaways about the performance, written by AI.','Per-question results and time spent.','CodeSignal says results are benchmarked against its dataset; no percentile appears in the sample.','The employer decides whether the candidate sees the score. No participant feedback report was found.'])}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['One three-task pattern reused for every job: where AI fits, prompt it, check its output.','A 30-minute role version with one skill taken from the job itself.','AI output with planted errors, to be found and rewritten.','A spoken conversation with an AI partner as an assessment task.','One score on a fixed scale with four named levels.','A public research paper for each assessment.']},
        {title:'Questions to discuss',items:['Do we want one general assessment, role versions, or both?','Is a spoken task with an AI partner acceptable to our participants?','Should skill levels be shown if they are not meant for decisions?','Which term fits this product best: readiness, fluency or literacy?']}]},
      {type:'prose',title:'Next step',html:'<p>CodeSignal\'s minimum is 500 assessments a year. A trial or sample candidate link from our account executive would let us take the Applied AI Fluency assessment and see a real report.</p>'}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['Assessment library, "AI Literacy" search',EX+'?search=AI%20Literacy'],
        ['Applied AI Fluency for Professionals',EX+'/applied-ai-fluency-for-professionals'],
        ['AI Literacy for Marketing Manager',EX+'/ai-literacy-for-marketing-manager'],
        ['Research paper: Applied AI Fluency (PDF)','https://k3-production-bucket.s3.amazonaws.com/uploads/201f1673-e9dd-467a-b83c-ea629e7310f5_paper.pdf'],
        ['Research paper: AI Literacy for Account Executive (PDF)','https://k3-production-bucket.s3.amazonaws.com/uploads/df9d00b7-66b1-4efa-a43c-721ce9e14055_paper.pdf'],
        ['Research paper: AI Literacy for Recruiter (PDF)','https://k3-production-bucket.s3.amazonaws.com/uploads/dc9ff70f-8418-4b34-86af-f70d0f01a2dd_paper.pdf','19 pages, task descriptions and scoring'],
        ['AI Literacy for Recruiter',EX+'/ai-literacy-for-recruiter'],
        ['AI Literacy for HR Manager',EX+'/ai-literacy-for-hr-manager'],
        ['AI Literacy for Operations Manager',EX+'/ai-literacy-for-operations-manager'],
        ['Help: your business skills assessment','https://support.codesignal.com/hc/en-us/articles/29816242621079-Understanding-Your-CodeSignal-Business-Skills-Assessment','candidate screens'],
        ['Help: how monitoring works','https://support.codesignal.com/hc/en-us/articles/360039872174-What-is-proctoring-and-how-does-it-work'],
        ['Help: understanding the score','https://support.codesignal.com/hc/en-us/articles/13408542717079-Understanding-Assessment-Score'],
        ['Demo video: hiring suite overview (Loom, 25 min)','https://www.loom.com/share/a59fd54a7c544437913495593d6aba67','sent to us by CodeSignal'],
        ['Video: The CodeSignal AI Collection (YouTube, 2:28)','https://www.youtube.com/watch?v=eci2Je5kx5w','AI literacy screens from 0:20 to 1:05'],
        ['AI skills assessments page','https://codesignal.com/ai-skills-assessments/']]},
      {type:'prose',html:ul(['CodeSignal\'s recap email to us (in case-studies/codesignal) gave the links and the price quote; it is not shown here because it contains contact details.','The demo video is mostly about coding tests; only the catalogue and setup screens are used.'])}
    ]}
    ]
  };
})();
