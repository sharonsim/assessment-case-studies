(function(){
  var EX='https://www.imocha.io';
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};

  window.CASES.imocha={
    slug:'imocha', name:'iMocha', product:'Gen AI Readiness Assessment for Non-Tech and AI Literacy Test',
    order:10, category:'AI readiness', evidence:'Desk research',
    badges:[['Gen AI Readiness Assessment for Non-Tech: 25 questions, 30 minutes'],['AI Literacy Test: 10 questions, 20 minutes'],['No test taken by us',true]],
    summary:'A skills intelligence platform with a dedicated Gen AI Readiness Assessment for non-technical roles, covering AI awareness, prompt engineering, productivity skills and responsible AI.',
    glance:[['Vendor\'s term','Gen AI readiness (non-tech); AI literacy'],
      ['AI-specific content','25-question readiness test plus a 10-question literacy test; six topic areas'],
      ['Hands-on AI use','Interactive prompt engineering exercises described but not confirmed (vendor claim)'],
      ['Checking AI output','Ethical AI decision-making simulations described (vendor claim)'],
      ['Feedback to participant','Not confirmed; reports go to the employer'],
      ['Time to complete','30 minutes for readiness, 20 minutes for literacy']],
    facts:[['25 + 10','questions across the two AI tests'],['30 min','Gen AI Readiness for Non-Tech'],['3,000+','skill tests in the library'],['6 topics','AI awareness, literacy, prompting, productivity, responsible AI, communication'],['Quote','pricing by request']],
    compare:{
      'Who it is for':'Employers assessing candidates and existing workforce; positions as a skills intelligence platform',
      'Length':'Gen AI Readiness for Non-Tech: 25 questions, 30 minutes. AI Literacy: 10 questions, 20 minutes.',
      'What it measures':'AI awareness, AI literacy, prompt engineering, AI productivity skills, responsible AI, AI communication',
      'Question formats':'Scenario-based questions, practical exercises, ethical AI decision-making simulations, AI tool integration tasks (vendor description)',
      'AI-specific content':'Dedicated non-tech AI readiness test targeting business analysts, project managers, HR, marketing, operations managers',
      'Hands-on AI task':'Interactive prompt engineering exercises described; not confirmed whether a live AI tool is provided',
      'Assessment report':'Detailed results with filter options, AI-driven scoring, proctoring dashboard with violation logs',
      'Feedback to participant':'Not confirmed',
      'Monitoring':'AI-based webcam monitoring, tab switching, copy-paste detection, face-absence detection, inactivity flags',
      'Price':'Quote-based; third-party estimates from $49 per month to $5,000 per year'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>iMocha is a skills intelligence platform with 3,000+ tests. It offers two AI assessments for non-technical roles: a 25-question Gen AI Readiness Assessment for Non-Tech and a shorter 10-question AI Literacy Test.</p><p>Beyond testing, iMocha positions itself as a "skills intelligence" layer: it infers employee proficiency from resumes, certificates and learning history, then validates through assessments.</p>'},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['A dedicated non-tech AI readiness test targeting specific roles: business analyst, project manager, HR, marketing, operations.','Six topic areas covering awareness through responsible use.','AI-based proctoring with webcam monitoring, tab switching and copy-paste detection.','Skills inference from resumes and certificates, validated by assessments.','Recognised by Everest Group and IDC MarketScape.']},
        {title:'What it does not include',items:['No public sample questions visible on the test pages.','No confirmed candidate feedback mechanism.','Unclear whether a live AI tool is provided during the test.','No published validity or reliability figures for the AI tests.','Pricing is not transparent; quote-based only.']}]},
      {type:'figure',file:'site/ai-readiness-1.jpg',caption:'iMocha\'s Gen AI Readiness Assessment landing page, positioning the test for business analysts, project managers, HR, marketing and operations roles.'},
      {type:'callout',html:'<b>Evidence.</b> Desk research from iMocha\'s website and test library pages. A downloadable sample report PDF exists but has not been rendered. No test taken.'}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[
        ['Founded','2015, Pune, India (registered in Delaware, US).'],
        ['Founders','Amit D. Mishra (CEO), Sujit Karpe (CTO).'],
        ['Funding','$14M Series A in January 2022, led by Eight Roads Ventures; about $14.6M total.'],
        ['Size','250+ employees (vendor figure).'],
        ['What else it sells','3,000+ skill tests, AI-LogicBox (patented pseudo-code for non-coding roles), Tara AI interviewer, skills taxonomy, workforce analytics.']]},
      {type:'kv',title:'Business model',items:[
        ['Who buys','Enterprise HR and talent teams for hiring and internal skills assessment.'],
        ['Why they buy','To measure and map workforce skills at scale. Claims to close the gap between inferred skills and validated proficiency.'],
        ['How it charges','Quote-based. Third-party estimates range from $49 per month to $5,000 per year.'],
        ['Where the AI features sit','AI tests are part of the broader test library; pricing is bundled.']]},
      {type:'prose',title:'Why employers trust it',html:'<ul><li>Everest Group PEAK Matrix 2026 Major Contender and Star Performer.</li><li>IDC MarketScape 2025 Major Player.</li><li>Brandon Hall Gold Award 2026.</li><li>SOC 2 Type II, ISO 27001:2022, GDPR certified.</li><li>Customer logos include Deloitte, EY, L\'Oreal, Capgemini, PayPal, Fujitsu.</li></ul>'},
      {type:'timeline',title:'How that trust was built',items:[
        ['2015','Founded as Interview Mocha in Pune, India.'],
        ['2022','$14M Series A led by Eight Roads Ventures.'],
        ['2025','IDC MarketScape Major Player recognition.'],
        ['2026','Gen AI Readiness Assessment for Non-Tech added; Everest Group Star Performer.']]},
      {type:'kv',title:'How it is organised',items:[
        ['Assessment science','Not named publicly. Tests are in the library but no science team lead or I/O psychologist named.'],
        ['Product and technology','Aditya Thakkur, Head of Product Management; Sujit Karpe, CTO.'],
        ['Commercial','Satish Kumar, Chief Business Officer and Founding Member (EMEA). Enterprise sales model.'],
        ['Marketing and brand','Subhasis Ghosal, Marketing Director. Positioned as a skills intelligence platform, not just an assessment vendor.']]},
      {type:'prose',title:'Open questions',html:'<ul><li>No named I/O psychologist or science team lead.</li><li>No published validity or reliability figures for the AI assessments.</li><li>Third-party pricing estimates vary widely ($49/month to $5,000/year).</li><li>Whether a live AI tool is available during the test is not confirmed.</li></ul>'},
      {type:'links',title:'Company sources',items:[
        ['About page',EX+'/about-us/'],
        ['Leadership',EX+'/leadership-and-advisory-board/'],
        ['Skills intelligence',EX+'/skills-intelligence/']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'table',title:'The two non-technical AI tests',head:['Test','Questions','Time','Level','Target roles'],rows:[
        ['Gen AI Readiness Assessment for Non-Tech','25','30 min','Intermediate','Business analyst, project manager, marketing specialist, HR professional, operations manager'],
        ['AI Literacy Test','10','20 min','Entry to senior','AI product manager, data analyst, business analyst, innovation strategist']],
        note:'From iMocha\'s test library pages.'},
      {type:'table',title:'Topics covered (non-tech test)',head:['Topic','What it covers'],rows:[
        ['AI Awareness','Understanding what AI is and where it applies in work.'],
        ['AI Literacy','How AI tools work and their limitations.'],
        ['Prompt Engineering','Writing effective prompts for AI tools.'],
        ['AI Productivity Skills','Using AI to improve work efficiency.'],
        ['Responsible AI','Ethics, bias, privacy and appropriate use.'],
        ['AI Communication','Explaining AI decisions and outputs to others.']],
        note:'Topics listed on the test page; no sample questions visible.'},
      {type:'prose',title:'Candidate experience',html:'<p>Tests are delivered in a proctored browser environment with AI-based webcam monitoring, tab switching detection, copy-paste tracking and face-absence detection. Available in 50+ languages. The vendor describes scenario-based questions, practical exercises and ethical AI decision-making simulations, but no live walkthrough is publicly available.</p>'},
      {type:'figure',file:'site/gen-ai-readiness-test.jpg',caption:'The Gen AI Readiness Assessment for Non-Tech test page, showing six topic areas and a 30-minute, 25-question format.'},
      {type:'figure',file:'site/topics-assessed.jpg',caption:'The test page listing six topics assessed and four traits screened: understanding AI concepts, crafting prompts, ethical AI usage and integrating AI tools into workflows.'},
      {type:'prose',title:'Skills intelligence layer',html:'<p>Beyond testing, iMocha infers employee proficiency from resumes, certificates and learning history, validated through assessments. It uses a 30,000+ skills taxonomy mapped to roles, integrated with Workday, SAP SuccessFactors and Lightcast.</p>'},
      {type:'figure',file:'site/skills-assessment-1.jpg',caption:'iMocha\'s skills assessment platform interface showing the test library with filtering and category navigation.'},
      {type:'gallery',title:'Candidate experience walkthrough',items:[
        {file:'site/help-auth-page.jpg',caption:'The authentication page where candidates enter their name, email and access key. Browser compatibility and network speed checks are shown on the right.'},
        {file:'site/help-system-check.jpg',caption:'The system compatibility check verifying browser, microphone and webcam before the test begins.'},
        {file:'site/help-test-instructions.jpg',caption:'The test instruction page showing test composition, section structure, question count and time allocation. Image proctoring rules are listed below.'},
        {file:'site/help-proctoring.jpg',caption:'Proctoring instructions: face must be visible, no assistance allowed, no switching tabs or browsers, and no mobile devices during the assessment.'},
        {file:'site/help-question-interface.jpg',caption:'The test-taking interface showing the question area, navigation panel, timer and section progress. Candidates can mark questions for review.'},
        {file:'site/help-finish-test.jpg',caption:'The test completion screen with a feedback form where candidates can rate their experience before submitting.'}]}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'prose',title:'No public sample questions',html:'<p>Neither the Gen AI Readiness nor the AI Literacy test page shows actual sample items. The pages list topics and "common interview questions" (such as "How would you explain AI to someone without technical background?"), but these are interview prompts, not test items.</p>'},
      {type:'table',title:'Question formats described',head:['Format','Description'],rows:[
        ['Scenario-based questions','Realistic work situations requiring AI decisions.'],
        ['Practical exercises','Interactive prompt engineering exercises (vendor claim).'],
        ['Ethical AI simulations','Decision-making scenarios involving AI ethics.'],
        ['AI tool integration tasks','Tasks requiring use of AI tools in workflows (vendor claim).']],
        note:'These formats are from the vendor\'s description; actual items are not visible without an account.'},
      {type:'callout',html:'Taking the Gen AI Readiness Assessment ourselves would reveal the actual question formats and content.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'prose',title:'What employers see',html:'<ul><li><b>Detailed results</b> with filter options to sort, compare and analyse.</li><li><b>AI-driven scoring</b> and insights.</li><li><b>Proctoring dashboard:</b> total violations, captured images, video playback, face violation detection.</li><li><b>Skill Confidence Score</b> in the skills intelligence widget.</li><li><b>Violation logs</b> with timestamps for audit trails.</li></ul>'},
      {type:'prose',title:'What candidates see',html:'<p>Not confirmed. The platform description mentions "objective, bias-free proficiency scores" but does not say whether candidates receive a report.</p>'},
      {type:'prose',title:'Sample report',html:'<p>A downloadable '+a('https://cdn.prod.website-files.com/6278a259cc3db4179e7a3a8e/69311ccb8be1cec2a45106e0_Sample%20report-iMocha.pdf','sample report PDF')+' exists on the website. The sample is for a technical assessment, not an AI readiness test, but shows the report format.</p>'},
      {type:'gallery',title:'Sample report screenshots',items:[
        {file:'site/report-cover.jpg',caption:'The Assessment Profile cover page showing candidate name, company, date of attempt and candidate ID.'},
        {file:'site/report-score-gauge.jpg',caption:'The score analysis page with a gauge chart showing four bands: Beginner (0–25%), Intermediate (26–50%), Experienced (51–75%) and Proficient (76–100%). The sample candidate scored 28% (Intermediate).'},
        {file:'site/report-section-scores.jpg',caption:'Section Score Analysis with a horizontal bar chart breaking down scores by section and percentage.'}]},
      {type:'prose',title:'AI interviewer: Tara',html:'<p>iMocha also offers Tara, an AI interviewer for asynchronous conversational interviews. For AI interviews, the employer receives full candidate transcripts with analysis of tone, clarity, pacing and behavioural cues.</p>'}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['A test specifically designed for non-technical roles and named by function (HR, marketing, operations).','Six topic areas from awareness through communication give a broad coverage model.','Skills inference from existing data (resumes, certificates) validated by assessment is a distinctive approach.','Strong enterprise credentials (Everest Group, IDC, SOC 2, ISO 27001).','AI-based proctoring with detailed violation logging.']},
        {title:'Questions to discuss',items:['No public sample questions makes it hard to judge depth and quality.','Is skills inference from resumes a useful complement to testing, or a distraction?','No candidate feedback confirmed. Should an AI readiness test give the participant a development path?','Pricing opacity: is quote-based pricing a barrier for smaller organisations?']}]}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['Gen AI Readiness Assessment for Non-Tech',EX+'/tests/gen-ai-readiness-assessment-for-non-tech-skills-test/'],
        ['AI Literacy Test',EX+'/tests/ai-literacy-test/'],
        ['Generative AI Assessment',EX+'/tests/generative-ai-assessment/'],
        ['Skills intelligence',EX+'/skills-intelligence/'],
        ['Skills assessment platform',EX+'/products/skills-assessment/'],
        ['Sample report PDF','https://cdn.prod.website-files.com/6278a259cc3db4179e7a3a8e/69311ccb8be1cec2a45106e0_Sample%20report-iMocha.pdf'],
        ['About page',EX+'/about-us/']]},
      {type:'prose',html:'<ul><li>No test taken. All information is from public pages and vendor descriptions.</li><li>The sample report PDF has not been reviewed; rendering it would add report screenshots.</li></ul>'}
    ]}
    ],
    zh:{
      product:'Gen AI Readiness Assessment for Non-Tech（非技术岗位生成式 AI 就绪度评估）和 AI Literacy Test（AI 素养测试）',
      summary:'一个技能智能平台，提供面向非技术岗位的 Gen AI 就绪度评估，涵盖 AI 认知、提示词工程（prompt engineering）、生产力技能和负责任 AI。',
      badges:[['Gen AI Readiness Assessment for Non-Tech：25 题，30 分钟'],['AI Literacy Test：10 题，20 分钟'],['我们尚未参加测试',true]],
      glance:[['供应商术语','Gen AI readiness（生成式 AI 就绪度）（非技术）；AI literacy（AI 素养）'],
        ['AI 专项内容','25 题就绪度测试加 10 题素养测试；六个主题领域'],
        ['动手使用 AI','描述了交互式提示词工程练习，但未确认（供应商声明）'],
        ['检查 AI 输出','描述了伦理 AI 决策模拟（供应商声明）'],
        ['给参与者的反馈','未确认；报告发送给雇主'],
        ['完成时间','就绪度测试 30 分钟，素养测试 20 分钟']],
      facts:[['25 + 10','两项 AI 测试的总题数'],['30 分钟','非技术岗位 Gen AI 就绪度测试'],['3,000+','技能测试库中的测试数量'],['6 个主题','AI 认知、素养、提示词工程、生产力、负责任 AI、沟通'],['报价','按需报价']],
      compare:{
        'Who it is for':'雇主评估候选人和现有员工；定位为技能智能平台',
        'Length':'非技术岗位 Gen AI 就绪度评估：25 题，30 分钟。AI 素养测试：10 题，20 分钟。',
        'What it measures':'AI 认知、AI 素养、提示词工程、AI 生产力技能、负责任 AI、AI 沟通',
        'Question formats':'情景题、实践练习、伦理 AI 决策模拟、AI 工具集成任务（供应商描述）',
        'AI-specific content':'专门针对商业分析师、项目经理、HR、市场营销、运营经理的非技术 AI 就绪度测试',
        'Hands-on AI task':'描述了交互式提示词工程练习；未确认是否提供实时 AI 工具',
        'Assessment report':'带筛选选项的详细结果、AI 驱动评分、监考仪表板及违规日志',
        'Feedback to participant':'未确认',
        'Monitoring':'基于 AI 的摄像头监控、标签切换、复制粘贴检测、人脸缺失检测、不活动标记',
        'Price':'按需报价；第三方估计从每月 $49 到每年 $5,000'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'产品简介',html:'<p>iMocha 是一个拥有 3,000 多项测试的技能智能平台。它为非技术岗位提供两项 AI 评估：25 题的 Gen AI Readiness Assessment for Non-Tech（非技术岗位生成式 AI 就绪度评估）和 10 题的 AI Literacy Test（AI 素养测试）。</p><p>除测试外，iMocha 将自身定位为"技能智能"层：从简历、证书和学习记录中推断员工能力，然后通过评估进行验证。</p>'},
        {type:'two',title:'观察',cols:[
          {title:'包含的内容',items:['专门面向特定岗位的非技术 AI 就绪度测试：商业分析师、项目经理、HR、市场营销、运营。','六个主题领域，从认知到负责任使用。','基于 AI 的监考，包括摄像头监控、标签切换和复制粘贴检测。','从简历和证书推断技能，通过评估验证。','获得 Everest Group 和 IDC MarketScape 认可。']},
          {title:'未包含的内容',items:['测试页面上没有公开的样题。','没有确认的候选人反馈机制。','不清楚测试期间是否提供实时 AI 工具。','AI 测试没有公开的信效度数据。','定价不透明，仅按需报价。']}]},
        {type:'figure',file:'site/ai-readiness-1.jpg',caption:'iMocha 的 Gen AI 就绪度评估落地页，将测试定位为面向商业分析师、项目经理、HR、市场营销和运营岗位。'},
        {type:'callout',html:'<b>证据。</b>来自 iMocha 网站和测试库页面的桌面研究。存在可下载的样本报告 PDF，但尚未渲染。未参加测试。'}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'kv',title:'概况',items:[
          ['成立时间','2015 年，印度浦那（在美国特拉华州注册）。'],
          ['创始人','Amit D. Mishra（CEO）、Sujit Karpe（CTO）。'],
          ['融资','2022 年 1 月完成 $14M A 轮融资，由 Eight Roads Ventures 领投；累计约 $14.6M。'],
          ['规模','250+ 名员工（供应商数据）。'],
          ['其他产品','3,000+ 技能测试、AI-LogicBox（非编程岗位的伪代码专利）、Tara AI 面试官、技能分类体系、劳动力分析。']]},
        {type:'kv',title:'商业模式',items:[
          ['购买者','企业 HR 和人才团队，用于招聘和内部技能评估。'],
          ['购买原因','大规模衡量和映射劳动力技能。声称能弥合推断技能与验证能力之间的差距。'],
          ['收费方式','按需报价。第三方估计从每月 $49 到每年 $5,000。'],
          ['AI 功能的位置','AI 测试是更大测试库的一部分；定价捆绑。']]},
        {type:'prose',title:'雇主信任的原因',html:'<ul><li>Everest Group PEAK Matrix 2026 主要竞争者和明星表现者。</li><li>IDC MarketScape 2025 主要参与者。</li><li>Brandon Hall 金奖 2026。</li><li>SOC 2 Type II、ISO 27001:2022、GDPR 认证。</li><li>客户包括 Deloitte、EY、L\'Oreal、Capgemini、PayPal、Fujitsu。</li></ul>'},
        {type:'timeline',title:'信任建立历程',items:[
          ['2015','以 Interview Mocha 名称在印度浦那成立。'],
          ['2022','Eight Roads Ventures 领投 $14M A 轮融资。'],
          ['2025','获得 IDC MarketScape 主要参与者认可。'],
          ['2026','推出非技术岗位 Gen AI 就绪度评估；获 Everest Group 明星表现者认可。']]},
        {type:'kv',title:'组织架构',items:[
          ['评估科学','未公开具名。测试在库中，但未公开科学团队负责人或 I/O 心理学家。'],
          ['产品与技术','Aditya Thakkur，产品管理负责人；Sujit Karpe，CTO。'],
          ['商务','Satish Kumar，首席业务官兼创始成员（EMEA）。企业销售模式。'],
          ['市场营销与品牌','Subhasis Ghosal，市场营销总监。定位为技能智能平台，而非单纯的评估供应商。']]},
        {type:'prose',title:'待解问题',html:'<ul><li>没有公开具名的 I/O 心理学家或科学团队负责人。</li><li>AI 评估没有公开的信效度数据。</li><li>第三方定价估计差异很大（$49/月至 $5,000/年）。</li><li>测试期间是否提供实时 AI 工具未确认。</li></ul>'},
        {type:'links',title:'公司来源',items:[
          ['关于页面',EX+'/about-us/'],
          ['领导团队',EX+'/leadership-and-advisory-board/'],
          ['技能智能',EX+'/skills-intelligence/']]}
      ]},
      {id:'platform',title:'平台',blocks:[
        {type:'table',title:'两项非技术 AI 测试',head:['测试','题数','时间','级别','目标岗位'],rows:[
          ['Gen AI Readiness Assessment for Non-Tech','25','30 分钟','中级','商业分析师、项目经理、市场营销专员、HR 专业人士、运营经理'],
          ['AI Literacy Test','10','20 分钟','初级到高级','AI 产品经理、数据分析师、商业分析师、创新策略师']],
          note:'来自 iMocha 测试库页面。'},
        {type:'table',title:'涵盖的主题（非技术测试）',head:['主题','涵盖内容'],rows:[
          ['AI 认知','了解 AI 是什么以及在工作中的应用场景。'],
          ['AI 素养','AI 工具的工作原理及其局限性。'],
          ['提示词工程','为 AI 工具编写有效的提示词。'],
          ['AI 生产力技能','利用 AI 提高工作效率。'],
          ['负责任 AI','伦理、偏见、隐私和适当使用。'],
          ['AI 沟通','向他人解释 AI 的决策和输出。']],
          note:'主题列于测试页面；无可见样题。'},
        {type:'prose',title:'候选人体验',html:'<p>测试在受监考的浏览器环境中进行，配备基于 AI 的摄像头监控、标签切换检测、复制粘贴跟踪和人脸缺失检测。支持 50 多种语言。供应商描述了情景题、实践练习和伦理 AI 决策模拟，但没有公开的实时演示。</p>'},
        {type:'figure',file:'site/gen-ai-readiness-test.jpg',caption:'非技术岗位 Gen AI 就绪度评估测试页面，显示六个主题领域和 30 分钟 25 题的格式。'},
        {type:'figure',file:'site/topics-assessed.jpg',caption:'测试页面列出评估的六个主题和筛查的四项特质：理解 AI 概念、编写提示词、伦理 AI 使用和将 AI 工具融入工作流程。'},
        {type:'prose',title:'技能智能层',html:'<p>除测试外，iMocha 从简历、证书和学习记录中推断员工能力，并通过评估验证。它使用 30,000 多个技能分类体系映射到岗位，集成 Workday、SAP SuccessFactors 和 Lightcast。</p>'},
        {type:'figure',file:'site/skills-assessment-1.jpg',caption:'iMocha 的技能评估平台界面，展示带筛选和分类导航的测试库。'},
        {type:'gallery',title:'候选人体验流程',items:[
          {file:'site/help-auth-page.jpg',caption:'候选人输入姓名、邮箱和访问密钥的认证页面。右侧显示浏览器兼容性和网速检查。'},
          {file:'site/help-system-check.jpg',caption:'测试开始前验证浏览器、麦克风和摄像头的系统兼容性检查。'},
          {file:'site/help-test-instructions.jpg',caption:'测试说明页面，显示测试组成、章节结构、题数和时间分配。图片监考规则列在下方。'},
          {file:'site/help-proctoring.jpg',caption:'监考说明：面部必须可见，不允许协助，不能切换标签或浏览器，评估期间不能使用手机。'},
          {file:'site/help-question-interface.jpg',caption:'答题界面，显示题目区域、导航面板、计时器和章节进度。候选人可以标记题目以便回顾。'},
          {file:'site/help-finish-test.jpg',caption:'测试完成页面，附有反馈表，候选人可以在提交前评价体验。'}]}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'prose',title:'无公开样题',html:'<p>Gen AI 就绪度测试和 AI 素养测试页面均未显示实际样题。页面列出了主题和"常见面试问题"（如"你会如何向没有技术背景的人解释 AI？"），但这些是面试提示，不是测试题目。</p>'},
        {type:'table',title:'描述的题型',head:['题型','描述'],rows:[
          ['情景题','需要做出 AI 决策的真实工作场景。'],
          ['实践练习','交互式提示词工程练习（供应商声明）。'],
          ['伦理 AI 模拟','涉及 AI 伦理的决策场景。'],
          ['AI 工具集成任务','需要在工作流程中使用 AI 工具的任务（供应商声明）。']],
          note:'这些题型来自供应商描述；没有账号无法看到实际题目。'},
        {type:'callout',html:'亲自参加 Gen AI 就绪度评估将揭示实际的题型和内容。'}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'prose',title:'雇主看到的内容',html:'<ul><li><b>详细结果</b>，带筛选选项用于排序、比较和分析。</li><li><b>AI 驱动评分</b>和洞察。</li><li><b>监考仪表板：</b>总违规次数、捕获的图像、视频回放、人脸违规检测。</li><li><b>技能置信度评分</b>，显示在技能智能组件中。</li><li><b>违规日志</b>，带时间戳用于审计追踪。</li></ul>'},
        {type:'prose',title:'候选人看到的内容',html:'<p>未确认。平台描述提到"客观、无偏见的能力评分"，但未说明候选人是否会收到报告。</p>'},
        {type:'prose',title:'样本报告',html:'<p>网站上有可下载的<a href="https://cdn.prod.website-files.com/6278a259cc3db4179e7a3a8e/69311ccb8be1cec2a45106e0_Sample%20report-iMocha.pdf" target="_blank" rel="noopener">样本报告 PDF</a>。样本是针对技术评估的，不是 AI 就绪度测试，但展示了报告格式。</p>'},
        {type:'gallery',title:'样本报告截图',items:[
          {file:'site/report-cover.jpg',caption:'评估概况封面页，显示候选人姓名、公司、测试日期和候选人 ID。'},
          {file:'site/report-score-gauge.jpg',caption:'分数分析页面，仪表盘图表显示四个等级：初学者（0–25%）、中级（26–50%）、有经验（51–75%）和精通（76–100%）。样本候选人得分 28%（中级）。'},
          {file:'site/report-section-scores.jpg',caption:'章节得分分析，水平条形图按章节和百分比细分得分。'}]},
        {type:'prose',title:'AI 面试官：Tara',html:'<p>iMocha 还提供 Tara，一个用于异步对话面试的 AI 面试官。对于 AI 面试，雇主可获得完整的候选人记录，包括语调、清晰度、节奏和行为线索的分析。</p>'}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队权衡',cols:[
          {title:'此处看到的思路',items:['专门为非技术岗位设计的测试，按职能命名（HR、市场营销、运营）。','从认知到沟通的六个主题领域，提供了广泛的覆盖模型。','从现有数据（简历、证书）推断技能并通过评估验证是一种独特方法。','强大的企业资质（Everest Group、IDC、SOC 2、ISO 27001）。','基于 AI 的监考，配有详细的违规日志。']},
          {title:'待讨论的问题',items:['没有公开样题，难以判断深度和质量。','从简历推断技能是测试的有益补充，还是分散注意力？','没有确认的候选人反馈。AI 就绪度测试是否应为参与者提供发展路径？','定价不透明：按需报价对中小型组织是否构成障碍？']}]}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['非技术岗位 Gen AI 就绪度评估',EX+'/tests/gen-ai-readiness-assessment-for-non-tech-skills-test/'],
          ['AI 素养测试',EX+'/tests/ai-literacy-test/'],
          ['生成式 AI 评估',EX+'/tests/generative-ai-assessment/'],
          ['技能智能',EX+'/skills-intelligence/'],
          ['技能评估平台',EX+'/products/skills-assessment/'],
          ['样本报告 PDF','https://cdn.prod.website-files.com/6278a259cc3db4179e7a3a8e/69311ccb8be1cec2a45106e0_Sample%20report-iMocha.pdf'],
          ['关于页面',EX+'/about-us/']]},
        {type:'prose',html:'<ul><li>未参加测试。所有信息来自公开页面和供应商描述。</li><li>样本报告 PDF 尚未审查；渲染后将添加报告截图。</li></ul>'}
      ]}
      ]
    }
  };
})();
