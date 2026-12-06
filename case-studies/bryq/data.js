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
    ]
  };
})();
