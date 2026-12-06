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
    ]
  };
})();
