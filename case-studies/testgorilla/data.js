(function(){
  var EX='https://www.testgorilla.com';
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};

  window.CASES.testgorilla={
    slug:'testgorilla', name:'TestGorilla', product:'AI Fluency Framework and assessment suite',
    order:9, category:'AI fluency', evidence:'Desk research',
    badges:[['AI Fluency suite launched March 2026'],['Five-pillar framework with an AI Fluent badge'],['Candidate took a TestGorilla assessment (not AI-specific)',true]],
    summary:'A five-pillar AI Fluency Framework tested through conversational AI interviews and simulations, with a badge candidates earn on their profile.',
    glance:[['Vendor\'s term','AI fluency (five-pillar framework)'],
      ['AI-specific content','AI Fluency AI interview, Working with Generative AI test, 70+ role tests with AI questions'],
      ['Hands-on AI use','Conversational AI simulations with scenario-based tasks'],
      ['Checking AI output','Framework pillar: systems thinking and problem-solving includes verification'],
      ['Feedback to participant','Percentage correct, AI-tailored feedback report, AI Fluent badge on profile'],
      ['Time to complete','About 15 minutes for the AI Fluency badge; up to 51 minutes for a full assessment']],
    facts:[['5 pillars','AI Fluency Framework'],['15 min','to earn the AI Fluent badge'],['400+','tests in the library'],['3 levels','Developing, Functional, Advanced'],['From $0','free plan with 10 credits a month']],
    compare:{
      'Who it is for':'Employers screening job candidates; candidates building a profile with verified badges',
      'Length':'AI Fluency AI interview: 17 minutes, 5 questions. Full assessments up to 51 minutes with multiple tests.',
      'What it measures':'Five pillars: applied AI use, learning agility, systems thinking, responsible AI use, human-AI collaboration',
      'Question formats':'Conversational AI interview (spoken or written scenarios), multiple choice, video questions, job simulations',
      'AI-specific content':'Dedicated AI Fluency suite plus AI questions embedded in 70+ role-specific interviews',
      'Hands-on AI task':'Conversational AI simulations with realistic work scenarios (vendor claim)',
      'Assessment report':'Average score, percentile ranking, per-test skill breakdown, AI interview transcripts',
      'Feedback to participant':'Percentage correct, AI-tailored feedback report, AI Fluent badge at the 75th percentile on 3 of 5 pillars',
      'Monitoring':'Not detailed publicly for AI Fluency suite',
      'Price':'Free $0 (10 credits/month), Core from $215/month, Plus from $520/month'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>TestGorilla is a skills-based hiring platform with 400+ tests. In March 2026 it launched a dedicated AI Fluency suite built on a five-pillar framework, adding AI-specific interview questions to its conversational AI technology.</p><p>Candidates who score at or above the 75th percentile on at least 3 of 5 pillars earn an <b>AI Fluent badge</b> on their TestGorilla profile. The badge is a live state: retaking the test after a three-month lock with lower scores removes it.</p>'},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['A published five-pillar AI Fluency Framework with clear definitions and three scoring levels.','An AI Fluent badge that candidates earn and display on their profile.','AI fluency questions embedded in 70+ existing role-specific interviews.','A free plan with 10 credits a month, lowering the barrier to trial.','Published research: a survey of 1,928 hiring leaders on AI fluency in hiring.']},
        {title:'What it does not include',items:['No live AI tools open inside the test (unlike Canditech).','No public sample questions visible without an account.','Proctoring details for the AI Fluency suite are not published.','The badge is binary (earned or not); no granular level shown to employers beyond pass or fail on each pillar.']}]},
      {type:'figure',file:'site/framework-header.jpg',caption:'TestGorilla\'s AI Fluency Framework hero, showing the five pillars and a candidate with AI skill labels.'},
      {type:'callout',html:'<b>Evidence.</b> Desk research from TestGorilla\'s website, blog, framework page and support articles. The user took a TestGorilla assessment for a different role but has not taken the AI Fluency suite.'}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[
        ['Founded','2020, Amsterdam, Netherlands.'],
        ['Founders','Wouter Durville (CEO) and Otto Verhage.'],
        ['Funding','$70M Series A co-led by Atomico and Balderton Capital; about $80M total.'],
        ['Size','Not published; planned to hire 100+ in 2022.'],
        ['What else it sells','400+ skill tests, AI interviews, resume scoring, job simulations, candidate profiles with badges.']]},
      {type:'kv',title:'Business model',items:[
        ['Who buys','Hiring teams screening job candidates, from startups to enterprise.'],
        ['Why they buy','To replace CV screening with verified skills. Claims to eliminate hiring bias (vendor statement).'],
        ['How it charges','Free (10 credits/month), Core from $215/month, Plus from $520/month. Credits: 1 per candidate per test, 2 for AI interviews and simulations.'],
        ['Where the AI features sit','AI Fluency AI interview on Core and Plus. Full AI interview library (100+) and job simulations on Plus only.']]},
      {type:'prose',title:'Why employers trust it',html:'<ul><li>SOC 2 Type 2 certified (vendor statement).</li><li>Published research: State of Hiring for AI Fluency 2026, surveying 1,928 senior hiring leaders.</li><li>Customer logos include Sony, PepsiCo, Bain, Revolut, Oracle, H&M, NHS, PayPal.</li><li>G2 rating 4.5 out of 5 from 1,414 reviews.</li><li>Board includes partners from Atomico and Balderton Capital.</li></ul>'},
      {type:'timeline',title:'How that trust was built',items:[
        ['2020','Founded in Amsterdam.'],
        ['2022','$70M Series A; 5,300+ customers reported.'],
        ['2025','Working with Generative AI test added to the library.'],
        ['March 2026','AI Fluency suite launched: five-pillar framework, AI Fluent badge, 70+ updated role interviews.']]},
      {type:'kv',title:'How it is organised',items:[
        ['Assessment science','Not named publicly. Tests authored by subject-matter experts; the Generative AI test by "Gary R." (data science background).'],
        ['Product and technology','Not named publicly.'],
        ['Commercial','Enterprise sales plus self-serve free and paid plans. ATS integrations on Plus plan (Workday, Greenhouse, Lever, BambooHR, Ashby).'],
        ['Marketing and brand','Positioned as the platform that tests AI fluency, not just AI knowledge. Blog, webinars, published research reports.']]},
      {type:'prose',title:'Open questions',html:'<ul><li>No named I/O psychologist or science team lead found publicly.</li><li>No published validity or reliability figures for the AI Fluency suite.</li><li>Proctoring capabilities for the AI Fluency suite are not detailed.</li><li>Employee count is not published.</li></ul>'},
      {type:'links',title:'Company sources',items:[
        ['About page',EX+'/about-us/'],
        ['Series A announcement',EX+'/blog/testgorilla-secures-70m-series-a-funding-to-help-companies-eliminate-hiring-bias/'],
        ['Pricing',EX+'/pricing/']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'prose',title:'The AI Fluency Framework',html:'<p>TestGorilla published a '+a(EX+'/ai-fluency-framework/','five-pillar AI Fluency Framework')+' that underpins its assessments. Each pillar is scored at three levels: Developing, Functional and Advanced.</p>'},
      {type:'table',title:'The five pillars',head:['Pillar','What it measures'],rows:[
        ['Applied AI use and workflows','Choosing the right tool, breaking work into AI-suitable parts, executing end to end, explaining trade-offs.'],
        ['Learning and digital agility','Adapting as tools and models change, testing and iterating.'],
        ['Systems thinking and problem-solving','Framing ambiguous problems, anticipating downstream impacts, designing verification.'],
        ['Responsible and ethical AI use','Bias, privacy, governance, documenting decisions, implementing safeguards.'],
        ['Human-AI collaboration and communication','Treating AI as a teammate, documenting AI use, knowing when to hand off, when to verify.']],
        note:'Source: TestGorilla AI Fluency Framework page.'},
      {type:'table',title:'The three scoring levels',head:['Level','Description'],rows:[
        ['Developing','Basic tool awareness; needs guidance to verify output.'],
        ['Functional','Independently manages core workflows with reliable results.'],
        ['Advanced','Optimises complex systems and drives impact beyond their own output.']],
        note:'These levels are from the framework; platform scores show percentage correct and percentile ranking.'},
      {type:'prose',title:'How it works for candidates',html:'<p>An employer creates an assessment with up to five tests. The candidate receives a branded email invitation, reviews instructions and topic breakdown before the timer starts, then completes each section. After submission, they can create a TestGorilla profile to access results and earn the AI Fluent badge.</p>'},
      {type:'prose',title:'How it works for employers',html:'<p>The employer enters company details and how AI shows up in the role. TestGorilla recommends matching tests and interview questions. Results show average score, percentile ranking, per-test skill breakdown, time taken, and for AI interviews the full transcript.</p>'},
      {type:'figure',file:'site/skills-spotlight.jpg',caption:'TestGorilla\'s platform view showing AI skill assessments alongside other test categories.'},
      {type:'prose',title:'The AI Fluent badge',html:'<p>Candidates who score at or above the 75th percentile on at least 3 of 5 AI Fluency pillars earn the badge on their profile. It takes about 15 minutes. The badge is a live state, not permanent: retaking after a three-month lock with lower scores removes it.</p>'},
      {type:'gallery',title:'Candidate experience (from a YouTube walkthrough)',items:[
        {file:'site/yt-honesty-agreement.jpg',caption:'The honesty agreement screen shown before a TestGorilla assessment begins. Candidates confirm they will complete the test without outside help.'},
        {file:'site/yt-question-screen.jpg',caption:'A TestGorilla assessment question screen showing a scenario-based question with multiple-choice options, timer and progress indicator.'}]},
      {type:'gallery',title:'Candidate experience walkthrough (from the TestGorilla candidate guide)',items:[
        {file:'site/env-setup.jpg',caption:'Environment setup: camera check, device permissions and hardware checks (display, microphone) before the assessment begins.'},
        {file:'site/practice-questions.jpg',caption:'Practice questions at the start of each test help candidates get used to the format. Answers do not count toward the final score.'},
        {file:'site/skip-question.jpg',caption:'The skip-question confirmation dialog warns that skipped questions cannot be revisited. Skipped questions count as wrong answers.'},
        {file:'site/completion-screen.jpg',caption:'Assessment completion screen with the option to share background information (education, experience, identity) anonymously to support equal opportunities.'},
        {file:'site/feedback-screen.jpg',caption:'Assessment feedback screen where candidates rate their experience from 1 to 5. Feedback is anonymous and not shared with the employer.'},
        {file:'site/results-unlock.jpg',caption:'After submission, candidates can create a TestGorilla profile to access their results and earn the AI Fluent badge.'}]}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'gallery',title:'Working with Generative AI: preview questions',items:[
        {file:'site/preview-q1.jpg',caption:'Q1: Product development manager at a toy company, given access to a generative AI tool for ideation. Four options about how to use the tool strategically.'},
        {file:'site/preview-q2.jpg',caption:'Q2: IT manager whose custom AI tool is not recognising regional language variations. Four options about how to fix the problem.'},
        {file:'site/preview-q3.jpg',caption:'Q3: Creative director using generative AI to create product slogans. Four options about what data to compile first.'},
        {file:'site/preview-q4.jpg',caption:'Q4: Editor at a publishing house using AI for book summaries, criticised for lack of transparency. Four options about the ethical response.'}]},
      {type:'prose',title:'Preview from the test library',html:'<p>TestGorilla publishes four preview questions for its Working with Generative AI test. Each is a scenario-based, single-best-answer question with four options, covering AI strategy, troubleshooting, content creation and ethical responsibility.</p>'},
      {type:'table',title:'Interview approach from the framework blog',intro:'TestGorilla recommends replacing surface-level questions with scenario-based ones.',head:['Stop asking','Start asking'],rows:[
        ['Which AI tools do you use?','Walk me through the last workflow you redesigned with AI. What changed? What did you verify? What would you do differently?'],
        ['How comfortable are you with ChatGPT?','Tell me about a time building with AI when something went wrong rather than right. How did you detect it, what did you change, what did you learn?'],
        ['Do you understand prompt engineering?','Show me a prompt that failed and how you fixed it.']],
        note:'These are illustrative examples from the blog, not actual test items.'},
      {type:'table',title:'Function-specific scenarios mentioned',head:['Function','Scenario topic'],rows:[
        ['Marketing','Auditing AI-generated copy for bias.'],
        ['HR','Redesigning a screening workflow with AI.'],
        ['Finance','Verifying an AI-assisted analysis.']],
        note:'From the AI Fluency for Non-Technical Roles blog post.'},
      {type:'prose',title:'Working with Generative AI test',html:'<p>A 10-minute, intermediate-level test covering: understanding generative AI and its applications, managing generative AI content, ethical considerations and responsible use, AI delegation and collaboration. Format: not confirmed without taking the test.</p>'},
      {type:'callout',html:'Taking the AI Fluency Assessment ourselves would reveal the actual question formats and content. The user has a TestGorilla profile from a previous assessment.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'prose',title:'What employers see',html:'<ul><li><b>Average score:</b> mean across all tests in the assessment.</li><li><b>Percentile ranking:</b> how the candidate compares to other takers.</li><li><b>Per-test breakdown:</b> skill areas within each test.</li><li><b>Time taken:</b> per test.</li><li><b>AI interview transcripts:</b> full responses for conversational assessments.</li><li><b>Resume scoring:</b> raw score and percentile (if enabled).</li></ul><p>Assessment-level PDF reports have been retired; analytics are now in-platform. A '+a('https://assets.ctfassets.net/vztl6s0hp3ro/3uWPFayh9trr4aq184VTbK/51dd8de74729092227d645c8677c453b/Sample-Candidate-PDF.pdf','sample candidate PDF')+' is still available.</p>'},
      {type:'prose',title:'What candidates see',html:'<ul><li><b>Percentage correct</b> per test.</li><li><b>AI-tailored feedback report</b> on newer assessments (vendor claim).</li><li><b>AI Fluent badge</b> on their TestGorilla profile if they meet the threshold.</li></ul>'},
      {type:'gallery',title:'Sample candidate report (Customer Service Manager)',items:[
        {file:'site/report-summary.jpg',caption:'Page 1: candidate summary showing name, overall rating (5 stars), raw score (86%), percentile (87th), completion date, and a reviewer comment recommending an interview.'},
        {file:'site/report-scores.jpg',caption:'Page 3: test scores overview. Culture add (89th percentile, 92% raw) with values and behaviours chips. Customer Service (63rd percentile, 68% raw) with per-skill bar charts showing correct, incorrect and unanswered questions.'},
        {file:'site/report-skills.jpg',caption:'Page 4: Problem Solving (98th percentile, 91% raw) and Communication (98th percentile, 93% raw) with per-skill breakdowns and time taken per test.'}]},
      {type:'callout',html:'This is from a sample Customer Service Manager report, not an AI Fluency assessment. Assessment-level PDF reports have been retired; analytics are now in-platform. The report format may differ for the AI Fluency suite.'}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['A published, structured framework (five pillars) gives employers a shared vocabulary for AI fluency.','The AI Fluent badge is a candidate-facing credential, not just an employer score.','Embedding AI fluency questions in role-specific interviews ties AI skills to job context.','Free tier lowers the barrier: an employer can trial the platform at no cost.','Published research (1,928 hiring leaders) gives the framework external credibility.']},
        {title:'Questions to discuss',items:['The badge is binary (earned or not). Is a more granular score more useful for internal assessment?','No live AI tools in the test. Does testing about AI differ from testing with AI?','No named science team lead or validity data. How much does that matter for a fluency framework?','The three-month lock before retaking: appropriate for a fast-moving field?']}]},
      {type:'prose',title:'Research finding',html:'<p>TestGorilla\'s State of Hiring for AI Fluency 2026 survey (1,928 senior hiring leaders, US and UK): 59% made a bad AI hire in the past year, 53% now prioritise AI fluency over domain expertise, 95% list AI fluency as a hiring requirement, and 54% named defining AI fluency for non-technical roles as the top challenge.</p>'}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['AI Fluency Framework',EX+'/ai-fluency-framework/'],
        ['AI Fluency for Non-Technical Roles (blog)',EX+'/blog/ai-fluency-non-technical-roles/'],
        ['State of Hiring for AI Fluency 2026',EX+'/talent-discovery/state-hiring-ai-fluency/'],
        ['Working with Generative AI test',EX+'/test-library/software-skills-tests/generative-ai-test/'],
        ['AI Fluency AI interview',EX+'/ai-interviews-library/situational-judgment-tests/ai-fluency/'],
        ['Pricing',EX+'/pricing/'],
        ['Sample candidate PDF','https://assets.ctfassets.net/vztl6s0hp3ro/3uWPFayh9trr4aq184VTbK/51dd8de74729092227d645c8677c453b/Sample-Candidate-PDF.pdf'],
        ['Press release: State of Hiring for AI Fluency','https://www.businesswire.com/news/home/20260506155219/en/']]},
      {type:'prose',html:'<ul><li>The user received an assessment invitation from TestGorilla for a different role and completed it. The AI Fluency suite has not been taken.</li><li>No public sample questions are available without signing in.</li></ul>'}
    ]}
    ],
    zh:{
      product:'AI 流利度框架及评估套件',
      summary:'基于五大支柱的 AI 流利度框架，通过对话式 AI 面试和模拟测试进行评估，候选人可在个人档案上获得徽章认证。',
      badges:[['AI 流利度套件于 2026 年 3 月推出'],['五大支柱框架，附 AI Fluent 徽章'],['候选人曾参加 TestGorilla 评估（非 AI 专项）',true]],
      glance:[['供应商术语','AI fluency（AI 流利度）（五大支柱框架）'],
        ['AI 专项内容','AI 流利度 AI 面试、生成式 AI 应用测试、70+ 岗位测试含 AI 题目'],
        ['动手使用 AI','基于场景的对话式 AI 模拟任务'],
        ['检验 AI 输出','框架支柱：系统思维与问题解决包含验证环节'],
        ['反馈给参与者','正确率、AI 定制反馈报告、个人档案上的 AI Fluent 徽章'],
        ['完成时长','获得 AI Fluent 徽章约 15 分钟；完整评估最长 51 分钟']],
      facts:[['5 大支柱','AI 流利度框架'],['15 分钟','获得 AI Fluent 徽章'],['400+','测试库中的测试'],['3 个级别','发展中、胜任、高级'],['$0 起','免费计划每月 10 个额度']],
      compare:{
        'Who it is for':'雇主筛选求职者；候选人通过认证徽章建立个人档案',
        'Length':'AI 流利度 AI 面试：17 分钟，5 道题。完整评估最长 51 分钟，含多项测试。',
        'What it measures':'五大支柱：AI 应用、学习敏捷性、系统思维、负责任的 AI 使用、人机协作',
        'Question formats':'对话式 AI 面试（口头或书面场景）、选择题、视频回答、工作模拟',
        'AI-specific content':'专项 AI 流利度套件，另有 70+ 岗位面试中嵌入 AI 题目',
        'Hands-on AI task':'基于真实工作场景的对话式 AI 模拟（供应商声明）',
        'Assessment report':'平均分、百分位排名、各测试技能分项、AI 面试记录',
        'Feedback to participant':'正确率、AI 定制反馈报告、在 5 大支柱中至少 3 项达到第 75 百分位可获 AI Fluent 徽章',
        'Monitoring':'AI 流利度套件的监控细节未公开',
        'Price':'免费 $0（10 额度/月），Core 起价 $215/月，Plus 起价 $520/月'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'这是什么',html:'<p>TestGorilla 是一个基于技能的招聘平台，拥有 400+ 项测试。2026 年 3 月推出了基于五大支柱框架的专项 AI 流利度套件，将 AI 专项面试题目融入其对话式 AI 技术中。</p><p>在 5 大支柱中至少 3 项达到第 75 百分位的候选人可在 TestGorilla 个人档案上获得 <b>AI Fluent 徽章</b>。该徽章为动态状态：三个月锁定期后重新参加测试，若得分下降则会被移除。</p>'},
        {type:'two',title:'观察',cols:[
          {title:'包含的内容',items:['已发布的五大支柱 AI 流利度框架，定义清晰，分三个评分等级。','候选人可获得并展示在个人档案上的 AI Fluent 徽章。','70+ 现有岗位面试中嵌入了 AI 流利度题目。','免费计划每月 10 个额度，降低试用门槛。','已发布研究：对 1,928 名招聘负责人的 AI 流利度调查。']},
          {title:'未包含的内容',items:['测试中未开放实时 AI 工具（不同于 Canditech）。','无需账户即可查看的公开样题未找到。','AI 流利度套件的监考细节未公开。','徽章为二元制（获得或未获得）；除各支柱通过与否外，雇主看不到更细致的等级。']}]},
        {type:'figure',file:'site/framework-header.jpg',caption:'TestGorilla 的 AI 流利度框架首页，展示五大支柱及带有 AI 技能标签的候选人。'},
        {type:'callout',html:'<b>证据。</b>来自 TestGorilla 官网、博客、框架页面和帮助文章的桌面研究。用户曾参加过 TestGorilla 的其他岗位评估，但未参加 AI 流利度套件。'}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'kv',title:'概况',items:[
          ['成立','2020 年，荷兰阿姆斯特丹。'],
          ['创始人','Wouter Durville（CEO）和 Otto Verhage。'],
          ['融资','A 轮 $7,000 万，由 Atomico 和 Balderton Capital 联合领投；累计约 $8,000 万。'],
          ['规模','未公开；2022 年计划招聘 100+ 人。'],
          ['其他产品','400+ 技能测试、AI 面试、简历评分、工作模拟、带徽章的候选人档案。']]},
        {type:'kv',title:'商业模式',items:[
          ['谁在购买','招聘团队筛选求职者，从初创公司到大型企业。'],
          ['购买原因','用经过验证的技能替代简历筛选。声称可消除招聘偏见（供应商声明）。'],
          ['收费方式','免费（10 额度/月），Core 起价 $215/月，Plus 起价 $520/月。额度：每个候选人每项测试 1 个，AI 面试和模拟 2 个。'],
          ['AI 功能位置','AI 流利度 AI 面试在 Core 和 Plus 计划。完整 AI 面试库（100+）和工作模拟仅限 Plus 计划。']]},
        {type:'prose',title:'雇主为何信任',html:'<ul><li>SOC 2 Type 2 认证（供应商声明）。</li><li>已发布研究：2026 年 AI 流利度招聘现状，调查了 1,928 名高级招聘负责人。</li><li>客户包括 Sony、PepsiCo、Bain、Revolut、Oracle、H&M、NHS、PayPal。</li><li>G2 评分 4.5/5，来自 1,414 条评论。</li><li>董事会包括 Atomico 和 Balderton Capital 的合伙人。</li></ul>'},
        {type:'timeline',title:'信任的建立过程',items:[
          ['2020','在阿姆斯特丹成立。'],
          ['2022','A 轮 $7,000 万；报告拥有 5,300+ 客户。'],
          ['2025','生成式 AI 应用测试加入测试库。'],
          ['2026 年 3 月','AI 流利度套件发布：五大支柱框架、AI Fluent 徽章、70+ 更新的岗位面试。']]},
        {type:'kv',title:'组织架构',items:[
          ['评估科学','未公开具体人员。测试由学科专家编写；生成式 AI 测试由“Gary R.”（数据科学背景）编写。'],
          ['产品与技术','未公开具体人员。'],
          ['商务','企业销售加自助免费和付费计划。Plus 计划支持 ATS 集成（Workday、Greenhouse、Lever、BambooHR、Ashby）。'],
          ['市场与品牌','定位为测试 AI 流利度而非仅测试 AI 知识的平台。博客、网络研讨会、已发布的研究报告。']]},
        {type:'prose',title:'待解答问题',html:'<ul><li>未找到公开的命名 I/O 心理学家或科学团队负责人。</li><li>AI 流利度套件未发布效度或信度数据。</li><li>AI 流利度套件的监考功能未详细说明。</li><li>员工人数未公开。</li></ul>'},
        {type:'links',title:'公司来源',items:[
          ['关于页面',EX+'/about-us/'],
          ['A 轮融资公告',EX+'/blog/testgorilla-secures-70m-series-a-funding-to-help-companies-eliminate-hiring-bias/'],
          ['价格',EX+'/pricing/']]}
      ]},
      {id:'platform',title:'平台',blocks:[
        {type:'prose',title:'AI 流利度框架',html:'<p>TestGorilla 发布了一个'+a(EX+'/ai-fluency-framework/','五大支柱 AI 流利度框架')+'作为其评估的基础。每个支柱分三个等级评分：发展中、胜任和高级。</p>'},
        {type:'table',title:'五大支柱',head:['支柱','测量内容'],rows:[
          ['AI 应用与工作流','选择合适的工具、将工作拆解为适合 AI 的部分、端到端执行、解释权衡。'],
          ['学习与数字敏捷性','随工具和模型变化而调整、测试和迭代。'],
          ['系统思维与问题解决','构建模糊问题、预判下游影响、设计验证方案。'],
          ['负责任与道德的 AI 使用','偏见、隐私、治理、记录决策、实施保障措施。'],
          ['人机协作与沟通','将 AI 视为队友、记录 AI 使用、知道何时移交、何时验证。']],
          note:'来源：TestGorilla AI 流利度框架页面。'},
        {type:'table',title:'三个评分等级',head:['等级','描述'],rows:[
          ['发展中','基本的工具认知；需要指导来验证输出。'],
          ['胜任','独立管理核心工作流，结果可靠。'],
          ['高级','优化复杂系统，驱动超越自身输出的影响力。']],
          note:'这些等级来自框架；平台分数显示正确率和百分位排名。'},
        {type:'prose',title:'候选人体验',html:'<p>雇主创建一个包含最多五项测试的评估。候选人收到品牌化的电子邮件邀请，在计时开始前查看说明和主题分布，然后完成每个部分。提交后，可创建 TestGorilla 个人档案以查看结果并获得 AI Fluent 徽章。</p>'},
        {type:'prose',title:'雇主体验',html:'<p>雇主输入公司信息和 AI 在该岗位中的体现。TestGorilla 推荐匹配的测试和面试问题。结果显示平均分、百分位排名、各测试技能分项、用时，以及 AI 面试的完整记录。</p>'},
        {type:'figure',file:'site/skills-spotlight.jpg',caption:'TestGorilla 平台界面，展示 AI 技能评估及其他测试类别。'},
        {type:'prose',title:'AI Fluent 徽章',html:'<p>在 5 大支柱中至少 3 项达到第 75 百分位的候选人可在个人档案上获得该徽章。约需 15 分钟。该徽章是动态状态，非永久：三个月锁定期后重新参加测试，若得分下降则会被移除。</p>'},
        {type:'gallery',title:'候选人体验（来自 YouTube 演示）',items:[
          {file:'site/yt-honesty-agreement.jpg',caption:'TestGorilla 评估开始前的诚信协议界面。候选人确认将在没有外部帮助的情况下完成测试。'},
          {file:'site/yt-question-screen.jpg',caption:'TestGorilla 评估题目界面，显示基于场景的选择题、计时器和进度指示器。'}]},
        {type:'gallery',title:'候选人体验演示（来自 TestGorilla 候选人指南）',items:[
          {file:'site/env-setup.jpg',caption:'环境设置：评估开始前的摄像头检查、设备权限和硬件检查（显示器、麦克风）。'},
          {file:'site/practice-questions.jpg',caption:'每项测试开头的练习题帮助候选人熟悉格式。答案不计入最终分数。'},
          {file:'site/skip-question.jpg',caption:'跳题确认对话框提示跳过的题目无法重新作答。跳过的题目计为错误。'},
          {file:'site/completion-screen.jpg',caption:'评估完成界面，可选择匿名分享背景信息（教育、经验、身份）以支持平等机会。'},
          {file:'site/feedback-screen.jpg',caption:'评估反馈界面，候选人对体验进行 1 到 5 的评分。反馈匿名，不与雇主共享。'},
          {file:'site/results-unlock.jpg',caption:'提交后，候选人可创建 TestGorilla 个人档案以查看结果并获得 AI Fluent 徽章。'}]}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'gallery',title:'生成式 AI 应用：预览题目',items:[
          {file:'site/preview-q1.jpg',caption:'Q1：玩具公司的产品开发经理，获得生成式 AI 工具用于创意构思。四个选项关于如何战略性地使用该工具。'},
          {file:'site/preview-q2.jpg',caption:'Q2：IT 经理的自定义 AI 工具无法识别地区语言变体。四个选项关于如何解决该问题。'},
          {file:'site/preview-q3.jpg',caption:'Q3：创意总监使用生成式 AI 创作产品标语。四个选项关于应先收集哪些数据。'},
          {file:'site/preview-q4.jpg',caption:'Q4：出版社编辑使用 AI 编写图书摘要，被批评缺乏透明度。四个选项关于道德回应。'}]},
        {type:'prose',title:'测试库预览',html:'<p>TestGorilla 发布了生成式 AI 应用测试的四道预览题。每道都是基于场景的单选题，含四个选项，覆盖 AI 战略、故障排除、内容创作和道德责任。</p>'},
        {type:'table',title:'框架博客中的面试方法',intro:'TestGorilla 建议用基于场景的问题替代表面问题。',head:['停止这样问','开始这样问'],rows:[
          ['你使用哪些 AI 工具？','请向我介绍你最近用 AI 重新设计的一个工作流。发生了什么变化？你验证了什么？你会做哪些不同的处理？'],
          ['你对 ChatGPT 熟悉吗？','请讲述一次你用 AI 构建时出现问题的经历。你是如何发现的？你改变了什么？你学到了什么？'],
          ['你懂提示词工程吗？','请给我看一个失败的提示词以及你是如何修复的。']],
          note:'这些是博客中的示例，非实际测试题目。'},
        {type:'table',title:'提及的职能场景',head:['职能','场景主题'],rows:[
          ['市场营销','审核 AI 生成的文案是否存在偏见。'],
          ['人力资源','用 AI 重新设计筛选工作流。'],
          ['财务','验证 AI 辅助的分析。']],
          note:'来自《非技术岗位 AI 流利度》博客文章。'},
        {type:'prose',title:'生成式 AI 应用测试',html:'<p>10 分钟的中级测试，覆盖：理解生成式 AI 及其应用、管理生成式 AI 内容、道德考量与负责任使用、AI 委派与协作。格式：未亲自参加测试，无法确认。</p>'},
        {type:'callout',html:'亲自参加 AI 流利度评估可以揭示实际的题型和内容。用户已有之前评估的 TestGorilla 个人档案。'}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'prose',title:'雇主看到的内容',html:'<ul><li><b>平均分：</b>评估中所有测试的均分。</li><li><b>百分位排名：</b>候选人与其他参加者的比较。</li><li><b>各测试分项：</b>每项测试内的技能领域。</li><li><b>用时：</b>每项测试的时间。</li><li><b>AI 面试记录：</b>对话式评估的完整回答。</li><li><b>简历评分：</b>原始分和百分位（如已启用）。</li></ul><p>评估级 PDF 报告已停用；分析现在在平台内完成。仍可获取'+a('https://assets.ctfassets.net/vztl6s0hp3ro/3uWPFayh9trr4aq184VTbK/51dd8de74729092227d645c8677c453b/Sample-Candidate-PDF.pdf','样本候选人 PDF')+'。</p>'},
        {type:'prose',title:'候选人看到的内容',html:'<ul><li><b>每项测试的正确率。</b></li><li><b>AI 定制反馈报告</b>（较新的评估，供应商声明）。</li><li><b>AI Fluent 徽章</b>，如达到阈值则显示在 TestGorilla 个人档案上。</li></ul>'},
        {type:'gallery',title:'样本候选人报告（客户服务经理）',items:[
          {file:'site/report-summary.jpg',caption:'第 1 页：候选人摘要，显示姓名、总体评分（5 星）、原始分ﾈ86%）、百分位ﾈ87th）、完成日期，以及评审人建议进行面试的评论。'},
          {file:'site/report-scores.jpg',caption:'第 3 页：测试分数概览。文化契合度（89th 百分位，92% 原始分）含价值观和行为标签。客户服务（63rd 百分位，68% 原始分）含每项技能的条形图，显示正确、错误和未答题目。'},
          {file:'site/report-skills.jpg',caption:'第 4 页：问题解决（98th 百分位，91% 原始分）和沟通（98th 百分位，93% 原始分）含每项技能分项和每项测试用时。'}]},
        {type:'callout',html:'这是来自客户服务经理的样本报告，非 AI 流利度评估。评估级 PDF 报告已停用；分析现在在平台内完成。AI 流利度套件的报告格式可能有所不同。'}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队考量',cols:[
          {title:'这里看到的思路',items:['已发布的结构化框架（五大支柱）为雇主提供了 AI 流利度的共同语言。','AI Fluent 徽章是面向候选人的认证，不仅仅是雇主的分数。','在岗位面试中嵌入 AI 流利度题目，将 AI 技能与工作背景结合。','免费套餐降低了门槛：雇主可以零成本试用平台。','已发布的研究（1,928 名招聘负责人）为框架提供了外部可信度。']},
          {title:'待讨论的问题',items:['徽章是二元制的（获得或未获得）。更细粒度的分数对内部评估是否更有用？','测试中没有实时 AI 工具。测试“关于 AI”和测试“使用 AI”有何不同？','未找到公开的科学团队负责人或效度数据。这对流利度框架有多重要？','三个月的重考锁定期：对于快速发展的领域是否合适？']}]},
        {type:'prose',title:'研究发现',html:'<p>TestGorilla 的《2026 年 AI 流利度招聘现状》调查（1,928 名美英高级招聘负责人）：59% 在过去一年做过错误的 AI 招聘决策，53% 现在优先考虑 AI 流利度而非领域专业知识，95% 将 AI 流利度列为招聘要求，54% 认为定义非技术岗位的 AI 流利度是最大挑战。</p>'}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['AI 流利度框架',EX+'/ai-fluency-framework/'],
          ['非技术岗位的 AI 流利度（博客）',EX+'/blog/ai-fluency-non-technical-roles/'],
          ['2026 年 AI 流利度招聘现状',EX+'/talent-discovery/state-hiring-ai-fluency/'],
          ['生成式 AI 应用测试',EX+'/test-library/software-skills-tests/generative-ai-test/'],
          ['AI 流利度 AI 面试',EX+'/ai-interviews-library/situational-judgment-tests/ai-fluency/'],
          ['价格',EX+'/pricing/'],
          ['样本候选人 PDF','https://assets.ctfassets.net/vztl6s0hp3ro/3uWPFayh9trr4aq184VTbK/51dd8de74729092227d645c8677c453b/Sample-Candidate-PDF.pdf'],
          ['新闻稿：AI 流利度招聘现状','https://www.businesswire.com/news/home/20260506155219/en/']]},
        {type:'prose',html:'<ul><li>用户曾收到 TestGorilla 其他岗位的评估邀请并完成。AI 流利度套件尚未参加。</li><li>未登录无法查看公开样题。</li></ul>'}
      ]}
      ]
    }
  };
})();
