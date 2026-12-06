(function(){
  var EX='https://aisa.to';
  var a=function(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'};

  window.CASES.aisa={
    slug:'aisa', name:'AISA', product:'AI Fluency Assessment',
    order:6, category:'AI fluency', evidence:'First-hand',
    badges:[['Conversational assessment, not a quiz: 14 minutes in our test'],['Free assessment and certificate; $19 AI Fluency Map; enterprise custom'],['No live AI tool used by the candidate during the assessment',true]],
    summary:'A conversational AI fluency assessment that scores five dimensions through an adaptive behavioural interview, using a dual-track architecture with a separate evaluator AI and Claude Opus calibration.',
    glance:[['Vendor\'s term','AI fluency (uses the term explicitly throughout)'],
      ['AI-specific content','Five dimensions: prompting and communication, critical thinking, technical understanding, workflow and application, safety and responsibility'],
      ['Hands-on AI use','No: the candidate talks about AI use, not inside a live AI tool'],
      ['Checking AI output','Critical thinking dimension includes evaluating AI-generated outputs'],
      ['Feedback to participant','Yes: full report with persona, dimension scores, criteria breakdown, evidence quotes and personalised growth plan; free'],
      ['Time to complete','20 to 40 minutes']],
    facts:[['5','scored dimensions, 11 criteria'],['55/100','our test score (Developing tier, The Tactician)'],['14 min','our assessment length, 14 turns'],['3,800+','assessments completed'],['Free','assessment and certificate; paid add-ons from $19']],
    compare:{
      'Who it is for':'Individuals assessing their own AI fluency; enterprise teams benchmarking workforce AI skills',
      'Length':'20 to 40 minutes (adaptive conversation)',
      'What it measures':'Prompting and communication (23%), critical thinking (22%), technical understanding (20%), workflow and application (25%), safety and responsibility (10%)',
      'Question formats':'Adaptive conversation with an AI interviewer; no multiple-choice questions',
      'AI-specific content':'Dedicated AI fluency assessment covering five dimensions and 11 criteria, designed for all roles',
      'Hands-on AI task':'No: the candidate discusses AI use in conversation, but does not interact with a live AI tool during the assessment',
      'Assessment report':'Full report: AI persona, composite score 0 to 100, five-dimension breakdown, 11 criteria scores, evidence quotes from the conversation, personalised growth plan',
      'Feedback to participant':'Yes: comprehensive free report with persona, scores, strengths, gaps and growth plan',
      'Monitoring':'Integrity flags built into the dual-track architecture; claims 98% same or adjacent tier on retest',
      'Price':'Free assessment and certificate. AI Fluency Map $19 (one-time). AI Coach $19 per month. Master bundle $49. Enterprise pricing by request.'
    },
    tabs:[
    {id:'overview',title:'Overview',blocks:[
      {type:'prose',title:'What it is',html:'<p>AISA is a conversational AI fluency assessment that measures how well someone actually works with AI. Instead of multiple-choice questions, it runs a 20-to-40-minute adaptive behavioural interview: a conversationalist AI asks about real AI use, while a separate evaluator AI silently scores every response against a published rubric of 11 criteria across five dimensions.</p><p>The result is a composite AISA Score (0 to 100), an AI persona (one of ten types), and a detailed report with dimension breakdowns, evidence quotes and a personalised growth plan. The assessment, report and LinkedIn certificate are free.</p>'},
      {type:'two',title:'Observations',cols:[
        {title:'What it includes',items:['A published, auditable rubric with 11 criteria and five weighted dimensions.','Conversational format that adapts to role and depth, not a fixed question bank.','Free assessment, full report and LinkedIn-ready certificate.','Claims 93% overlap with Anthropic\'s AI Fluency Index and 100% coverage of the US DOL AI Literacy Framework.','Dual-track architecture separating conversation from evaluation for objectivity.','3,800+ assessments completed with 89.5% completion rate.']},
        {title:'What it does not include',items:['No hands-on AI task: candidates talk about AI use, not use a live AI tool.','No published validity coefficients, reliability data or technical manual.','Very new company (founded 2026) with no disclosed funding.','Enterprise product is early: team dashboard described but not publicly demonstrated.','No published adverse-impact data or fairness audits.']}]},
      {type:'figure',file:'site/hero.jpg',caption:'AISA\'s home page: the assessment runs as an adaptive conversation with an AI interviewer, not a quiz. The chat preview shows the conversational interface candidates interact with.'},
      {type:'callout',html:'<b>Evidence.</b> First-hand: we completed the full assessment (scored 55 out of 100, Developing tier, The Tactician persona). Assessment screenshots and report below. Also desk research from AISA\'s product pages, methodology page, sample reports, blog and AI Fluency Index.'}
    ]},
    {id:'company',title:'Company',blocks:[
      {type:'kv',title:'Snapshot',items:[
        ['Founded','2026, United Kingdom.'],
        ['Founder','Ozan Dagdeviren (CEO).'],
        ['Funding','Not disclosed; no publicly announced funding rounds.'],
        ['Size','Small (startup; team size not published).'],
        ['Scale','3,800+ assessments completed. Claims professionals from Google, Apple, Mondelez, Reckitt, NY State Office, Cox Communications, Teva UK.'],
        ['What else it sells','AI Fluency Map ($19 one-time), AI Coach on WhatsApp ($19 per month), Master bundle ($49), enterprise team assessments.']]},
      {type:'kv',title:'Business model',items:[
        ['Who buys','Individuals (free assessment) and enterprise teams (custom pricing).'],
        ['Why they buy','To benchmark AI fluency with a conversational assessment that is more valid than quizzes (vendor claim).'],
        ['How it charges','Freemium: assessment and certificate are free. Revenue from AI Fluency Map, AI Coach and enterprise contracts.'],
        ['Where the AI features sit','The assessment itself is an AI product: conversational AI interviewer with AI evaluator and AI calibration.']]},
      {type:'prose',title:'Why employers trust it',html:'<ul><li>Published, auditable rubric with 11 criteria and scoring methodology openly documented.</li><li>Claims cross-referencing against Anthropic\'s AI Fluency Index (93%), US DOL AI Literacy Framework (100% of 25 sub-competencies) and Alan Turing Institute AI Skills for Business (15 of 16 skills).</li><li>UKAI (UK AI) member (vendor claim).</li><li>Advisory board includes Mehmet Yalcin (The Guardian), Andrew Olaleye (Remarkable AI), Dilan Yamunar (EY), Basima Tewfik (MIT Sloan).</li><li>No published validity coefficients, peer-reviewed research or independent audits.</li></ul>'},
      {type:'timeline',title:'How that trust was built',items:[
        ['2026','AISA founded in the UK by Ozan Dagdeviren.'],
        ['2026','AI Fluency Assessment launched (free, conversational format).'],
        ['2026','AI Fluency Index launched with monthly benchmarking reports (N = 1,800+).'],
        ['2026','Enterprise product (AISA for Teams) announced.'],
        ['November 2026','AI Fluency Index November 2026 edition published.']]},
      {type:'kv',title:'How it is organised',items:[
        ['Assessment science','Methodology published on the website. Advisory board with academic and industry figures. No named I/O psychologists or psychometricians.'],
        ['Product and technology','Dual-track AI architecture (conversationalist + evaluator). Claude Opus calibration pass. Built on behavioural science principles (vendor claim).'],
        ['Commercial','Freemium model for individuals; enterprise sales for teams.'],
        ['Marketing and brand','Positioned as the credible alternative to AI quizzes. Active blog, AI Fluency Index benchmarking reports, methodology page.']]},
      {type:'prose',title:'Open questions',html:'<ul><li>No published validity coefficients, reliability data or technical manual.</li><li>No disclosed funding; long-term viability of a free product from an unfunded startup.</li><li>No published adverse-impact or fairness data.</li><li>Advisory board is named but their specific contributions to assessment design are not described.</li></ul>'},
      {type:'links',title:'Company sources',items:[
        ['About AISA',EX+'/about'],
        ['Methodology',EX+'/methodology'],
        ['Enterprise (AISA for Teams)',EX+'/ai-fluency-for-teams']]}
    ]},
    {id:'platform',title:'Platform',blocks:[
      {type:'table',title:'The five dimensions',head:['Dimension','Weight','What it measures'],rows:[
        ['Prompting & communication','23%','Giving AI clear context, constraints and examples. Refining across turns. Prompt design, iterative dialogue, context and memory management.'],
        ['Critical thinking','22%','Evaluating AI outputs for accuracy, bias and relevance. Source verification, output assessment, limitation awareness.'],
        ['Technical understanding','20%','Knowing how AI tools work, their capabilities and limits. Tool landscape awareness, capability boundaries, integration patterns.'],
        ['Workflow & application','25%','Applying AI to real work: task selection, process integration, output quality. Task-AI fit, process design, quality assurance.'],
        ['Safety & responsibility','10%','Using AI ethically and safely: data privacy, bias awareness, appropriate boundaries.']],
        note:'Each dimension contains two or three criteria (11 total), scored 1 to 10 with behavioural anchors. The composite AISA Score is a weighted sum scaled to 0 to 100.'},
      {type:'table',title:'The 11 criteria',head:['Dimension','Criteria','Weight in dimension'],rows:[
        ['Prompting & communication','Prompt design','30%'],
        ['Prompting & communication','Iterative dialogue','15%'],
        ['Prompting & communication','Context and memory management','15%'],
        ['Critical thinking','Source verification','30%'],
        ['Critical thinking','Output assessment','30%'],
        ['Critical thinking','Limitation awareness','10%'],
        ['Technical understanding','Tool landscape','25%'],
        ['Technical understanding','Capability boundaries','20%'],
        ['Workflow & application','Task-AI fit','30%'],
        ['Workflow & application','Process integration','30%'],
        ['Safety & responsibility','Appropriate use and boundaries','10%']],
        note:'Weights are within-dimension percentages. Full rubric with band descriptions (1 to 10) is published on the AISA website.'},
      {type:'figure',file:'site/methodology.jpg',caption:'AISA\'s methodology page: the rubric is cross-referenced against three independent frameworks. 93% overlap with Anthropic\'s AI Fluency Index, 100% of the US DOL AI Literacy Framework sub-competencies, and 15 of 16 Alan Turing Institute AI Skills for Business.'},
      {type:'prose',title:'The dual-track architecture',html:'<p>AISA separates conversation from evaluation to prevent the bias that occurs when a single system both asks and judges. <b>Track A</b> (the conversationalist) is the warm, adaptive AI the candidate sees: natural dialogue at peer level, with steering notes from the evaluator but no access to scores. <b>Track B</b> (the evaluator) runs silently on every message, extracting evidence and scoring against the rubric using behavioural anchors.</p><p>A third layer, the <b>calibration pass</b>, uses a more capable model (Claude Opus) to review the full transcript and adjust scores the per-turn evaluator may have got wrong, providing disconfirming evidence for every adjustment.</p>'},
      {type:'figure',file:'site/scoring.jpg',caption:'How AISA scores: three layers of scoring (evidence extraction, confidence-weighted aggregation, holistic calibration) and the dual-track architecture separating the conversationalist AI from the evaluator AI.'},
      {type:'table',title:'Score tiers and personas',head:['Tier','Score range','Example personas'],rows:[
        ['Emerging','0 to 27','Bystander, Dabbler'],
        ['Developing','28 to 59','Copy-Paster, Sceptic, Enthusiast'],
        ['Proficient','60 to 79','Tactician'],
        ['Advanced','80 to 91','Builder, Conductor'],
        ['Expert','92 to 100','Oracle, Architect']],
        note:'Ten personas placed on a bell curve at their average score. The candidate receives one persona based on their score and profile.'},
      {type:'figure',file:'site/persona-curve.jpg',caption:'The persona distribution bell curve from AISA\'s home page, showing ten AI personas from Bystander (Emerging) to Architect (Expert), placed at their average scores across the five tiers.'},
      {type:'figure',file:'site/stats.jpg',caption:'Key statistics from the AISA product page: 19-point average gap between self-predicted and actual scores, 98% same or adjacent tier on retest, 89.5% completion rate, 93% grounded in recognised science, 3,000+ assessments.'}
    ]},
    {id:'questions',title:'Sample questions',blocks:[
      {type:'prose',title:'How the conversation works',html:'<p>AISA does not use pre-written questions. The assessment is an adaptive conversation where the AI interviewer asks about the candidate\'s real AI use, then follows up based on their answers. There is no question bank, no multiple-choice items and no fixed script.</p><p>Before the conversation starts, the candidate enters their role, years of experience, team size and industry. AISA shows three rules: (1) it adapts to whatever you share, (2) no ChatGPT, Claude or other AI helping you (AISA claims it can tell), and (3) answers can be voice or text.</p>'},
      {type:'figure',file:'site/assess-instructions.jpg',caption:'The three things to know before starting: AISA adapts to what you share, no AI assistance allowed, and answers can be voice or text.'},
      {type:'figure',file:'site/assess-start.jpg',caption:'The opening of the assessment: AISA greets the candidate by name and asks about their AI use across roles they have held.'},
      {type:'prose',title:'What AISA asked in our assessment',html:'<p>In our 14-turn assessment as a sales executive, the conversation covered:</p><ul><li><b>AI tool use:</b> which tools the candidate uses and for what tasks (proposals, emails, reports).</li><li><b>Prompt design:</b> how they structure prompts, what context they include, and how they refine outputs.</li><li><b>Workflow integration:</b> how AI fits into their daily work, what they still do manually, and why.</li><li><b>Critical evaluation:</b> how they verify AI output, spot errors, and decide what to trust.</li><li><b>Safety awareness:</b> how they handle client data, internal IP, and AI limitations with stakeholders.</li></ul>'},
      {type:'prose',title:'The mini-game',html:'<p>Partway through the conversation, AISA presented a mini-game: two AI-generated follow-up emails (Output A and Output B) written for a prospect after a demo. The candidate had to pick the better one and explain why. Output A was brief and vague; Output B was specific, referenced details from the demo, and ended with a concrete next step.</p>'},
      {type:'gallery',title:'Mini-game: compare two AI outputs',items:[
        {file:'site/assess-minigame-a.jpg',caption:'Output A: a brief, generic follow-up email with no specific references to the demo.'},
        {file:'site/assess-minigame-b.jpg',caption:'Output B: a detailed follow-up with specific references and a concrete next step.'}],limit:2},
      {type:'prose',title:'How the glass-fill mechanic works',html:'<p>The assessment uses a progress indicator that fills through three stages: Keep Chatting, Keep Going and Solid Report. The conversation continues until the evaluator has enough evidence for a reliable score. In our test, this took 14 turns and 14 minutes. AISA then offered to wrap up or continue for deeper analysis.</p>'},
      {type:'figure',file:'site/assess-wrap.jpg',caption:'The end of the assessment: AISA confirms the report is ready and invites the candidate to end the session.'}
    ]},
    {id:'report',title:'Assessment report',blocks:[
      {type:'prose',title:'What the candidate receives',html:'<p>Every candidate receives a comprehensive, free report immediately after completing the assessment. In our test the report appeared within two minutes of ending the session and included:</p><ul><li><b>AI persona:</b> one of ten types with a description (we received "The Tactician: gets things done with AI, fast and reliably").</li><li><b>Composite AISA Score:</b> 0 to 100 with a tier label and percentile. Ours: 55 out of 100, Developing tier, top 37% of everyone assessed.</li><li><b>Five-dimension breakdown:</b> each dimension scored with sub-criteria. Ours: Prompting and Comms 55, Critical Thinking 62, Technical Understanding 28, Workflow and Application 51, Safety and Responsibility 57.</li><li><b>Evidence quotes:</b> verbatim quotes from the conversation justifying each criterion score, with turn numbers.</li><li><b>AISA certificate:</b> a shareable credential with a verifiable page, valid for 12 months. Includes an email-signature badge.</li><li><b>Leaderboard ranking:</b> position among all candidates (#627 in our case).</li></ul>'},
      {type:'figure',file:'site/report-score.jpg',caption:'Our assessment result: AISA Score 55 out of 100 (Developing tier), top 37% of everyone assessed. The prediction was 63 and the actual was a little under.'},
      {type:'figure',file:'site/report-persona-new.jpg',caption:'AI persona result: "The Tactician" with the tagline "Gets things done with AI, fast and reliably." Includes LinkedIn share and referral options.'},
      {type:'figure',file:'site/report-breakdown-new.jpg',caption:'The five-dimension breakdown with a snake chart: Prompting and Comms 55, Critical Thinking 62, Technical Understanding 28, Workflow and Application 51, Safety and Responsibility 57. Each dimension is expandable.'},
      {type:'figure',file:'site/report-criteria.jpg',caption:'Expanded Prompting and Comms dimension: three sub-criteria (Prompt Design 66%, Iterative Dialogue 45%, Context and Memory Management 45%) with a description of what a strong score looks like and a verbatim evidence quote from the conversation.'},
      {type:'prose',title:'What employers receive (enterprise)',html:'<p>The enterprise product (AISA for Teams) adds a team dashboard with:</p><ul><li><b>Team-level analytics:</b> average scores, dimension breakdowns and skill-gap heatmaps across the team.</li><li><b>Benchmarking:</b> team scores compared against the AISA AI Fluency Index global benchmarks.</li><li><b>Individual reports:</b> the same candidate report, with optional employer access.</li></ul>'},
      {type:'callout',html:'<b>Gap.</b> The enterprise dashboard is described on the product page but no public screenshots or demo are available. Team-level reporting features cannot be verified from desk research alone.'},
      {type:'prose',title:'Scoring methodology',html:'<p>Three layers of scoring, each adding reliability:</p><ol><li><b>Evidence extraction:</b> Track B scores every candidate message against the rubric, extracting verbatim quotes with confidence levels. Evidence is classified as demonstrated, described or managed.</li><li><b>Confidence-weighted aggregation:</b> multiple evidence pieces per criterion are blended by confidence (high, medium, low). Peak performance is weighted alongside sustained performance.</li><li><b>Holistic calibration:</b> Claude Opus reviews the full transcript and adjusts scores, providing disconfirming evidence for every adjustment.</li></ol><p>Each criterion is scored 1 to 10 with behavioural anchors. The composite score is a weighted sum scaled to 0 to 100.</p>'},
      {type:'prose',title:'Additional report features',html:'<p>The report also offers:</p><ul><li><b>Reveal Flow:</b> shows the full conversation and assessment flow.</li><li><b>AI Fluency Map ($19):</b> a personalised deep dive with a learning plan and day-by-day action items.</li><li><b>AI Coach ($19 per month):</b> daily WhatsApp lessons tailored from the assessment conversation.</li><li><b>Scoring Reasoning:</b> shows how 11 criteria were scored across 29 evidence items.</li><li><b>Full Transcript:</b> the complete conversation (29 messages, 14 turns in our case).</li></ul>'}
    ]},
    {id:'takeaways',title:'Discussion points',blocks:[
      {type:'two',title:'For the team to weigh',cols:[
        {title:'Ideas seen here',items:['Conversational format adapts to each candidate\'s role and depth, avoiding stale question banks.','Published, auditable rubric with 11 criteria and behavioural anchors: unusually transparent for the category.','Dual-track architecture separating conversation from evaluation is a novel approach to assessment objectivity.','Free assessment with comprehensive feedback: the most detailed candidate-facing report of any vendor reviewed.','Claims alignment with three independent frameworks (Anthropic, US DOL, Alan Turing Institute).','AI Fluency Index provides ongoing benchmarking data (average score 48 out of 100, N = 1,800+).']},
        {title:'Questions to discuss',items:['No hands-on AI task: does talking about AI use measure the same thing as doing it?','No published validity coefficients, reliability data or technical manual. How much does the published rubric compensate?','Very new, unfunded startup. What is the risk of relying on a product that may not be sustained?','Claims of framework alignment are self-reported; no independent audit or peer review.','No adverse-impact or fairness data published.']}]}
    ]},
    {id:'sources',title:'Sources',blocks:[
      {type:'links',items:[
        ['AISA home page',EX+'/'],
        ['Methodology',EX+'/methodology'],
        ['Sample assessment reports',EX+'/sample-report'],
        ['AI Fluency Index',EX+'/ai-fluency-index'],
        ['AISA for Teams (enterprise)',EX+'/ai-fluency-for-teams'],
        ['Blog: AI literacy vs AI fluency',EX+'/blog/ai-literacy-test'],
        ['Published rubric',EX+'/rubric'],
        ['About AISA',EX+'/about']]},
      {type:'prose',html:'<ul><li>Assessment taken first-hand (December 2026). Score: 55 out of 100, Developing tier, The Tactician persona. 14-minute conversation, 14 turns.</li><li>Also includes desk research from public pages, methodology page, sample reports, blog posts and the AI Fluency Index.</li><li>The assessment is very new (2026) and the company has no disclosed funding. Claims of framework alignment and scoring reliability are the vendor\'s own and have not been independently verified.</li></ul>'}
    ]}
    ],
    zh:{
      product:'AI 流利度评估（AI Fluency Assessment）',
      summary:'一款对话式 AI 流利度评估工具，通过自适应行为访谈对五个维度进行评分，采用双轨架构，配备独立的评估 AI 和 Claude Opus 校准。',
      badges:[['对话式评估，非测验：我们的测试用时14分钟'],['免费评估和证书；AI Fluency Map $19；企业定制'],['候选人在评估期间不使用实时 AI 工具',true]],
      glance:[['供应商术语','AI fluency（AI 流利度）（全程明确使用该术语）'],
        ['AI 专项内容','五个维度：提示与沟通、批判性思维、技术理解、工作流与应用、安全与责任'],
        ['实操 AI 使用','无：候选人谈论 AI 使用经历，而非在实时 AI 工具中操作'],
        ['检验 AI 输出','批判性思维维度包括评估 AI 生成的输出'],
        ['参与者反馈','有：包含人物画像、维度评分、标准细分、证据引用和个性化成长计划的完整报告；免费'],
        ['完成时间','20至40分钟']],
      facts:[['5','个评分维度，11项标准'],['55/100','我们的测试得分（发展中层级，战术家）'],['14分钟','我们的评估时长，14轮对话'],['3,800+','已完成的评估次数'],['免费','评估和证书；付费附加服务起价$19']],
      compare:{
        'Who it is for':'评估自身 AI 流利度的个人；对员工 AI 技能进行基准测试的企业团队',
        'Length':'20至40分钟（自适应对话）',
        'What it measures':'提示与沟通（23%）、批判性思维（22%）、技术理解（20%）、工作流与应用（25%）、安全与责任（10%）',
        'Question formats':'与 AI 面试官的自适应对话；无选择题',
        'AI-specific content':'专门的 AI 流利度评估，涵盖五个维度和11项标准，适用于所有岗位',
        'Hands-on AI task':'无：候选人在对话中讨论 AI 使用情况，但在评估期间不与实时 AI 工具交互',
        'Assessment report':'完整报告：AI 人物画像、0至100综合评分、五维度细分、11项标准评分、对话中的证据引用、个性化成长计划',
        'Feedback to participant':'有：包含人物画像、评分、优势、差距和成长计划的全面免费报告',
        'Monitoring':'双轨架构中内置完整性标记；声称重测时98%为相同或相邻层级',
        'Price':'免费评估和证书。AI Fluency Map $19（一次性）。AI Coach $19/月。Master套餐 $49。企业定价另议。'
      },
      tabs:[
      {id:'overview',title:'概述',blocks:[
        {type:'prose',title:'产品简介',html:'<p>AISA 是一款对话式 AI 流利度评估工具，衡量一个人实际使用 AI 的能力。它不采用选择题，而是进行20至40分钟的自适应行为访谈：对话 AI 询问候选人真实的 AI 使用经历，同时一个独立的评估 AI 在后台根据公开的11项标准、五个维度的评分量表静默打分。</p><p>结果包括 AISA 综合评分（0至100）、AI 人物画像（十种类型之一），以及包含维度细分、证据引用和个性化成长计划的详细报告。评估、报告和 LinkedIn 证书均免费。</p>'},
        {type:'two',title:'观察',cols:[
          {title:'包含的内容',items:['公开、可审计的评分量表，包含11项标准和五个加权维度。','对话形式根据角色和深度自适应调整，非固定题库。','免费评估、完整报告和 LinkedIn 证书。','声称与 Anthropic 的 AI Fluency Index 有93%重叠，与美国劳工部 AI 素养框架100%覆盖。','双轨架构将对话与评估分离，以确保客观性。','已完成3,800+次评估，完成率89.5%。']},
          {title:'不包含的内容',items:['无实操 AI 任务：候选人谈论 AI 使用经历，而非使用实时 AI 工具。','未发布效度系数、信度数据或技术手册。','非常年轻的公司（2026年成立），无已披露的融资。','企业产品尚处早期：团队仪表板已描述但未公开演示。','未发布不利影响数据或公平性审计。']}]},
        {type:'figure',file:'site/hero.jpg',caption:'AISA 首页：评估以与 AI 面试官的自适应对话形式进行，而非测验。聊天预览展示了候选人交互的对话界面。'},
        {type:'callout',html:'<b>证据。</b>亲身体验：我们完成了完整评估（得分55/100，发展中层级，战术家人物画像）。以下为评估截图和报告。另有来自 AISA 产品页面、方法论页面、示例报告、博客和 AI Fluency Index 的桌面研究。'}
      ]},
      {id:'company',title:'公司',blocks:[
        {type:'kv',title:'概况',items:[
          ['成立时间','2026年，英国。'],
          ['创始人','Ozan Dagdeviren（CEO）。'],
          ['融资','未披露；无公开宣布的融资轮次。'],
          ['规模','小型（初创企业；团队规模未公布）。'],
          ['业务量','已完成3,800+次评估。声称有来自 Google、Apple、Mondelez、Reckitt、纽约州办公室、Cox Communications、Teva UK 的专业人士。'],
          ['其他产品','AI Fluency Map（$19一次性）、WhatsApp AI Coach（$19/月）、Master套餐（$49）、企业团队评估。']]},
        {type:'kv',title:'商业模式',items:[
          ['购买者','个人（免费评估）和企业团队（定制价格）。'],
          ['购买原因','通过对话式评估对 AI 流利度进行基准测试，比测验更有效（供应商声称）。'],
          ['收费方式','免费增值模式：评估和证书免费。收入来自 AI Fluency Map、AI Coach 和企业合同。'],
          ['AI 功能定位','评估本身就是 AI 产品：对话式 AI 面试官配合 AI 评估器和 AI 校准。']]},
        {type:'prose',title:'雇主信任的原因',html:'<ul><li>公开、可审计的评分量表，包含11项标准和公开记录的评分方法。</li><li>声称与 Anthropic 的 AI Fluency Index（93%）、美国劳工部 AI 素养框架（25项子能力100%覆盖）和 Alan Turing Institute AI Skills for Business（16项技能中的15项）进行了交叉参照。</li><li>UKAI（英国 AI 协会）成员（供应商声称）。</li><li>顾问委员会包括 Mehmet Yalcin（The Guardian）、Andrew Olaleye（Remarkable AI）、Dilan Yamunar（EY）、Basima Tewfik（MIT Sloan）。</li><li>未发布效度系数、同行评审研究或独立审计。</li></ul>'},
        {type:'timeline',title:'信任建立过程',items:[
          ['2026','AISA 由 Ozan Dagdeviren 在英国创立。'],
          ['2026','AI 流利度评估上线（免费，对话形式）。'],
          ['2026','AI Fluency Index 上线，提供月度基准报告（N = 1,800+）。'],
          ['2026','企业产品（AISA for Teams）发布。'],
          ['2026年11月','AI Fluency Index 2026年11月版发布。']]},
        {type:'kv',title:'组织架构',items:[
          ['评估科学','方法论在网站上公开发布。顾问委员会包含学术界和行业人士。未列明 I/O 心理学家或心理测量学家。'],
          ['产品与技术','双轨 AI 架构（对话者+评估者）。Claude Opus 校准。基于行为科学原则（供应商声称）。'],
          ['商务','个人免费增值模式；企业团队销售。'],
          ['市场营销与品牌','定位为 AI 测验的可信替代方案。活跃的博客、AI Fluency Index 基准报告、方法论页面。']]},
        {type:'prose',title:'待解问题',html:'<ul><li>未发布效度系数、信度数据或技术手册。</li><li>未披露融资；一家无融资初创企业免费产品的长期可行性。</li><li>未发布不利影响或公平性数据。</li><li>顾问委员会已列名但其对评估设计的具体贡献未说明。</li></ul>'},
        {type:'links',title:'公司来源',items:[
          ['关于 AISA',EX+'/about'],
          ['方法论',EX+'/methodology'],
          ['企业版（AISA for Teams）',EX+'/ai-fluency-for-teams']]}
      ]},
      {id:'platform',title:'平台',blocks:[
        {type:'table',title:'五个维度',head:['维度','权重','测量内容'],rows:[
          ['提示与沟通','23%','向 AI 提供清晰的上下文、约束和示例。跨轮次优化。提示设计、迭代对话、上下文和记忆管理。'],
          ['批判性思维','22%','评估 AI 输出的准确性、偏见和相关性。来源验证、输出评估、局限性认知。'],
          ['技术理解','20%','了解 AI 工具的工作原理、能力和局限。工具全景认知、能力边界、集成模式。'],
          ['工作流与应用','25%','将 AI 应用于实际工作：任务选择、流程整合、输出质量。任务-AI 匹配、流程设计、质量保证。'],
          ['安全与责任','10%','以合乎道德和安全的方式使用 AI：数据隐私、偏见意识、适当边界。']],
          note:'每个维度包含两到三项标准（共11项），以1至10分评分并附行为锚点。AISA 综合评分为加权总和，标度为0至100。'},
        {type:'table',title:'11项标准',head:['维度','标准','维度内权重'],rows:[
          ['提示与沟通','提示设计','30%'],
          ['提示与沟通','迭代对话','15%'],
          ['提示与沟通','上下文和记忆管理','15%'],
          ['批判性思维','来源验证','30%'],
          ['批判性思维','输出评估','30%'],
          ['批判性思维','局限性认知','10%'],
          ['技术理解','工具全景','25%'],
          ['技术理解','能力边界','20%'],
          ['工作流与应用','任务-AI 匹配','30%'],
          ['工作流与应用','流程整合','30%'],
          ['安全与责任','适当使用和边界','10%']],
          note:'权重为维度内百分比。带评分段描述（1至10）的完整量表已在 AISA 网站上发布。'},
        {type:'figure',file:'site/methodology.jpg',caption:'AISA 方法论页面：评分量表与三个独立框架进行了交叉参照。与 Anthropic 的 AI Fluency Index 有93%重叠，覆盖美国劳工部 AI 素养框架100%的子能力，以及 Alan Turing Institute AI Skills for Business 16项技能中的15项。'},
        {type:'prose',title:'双轨架构',html:'<p>AISA 将对话与评估分离，以防止单一系统同时提问和评判时产生的偏差。<b>轨道 A</b>（对话者）是候选人看到的友善、自适应 AI：以同级水平进行自然对话，接收评估者的引导但无法访问评分。<b>轨道 B</b>（评估者）在每条消息上静默运行，提取证据并根据量表的行为锚点进行评分。</p><p>第三层即<b>校准通道</b>，使用更强大的模型（Claude Opus）审查完整对话记录并调整逐轮评估者可能出错的评分，为每次调整提供反证。</p>'},
        {type:'figure',file:'site/scoring.jpg',caption:'AISA 评分方式：三层评分（证据提取、置信度加权聚合、整体校准）以及将对话 AI 与评估 AI 分离的双轨架构。'},
        {type:'table',title:'评分层级和人物画像',head:['层级','分数范围','示例人物画像'],rows:[
          ['新兴','0至27','旁观者、尝鲜者'],
          ['发展中','28至59','复制粘贴者、怀疑者、热衷者'],
          ['熟练','60至79','战术家'],
          ['高级','80至91','建造者、指挥者'],
          ['专家','92至100','先知、架构师']],
          note:'十种人物画像按平均分放置在钟形曲线上。候选人根据其分数和特征获得一种人物画像。'},
        {type:'figure',file:'site/persona-curve.jpg',caption:'AISA 首页的人物画像分布钟形曲线，展示从旁观者（新兴）到架构师（专家）的十种 AI 人物画像，按五个层级的平均分排列。'},
        {type:'figure',file:'site/stats.jpg',caption:'AISA 产品页面的关键数据：自我预测与实际得分之间平均差距19分，重测98%为相同或相邻层级，完成率89.5%，93%基于公认科学，3,000+次评估。'}
      ]},
      {id:'questions',title:'样题',blocks:[
        {type:'prose',title:'对话如何进行',html:'<p>AISA 不使用预设问题。评估是一场自适应对话，AI 面试官询问候选人真实的 AI 使用经历，然后根据回答进行跟进。没有题库、没有选择题、没有固定脚本。</p><p>对话开始前，候选人输入其职位、工作年限、团队规模和行业。AISA 展示三条规则：（1）它会根据你分享的内容进行调整，（2）不允许使用 ChatGPT、Claude 或其他 AI 辅助（AISA 声称能检测到），（3）可以语音或文字作答。</p>'},
        {type:'figure',file:'site/assess-instructions.jpg',caption:'开始前需了解的三件事：AISA 会根据你分享的内容进行调整、不允许 AI 辅助、可语音或文字作答。'},
        {type:'figure',file:'site/assess-start.jpg',caption:'评估开始：AISA 以名字问候候选人，询问其在所担任的各个角色中的 AI 使用情况。'},
        {type:'prose',title:'AISA 在我们评估中提出的问题',html:'<p>在我们以销售主管身份进行的14轮评估中，对话涵盖了：</p><ul><li><b>AI 工具使用：</b>候选人使用哪些工具，用于哪些任务（提案、邮件、报告）。</li><li><b>提示设计：</b>如何构建提示、包含哪些上下文、如何优化输出。</li><li><b>工作流整合：</b>AI 如何融入日常工作，哪些仍手动完成，以及原因。</li><li><b>批判性评估：</b>如何验证 AI 输出、发现错误、决定信任程度。</li><li><b>安全意识：</b>如何处理客户数据、内部知识产权以及向利益相关者说明 AI 局限性。</li></ul>'},
        {type:'prose',title:'小游戏',html:'<p>对话进行中，AISA 提出了一个小游戏：两封 AI 生成的跟进邮件（输出 A 和输出 B），为演示后的潜在客户撰写。候选人需选择更好的一封并解释原因。输出 A 简短而笼统；输出 B 具体、引用了演示中的细节，并以明确的下一步结尾。</p>'},
        {type:'gallery',title:'小游戏：比较两个 AI 输出',items:[
          {file:'site/assess-minigame-a.jpg',caption:'输出 A：一封简短、笼统的跟进邮件，没有具体引用演示内容。'},
          {file:'site/assess-minigame-b.jpg',caption:'输出 B：一封详细的跟进邮件，包含具体引用和明确的下一步。'}],limit:2},
        {type:'prose',title:'玻璃杯填充进度机制',html:'<p>评估使用一个进度指示器，分三个阶段填充：继续聊天、继续加油和报告就绪。对话会持续到评估器收集了足够的证据以给出可靠评分。在我们的测试中，这花了14轮和14分钟。然后 AISA 提出可以结束或继续进行更深入的分析。</p>'},
        {type:'figure',file:'site/assess-wrap.jpg',caption:'评估结束：AISA 确认报告已准备好，邀请候选人结束会话。'}
      ]},
      {id:'report',title:'评估报告',blocks:[
        {type:'prose',title:'候选人收到什么',html:'<p>每位候选人在完成评估后立即收到一份全面、免费的报告。在我们的测试中，报告在结束会话后两分钟内出现，包括：</p><ul><li><b>AI 人物画像：</b>十种类型之一，附描述（我们获得"战术家：用 AI 快速可靠地完成工作"）。</li><li><b>AISA 综合评分：</b>0至100分，附层级标签和百分位排名。我们的：55/100，发展中层级，位于所有受评者前37%。</li><li><b>五维度细分：</b>每个维度附子标准评分。我们的：提示与沟通55、批判性思维62、技术理解28、工作流与应用51、安全与责任57。</li><li><b>证据引用：</b>对话中的原文引用，论证每项标准的评分，附对话轮次编号。</li><li><b>AISA 证书：</b>可分享的资质证明，附可验证页面，有效期12个月。包含邮件签名徽章。</li><li><b>排行榜排名：</b>在所有候选人中的位次（我们为第627名）。</li></ul>'},
        {type:'figure',file:'site/report-score.jpg',caption:'我们的评估结果：AISA 评分55/100（发展中层级），位于所有受评者前37%。预测分63，实际略低。'},
        {type:'figure',file:'site/report-persona-new.jpg',caption:'AI 人物画像结果："战术家"，标语"用 AI 快速可靠地完成工作"。包含 LinkedIn 分享和推荐选项。'},
        {type:'figure',file:'site/report-breakdown-new.jpg',caption:'五维度细分蛇形图：提示与沟通55、批判性思维62、技术理解28、工作流与应用51、安全与责任57。每个维度可展开。'},
        {type:'figure',file:'site/report-criteria.jpg',caption:'展开的提示与沟通维度：三项子标准（提示设计66%、迭代对话45%、上下文和记忆管理45%），附高分表现描述和对话中的原文证据引用。'},
        {type:'prose',title:'雇主收到什么（企业版）',html:'<p>企业产品（AISA for Teams）增加了团队仪表板，包括：</p><ul><li><b>团队级分析：</b>团队平均分、维度细分和技能差距热力图。</li><li><b>基准对比：</b>团队评分与 AISA AI Fluency Index 全球基准对比。</li><li><b>个人报告：</b>与候选人报告相同，可选择雇主访问。</li></ul>'},
        {type:'callout',html:'<b>缺口。</b>企业仪表板在产品页面有描述，但无公开截图或演示可用。仅凭桌面研究无法验证团队级报告功能。'},
        {type:'prose',title:'评分方法论',html:'<p>三层评分，每层增加可靠性：</p><ol><li><b>证据提取：</b>轨道 B 根据量表对每条候选人消息评分，提取原文引用并附置信度。证据分为已展示、已描述或已管理。</li><li><b>置信度加权聚合：</b>每项标准的多条证据按置信度（高、中、低）混合加权。峰值表现与持续表现一同加权。</li><li><b>整体校准：</b>Claude Opus 审查完整对话记录并调整评分，为每次调整提供反证。</li></ol><p>每项标准以1至10分评分，附行为锚点。综合评分为加权总和，标度为0至100。</p>'},
        {type:'prose',title:'报告附加功能',html:'<p>报告还提供：</p><ul><li><b>Reveal Flow：</b>展示完整的对话和评估流程。</li><li><b>AI Fluency Map（$19）：</b>个性化深度分析，附学习计划和逐日行动项。</li><li><b>AI Coach（$19/月）：</b>基于评估对话定制的 WhatsApp 每日课程。</li><li><b>评分推理：</b>展示11项标准如何在29条证据项中被评分。</li><li><b>完整记录：</b>完整的对话（我们的为29条消息，14轮）。</li></ul>'}
      ]},
      {id:'takeaways',title:'讨论要点',blocks:[
        {type:'two',title:'供团队权衡',cols:[
          {title:'此处看到的思路',items:['对话形式根据每位候选人的角色和深度进行自适应调整，避免过时题库。','公开、可审计的评分量表，包含11项标准和行为锚点：在该品类中透明度异常高。','双轨架构将对话与评估分离，是评估客观性的一种新方法。','免费评估配全面反馈：在所有已评审供应商中最详细的候选人报告。','声称与三个独立框架对齐（Anthropic、美国劳工部、Alan Turing Institute）。','AI Fluency Index 提供持续的基准数据（平均分48/100，N = 1,800+）。']},
          {title:'待讨论的问题',items:['无实操 AI 任务：谈论 AI 使用是否与实际操作衡量的是同一件事？','未发布效度系数、信度数据或技术手册。公开的量表能弥补多少？','非常年轻的无融资初创企业。依赖一个可能无法持续的产品风险有多大？','框架对齐声称为自我报告；无独立审计或同行评审。','未发布不利影响或公平性数据。']}]}
      ]},
      {id:'sources',title:'来源',blocks:[
        {type:'links',items:[
          ['AISA 首页',EX+'/'],
          ['方法论',EX+'/methodology'],
          ['示例评估报告',EX+'/sample-report'],
          ['AI Fluency Index',EX+'/ai-fluency-index'],
          ['AISA for Teams（企业版）',EX+'/ai-fluency-for-teams'],
          ['博客：AI literacy 与 AI fluency',EX+'/blog/ai-literacy-test'],
          ['公开量表',EX+'/rubric'],
          ['关于 AISA',EX+'/about']]},
        {type:'prose',html:'<ul><li>评估为亲身体验（2026年12月）。得分：55/100，发展中层级，战术家人物画像。14分钟对话，14轮。</li><li>另包括来自公开页面、方法论页面、示例报告、博客文章和 AI Fluency Index 的桌面研究。</li><li>该评估非常新（2026年），公司无已披露融资。框架对齐和评分可靠性的声称为供应商自述，未经独立验证。</li></ul>'}
      ]}
      ]
    }
  };
})();
