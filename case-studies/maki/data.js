(function(){
  var EX='https://www.makipeople.com';
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};

  window.CASES.maki={
    slug:'maki', name:'Maki', product:'AI Proficiency Assessment inside a Hiring OS',
    order:12, category:'AI proficiency', evidence:'Desk research',
    badges:[['AI Proficiency Assessment launched April 2026'],['Four validated dimensions by a Cambridge-led science team'],['No test taken by us',true]],
    summary:'An AI-first hiring platform that added a four-dimension AI proficiency assessment, delivered through its AI screening agent (Shiro) and voice interviewer (Mochi).',
    glance:[['Vendor\'s term','AI proficiency (not literacy: explicitly distinguished by the vendor)'],
      ['AI-specific content','Four dimensions: AI tool agility, human-tool interactivity, ethical use, data and algorithmic literacy'],
      ['Hands-on AI use','Situational judgement tests and structured behavioural grids; conversational tasks coming'],
      ['Checking AI output','Included in human-tool interactivity: critically evaluating and refining outputs'],
      ['Feedback to participant','Instant feedback claimed; details not confirmed'],
      ['Time to complete','Not published']],
    facts:[['4','validated dimensions'],['April 2026','AI proficiency assessment launched'],['80+','enterprise clients in 60+ countries'],['$35M','total funding (Series A led by Blossom Capital)'],['Included','no extra cost for existing customers']],
    compare:{
      'Who it is for':'Enterprise hiring teams doing high-volume screening; existing workforce assessment',
      'Length':'Not published',
      'What it measures':'AI tool agility, human-tool interactivity, ethical use of AI, data and algorithmic literacy',
      'Question formats':'Situational judgement tests, structured behavioural grids, conversational cognitive tasks (coming in Mochi 3.5)',
      'AI-specific content':'Dedicated AI proficiency assessment with four dimensions explicitly designed for non-technical roles',
      'Hands-on AI task':'Not confirmed; described as practical scenarios, not live AI tool use',
      'Assessment report':'Structured results with score bands, radar charts, risk flags, hire recommendation with confidence level (vendor claim)',
      'Feedback to participant':'Instant feedback claimed; not detailed',
      'Monitoring':'Not described',
      'Price':'Included at no extra cost for existing Shiro or Mochi customers; custom pricing'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>Maki is an AI-first hiring platform built around five AI agents. In April 2026, it launched an AI proficiency assessment that measures whether candidates can actually work with AI, not just answer questions about it.</p><p>The vendor explicitly distinguishes "proficiency" from "literacy": it tests applied ability in realistic scenarios, not factual knowledge. The assessment is built into Shiro (the skills screener) and Mochi (the voice interviewer), so it appears as part of a broader candidate evaluation, not a standalone test.</p>'},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['A four-dimension framework developed by a Cambridge-led science team (Dr Aiden Loe, 50+ peer-reviewed papers).','Situational judgement tests with realistic work scenarios.','Structured behavioural grids to surface real past AI use.','Conversational cognitive tasks planned for the next release.','NYC Local Law 144 audit completed (Holistic AI, March 2026); EU AI Act conformity assessment in progress.']},
        {title:'What it does not include',items:['No public sample questions or test preview.','No confirmed live AI tool use during the test (unlike Canditech or Bryq).','No public sample report screenshots.','Assessment length not published.','No YouTube demos; video walkthroughs are registration-walled on a third-party host.']}]},
      {type:'figure',file:'site/ken-assessment-agent.jpg',caption:'Maki\'s Ken AI assessment agent: the deep assessment engine that delivers case studies, simulations and AI proficiency evaluations.'},
      {type:'callout',html:'<b>Evidence.</b> Desk research from Maki\'s website, blog and science page. No test taken. Demo recordings exist on getcontrast.io but require registration.'}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[
        ['Founded','2021 or 2022, Paris, France.'],
        ['CEO','Maxime Legardez Coquin (co-founder).'],
        ['Funding','Series A of about $28.6M (January 2025) led by Blossom Capital with DST Global; about $35M total.'],
        ['Size','Not published.'],
        ['Scale','80+ global enterprises, 60+ countries, 45+ languages.'],
        ['What else it sells','Five AI agents: Shiro (screener), Mochi (voice interviewer), Ken (deep assessment), Kumi (scheduling), Tomo (live interview co-pilot).']]},
      {type:'kv',title:'Business model',items:[
        ['Who buys','Enterprise HR teams doing high-volume hiring.'],
        ['Why they buy','To screen at scale with AI agents. Claims to cut hiring time while maintaining quality (vendor statement).'],
        ['How it charges','Custom pricing only. AI proficiency assessment is included at no extra cost for existing customers.'],
        ['Where the AI features sit','Integrated into Shiro and Mochi; not a standalone product.']]},
      {type:'prose',title:'Why employers trust it',html:'<ul><li>Science team led by Dr Aiden Loe: former Lead Psychometrician at Cambridge Psychometrics Centre, PhD Cambridge, 50+ peer-reviewed papers, John B. Carroll Award 2016.</li><li>Team includes Dr Mollie Tatlow (Senior Psychometrician), Nour Atik (Senior Business Psychologist), Jinji Shen (People Scientist).</li><li>NYC Local Law 144 audited by Holistic AI (March 2026).</li><li>Customer logos include Deloitte, Capgemini, BNP Paribas, Nespresso, PwC, H&M, Dior, IKEA, McDonald\'s.</li><li>G2 rating 4.7 out of 5 from about 100 reviews.</li></ul>'},
      {type:'timeline',title:'How that trust was built',items:[
        ['2021','Founded in Paris.'],
        ['2025','$28.6M Series A from Blossom Capital and DST Global.'],
        ['March 2026','NYC Local Law 144 audit completed.'],
        ['April 2026','AI proficiency assessment launched.']]},
      {type:'kv',title:'How it is organised',items:[
        ['Assessment science','Dr Aiden Loe, Head of Science. 12-step build process with IRT modelling, BARS scoring, bias auditing via DIF analysis. References ISO 10667 and AERA/APA/NCME Standards.'],
        ['Product and technology','Five AI agents, each named and specialised. 30+ ATS integrations.'],
        ['Commercial','Enterprise sales. Named customers across 60+ countries.'],
        ['Marketing and brand','Positioned as "AI-first hiring platform" and "Hiring OS". Blog content distinguishes proficiency from literacy.']]},
      {type:'prose',title:'Open questions',html:'<ul><li>No published validity coefficients or effect sizes for the AI proficiency assessment.</li><li>Assessment length and question count not disclosed.</li><li>Founding year unclear (2021 or 2022 depending on source).</li><li>No public test preview or sample report screenshots.</li></ul>'},
      {type:'links',title:'Company sources',items:[
        ['Company overview',EX+'/product-overview/'],
        ['Science page',EX+'/science/'],
        ['AI proficiency blog post',EX+'/blog/stop-guessing-who-can-work-with-ai/'],
        ['AI assessment page',EX+'/solutions/ai-assessment-software/'],
        ['Series A announcement (UNLEASH)','https://www.unleash.ai/artificial-intelligence/conversational-ai-startup-maki-secures-23-4-million-series-a-funding/']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'table',title:'The four dimensions',head:['Dimension','What it measures'],rows:[
        ['AI tool agility','Learning, adapting to and troubleshooting AI tools, including new and unfamiliar ones.'],
        ['Human-tool interactivity','Prompting, critically evaluating and refining outputs, integrating AI into daily workflow.'],
        ['Ethical use of AI','Awareness of risk and fairness, knowing when not to use AI, understanding consequences.'],
        ['Data and algorithmic literacy','Baseline understanding of how AI works, what affects output, spotting errors. Explicitly not a technical qualification.']],
        note:'From the AI proficiency blog post. The vendor says this is a framework for applied ability, not factual knowledge.'},
      {type:'table',title:'Three assessment methods',head:['Method','How it works','Status'],rows:[
        ['Situational judgement tests','Realistic work scenarios where the candidate decides how to use AI, what to delegate, what to verify.','Live'],
        ['Structured behavioural grids','Surface real past AI use through structured questions, not rehearsed answers.','Live'],
        ['Conversational cognitive tasks','Open-ended, complex problems discussed with an AI interviewer.','Coming in Mochi 3.5']],
        note:'The first two run in Shiro (skills screener); the third will run in Mochi (voice interviewer).'},
      {type:'prose',title:'The wider platform',html:'<p>Maki\'s five AI agents cover the hiring pipeline: Shiro screens skills, Mochi runs voice interviews in 45+ languages, Ken handles deep assessments with case studies and simulations, Kumi schedules interviews from the ATS, and Tomo co-pilots live interviews with real-time transcription and scoring.</p><p>The AI proficiency score appears in the candidate profile alongside other results, so it is part of a holistic view rather than a standalone test.</p>'},
      {type:'figure',file:'site/assessment-page.jpg',caption:'Maki\'s candidate welcome screen with a video introduction. The assessment itself is behind a demo request.'},
      {type:'figure',file:'site/ken-workflow.jpg',caption:'Ken\'s assessment workflow: from job brief through scenario generation, candidate evaluation and structured scoring.'},
      {type:'gallery',title:'Candidate experience (from a Foundever hiring assessment)',items:[
        {file:'site/yt-registration.jpg',caption:'The registration form for a Foundever assessment powered by Maki. Candidates enter their name, email and phone number before starting.'},
        {file:'site/yt-typing-test.jpg',caption:'A timed typing test within the Maki assessment. The candidate copies a customer-service text passage while a countdown timer tracks time remaining.'}]},
      {type:'prose',title:'Compliance',html:'<p>NYC Local Law 144 audited by Holistic AI (March 2026). EU AI Act conformity assessment being finalised. GDPR compliant. ISO 27001 certified. The science team references ISO 10667 and AERA/APA/NCME Standards for test construction.</p>'}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'prose',title:'No public sample questions',html:'<p>Maki does not publish sample questions or offer a public test preview. The blog describes scenario types in general terms: realistic work situations, decisions about AI delegation, evaluation of AI outputs. Demo recordings on getcontrast.io require registration.</p>'},
      {type:'table',title:'What the vendor describes',head:['Scenario type','Example topic'],rows:[
        ['AI delegation decision','Deciding which parts of a task to delegate to AI and which to keep human.'],
        ['Output evaluation','Reviewing AI-generated content for errors, bias or inappropriate conclusions.'],
        ['Tool selection','Choosing the right AI tool for a specific work situation.'],
        ['Ethical judgement','Deciding when not to use AI, even when it could be faster.'],
        ['Workflow integration','Incorporating AI into an existing work process without disrupting quality.']],
        note:'These topics are inferred from the four-dimension framework; actual question content is not publicly available.'},
      {type:'gallery',title:'Assessment screens (from a Foundever hiring assessment)',items:[
        {file:'site/yt-spoken-assessment.jpg',caption:'A spoken language assessment: the candidate listens to an audio prompt and records a verbal response. A progress bar and countdown timer are shown.'},
        {file:'site/yt-personality-question.jpg',caption:'A personality questionnaire using a Likert scale. The question asks how the candidate responds to failure at work, with a seven-point scale from "take a break and try something else" to "try again immediately".'}]},
      {type:'callout',html:'These screens are from a Foundever hiring assessment that uses Maki. The assessment includes spoken language, personality and typing modules. No AI proficiency questions were visible in the walkthrough; the AI assessment module may appear separately.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'prose',title:'What employers see',html:'<ul><li><b>Structured results</b> with clear score bands.</li><li><b>Radar charts</b> showing the four-dimension profile.</li><li><b>Risk flags</b> for areas of concern.</li><li><b>Hire recommendation</b> with confidence level.</li><li><b>Explainable scoring:</b> evidence shown for every score (vendor claim).</li></ul>'},
      {type:'prose',title:'What candidates see',html:'<p>The vendor claims "instant feedback" on its candidate-facing page and "branded, mobile-friendly tasks with clear instructions and immediate feedback" in its FAQ. No details on what the feedback contains.</p>'},
      {type:'prose',title:'Scoring methodology',html:'<p>AI-scored and benchmarked against expert ratings. The science team uses IRT (item response theory) modelling and BARS (behaviourally anchored rating scales) scoring. Bias is audited through DIF (differential item functioning) analysis. No published validity coefficients.</p>'}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['The explicit distinction between proficiency and literacy. Testing applied ability, not factual knowledge.','A Cambridge-led science team with named researchers and published credentials.','Assessment integrated into the hiring flow rather than standalone, reducing candidate friction.','NYC Local Law 144 compliance shows regulatory readiness.','Three different assessment methods (SJT, behavioural grid, conversational) for triangulation.']},
        {title:'Questions to discuss',items:['No public evidence of what the test actually looks like. How much should we trust the framework without seeing the items?','The product is very new (April 2026). How much validation is realistic at this stage?','Integration into the hiring OS means the AI assessment is bundled, not standalone. Is that an advantage or a lock-in risk?','Conversational cognitive tasks are still coming. Should we revisit when Mochi 3.5 launches?']}]}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['AI proficiency blog post',EX+'/blog/stop-guessing-who-can-work-with-ai/'],
        ['AI assessment page',EX+'/solutions/ai-assessment-software/'],
        ['Science page',EX+'/science/'],
        ['Product overview',EX+'/product-overview/'],
        ['Shiro demo (registration required)','https://watch.getcontrast.io/register/maki-people-live-demo-how-science-backed-skill-screening-agents-accelerate-quality-hiring-at-scale'],
        ['Mochi demo (registration required)','https://watch.getcontrast.io/register/maki-people-how-ai-voice-screening-agents-transform-high-volume-recruitment-replay-2025-09-23'],
        ['Series A (Silicon Canals)','https://siliconcanals.com/maki-people-raises-27-8m/']]},
      {type:'prose',html:'<ul><li>No test taken. All information is from public pages and vendor marketing.</li><li>Demo recordings on getcontrast.io require registration and have not been viewed.</li></ul>'}
    ]}
    ],
    zh:{
      product:'AI 熟练度评估（集成于招聘操作系统）',
      summary:'一个 AI 优先的招聘平台，新增了四维度 AI 熟练度评估，通过其 AI 筛选代理（Shiro）和语音面试官（Mochi）交付。',
      badges:[['AI 熟练度评估于 2026 年 4 月推出'],['由剑桥领衔的科学团队验证的四个维度'],['我们尚未参加测试',true]],
      glance:[['供应商术语','AI proficiency（AI 熟练度）——供应商明确区别于 literacy'],
        ['AI 专项内容','四个维度：AI 工具敏捷性、人机交互、伦理使用、数据与算法素养'],
        ['实操 AI 使用','情境判断测试和结构化行为评分表；对话式任务即将推出'],
        ['检查 AI 输出','包含在人机交互维度中：批判性评估和优化输出'],
        ['反馈给参与者','声称提供即时反馈，细节未确认'],
        ['完成时间','未公布']],
      facts:[['4','个验证维度'],['2026年4月','AI 熟练度评估推出'],['80+','家企业客户遍布 60 多个国家'],['$35M','总融资额（Blossom Capital 领投 A 轮）'],['已包含','现有客户无额外费用']],
      compare:{
        'Who it is for':'企业招聘团队进行大规模筛选；现有员工评估',
        'Length':'未公布',
        'What it measures':'AI 工具敏捷性、人机交互、AI 伦理使用、数据与算法素养',
        'Question formats':'情境判断测试、结构化行为评分表、对话式认知任务（将在 Mochi 3.5 中推出）',
        'AI-specific content':'专门的 AI 熟练度评估，四个维度专为非技术岗位设计',
        'Hands-on AI task':'未确认；描述为实际场景，非实时 AI 工具使用',
        'Assessment report':'结构化结果，含评分等级、雷达图、风险标记、附置信度的录用建议（供应商声称）',
        'Feedback to participant':'声称提供即时反馈，未详述',
        'Monitoring':'未描述',
        'Price':'现有 Shiro 或 Mochi 客户无额外费用；定制定价'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'产品简介',html:'<p>Maki 是一个围绕五个 AI 代理构建的 AI 优先招聘平台。2026 年 4 月，它推出了 AI 熟练度评估，衡量候选人是否能够真正与 AI 协作，而不仅仅是回答关于 AI 的问题。</p><p>该供应商明确区分"熟练度"（proficiency）和"素养"（literacy）：它测试的是在真实场景中的应用能力，而非事实性知识。评估集成在 Shiro（技能筛选器）和 Mochi（语音面试官）中，作为更广泛的候选人评估的一部分，而非独立测试。</p>'},
        {type:'two',title:'观察',cols:[
          {title:'包含的内容',items:['由剑桥领衔科学团队（Dr Aiden Loe，50 多篇同行评审论文）开发的四维度框架。','使用真实工作场景的情境判断测试。','通过结构化问题展现真实 AI 使用经历的结构化行为评分表。','计划在下一版本中推出对话式认知任务。','已完成纽约市第 144 号地方法律审计（Holistic AI，2026 年 3 月）；欧盟 AI 法案合规评估正在进行中。']},
          {title:'未包含的内容',items:['没有公开的样题或测试预览。','未确认测试中是否有实时 AI 工具使用（不同于 Canditech 或 Bryq）。','没有公开的样本报告截图。','评估时长未公布。','没有 YouTube 演示；视频演示在第三方平台上需注册才能观看。']}]},
        {type:'figure',file:'site/ken-assessment-agent.jpg',caption:'Maki 的 Ken AI 评估代理：深度评估引擎，提供案例研究、模拟和 AI 熟练度评估。'},
        {type:'callout',html:'<b>证据。</b>桌面研究来自 Maki 的网站、博客和科学页面。未参加测试。演示录像在 getcontrast.io 上可用，但需要注册。'}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'kv',title:'概况',items:[
          ['成立时间','2021 或 2022 年，法国巴黎。'],
          ['首席执行官','Maxime Legardez Coquin（联合创始人）。'],
          ['融资','A 轮约 $28.6M（2025 年 1 月），Blossom Capital 领投，DST Global 参投；总计约 $35M。'],
          ['规模','未公布。'],
          ['业务范围','80 多家全球企业客户，覆盖 60 多个国家，支持 45 多种语言。'],
          ['其他产品','五个 AI 代理：Shiro（筛选器）、Mochi（语音面试官）、Ken（深度评估）、Kumi（日程安排）、Tomo（实时面试副驾驶）。']]},
        {type:'kv',title:'商业模式',items:[
          ['购买者','进行大规模招聘的企业人力资源团队。'],
          ['购买原因','通过 AI 代理进行大规模筛选。声称在保持质量的同时缩短招聘时间（供应商声明）。'],
          ['收费方式','仅定制定价。AI 熟练度评估对现有客户无额外费用。'],
          ['AI 功能位置','集成在 Shiro 和 Mochi 中，非独立产品。']]},
        {type:'prose',title:'雇主信任的原因',html:'<ul><li>科学团队由 Dr Aiden Loe 领导：前剑桥心理测量中心首席心理测量学家，剑桥博士，50 多篇同行评审论文，2016 年 John B. Carroll 奖。</li><li>团队成员包括 Dr Mollie Tatlow（高级心理测量学家）、Nour Atik（高级商业心理学家）、Jinji Shen（人才科学家）。</li><li>已通过纽约市第 144 号地方法律审计（Holistic AI，2026 年 3 月）。</li><li>客户包括 Deloitte、Capgemini、BNP Paribas、Nespresso、PwC、H&M、Dior、IKEA、McDonald\'s。</li><li>G2 评分 4.7/5，约 100 条评价。</li></ul>'},
        {type:'timeline',title:'信任建立历程',items:[
          ['2021','在巴黎成立。'],
          ['2025','获得 Blossom Capital 和 DST Global 的 $28.6M A 轮融资。'],
          ['2026年3月','完成纽约市第 144 号地方法律审计。'],
          ['2026年4月','AI 熟练度评估推出。']]},
        {type:'kv',title:'组织架构',items:[
          ['评估科学','Dr Aiden Loe，科学负责人。12 步构建流程，包含 IRT 建模、BARS 评分、通过 DIF 分析进行偏差审计。参考 ISO 10667 和 AERA/APA/NCME 标准。'],
          ['产品与技术','五个 AI 代理，各有专长。30 多个 ATS 集成。'],
          ['商务','企业销售。客户遍布 60 多个国家。'],
          ['营销与品牌','定位为"AI 优先招聘平台"和"招聘操作系统"。博客内容区分熟练度与素养。']]},
        {type:'prose',title:'待解决问题',html:'<ul><li>AI 熟练度评估未公布效度系数或效应量。</li><li>评估时长和题目数量未披露。</li><li>成立年份不明确（2021 年或 2022 年，取决于来源）。</li><li>没有公开的测试预览或样本报告截图。</li></ul>'},
        {type:'links',title:'公司资料来源',items:[
          ['公司概览',EX+'/product-overview/'],
          ['科学页面',EX+'/science/'],
          ['AI 熟练度博客文章',EX+'/blog/stop-guessing-who-can-work-with-ai/'],
          ['AI 评估页面',EX+'/solutions/ai-assessment-software/'],
          ['A 轮公告（UNLEASH）','https://www.unleash.ai/artificial-intelligence/conversational-ai-startup-maki-secures-23-4-million-series-a-funding/']]}
      ]},
      {id:'platform',title:'平台',blocks:[
        {type:'table',title:'四个维度',head:['维度','测量内容'],rows:[
          ['AI 工具敏捷性','学习、适应和排除 AI 工具故障的能力，包括新的和不熟悉的工具。'],
          ['人机交互','提示词编写、批判性评估和优化输出、将 AI 融入日常工作流程。'],
          ['AI 伦理使用','风险和公平意识，知道何时不使用 AI，理解后果。'],
          ['数据与算法素养','对 AI 工作原理的基本理解，了解什么影响输出，发现错误。明确非技术资质要求。']],
          note:'来自 AI 熟练度博客文章。供应商表示这是一个应用能力框架，而非事实性知识测试。'},
        {type:'table',title:'三种评估方法',head:['方法','运作方式','状态'],rows:[
          ['情境判断测试','真实工作场景，候选人决定如何使用 AI、将什么委托给 AI、验证什么。','已上线'],
          ['结构化行为评分表','通过结构化问题展现真实的 AI 使用经历，而非排练过的答案。','已上线'],
          ['对话式认知任务','与 AI 面试官讨论开放式复杂问题。','将在 Mochi 3.5 中推出']],
          note:'前两种在 Shiro（技能筛选器）中运行；第三种将在 Mochi（语音面试官）中运行。'},
        {type:'prose',title:'更广泛的平台',html:'<p>Maki 的五个 AI 代理覆盖招聘流程：Shiro 筛选技能，Mochi 以 45 多种语言进行语音面试，Ken 通过案例研究和模拟进行深度评估，Kumi 从 ATS 安排面试，Tomo 以实时转录和评分辅助现场面试。</p><p>AI 熟练度评分与其他结果一起出现在候选人档案中，是整体视图的一部分，而非独立测试。</p>'},
        {type:'figure',file:'site/assessment-page.jpg',caption:'Maki 的候选人欢迎页面，包含视频介绍。评估本身需要申请演示才能查看。'},
        {type:'figure',file:'site/ken-workflow.jpg',caption:'Ken 的评估流程：从职位简介到场景生成、候选人评估和结构化评分。'},
        {type:'gallery',title:'候选人体验（来自 Foundever 招聘评估）',items:[
          {file:'site/yt-registration.jpg',caption:'由 Maki 驱动的 Foundever 评估注册表。候选人在开始前输入姓名、邮箱和电话号码。'},
          {file:'site/yt-typing-test.jpg',caption:'Maki 评估中的限时打字测试。候选人在倒计时期间复制一段客服文本。'}]},
        {type:'prose',title:'合规性',html:'<p>已通过纽约市第 144 号地方法律审计（Holistic AI，2026 年 3 月）。欧盟 AI 法案合规评估正在完成中。符合 GDPR。已获 ISO 27001 认证。科学团队参考 ISO 10667 和 AERA/APA/NCME 标准进行测试构建。</p>'}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'prose',title:'无公开样题',html:'<p>Maki 不公布样题，也不提供公开的测试预览。博客以概括性语言描述场景类型：真实工作情境、关于 AI 委托的决策、对 AI 输出的评估。getcontrast.io 上的演示录像需要注册。</p>'},
        {type:'table',title:'供应商描述的内容',head:['场景类型','示例主题'],rows:[
          ['AI 委托决策','决定将任务的哪些部分委托给 AI，哪些保留人工处理。'],
          ['输出评估','审查 AI 生成的内容是否存在错误、偏见或不当结论。'],
          ['工具选择','为特定工作情境选择合适的 AI 工具。'],
          ['伦理判断','决定何时不使用 AI，即使 AI 可能更快。'],
          ['工作流程整合','将 AI 融入现有工作流程而不影响质量。']],
          note:'这些主题从四维度框架推断而来；实际题目内容未公开。'},
        {type:'gallery',title:'评估界面（来自 Foundever 招聘评估）',items:[
          {file:'site/yt-spoken-assessment.jpg',caption:'口语评估：候选人听取音频提示并录制口头回答。显示进度条和倒计时。'},
          {file:'site/yt-personality-question.jpg',caption:'使用李克特量表的性格问卷。问题询问候选人在工作中遇到失败时的反应，七点量表从"休息一下再尝试其他方法"到"立即再试一次"。'}]},
        {type:'callout',html:'这些截图来自使用 Maki 的 Foundever 招聘评估。评估包括口语、性格和打字模块。演示中未见 AI 熟练度题目；AI 评估模块可能单独出现。'}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'prose',title:'雇主看到的内容',html:'<ul><li><b>结构化结果</b>，含清晰的评分等级。</li><li><b>雷达图</b>展示四个维度的能力画像。</li><li><b>风险标记</b>标识需关注的领域。</li><li><b>录用建议</b>附带置信度水平。</li><li><b>可解释评分：</b>每个分数都展示支撑证据（供应商声称）。</li></ul>'},
        {type:'prose',title:'候选人看到的内容',html:'<p>供应商在候选人页面声称提供"即时反馈"，在常见问题中描述为"品牌化、移动端友好的任务，提供清晰说明和即时反馈"。反馈具体内容未详述。</p>'},
        {type:'prose',title:'评分方法',html:'<p>AI 评分，以专家评分为基准。科学团队使用 IRT（项目反应理论）建模和 BARS（行为锚定评分量表）评分。通过 DIF（差异项目功能）分析审计偏差。未公布效度系数。</p>'}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队权衡',cols:[
          {title:'在此看到的思路',items:['明确区分熟练度与素养。测试应用能力，而非事实性知识。','由剑桥领衔科学团队，研究人员和资质均有据可查。','评估集成在招聘流程中而非独立存在，减少候选人阻力。','纽约市第 144 号地方法律合规显示监管准备就绪。','三种不同的评估方法（SJT、行为评分表、对话式）实现三角验证。']},
          {title:'待讨论的问题',items:['没有公开的测试样本。在未见到题目的情况下，我们应对该框架投入多少信任？','产品非常新（2026 年 4 月）。在此阶段期望多少验证是合理的？','集成在招聘操作系统中意味着 AI 评估是捆绑的，而非独立的。这是优势还是锁定风险？','对话式认知任务仍在开发中。是否应在 Mochi 3.5 推出后重新评估？']}]}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['AI 熟练度博客文章',EX+'/blog/stop-guessing-who-can-work-with-ai/'],
          ['AI 评估页面',EX+'/solutions/ai-assessment-software/'],
          ['科学页面',EX+'/science/'],
          ['产品概览',EX+'/product-overview/'],
          ['Shiro 演示（需注册）','https://watch.getcontrast.io/register/maki-people-live-demo-how-science-backed-skill-screening-agents-accelerate-quality-hiring-at-scale'],
          ['Mochi 演示（需注册）','https://watch.getcontrast.io/register/maki-people-how-ai-voice-screening-agents-transform-high-volume-recruitment-replay-2025-09-23'],
          ['A 轮融资（Silicon Canals）','https://siliconcanals.com/maki-people-raises-27-8m/']]},
        {type:'prose',html:'<ul><li>未参加测试。所有信息来自公开页面和供应商营销材料。</li><li>getcontrast.io 上的演示录像需要注册，尚未观看。</li></ul>'}
      ]}
      ]
    }
  };
})();
