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
    ],
    zh:{
      product:'AI 就绪度评估（按岗位定制）',
      summary:'非固定测试：Vervoe 按岗位定制任务，让人在真实工作场景中使用 AI，然后用 AI 评分。',
      badges:[['Vervoe 给我们的提案，以及公开页面'],['无现成 AI 测试：按岗位定制',true],['我们尚未体验或参加其 AI 评估',true]],
      glance:[['供应商术语','AI readiness（AI 就绪度）；也使用 AI fluency、AI skills 和 AI capability'],
        ['AI 专项内容','五项 AI 技能，通过为每个岗位定制的任务进行测试'],
        ['实操 AI 使用','Vervoe 描述为使用 AI 完成的任务；未公开展示'],
        ['检查 AI 输出','一项命名技能，例如评审 AI 生成的分析报告'],
        ['参与者反馈','可选的 PDF 成绩单；除非雇主开启，否则不发送'],
        ['完成时间','不固定；生成器生成 9 至 12 道题']],
      facts:[['5','项 AI 技能'],['9 至 12','道题/每份生成的评估'],['30 分钟内','即可创建一份（供应商说法）'],['0','公开的 AI 样题'],['未公布','价格']],
      compare:{
        'Who it is for':'面向因 AI 而改变的岗位的招聘雇主，以及检查现有员工 AI 就绪度的企业',
        'Length':'不固定。评估生成器生成 9 至 12 道题；模拟任务限时（Vervoe 演示中为 10 分钟）',
        'What it measures':'提示词构建与迭代、输出评估、AI 工作流整合、判断何时不应使用 AI、对 AI 生成内容的判断力',
        'Question formats':'文本、视频、音频、选择题、文件上传、文档、电子表格、演示文稿和工作模拟',
        'AI-specific content':'为岗位编写的任务，例如营销人员撰写并优化 AI 营销文案。无通用 AI 题库',
        'Hands-on AI task':'Vervoe 描述为是：任务需使用 AI 工具完成。无公开截图',
        'Assessment report':'雇主候选人卡片：排名、各技能得分、AI 摘要和建议面试问题。网站展示了"AI 技能档案"',
        'Feedback to participant':'可选的 PDF 成绩单，按技能显示低、中、高等级；默认关闭',
        'Monitoring':'抄袭和 AI 内容标记、位置标记和题目打乱；摄像头截图和身份验证为付费选项',
        'Price':'未公布；尚未向我们报价'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'产品简介',html:'<p>Vervoe 是一个以工作模拟为核心的技能评估平台。在 AI 方面，它不销售现成测试，而是为每个岗位定制评估，任务模拟该岗位如何使用 AI，并对产出进行评分。给我们的提案中还包含一个前置咨询步骤：先就每个职能部门"优秀 AI 能力"的标准达成一致，然后据此进行测试。</p>'},
        {type:'figure',file:'deck/generic-vs-role-based.jpg',caption:'Vervoe 自己对通用 AI 素养测试与其按岗位定制方法的对比。来自 Vervoe 发给我们的提案（供应商说法）。'},
        {type:'table',title:'Vervoe 对三个术语的使用方式',intro:'来自 Vervoe 2026 年 9 月的指南。',head:['术语','Vervoe 的定义','如何测量'],rows:[
          ['AI literacy（AI 素养）','理解 AI 能做什么、在哪里会出错','知识测试和情景题'],
          ['AI fluency（AI 流利度）','在真实工作任务中熟练使用 AI 工具','针对岗位的真实任务评估'],
          ['AI readiness（AI 就绪度）','整个劳动力的水平，由上述两者综合得出','汇总人员技能证据，与岗位需求进行比较']]},
        {type:'two',title:'观察',cols:[
          {title:'包含的内容',items:['为特定岗位定制的任务，而非通用测试。','五项 AI 技能，包括检查 AI 输出和判断何时不应使用 AI。','一个前置咨询步骤（Skills Advisory），在测试前先确定标准。','同一份评估可用于新员工招聘和在职员工评估。','AI 评分，含每项技能得分和书面摘要。']},
          {title:'不包含的内容',items:['未公开任何 AI 任务或题目示例。','其公开的 226 个岗位模板库中无现成 AI 评估。','AI 技能无固定长度、评分标准或基准。','未公布价格。','仅在雇主开启后才向参与者提供反馈。']}]}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'kv',title:'概况',items:[['成立时间','2016 年，墨尔本，创始人 Omer Molad（CEO）和 David Weinberg（首席产品官）。'],['所有权/融资','私有企业。已知融资：2017 年 100 万美元，2018 年 SEEK 领投 350 万美元。一家数据聚合商报告 2019 年有 300 万美元融资。此后未发现新融资。'],['规模','Vervoe 未披露。一家聚合商显示 2024 年 10 月有 24 名员工。团队描述为全远程。'],['业务范围','"受到 2,000 多家全球公司信赖"；评估"使用数百万候选人数据验证"（供应商说法）。'],['其他产品','工作模拟、AI 筛选代理、认知测试、面试安排、背景调查和 Skills Advisory。']]},
        {type:'kv',title:'商业模式',items:[['谁在购买','企业招聘和人力资源团队。AI 就绪度方面：首席人力资源官和转型负责人。'],['购买原因','用真实工作样本替代简历筛选。在 AI 方面：了解谁能真正使用 AI，包括招聘和在职员工。'],['收费方式','未公布；定价页面显示"请求报价"。新客户无自助试用。尚未向我们报价。'],['销售方式','销售主导的演示。向我们提议在一两个职能部门进行试点，从 Skills Advisory 会议开始。']]},
        {type:'prose',title:'雇主信任的原因',html:ul(['Skills Advisory 由 Kasey Harboe Guentert 博士领导，她是职业心理学家，曾任职于 Airbnb、Meta、SHL 和 Korn Ferry。','其 AI 评分每年由第三方 Holistic AI 进行偏见审计（供应商说法；数据不可读）。','ISO 27001:2022 安全认证；数据存储在美国、欧盟或澳大利亚。未提及 SOC 2。','客户包括 Australia Post、Walmart Mexico、Dentsu、Bank of Queensland 和 Medibank。','Vervoe 告诉我们 Uber 在全球客服团队中使用该平台（供应商说法）。'])},
        {type:'timeline',title:'信任建立过程',items:[['2016','在墨尔本成立。'],['2017','进入美国市场，获得 100 万美元融资。'],['2018','SEEK 领投 350 万美元融资。'],['2021','发布客户服务模拟器。'],['2025','AI 评估生成器（2 月）：从职位描述自动生成评估。'],['2026','年中推出 AI 技能和 AI 就绪度页面；8 月发布 Skills Advisory（含 AI 就绪度咨询）。']]},
        {type:'kv',title:'组织架构',items:[['评估科学','Skills Advisory，由 Kasey Harboe Guentert 博士领导。Vervoe 还提到有内部评估和职业心理学团队（供应商说法）。'],['产品与技术','David Weinberg，联合创始人兼首席产品官。未找到独立的技术负责人。'],['商务','Nick Bailey，首席营收官。我们的联系人是亚太和 EMEA 销售总监。'],['市场与品牌','通过博客指南、网络研讨会、客户案例和自助产品导览进行推广。'],['市场负责人','Ashish Shetty，增长负责人。未找到首席市场官。']]},
        {type:'prose',title:'待解问题',html:ul(['未公开任何 AI 产品名称、时长或样题。AI 页面最早出现在 2026 年中。','测试中是否内置 AI 工具，还是用户使用自己的工具，均未展示。','未公布任何可靠性或效度数据，无论是 AI 任务还是整体评估。','2019 年以来的融资和员工人数未公开。'])},
        {type:'links',title:'公司来源',items:[['Vervoe：关于我们','https://vervoe.com/about/'],['新闻稿：Skills Advisory（2026 年 8 月）','https://vervoe.com/press/vervoe-launches-skills-advisory-and-intelligent-interview-scheduling-to-extend-skills-validation-across-the-hiring-process/'],['Startup Daily：SEEK 领投融资（2018）','https://www.startupdaily.net/2018/05/vervoe-seek-funding-recruitment/'],['Vervoe：信任与安全','https://vervoe.com/trust-and-security/'],['Vervoe：AI 偏见审计结果','https://vervoe.com/ai-bias-audit-results/'],['Vervoe：客户','https://vervoe.com/customers/'],['Vervoe：定价','https://vervoe.com/pricing/']]}
      ]},
      {id:'platform',title:'平台',blocks:[
        {type:'steps',title:'参与者看到的界面',intro:'截图来自 Vervoe 客户服务评估的自助导览。"ACMi"是 Vervoe 在此导览中使用的虚构公司名称，不是独立供应商。深色框是导览说明。',items:[
          {file:'tour/tour-01.jpg',title:'邀请',text:'雇主发送的欢迎信息，说明答题形式可以是选择题、文本或视频，可随时完成。'},
          {file:'tour/tour-04.jpg',title:'须知',text:'默认须知要求不使用 ChatGPT 等 AI 工具，并说明会检查答案是否为复制或 AI 生成内容。'},
          {file:'tour/tour-06.jpg',title:'逐题呈现',text:'每道题独占一页，带"保存并继续"按钮。右侧列表显示进度。'},
          {file:'tour/tour-11.jpg',title:'限时工作模拟',text:'模拟帮助台收件箱，含工单、知识库和倒计时。参与者在 10 分钟内尽可能多地回复工单。'}]},
        {type:'gallery',variant:'wide',title:'导览中的更多截图',limit:4,items:[tour(7,'选择题'),tour(8,'音频回答："电话模拟"'),tour(9,'视频回答，最长 3 分钟'),tour(10,'限时模拟开始'),tour(13,'选择回复模板'),tour(15,'知识库文章'),tour(2,'筛选问题'),tour(5,'麦克风和摄像头检查')]},
        {type:'prose',title:'平台工作原理',html:ul(['雇主根据职位描述创建评估。Vervoe 生成器可生成最多四个技能组和 9 至 12 道题（供应商说法）。','题目类型：文本、音频、视频、选择题、数字、文件上传、打字测试、Google 或 Microsoft 文档、电子表格、演示文稿和模拟任务。','答案由 AI 按评分标准评分。招聘人员可以 0 至 10 分重新评分，这会优化该评估的评分模型。','题目和答案可使用任何语言；候选人界面为英文或西班牙文。','诚信检查：复制文本和 AI 内容标记、位置标记和题目打乱。摄像头截图和身份验证为付费选项。'])},
        {type:'callout',html:'<b>AI 使用由雇主决定。</b>Vervoe 帮助中心提供两种示例措辞：一种要求独立完成，另一种允许使用 ChatGPT 等工具。导览展示的是前者。AI 就绪度评估中如何提供 AI 工具未有展示。'}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'figure',file:'site/four-questions.jpg',caption:'Vervoe 的 AI 就绪度框架：从招聘技能到劳动力映射再到影响建模的四个维度。评估任务围绕这些维度构建。'},
        {type:'callout',html:'<b>未找到。</b>Vervoe 未公布任何 AI 任务示例。以下为其对任务的描述及通用题目格式。'},
        {type:'chips',title:'五项 AI 技能',note:'来自 Vervoe 的 AI 技能评估页面。',items:[['提示词构建与迭代'],['输出评估与优化'],['AI 工作流整合'],['判断何时不应使用 AI'],['对 AI 生成内容的应用判断']]},
        {type:'table',title:'Vervoe 列举的示例任务',intro:'来自 Vervoe 网站的单行描述。完整任务未公开。',head:['岗位','任务','对应技能'],rows:[
          ['营销经理','撰写摘要，然后通过三轮优化改进提示词','提示词构建与迭代'],
          ['营销经理','评审 AI 生成的竞品分析报告','输出评估与优化'],
          ['营销经理','规划从 AI 草稿到人工审核的交接流程','AI 工作流整合'],
          ['营销经理','应对涉及受限数据的场景','判断何时不应使用 AI'],
          ['营销经理','编辑 AI 撰写的摘要以符合品牌调性','对 AI 生成内容的判断'],
          ['数据分析师','检查 AI 生成的分析结果','输出评估'],
          ['客户成功','借助 AI 起草客户回复','未注明']]},
        {type:'prose',title:'Vervoe 对任务设计的建议',html:ul(['从实际岗位出发，而非通用 AI 话题。','提供真实任务、AI 工具访问权限和明确目标。','对产出和工具使用方式进行评分。','最重视判断力：能否识别 AI 输出中的错误或不完整之处？','每个结果可追溯到具体任务。'])},
        {type:'steps',title:'通用题目格式',intro:'来自 Vervoe 客户服务评估导览。仅展示格式，非 AI 内容。',items:[
          {file:'tour/tour-06.jpg',title:'书面回答',text:'一个简短工作情境和一个开放文本框。'},
          {file:'tour/tour-07.jpg',title:'选择题',text:'一个客户问题配四种处理方式。'},
          {file:'tour/tour-09.jpg',title:'视频回答',text:'列出要涵盖的要点，然后录制或上传最长三分钟的视频。'},
          {file:'tour/tour-13.jpg',title:'模拟任务',text:'在模拟帮助台中，选择并发送每个工单的最佳回复。'}]}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'figure',title:'AI 技能档案',file:'site/ai-skills-profile.jpg',caption:'Vervoe 展示的 AI 技能结果：五项技能各一个百分制分数，每个分数链接到产生该分数的任务。这是网站示意图，非真实报告。'},
        {type:'steps',title:'雇主看到的内容',intro:'真实的"候选人卡片"，来自 Vervoe 帮助中心。姓名为 Vervoe 的示例数据。',items:[
          {file:'help/card-header.jpg',title:'得分与排名',text:'总百分比和在所有参加同一评估的人中的排名，以及所用时间。'},
          {file:'help/card-summary.jpg',title:'AI 摘要',text:'简短的书面总结，包含优势领域和改进空间。'},
          {file:'help/card-skill-scores.jpg',title:'各技能得分',text:'每项技能一个条形图：80% 及以上为绿色，40% 至 79% 为橙色，低于 40% 为红色。"成就"显示在群组中的顶部或底部位置。'},
          {file:'help/card-interview-questions.jpg',title:'建议面试问题',text:'根据候选人答案生成的后续面试问题。'},
          {file:'help/card-answers.jpg',title:'每道答案及评分',text:'题目、答案和 AI 预估分数。审阅者可以 0 至 10 分确认或修改评分。'}]},
        {type:'steps',title:'参与者可收到的内容',intro:'通过电子邮件发送的 PDF"成绩单"，仅在雇主开启反馈功能后发送。来自 Vervoe 帮助中心。',items:[
          {file:'help/feedback-p1.jpg',title:'摘要页',text:'用一句话说明最强和最弱技能，每项技能一个条形图，以及在低、中、高曲线上的总体位置。'},
          {file:'help/feedback-p2.jpg',title:'各技能分布曲线',text:'每项技能在低、中、高等级中的位置，与参加同一评估的其他人进行比较。'}]},
        {type:'prose',title:'评分机制',html:ul(['分数为相对分数：与参加同一评估的其他人进行比较。','雇主可以选择发送或不发送含排名的反馈。','反馈默认关闭，在评估关闭时或最后一次完成后 3 至 30 天发送。','Vervoe 表示其评分由第三方 Holistic AI 进行偏见审计（供应商说法）。'])},
        {type:'figure',title:'群组视图',file:'site/employer-outputs.jpg',caption:'Vervoe 展示的排名、技能组得分和面试官简报示意图。这是网站示意图。'},
        {type:'callout',html:'<b>未找到。</b>真实的 AI 就绪度报告、劳动力级别的就绪度报告，以及任何固定的 AI 技能等级或基准。'}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队权衡',cols:[
          {title:'此处看到的思路',items:['在特定岗位的任务中测试 AI 技能，而非作为独立科目。','"判断何时不应使用 AI"作为一项独立技能。','对 AI 输出的判断力比提示词编写更受重视。','在创建任何测试之前，先为每个职能部门定义标准。','同一份评估可用于招聘和在职员工。','每个分数可追溯到产生该分数的具体任务。']},
          {title:'待讨论的问题',items:['按岗位定制还是统一测试：哪种更适合我们的目的？','谁来为每个职能部门定义"优秀 AI 能力"？','每个岗位评估不同，分数之间如何具有可比性？','分数是相对于其他测试者的：这是否足够，还是需要固定标准？','参与者是否应始终获得反馈？']}]}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['Vervoe 给我们的提案："Building AI capability"（在 case-studies/vervoe 中）','https://vervoe.com/','四张幻灯片加一封电子邮件，2026 年 10 月；未在此完整发布'],
          ['Vervoe：招聘 AI 技能评估','https://vervoe.com/ai-skills-assessment/'],
          ['Vervoe：企业劳动力 AI 就绪度','https://vervoe.com/ai-readiness/'],
          ['Vervoe 指南：AI 就绪度评估（2026 年 10 月）','https://vervoe.com/ai-readiness-assessment/'],
          ['Vervoe 指南：AI 素养、AI 流利度和 AI 就绪度（2026 年 9 月）','https://vervoe.com/ai-literacy-vs-ai-fluency-vs-ai-readiness/'],
          ['Vervoe：自助产品导览','https://vervoe.com/features/product-demos/'],
          ['帮助中心：解读候选人卡片','https://help.vervoe.com/hc/en-us/articles/360056630272-Interpreting-Candidate-Cards-and-Results-in-Vervoe'],
          ['帮助中心：候选人反馈','https://help.vervoe.com/hc/en-us/articles/22667146745748-Enabling-the-Candidate-Feedback-Feature'],
          ['帮助中心：向候选人传达 AI 使用期望','https://help.vervoe.com/hc/en-us/articles/39391539186580-Communicating-AI-Expectations-to-Candidates'],
          ['帮助中心：防作弊功能','https://help.vervoe.com/hc/en-us/articles/36678288677908'],
          ['Vervoe：如何使用 AI（LLM 信息页面）','https://vervoe.com/llm-info/'],
          ['YouTube：Vervoe 工作原理（2:08，2026 年 4 月）','https://www.youtube.com/watch?v=CLSwAi9Yaaw','通用平台介绍；未找到关于 AI 评估的视频']]},
        {type:'prose',html:ul(['关于 AI 评估本身的所有内容均为 Vervoe 的描述。尚未看到任何 AI 任务、AI 报告或价格。','平台截图来自客户服务评估的导览，非 AI 评估。'])}
      ]}
      ]
    }
  };
})();
