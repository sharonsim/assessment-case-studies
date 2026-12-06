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
    ]
  };
})();
