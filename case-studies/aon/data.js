(function(){
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};
  var ul=function(x){return '<ul>'+x.map(function(i){return '<li>'+i+'</li>'}).join('')+'</ul>'};
  var q=function(n,label){return {file:'trial/q'+(n<10?'0'+n:n)+'.jpg',label:'Q'+n+': '+label}};

  window.CASES.aon={
    slug:'aon', name:'Aon', product:'AI Readiness and Potential (trial)',
    order:2, category:'AI literacy', evidence:'First-hand',
    badges:[['Both parts taken by us on Aon\'s trial link'],['Product described by Aon as in development',true],['Report from our own run included']],
    summary:'Two untimed parts: 50 pairs of statements on willingness to learn, then 50 questions on AI knowledge, judgement and experience.',
    glance:[["Vendor's term","AI readiness; the trial is named AI Literacy Assessment Suite"],
      ["AI-specific content","50 questions: AI knowledge, workplace scenarios and self-ratings"],
      ["Hands-on AI use","None: no AI tool is used in either part"],
      ["Checking AI output","Asked about in scenarios and self-ratings; not performed"],
      ["Feedback to participant","Six-page report: a five-step level per AI area, plus learning resources"],
      ["Time to complete","About 38 minutes stated (13 plus 25); untimed"]],
    facts:[['50','statement pairs on learning style'],['50','AI questions'],['13 + 25 min','times stated on the trial'],['5','AI knowledge areas'],['0','tasks using an AI tool']],
    compare:{
      'Who it is for':'Employers checking the AI readiness of candidates and current staff',
      'Length':'About 38 minutes stated on the trial: 13 for behaviour, 25 for AI. Neither part is timed',
      'What it measures':'Learning agility, growth mindset and agile mindset; plus knowledge of AI in five areas',
      'Question formats':'Pairs of statements on a six-step agreement scale; multiple-choice knowledge questions, workplace scenarios and self-ratings',
      'AI-specific content':'Conceptual understanding, practical application, critical thinking and ethics, data literacy, communication and collaboration',
      'Hands-on AI task':'None',
      'Assessment report':'Six-page AI Readiness Feedback Report for the participant; group report by business unit (flyer)',
      'Feedback to participant':'Yes: written feedback on six learning behaviours, a five-step level for five AI areas, and learning resources',
      'Monitoring':'None on the trial; optional remote monitoring on Aon\'s platform',
      'Price':'Not published'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>Aon\'s flyer says it is "developing a solution" to show how ready a workforce is for AI. It joins a short version of Aon\'s personality questionnaire (ADEPT-15) to a new AI knowledge test. The trial we took calls the pair the "AI Literacy Assessment Suite"; Aon also uses "AI Readiness Assessment". There is no public product page yet.</p>'},
      {type:'callout',html:'<b>Taken by us in November 2026.</b> Both parts were completed on Aon\'s trial link. Answers were entered to move through the screens, so any scores in the resulting report do not describe a real person.'},
      {type:'figure',file:'flyer/model.jpg',caption:'Aon\'s model: behaviour (interest and desire to use AI) plus knowledge and awareness (understanding of AI). From Aon\'s flyer.'},
      {type:'table',title:'The two parts',head:['Part','What it measures','What we saw','Time'],rows:[
        ['Learning Agility (behaviour)','How a person approaches learning and applying new skills such as AI','50 pairs of statements over 10 pages, from a shortened ADEPT-15. None mention AI','13 min stated; untimed'],
        ['AI Awareness Assessment','Ability to understand, use and critically evaluate AI','50 questions: knowledge, workplace scenarios and self-ratings','25 min stated; untimed']]},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['A behaviour part and an AI part, reported together.','Three kinds of AI question: knowledge, workplace scenarios and self-ratings.','Three untimed practice questions before the scored ones.','A report for the individual with learning resources.','A group report that compares business units (flyer).']},
        {title:'What it does not include',items:['No task that uses an AI tool; confirmed on the trial.','No score or feedback on screen at the end; results come only in the report.','No timer, camera or identity check on the trial.','No published validity evidence for the AI test.','No public price or launch date.']}]}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[['Founded','The assessment business began as cut-e, founded in Hamburg in 2002; Aon bought it in May 2017.'],['Owner','Aon plc, Dublin: 2025 revenue $17.2bn, about 60,000 staff, 120+ countries.'],['Where it sits','In Aon\'s Human Capital business, under Talent Solutions.'],['Scale','30 million+ assessments a year in 90 countries and 40+ languages (vendor figures).'],['What else it sells','Personality, ability and situational tests for hiring and development; its flagship personality tool is ADEPT-15.']]},
      {type:'kv',title:'Business model',items:[['Who buys','Large employers, for hiring and for developing current staff. Buyers are heads of HR, talent and learning.'],['Why they buy','Lower cost of pre-selection, fewer interviews and faster hiring (vendor claims). For AI: to see who is ready and where to target training.'],['How it charges','Not published for the AI solution. In Norway, Aon sells prepaid units per candidate (minimum 25) on a 12-month licence; amounts are not public.'],['How it sells','Through Aon\'s regional assessment heads and consultants, plus resellers and paid certification courses for users.']]},
      {type:'prose',title:'Why employers trust it',html:ul(['The Aon name and its consulting relationships with large employers.','ADEPT-15 won the 2016 M. Scott Myers Award from the Society for Industrial and Organizational Psychology, and is reviewed in the Buros Mental Measurements Yearbook.','ISO 27001 security certification; certified by DNV in Norway (2023).','"500+ colleagues with assessment expertise" (vendor statement). Named customers include easyJet, Deloitte and Siemens.','One counterpoint: in May 2024 the ACLU filed a complaint with the US Federal Trade Commission about "bias-free" marketing of ADEPT-15. The outcome was not found.'])},
      {type:'timeline',title:'How that trust was built',items:[['2002','cut-e founded in Hamburg as an online assessment company.'],['2016','ADEPT-15 team wins a professional award for applied research.'],['2017','Aon acquires cut-e (250+ staff, 12 million assessments a year at the time).'],['2018','ISO 27001 certification renewed.'],['2025','Aon article (July) describes new AI literacy assessments.'],['2026','AI readiness assessment offered as a trial suite; no formal launch announcement found.']]},
      {type:'kv',title:'How it is organised',items:[['Assessment science','Business psychologists inside Aon\'s assessment practice. ADEPT-15 was authored by Aon psychologists (Boyce, Caputo, Conway, Capman).'],['Product','Marius Grindeman, Head of Product Strategy, Assessment Solutions, EMEA.'],['Commercial','Regional heads of assessment: John McLaughlin (EMEA, also Chief Commercial Officer), Melissa Champine (North America), Charlotte Schaller (UK).'],['Marketing and brand','Thought-leadership articles, the "On Aon" podcast, annual studies such as the 2026 Human Capital Trends Study, webinars and conferences.'],['Who leads marketing','Not found for the assessment business.']]},
      {type:'prose',title:'Open questions',html:ul(['Is the AI solution released, in pilot or still in development? Aon\'s flyer says "developing".','Aon uses several names for it: AI Readiness, AI Literacy and Fluency, AI Awareness, AI Literacy Assessment Suite.','No validity evidence or technical manual is public for the AI knowledge test.'])},
      {type:'links',title:'Company sources',items:[['Aon acquires cut-e (2017)','https://www.consultancy.uk/news/13493/aon-acquires-psychometric-and-advisory-firm-cut-e'],['Aon 2025 annual report','https://www.sec.gov/Archives/edgar/data/315293/000162828026008116/aon-20251231.htm'],['Aon talent assessment products','https://www.aon.com/en/capabilities/talent-and-rewards/talent-assessment-products-and-tools'],['ADEPT-15 review (Buros)','https://marketplace.unl.edu/buros/test-reviews/alphabetical-list/adaptive-employee-personality-test.html'],['Pricing model, Aon Norway','https://aonassessment.deskpro.com/en-US/kb/articles/var-prismodell'],['ACLU complaint (2024)','https://www.aclu.org/press-releases/aclu-files-ftc-complaint-against-major-hiring-technology-vendor-for-deceptively-marketing-online-hiring-tests-as-bias-free']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'steps',title:'What the participant sees',intro:'Screens from our own run of the trial.',items:[
        {file:'trial/la-instructions.jpg',title:'Part 1 instructions',text:'Four short rules: work behaviour is assessed, pick the statement you agree with more, take as much time as you need, avoid interruptions.'},
        {file:'trial/la-tutorial.jpg',title:'Tutorial and practice pair',text:'An animation shows how to pick a point on the scale between two statements. One practice pair follows before the questionnaire starts.'},
        {file:'trial/ai-intro.jpg',title:'Part 2 introduction',text:'Says the test asks about knowledge of and experience with AI, and offers practice questions that do not count.'},
        {file:'trial/ai-rules.jpg',title:'Rules before the scored questions',text:'50 questions, untimed, "most people finish in less than 30 minutes". Once you move on you cannot go back.'},
        {file:'trial/ai-complete.jpg',title:'End screen',text:'Confirms the responses are saved. No score or feedback is shown on screen.'}]},
      {type:'prose',title:'How the trial runs',html:ul(['The link in Aon\'s flyer opens a privacy notice, an "About You" form and optional background questions. We completed these; they are not shown here.','An "Activity Hub" lists the two parts with stated times: Learning Agility 13 minutes, AI Awareness Assessment 25 minutes. The second part unlocks after the first.','One question per screen in the AI part, five pairs per page in the behaviour part, each with a progress counter.','No timer, camera or identity check on the trial.','After both parts a short optional feedback survey appears, and the report becomes available under "Reports".','On Aon\'s platform generally: 40+ languages, optional remote monitoring, and adjustments such as extra time arranged through the employer.'])}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'prose',title:'Part 1: Learning Agility (behaviour)',html:'<p>Ten pages of five statement pairs, 50 pairs in all. For each pair the person picks one of six points, from "strongly agree" with the left statement to "strongly agree" with the right. The statements are about work habits: finishing tasks, trying new ways of working, curiosity, reacting to setbacks and career ambition. None mention AI.</p>'},
      {type:'figure',file:'trial/la-pairs.jpg',caption:'First page of the behaviour questionnaire, before any answer is chosen.'},
      {type:'table',title:'The three behaviours',intro:'Definitions from Aon\'s group report preview.',note:'The participant report uses six different behaviour names; see the Assessment report tab.',head:['Behaviour','Meaning'],rows:[
        ['Learning agility','How willing a person is to learn and adapt to new ideas and technologies'],
        ['Growth mindset','Belief in improving one\'s skills through effort and learning'],
        ['Agile mindset','Readiness to embrace change and respond quickly to new developments']]},
      {type:'table',title:'Part 2: AI Awareness Assessment',intro:'50 questions in a mixed order. The counts are our own tally from one run; Aon does not publish them.',head:['Kind','Count','Format','Topics, in our words'],rows:[
        ['AI knowledge','18','One best answer from five','What AI is, kinds of machine learning, biased data, improving a prompt, ethical concerns'],
        ['Workplace scenarios','12','Most reasonable action from four','Next step after an AI first draft, using customer data without consent, an AI system that shows bias'],
        ['Self-ratings','20','Five-point scales','How often you use AI and check its output, confidence writing prompts, views on ethics']]},
      {type:'steps',title:'The three practice questions',intro:'Shown before the scored questions, one of each kind.',items:[
        {file:'trial/example-1.jpg',title:'Knowledge',text:'A definition-style question with five options.'},
        {file:'trial/example-2.jpg',title:'Self-rating',text:'How often the person has used AI at work, on a five-point scale.'},
        {file:'trial/example-3.jpg',title:'Workplace scenario',text:'Asked to evaluate a new AI scheduling tool: what is the most reasonable first step? Four options.'}]},
      {type:'gallery',variant:'wide',title:'Knowledge questions',limit:3,items:[q(15,'Improving an incomplete AI answer'),q(19,'Giving an AI tool context'),q(4,'Ethical risk of personalised recommendations'),q(5,'What AI is'),q(10,'How AI helps with learning'),q(16,'Reinforcement learning'),q(18,'Algorithmic transparency'),q(21,'Biased training data'),q(23,'What makes predictions accurate'),q(24,'AI built for one task'),q(25,'What AI cannot do for productivity'),q(35,'Supervised learning'),q(38,'Machine learning versus fixed rules'),q(39,'Natural language processing'),q(44,'AI in decision-making'),q(46,'Benefit of AI translation'),q(47,'Training and test data'),q(49,'Concern with facial recognition')]},
      {type:'gallery',variant:'wide',title:'Workplace scenarios',limit:3,items:[q(1,'Next step after an AI first draft'),q(20,'Collecting customer data without consent'),q(43,'Relying only on AI for strategy'),q(6,'Judging the value of an AI writing tool'),q(9,'Cutting routine communication work'),q(14,'An AI system shows bias'),q(22,'Faster customer service'),q(27,'Version confusion in a shared document'),q(28,'What to ask before training on customer data'),q(37,'Fairness in training data'),q(40,'Falling team morale'),q(41,'An AI model underperforms')]},
      {type:'gallery',variant:'wide',title:'Self-ratings',limit:3,items:[q(7,'How often AI output is reviewed'),q(42,'Confidence writing prompts'),q(31,'Considering ethics in projects'),q(2,'Use of AI in daily life'),q(3,'Confidence explaining AI concepts'),q(8,'Working with others on AI tasks'),q(11,'Enjoyment of learning new AI tools'),q(12,'View on AI in decisions'),q(13,'Confidence explaining data accuracy'),q(17,'AI learning activities in the past year'),q(26,'Time per day using AI'),q(29,'How often AI data is checked'),q(30,'Keeping up with AI news'),q(32,'Spotting tasks AI could improve'),q(33,'Reading charts in AI reports'),q(34,'Comfort judging data quality'),q(36,'AI projects in the past year'),q(45,'Familiarity with AI concepts'),q(48,'AI use in current or past roles'),q(50,'AI use in a typical week')]},
      {type:'chips',title:'The five knowledge areas',note:'From Aon\'s flyer. The test does not show which area a question belongs to.',items:[['Conceptual understanding of AI'],['Practical application of AI'],['Critical thinking and ethics'],['Data literacy'],['Communication and collaboration']]},
      {type:'callout',html:'<b>Seen in the trial.</b> Some knowledge questions use terms such as supervised learning, reinforcement learning, and training and test data. No question asks the person to write a prompt or use an AI tool.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'callout',html:'<b>From our own run.</b> Answers were entered to move through the screens, so the levels shown do not describe a real person. The participant name is removed.'},
      {type:'table',title:'AI Readiness Feedback Report',intro:'A PDF of a cover and six pages. It unlocks on the hub once both parts are complete; nothing is shown on screen before that.',head:['Section','What it shows'],rows:[
        ['Introduction','Explains the two parts and says the report is based only on the person\'s own responses'],
        ['Learning Agility','An overall statement, then six behaviours in words only: Flexibility, Conceptual, Mastery, Ambition, Positivity and Awareness. Each has one tip'],
        ['AI Awareness, overall','A level on a five-step bar (ours showed 5, "High") and a sentence about the share of questions answered correctly'],
        ['AI Awareness, five areas','The same five-step bar for each area, one sentence, and three learning resources such as talks, courses, books and podcasts'],
        ['Conclusion','Four general learning habits, such as trying AI tools directly and sharing what you learn with colleagues']]},
      {type:'figure',file:'report/p4.jpg',caption:'AI Awareness: the overall level and the first two areas, each with three learning resources. From our own run.'},
      {type:'gallery',variant:'doc',title:'The other pages',limit:4,items:[
        {file:'report/p2.jpg',label:'Learning Agility: overall and four behaviours'},
        {file:'report/p5.jpg',label:'AI Awareness: three more areas'},
        {file:'report/p6.jpg',label:'Conclusion'},
        {file:'report/p1.jpg',label:'Introduction'},
        {file:'report/p3.jpg',label:'Learning Agility: two more behaviours'},
        {file:'report/cover.jpg',label:'Cover (name removed)'}]},
      {type:'prose',title:'What we noticed in the report',html:ul(['Learning Agility is reported in words only. AI Awareness uses a five-step level. There are no percentages or raw scores.','No single "AI readiness" score combines the two parts.','The six behaviours named differ from the three in Aon\'s flyer.','The report says the AI level reflects questions "answered correctly". It does not say how the 20 self-rating questions count.','All learning resources are from outside Aon: talks, online courses, a book, podcasts and articles.','Our run showed level 5 in every area, so the wording for lower levels was not seen.'])},
      {type:'figure',title:'Group report',file:'flyer/aggregate-report.jpg',caption:'Preview from Aon\'s flyer: average percentage of correct answers in each knowledge area, the same split by business unit, and how behaviour scores are spread across people.'},
      {type:'prose',title:'Related public statements',html:ul(['Aon Pacific says its AI Readiness Assessment "groups a workforce by how ready people actually are". Among its own Australian staff, 19% came out as "AI Champions".','Aon\'s learning arm lists the deliverables as an assessment, workforce segmentation, a readiness dashboard and executive insights.','On Aon\'s platform generally, results go to the employer, which is expected to pass a feedback report to the individual.'])},
      {type:'callout',html:'<b>Not found.</b> The names of the four lower levels, how self-ratings count towards the level, and a real group report.'}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['Pairing "willingness to learn" with "what you know about AI" in under 40 minutes.','Mixing knowledge, scenarios and self-ratings in one 50-question test.','Scenario questions about first steps and judgement at work.','Practice questions of each kind before the scored ones.','Three outside learning resources for each AI area in the participant report.','A group report that compares business units.']},
        {title:'Questions to discuss',items:['Is a knowledge test enough, or should people also show they can use a tool?','Self-ratings are 20 of the 50 AI questions: how should self-reported use and confidence count?','How much machine-learning vocabulary belongs in a test for non-technical staff?','Should behaviour and knowledge be one score or two?','Which term fits this product best: readiness, fluency or literacy?']}]}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['Aon trial: AI Literacy Assessment Suite','https://maptq.com/homehub/','taken by us in November 2026; needs the link in Aon\'s flyer; all screens and our report PDF are in case-studies/aon'],
        ['Aon flyer: AI Readiness Solution overview (in case-studies/aon)','https://www.aon.com/en/capabilities/talent-and-rewards/talent-assessment-products-and-tools','two pages, received from Aon'],
        ['Aon: AI and workforce skills (July 2025)','https://www.aon.com/en/insights/articles/ai-and-workforce-skills-who-should-act-and-why-now'],
        ['Aon Pacific: from change fatigue to change capability','https://aoninsights.com.au/from-change-fatigue-to-change-capability/'],
        ['Aon Learning Center: AI Workforce Academy','https://www.aonlearningcenter.com/bespoke-solutions/ai-workforce-academy'],
        ['Aon: prepare for your online assessment','https://www.aon.com/en/capabilities/talent-and-rewards/prepare-for-your-online-assessment'],
        ['ADEPT-15 candidate video (1:36)','https://players.brightcove.net/1509269527/default_default/index.html?videoId=6330365378112'],
        ['ADEPT-15 overview, Aon UK','https://www.aon.com/unitedkingdom/trp/talent-tools/adept'],
        ['2026 Human Capital Trends Study','https://aon.mediaroom.com/2026-04-28-Nearly-90-percent-of-companies-believe-people-will-determine-AI-success,-but-far-fewer-are-investing-in-related-people-strategies,-Inaugural-Aon-Study-Finds']]},
      {type:'prose',html:ul(['No public Aon page, video or YouTube demo shows the AI assessment itself; the flyer and our trial run are the evidence.','The names "AI Literacy Report" and the five areas come from the flyer. Question counts by kind are our own tally from one run.'])}
    ]}
    ],
    zh:{
      product:'AI Readiness and Potential（AI 就绪度与潜力，试用版）',
      summary:'两个不计时部分：50 对关于学习意愿的陈述，以及 50 道关于 AI 知识、判断和经验的问题。',
      badges:[['我们通过 Aon 的试用链接完成了两个部分'],['Aon 将该产品描述为开发中',true],['包含我们自己运行后获得的报告']],
      glance:[['供应商术语','AI readiness（AI 就绪度）；试用版名为 AI Literacy Assessment Suite'],
        ['AI 专项内容','50 道题：AI 知识、职场情境和自评'],
        ['动手使用 AI','无：两个部分均未使用 AI 工具'],
        ['检验 AI 输出','在情境题和自评中有提问，但无实操'],
        ['参与者反馈','六页报告：每个 AI 领域的五级水平，附学习资源'],
        ['完成时间','标注约 38 分钟（13 + 25）；不限时']],
      facts:[['50','对关于学习方式的陈述'],['50','道 AI 题目'],['13 + 25 分钟','试用版标注时间'],['5','个 AI 知识领域'],['0','道使用 AI 工具的任务']],
      compare:{
        'Who it is for':'雇主检测候选人和在职员工的 AI 就绪度',
        'Length':'试用版标注约 38 分钟：行为部分 13 分钟，AI 部分 25 分钟。两部分均不限时',
        'What it measures':'学习敏捷度、成长型思维和敏捷型思维；以及五个领域的 AI 知识',
        'Question formats':'六级同意量表的陈述对；多选知识题、职场情境题和自评',
        'AI-specific content':'AI 概念理解、实际应用、批判性思维与伦理、数据素养、沟通与协作',
        'Hands-on AI task':'无',
        'Assessment report':'六页 AI Readiness Feedback Report 给参与者；按业务单元的分组报告（宣传页）',
        'Feedback to participant':'有：六项学习行为的文字反馈、五个 AI 领域的五级水平评估以及学习资源',
        'Monitoring':'试用版无监控；Aon 平台可选远程监控',
        'Price':'未公布'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'产品简介',html:'<p>Aon 的宣传页称其正在"开发一套解决方案"，以展示员工对 AI 的就绪程度。它将 Aon 性格问卷（ADEPT-15）的简版与一项新的 AI 知识测试结合。我们参加的试用版称其为"AI Literacy Assessment Suite"；Aon 还使用"AI Readiness Assessment"这一名称。目前没有公开的产品页面。</p>'},
        {type:'callout',html:'<b>我们于 2026 年 11 月完成。</b>两个部分均通过 Aon 的试用链接完成。答案仅为推进界面而输入，因此报告中的分数不代表真实人员。'},
        {type:'figure',file:'flyer/model.jpg',caption:'Aon 的模型：行为（使用 AI 的兴趣和意愿）加上知识与意识（对 AI 的理解）。来自 Aon 的宣传页。'},
        {type:'table',title:'两个部分',head:['部分','测量内容','我们看到的','时间'],rows:[
          ['Learning Agility（学习敏捷度，行为部分）','评估一个人如何对待学习和应用 AI 等新技能','10 页共 50 对陈述，来自 ADEPT-15 简版。均未提及 AI','标注 13 分钟；不限时'],
          ['AI Awareness Assessment（AI 意识评估）','理解、使用和批判性评估 AI 的能力','50 道题：知识题、职场情境题和自评','标注 25 分钟；不限时']]},
        {type:'two',title:'观察',cols:[
          {title:'包含的内容',items:['行为部分和 AI 部分，合并报告。','三种 AI 题型：知识题、职场情境题和自评。','评分题前有三道不计分的练习题。','为个人提供附带学习资源的报告。','可比较业务单元的分组报告（宣传页）。']},
          {title:'未包含的内容',items:['没有使用 AI 工具的任务；已在试用中确认。','结束时屏幕上不显示分数或反馈；结果仅在报告中呈现。','试用版无计时器、摄像头或身份验证。','AI 测试无已发布的效度证据。','无公开价格或发布日期。']}]}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'kv',title:'概况',items:[['成立','评估业务始于 cut-e，2002 年在汉堡创立；Aon 于 2017 年 5 月收购。'],['所有者','Aon plc，总部都柏林：2025 年营收 172 亿美元，约 60,000 名员工，覆盖 120 多个国家。'],['所属部门','Aon 人力资本业务部，Talent Solutions 下。'],['规模','每年在 90 个国家以 40 多种语言完成 3000 万次以上评估（供应商数据）。'],['其他产品','用于招聘和发展的性格、能力和情境测试；旗舰性格工具为 ADEPT-15。']]},
        {type:'kv',title:'商业模式',items:[['购买者','大型雇主，用于招聘和培养在职员工。买家为人力资源、人才和学习负责人。'],['购买原因','降低预筛选成本、减少面试次数、加快招聘速度（供应商声称）。AI 方面：了解员工就绪度和培训重点。'],['收费方式','AI 解决方案价格未公布。在挪威，Aon 按候选人预付费单位销售（最少 25 个），12 个月许可证；金额未公开。'],['销售方式','通过 Aon 的区域评估负责人和顾问，以及经销商和用户付费认证课程。']]},
        {type:'prose',title:'雇主信任的原因',html:'<ul><li>Aon 的品牌和与大型雇主的咨询关系。</li><li>ADEPT-15 获得 2016 年工业与组织心理学学会 M. Scott Myers 奖，并在 Buros Mental Measurements Yearbook 中有评论。</li><li>ISO 27001 安全认证；2023 年在挪威获 DNV 认证。</li><li>"500 多位评估专家同事"（供应商声明）。客户包括 easyJet、Deloitte 和 Siemens。</li><li>一个反面事例：2024 年 5 月，ACLU 就 ADEPT-15 的"无偏见"营销向美国联邦贸易委员会提出投诉，结果未查到。</li></ul>'},
        {type:'timeline',title:'信任建立历程',items:[['2002','cut-e 在汉堡成立，定位为在线评估公司。'],['2016','ADEPT-15 团队获得应用研究专业奖项。'],['2017','Aon 收购 cut-e（当时 250 多名员工，每年 1200 万次评估）。'],['2018','ISO 27001 认证续期。'],['2025','Aon 文章（7 月）介绍新的 AI 素养评估。'],['2026','AI 就绪度评估作为试用套件提供；未发现正式发布公告。']]},
        {type:'kv',title:'组织架构',items:[['评估科学','Aon 评估实践部门的商业心理学家。ADEPT-15 由 Aon 心理学家（Boyce、Caputo、Conway、Capman）开发。'],['产品','Marius Grindeman，EMEA 评估解决方案产品战略负责人。'],['商务','区域评估负责人：John McLaughlin（EMEA，兼首席商务官）、Melissa Champine（北美）、Charlotte Schaller（英国）。'],['营销与品牌','思想领导力文章、"On Aon"播客、年度研究如 2026 Human Capital Trends Study、网络研讨会和会议。'],['营销负责人','评估业务的营销负责人未查到。']]},
        {type:'prose',title:'待解问题',html:'<ul><li>AI 解决方案是已发布、试点中还是仍在开发？Aon 的宣传页称"正在开发"。</li><li>Aon 对此使用多个名称：AI Readiness、AI Literacy and Fluency、AI Awareness、AI Literacy Assessment Suite。</li><li>AI 知识测试无已发布的效度证据或技术手册。</li></ul>'},
        {type:'links',title:'公司来源',items:[['Aon 收购 cut-e（2017）','https://www.consultancy.uk/news/13493/aon-acquires-psychometric-and-advisory-firm-cut-e'],['Aon 2025 年度报告','https://www.sec.gov/Archives/edgar/data/315293/000162828026008116/aon-20251231.htm'],['Aon 人才评估产品','https://www.aon.com/en/capabilities/talent-and-rewards/talent-assessment-products-and-tools'],['ADEPT-15 评论（Buros）','https://marketplace.unl.edu/buros/test-reviews/alphabetical-list/adaptive-employee-personality-test.html'],['定价模式，Aon 挪威','https://aonassessment.deskpro.com/en-US/kb/articles/var-prismodell'],['ACLU 投诉（2024）','https://www.aclu.org/press-releases/aclu-files-ftc-complaint-against-major-hiring-technology-vendor-for-deceptively-marketing-online-hiring-tests-as-bias-free']]}
      ]},
      {id:'platform',title:'平台',blocks:[
        {type:'steps',title:'参与者看到的界面',intro:'来自我们试用的截图。',items:[
          {file:'trial/la-instructions.jpg',title:'第一部分说明',text:'四条简短规则：评估工作行为，选择更认同的陈述，时间不限，避免中断。'},
          {file:'trial/la-tutorial.jpg',title:'教程和练习对',text:'动画演示如何在两个陈述之间选择一个点。正式开始前有一道练习。'},
          {file:'trial/ai-intro.jpg',title:'第二部分介绍',text:'说明测试询问 AI 的知识和经验，并提供不计分的练习题。'},
          {file:'trial/ai-rules.jpg',title:'评分题前的规则',text:'50 道题，不限时，"大多数人在 30 分钟内完成"。答过后不能返回。'},
          {file:'trial/ai-complete.jpg',title:'结束界面',text:'确认答案已保存。屏幕上不显示分数或反馈。'}]},
        {type:'prose',title:'试用流程',html:'<ul><li>Aon 宣传页中的链接打开后依次是隐私声明、"关于您"表单和可选的背景问题。我们已填写；此处不展示。</li><li>"Activity Hub"列出两个部分及标注时间：Learning Agility 13 分钟，AI Awareness Assessment 25 分钟。完成第一部分后第二部分解锁。</li><li>AI 部分每屏一题，行为部分每页五对陈述，均有进度计数器。</li><li>试用版无计时器、摄像头或身份验证。</li><li>完成两部分后出现简短的可选反馈调查，报告在"Reports"中可用。</li><li>Aon 平台一般支持 40 多种语言、可选远程监控，以及雇主安排的额外时间等调整。</li></ul>'}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'prose',title:'第一部分：Learning Agility（学习敏捷度，行为）',html:'<p>十页各五对陈述，共 50 对。每对陈述中选择六个点之一，从"强烈同意"左侧陈述到"强烈同意"右侧陈述。陈述涉及工作习惯：完成任务、尝试新方法、好奇心、应对挫折和职业抱负。均未提及 AI。</p>'},
        {type:'figure',file:'trial/la-pairs.jpg',caption:'行为问卷第一页，尚未选择答案。'},
        {type:'table',title:'三种行为',intro:'定义来自 Aon 的分组报告预览。',note:'参与者报告使用六个不同的行为名称；见评估报告标签页。',head:['行为','含义'],rows:[
          ['Learning agility（学习敏捷度）','一个人学习和适应新理念和新技术的意愿'],
          ['Growth mindset（成长型思维）','相信通过努力和学习可以提升自己的技能'],
          ['Agile mindset（敏捷型思维）','愿意拥抱变化并快速应对新发展']]},
        {type:'table',title:'第二部分：AI Awareness Assessment（AI 意识评估）',intro:'50 道题混合排列。题数为我们根据一次测试的统计；Aon 未公布。',head:['类型','数量','形式','主题（我们的总结）'],rows:[
          ['AI 知识','18','五选一最佳答案','什么是 AI、机器学习类型、数据偏差、改进提示词、伦理问题'],
          ['职场情境','12','四选一最合理行动','AI 初稿后的下一步、未经同意使用客户数据、AI 系统出现偏差'],
          ['自评','20','五级量表','使用 AI 和检查其输出的频率、编写提示词的信心、对伦理的看法']]},
        {type:'steps',title:'三道练习题',intro:'在评分题前展示，每种类型各一道。',items:[
          {file:'trial/example-1.jpg',title:'知识题',text:'一道定义类问题，五个选项。'},
          {file:'trial/example-2.jpg',title:'自评',text:'该人在工作中使用 AI 的频率，五级量表。'},
          {file:'trial/example-3.jpg',title:'职场情境',text:'要求评估一个新的 AI 排程工具：最合理的第一步是什么？四个选项。'}]},
        {type:'gallery',variant:'wide',title:'知识题',limit:3,items:[q(15,'改进 AI 不完整的回答'),q(19,'为 AI 工具提供上下文'),q(4,'个性化推荐的伦理风险'),q(5,'什么是 AI'),q(10,'AI 如何辅助学习'),q(16,'强化学习'),q(18,'算法透明度'),q(21,'有偏差的训练数据'),q(23,'预测准确性的要素'),q(24,'针对单一任务的 AI'),q(25,'AI 对生产力的局限'),q(35,'监督学习'),q(38,'机器学习与固定规则'),q(39,'自然语言处理'),q(44,'AI 在决策中的作用'),q(46,'AI 翻译的优势'),q(47,'训练数据与测试数据'),q(49,'面部识别的顾虑')]},
        {type:'gallery',variant:'wide',title:'职场情境',limit:3,items:[q(1,'AI 初稿后的下一步'),q(20,'未经同意收集客户数据'),q(43,'仅依赖 AI 制定策略'),q(6,'判断 AI 写作工具的价值'),q(9,'减少常规沟通工作'),q(14,'AI 系统出现偏差'),q(22,'更快的客户服务'),q(27,'共享文档的版本混乱'),q(28,'训练客户数据前应问什么'),q(37,'训练数据的公平性'),q(40,'团队士气下降'),q(41,'AI 模型表现不佳')]},
        {type:'gallery',variant:'wide',title:'自评',limit:3,items:[q(7,'检查 AI 输出的频率'),q(42,'编写提示词的信心'),q(31,'在项目中考虑伦理'),q(2,'日常生活中使用 AI'),q(3,'解释 AI 概念的信心'),q(8,'与他人协作完成 AI 任务'),q(11,'学习新 AI 工具的兴趣'),q(12,'对 AI 参与决策的看法'),q(13,'解释数据准确性的信心'),q(17,'过去一年的 AI 学习活动'),q(26,'每天使用 AI 的时间'),q(29,'检查 AI 数据的频率'),q(30,'关注 AI 新闻的程度'),q(32,'发现 AI 可改进的任务'),q(33,'阅读 AI 报告中的图表'),q(34,'判断数据质量的信心'),q(36,'过去一年的 AI 项目'),q(45,'对 AI 概念的熟悉度'),q(48,'当前或过去职位中使用 AI'),q(50,'典型一周中使用 AI')]},
        {type:'chips',title:'五个知识领域',note:'来自 Aon 的宣传页。测试中不显示问题属于哪个领域。',items:[['AI 概念理解'],['AI 实际应用'],['批判性思维与伦理'],['数据素养'],['沟通与协作']]},
        {type:'callout',html:'<b>在试用中观察到。</b>部分知识题使用了监督学习、强化学习、训练数据与测试数据等术语。没有题目要求编写提示词或使用 AI 工具。'}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'callout',html:'<b>来自我们的运行。</b>答案仅为推进界面而输入，因此显示的级别不代表真实人员。参与者姓名已移除。'},
        {type:'table',title:'AI Readiness Feedback Report',intro:'PDF 格式，含封面和六页。两个部分完成后在 hub 中解锁；此前屏幕上不显示任何内容。',head:['章节','内容'],rows:[
          ['引言','说明两个部分，并指出报告仅基于本人的回答'],
          ['Learning Agility（学习敏捷度）','整体概述，然后是六种行为的文字描述：灵活性、概念性、精通性、抱负、积极性和意识。每种附一条建议'],
          ['AI Awareness 整体','五级进度条上的级别（我们显示为第 5 级"高"）以及正确回答比例的说明'],
          ['AI Awareness 五个领域','每个领域的五级进度条、一句话说明和三个学习资源（如演讲、课程、书籍和播客）'],
          ['结论','四条通用学习习惯，如直接尝试 AI 工具、与同事分享所学']]},
        {type:'figure',file:'report/p4.jpg',caption:'AI Awareness：整体级别和前两个领域，各附三个学习资源。来自我们的运行。'},
        {type:'gallery',variant:'doc',title:'其他页面',limit:4,items:[
          {file:'report/p2.jpg',label:'Learning Agility：整体和四种行为'},
          {file:'report/p5.jpg',label:'AI Awareness：另外三个领域'},
          {file:'report/p6.jpg',label:'结论'},
          {file:'report/p1.jpg',label:'引言'},
          {file:'report/p3.jpg',label:'Learning Agility：另外两种行为'},
          {file:'report/cover.jpg',label:'封面（姓名已移除）'}]},
        {type:'prose',title:'我们在报告中注意到的',html:'<ul><li>Learning Agility 仅以文字报告。AI Awareness 使用五级水平。没有百分比或原始分数。</li><li>没有单一的"AI 就绪度"综合得分。</li><li>报告中的六种行为名称与 Aon 宣传页中的三种不同。</li><li>报告说 AI 级别反映"正确回答"的问题。未说明 20 道自评题如何计分。</li><li>所有学习资源均来自 Aon 外部：演讲、在线课程、书籍、播客和文章。</li><li>我们的运行在每个领域均显示第 5 级，因此未看到较低级别的措辞。</li></ul>'},
        {type:'figure',title:'分组报告',file:'flyer/aggregate-report.jpg',caption:'来自 Aon 宣传页的预览：每个知识领域的平均正确率、按业务单元的相同拆分，以及行为分数在人群中的分布。'},
        {type:'prose',title:'相关公开声明',html:'<ul><li>Aon 太平洋区表示其 AI Readiness Assessment "按实际就绪程度对员工进行分组"。在其澳大利亚员工中，19% 被评为"AI Champions"。</li><li>Aon 的学习部门将交付成果列为：评估、员工分群、就绪度仪表盘和高管洞察。</li><li>在 Aon 平台上，结果通常发送给雇主，由雇主将反馈报告转交给个人。</li></ul>'},
        {type:'callout',html:'<b>未查到。</b>四个较低级别的名称、自评如何计入级别，以及真实的分组报告。'}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队权衡',cols:[
          {title:'此处看到的思路',items:['在 40 分钟内将"学习意愿"与"AI 知识水平"配对评估。','在一套 50 道题的测试中混合知识题、情境题和自评。','关于工作中第一步和判断力的情境题。','评分题前提供每种类型的练习题。','参与者报告中每个 AI 领域附三个外部学习资源。','可比较业务单元的分组报告。']},
          {title:'待讨论的问题',items:['仅有知识测试是否足够，还是应该让人们展示使用工具的能力？','自评占 50 道 AI 题中的 20 道：自报告的使用情况和信心应如何计分？','针对非技术员工的测试中应包含多少机器学习术语？','行为和知识应合为一个分数还是分开？','哪个术语最适合这个产品：readiness（就绪度）、fluency（流利度）还是 literacy（素养）？']}]}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['Aon 试用：AI Literacy Assessment Suite','https://maptq.com/homehub/','我们于 2026 年 11 月完成；需要 Aon 宣传页中的链接；所有截图和我们的报告 PDF 在 case-studies/aon 中'],
          ['Aon 宣传页：AI Readiness Solution 概览（在 case-studies/aon 中）','https://www.aon.com/en/capabilities/talent-and-rewards/talent-assessment-products-and-tools','两页，来自 Aon'],
          ['Aon：AI 和员工技能（2025 年 7 月）','https://www.aon.com/en/insights/articles/ai-and-workforce-skills-who-should-act-and-why-now'],
          ['Aon 太平洋区：从变革疲劳到变革能力','https://aoninsights.com.au/from-change-fatigue-to-change-capability/'],
          ['Aon Learning Center：AI Workforce Academy','https://www.aonlearningcenter.com/bespoke-solutions/ai-workforce-academy'],
          ['Aon：准备在线评估','https://www.aon.com/en/capabilities/talent-and-rewards/prepare-for-your-online-assessment'],
          ['ADEPT-15 候选人视频（1:36）','https://players.brightcove.net/1509269527/default_default/index.html?videoId=6330365378112'],
          ['ADEPT-15 概览，Aon 英国','https://www.aon.com/unitedkingdom/trp/talent-tools/adept'],
          ['2026 Human Capital Trends Study','https://aon.mediaroom.com/2026-04-28-Nearly-90-percent-of-companies-believe-people-will-determine-AI-success,-but-far-fewer-are-investing-in-related-people-strategies,-Inaugural-Aon-Study-Finds']]},
        {type:'prose',html:'<ul><li>没有公开的 Aon 页面、视频或 YouTube 演示展示 AI 评估本身；宣传页和我们的试用运行是证据。</li><li>"AI Literacy Report"的名称和五个领域来自宣传页。各类型的题目数量是我们根据一次测试的统计。</li></ul>'}
      ]}
      ]
    }
  };
})();
