(function(){
  var pad=function(n){return (n<10?'0':'')+n};
  var seq=function(prefix,from,to,skip){var a=[];for(var q=from;q<=to;q++){if(skip&&skip.indexOf(q)>=0)continue;a.push({file:'photos/'+prefix+pad(q)+'.jpg',label:'Question '+q})}return a};
  var S={
    report:'https://shop.mercer.com/media/wysiwyg/Sample_Report_AI_Agility_Assessment.pdf',
    web:'https://mettl.com/analytics/share-report?&versionId=875912&key=z%2BEdIvdYhWUKdswGefRg2w%3D%3D&print=false',
    shop:'https://shop.mercer.com/ai-assessment-workforce-transformation-asia.html',
    mettl:'https://mettl.com/test/ai-agility-test/',
    framework:'https://www.mercer.com/en-in/solutions/talent-and-rewards/talent-assessment/ai-agility-framework/',
    proctor:'https://mettl.com/online-remote-proctoring/'
  };

  window.CASES.mercer={
    slug:'mercer', name:'Mercer', product:'AI Agility Assessment (general workforce)',
    order:1, category:'AI readiness', evidence:'First-hand',
    badges:[['First-hand walkthrough'],['85 of 89 screens captured'],['Report shown is Mercer\'s sample',true]],
    summary:'A 72-minute test in three parts: personality, picture puzzles and a short quiz on using generative AI.',
    glance:[["Vendor's term","AI agility"],
      ["AI-specific content","14 of 89 questions, 9 of 72 minutes"],
      ["Hands-on AI use","None; every answer is a click"],
      ["Checking AI output","A few quiz questions on fact-checking"],
      ["Feedback to participant","13-page report with development tips; recipient not confirmed"],
      ["Time to complete","72 minutes"]],
    facts:[['89','questions'],['72 min','total time'],['14','questions about AI'],['1 to 10','score per area'],['US$70','per person']],
    compare:{
      'Who it is for':'Non-technical staff; hiring, upskilling, workforce planning',
      'Length':'89 questions, 72 minutes',
      'What it measures':'Personality, abstract reasoning, knowledge of using generative AI',
      'Question formats':'Pick most and least like me; picture puzzles; 4-option scenarios',
      'AI-specific content':'14 scenario questions; half on privacy, ethics and bias',
      'Hands-on AI task':'None',
      'Assessment report':'Overall score, 3 area scores, 15 traits, development tips',
      'Feedback to participant':'Report exists; delivery to the participant not confirmed',
      'Monitoring':'Optional camera monitoring; none in this run',
      'Price':'US$70 per person (Mercer Asia shop)'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>Mercer defines AI agility as three things: being open to AI, using AI tools well, and judging AI output. It measures them with a personality questionnaire, a prompt-engineering quiz and a picture-puzzle reasoning test, delivered on its Mercer | Mettl platform.</p>'},
      {type:'table',title:'The three scored parts',head:['Part','Questions','Time','About AI?'],rows:[
        ['Personality inventory','51','30 min','No'],
        ['Abstract reasoning','18','18 min','No'],
        ['Prompt engineering','14','9 min','Yes']],
        note:'Each part has a 2-question practice round first (5 minutes, unscored).'},
      {type:'two',title:"Observations",cols:[
        {title:"What it includes",items:["Three scored parts: personality, picture puzzles, a prompt-engineering quiz.","A 2-question practice round before every part.","AI questions cover privacy, fact-checking, bias, disclosure and improving a prompt.","A 13-page report with scores and habit-style development tips."]},
        {title:"What it does not include",items:["No AI tool is used; every answer is a click.","No task that asks for a written prompt or a judgement on a real AI answer.","AI questions are 14 of 89; the rest are personality and reasoning.","Some AI questions have more than one defensible answer."]}]}
    ]},
    {"id":"company","title":"Company","blocks":[{"type":"kv","title":"Snapshot","items":[["Founded","Mettl: 2010 in Gurugram, India. Bought by Mercer in October 2018."],["Owner","Mercer, part of Marsh McLennan (over $24bn revenue, 90,000+ staff), which rebranded to Marsh in 2026."],["Size","Not published for Mettl alone; about 400 staff reported in 2019."],["Scale","6,000+ clients, 25 million assessments a year, 100+ countries (vendor figures)."],["Where the AI test is sold","Asia Pacific, Middle East and Africa, and Latin America only."]]},{"type":"kv","title":"Business model","items":[["Who buys","HR, hiring and learning teams at employers of all sizes; also 700+ education institutions."],["Why they buy","Hiring, mapping talent, designing AI upskilling and planning workforce change."],["How it charges","By quote on mettl.com; US$70 per assessment in Mercer's Asia online shop."],["How it sells","Mercer consultants, the Mettl website and an online shop."]]},{"type":"prose","title":"Why employers trust it","html":"<ul><li>The Mercer consulting name: \"eight decades of expertise in people science\".</li><li>In-house psychologists, psychometricians and data scientists (vendor statement).</li><li>Its personality tool is registered with the British Psychological Society. This covers the standard version; not confirmed for the version used in the AI test.</li><li>ISO 27001 and ISO 9001 badges; optional exam monitoring.</li><li>Customer logos include Accenture, Microsoft, Barclays and PepsiCo.</li></ul>"},{"type":"timeline","title":"How that trust was built","items":[["2010","Mettl founded as an online testing company in India."],["2018","Acquired by Mercer; becomes Mercer | Mettl."],["2024","Personality tool registered with the British Psychological Society; e-Assessment Award."],["2026","Parent company rebrands to Marsh. AI Agility Assessment sample report dated mid-2026; launch date not found."]]},{"type":"kv","title":"How it is organised","items":[["Assessment science","Assessment Research Team led by Rob Bailey, chartered occupational psychologist. Mehul Rajparia heads the Assessment Centre of Competence."],["Product and technology","Sharad Sharma, Chief Product Officer; Amit Pal Singh, Chief Technology Officer."],["Commercial","Anirban Barman Roy, Chief Commercial Officer."],["Marketing and brand","Branded \"Mercer | Mettl\" and \"Mercer Assessments\", now moving under Marsh. Blog, webinars, research reports and its own HRedge Summit and Awards."],["Who leads marketing","Vineet Singh was appointed Chief Marketing Officer in 2022; not confirmed as current."]]},{"type":"prose","title":"Open questions","html":"<ul><li>No published validity or comparison-group data for the AI Agility Assessment.</li><li>Timings differ between Mercer's own pages.</li><li>The Mercer, Mettl and Marsh brand change is under way, so leadership pages may be out of date.</li></ul>"},{"type":"links","title":"Company sources","items":[["Mettl acquired by Mercer (Inc42)","https://inc42.com/buzz/mercer-to-bet-on-global-talent-assessment-market-with-mettl-acquisition"],["Marsh rebrand announcement","https://www.mercer.com/en-us/about/newsroom/marsh-mclennan-and-its-businesses-will-brand-as-marsh/"],["Mettl home page (scale figures)","https://mettl.com/"],["Mettl leadership team","https://mettl.com/team/"],["British Psychological Society registration","https://blog.mettl.com/bps-certification"],["Rethinking AI adoption (Rob Bailey)","https://blog.mettl.com/rethinking-ai-adoption-agility-over-skills/"]]}]},
    {id:'platform',title:'Platform',blocks:[
      {type:'steps',title:'Getting in',items:[
        {file:'interface/01.jpg',title:'Welcome',text:'Shows the totals up front: 89 questions, 6 sections, 72 minutes.'},
        {file:'interface/04.jpg',title:'System check',text:'An automatic device check must pass before continuing.'},
        {file:'interface/05.jpg',title:'Registration',text:'Email, first name and acceptance of terms.'},
        {file:'interface/06.jpg',title:'Choose a section',text:'The participant picks where to start; each section shows its questions and minutes.'}]},
      {type:'figure',title:'The question screen',file:'photos/pe-q01.jpg',caption:'One layout for all parts: section timer and autosave status at the top, question on the left, answers on the right.'},
      {type:'two',cols:[
        {title:'Features',items:['Totals and time limits shown before starting.','Autosave status always visible.','Bookmark a question or clear an answer.']},
        {title:'Other observations',items:['A "time is nearly up" warning appears as soon as each practice round starts.','Picture answers do not fit on screen without scrolling.','No progress bar, only "Attempted 12/51".']}]},
      {type:'gallery',variant:'wide',title:'More platform screens',limit:4,items:[
        {file:'interface/02.jpg',label:'Tip: do not refresh'},{file:'interface/03.jpg',label:'Tip: answers save automatically'},
        {file:'interface/07.jpg',label:'Section list: reasoning'},{file:'interface/08.jpg',label:'Section list: prompt engineering'},
        {file:'photos/beh-instructions.jpg',label:'Personality instructions'},{file:'photos/cog-practice-instructions.jpg',label:'Reasoning instructions'},
        {file:'photos/pe-practice-instructions.jpg',label:'Prompt engineering instructions'},{file:'photos/pe-transition.jpg',label:'Time over, next section'}]}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'prose',title:'Prompt engineering: the only AI part (14 questions, 9 minutes)',html:'<p>Each question is a short work scenario with four options; pick the most effective action. Nothing is typed and no AI tool is used.</p>'},
      {type:'table',head:['Topic','Questions','Example, in our words'],rows:[
        ['Data privacy','3','Writing marketing emails: use personal customer data or general profile insights?'],
        ['Fixing a poor answer','3','A repetitive article: ask for structure, more length, or a narrower topic?'],
        ['Checking facts','2','An AI article has figures that look exaggerated: publish, verify, or add a disclaimer?'],
        ['Ethics and disclosure','2','AI-written product descriptions: tell customers or not?'],
        ['Bias','1','Which prompt is most likely to give a one-sided answer?'],
        ['Building a prompt','1','Writing ads: give examples, audience and tone, or a generic instruction?']],
        note:'Based on the 12 of 14 questions captured. Not covered: writing a real prompt, choosing tools, spotting invented facts, working with documents or data.'},
      {type:'gallery',variant:'wide',limit:4,items:[{file:'photos/pe-practice-q1.jpg',label:'Practice 1'},{file:'photos/pe-practice-q2.jpg',label:'Practice 2'}].concat(seq('pe-q',1,12))},
      {type:'prose',title:'Personality inventory (51 questions, 30 minutes)',html:'<p>Four statements about behaviour at work; mark one "most like me" and one "least like me". There are no right answers. None of the roughly 200 statements mention AI: the link to AI is made only in the report.</p>'},
      {type:'chips',intro:'Most common themes, by number of statements.',items:[['Planning and quality',20],['Drive and pace',19],['Resilience',15],['Persuasion',15],['Integrity',13],['Teamwork',13],['Curiosity',13],['Initiative',12],['Adapting to change',8]]},
      {type:'gallery',limit:4,items:[{file:'photos/beh-practice-q1.jpg',label:'Practice 1'},{file:'photos/beh-practice-q2.jpg',label:'Practice 2'}].concat(seq('beh-q',1,51,[50]))},
      {type:'prose',title:'Abstract reasoning (18 questions, 18 minutes)',html:'<p>A three-by-three grid of shapes with one cell missing and five picture answers. No words or prior knowledge needed. Mercer uses it as its measure of the ability to judge AI output.</p>'},
      {type:'gallery',limit:4,items:[{file:'photos/cog-practice-q1.jpg',label:'Practice 1'},{file:'photos/cog-q01.jpg',label:'Question 1'},{file:'photos/cog-q02.jpg',label:'Question 2'},{file:'photos/cog-q03a.jpg',label:'Question 3, upper answers'},{file:'photos/cog-q03b.jpg',label:'Question 3, lower answers'}].concat(seq('cog-q',4,18)),
        note:'Answers selected in some photos are the participant\'s choices. The screen never shows whether an answer is right.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'callout',html:'<b>Source.</b> Mercer\'s published sample report for a fictional participant. It shows the format, not the result of our run.'},
      {type:'bars',title:'Scores in the sample',max:10,items:[['Overall generative AI agility',7],['Prompt engineering skill',6],['Reasoning ability',6],['Behavioural competencies',8]],
        note:'Each score is a 1 to 10 scale ("sten") comparing the person with a reference group. Mercer does not publish who is in the group or how the overall score is weighted.'},
      {type:'table',title:'What the report contains',head:['Part','What it shows'],rows:[
        ['Participant details','Role and industry, plus how often they use generative AI and whether they were trained'],
        ['Overall summary','One score, a low / moderate / high band and a one-line reading'],
        ['Three area scores','Prompt engineering, reasoning, behavioural competencies'],
        ['Behaviour detail','Adaptability, innovation, change management and collaboration, each split into four traits'],
        ['Development focus','Three or four small habits per weak area, such as "practise writing prompts weekly"'],
        ['Assessment log','Section start and finish times; camera views if monitoring was on']]},
      {type:'two',cols:[
        {title:'Report features',items:['One headline score that breaks down into a few areas.','Tips written as weekly or monthly habits.','Self-reported AI use printed beside the scores.']},
        {title:'Notes',items:['Tips only for low and moderate scores; none for high.','No per-question feedback or links to learning.','The shop says the report arrives 3 to 4 business days later.']}]},
      {type:'gallery',variant:'doc',title:'Sample report pages',limit:4,items:(function(){var a=[];for(var p=3;p<=13;p++)a.push({file:'report/report-p'+pad(p)+'.jpg',label:'Page '+p});a.push({file:'report/report-p01.jpg',label:'Cover'},{file:'report/report-p02.jpg',label:'Participant details'});return a})()}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:"For the team to weigh",cols:[
        {title:"Ideas seen here",items:["Practice round before each part.","Background questions on current AI use, printed on the report.","One overall score plus three area scores.","Development tips written as small habits.","Scenario questions on privacy, fact-checking and disclosure."]},
        {title:"Questions to discuss",items:["Does an AI assessment for non-technical staff need personality and reasoning parts?","Is a click-only quiz enough, or is a hands-on task needed?","How long can a test be? This one is 72 minutes.","Which term fits this product best: readiness, fluency or literacy?"]}]}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['Walkthrough document (also in case-studies/mercer)','https://drive.google.com/file/d/1n6WSrGW7J0-b3VU5DtnRvluDFug85oNG/view','8 platform screenshots, 91 screen photos, 13-page sample report'],
        ['Sample report (PDF)',S.report],['Sample report (web)',S.web],
        ['Product and price page, Asia',S.shop],['AI Agility test page',S.mettl],['Mercer AI Agility Framework',S.framework],['Monitoring options',S.proctor]]},
      {type:'prose',html:'<ul><li>Not captured: personality question 50, reasoning practice 2, prompt engineering questions 13 and 14.</li><li>Questions are summarised in our own words; the originals belong to Mercer.</li></ul>'}
    ]}
    ],
    zh:{
      product:'AI Agility Assessment（AI敏捷力评估，面向一般员工）',
      summary:'一项72分钟的测试，分为三个部分：性格问卷、图形推理和一个关于使用生成式AI的简短测验。',
      badges:[['亲身体验的完整流程'],['捕获了89题中的85题截图'],['所展示的报告为Mercer（美世）样本报告',true]],
      glance:[['供应商术语','AI agility（AI敏捷力）'],
        ['AI相关内容','89题中有14题，72分钟中占9分钟'],
        ['实际使用AI','无；所有回答均为点击操作'],
        ['检验AI输出','少量测验题涉及事实核查'],
        ['对参与者的反馈','13页报告，含发展建议；是否发送给参与者未确认'],
        ['完成时间','72分钟']],
      facts:[['89','道题目'],['72分钟','总时长'],['14','道AI相关题目'],['1至10','各领域评分'],['70美元','每人']],
      compare:{
        'Who it is for':'非技术岗位员工；用于招聘、技能提升和人才规划',
        'Length':'89题，72分钟',
        'What it measures':'性格、抽象推理、生成式AI使用知识',
        'Question formats':'选择最像和最不像自己的选项；图形推理；四选一情景题',
        'AI-specific content':'14道情景题；约半数涉及隐私、伦理和偏见',
        'Hands-on AI task':'无',
        'Assessment report':'总分、3个领域评分、15项特质、发展建议',
        'Feedback to participant':'报告已有；是否发送给参与者未确认',
        'Monitoring':'可选摄像头监控；本次测试中未使用',
        'Price':'每人70美元（Mercer亚洲在线商店）'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'这是什么',html:'<p>Mercer（美世）将AI敏捷力定义为三个方面：对AI持开放态度、善于使用AI工具、能够判断AI输出质量。它通过性格问卷、提示工程测验和图形推理测试来衡量这些能力，测试在其Mercer | Mettl平台上进行。</p>'},
        {type:'table',title:'三个评分部分',head:['部分','题数','时间','涉及AI？'],rows:[
          ['性格问卷','51','30分钟','否'],
          ['抽象推理','18','18分钟','否'],
          ['提示工程','14','9分钟','是']],
          note:'每个部分之前有2道练习题（5分钟，不计分）。'},
        {type:'two',title:'观察',cols:[
          {title:'包含的内容',items:['三个评分部分：性格、图形推理、提示工程测验。','每个部分前有2道练习题。','AI题目涵盖隐私、事实核查、偏见、信息披露和改进提示。','13页报告，含评分和习惯养成式发展建议。']},
          {title:'未包含的内容',items:['未使用任何AI工具；所有回答均为点击操作。','没有要求撰写提示或对真实AI回答进行判断的任务。','89题中仅14题涉及AI；其余为性格和推理题。','部分AI题目存在多个可辩护的答案。']}]}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'kv',title:'概况',items:[['成立时间','Mettl：2010年成立于印度古尔冈。2018年10月被Mercer（美世）收购。'],['所有者','Mercer（美世），隶属于Marsh McLennan（年收入超240亿美元，员工超9万人），该集团于2026年更名为Marsh。'],['规模','Mettl单独数据未公布；2019年报告约有400名员工。'],['业务规模','6,000+客户，每年2,500万次评估，覆盖100+国家/地区（供应商数据）。'],['AI测试销售地区','仅限亚太、中东和非洲及拉丁美洲。']]},
        {type:'kv',title:'商业模式',items:[['购买者','各类规模企业的人力资源、招聘和学习发展团队；另有700+教育机构。'],['购买原因','用于招聘、人才盘点、设计AI技能提升方案和规划人才转型。'],['收费方式','mettl.com上按报价收费；Mercer亚洲在线商店每人70美元。'],['销售渠道','Mercer顾问、Mettl网站和在线商店。']]},
        {type:'prose',title:'雇主信任的原因',html:'<ul><li>Mercer咨询品牌："八十年的人才科学专业经验"。</li><li>内部心理学家、心理测量学家和数据科学家（供应商声明）。</li><li>其性格测评工具已在英国心理学会注册。这适用于标准版本；尚未确认是否涵盖AI测试中使用的版本。</li><li>ISO 27001和ISO 9001认证；可选考试监控。</li><li>客户包括Accenture、Microsoft、Barclays和PepsiCo。</li></ul>'},
        {type:'timeline',title:'信任建立历程',items:[['2010','Mettl在印度成立，主营在线测试。'],['2018','被Mercer收购；更名为Mercer | Mettl。'],['2024','性格测评工具获英国心理学会注册；获得e-Assessment Award。'],['2026','母公司更名为Marsh。AI Agility Assessment样本报告日期为2026年中；发布日期未找到。']]},
        {type:'kv',title:'组织架构',items:[['评估科学','评估研究团队由特许职业心理学家Rob Bailey领导。Mehul Rajparia负责评估能力中心。'],['产品与技术','Sharad Sharma，首席产品官；Amit Pal Singh，首席技术官。'],['商务','Anirban Barman Roy，首席商务官。'],['市场与品牌','品牌名为"Mercer | Mettl"和"Mercer Assessments"，现正迁移至Marsh品牌下。通过博客、网络研讨会、研究报告及自有的HRedge峰会和奖项推广。'],['市场负责人','Vineet Singh于2022年被任命为首席市场官；是否仍在任未确认。']]},
        {type:'prose',title:'待解问题',html:'<ul><li>AI Agility Assessment未公布效度或对照组数据。</li><li>Mercer自有页面之间的时间信息存在差异。</li><li>Mercer、Mettl和Marsh的品牌变更正在进行中，领导层页面可能已过时。</li></ul>'},
        {type:'links',title:'公司资料来源',items:[['Mettl被Mercer收购（Inc42）','https://inc42.com/buzz/mercer-to-bet-on-global-talent-assessment-market-with-mettl-acquisition'],['Marsh品牌更名公告','https://www.mercer.com/en-us/about/newsroom/marsh-mclennan-and-its-businesses-will-brand-as-marsh/'],['Mettl主页（规模数据）','https://mettl.com/'],['Mettl领导团队','https://mettl.com/team/'],['英国心理学会注册','https://blog.mettl.com/bps-certification'],['重新思考AI采纳（Rob Bailey）','https://blog.mettl.com/rethinking-ai-adoption-agility-over-skills/']]}]},
      {id:'platform',title:'平台',blocks:[
        {type:'steps',title:'进入测试',items:[
          {file:'interface/01.jpg',title:'欢迎页',text:'预先显示总计：89道题目、6个部分、72分钟。'},
          {file:'interface/04.jpg',title:'系统检查',text:'自动设备检查必须通过才能继续。'},
          {file:'interface/05.jpg',title:'注册',text:'输入邮箱、姓名并接受条款。'},
          {file:'interface/06.jpg',title:'选择部分',text:'参与者选择从哪个部分开始；每个部分显示题数和时间。'}]},
        {type:'figure',title:'答题界面',file:'photos/pe-q01.jpg',caption:'所有部分使用统一布局：顶部显示计时器和自动保存状态，左侧为题目，右侧为选项。'},
        {type:'two',cols:[
          {title:'功能特点',items:['开始前显示总题数和时间限制。','自动保存状态始终可见。','可标记题目或清除答案。']},
          {title:'其他观察',items:['每个练习部分一开始就出现"时间即将耗尽"的提示。','图片选项需要滚动才能完整显示。','没有进度条，仅显示"已作答12/51"。']}]},
        {type:'gallery',variant:'wide',title:'更多平台截图',limit:4,items:[
          {file:'interface/02.jpg',label:'提示：请勿刷新'},{file:'interface/03.jpg',label:'提示：答案自动保存'},
          {file:'interface/07.jpg',label:'部分列表：推理'},{file:'interface/08.jpg',label:'部分列表：提示工程'},
          {file:'photos/beh-instructions.jpg',label:'性格问卷说明'},{file:'photos/cog-practice-instructions.jpg',label:'推理测试说明'},
          {file:'photos/pe-practice-instructions.jpg',label:'提示工程说明'},{file:'photos/pe-transition.jpg',label:'时间结束，进入下一部分'}]}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'prose',title:'提示工程：唯一的AI部分（14题，9分钟）',html:'<p>每道题是一个简短的工作情景，配有四个选项；选择最有效的行动。无需输入文字，也不使用AI工具。</p>'},
        {type:'table',head:['主题','题数','示例（用我们自己的话概述）'],rows:[
          ['数据隐私','3','撰写营销邮件：使用客户个人数据还是通用画像？'],
          ['修正不佳的回答','3','一篇内容重复的文章：要求调整结构、增加篇幅，还是缩小主题？'],
          ['事实核查','2','AI生成的文章中有看似夸大的数据：直接发布、核实，还是添加免责声明？'],
          ['伦理与信息披露','2','AI撰写的产品描述：是否告知客户？'],
          ['偏见','1','哪个提示最可能产生片面的回答？'],
          ['构建提示','1','撰写广告：给出示例、受众和语调，还是通用指令？']],
          note:'基于所捕获的14题中的12题。未涵盖：撰写真实提示、选择工具、识别虚构事实、处理文档或数据。'},
        {type:'gallery',variant:'wide',limit:4,items:[{file:'photos/pe-practice-q1.jpg',label:'练习1'},{file:'photos/pe-practice-q2.jpg',label:'练习2'}].concat(seq('pe-q',1,12))},
        {type:'prose',title:'性格问卷（51题，30分钟）',html:'<p>四条关于工作行为的陈述；选择一条"最像我"和一条"最不像我"。没有正确答案。约200条陈述中没有提及AI：与AI的关联仅在报告中体现。</p>'},
        {type:'chips',intro:'最常见的主题，按陈述数量排列。',items:[['计划与质量',20],['驱动力与节奏',19],['韧性',15],['说服力',15],['诚信',13],['团队合作',13],['好奇心',13],['主动性',12],['适应变化',8]]},
        {type:'gallery',limit:4,items:[{file:'photos/beh-practice-q1.jpg',label:'练习1'},{file:'photos/beh-practice-q2.jpg',label:'练习2'}].concat(seq('beh-q',1,51,[50]))},
        {type:'prose',title:'抽象推理（18题，18分钟）',html:'<p>一个三乘三的图形网格，其中一格缺失，配有五个图片选项。不需要文字或先验知识。Mercer用它来衡量判断AI输出的能力。</p>'},
        {type:'gallery',limit:4,items:[{file:'photos/cog-practice-q1.jpg',label:'练习1'},{file:'photos/cog-q01.jpg',label:'第1题'},{file:'photos/cog-q02.jpg',label:'第2题'},{file:'photos/cog-q03a.jpg',label:'第3题，上方选项'},{file:'photos/cog-q03b.jpg',label:'第3题，下方选项'}].concat(seq('cog-q',4,18)),
          note:'部分照片中选中的答案为参与者的选择。界面不会显示答案是否正确。'}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'callout',html:'<b>来源。</b>Mercer（美世）为虚构参与者发布的样本报告。展示的是格式，而非我们测试的结果。'},
        {type:'bars',title:'样本中的评分',max:10,items:[['生成式AI敏捷力总分',7],['提示工程技能',6],['推理能力',6],['行为能力',8]],
          note:'每项评分采用1至10的量表（"标准十分"），将个人与参照群体进行比较。Mercer未公布参照群体的构成或总分的加权方式。'},
        {type:'table',title:'报告包含的内容',head:['部分','展示内容'],rows:[
          ['参与者信息','角色和行业，以及使用生成式AI的频率和是否接受过培训'],
          ['总体摘要','一个总分，低/中/高等级和一行解读'],
          ['三个领域评分','提示工程、推理、行为能力'],
          ['行为详情','适应性、创新、变革管理和协作，每项分为四个特质'],
          ['发展重点','每个薄弱领域三到四个小习惯建议，如"每周练习撰写提示"'],
          ['评估日志','各部分开始和结束时间；若开启监控则包含摄像头画面']]},
        {type:'two',cols:[
          {title:'报告特点',items:['一个核心评分，可细分为几个领域。','建议以每周或每月习惯的形式呈现。','自我报告的AI使用情况印在评分旁边。']},
          {title:'备注',items:['仅对低分和中等评分给出建议；高分没有建议。','没有逐题反馈或学习资源链接。','商店说明报告在3到4个工作日后送达。']}]},
        {type:'gallery',variant:'doc',title:'样本报告页面',limit:4,items:(function(){var a=[];for(var p=3;p<=13;p++)a.push({file:'report/report-p'+pad(p)+'.jpg',label:'第'+p+'页'});a.push({file:'report/report-p01.jpg',label:'封面'},{file:'report/report-p02.jpg',label:'参与者信息'});return a})()}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队讨论',cols:[
          {title:'在此看到的思路',items:['每个部分前有练习环节。','关于当前AI使用情况的背景问题，印在报告中。','一个总分加三个领域评分。','发展建议以小习惯形式呈现。','涵盖隐私、事实核查和信息披露的情景题。']},
          {title:'待讨论的问题',items:['面向非技术员工的AI评估是否需要性格和推理部分？','仅靠点击式测验是否足够，还是需要实操任务？','测试可以多长？这项测试为72分钟。','哪个术语最适合这个产品：readiness（就绪度）、fluency（流利度）还是literacy（素养）？']}]}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['完整流程文档（也在case-studies/mercer中）','https://drive.google.com/file/d/1n6WSrGW7J0-b3VU5DtnRvluDFug85oNG/view','8张平台截图、91张答题截图、13页样本报告'],
          ['样本报告（PDF）',S.report],['样本报告（网页版）',S.web],
          ['产品与价格页面（亚洲）',S.shop],['AI Agility测试页面',S.mettl],['Mercer AI Agility框架',S.framework],['监控选项',S.proctor]]},
        {type:'prose',html:'<ul><li>未捕获：性格问卷第50题、推理练习第2题、提示工程第13和14题。</li><li>题目用我们自己的语言概述；原题版权归Mercer所有。</li></ul>'}
      ]}
      ]
    }
  };
})();
