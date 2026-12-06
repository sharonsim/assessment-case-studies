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
    ],
    zh:{
      product:'AI PREVAIL',
      summary:'一款与岗位相关的 AI 流利度评估，采用模拟真实工作场景的交互式仿真，基于四个维度，使用机器学习引擎评分。',
      badges:[['AI PREVAIL 于2026年4月发布'],['HR Executive 2026年度最佳人力资源产品奖'],['我们未参加测试',true]],
      glance:[['供应商术语','AI fluency（AI 流利度）和 AI proficiency（AI 熟练度），两个术语都使用'],
        ['AI 专项内容','四个维度：实用 AI 判断力、岗位场景中的 AI 应用、学习敏捷性、人机协作'],
        ['动手使用 AI','描述了交互式仿真；未确认是否提供实时 AI 工具'],
        ['检验 AI 输出','包含在实用 AI 判断力中：评估输出、发现错误、了解局限'],
        ['对参与者的反馈','未确认；雇主收到维度分数和招聘建议'],
        ['完成时间','未公布']],
      facts:[['4','评分维度'],['2026年4月','AI PREVAIL 发布'],['1亿+','在更广泛的 Harver 平台上评估过的候选人'],['最佳人力资源产品','HR Executive 2026年度最佳人力资源产品奖'],['报价','企业定价，按需咨询']],
      compare:{
        'Who it is for':'企业招聘团队，尤其是客服中心、零售、物流和专业服务领域的大批量招聘岗位',
        'Length':'未公布',
        'What it measures':'实用 AI 判断力、岗位场景中的 AI 应用、学习敏捷性、人机协作',
        'Question formats':'带有真实工作场景的交互式仿真（供应商描述）',
        'AI-specific content':'专门的 AI 流利度评估，包含四个维度，专为非技术岗位设计',
        'Hands-on AI task':'仿真被描述为与岗位相关；未确认候选人是否与实时 AI 工具交互',
        'Assessment report':'维度分数、整体 AI 流利度评级、招聘建议、与岗位基准的对比',
        'Feedback to participant':'未确认',
        'Monitoring':'未描述',
        'Price':'企业定价，按需咨询；无公开价格层级'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'产品简介',html:'<p>Harver 是一个企业招聘平台，已评估超过1亿名候选人。2026年4月，它发布了 <b>AI PREVAIL</b>（Proficiency, Readiness, Evaluation, and Validation of AI Literacy），用于衡量候选人能否在实际工作中有效使用 AI。</p><p>与知识型测试不同，AI PREVAIL 采用模拟真实工作场景的交互式仿真。它获得了 HR Executive 2026年度最佳人力资源产品奖，由人力资源技术专家和从业者组成的评审团评选。</p>'},
        {type:'two',title:'观察',cols:[
          {title:'包含的内容',items:['四维度框架，聚焦于真实岗位中的 AI 实际应用，而非抽象知识。','采用交互式仿真而非选择题。','针对客服中心、零售、物流和专业服务的岗位专属场景库。','使用机器学习评分引擎确保一致性。','属于更广泛平台的一部分，该平台还包括认知、性格、文化契合度和工作仿真评估。']},
          {title:'不包含的内容',items:['没有公开的样题、截图或演示视频。','未公布评估时长。','未确认测试中是否使用实时 AI 工具（仿真可能是脚本化的或交互式的）。','没有公开的样本报告截图。','尚未发布专门针对 AI PREVAIL 的效度系数。']}]},
        {type:'figure',file:'site/prevail-stats.jpg',caption:'Harver AI PREVAIL 页面的市场背景：94% 的 CEO 认为 AI 是最热门的技能需求（IDC），到2026年因 AI 技能缺口面临 5.5 万亿美元的全球损失风险（IDC），72% 的雇主表示难以招聘具有 AI 技能的人才（Manpower）。'},
        {type:'callout',html:'<b>证据。</b> 桌面研究来自 Harver 的 AI PREVAIL 产品页面、帮助中心、评估页面、新闻稿和 HR Executive 获奖公告。未参加测试。有录制的网络研讨会，但需注册后才能观看。'}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'kv',title:'概况',items:[
          ['成立时间','2015年更名为 Harver（原 Seedlink Technology，2013年成立）。'],
          ['总部','荷兰阿姆斯特丹和美国佐治亚州亚特兰大。'],
          ['CEO','未公开具名；Rubicon 收购后更换了领导层。'],
          ['融资','由 Rubicon Technology Partners 投资；金额未披露。'],
          ['规模','中型（据目录信息约100至500名员工）。'],
          ['业务规模','平台上已评估超过1亿名候选人。'],
          ['其他产品','认知评估、性格问卷、情境判断测试、文化契合度评估、工作仿真、结构化面试、背景调查、视频面试。']]},
        {type:'kv',title:'商业模式',items:[
          ['客户群体','企业人力资源团队，尤其是客服中心、零售、物流和金融服务领域的大批量招聘雇主。'],
          ['购买原因','实现大批量招聘的自动化和标准化。声称可将招聘时间缩短40%并提高招聘质量（供应商说法）。'],
          ['收费方式','企业定价，按需咨询。无公开价格层级。'],
          ['AI 功能定位','AI PREVAIL 是现有平台中的新评估模块。']]},
        {type:'figure',file:'site/harver-2.jpg',caption:'Harver《2026年AI员工就绪度现状》报告：关于招聘、人才管理和更广泛劳动力中 AI 就绪度的研究视角。'},
        {type:'prose',title:'雇主信任的原因',html:'<ul><li>平台上已评估超过1亿名候选人。</li><li>HR Executive 2026年度最佳人力资源产品奖。</li><li>收购了 OutMatch（2021年）和 pymetrics（2022年），增加了基于神经科学的评估。</li><li>客户包括 McDonald\'s、Booking.com、Valvoline、Arvato、Heineken。</li><li>SOC 2 Type II、符合 GDPR（供应商声明）。</li></ul>'},
        {type:'timeline',title:'信任建立历程',items:[
          ['2013年','以 Seedlink Technology 名义成立。'],
          ['2015年','更名为 Harver。'],
          ['2019年','获得 Rubicon Technology Partners 投资。'],
          ['2021年','收购 OutMatch（结构化面试和评估）。'],
          ['2022年','收购 pymetrics（基于神经科学的评估）。'],
          ['2026年4月','AI PREVAIL 发布；获 HR Executive 最佳人力资源产品奖。']]},
        {type:'kv',title:'组织架构',items:[
          ['评估科学','收购的 pymetrics 团队（Frida Polli 博士，神经科学家）。AI PREVAIL 的 I/O 心理学团队未逐一具名。'],
          ['产品与技术','机器学习评分引擎。与主流 ATS 平台集成。'],
          ['商务','企业销售。在客服中心、零售、物流和专业服务领域有具名客户。'],
          ['市场营销与品牌','定位为大批量招聘平台。博客、网络研讨会、HR Executive 获奖。']]},
        {type:'prose',title:'待解问题',html:'<ul><li>尚未发布专门针对 AI PREVAIL 的效度或信度数据。</li><li>没有公开的样题、界面截图或演示视频（录制的网络研讨会需注册后观看）。</li><li>未披露评估时长和题目数量。</li><li>仿真是否涉及实时 AI 工具还是脚本化场景，未得到确认。</li><li>产品页面与帮助中心之间的维度名称不一致（例如 Applied AI in Role Scenarios 与 Applied AI in Context）。</li><li>定价完全不透明。</li></ul>'},
        {type:'links',title:'公司资料来源',items:[
          ['关于 Harver',EX+'/about/'],
          ['Harver 平台',EX+'/platform/'],
          ['客户案例',EX+'/customers/']]}
      ]},
      {id:'platform',title:'平台',blocks:[
        {type:'table',title:'四个维度',head:['维度','测量内容'],rows:[
          ['实用 AI 判断力','了解何时使用 AI、评估 AI 输出、识别错误和局限性、利用 AI 生成的信息做出决策。'],
          ['岗位场景中的 AI 应用','在特定工作职能中有效使用 AI 工具：撰写沟通内容、分析数据摘要、借助 AI 辅助分类任务。'],
          ['学习敏捷性','适应新的 AI 工具和更新、从 AI 交互中学习、跨工具迁移技能。'],
          ['人机协作','了解何时依赖 AI、何时运用人类判断力、就 AI 决策进行沟通、保持问责。']],
          note:'来自 Harver 的产品页面和博客文章。这些维度被描述为与岗位相关，而非抽象概念。'},
        {type:'prose',title:'工作原理',html:'<p>供应商将 AI PREVAIL 描述为采用交互式仿真而非传统测试题目。候选人需要在真实工作场景中做出关于 AI 使用的决策、评估 AI 生成的输出，并与 AI 工具协作。</p><p>场景针对特定岗位：客服座席可能需要借助 AI 辅助分类客户查询，而营销专员可能需要审核 AI 撰写的内容。机器学习评分引擎评估响应的一致性和岗位相关性。</p>'},
        {type:'figure',file:'site/prevail-dimensions.jpg',caption:'AI PREVAIL 的四个维度及描述：实用 AI 判断力（信任、质疑和处理 AI 输出）、情境中的 AI 应用（在岗位相关情境中使用 AI 工具）、学习敏捷性（随 AI 工具演进而适应）、人机协作效能（用 AI 增强人类判断力）。'},
        {type:'figure',file:'site/prevail-pillars.jpg',caption:'AI PREVAIL 的四大支柱：实用 AI 判断力、情境中的 AI 应用、学习敏捷性和人机协作效能。每个支柱衡量真实世界 AI 就绪度的一个独特方面。'},
        {type:'figure',file:'site/harver-1.jpg',caption:'Harver 人才生命周期平台图，展示 AI PREVAIL 如何与认知、性格、文化契合度和仿真评估并列。'},
        {type:'prose',title:'更广泛的平台',html:'<p>Harver 平台包括认知评估、性格问卷、情境判断测试、文化契合度评估、工作仿真、结构化面试、背景调查和视频面试。AI PREVAIL 作为附加模块与这些并列，因此雇主可以将 AI 流利度与其他筛选标准结合使用。</p><p>收购 pymetrics（2022年）增加了基于神经科学的游戏化评估，通过短小游戏衡量认知和情感特质。这些与 AI PREVAIL 不同，但属于同一候选人体验的一部分。</p>'}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'prose',title:'无公开样题',html:'<p>Harver 未发布 AI PREVAIL 的样题、演示视频或测试预览。'+a('https://harver.com/ai-prevail/','产品页面')+'描述了框架和四大支柱，但未展示任何题目内容。'+a('https://harver.com/resources/webinars/ai-prevail-webinar/','录制的网络研讨会')+'承诺展示评估实况，但需注册后才能观看。</p>'},
        {type:'table',title:'供应商描述的内容',intro:'根据四个维度和岗位专属描述推断的场景类型。',head:['场景类型','示例情境'],rows:[
          ['AI 输出评估','在发送前审核 AI 生成的客户回复的准确性和语气。'],
          ['工具选择','针对特定任务选择使用 AI 还是手动方式。'],
          ['错误检测','发现 AI 生成内容中的事实错误或幻觉。'],
          ['工作流集成','决定如何将 AI 辅助融入现有工作流程。'],
          ['伦理判断','在涉及隐私、偏见或合规问题时判断何时不适合使用 AI。'],
          ['协作边界','了解何时应推翻 AI 建议、运用人类判断力。']],
          note:'这些场景是根据产品描述推断的。实际题目内容未公开。'},
        {type:'callout',html:'AI PREVAIL 产品页面和帮助中心描述了四大支柱框架，但未展示任何题目内容、界面截图或演示视频。需要销售演示或注册观看网络研讨会录像才能看到实际的仿真界面。'}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'prose',title:'雇主看到的内容',html:'<ul><li><b>维度分数：</b>四个维度各自独立评分。</li><li><b>整体 AI 流利度评级：</b>所有维度的综合分数。</li><li><b>招聘建议：</b>基于 AI 流利度结果的岗位专属指导。</li><li><b>基准对比：</b>候选人分数与岗位专属基准的比较。</li><li><b>综合视图：</b>AI PREVAIL 结果与认知、性格及其他评估数据在同一候选人档案中展示。</li></ul>'},
        {type:'prose',title:'候选人看到的内容',html:'<p>未确认。产品页面未描述 AI PREVAIL 面向候选人的反馈。</p>'},
        {type:'prose',title:'评分方法',html:'<p>供应商描述了一个评估仿真响应的机器学习评分引擎。未发布评分标准、权重或常模组的详细信息。继承自 pymetrics 的方法采用算法公平性约束（偏见审计），但这是否具体适用于 AI PREVAIL 未得到确认。</p>'}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队权衡',cols:[
          {title:'在此观察到的思路',items:['与岗位相关的仿真而非抽象知识测试：评估模拟真实工作中的 AI 使用。','岗位专属场景库意味着测试适应岗位需求，而非通用的 AI 测验。','属于成熟平台（评估超过1亿名候选人）的一部分，拥有成熟的企业客户关系。','HR Executive 最佳人力资源产品奖为该理念提供了第三方验证。','收购 pymetrics 为团队带来了基于神经科学的评估专业知识。']},
          {title:'待讨论的问题',items:['在所有评审的供应商中公开文档最少的产品。在未亲眼看到的情况下能评估多少？','没有公开的样题、截图、演示视频或效度数据。','交互式仿真是真正的动手操作（实时 AI 工具）还是脚本化的分支场景？','仅面向企业定价，无自助选项。这对我们的评估是否可行？','pymetrics 团队的专业领域是认知和情感特质，而非专门的 AI 流利度。']}]}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['AI PREVAIL 产品页面','https://harver.com/ai-prevail/'],
          ['AI PREVAIL 帮助中心','https://knowledge.harver.com/hc/en-us/articles/47079361705361-AI-Prevail-AI-Skills-Aptitude-Adaptability-Assessment'],
          ['AI PREVAIL 网络研讨会（需注册）','https://harver.com/resources/webinars/ai-prevail-webinar/'],
          ['AI PREVAIL 新闻稿','https://www.businesswire.com/news/home/20260421417576/en/'],
          ['HR Executive 2026年度最佳人力资源产品','https://hrexecutive.com/top-hr-products-2026/'],
          ['评估概览','https://harver.com/software/assessments/'],
          ['pymetrics 收购','https://www.harver.com/blog/harver-acquires-pymetrics/']]},
        {type:'prose',html:'<ul><li>未参加测试。所有信息来自公开页面、博客文章和 HR Executive 获奖公告。</li><li>AI PREVAIL 是所有评审供应商中公开文档最少的产品。需要销售演示或试用才能进行更深入的评估。</li></ul>'}
      ]}
      ]
    }
  };
})();
