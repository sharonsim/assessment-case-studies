(function(){
  var EX='https://www.bryq.com';
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};

  window.CASES.bryq={
    slug:'bryq', name:'Bryq', product:'AI Proficiency Assessment and AI Fluency Simulation',
    order:11, category:'AI fluency', evidence:'Desk research',
    badges:[['AI Proficiency Assessment: 25 SJT questions per level, three role-matched levels'],['AI Fluency Simulation: live AI assistant, about 15 minutes'],['No test taken by us',true]],
    summary:'Two complementary products: a situational judgement test scored on five dimensions, and a simulation where candidates complete real tasks with a live AI assistant.',
    glance:[['Vendor\'s term','AI proficiency (SJT) and AI fluency (simulation); uses both terms'],
      ['AI-specific content','Five dimensions: task strategy, prompting quality, critical evaluation, ethical use, workflow integration'],
      ['Hands-on AI use','Yes: the AI Fluency Simulation gives candidates a live AI assistant to complete tasks'],
      ['Checking AI output','Critical evaluation and validation is one of five scored dimensions'],
      ['Feedback to participant','No score shown to candidate (employer decides threshold)'],
      ['Time to complete','8 to 12 minutes for the SJT (by level); about 15 minutes for the simulation']],
    facts:[['5','scored dimensions, each 0 to 100'],['3 levels','Aware, Functional, Advanced (matched to role type)'],['25','SJT questions per level'],['15 min','AI Fluency Simulation with live AI assistant'],['From $69','per month (third-party estimate)']],
    compare:{
      'Who it is for':'Employers screening candidates; pairs with Bryq cognitive and personality assessments',
      'Length':'SJT: 8 to 12 minutes depending on level. Simulation: about 15 minutes.',
      'What it measures':'AI task strategy, prompting and interaction quality, critical evaluation and validation, ethical and responsible use, workflow integration and output quality',
      'Question formats':'Situational judgement (4 options scored 0 to 3) and task-based simulation with a live AI assistant',
      'AI-specific content':'Dedicated five-dimension framework aligned with UNESCO, SFIA v9, and OECD AI literacy frameworks',
      'Hands-on AI task':'Yes: the simulation gives a live AI assistant. Candidates draft replies, clean data, and spot ethical problems with AI help.',
      'Assessment report':'Composite score 0 to 100 with level label (Exceptional, Good, Average, Poor), five-dimension profile',
      'Feedback to participant':'No score shown to candidates',
      'Monitoring':'Not detailed',
      'Price':'From about $69 per month (Pro); AI assessment included in every plan at no extra cost'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>Bryq is a talent intelligence platform from Athens that offers two AI assessment products. The <b>AI Proficiency Assessment</b> (March 2026) is a situational judgement test with 25 questions, available at three role-matched levels. The <b>AI Fluency Simulation</b> (July 2026) puts candidates through realistic tasks with a live AI assistant.</p><p>Both score on five dimensions from 0 to 100, and results sit alongside Bryq\'s cognitive and personality assessments in a combined candidate profile.</p>'},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['A three-level design matched to role type: Aware (admin, support), Functional (marketing, finance, HR, ops), Advanced (strategy, leadership).','A live AI assistant in the simulation, so candidates interact with AI, not just answer questions about it.','Five clearly defined dimensions with 0 to 100 scoring.','Framework aligned to UNESCO, SFIA v9 and OECD AI literacy frameworks.','Included in every plan at no extra cost.']},
        {title:'What it does not include',items:['No score shown to candidates; the employer decides the threshold.','No published validity coefficients or reliability data.','Scoring across levels is not comparable (level-specific norms).','Small company with limited funding ($5.4M total).']}]},
      {type:'figure',file:'site/simulation-card.jpg',caption:'The AI Fluency Simulation card: candidates complete realistic tasks with a live AI assistant over about 15 minutes.'},
      {type:'callout',html:'<b>Evidence.</b> Desk research from Bryq\'s product pages, help centre, assessment samples page and news articles. No test taken.'}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[
        ['Founded','2014 or 2017 (sources disagree), Athens, Greece.'],
        ['CEO','George Kalyvas (appointed March 2025; joined as COO in 2024).'],
        ['Co-founder and CTO','Hassan Chahrour.'],
        ['Funding','$4M pre-Series A in June 2022 led by No Such Ventures; about $5.4M total.'],
        ['Size','Small (11 to 50 employees per directories).'],
        ['What else it sells','Cognitive assessments, personality assessments, structured interviews, talent analytics.']]},
      {type:'kv',title:'Business model',items:[
        ['Who buys','HR teams screening candidates; VidCruiter as a Preferred Assessment Partner.'],
        ['Why they buy','To combine AI proficiency with cognitive and personality data in one candidate profile.'],
        ['How it charges','Pro from about $69 per month; Enterprise by quote. AI assessment included in every plan.'],
        ['Where the AI features sit','Included at no extra cost on all plans.']]},
      {type:'prose',title:'Why employers trust it',html:'<ul><li>Claims validation by I/O psychologists; SIOP 2025 presentation on criterion validation.</li><li>Framework aligned to UNESCO, SFIA v9 and OECD AI literacy frameworks.</li><li>Adverse-impact testing across demographics claimed.</li><li>Broader assessments compared against Cattell\'s 16PF and NEO PI-R (vendor claim, no data published).</li></ul>'},
      {type:'timeline',title:'How that trust was built',items:[
        ['2014','Founded in Athens (or 2017; sources disagree).'],
        ['2022','$4M pre-Series A from No Such Ventures.'],
        ['March 2026','AI Proficiency Assessment launched (SJT format).'],
        ['July 2026','AI Fluency Simulation launched (live AI assistant).']]},
      {type:'kv',title:'How it is organised',items:[
        ['Assessment science','I/O psychologists named but not individually identified. SIOP 2025 presentation.'],
        ['Product and technology','Hassan Chahrour, co-founder and CTO.'],
        ['Commercial','George Kalyvas, CEO. VidCruiter partnership.'],
        ['Marketing and brand','Positioned as AI talent intelligence. Active blog and product news.']]},
      {type:'prose',title:'Open questions',html:'<ul><li>No published validity coefficients, reliability data or technical manual.</li><li>Founding year unclear (2014 or 2017).</li><li>Small company with limited funding; long-term viability.</li><li>Whether the AI Proficiency and AI Fluency products are separate or the same thing rebranded is unclear from the marketing.</li></ul>'},
      {type:'links',title:'Company sources',items:[
        ['About Bryq',EX+'/about/'],
        ['Pre-Series A announcement',EX+'/news/bryq-ai-talent-intelligence-raises-4-million-in-pre-series-a-funding/'],
        ['The Science',EX+'/the-science/'],
        ['Pricing',EX+'/pricing/']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'table',title:'The five dimensions',head:['Dimension','What it measures'],rows:[
        ['AI task strategy','When to use AI and what to delegate; recognising task suitability.'],
        ['Prompting and interaction quality','Writing effective prompts and iterating on them to get useful output.'],
        ['Critical evaluation and validation','Catching errors, hallucinations and inappropriate output.'],
        ['Ethical and responsible use','Privacy, bias, intellectual property and regulatory boundaries.'],
        ['Workflow integration and output quality','Turning AI output into professional, complete work product.']],
        note:'Each dimension is scored 0 to 100. Composite is an unweighted mean. Labels: Exceptional 80 to 100, Good 60 to 79, Average 40 to 59, Poor 0 to 39.'},
      {type:'table',title:'The three role-matched levels',head:['Level','Time','Target roles'],rows:[
        ['Aware','About 8 min','Entry-level, admin, support roles.'],
        ['Functional','About 10 min','Marketing, finance, operations, HR professionals.'],
        ['Advanced','About 12 min','Strategy, leadership, AI-adjacent roles.']],
        note:'Each level has 25 SJT questions with 4 options scored 0 to 3. Scores are level-specific and not comparable across levels.'},
      {type:'figure',file:'site/five-dimension-profile.jpg',caption:'A five-dimension candidate profile showing scores from 0 to 100 on each AI proficiency dimension with level labels.'},
      {type:'prose',title:'AI Proficiency Assessment (SJT)',html:'<p>Candidates see scenario-based questions and choose the best course of action from four options. Each option is scored 0 to 3 (not pass or fail). Answer options are randomised. The test is tool-agnostic: it asks about AI use in general, not specific tools.</p>'},
      {type:'figure',file:'site/question-cards.jpg',caption:'SJT question card examples showing situational judgement scenarios with four answer options.'},
      {type:'prose',title:'AI Fluency Simulation',html:'<p>Launched July 2026. Candidates complete realistic work tasks with a live AI assistant over about 15 minutes. Four themes: prompt construction, output evaluation, task-tool fit and workflow integration. This is the hands-on complement to the knowledge-based SJT.</p>'}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'gallery',title:'AI Fluency (Aware User): published sample questions',items:[
        {file:'site/sample-header.jpg',caption:'Bryq publishes sample questions for the AI Fluency (Aware User) assessment, with one question per dimension and four options to choose from.'},
        {file:'site/sample-q-ethical.jpg',caption:'Ethical & Responsible Use: a scenario about handling a confidential document with AI tools. The correct answer (blue radio) uses the company\'s approved tool instead of a free one.'},
        {file:'site/sample-q-strategy.jpg',caption:'AI Task Strategy: asking an AI assistant about tomorrow\'s meeting time. The correct answer recognises the AI cannot see your calendar and may invent a plausible time.'},
        {file:'site/sample-q-workflow.jpg',caption:'Workflow Integration & Output Quality: an AI-drafted meeting summary assigns an action to the wrong person. The correct answer fixes it and checks the remaining actions against your notes.'}]},
      {type:'table',title:'Five published sample questions (Aware level)',intro:'From Bryq\'s assessment samples page. Each is a scenario-based, single-best-answer item with four options and a worked explanation.',head:['Dimension','Scenario','Correct approach'],rows:[
        ['Ethical & responsible use','Improving a confidential document: use a free online AI tool or the company\'s approved one?','Use the approved tool. Free tools may store input, so removing labels or pasting excerpts does not make confidential content safe.'],
        ['AI task strategy','An AI assistant confidently answers what time tomorrow\'s meeting is. Should you rely on it?','No. Unless connected to your calendar, the AI cannot see your schedule and may invent a plausible time.'],
        ['Prompting & interaction quality','Writing new product descriptions that match your existing style. What to include in the prompt?','Provide one or two existing descriptions as examples and ask the AI to match their style and length.'],
        ['Critical evaluation & validation','An AI gives you a quote attributed to a business leader for a presentation slide. What should you do?','Check the quote against a reliable original source. AI tools often produce quotes that sound authentic but were never said.'],
        ['Workflow integration & output quality','An AI-drafted meeting summary assigns an action to the wrong person. What should you do?','Correct the owner, then check the other actions against your notes. One error is a sign others may be wrong too.']],
        note:'These are the five published Aware-level samples. Each includes a "Why is this the correct answer" explanation on the page.'},
      {type:'gallery',title:'AI Fluency Simulation interface',items:[
        {file:'site/welcome-page.jpg',caption:'The simulation welcome screen: Task 1 of 11, a timed scenario with a live AI assistant.'},
        {file:'site/simulation-task.jpg',caption:'Task 1 in progress: drafting a 100-word executive summary of NovaBridge\'s annual vendor review. The candidate interacts with a live AI assistant (right panel), which has generated a summary from the scenario data. Timer at 01:24, progress bar at 0%.'}]},
      {type:'table',title:'AI Fluency Simulation: three anonymised sample tasks',intro:'From the product page. These are task descriptions, not full items with answer options.',head:['Task','What the candidate does','Time'],rows:[
        ['Customer reply with AI','Draft a customer reply using an AI assistant, working within specific constraints. Tests prompting quality and workflow integration.','About 8 min'],
        ['Data cleaning with AI','Use AI on a messy CSV file, then find at least three errors in the AI output. Tests critical evaluation and validation.','About 10 min'],
        ['Ethical review','Spot an ethical problem in an AI-generated business plan and rewrite the problematic section. Tests ethical and responsible use.','About 12 min']],
        note:'These are from the product page. Actual task content, the AI assistant interface and scoring criteria are not publicly visible.'},
      {type:'callout',html:'Bryq is the only vendor reviewed that publishes both sample SJT questions with worked answers and a live simulation interface. The sample questions page covers the Aware level; Functional and Advanced samples are not published.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'prose',title:'What employers see',html:'<ul><li><b>Composite score:</b> 0 to 100 with a level label (Exceptional, Good, Average, Poor).</li><li><b>Five-dimension profile:</b> each dimension scored 0 to 100 with a strength label.</li><li><b>Combined view:</b> AI proficiency sits alongside cognitive and personality assessments in one candidate profile.</li><li><b>No pass or fail:</b> the employer decides the threshold for each role.</li></ul>'},
      {type:'prose',title:'What candidates see',html:'<p>No score is shown to the candidate. The help centre confirms this explicitly.</p>'},
      {type:'prose',title:'Scoring methodology',html:'<p>SJT: each question has four options scored 0 to 3. Per dimension: raw score out of 15 (five questions times three maximum), converted to 0 to 100. Composite: unweighted mean of the five dimensions. The scoring is transparent in the help centre, which is unusual among the vendors reviewed.</p>'}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['Two complementary assessment types: knowledge-based SJT plus hands-on simulation with a live AI assistant.','Three role-matched levels (Aware, Functional, Advanced) is a practical approach to role-fit.','The only vendor reviewed that publishes both sample SJT questions with worked answers and a live simulation interface.','Scoring methodology is transparently documented in the help centre.','Included in every plan at no extra cost removes a procurement barrier.']},
        {title:'Questions to discuss',items:['No candidate feedback. Should an AI assessment give the person something to learn from?','Small company ($5.4M funding). What is the risk if the product is discontinued?','SJT scores are level-specific. Can you compare an Aware-level result with a Functional-level one?','No published validity data. How much does the SIOP presentation count as evidence?']}]}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['AI Proficiency product page',EX+'/product/ai-proficiency/'],
        ['AI Proficiency resource page',EX+'/resources/ai-proficiency-assessment/'],
        ['AI Proficiency help article','https://help.bryq.com/en/articles/ai-proficiency'],
        ['AI Proficiency launch (news)',EX+'/news/product-updates/bryq-ai-proficiency-assessment-now-available/'],
        ['AI Fluency Simulation launch (news)',EX+'/news/product-updates/ai-fluency-now-live/'],
        ['AI Fluency sample questions (Aware level)',EX+'/assessment-samples/ai-fluency/'],
        ['Best AI skills assessment platforms (Bryq blog)',EX+'/blog/best-ai-skills-assessment-platforms/'],
        ['Validity article','https://help.bryq.com/en/articles/3591424-validity-of-the-bryq-assessment']]},
      {type:'prose',html:'<ul><li>No test taken. All information is from public pages, help centre, assessment samples and news articles.</li><li>The relationship between the AI Proficiency Assessment and AI Fluency Simulation is unclear from the marketing.</li></ul>'}
    ]}
    ],
    zh:{
      product:'AI 熟练度评估与 AI 流利度模拟',
      summary:'两款互补产品：一项基于五个维度评分的情境判断测试，以及一项让候选人使用实时 AI 助手完成真实任务的模拟。',
      badges:[['AI 熟练度评估：每个级别 25 道情境判断题，三个角色匹配级别'],['AI 流利度模拟：实时 AI 助手，约 15 分钟'],['我们未亲自参加测试',true]],
      glance:[['供应商术语','AI proficiency（AI 熟练度，情境判断）和 AI fluency（AI 流利度，模拟）；两个术语均使用'],
        ['AI 专项内容','五个维度：任务策略、提示词质量、批判性评估、伦理使用、工作流整合'],
        ['实操 AI 使用','是：AI 流利度模拟为候选人提供实时 AI 助手完成任务'],
        ['检验 AI 输出','批判性评估与验证是五个评分维度之一'],
        ['对参与者的反馈','不向候选人显示分数（由雇主决定阈值）'],
        ['完成时间','情境判断测试 8 至 12 分钟（按级别）；模拟约 15 分钟']],
      facts:[['5','评分维度，每项 0 至 100'],['3 个级别','Aware、Functional、Advanced（匹配角色类型）'],['25','每个级别的情境判断题数'],['15 分钟','AI 流利度模拟，含实时 AI 助手'],['$69 起','每月（第三方估算）']],
      compare:{
        'Who it is for':'雇主筛选候选人；可与 Bryq 认知和人格评估搭配使用',
        'Length':'情境判断测试：8 至 12 分钟（视级别而定）。模拟：约 15 分钟。',
        'What it measures':'AI 任务策略、提示词与交互质量、批判性评估与验证、伦理与负责任使用、工作流整合与输出质量',
        'Question formats':'情境判断（4 个选项，评分 0 至 3）和基于任务的模拟（含实时 AI 助手）',
        'AI-specific content':'专用五维度框架，对齐 UNESCO、SFIA v9 和 OECD AI 素养框架',
        'Hands-on AI task':'是：模拟提供实时 AI 助手。候选人在 AI 辅助下起草回复、清理数据、发现伦理问题。',
        'Assessment report':'综合分数 0 至 100，附级别标签（优秀、良好、一般、较差），五维度画像',
        'Feedback to participant':'不向候选人显示分数',
        'Monitoring':'未详细说明',
        'Price':'约 $69/月起（Pro）；AI 评估包含在所有方案中，无额外费用'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'产品简介',html:'<p>Bryq 是一家来自雅典的人才智能平台，提供两款 AI 评估产品。<b>AI 熟练度评估</b>（2026 年 3 月）是一项包含 25 道题目的情境判断测试，提供三个角色匹配级别。<b>AI 流利度模拟</b>（2026 年 7 月）让候选人使用实时 AI 助手完成真实任务。</p><p>两者均按五个维度评分（0 至 100），结果与 Bryq 的认知和人格评估一起呈现在综合候选人档案中。</p>'},
        {type:'two',title:'观察',cols:[
          {title:'包含的内容',items:['三级设计匹配角色类型：Aware（行政、支持）、Functional（市场、财务、HR、运营）、Advanced（战略、领导力）。','模拟中包含实时 AI 助手，候选人与 AI 互动，而非仅回答关于 AI 的问题。','五个明确定义的维度，评分 0 至 100。','框架对齐 UNESCO、SFIA v9 和 OECD AI 素养框架。','包含在所有方案中，无额外费用。']},
          {title:'未包含的内容',items:['不向候选人显示分数；由雇主决定阈值。','未发布效度系数或信度数据。','不同级别的分数不可比较（使用级别特定常模）。','小型公司，融资有限（总计 $5.4M）。']}]},
        {type:'figure',file:'site/simulation-card.jpg',caption:'AI 流利度模拟卡片：候选人使用实时 AI 助手在约 15 分钟内完成真实任务。'},
        {type:'callout',html:'<b>证据来源。</b>基于 Bryq 产品页面、帮助中心、评估样题页面和新闻文章的桌面研究。未亲自参加测试。'}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'kv',title:'概况',items:[
          ['成立时间','2014 年或 2017 年（来源不一致），希腊雅典。'],
          ['CEO','George Kalyvas（2025 年 3 月任命；2024 年以 COO 身份加入）。'],
          ['联合创始人兼 CTO','Hassan Chahrour。'],
          ['融资','2022 年 6 月 $4M pre-Series A，由 No Such Ventures 领投；总计约 $5.4M。'],
          ['规模','小型（目录显示 11 至 50 名员工）。'],
          ['其他产品','认知评估、人格评估、结构化面试、人才分析。']]},
        {type:'kv',title:'商业模式',items:[
          ['购买者','筛选候选人的 HR 团队；VidCruiter 作为首选评估合作伙伴。'],
          ['购买原因','将 AI 熟练度与认知和人格数据整合在一个候选人档案中。'],
          ['收费方式','Pro 约 $69/月起；Enterprise 按需报价。AI 评估包含在所有方案中。'],
          ['AI 功能位置','包含在所有方案中，无额外费用。']]},
        {type:'prose',title:'雇主信任的原因',html:'<ul><li>声称经 I/O 心理学家验证；SIOP 2025 展示了效标验证。</li><li>框架对齐 UNESCO、SFIA v9 和 OECD AI 素养框架。</li><li>声称进行了跨人口统计学群体的不利影响测试。</li><li>更广泛的评估与 Cattell 16PF 和 NEO PI-R 进行了比较（供应商声明，未发布数据）。</li></ul>'},
        {type:'timeline',title:'信任建立历程',items:[
          ['2014','在雅典成立（或 2017 年；来源不一致）。'],
          ['2022','从 No Such Ventures 获得 $4M pre-Series A 融资。'],
          ['2026 年 3 月','AI 熟练度评估上线（情境判断测试格式）。'],
          ['2026 年 7 月','AI 流利度模拟上线（实时 AI 助手）。']]},
        {type:'kv',title:'组织架构',items:[
          ['评估科学','I/O 心理学家团队，未具名。SIOP 2025 展示。'],
          ['产品与技术','Hassan Chahrour，联合创始人兼 CTO。'],
          ['商务','George Kalyvas，CEO。VidCruiter 合作伙伴关系。'],
          ['市场与品牌','定位为 AI 人才智能。活跃的博客和产品动态。']]},
        {type:'prose',title:'待解问题',html:'<ul><li>未发布效度系数、信度数据或技术手册。</li><li>成立年份不确定（2014 或 2017）。</li><li>小型公司，融资有限；长期可持续性存疑。</li><li>AI 熟练度和 AI 流利度产品是独立产品还是品牌重塑关系，从营销材料中不清楚。</li></ul>'},
        {type:'links',title:'公司来源',items:[
          ['关于 Bryq',EX+'/about/'],
          ['Pre-Series A 融资公告',EX+'/news/bryq-ai-talent-intelligence-raises-4-million-in-pre-series-a-funding/'],
          ['科学基础',EX+'/the-science/'],
          ['定价',EX+'/pricing/']]}
      ]},
      {id:'platform',title:'平台',blocks:[
        {type:'table',title:'五个维度',head:['维度','测量内容'],rows:[
          ['AI 任务策略','何时使用 AI、将什么任务委托给 AI；识别任务适用性。'],
          ['提示词与交互质量','撰写有效提示词并迭代优化，以获得有用输出。'],
          ['批判性评估与验证','发现错误、幻觉和不当输出。'],
          ['伦理与负责任使用','隐私、偏见、知识产权和法规边界。'],
          ['工作流整合与输出质量','将 AI 输出转化为专业、完整的工作成果。']],
          note:'每个维度评分 0 至 100。综合分为未加权平均。标签：优秀 80 至 100，良好 60 至 79，一般 40 至 59，较差 0 至 39。'},
        {type:'table',title:'三个角色匹配级别',head:['级别','时间','目标角色'],rows:[
          ['Aware','约 8 分钟','入门级、行政、支持岗位。'],
          ['Functional','约 10 分钟','市场、财务、运营、HR 专业人员。'],
          ['Advanced','约 12 分钟','战略、领导力、AI 相关岗位。']],
          note:'每个级别有 25 道情境判断题，4 个选项评分 0 至 3。分数为级别特定，不可跨级别比较。'},
        {type:'figure',file:'site/five-dimension-profile.jpg',caption:'五维度候选人画像，展示每个 AI 熟练度维度的 0 至 100 分数及级别标签。'},
        {type:'prose',title:'AI 熟练度评估（情境判断测试）',html:'<p>候选人面对场景化问题，从四个选项中选择最佳行动方案。每个选项评分 0 至 3（非通过/不通过）。选项顺序随机。测试不针对特定工具：询问的是 AI 的一般使用，而非特定工具。</p>'},
        {type:'figure',file:'site/question-cards.jpg',caption:'情境判断题卡片示例，展示情境场景和四个答案选项。'},
        {type:'prose',title:'AI 流利度模拟',html:'<p>2026 年 7 月上线。候选人在约 15 分钟内使用实时 AI 助手完成真实工作任务。四个主题：提示词构建、输出评估、任务-工具匹配和工作流整合。这是对知识测试型情境判断的实操补充。</p>'}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'gallery',title:'AI 流利度（Aware 用户）：已发布的样题',items:[
          {file:'site/sample-header.jpg',caption:'Bryq 发布了 AI 流利度（Aware 用户）评估的样题，每个维度一道题，四个选项供选择。'},
          {file:'site/sample-q-ethical.jpg',caption:'伦理与负责任使用：关于使用 AI 工具处理机密文档的场景。正确答案（蓝色选项）使用公司批准的工具，而非免费工具。'},
          {file:'site/sample-q-strategy.jpg',caption:'AI 任务策略：向 AI 助手询问明天的会议时间。正确答案认识到 AI 无法查看你的日历，可能编造一个看似合理的时间。'},
          {file:'site/sample-q-workflow.jpg',caption:'工作流整合与输出质量：AI 生成的会议纪要将某个行动项分配给了错误的人。正确答案是修正并对照笔记检查其余行动项。'}]},
        {type:'table',title:'五道已发布样题（Aware 级别）',intro:'来自 Bryq 评估样题页面。每道题为场景化单选题，含四个选项和详细解析。',head:['维度','场景','正确方法'],rows:[
          ['伦理与负责任使用','改善机密文档：使用免费在线 AI 工具还是公司批准的工具？','使用批准的工具。免费工具可能存储输入内容，删除标签或粘贴摘录并不能保护机密内容的安全。'],
          ['AI 任务策略','AI 助手自信地回答明天会议的时间。是否应该依赖它？','不应该。除非连接了你的日历，AI 无法查看你的日程，可能编造看似合理的时间。'],
          ['提示词与交互质量','撰写符合现有风格的新产品描述。提示词中应包含什么？','提供一两个现有描述作为示例，要求 AI 匹配其风格和长度。'],
          ['批判性评估与验证','AI 给出一段据称来自商业领袖的引言，用于演示幻灯片。应该怎么做？','对照可靠的原始来源核实引言。AI 工具经常生成听起来真实但从未说过的引言。'],
          ['工作流整合与输出质量','AI 生成的会议纪要将行动项分配给了错误的人。应该怎么做？','更正负责人，然后对照笔记检查其他行动项。一个错误意味着其他内容也可能有误。']],
          note:'这些是已发布的五道 Aware 级别样题。每道题在页面上附有"为什么这是正确答案"的解析。'},
        {type:'gallery',title:'AI 流利度模拟界面',items:[
          {file:'site/welcome-page.jpg',caption:'模拟欢迎页面：第 1 题（共 11 题），限时场景，含实时 AI 助手。'},
          {file:'site/simulation-task.jpg',caption:'进行中的第 1 题：撰写 NovaBridge 年度供应商审查的 100 字执行摘要。候选人与实时 AI 助手交互（右侧面板），AI 已根据场景数据生成了摘要。计时器显示 01:24，进度条 0%。'}]},
        {type:'table',title:'AI 流利度模拟：三个匿名示例任务',intro:'来自产品页面。这些是任务描述，不是完整的答案选项。',head:['任务','候选人操作','时间'],rows:[
          ['使用 AI 回复客户','在特定限制条件下使用 AI 助手起草客户回复。测试提示词质量和工作流整合。','约 8 分钟'],
          ['使用 AI 清理数据','使用 AI 处理杂乱的 CSV 文件，然后在 AI 输出中找出至少三个错误。测试批判性评估与验证。','约 10 分钟'],
          ['伦理审查','发现 AI 生成的商业计划中的伦理问题，并重写有问题的部分。测试伦理与负责任使用。','约 12 分钟']],
          note:'来自产品页面。实际任务内容、AI 助手界面和评分标准未公开。'},
        {type:'callout',html:'Bryq 是本次评审中唯一同时发布情境判断样题（附详细解析）和实时模拟界面的供应商。样题页面覆盖 Aware 级别；Functional 和 Advanced 级别的样题未发布。'}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'prose',title:'雇主看到的内容',html:'<ul><li><b>综合分数：</b>0 至 100，附级别标签（优秀、良好、一般、较差）。</li><li><b>五维度画像：</b>每个维度评分 0 至 100，附优势标签。</li><li><b>综合视图：</b>AI 熟练度与认知和人格评估一起呈现在一个候选人档案中。</li><li><b>无通过/不通过：</b>由雇主为每个角色决定阈值。</li></ul>'},
        {type:'prose',title:'候选人看到的内容',html:'<p>不向候选人显示分数。帮助中心明确确认了这一点。</p>'},
        {type:'prose',title:'评分方法',html:'<p>情境判断测试：每道题四个选项，评分 0 至 3。每个维度：满分 15 分（五道题乘以最高 3 分），转换为 0 至 100。综合分：五个维度的未加权平均。评分方法在帮助中心透明公开，这在所评审的供应商中并不常见。</p>'}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队权衡',cols:[
          {title:'值得关注的做法',items:['两种互补的评估类型：知识型情境判断加上实操模拟（含实时 AI 助手）。','三个角色匹配级别（Aware、Functional、Advanced）是实用的角色匹配方法。','本次评审中唯一同时发布情境判断样题（附解析）和实时模拟界面的供应商。','评分方法在帮助中心透明公开。','包含在所有方案中，无额外费用，降低了采购门槛。']},
          {title:'待讨论的问题',items:['没有候选人反馈。AI 评估是否应该给参与者一些可学习的内容？','小型公司（融资 $5.4M）。如果产品停止运营，风险是什么？','情境判断分数是级别特定的。Aware 级别的结果能否与 Functional 级别比较？','未发布效度数据。SIOP 展示在多大程度上可作为证据？']}]}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['AI 熟练度产品页面',EX+'/product/ai-proficiency/'],
          ['AI 熟练度资源页面',EX+'/resources/ai-proficiency-assessment/'],
          ['AI 熟练度帮助文章','https://help.bryq.com/en/articles/ai-proficiency'],
          ['AI 熟练度上线公告',EX+'/news/product-updates/bryq-ai-proficiency-assessment-now-available/'],
          ['AI 流利度模拟上线公告',EX+'/news/product-updates/ai-fluency-now-live/'],
          ['AI 流利度样题（Aware 级别）',EX+'/assessment-samples/ai-fluency/'],
          ['最佳 AI 技能评估平台（Bryq 博客）',EX+'/blog/best-ai-skills-assessment-platforms/'],
          ['效度文章','https://help.bryq.com/en/articles/3591424-validity-of-the-bryq-assessment']]},
        {type:'prose',html:'<ul><li>未亲自参加测试。所有信息来自公开页面、帮助中心、评估样题和新闻文章。</li><li>AI 熟练度评估与 AI 流利度模拟之间的关系从营销材料中不清楚。</li></ul>'}
      ]}
      ]
    }
  };
})();
