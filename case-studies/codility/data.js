(function(){
  var rec=function(f,l){return {file:'recording/'+f+'.jpg',label:l}};
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};

  window.CASES.codility={
    slug:'codility', name:'Codility', product:'AI for Business (business scenario tasks, in preview)',
    order:3, category:'AI proficiency', evidence:'First-hand',
    badges:[['First-hand: your screen recording'],['Scored report from Codility\'s product tour']],
    summary:'Short work scenarios for sales, marketing, support and general roles, taken with a built-in AI Assistant.',
    glance:[["Vendor's term","AI skills (product name: AI for Business)"],
      ["AI-specific content","Each task is built around AI-produced work"],
      ["Hands-on AI use","AI Assistant beside the task; chat recorded"],
      ["Checking AI output","Find and classify three errors in an AI report"],
      ["Feedback to participant","Optional; the employer decides"],
      ["Time to complete","15 to 30 minutes per task"]],
    facts:[['15 to 30 min','per task'],['3 panes','task, AI Assistant, answer'],['3','AI error types to tell apart'],['US$20','per assessment, as quoted to us']],
    compare:{
      'Who it is for':'Employers screening candidates for sales, marketing, support, finance, product and general roles',
      'Length':'15, 20 or 30 minutes per task; one or more tasks',
      'What it measures':'Judgement when working with AI: AI failure modes, critical thinking, domain knowledge',
      'Question formats':'One written answer per task, sometimes in a fixed template',
      'AI-specific content':'Audit an AI-generated report; handle an inbox situation with an AI helper',
      'Hands-on AI task':'Yes. The AI Assistant answers questions about the files but does not volunteer the answer.',
      'Assessment report':'Score for the written answer, full AI conversation, quoted evidence of AI skills (preview)',
      'Feedback to participant':'Optional: score breakdown, or AI-written strengths and one improvement',
      'Monitoring':'Keyboard and mouse activity recorded; camera and screen monitoring optional',
      'Price':'Quoted to us: 500 assessments for US$10,000 (US$20 each). Public list price: plans from $4,800 a year; AI for Business sits under Enterprise.'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>Codility\'s task library has a Business tab, marked Preview, sold as <b>AI for Business</b>. Each task puts the candidate in a realistic work moment with a few files and an AI Assistant, and scores the written judgement they hand back.</p>'},
      {type:'two',title:"Observations",cols:[
        {title:"What it includes",items:["Short work scenarios (15 to 30 minutes) for sales, marketing, support and general roles.","An AI Assistant sits beside the task and its chat is recorded.","One task type asks the candidate to find and classify errors in an AI-written report.","Each task states how the answer will be judged."]},
        {title:"What it does not include",items:["No knowledge quiz on how AI works.","Prompt writing is not scored as such.","No comparison with other people; Codility says benchmarks do not exist yet.","In preview and on the Enterprise plan; no scored report seen in our own account yet."]}]},
      {type:'callout',html:'<b>Evidence.</b> Screens are from your 2 November recording of the trial account. The trial has since expired, so the scored-report details come from Codility\'s public pages.'}
    ]},
    {"id":"company","title":"Company","blocks":[{"type":"kv","title":"Snapshot","items":[["Founded","2009 by Greg Jakacki. CEO: Natalia Panowicz."],["Base","Registered in London; remote-first with offices in the UK, Poland, Germany and the US."],["Funding","$22m Series A in January 2020 (Oxx, Kennet Partners), after ten self-funded years."],["Size","\"Fewer than 100 people\" per its team page; revenue not published."],["What else it sells","Hiring tests and live interviews for software engineers, its core business since 2009."]]},{"type":"kv","title":"Business model","items":[["Who buys","Hiring teams at mid-size and large companies. AI for Business targets sales, marketing, finance, operations, support and product roles."],["Why they buy","To see who can solve real business problems with AI before hiring, and to benchmark existing staff."],["How it charges","Plans from $4,800 a year; AI for Business is on the Enterprise plan by quote."],["Quoted to us","500 assessments for US$10,000, which is US$20 per assessment."]]},{"type":"prose","title":"Why employers trust it","html":"<ul><li>Answers are scored by fixed rules against an expert answer key; \"no AI model scores a candidate\" (vendor statement).</li><li>Every prompt is kept for a person to review.</li><li>An assessment science team, a 92-page technical manual and six validity studies (vendor; mainly for its engineering tests).</li><li>ISO 27001 and SOC 2 Type II security certification.</li><li>Named customers include Zalando and Unity; G2 rating 4.6 from 900+ reviews.</li></ul>"},{"type":"timeline","title":"How that trust was built","items":[["2009","Founded as a coding-test company."],["2020","$22m Series A investment."],["July 2026","AI for Business announced as a preview."],["October 2026","AI for Business described as live for every account."]]},{"type":"kv","title":"How it is organised","items":[["Assessment science","Tony Mellek, Head of Assessment Science (occupational psychologist), with two assessment scientists."],["Product and technology","Ilya Tillis, Chief Product Officer; Radu Farcas, Chief Technology Officer."],["Commercial","Ben Miller, Chief Revenue Officer: sales, customer success, demand generation, support and partnerships."],["Marketing and brand","Positioned as \"Know what candidates can do with AI before you hire them\". Codility Lab articles, product tours, short product videos and case studies."],["Who leads marketing","No marketing head named; demand generation reports to the Chief Revenue Officer."]]},{"type":"prose","title":"Open questions","html":"<ul><li>AI for Business only launched in July 2026, so there is little track record.</li><li>The published validity evidence relates mainly to engineering tests, not AI for Business.</li><li>The product page says it is included in existing plans while the pricing page says Enterprise only.</li><li>The brand is known for coding tests; standing with non-technical HR buyers is untested.</li></ul>"},{"type":"links","title":"Company sources","items":[["Team page","https://www.codility.com/our-team/"],["Assessment validity","https://www.codility.com/assessment-validity/"],["Series A announcement","https://tech.eu/2020/01/30/codility-seriesa/"],["AI for Business preview announcement","https://www.codility.com/lab/product-updates/june-updates/"],["Pricing","https://www.codility.com/pricing/"],["Why Codility","https://www.codility.com/why-codility/"]]}]},
    {id:'platform',title:'Platform',blocks:[
      {type:'steps',title:'Employer: choosing a task',items:[
        {file:'recording/01-task-library-business.jpg',title:'Task library, Business tab',text:'Filter by job, skill, difficulty and time limit.'},
        {file:'recording/03-library-marketing-tasks.jpg',title:'One card per scenario',text:'Name, difficulty, job, time limit and a one-line summary.'},
        {file:'recording/04-task-detail.jpg',title:'Task detail',text:'Recommended time, skills measured, and a "Try task out" button.'}]},
      {type:'steps',title:'Candidate: taking a task',items:[
        {file:'recording/08-test-screen.jpg',title:'Three panes',text:'Task brief on the left, AI Assistant in the middle, answer box on the right. Countdown at the top.'},
        {file:'recording/16-second-task-assistant.jpg',title:'Asking the assistant',text:'The assistant reads the task files and answers questions. "Insert response" copies its text into the answer.'},
        {file:'recording/10-submit-confirm.jpg',title:'Submit once',text:'A confirmation explains the answer cannot be changed afterwards.'}]},
      {type:'steps',title:'From Codility\'s product tour',items:[
        {file:'tour/tour-01-task-library.jpg',title:'Pick tasks for the role',text:'Filter to "AI for Business" and a job such as customer success, then add tasks to the assessment.'},
        {file:'tour/tour-02-ai-on.jpg',title:'AI stays switched on',text:'For business tasks, AI assistance is marked "Required for this task". This sample assessment is two tasks, 50 minutes.'},
        {file:'tour/tour-09-interview.jpg',title:'Live interview on the same work',text:'Interviewer and candidate write in one shared document, with the AI Assistant alongside.'}]},
      {type:'prose',title:'What candidates are told',html:'<ul><li>The assistant will help "without completing the task for you", and the conversation is recorded.</li><li>Keyboard and mouse activity is tracked and shared with the hiring team; no video or audio.</li><li>The invitation still calls it "a technical assessment", which does not suit a business task.</li></ul>'}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'prose',title:'Task 1: check an AI report (marketing, 30 minutes)',html:'<p>You are a marketing analyst. Your VP forwards an AI-generated report that recommends moving 60% of the budget and asks you to sanity-check it. You get the report plus five trusted data files. The report contains exactly three errors.</p><p><b>Answer format:</b> for each error, give the claim, the error type, why it is wrong, and the correction.</p>'},
      {type:'table',title:'The three error types',head:['Label','Meaning'],rows:[
        ['Hallucination','The figure has no basis in the source data'],
        ['Methodology error','The data is right but the calculation is wrong'],
        ['Misleading framing','The figure is right but the interpretation is wrong or incomplete']],
        note:'The assistant will quote the report and pull figures on request, but it will not point out problems unless asked about a specific claim.'},
      {type:'gallery',variant:'wide',items:[rec('05-task-brief','The brief'),rec('06-task-materials','Files provided'),rec('07-task-guidelines','Error types and answer format'),rec('08-test-screen','Candidate view')]},
      {type:'prose',title:'Task 2: reply to a vague email (any role, 15 minutes)',html:'<p>A VP forwards a long partnership proposal with one word: "thoughts?" You get the company\'s partner checklist and the email thread. Submit your reply and nothing else.</p><p><b>Judged on:</b> a clear read on whether a recommendation is possible yet, the specific gaps in the proposal, tying those gaps to the company\'s own criteria, a next step, and who does it.</p>'},
      {type:'gallery',variant:'wide',items:[rec('15-second-task-brief','The brief'),rec('16-second-task-assistant','Assistant summarising the checklist'),rec('17-second-task-thread','Assistant quoting the thread'),rec('18-second-task-response','Reply in the answer box')]},
      {type:'steps',title:'Task 3, from Codility\'s product tour: check an AI account summary (customer success, 30 minutes)',items:[
        {file:'tour/tour-03-brief.jpg',title:'The brief',text:'An AI tool says a customer account is healthy and safe to renew. Find three errors in the summary before the renewal call. A document and a usage spreadsheet are attached.'},
        {file:'tour/tour-05-written-answer.jpg',title:'Checking against the data',text:'The spreadsheet opens in a tab beside the brief. The candidate asks the assistant to check a claim against it, then writes up each error.'}]},
      {type:'table',title:'Other tasks in the library',intro:'From the task cards; not opened.',head:['Job','Level','What it asks'],rows:[
        ['Any role','Easy, 15 min','Three venue quotes, one recommendation, under 90 words'],
        ['Any role','Easy, 15 min','Fifteen weekend emails; one needs an answer before a client meeting'],
        ['Customer support','Medium, 20 min','Verify an AI ticket report before a leadership meeting'],
        ['Sales','Hard, 30 min','Verify an AI pipeline report going to the board'],
        ['Marketing','Medium, 20 min','Ad impressions tripled while results fell: what is going on?']],
        note:'Two patterns repeat: "verify this AI report before it reaches a senior person" and "handle this inbox situation with good judgement".'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'steps',title:'A scored report, from Codility\'s product tour',intro:'Codility\'s own walkthrough of a sample candidate; no login needed.',items:[
        {file:'tour/tour-06-score.jpg',title:'Scores',text:'A total score (81%) and a score and time for each task (88% and 74%).'},
        {file:'tour/tour-06b-scored-response.jpg',title:'The scored answer',text:'The candidate\'s three errors, each with claim, error type, explanation and correction, shown beside the task brief.'},
        {file:'tour/tour-07-report.jpg',title:'AI Assistant Chat tab',text:'The whole AI conversation is kept, task by task. The tour states the score comes from the written answer alone.'},
        {file:'tour/tour-08-integrity.jpg',title:'Integrity check',text:'Signals such as tab switches and time away are listed for a person to review; here "No issues".'}]},
      {type:'figure',title:'What we saw',file:'recording/12-report-summary.jpg',caption:'The report right after an empty trial submission: layout only, score pending. Tabs: Summary, Review, Details, Timeline, Interviews, AI Assistant Chat, Follow-up questions.'},
      {type:'table',title:'What a scored report contains',intro:'From Codility\'s public pages and videos; not yet seen in our own account.',head:['Part','What Codility says'],rows:[
        ['Score','The written answer is scored against an expert answer key. No generative AI is used for scoring. Example shown: 82 out of 100.'],
        ['AI conversation','Every prompt and reply, in order'],
        ['AI skills evidence (preview)','Up to five skills, such as checking AI output and giving context, each backed by word-for-word quotes. It does not change the score.'],
        ['Integrity','A risk rating from fixed rules: pasted text, leaving the tab, typing pattern'],
        ['Candidate feedback','Optional: a score breakdown, or up to three strengths and one improvement'],
        ['Comparison','None; no percentile or benchmark yet']],
        note:a('https://www.codility.com/assess-ai-skills-beyond-engineering/','Product page')+' · '+a('https://support.codility.com/hc/en-us/articles/48085620611217-AI-for-Business-Tasks','Help article')+' · '+a('https://www.codility.com/lab/codex-ai-skills-evidence/','AI skills evidence')},
      {type:'gallery',variant:'wide',items:[rec('11-verifying','Submission being checked'),rec('13-report-review','Review tab'),rec('14-report-ai-chat','AI Assistant Chat tab')]}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:"For the team to weigh",cols:[
        {title:"Ideas seen here",items:["A task built on checking AI output before it reaches a senior person.","Trusted source material alongside the AI output.","Three named error types: hallucination, methodology error, misleading framing.","A fixed answer format: claim, error type, why, correction.","An AI helper that answers questions but does not volunteer the answer.","The brief states how the answer is judged."]},
        {title:"Questions to discuss",items:["Is judgement alone enough, or is a knowledge check needed too?","Should written answers be scored by fixed rules, by AI or by people?","Should participants receive feedback by default?","Which term fits this product best: readiness, fluency or literacy?"]}]},
      {type:'prose',title:'Next step',html:'<p>When the trial is extended, complete one task and capture the scored report, including the AI Assistant Chat tab.</p>'}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['Your screen recording of the trial account','https://app.codility.com/','2 November 2026; 18 frames in case-studies/codility/recording'],
        ['AI for Business product page','https://www.codility.com/assess-ai-skills-beyond-engineering/'],
        ['AI for Business tasks (help centre)','https://support.codility.com/hc/en-us/articles/48085620611217-AI-for-Business-Tasks'],
        ['Product tour: AI for Business hiring','https://www.codility.com/product-tours/ai-for-business-hiring/','no login needed'],
        ['Video: Who can actually do the work with AI?','https://www.youtube.com/watch?v=NovOfRlDIX4','1:52'],
        ['Video: Codility AI for Business','https://www.youtube.com/watch?v=2qDAZH6hb4k','1:17'],
        ['AI skills evidence','https://www.codility.com/lab/codex-ai-skills-evidence/'],
        ['Candidate feedback options','https://support.codility.com/hc/en-us/articles/360043826373-Automated-Candidate-Feedback'],
        ['Pricing','https://www.codility.com/pricing/']]},
      {type:'prose',html:'<ul><li>Task briefs are summarised in our own words. Codility marks its tasks as copyrighted; keep these screens inside the team.</li></ul>'}
    ]}
    ],
    zh:{
      product:'AI for Business（商业场景任务，预览版）',
      summary:'面向销售、营销、客服和综合岗位的短篇工作场景任务，配有内置 AI 助手。',
      badges:[['亲身体验：您的屏幕录制'],['Codility 产品导览中的评分报告']],
      glance:[['供应商术语','AI skills（AI 技能）（产品名：AI for Business）'],
        ['AI 相关内容','每项任务均围绕 AI 生成的工作展开'],
        ['实操 AI 使用','任务旁配有 AI 助手；对话被记录'],
        ['检查 AI 输出','在一份 AI 报告中找出并分类三个错误'],
        ['参与者反馈','可选；由雇主决定'],
        ['完成时间','每项任务 15 至 30 分钟']],
      facts:[['15 至 30 分钟','每项任务'],['3 个面板','任务、AI 助手、作答区'],['3 种','AI 错误类型需区分'],['US$20','每次评估，报价']],
      compare:{
        'Who it is for':'雇主筛选销售、营销、客服、财务、产品和综合岗位候选人',
        'Length':'每项任务 15、20 或 30 分钟；一项或多项任务',
        'What it measures':'与 AI 协作时的判断力：AI 失败模式、批判性思维、领域知识',
        'Question formats':'每项任务一个书面作答，有时使用固定模板',
        'AI-specific content':'审核 AI 生成的报告；在 AI 助手帮助下处理收件箱事务',
        'Hands-on AI task':'是。AI 助手可回答关于文件的问题，但不会主动给出答案。',
        'Assessment report':'书面作答评分、完整 AI 对话记录、AI 技能证据引用（预览版）',
        'Feedback to participant':'可选：分数明细，或 AI 生成的优势与一项改进建议',
        'Monitoring':'记录键盘和鼠标活动；摄像头和屏幕监控可选',
        'Price':'报价：500 次评估 US$10,000（每次 US$20）。公开价格：套餐起价 $4,800/年；AI for Business 在企业版中。'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'产品简介',html:'<p>Codility 的任务库中有一个标记为"预览"的 Business 标签页，以 <b>AI for Business</b> 名义销售。每项任务将候选人置于一个逼真的工作场景中，提供若干文件和一个 AI 助手，并对候选人提交的书面判断进行评分。</p>'},
        {type:'two',title:'观察',cols:[
          {title:'包含的内容',items:['面向销售、营销、客服和综合岗位的短篇工作场景（15 至 30 分钟）。','AI 助手位于任务旁边，对话被记录。','一种任务类型要求候选人在 AI 编写的报告中找出并分类错误。','每项任务都说明了评判标准。']},
          {title:'不包含的内容',items:['没有关于 AI 工作原理的知识测验。','提示词写作本身不评分。','不与他人比较；Codility 表示基准数据尚不存在。','处于预览阶段，属于企业版；我们自己的账户中尚未看到评分报告。']}]},
        {type:'callout',html:'<b>证据。</b>截图来自您 11 月 2 日对试用账户的屏幕录制。试用已过期，因此评分报告详情来自 Codility 的公开页面。'}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'kv',title:'概况',items:[['成立时间','2009 年，创始人 Greg Jakacki。CEO：Natalia Panowicz。'],['总部','注册于伦敦；远程优先，在英国、波兰、德国和美国设有办事处。'],['融资','2020 年 1 月 $22m A 轮（Oxx、Kennet Partners），此前自筹十年。'],['规模','团队页面称"少于 100 人"；营收未公开。'],['其他产品','面向软件工程师的招聘测试和在线面试，这是其自 2009 年以来的核心业务。']]},
        {type:'kv',title:'商业模式',items:[['购买者','中大型企业的招聘团队。AI for Business 面向销售、营销、财务、运营、客服和产品岗位。'],['购买原因','在招聘前了解谁能用 AI 解决实际商业问题，并对现有员工进行基准评估。'],['收费方式','套餐起价 $4,800/年；AI for Business 在企业版中按报价收费。'],['给我们的报价','500 次评估 US$10,000，即每次 US$20。']]},
        {type:'prose',title:'雇主信任的原因',html:'<ul><li>答案按固定规则与专家答案对照评分；"没有 AI 模型为候选人评分"（供应商声明）。</li><li>每条提示词都被保留供人工审核。</li><li>有评估科学团队、92 页技术手册和六项效度研究（供应商提供；主要针对工程测试）。</li><li>ISO 27001 和 SOC 2 Type II 安全认证。</li><li>已知客户包括 Zalando 和 Unity；G2 评分 4.6，900+ 条评价。</li></ul>'},
        {type:'timeline',title:'信任建立过程',items:[['2009','作为编程测试公司成立。'],['2020','获得 $22m A 轮投资。'],['2026 年 7 月','AI for Business 以预览版形式发布。'],['2026 年 10 月','AI for Business 被描述为对所有账户开放。']]},
        {type:'kv',title:'组织架构',items:[['评估科学','Tony Mellek，评估科学主管（职业心理学家），配有两名评估科学家。'],['产品与技术','Ilya Tillis，首席产品官；Radu Farcas，首席技术官。'],['商务','Ben Miller，首席营收官：负责销售、客户成功、需求生成、支持和合作伙伴。'],['营销与品牌','定位为"在招聘前了解候选人能用 AI 做什么"。有 Codility Lab 文章、产品导览、短视频和案例研究。'],['营销负责人','未公开营销主管姓名；需求生成向首席营收官汇报。']]},
        {type:'prose',title:'待解问题',html:'<ul><li>AI for Business 于 2026 年 7 月才推出，记录较少。</li><li>已发布的效度证据主要与工程测试相关，而非 AI for Business。</li><li>产品页面称其包含在现有套餐中，而定价页面称仅限企业版。</li><li>该品牌以编程测试闻名；在非技术 HR 买家中的认可度尚未验证。</li></ul>'},
        {type:'links',title:'公司来源',items:[['团队页面','https://www.codility.com/our-team/'],['评估效度','https://www.codility.com/assessment-validity/'],['A 轮公告','https://tech.eu/2020/01/30/codility-seriesa/'],['AI for Business 预览版公告','https://www.codility.com/lab/product-updates/june-updates/'],['定价','https://www.codility.com/pricing/'],['为什么选择 Codility','https://www.codility.com/why-codility/']]}
      ]},
      {id:'platform',title:'平台',blocks:[
        {type:'steps',title:'雇主端：选择任务',items:[
          {file:'recording/01-task-library-business.jpg',title:'任务库，Business 标签页',text:'按职位、技能、难度和时间限制筛选。'},
          {file:'recording/03-library-marketing-tasks.jpg',title:'每个场景一张卡片',text:'名称、难度、职位、时间限制和一行摘要。'},
          {file:'recording/04-task-detail.jpg',title:'任务详情',text:'建议时间、测量的技能，以及"试做任务"按钮。'}]},
        {type:'steps',title:'候选人端：完成任务',items:[
          {file:'recording/08-test-screen.jpg',title:'三个面板',text:'左侧为任务简报，中间为 AI 助手，右侧为作答区。顶部有倒计时。'},
          {file:'recording/16-second-task-assistant.jpg',title:'向助手提问',text:'助手会阅读任务文件并回答问题。"插入回复"可将其文字复制到作答区。'},
          {file:'recording/10-submit-confirm.jpg',title:'一次提交',text:'确认提示说明提交后答案无法更改。'}]},
        {type:'steps',title:'来自 Codility 产品导览',items:[
          {file:'tour/tour-01-task-library.jpg',title:'为岗位选择任务',text:'筛选"AI for Business"和特定职位（如客户成功），然后将任务添加到评估中。'},
          {file:'tour/tour-02-ai-on.jpg',title:'AI 保持开启',text:'对于商业任务，AI 辅助标记为"此任务必需"。此示例评估包含两项任务，共 50 分钟。'},
          {file:'tour/tour-09-interview.jpg',title:'基于相同工作的在线面试',text:'面试官和候选人在同一共享文档中编写，AI 助手在旁协助。'}]},
        {type:'prose',title:'候选人须知',html:'<ul><li>助手将帮助"但不会替你完成任务"，且对话被记录。</li><li>键盘和鼠标活动被跟踪并与招聘团队共享；无视频或音频录制。</li><li>邀请函仍称其为"技术评估"，不适用于商业任务。</li></ul>'}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'prose',title:'任务 1：检查 AI 报告（营销，30 分钟）',html:'<p>你是一名营销分析师。副总裁转发了一份 AI 生成的报告，建议将 60% 的预算重新分配，要求你核实。你获得该报告和五份可信数据文件。报告中恰好包含三个错误。</p><p><b>作答格式：</b>针对每个错误，给出引述、错误类型、为何错误及更正。</p>'},
        {type:'table',title:'三种错误类型',head:['标签','含义'],rows:[
          ['幻觉（Hallucination）','该数据在源数据中没有依据'],
          ['方法论错误（Methodology error）','数据正确但计算有误'],
          ['误导性表述（Misleading framing）','数据正确但解读有误或不完整']],
          note:'助手会根据要求引用报告内容和提取数据，但除非被问到特定内容，否则不会主动指出问题。'},
        {type:'gallery',variant:'wide',items:[rec('05-task-brief','任务简报'),rec('06-task-materials','提供的文件'),rec('07-task-guidelines','错误类型和作答格式'),rec('08-test-screen','候选人视图')]},
        {type:'prose',title:'任务 2：回复一封模糊的邮件（通用岗位，15 分钟）',html:'<p>副总裁转发了一份冗长的合作提案，只附了一个词："thoughts?"你获得公司的合作伙伴审核清单和邮件往来。提交你的回复即可。</p><p><b>评判标准：</b>是否能明确判断目前能否给出建议、提案中的具体缺失、将这些缺失与公司标准对应、下一步行动及执行人。</p>'},
        {type:'gallery',variant:'wide',items:[rec('15-second-task-brief','任务简报'),rec('16-second-task-assistant','助手总结审核清单'),rec('17-second-task-thread','助手引用邮件往来'),rec('18-second-task-response','作答区中的回复')]},
        {type:'steps',title:'任务 3，来自 Codility 产品导览：检查 AI 客户摘要（客户成功，30 分钟）',items:[
          {file:'tour/tour-03-brief.jpg',title:'任务简报',text:'AI 工具称某客户账户状况良好且可续约。在续约电话前找出摘要中的三个错误。附有文档和使用情况电子表格。'},
          {file:'tour/tour-05-written-answer.jpg',title:'与数据核对',text:'电子表格在简报旁边的标签页中打开。候选人要求助手将某项内容与数据核对，然后写出每个错误。'}]},
        {type:'table',title:'任务库中的其他任务',intro:'来自任务卡片；未打开。',head:['职位','难度','任务内容'],rows:[
          ['通用岗位','简单，15 分钟','三份场地报价，选择一个推荐，不超过 90 字'],
          ['通用岗位','简单，15 分钟','十五封周末邮件；其中一封需要在客户会议前回复'],
          ['客户支持','中等，20 分钟','在管理层会议前核实 AI 工单报告'],
          ['销售','困难，30 分钟','核实即将提交董事会的 AI 销售管道报告'],
          ['营销','中等，20 分钟','广告展示量增长两倍但效果下降：怎么回事？']],
          note:'两种模式反复出现："在提交给高层之前核实这份 AI 报告"和"用良好判断力处理收件箱事务"。'}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'steps',title:'评分报告，来自 Codility 产品导览',intro:'Codility 自己的示例候选人演示；无需登录。',items:[
          {file:'tour/tour-06-score.jpg',title:'分数',text:'总分（81%）以及每项任务的分数和用时（88% 和 74%）。'},
          {file:'tour/tour-06b-scored-response.jpg',title:'评分后的作答',text:'候选人找出的三个错误，每个包含引述、错误类型、解释和更正，与任务简报并排显示。'},
          {file:'tour/tour-07-report.jpg',title:'AI 助手对话标签页',text:'整个 AI 对话按任务保留。导览说明分数仅来自书面作答。'},
          {file:'tour/tour-08-integrity.jpg',title:'诚信检查',text:'列出切换标签页和离开时间等信号供人工审核；此处显示"无问题"。'}]},
        {type:'figure',title:'我们看到的',file:'recording/12-report-summary.jpg',caption:'空白试用提交后的报告：仅有布局，分数待出。标签页：摘要、审核、详情、时间线、面试、AI 助手对话、后续问题。'},
        {type:'table',title:'评分报告包含的内容',intro:'来自 Codility 的公开页面和视频；我们自己的账户中尚未见到。',head:['部分','Codility 的说明'],rows:[
          ['分数','书面作答按专家答案对照评分。不使用生成式 AI 评分。示例：100 分中得 82 分。'],
          ['AI 对话','每条提示词和回复，按顺序排列'],
          ['AI 技能证据（预览版）','最多五项技能，如检查 AI 输出和提供背景信息，每项附有逐字引用。不影响分数。'],
          ['诚信','基于固定规则的风险评级：粘贴文本、离开标签页、打字模式'],
          ['候选人反馈','可选：分数明细，或最多三项优势和一项改进建议'],
          ['比较','无；尚无百分位或基准数据']],
          note:a('https://www.codility.com/assess-ai-skills-beyond-engineering/','产品页面')+' · '+a('https://support.codility.com/hc/en-us/articles/48085620611217-AI-for-Business-Tasks','帮助文章')+' · '+a('https://www.codility.com/lab/codex-ai-skills-evidence/','AI 技能证据')},
        {type:'gallery',variant:'wide',items:[rec('11-verifying','正在验证提交'),rec('13-report-review','审核标签页'),rec('14-report-ai-chat','AI 助手对话标签页')]}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队讨论',cols:[
          {title:'此处看到的思路',items:['围绕"在提交给高层之前检查 AI 输出"构建任务。','将可信源材料与 AI 输出并排展示。','三种命名的错误类型：幻觉、方法论错误、误导性表述。','固定的作答格式：引述、错误类型、原因、更正。','AI 助手回答问题但不主动给出答案。','任务简报说明评判标准。']},
          {title:'待讨论的问题',items:['仅靠判断力是否足够，还是需要知识测验？','书面作答应由固定规则、AI 还是人工评分？','参与者是否应默认收到反馈？','哪个术语最适合这个产品：readiness（就绪度）、fluency（流利度）还是 literacy（素养）？']}]},
        {type:'prose',title:'下一步',html:'<p>试用延期后，完成一项任务并获取评分报告，包括 AI 助手对话标签页。</p>'}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['您对试用账户的屏幕录制','https://app.codility.com/','2026 年 11 月 2 日；case-studies/codility/recording 中有 18 帧'],
          ['AI for Business 产品页面','https://www.codility.com/assess-ai-skills-beyond-engineering/'],
          ['AI for Business 任务（帮助中心）','https://support.codility.com/hc/en-us/articles/48085620611217-AI-for-Business-Tasks'],
          ['产品导览：AI for Business 招聘','https://www.codility.com/product-tours/ai-for-business-hiring/','无需登录'],
          ['视频：谁能真正用 AI 完成工作？','https://www.youtube.com/watch?v=NovOfRlDIX4','1:52'],
          ['视频：Codility AI for Business','https://www.youtube.com/watch?v=2qDAZH6hb4k','1:17'],
          ['AI 技能证据','https://www.codility.com/lab/codex-ai-skills-evidence/'],
          ['候选人反馈选项','https://support.codility.com/hc/en-us/articles/360043826373-Automated-Candidate-Feedback'],
          ['定价','https://www.codility.com/pricing/']]},
        {type:'prose',html:'<ul><li>任务简报以我们自己的语言总结。Codility 将其任务标记为版权所有；请将这些截图保留在团队内部。</li></ul>'}
      ]}
      ]
    }
  };
})();
