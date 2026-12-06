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
    ],
    zh:{
      product:'AI Readiness（AI就绪度）档案（员工版和领导者版）',
      summary:'AI 就绪度通过一份 15 分钟的行为问卷推断得出：没有 AI 知识测验，也没有 AI 实操任务。',
      badges:[['截图来自 SHL 公开页面和 YouTube，采集于 2026 年 11 月 23 日'],['公司信息来自我们自己的 SHL 报告'],['我们未亲自参加测试',true]],
      glance:[['供应商术语','AI readiness（AI就绪度）'],
        ['AI 专项内容','无 AI 测试；就绪度由 8 项行为技能推断'],
        ['动手使用 AI','无'],
        ['检查 AI 输出','未测试；"批判性思维"是八项技能之一'],
        ['参与者反馈','一份个人发展报告，附有个人建议'],
        ['完成时间','约 15 分钟']],
      facts:[['15 分钟','问卷'],['96','项行为技能测量'],['8','项技能用于 AI 就绪度'],['4','个 AI 就绪度因子'],['2','个档案：员工版和领导者版']],
      compare:{
        'Who it is for':'大型雇主：招聘、发展、高潜力和继任决策',
        'Length':'约 15 分钟（Global Skills Assessment）',
        'What it measures':'职场行为。AI 就绪度使用 96 项技能中的 8 项，分为 4 个因子：AI 素养、分析能力、持续学习、AI 推广。',
        'Question formats':'从三个描述中选择最符合自己的',
        'AI-specific content':'没有专门的 AI 题目；陈述描述的是一般工作行为',
        'Hands-on AI task':'无',
        'Assessment report':'招聘方报告含每项技能的百分位；个人发展报告附建议；团队仪表板；领导者视图',
        'Feedback to participant':'面向个人撰写的发展报告',
        'Monitoring':'该问卷无特别说明；SHL 通常提供题目随机排列和可选远程监控',
        'Price':'AI 就绪度无公开价格。SHL 按方案和用量销售；2022 年英国政府价格单显示约每人 US$29（5,000 名候选人规模）。'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'产品概述',html:'<p>SHL 不单独销售 AI 测试。测试者完成其 Global Skills Assessment（一份 15 分钟的行为问卷），然后 SHL 将"AI Readiness Profile（AI就绪度档案）"应用于结果。共有两个档案：一个面向普通员工，一个面向领导者。</p><p>SHL 表示该档案衡量"员工有效使用 AI 所需的能力"，包括适应性、判断力、利用 AI 解决问题的能力以及敢于尝试的信心。SHL 还声明"不衡量技术技能或当前 AI 使用情况"。</p>'},
        {type:'figure',title:'SHL 自有幻灯片中的模型',file:'video/talk-ai-readiness-model.jpg',caption:'四个因子和八项技能。来自 SHL 的 YouTube 演讲（2025 年 11 月）。'},
        {type:'table',title:'AI-Ready Workforce Profile：四个因子，八项技能',head:['因子','技能'],rows:[
          ['AI 素养','理解 AI 技能 · 应用 AI 技能'],
          ['分析能力','批判性思维 · 重新构想解决方案'],
          ['持续学习','拥抱新技术 · 展现先驱者思维'],
          ['AI 推广','倡导 AI · 分享 AI 知识']]},
        {type:'table',title:'AI-Ready Leader Profile：四项能力，八种行为',head:['能力','行为'],rows:[
          ['人员领导力','激发承诺 · 发展与沟通'],
          ['前瞻思维','想象与创新 · 拥抱挑战与适应'],
          ['决策制定','审慎评估 · 做出道德决策'],
          ['AI 协作','营造 AI 就绪的氛围 · 应用网络领导力']],
          note:'员工档案使用 Global Skills Assessment。领导者档案使用 SHL 的人格问卷（OPQ）衡量，基于 1,600 名由其经理和团队评价的领导者构建。'},
        {type:'figure',title:'SHL 发现最薄弱的领导者行为',file:'video/talk-leader-behaviours.jpg',caption:'在 SHL 的数据中，灰色方框最需要发展：发展与沟通、营造 AI 就绪的氛围、应用网络领导力。来自 SHL 的 AI-ready leaders 网络研讨会（2026 年 3 月）。'},
        {type:'two',title:'观察',cols:[
          {title:'包含的内容',items:['一份 15 分钟的问卷，可用于招聘、发展和人才规划。','从同一结果生成不同的报告：分别面向招聘方和个人。','每项 AI 就绪度技能均有百分位数。','配套的领导者档案。']},
          {title:'未包含的内容',items:['没有测试 AI 知识的题目。','没有使用 AI 工具的任务，也不检查 AI 输出。','结果依赖于测试者对自身行为的描述。','无公开价格，也无当前 AI 就绪度报告的公开样本。']}]}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'callout',html:'<b>来源。</b>本标签内容是我们自有 SHL 报告（位于 ASSESSMENT 3 文件夹）的精简版，非新研究。'},
        {type:'kv',title:'概况',items:[['成立时间','1977 年，英国萨里，由心理学家创办；1978 年发布首个测试，1984 年推出旗舰人格问卷（OPQ）。'],['所有者','2018 年起由 Exponent Private Equity 持有，以 US$4 亿从 Gartner 收购。二十年内经历五次易主。'],['规模','2025 年约 2,465 名员工；半数以上在印度，工程和运营均设于此。'],['影响力','约 80% 的富时 100 指数公司和超过一半的财富全球 500 强企业使用。'],['业务范围','为工作决策衡量人才：招聘、晋升、继任和技能重塑。SHL 称之为"人才智能"。']]},
        {type:'kv',title:'商业模式',items:[['购买方','全球大型企业为主；另有大批量雇主（银行、客服中心、零售）、政府、高校和通过在线商店购买的小型企业。购买者通常是招聘主管和人力资源负责人。'],['购买原因','为招聘和晋升提供标准化、可辩护的信号：绩效预测、大批量高效处理、法律合规性和常模比较。'],['收费方式','按方案和候选人数量订阅；咨询式项目；服务；以及认证 HR 从业者使用其测试的付费培训。'],['参考价格','无全球价格单。英国政府列表（2022 年）：最多 100 名毕业生候选人约 US$4,000 至 US$10,000/年；5,000 人规模约每人 US$29。从业者认证约每人 US$3,870。']]},
        {type:'prose',title:'雇主信任的原因',html:'<ul><li>学术根基：创始人是发表论文的心理学家。</li><li>HR 专业人士熟知的具名工具（OPQ、Verify）。</li><li>与标准机构对齐：Global Skills Assessment 持有英国心理学会注册测试资质，HR 用户需参加 SHL 认证课程。</li><li>ISO 27001 和 SOC 2 安全认证；SHL 表示拥有 300 多名"人才科学家"和 15 项以上问卷验证研究。</li><li>经受住法律和监管审查的测试，有大规模比较数据支持。</li></ul>'},
        {type:'timeline',title:'信任建立历程',items:[['1977','创立为心理学咨询公司，后转型为测试出版商。'],['1984','OPQ 人格问卷推出；至今仍为旗舰产品。'],['2011','与 PreVisor 合并，扩展美国市场和大批量测试。'],['2012','被 CEB 以 US$6.6 亿收购；2017 年转入 Gartner。'],['2018','Exponent 从 Gartner 收购 SHL 并重新打造品牌。'],['2020','收购 Aspiring Minds（印度）：AI 面试、模拟、AMCAT。'],['2025','10 月发布 AI 就绪度模型；12 月 5 日员工报告在 SHL 平台上线。被 Josh Bersin Company 评为"AI Trailblazer"。'],['2026','发布 AI-Ready Leader 档案和 HR 领导者指南。']]},
        {type:'kv',title:'组织架构',items:[['评估科学','内部科学组织（"SHL Labs"）由心理学家和心理测量学家组成，编写测试和效度证据。Sara Gutierrez 为首席科学官；Kristin Allen 为心理测量学总监，Jeff Johnson 为首席研究科学家，主导 AI 就绪度研究。'],['产品与技术','Brenden Mielke 为首席产品官，负责产品和科学；工程团队构建平台（TalentCentral+）。'],['商务','Arthur Rassias 为首席营收官（全球销售）；Bryan Whelan 为首席增长官（产品组合、定价、市场推广）；Ciara Jordan 为首席运营官（运营、客户服务）。CEO：Andy Bradshaw。'],['市场营销与品牌','无消费者广告。通过 HR 专业渠道建立品牌：研究报告和指南、网络研讨会、与 Gartner 演讲者合办的虚拟峰会、分析师认可、案例研究和免费练习测试网站。'],['市场营销负责人','市场营销隶属于销售与市场营销联合团队，由首席营收官和首席增长官领导。SHL 领导层页面未列出首席市场营销官。']]},
        {type:'prose',title:'待解问题',html:'<ul><li>两个 AI 就绪度档案均未找到技术手册；SHL 引用了近一百万份问卷结果和 1,600 名领导者的研究。</li><li>AI 就绪度定价未公开。</li><li>中型买家选择替代方案的最常见原因是价格偏高。</li></ul>'}
      ]},
      {id:'platform',title:'平台',blocks:[
        {type:'figure',title:'参与者看到的界面',file:'site/question-screen.jpg',caption:'每屏一题："以下哪个描述最像你？"三个陈述、一个返回按钮和一个进度条。来源：SHL 的 Global Skills Assessment 页面。'},
        {type:'prose',html:'<ul><li>约 15 分钟完成，在 SHL 的 TalentCentral+ 平台上。AI 就绪度报告于 2025 年 12 月 5 日在该平台上线。</li><li>SHL 练习测试网站提供练习版（"Video Interview and Global Skills"）；需注册。</li><li>可申请屏幕阅读器支持、大字体和额外时间。</li><li>语言：19 至 31 种，取决于参考的 SHL 页面。</li><li>未找到：邀请措辞、说明页面以及是否限时。</li></ul>'},
        {type:'figure',title:'从问卷到报告',file:'video/talk-report-flow.jpg',caption:'SHL 的流程概述：15 分钟问卷、八项技能、个人 AI 就绪度报告，然后是团队层面数据。来自 SHL 的 YouTube 演讲。'},
        {type:'steps',title:'雇主看到的内容',items:[
          {file:'site/report-organisation.jpg',title:'团队仪表板',text:'如"多少人在‘拥抱新技术’上表现突出"等关键数据，可将个人与团队进行对比。'},
          {file:'site/page-what-it-measures.jpg',title:'两个档案',text:'SHL 的 AI 就绪度页面同时展示员工档案和领导者档案。'}]},
        {type:'prose',title:'提供方式',html:'<p>SHL 表示 AI 就绪度可与其技能发展、毕业生、大批量、专业和管理层招聘、高潜力识别、继任规划和领导者发展等解决方案配合使用。</p>'}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'callout',html:'<b>阅读说明。</b>SHL 的问卷不涉及 AI。题目是一般行为陈述。SHL 的心理测量模型利用人们描述工作习惯的模式，将回答映射到八项 AI 就绪度技能（见"概述"标签）。"评估报告"标签展示由这些行为回答生成的 AI 就绪度分数。'},
        {type:'prose',title:'题型',html:'<p>测试者比较关于工作行为的简短陈述，选出最像自己的一条，然后从剩余选项中再次选择。SHL 称之为强制选择格式，表示该格式可减少测试者给出过高自我评价的倾向。测评衡量 SHL 通用能力框架中的 96 项行为技能；其中 8 项构成 AI Readiness Profile。</p><p>SHL 的演讲者表示这些陈述"没有专门谈论 AI"。SHL 展示的示例包含三个陈述：为自己的行为负责、根据听众的知识水平调整表达、以及主动寻找技术工具以更快完成工作。只有第三条与技术相关。</p>'},
        {type:'figure',file:'site/question-screen.jpg',caption:'SHL 的题目界面预览。三个行为陈述；选择最像你的一个，然后从剩余两个中再选。'},
        {type:'prose',title:'为什么通用行为陈述能产生 AI 就绪度分数',html:'<p>SHL 的模型假设日常工作行为可以预测一个人对 AI 的反应。例如，始终选择寻找新技术工具和尝试陌生方法相关陈述的人，在"拥抱新技术"和"展现先驱者思维"上可能比选择遵循既定程序的人得分更高。</p><p>SHL 未公开映射规则、题库或此推断背后的统计模型。其公开声明是该方法基于 15 项以上验证研究和近一百万份已完成的问卷。</p>'},
        {type:'table',title:'八项 AI 就绪度技能及 SHL 的评估标准',intro:'根据 SHL 的报告预览和公开描述整理。问卷中的行为陈述旨在揭示这些模式，但不直接提及 AI。',head:['技能','SHL 在行为回答中寻找的特征'],rows:[
          ['理解 AI 技能','理解概念和方法，看到工具如何节省时间并支持长期目标'],
          ['应用 AI 技能','负责任地使用工具，检查系统输出，遵守规则'],
          ['批判性思维','质疑假设，权衡证据，看到表面之外的问题'],
          ['重新构想解决方案','寻找新的问题解决方式，而非重复过去的做法'],
          ['拥抱新技术','寻找不熟悉的工具，尝试新方法'],
          ['展现先驱者思维','倡导新方法，乐于成为第一个尝试的人'],
          ['倡导 AI','在团队或组织中推动 AI 的采用'],
          ['分享 AI 知识','将所学传递给同事，建立集体能力']]},
        {type:'figure',title:'领导者档案：人格问卷格式',file:'site/personality-example.jpg',caption:'SHL 的领导者档案公开示例：三个陈述为一组；标记一个最像你的（M）和一个最不像你的（L）。陈述包括尝试新活动、考虑他人感受和提出原创想法。均未提及 AI。'},
        {type:'callout',html:'<b>缺口。</b>不存在公开的题目列表，也没有任何题目测试 AI 知识或要求使用 AI 工具。SHL 的练习测试网站提供需注册的"Video Interview and Global Skills"测试，但不提供 AI 就绪度练习测试。将行为回答转化为 AI 就绪度百分位数的方法未公开。'}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'prose',html:'<p>以下报告均由"样题"标签中展示的同一份 15 分钟行为问卷生成。无需参加额外的 AI 测试。SHL 的模型解读行为选择模式，为八项 AI 就绪度技能各分配一个百分位数。</p>'},
        {type:'steps',title:'同一份回答生成四种输出',intro:'预览发布于 SHL 的 AI 就绪度页面。',items:[
          {file:'site/report-recruiter.jpg',title:'招聘方报告',text:'每项技能有一个条形图和百分位数（如"理解 AI 技能"第 30 百分位），附技能定义和关于候选人的段落。'},
          {file:'site/report-development.jpg',title:'发展报告',text:'面向个人撰写（"你利用你现有的工作知识……"），附有实用建议如留意重复性任务、询问同事如何使用 AI。'},
          {file:'site/report-organisation.jpg',title:'组织视图',text:'以图形或表格形式展示一个群体的优势和发展需求的仪表板。'},
          {file:'site/report-leadership.jpg',title:'领导者视图',text:'雷达图展示八种领导者行为的五分制评分，可将个人与群体进行比较。'}]},
        {type:'prose',title:'报告格式亮点',html:'<ul><li>分数为百分位数：显示个人在比较群体中的位置。</li><li>同一结果对招聘方和个人使用不同措辞。</li><li>发展建议是小而具体的行动。</li><li>SHL 从自有数据中得出的核心发现："仅三分之一的员工和五分之一的领导者已为 AI 做好准备"。"已做好准备"的分界标准未公开。</li><li>完整的 AI 就绪度报告样本未公开；以下展示两份相关的公开样本。</li></ul>'},
        {type:'gallery',variant:'doc',title:'公开样本：AI Skills Candidate Report（2024 年，5 页）',intro:'SHL 的早期 AI 报告，作为样本发布。七项技能，各有 10 分制标记、定义、关于个人的一句话和两条发展建议：合理应用防护措施、倡导 AI、拥抱 AI、编写提示词、识别机会、整合解决方案、战略性启发。当前的八技能档案已取代此报告。',limit:5,items:[
          {file:'report/ai-skills-p1.jpg',label:'第 1 页：封面和说明'},{file:'report/ai-skills-p2.jpg',label:'第 2 页：防护措施、倡导 AI'},{file:'report/ai-skills-p3.jpg',label:'第 3 页：拥抱 AI、编写提示词'},{file:'report/ai-skills-p4.jpg',label:'第 4 页：识别机会、整合解决方案'},{file:'report/ai-skills-p5.jpg',label:'第 5 页：战略性启发'}]},
        {type:'gallery',variant:'doc',title:'公开样本：Global Skills Development Report（14 页）',intro:'个人从 15 分钟问卷获得的报告：八个技能领域的图表，然后是两项优势、两项发展机会和每个领域的勾选式发展建议，以及个人发展计划。',limit:4,items:[
          {file:'report/skills-dev-p04.jpg',label:'技能领域概览'},{file:'report/skills-dev-p06.jpg',label:'详情：优势、机会、建议'},{file:'report/skills-dev-p03.jpg',label:'介绍和目标设定'},{file:'report/skills-dev-p14.jpg',label:'个人发展计划'},
          {file:'report/skills-dev-p01.jpg',label:'封面'},{file:'report/skills-dev-p02.jpg',label:'目录'},{file:'report/skills-dev-p05.jpg',label:'反思问题'},{file:'report/skills-dev-p07.jpg',label:'支持与合作'},{file:'report/skills-dev-p08.jpg',label:'互动与展示'},{file:'report/skills-dev-p09.jpg',label:'分析与解读'},{file:'report/skills-dev-p10.jpg',label:'创造与概念化'},{file:'report/skills-dev-p11.jpg',label:'组织与执行'},{file:'report/skills-dev-p12.jpg',label:'适应与应对'},{file:'report/skills-dev-p13.jpg',label:'进取与表现'}]}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队权衡',cols:[
          {title:'此处观察到的思路',items:['AI 就绪度作为测试者已参加的问卷的一个分析视角，无需额外测试。','15 分钟、每屏一题的格式，附进度条。','每项技能有百分位数，附技能的简明定义。','同一结果生成两份报告：一份面向招聘方，一份面向个人。','团队仪表板和独立的领导者档案。']},
          {title:'待讨论的问题',items:['仅凭自述行为是否足以作为 AI 就绪度的证据，而无需知识测验或实操任务？','我们是否需要领导者版本和员工版本？','结果应为相对于群体的百分位数，还是相对于标准的分数？','哪个术语最适合这个产品：readiness（就绪度）、fluency（流利度）还是 literacy（素养）？']}]}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['SHL AI Readiness 页面',AIR,'报告预览和档案'],
          ['SHL Global Skills Assessment 页面',GSA,'格式、时间、题目预览'],
          ['SHL 练习测试','https://www.shl.com/shldirect/en/practice-tests/'],
          ['版本说明：AI 就绪度报告（2025 年 12 月）','https://support.shl.com/documents/1090/attachments/7316'],
          ['AI 就绪度 HR 领导者指南（PDF）','https://www.shl.com/assets/premium-content/the-ai-readiness-guide-for-hr-leaders-en.pdf'],
          ['赋能超级员工（PDF，技能定义）','https://www.shl.com/assets/premium-content/Empowering-the-Superworker-Unlocking-Critical-Skills-In-An-AI-Era-v2.pdf'],
          ['问卷发展报告样本（PDF）','https://service.shl.com/docs/Global%20Skills%20Development%20Report%20International%20English.pdf'],
          ['AI Skills Candidate Report 样本（2024 年，PDF）','https://service.shl.com/docs/Sample_Candidate_sample.candidate@shl931.com_AISkillsCandidateReport_1572760.pdf'],
          ['SHL 示例题目：人格问卷','https://www.shl.com/shldirect/en/example-questions/personality-questionnaire/'],
          ['SHL 领导团队','https://www.shl.com/about/company/leadership-team/'],
          ['视频：构建 AI 就绪劳动力（阿联酋演讲）','https://youtu.be/5p877sj9nOg','模型 10:00，报告流程 21:46'],
          ['视频：AI-Ready Leader','https://youtu.be/9WR4NqDOO6E'],
          ['视频：Global Skills Assessment','https://youtu.be/EfiKV9ig2Hs']]},
        {type:'prose',html:'<ul><li>您的笔记（SHL Assessment Offerings and Sample Questions）已存档在 case-studies/shl 中。</li><li>您的笔记还涵盖了 SHL 的推理、人格、编程和客服中心产品；因本次评审仅涉及非技术 AI 相关评估，这些内容已省略。</li><li>您笔记中的图片带有飞书水印，因此此处的截图重新从 SHL 公开页面采集。</li><li>公司信息来自我们自有的 SHL 报告，未重新核实。</li></ul>'}
      ]}
      ]
    }
  };
})();
