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
    ],
    zh:{
      product:'AI 素养和应用 AI 流利度评估',
      summary:'包含 65 项 AI 素养评估的资源库，大多针对特定岗位定制，考生需撰写提示词、判断 AI 输出，并与 AI 伙伴进行情景对话。',
      badges:[['截图来自 CodeSignal 的公开页面和演示视频，采集于 2026 年 11 月 24 日'],['价格为向我们报价'],['我们尚未参加测试',true]],
      glance:[['供应商术语','AI literacy（AI 素养）；applied AI fluency（应用 AI 流利度）'],
        ['AI 专项内容','整个评估均为 AI 内容：3 项关于使用和判断 AI 的任务'],
        ['实操 AI 使用','是：在内置 AI 工作区中撰写并运行提示词'],
        ['检验 AI 输出','是：审查含有植入错误的 AI 生成文本，然后修正'],
        ['反馈给参与者','仅在雇主选择分享分数时提供'],
        ['完成时间','岗位版本 30 分钟；通用版本 45 至 60 分钟']],
      facts:[['65','项 AI 素养评估'],['30 分钟','岗位版本，3 项任务'],['200–600','分数范围'],['4','技能等级'],['US$30','每次评估（向我们报价）']],
      compare:{
        'Who it is for':'面向雇主评估销售、市场、人力资源、运营、客服和行政岗位的候选人及在职员工',
        'Length':'岗位版本 30 分钟，3 项任务；通用 AI 素养版 45 分钟；应用 AI 流利度版 60 分钟',
        'What it measures':'对生成式 AI 能力与局限的认知、使用熟练度、提示词设计、批判性思维，以及一项岗位技能',
        'Question formats':'简答题、提示词撰写、审查并改写 AI 输出、与 AI 伙伴进行口头或文字对话',
        'AI-specific content':'全部内容均为 AI 相关',
        'Hands-on AI task':'是。在应用 AI 流利度评估中，考生使用内置 AI 模型撰写提示词，提示过程被记录并评分。',
        'Assessment report':'200 至 600 分的总分、每项技能的等级、诚信判定，以及可选的 AI 生成关键要点',
        'Feedback to participant':'由雇主决定是否分享分数',
        'Monitoring':'可选：录制摄像头、麦克风和屏幕，拍摄证件照和面部照片，由 CodeSignal 团队审查',
        'Price':'向我们报价：每年 US$15,000（500 次评估，即每次 US$30）。公开方案起价 US$79/月；岗位版本仅限企业方案。'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'产品简介',html:'<p>CodeSignal 以编程测试闻名。2025 年 4 月推出 AI 素养评估，2026 年 7 月将其扩展为面向商业职能的岗位专属版本资源库。无需编程背景。</p><p>每项评估由三类任务组成：判断 AI 适用于哪些工作环节、撰写或运行提示词、在使用前检查 AI 输出。大多数评估以与扮演同事的 AI 伙伴进行简短对话结尾。</p>'},
        {type:'table',title:'三种主要评估',head:['评估','时长','测量技能','方案'],rows:[
          ['AI 素养评估（通用版）','45 分钟，10 项任务','能力认知、局限认知、熟练度与使用','Build'],
          ['岗位 AI 素养版（如市场经理）','30 分钟，3 项任务','以上三项，加批判性思维和一项岗位技能','Enterprise'],
          ['专业人士应用 AI 流利度','60 分钟，3 项任务','以上三项，加提示词设计与开发','Enterprise']]},
        {type:'two',title:'观察',cols:[
          {title:'包含的内容',items:['约 40 个非技术岗位的专属版本，从招聘专员到前台接待。','在内置 AI 模型中撰写提示词，提示过程被记录。','含有植入错误的 AI 生成文本，供考生发现并改写。','与 AI 伙伴进行口头对话任务。','固定量表上的总分，加每项技能的等级。']},
          {title:'未包含的内容',items:['这些评估没有练习版本。','没有为参与者提供的报告。','没有公开的效度数据；报告称"可应要求提供"。','未发现英语以外的语言版本。']}]}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'kv',title:'概况',items:[['成立','2015 年在旧金山成立，原名 CodeFights；2018 年更名为 CodeSignal。'],['创始人','Tigran Sloyan、Aram Shatakhtsyan 和 Felix Desroches；Sophia Baik 为首席运营官兼联合创始人。'],['融资','私人及风险投资支持：2020 年 $25m（Menlo Ventures）和 2021 年 $50m（Index Ventures）；总计约 $90m。'],['规模','约 125 名员工（第三方数据）；营收未公开。'],['业务量','"2100 万+次技能评估"（供应商数据）。']]},
        {type:'kv',title:'商业模式',items:[['购买者','招聘团队和学习发展负责人。已知客户包括 Capital One、Meta、Dropbox、Uber 和 Instacart。'],['购买原因','用于招聘 AI 技能人才、对现有员工进行基准测试，并证明 AI 培训投入的效果（供应商声明）。'],['收费方式','按年订阅，含使用额度；考生开始测试时消耗一个额度。公开方案：Build $79/月，Grow $479/月，Enterprise 按需报价。'],['向我们报价','US$15,000/年（500 次评估），或含开发者附加功能 US$18,000。即每次评估 US$30，最低 500 次。']]},
        {type:'prose',title:'雇主信任的原因',html:ul(['「认证评估」由主题专家设计，并由内部工业组织心理学家进行验证（供应商声明）。','自 2018 年起用于编程测试的固定 200–600 分制。','监控由 CodeSignal 人工审查，判定结果与分数一同展示。','SOC 2 Type II 安全认证，以及关于不利影响分析和美国招聘法规的声明。','知名科技公司客户。'])},
        {type:'timeline',title:'信任建立历程',items:[['2015','以 CodeFights 之名成立，为编程练习平台。'],['2018','更名为 CodeSignal；推出标准化分数。'],['2019','发布通用编程测试的研究框架。'],['2024','推出 CodeSignal Learn，含 AI 助教 Cosmo。'],['2025 年 4 月','推出 AI 素养评估。'],['2026 年 7 月','发布岗位专属 AI 素养评估资源库。']]},
        {type:'kv',title:'组织架构',items:[['评估科学','由工业组织心理学家组成的人才科学团队；报告署名"CodeSignal Skills Research"。未发现公开的科学负责人。'],['产品与内容','Brian Genisio，内容工程副总裁。'],['商务','Steve Bailey，首席营收官；Stéphanie Durand，战略合作副总裁。我们的联系人为客户经理。'],['市场与品牌','「认证评估」标签、新闻稿、博客、YouTube、报告、电子书和网络研讨会。'],['市场负责人','Brenna Lenoir，首席市场官。']]},
        {type:'prose',title:'待解问题',html:ul(['书面和口头回答由谁或什么系统评分？帮助中心称分数"自动计算"。','AI 素养评估未公开效度数据、样本量或不利影响结果。','公开样本结果显示总分为中级，但每项技能均标为高级，说明样本仅供参考。'])},
        {type:'links',title:'公司资料来源',items:[['管理团队','https://codesignal.com/leadership/'],['人才科学','https://codesignal.com/talent-science/'],['合规与信任','https://codesignal.com/compliance-trust/'],['定价','https://codesignal.com/pricing/'],['AI 素养资源库公告（2026 年 7 月）','https://codesignal.com/newsroom/press-releases/codesignals-ai-literacy-assessments-measure-effectiveness-of-ai-skills-across-the-workforce/'],['公司历史（维基百科）','https://en.wikipedia.org/wiki/CodeSignal']]}
      ]},
      {id:'platform',title:'平台',blocks:[
        {type:'steps',title:'雇主端：选择评估',items:[
          {file:'site/library-ai-literacy.jpg',title:'评估资源库',text:'公开可搜索。搜索"AI Literacy"返回 65 项评估，可按岗位类别、角色、技能和时长筛选。'},
          {file:'site/marketing-overview.jpg',title:'单项评估页面',text:'展示时长、任务数量、适用角色、评估内容和测量技能，附研究论文链接。'},
          {file:'video/demo-catalogue.jpg',title:'账户内部',text:'客户端同款目录，含内置助手（"Chat with Cosmo"）推荐评估。来自 CodeSignal 演示视频。'}]},
        {type:'steps',title:'考生端：监控开启时的设置',intro:'来自 CodeSignal 演示视频。',items:[
          {file:'video/demo-prepare.jpg',title:'准备事项',text:'一张证件照、一台带摄像头和麦克风的电脑，以及充足的不受干扰时间。'},
          {file:'video/demo-share-screen.jpg',title:'逐步检查',text:'浏览器检查、摄像头和麦克风、关闭其他标签页和应用、共享整个屏幕、网络检查。'},
          {file:'video/demo-face-check.jpg',title:'身份验证',text:'拍摄面部照片，然后拍摄证件照片。计时器仅在设置完成后启动。'}]},
        {type:'steps',title:'考生端：评估过程中',intro:'来自 CodeSignal 帮助中心。',items:[
          {file:'help/welcome.jpg',title:'欢迎页面',text:'显示总时间、题目数量和练习链接，右侧有雇主留言。'},
          {file:'help/pledges.jpg',title:'条款和承诺',text:'开始前需勾选确认：仅使用一个屏幕、不使用其他设备、不复制题目、不使用外部生成式 AI 工具。'},
          {file:'help/conversation.jpg',title:'对话任务',text:'与显示姓名、照片和计时器的 AI 伙伴进行口头角色扮演。规则始终显示在左侧。'},
          {file:'help/try-again.jpg',title:'回顾与重试',text:'角色扮演后考生可回放、重试或提交。任务简介和目标在左侧。'}]},
        {type:'prose',title:'评估过程中',html:ul(['概览页面显示总时间、题型和题目数量。','每题有独立计时器。说明在左侧，工作区在右侧。','书面任务以文档形式呈现。对话任务为口头形式：开启麦克风，开始对话，与显示姓名和照片的 AI 伙伴交谈。','可申请额外时间、键盘操作、缩放和屏幕阅读器支持。','录像由 CodeSignal 团队审查，15 天内删除，不与雇主共享。'])},
        {type:'steps',title:'研究论文：岗位版本的构建方式',intro:'每个岗位专属评估都有一份公开白皮书，说明其如何对应职业标准。',items:[
          {file:'whitepaper/recruiter-tasks.jpg',title:'每个角色三个部分',text:'每个岗位版本遵循相同结构：规划 AI 整合（约 10 分钟）、评估 AI 生成材料（约 13 分钟）、与 AI 同事讨论 AI 工具（约 7 分钟）。白皮书列出两种模拟类型：书面分析和对话模拟。'},
          {file:'whitepaper/scoring-formula.jpg',title:'评分公式',text:'岗位适配分数（200–600）使用基于布卢姆修订分类学的 80/20 公式计算。80% 来自各工作活动的按比例表现，20% 来自任务完美完成的加分。'},
          {file:'whitepaper/score-levels.jpg',title:'各等级含义',text:'白皮书给出了招聘专员的等级解读：从"发展中"（难以判断 AI 适用场景，需要指导）到"专家"（判断力精湛，明确的偏见缓解指令，深入处理边缘案例）。'}]}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'table',title:'专业人士应用 AI 流利度（60 分钟）',intro:'来自 CodeSignal 该评估的研究论文。',head:['任务','时长','考生操作'],rows:[
          ['咨询对话','约 15 分钟','口头角色扮演：为刚接触 AI 的同事提供数据安全、输出检查、AI 使用透明度和人工判断方面的建议'],
          ['项目规划提示词','约 20 分钟','使用内置 AI 模型撰写提示词，生成学习系统推广的项目计划，并根据需要优化提示词'],
          ['高管摘要','约 25 分钟','使用 AI 将多份来源文件整合为面向高层领导的摘要，然后编辑和核实']]},
        {type:'figure',file:'site/fluency-overview.jpg',caption:'CodeSignal 的专业人士应用 AI 流利度公开页面。'},
        {type:'table',title:'岗位 AI 素养版：客户经理（30 分钟）',head:['任务','考生操作'],rows:[
          ['AI 适用场景','撰写销售提案中哪些步骤适合使用 AI 的计划，以及一条提示词'],
          ['检查 AI 的工作','审查含有植入错误的 AI 生成提案文本（虚构资质、未经验证的回报数据、关于竞争对手的风险声明）并改写'],
          ['讨论','与"资深销售同事"进行 AI 引导的对话，讨论所做的选择']],
          note:'市场经理版本遵循相同模式：活动分析规划、AI 输出验证和反思性讨论。'},
        {type:'table',title:'招聘专员 AI 素养（30 分钟）',intro:'来自 CodeSignal 该评估的研究论文。场景为一份实时招聘需求。',head:['部分','时长','考生操作'],rows:[
          ['AI 辅助招聘规划','约 10 分钟','分析一份真实的招聘需求，规划 AI 如何加速大量筛选和被动候选人识别。撰写一条反映招聘经理优先事项的提示词，并包含防范常见 AI 陷阱的保障措施。'],
          ['评估 AI 生成的筛选材料','约 13 分钟','接收 AI 生成的筛选标准和面试问题。识别输出偏离招聘经理要求、引入偏见风险或方法论弱点的地方。改写内容以展示质量标准。'],
          ['招聘中的 AI 工具讨论','约 7 分钟','与资深招聘同行进行对话模拟。阐述在招聘中使用 AI 的决策框架，讨论风险与权衡，并处理新颖情景和边缘案例。']],
          note:'每个岗位版本使用相同的三部分模式：规划 AI 使用、检查 AI 输出、然后与 AI 同事讨论。'},
        {type:'figure',file:'site/recruiter-overview.jpg',caption:'CodeSignal 招聘专员 AI 素养的公开页面，为岗位专属版本之一。'},
        {type:'prose',title:'AI 素养评估通用版（45 分钟）',html:'<p>一个关于策划公司活动的故事贯穿十项任务。考生就 AI 是否适合总结、场地调研或财务报告等任务给出 50 至 100 字的回答，比较工具，撰写一条提示词，最后与 AI 面试官进行对话。</p>'},
        {type:'chips',title:'有专属版本的非技术岗位',items:[['客户经理'],['商务拓展经理'],['客户成功经理'],['市场经理'],['内容营销'],['招聘专员'],['人力资源经理'],['项目经理'],['运营经理'],['客服代表'],['行政助理'],['前台接待']],
          note:'共约 40 个非技术岗位；详见'+a(EX+'?search=AI%20Literacy','公开资源库')+'。'}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'steps',title:'公开样本结果',intro:'每项评估的公开页面展示一个演示结果。下方的逐题详情需要账户登录。',items:[
          {file:'site/fluency-sample-result.jpg',title:'应用 AI 流利度',text:'200–600 分制中得 424 分，"无诚信问题"，已用时间，以及四项技能的等级。'},
          {file:'site/marketing-sample-result.jpg',title:'市场经理 AI 素养',text:'五项技能，含一项岗位技能（活动策划）。总分为中级，所有技能标为高级。'},
          {file:'site/recruiter-sample-result.jpg',title:'招聘专员 AI 素养',text:'得分 467（高级），使用了 30 分钟中的 13 分钟。五项技能：生成式 AI 能力、局限性、熟练度、候选人筛选和判断力。均标为高级。'},
          {file:'site/hr-manager-sample-result.jpg',title:'人力资源经理 AI 素养',text:'得分 389（中级），使用了 30 分钟中的 22 分钟。岗位专属技能：劳动法与合规知识。五项技能均为中级。'},
          {file:'site/ops-manager-sample-result.jpg',title:'运营经理 AI 素养',text:'得分 440（中级），使用了 30 分钟中的 25 分钟。岗位专属技能：批判性思维。五项技能均标为高级。'}]},
        {type:'table',title:'四个等级',head:['等级','分数范围','对招聘专员的含义（来自白皮书）'],rows:[
          ['发展中','200–325','表现出对招聘 AI 工具存在的基本认知，但难以判断其适用场景。计划笼统，提示词模糊，仅能发现 AI 生成筛选材料中的少量问题。在使用 AI 工作流之前需要指导。'],
          ['中级','326–450','能识别适当的使用场景并发现 AI 输出中的部分问题，但可能遗漏合规风险、方法论问题或偏见。提示词显示出对角色背景的认知但缺乏精确性。适合在有经验的同事指导下使用 AI。'],
          ['高级','451–550','对 AI 适用与不适用场景有清晰的框架。经过深思熟虑的整合计划，将 AI 能力与特定任务特征相对应。能识别 AI 生成内容中的大多数重要问题并产出高质量改写。可能遗漏一个细微差别或边缘案例。'],
          ['专家','551–600','在整个招聘生命周期中展现出精湛的判断力。提示词结构精确，含有明确的偏见缓解指令。对 AI 生成材料进行全面评估，捕捉所有重要问题，包括细微的不一致。深入处理边缘案例，对不确定性展现出学术诚实。']],
          note:'这些描述来自招聘专员 AI 素养白皮书。每个岗位版本有其自身的解读；分数范围在所有 CodeSignal 评估中保持一致。'},
        {type:'prose',title:'分数计算方式',html:'<p>岗位适配分数使用 80/20 公式（来自白皮书）：80% 的分数来自所有工作活动的按比例表现，20% 为仅在任务完美完成时才授予的加分。结果被缩放至 200–600 分范围。每项评估对应 O*NET 职业数据库中的工作活动。</p>'},
        {type:'prose',title:'报告中还包含什么',html:ul(['监控审查的诚信判定，与分数一同展示；监控不影响分数。','可选的"AI 洞察"：由 AI 撰写的关于表现的关键要点。','逐题结果和用时。','CodeSignal 表示结果以其数据集为基准进行对比；样本中未出现百分位数。','由雇主决定考生是否能看到分数。未发现参与者反馈报告。'])}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队权衡',cols:[
          {title:'此处看到的思路',items:['一种三任务模式应用于每个岗位：AI 适用场景、撰写提示词、检查输出。','30 分钟岗位版本，含一项来自该岗位本身的技能。','含有植入错误的 AI 输出，需被发现并改写。','与 AI 伙伴的口头对话作为评估任务。','固定量表上的总分，配四个命名等级。','每项评估都有公开的研究论文。']},
          {title:'待讨论的问题',items:['我们想要一个通用评估、岗位版本，还是两者兼有？','与 AI 伙伴的口头任务对我们的参与者是否可接受？','如果技能等级不用于决策，是否应该展示？','哪个术语最适合描述该产品：就绪度、流利度还是素养？']}]},
        {type:'prose',title:'下一步',html:'<p>CodeSignal 的最低要求为每年 500 次评估。从我们的客户经理获取试用或样本候选人链接，可以让我们亲自参加应用 AI 流利度评估并查看真实报告。</p>'}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['评估资源库，搜索"AI Literacy"',EX+'?search=AI%20Literacy'],
          ['专业人士应用 AI 流利度',EX+'/applied-ai-fluency-for-professionals'],
          ['市场经理 AI 素养',EX+'/ai-literacy-for-marketing-manager'],
          ['研究论文：应用 AI 流利度（PDF）','https://k3-production-bucket.s3.amazonaws.com/uploads/201f1673-e9dd-467a-b83c-ea629e7310f5_paper.pdf'],
          ['研究论文：客户经理 AI 素养（PDF）','https://k3-production-bucket.s3.amazonaws.com/uploads/df9d00b7-66b1-4efa-a43c-721ce9e14055_paper.pdf'],
          ['研究论文：招聘专员 AI 素养（PDF）','https://k3-production-bucket.s3.amazonaws.com/uploads/dc9ff70f-8418-4b34-86af-f70d0f01a2dd_paper.pdf','19 页，任务描述和评分'],
          ['招聘专员 AI 素养',EX+'/ai-literacy-for-recruiter'],
          ['人力资源经理 AI 素养',EX+'/ai-literacy-for-hr-manager'],
          ['运营经理 AI 素养',EX+'/ai-literacy-for-operations-manager'],
          ['帮助：你的商业技能评估','https://support.codesignal.com/hc/en-us/articles/29816242621079-Understanding-Your-CodeSignal-Business-Skills-Assessment','考生界面'],
          ['帮助：监控工作原理','https://support.codesignal.com/hc/en-us/articles/360039872174-What-is-proctoring-and-how-does-it-work'],
          ['帮助：理解分数','https://support.codesignal.com/hc/en-us/articles/13408542717079-Understanding-Assessment-Score'],
          ['演示视频：招聘套件概览（Loom，25 分钟）','https://www.loom.com/share/a59fd54a7c544437913495593d6aba67','CodeSignal 发送给我们'],
          ['视频：CodeSignal AI 系列（YouTube，2:28）','https://www.youtube.com/watch?v=eci2Je5kx5w','AI 素养界面 0:20–1:05'],
          ['AI 技能评估页面','https://codesignal.com/ai-skills-assessments/']]},
        {type:'prose',html:ul(['CodeSignal 发送给我们的总结邮件（在 case-studies/codesignal 中）提供了链接和报价；因包含联系信息，此处未展示。','演示视频主要关于编程测试；仅使用了目录和设置界面。'])}
      ]}
      ]
    }
  };
})();
