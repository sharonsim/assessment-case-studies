(function(){
  var rec=function(f,l){return {file:'recording/'+f+'.jpg',label:l}};
  var vid=function(f,l){return {file:'video/'+f+'.jpg',label:l}};
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};
  var H='https://helpcenter.canditech.io/en/articles/';
  // Frames captured from Canditech's YouTube videos; filled in by the capture step.
  var VIDEO={platform:[],questions:[],report:[]};

  var gallery=function(title,items,intro){return items.length?[{type:'gallery',variant:'wide',title:title,intro:intro,limit:4,items:items}]:[]};

  window.CASES.canditech={
    slug:'canditech', name:'Canditech', product:'Job simulations with an AI Literacy Assessment',
    order:4, category:'AI fluency', evidence:'Vendor demo',
    badges:[['Screens from Canditech\'s demo to us (13 October 2026)'],['Plus frames from its YouTube videos'],['No test taken by us yet',true]],
    summary:'Candidates do pieces of real work, and for AI they write actual prompts with ChatGPT or Claude open inside the test.',
    glance:[["Vendor's term","AI literacy; AI skills (literacy, judgment, prompting, validation)"],
      ["AI-specific content","20-question AI literacy quiz plus 3 applied tasks"],
      ["Hands-on AI use","ChatGPT and Claude open inside the test; chat recorded"],
      ["Checking AI output","Tasks ask how the candidate would verify the result"],
      ["Feedback to participant","None by default; report goes to the hiring team"],
      ["Time to complete","About 50 minutes for the two AI sections"]],
    facts:[['20 + 3','AI questions: quiz plus applied tasks'],['50 min','for the two AI sections'],['4 skills','literacy, judgment, prompting, validation'],['500+','ready-made test sections'],['From $150','per month']],
    compare:{
      'Who it is for':'Employers screening job candidates; some internal skills checks',
      'Length':'AI Literacy Assessment: 20-minute quiz plus 30 minutes of applied tasks. Other tests 30 to 90 minutes.',
      'What it measures':'AI literacy, judgment, prompting and validation, alongside job skills',
      'Question formats':'Multiple choice, written answer, spreadsheet task, voice-note brief, video answer',
      'AI-specific content':'AI literacy quiz; write a prompt from a manager\'s voice note; say how you would check the output',
      'Hands-on AI task':'Yes. ChatGPT and Claude open as a side panel; the hiring team sees the conversation.',
      'Assessment report':'Total and section scores, comparison with other takers, per-question scoring, cheating flags, AI chat record',
      'Feedback to participant':'None by default',
      'Monitoring':'Tab switches, pasted text, multiple devices, optional webcam snapshots',
      'Price':'Team $150 and Pro $200 a month; AI tools and AI scoring on Enterprise (custom price)'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>Canditech is a hiring-test platform built on job simulations. It does not try to block AI: it puts ChatGPT and Claude inside the test, tells candidates their prompts are recorded, and shows the conversation to the reviewer.</p><p>Its AI framework has four skills: <b>literacy</b> (how AI works), <b>judgment</b> (when to use it), <b>prompting</b> and <b>validation</b> (checking the result).</p>'},
      {type:'two',title:"Observations",cols:[
        {title:"What it includes",items:["A ready-made AI Literacy Assessment: a quiz plus applied tasks.","Briefs arrive the way work does, such as a manager's voice note or a messy file.","ChatGPT and Claude open inside the test; the chat is recorded for the reviewer.","The report shows marks per question, pasted text and time away from the tab."]},
        {title:"What it does not include",items:["No feedback to the person taking the test.","No practice round or public sample questions.","Scores are compared only with other takers of the same test.","Built-in AI tools and AI scoring are on the top plan only."]}]},
      {type:'callout',html:'<b>Evidence.</b> Screens are from the recording of Canditech\'s demo to us, in a demo account branded for Walnut Education. We have not taken a test ourselves, so product claims are the vendor\'s.'}
    ]},
    {"id":"company","title":"Company","blocks":[{"type":"kv","title":"Snapshot","items":[["Founded","2019, Tel Aviv, Israel."],["Founders","Guy Barel (CEO), Nir Dovrat (President and CTO), Knaan Braz."],["Funding","$9m seed round in June 2022, led by Insight Partners with StageOne Ventures. No later round found."],["Size","11 to 50 employees per directories; revenue not published."],["What else it sells","500+ ready-made tests, an AI test builder, AI scoring, video interviews, cheating prevention."]]},{"type":"kv","title":"Business model","items":[["Who buys","Hiring teams and hiring managers, from small teams to enterprise."],["Why they buy","To hire on skills instead of CVs, and to see how candidates actually use AI. Claims 50% shorter time to hire (vendor figure)."],["How it charges","Team $150 and Pro $200 a month for 100 candidates a year; Enterprise by quote. A free start is offered."],["Where the AI features sit","Monitored ChatGPT and AI scoring are listed under Enterprise."]]},{"type":"prose","title":"Why employers trust it","html":"<ul><li>Tasks look like the real job, so results are easy to relate to the role.</li><li>The candidate's full AI conversation is logged for the reviewer.</li><li>Cheating signals: pasted text, tab switching, multiple devices.</li><li>Tests developed by in-house experts led by Dr Moran Sela, Head of Test Development (vendor statement).</li><li>Customer logos include monday.com, EY, Wix, Fiverr and Payoneer; review-site badges on G2 and Capterra.</li></ul>"},{"type":"timeline","title":"How that trust was built","items":[["2019","Founded."],["2022","$9m seed round; monday.com and EY quoted as customers."],["2025","Built-in ChatGPT for candidates described in a sponsored article (October)."],["2026","AI skills assessment article (February) and AI skills webinar (August)."]]},{"type":"kv","title":"How it is organised","items":[["Assessment science","Dr Moran Sela, Head of Test Development, with subject experts."],["Product and technology","Eyal Badash, VP R&D; Nir Dovrat, President and CTO."],["Commercial","Ellie Angell, Head of Customer Success (she ran our demo). No sales leader named publicly; 40+ recruiting-system integrations as partner channels."],["Marketing and brand","Positioned as \"The Skill Assessment Platform for the AI-age\". Blog, webinars, YouTube, review sites and sponsored articles."],["Who leads marketing","Hila Melamed, Director of Marketing; Lena Sernoff, Head of Content."]]},{"type":"prose","title":"Open questions","html":"<ul><li>Small, seed-stage company with no funding announced since 2022.</li><li>No published validity or reliability figures and no technical manual; its validity page cites general research.</li><li>How the AI scoring works and how it is checked for bias is not described.</li></ul>"},{"type":"links","title":"Company sources","items":[["Company page","https://www.canditech.io/company/"],["Seed round announcement (Insight Partners)","https://www.insightpartners.com/ideas/canditech-raises-9-million-seed-round-from-insight-partners-and-stageone-ventures-to-create-a-world-without-resumes/"],["Pricing","https://www.canditech.io/pricing-md/"],["Validity and reliability page","https://www.canditech.io/validity-and-reliability-in-assessments/"],["AI skills assessment article","https://www.canditech.io/blog/ai-skill-assessment-ai-skills-test/"]]}]},
    {id:'platform',title:'Platform',blocks:[
      {type:'steps',title:'Candidate: before the test',items:[
        {file:'recording/02-welcome.jpg',title:'Branded welcome page',text:'Company logo, a welcome message and video, and the total time.'},
        {file:'recording/03-instructions.jpg',title:'Instructions',text:'No pausing, one tab only, autosave, and a note that the built-in ChatGPT use is reviewed by the hiring team.'},
        {file:'recording/04-proctoring-rules.jpg',title:'Monitoring rules',text:'Tab switches and pasted text are reported; webcam snapshots may be taken.'},
        {file:'recording/05-summary-and-details.jpg',title:'Section list and details',text:'A table of sections with format and time, then name, email and acceptance of terms.'}]},
      {type:'steps',title:'Candidate: during the test',items:[
        {file:'recording/10-spreadsheet-task.jpg',title:'Test screen',text:'Sections shown as steps across the top, a countdown in the corner, and ChatGPT and Claude buttons on the right edge.'},
        {file:'recording/06-tab-change-warning.jpg',title:'Leaving the tab',text:'A pop-up says the tab change was detected and the hiring team is monitoring it.'},
        {file:'recording/07-submit-confirm.jpg',title:'Finishing a section',text:'A confirmation before each section is submitted.'}]},
      {type:'steps',title:'Employer side',items:[
        {file:'recording/01-dashboard.jpg',title:'Assessments dashboard',text:'One card per test with average score, average minutes, candidates and a score chart.'},
        {file:'recording/08-assessment-builder.jpg',title:'AI Literacy Assessment',text:'Built from sections: a 20-question AI literacy quiz and three applied tasks on judgment, prompting and validation. Settings for welcome page, branding, monitoring and language.'},
        {file:'video/tour-test-library.jpg',title:'Test library',text:'Ready-made sections by category, each with its length, difficulty and a preview. From the product tour video.'}]}
    ].concat(gallery('From Canditech\'s product tour video',VIDEO.platform,'Frames from the official YouTube tour.'))},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'figure',title:'AI prompting: write a prompt from a voice note',file:'recording/13-ai-prompt-voice-note.jpg',caption:'Listen to a 34-second voice note from your manager, then write the single prompt you would give an AI tool to draft a professional email to a client.'},
      {type:'table',title:'AI tasks Canditech demonstrates',head:['Task','What the candidate does'],rows:[
        ['AI literacy quiz','20 multiple-choice questions on how AI tools work, their risks and which tasks suit them'],
        ['Prompt from a voice note','Write the prompt for a client email, from a spoken brief'],
        ['Prepare data with AI','Write the first prompt to clean a messy dataset, then describe how you would check the result'],
        ['Marketing plan with AI','Say which AI tool you would use for which part of the job, and why'],
        ['Customer success','Pick the task where AI adds most value and justify it']],
        note:'The first two were seen in the demo recording; the rest are from Canditech\'s '+a('https://www.youtube.com/watch?v=elpn5iotbaY&t=998s','AI-skills webinar')+'.'},
      {type:'steps',title:'More AI tasks, from Canditech\'s webinar',items:[
        {file:'video/webinar-ai-literacy-quiz.jpg',title:'AI literacy quiz',text:'Multiple-choice questions such as what a generative AI model does and what its main limitation is.'},
        {file:'video/webinar-data-prompt-task.jpg',title:'Prompt, then validate',text:'Write the first prompt you would use to clean a messy dataset. The next question asks how you would check the AI\'s result.'}]},
      {type:'steps',title:'Other non-technical tasks in the demo',items:[
        {file:'recording/10-spreadsheet-task.jpg',title:'Spreadsheet scenario',text:'It is your first day as an analyst: fill in the missing cells of a campaign report inside the test.'},
        {file:'recording/11-email-follow-up.jpg',title:'Email follow-up',text:'Then write an email to your manager with your insights and suggested actions.'},
        {file:'recording/12-marketing-plan-brief.jpg',title:'Marketing plan',text:'Watch a short video brief, then explain how you would plan the campaign for a given budget and targets.'}]}
    ].concat(gallery('From Canditech\'s AI-skills webinar',VIDEO.questions,'Frames from the official YouTube webinar demo.'))},
    {id:'report',title:'Assessment report',blocks:[
      {type:'figure',title:'The candidate report',file:'recording/21-report-score.jpg',caption:'A total score, a score and time for each section, and how each compares with other candidates. Buttons to proceed, export and share.'},
      {type:'steps',title:'What else the reviewer sees',items:[
        {file:'recording/25-scoring-details.jpg',title:'Marks per question',text:'For the spreadsheet task, each cell is marked right or wrong, with the score and time taken.'},
        {file:'recording/22-proctoring-insights.jpg',title:'Monitoring summary',text:'Four checks, each flagged or cleared: suspicious paste, tab switching, multiple devices, webcam snapshots.'},
        {file:'recording/23-paste-timeline.jpg',title:'Pasted text',text:'What was pasted and when. The reviewer decides whether it counts as improper.'},
        {file:'recording/24-tab-switching.jpg',title:'Leaving the tab',text:'Which section, how many times and for how long.'},
        {file:'recording/20-candidates-list.jpg',title:'All candidates',text:'Everyone who took the test, with status and score.'}]},
      {type:'steps',title:'How written answers are scored by AI',intro:'From Canditech\'s product tour video.',items:[
        {file:'video/tour-ai-scoring-rules.jpg',title:'Scoring rules',text:'The employer writes plain rules, such as "answer mentions a refund for the customer". Each rule is marked pass or fail.'},
        {file:'video/tour-ai-scoring-examples.jpg',title:'Example answers',text:'Or the employer gives sample answers with a star rating to teach the scoring.'}]},
      {type:'prose',title:'Also in the report',html:'<ul><li><b>AI and search record:</b> the candidate\'s full ChatGPT or Claude conversation, and web searches, per section.</li><li><b>AI scoring results:</b> a star rating with the reasoning shown; a person can override it.</li><li><b>Feedback to the candidate:</b> none found. An "interview mode" hides scores so the report can be shown to the candidate.</li></ul>'}
    ].concat(gallery('From Canditech\'s videos',VIDEO.report,'Frames from the official YouTube tour and webinar.'))},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:"For the team to weigh",cols:[
        {title:"Ideas seen here",items:["A short knowledge quiz combined with applied tasks.","Briefs given as a voice note or a messy file.","Asking for the prompt and for how the result would be checked.","AI allowed inside the test, with the chat kept as evidence.","Marks shown per question."]},
        {title:"Questions to discuss",items:["Should participants receive feedback, and how much?","Is recording the AI chat acceptable to our participants?","What should scores be compared against?","Which term fits this product best: readiness, fluency or literacy?"]}]},
      {type:'prose',title:'Next step',html:'<p>Canditech offers a free start. Taking the AI Literacy Assessment ourselves would replace the vendor demo with first-hand evidence.</p>'}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['Recording of Canditech\'s demo to us','https://wrpnn3mat2.feishu.cn/wiki/JFJHwMyiWiuS2skdj6UcP4tJnRc','13 October 2026, 28 minutes; 18 frames in case-studies/canditech/recording'],
        ['Canditech Product Tour (YouTube)','https://www.youtube.com/watch?v=WYT4jZUngNc','23:00'],
        ['Evaluating AI Skills: A Practical Framework (YouTube)','https://www.youtube.com/watch?v=elpn5iotbaY','58:41'],
        ['Pricing','https://www.canditech.io/pricing/'],
        ['AI Literacy test (library page)','https://www.canditech.io/test-library/ai-literacy-intermediate-knowledge-test/'],
        ['How monitoring works',H+'8679988-how-does-proctoring-work-in-canditech'],
        ['Built-in ChatGPT, Claude and search',H+'11860695-what-are-the-embedded-chatgpt-claude-and-google-search-features-in-canditech'],
        ['Reviewing a candidate session',H+'8679897-how-do-you-review-and-analyze-a-candidate-s-session-in-canditech'],
        ['How AI scoring works',H+'13762380-how-does-ai-auto-scoring-work-in-canditech']]},
      {type:'prose',html:'<ul><li>The demo also showed coding and database tasks; they are left out because this review covers non-technical roles.</li><li>Demo data in the report (scores, "better than 100%") comes from a preview account and is not a real candidate.</li></ul>'}
    ]}
    ],
    zh:{
      product:'岗位模拟测试，含 AI 素养评估',
      summary:'候选人完成实际工作任务，AI 部分可在测试内直接使用 ChatGPT 或 Claude 撰写提示词。',
      badges:[['截图来自 Canditech 向我们的演示（2026年10月13日）'],['另含其 YouTube 视频截图'],['我们尚未亲自参加测试',true]],
      glance:[['供应商术语','AI literacy（AI 素养）；AI skills（素养、判断、提示词、验证）'],
        ['AI 专属内容','20 题 AI 素养测验加 3 项应用任务'],
        ['实操 AI 使用','ChatGPT 和 Claude 在测试内开放；对话记录被保存'],
        ['检查 AI 输出','任务要求候选人说明如何验证结果'],
        ['参与者反馈','默认无反馈；报告发送给招聘团队'],
        ['完成时间','两个 AI 部分约 50 分钟']],
      facts:[['20 + 3','AI 题目：测验加应用任务'],['50 分钟','两个 AI 部分'],['4 项技能','素养、判断、提示词、验证'],['500+','现成测试单元'],['$150 起','每月']],
      compare:{
        'Who it is for':'用于筛选求职者的雇主；部分内部技能检查',
        'Length':'AI 素养评估：20 分钟测验加 30 分钟应用任务。其他测试 30 至 90 分钟。',
        'What it measures':'AI 素养、判断、提示词和验证，以及岗位技能',
        'Question formats':'选择题、书面作答、电子表格任务、语音简报、视频作答',
        'AI-specific content':'AI 素养测验；根据经理语音简报撰写提示词；说明如何检查输出',
        'Hands-on AI task':'是。ChatGPT 和 Claude 作为侧边栏开放；招聘团队可看到对话。',
        'Assessment report':'总分和各部分得分、与其他参考者对比、逐题评分、作弊标记、AI 对话记录',
        'Feedback to participant':'默认无反馈',
        'Monitoring':'切换标签页、粘贴文本、多设备、可选摄像头拍照',
        'Price':'Team $150、Pro $200 每月；AI 工具和 AI 评分在 Enterprise 版（定制价格）'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'这是什么',html:'<p>Canditech 是一个基于岗位模拟的招聘测试平台。它不封锁 AI，而是将 ChatGPT 和 Claude 内置在测试中，告知候选人其提示词会被记录，并将对话展示给评审者。</p><p>其 AI 框架包含四项技能：<b>素养</b>（AI 如何运作）、<b>判断</b>（何时使用）、<b>提示词</b>和<b>验证</b>（检查结果）。</p>'},
        {type:'two',title:'观察',cols:[
          {title:'包含内容',items:['现成的 AI 素养评估：测验加应用任务。','任务简报以实际工作方式呈现，如经理的语音备忘录或杂乱的文件。','ChatGPT 和 Claude 在测试内开放；对话记录供评审者查看。','报告显示逐题得分、粘贴文本和离开标签页的时间。']},
          {title:'未包含内容',items:['不向参考者提供反馈。','无练习轮或公开样题。','得分仅与同一测试的其他参考者对比。','内置 AI 工具和 AI 评分仅在最高版本提供。']}]},
        {type:'callout',html:'<b>证据。</b>截图来自 Canditech 向我们演示的录像，演示账户以 Walnut Education 品牌呈现。我们尚未亲自参加测试，因此产品声明均为供应商提供。'}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'kv',title:'概况',items:[['成立时间','2019年，以色列特拉维夫。'],['创始人','Guy Barel（CEO）、Nir Dovrat（总裁兼 CTO）、Knaan Braz。'],['融资','2022年6月完成 $9m 种子轮，由 Insight Partners 领投，StageOne Ventures 参投。此后未发现新一轮融资。'],['规模','据目录11至50人；收入未公开。'],['其他产品','500+ 现成测试、AI 测试构建器、AI 评分、视频面试、作弊防护。']]},
        {type:'kv',title:'商业模式',items:[['谁在购买','招聘团队和招聘经理，从小团队到企业级。'],['购买原因','基于技能而非简历招聘，并且观察候选人实际如何使用 AI。声称缩短 50% 招聘时间（供应商数据）。'],['收费方式','Team $150、Pro $200 每月，含 100 个候选人/年；Enterprise 报价。提供免费试用。'],['’AI 功能位置','监控式 ChatGPT 和 AI 评分均列在 Enterprise 版下。']]},
        {type:'prose',title:'雇主为何信任它',html:'<ul><li>任务贴近实际工作，结果易于与岗位关联。</li><li>候选人的完整 AI 对话记录供评审者查看。</li><li>作弊信号：粘贴文本、切换标签页、多设备。</li><li>测试由内部专家开发，由测试开发负责人 Dr Moran Sela 领导（供应商声明）。</li><li>客户包括 monday.com、EY、Wix、Fiverr 和 Payoneer；在 G2 和 Capterra 上获评价徽章。</li></ul>'},
        {type:'timeline',title:'信任建立过程',items:[['2019','成立。'],['2022','$9m 种子轮；monday.com 和 EY 作为客户被引用。'],['2025','10月，赞助文章描述了候选人内置 ChatGPT 功能。'],['2026','2月发布 AI 技能评估文章；8月举办 AI 技能网络研讨会。']]},
        {type:'kv',title:'组织架构',items:[['评估科学','Dr Moran Sela，测试开发负责人，配合各领域专家。'],['产品与技术','Eyal Badash，研发副总裁；Nir Dovrat，总裁兼 CTO。'],['商务','Ellie Angell，客户成功负责人（她主持了我们的演示）。未公开披露销售负责人；40+ 招聘系统集成作为合作渠道。'],['市场与品牌','定位为“AI 时代的技能评估平台”。通过博客、网络研讨会、YouTube、评价网站和赞助文章推广。'],['市场负责人','Hila Melamed，市场总监；Lena Sernoff，内容负责人。']]},
        {type:'prose',title:'待解问题',html:'<ul><li>小型种子期公司，自 2022 年起未再宣布新融资。</li><li>未发布效度或信度数据，无技术手册；其效度页面引用的是一般性研究。</li><li>未说明 AI 评分的工作原理及其偏差检查方式。</li></ul>'},
        {type:'links',title:'公司来源',items:[['公司页面','https://www.canditech.io/company/'],['种子轮公告（Insight Partners）','https://www.insightpartners.com/ideas/canditech-raises-9-million-seed-round-from-insight-partners-and-stageone-ventures-to-create-a-world-without-resumes/'],['定价','https://www.canditech.io/pricing-md/'],['效度与信度页面','https://www.canditech.io/validity-and-reliability-in-assessments/'],['AI 技能评估文章','https://www.canditech.io/blog/ai-skill-assessment-ai-skills-test/']]}
      ]},
      {id:'platform',title:'平台',blocks:[
        {type:'steps',title:'候选人：测试前',items:[
          {file:'recording/02-welcome.jpg',title:'品牌化欢迎页',text:'公司标志、欢迎词和视频，以及总时间。'},
          {file:'recording/03-instructions.jpg',title:'说明',text:'不可暂停、只能使用一个标签页、自动保存，并注明内置 ChatGPT 的使用情况将由招聘团队审查。'},
          {file:'recording/04-proctoring-rules.jpg',title:'监控规则',text:'切换标签页和粘贴文本会被报告；可能拍摄摄像头快照。'},
          {file:'recording/05-summary-and-details.jpg',title:'章节列表和详情',text:'包含格式和时间的章节表格，然后是姓名、邮箱和条款接受。'}]},
        {type:'steps',title:'候选人：测试中',items:[
          {file:'recording/10-spreadsheet-task.jpg',title:'测试界面',text:'章节以步骤形式显示在顶部，角落有倒计时，右侧边缘有 ChatGPT 和 Claude 按钮。'},
          {file:'recording/06-tab-change-warning.jpg',title:'离开标签页',text:'弹窗提示已检测到标签页切换，招聘团队正在监控。'},
          {file:'recording/07-submit-confirm.jpg',title:'完成章节',text:'每个章节提交前的确认。'}]},
        {type:'steps',title:'雇主端',items:[
          {file:'recording/01-dashboard.jpg',title:'评估仪表板',text:'每个测试一张卡片，显示平均分、平均时间、候选人数和得分图表。'},
          {file:'recording/08-assessment-builder.jpg',title:'AI 素养评估',text:'由章节组成：20 题 AI 素养测验和三项关于判断、提示词和验证的应用任务。可设置欢迎页、品牌、监控和语言。'},
          {file:'video/tour-test-library.jpg',title:'测试库',text:'按类别分类的现成章节，每个有时长、难度和预览。来自产品导览视频。'}]}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'figure',title:'AI 提示词：根据语音简报撰写提示词',file:'recording/13-ai-prompt-voice-note.jpg',caption:'收听经理的 34 秒语音简报，然后写出你会给 AI 工具的单一提示词，用于起草一封给客户的专业邮件。'},
        {type:'table',title:'Canditech 演示的 AI 任务',head:['任务','候选人做什么'],rows:[
          ['AI 素养测验','20 道关于 AI 工具工作原理、风险和适用任务的选择题'],
          ['根据语音简报写提示词','根据口头简报写出客户邮件的提示词'],
          ['用 AI 准备数据','写出清理杂乱数据集的第一个提示词，然后描述如何检查结果'],
          ['用 AI 制定营销计划','说明你会用哪个 AI 工具完成哪部分工作，以及原因'],
          ['客户成功','选择 AI 最能增加价值的任务并说明理由']],
          note:'前两项在演示录像中看到；其余来自 Canditech 的 '+a('https://www.youtube.com/watch?v=elpn5iotbaY&t=998s','AI 技能网络研讨会')+'。'},
        {type:'steps',title:'更多 AI 任务，来自 Canditech 的网络研讨会',items:[
          {file:'video/webinar-ai-literacy-quiz.jpg',title:'AI 素养测验',text:'选择题，如生成式 AI 模型的作用和主要局限性。'},
          {file:'video/webinar-data-prompt-task.jpg',title:'提示词，然后验证',text:'写出你清理杂乱数据集的第一个提示词。下一题要求说明你将如何检查 AI 的结果。'}]},
        {type:'steps',title:'演示中的其他非技术任务',items:[
          {file:'recording/10-spreadsheet-task.jpg',title:'电子表格场景',text:'你作为分析师的第一天：在测试内填写营销报告的缺失单元格。'},
          {file:'recording/11-email-follow-up.jpg',title:'邮件跟进',text:'然后给经理写一封邮件，说明你的见解和建议行动。'},
          {file:'recording/12-marketing-plan-brief.jpg',title:'营销计划',text:'观看一段简短的视频简报，然后解释你将如何在给定预算和目标下规划营销活动。'}]}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'figure',title:'候选人报告',file:'recording/21-report-score.jpg',caption:'总分、各章节得分和时间，以及与其他候选人的对比。并有继续、导出和分享按钮。'},
        {type:'steps',title:'评审者还能看到什么',items:[
          {file:'recording/25-scoring-details.jpg',title:'逐题得分',text:'对于电子表格任务，每个单元格标记对错，显示得分和用时。'},
          {file:'recording/22-proctoring-insights.jpg',title:'监控摘要',text:'四项检查，每项标记或清除：可疑粘贴、标签页切换、多设备、摄像头快照。'},
          {file:'recording/23-paste-timeline.jpg',title:'粘贴文本',text:'粘贴了什么、何时粘贴。由评审者判断是否属于不当行为。'},
          {file:'recording/24-tab-switching.jpg',title:'离开标签页',text:'哪个章节、多少次、多长时间。'},
          {file:'recording/20-candidates-list.jpg',title:'所有候选人',text:'所有参加测试的人，显示状态和得分。'}]},
        {type:'steps',title:'AI 如何评分书面答案',intro:'来自 Canditech 产品导览视频。',items:[
          {file:'video/tour-ai-scoring-rules.jpg',title:'评分规则',text:'雇主编写简单规则，如“答案提到了给客户退款”。每条规则标记通过或未通过。'},
          {file:'video/tour-ai-scoring-examples.jpg',title:'示例答案',text:'或者雇主提供带星级评分的示例答案来训练评分。'}]},
        {type:'prose',title:'报告中还有',html:'<ul><li><b>AI 和搜索记录：</b>候选人每个章节的完整 ChatGPT 或 Claude 对话和网络搜索。</li><li><b>AI 评分结果：</b>星级评分及理由；人工可以覆盖。</li><li><b>候选人反馈：</b>未发现。“面试模式”可隐藏得分，以便将报告展示给候选人。</li></ul>'}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队考量',cols:[
          {title:'这里看到的思路',items:['短知识测验与应用任务结合。','任务简报以语音简报或杂乱文件形式呈现。','要求写出提示词并说明如何检查结果。','测试内允许使用 AI，对话作为证据保留。','显示逐题得分。']},
          {title:'待讨论的问题',items:['参与者是否应获得反馈，获得多少？','记录 AI 对话对我们的参与者是否可接受？','得分应与什么进行对比？','哪个术语最适合该产品：readiness、fluency 还是 literacy？']}]},
        {type:'prose',title:'下一步',html:'<p>Canditech 提供免费试用。亲自参加 AI 素养评估可以将供应商演示替换为亲身体验证据。</p>'}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['Canditech 向我们演示的录像','https://wrpnn3mat2.feishu.cn/wiki/JFJHwMyiWiuS2skdj6UcP4tJnRc','2026年10月13日，28分钟；18帧截图位于 case-studies/canditech/recording'],
          ['Canditech 产品导览（YouTube）','https://www.youtube.com/watch?v=WYT4jZUngNc','23:00'],
          ['评估 AI 技能：实用框架（YouTube）','https://www.youtube.com/watch?v=elpn5iotbaY','58:41'],
          ['定价','https://www.canditech.io/pricing/'],
          ['AI 素养测试（库页面）','https://www.canditech.io/test-library/ai-literacy-intermediate-knowledge-test/'],
          ['监控如何运作',H+'8679988-how-does-proctoring-work-in-canditech'],
          ['内置 ChatGPT、Claude 和搜索',H+'11860695-what-are-the-embedded-chatgpt-claude-and-google-search-features-in-canditech'],
          ['审查候选人场次',H+'8679897-how-do-you-review-and-analyze-a-candidate-s-session-in-canditech'],
          ['AI 评分如何运作',H+'13762380-how-does-ai-auto-scoring-work-in-canditech']]},
        {type:'prose',html:'<ul><li>演示还展示了编程和数据库任务；因本次评审覆盖非技术岗位，故省略。</li><li>报告中的演示数据（得分、“优于 100%”）来自预览账户，并非真实候选人。</li></ul>'}
      ]}
      ]
    }
  };
})();
