// Content for the Answers section (/answers and /answers/:slug).
// The visible FAQ block and the FAQPage JSON-LD are both built from `faqs`,
// so they always match word for word.

export type AnswerBlock = string | { list: string[] };

export interface AnswerLink {
  to: string;
  label: string;
}

export interface Answer {
  slug: string;
  section: string;
  question: string;
  metaTitle: string;
  metaDescription: string;
  micro: string;
  body: AnswerBlock[];
  links: AnswerLink[];
  serviceLinks: { href: string; label: string }[];
  related: [string, string];
  faqs: { q: string; a: string }[];
}

export const ANSWERS_PHONE = "(360) 726-4141";
export const ANSWERS_HOURS = "Mon-Fri 9am-6pm, Saturday by appointment";

export const answerSections = [
  { id: "getting-in", label: "Getting in" },
  { id: "not-sick-enough", label: "Not sick enough" },
  { id: "what-kind-of-care", label: "What kind of care" },
  { id: "helping-someone", label: "Helping someone" },
  { id: "who-we-see", label: "Who we see" },
];

const CONDITIONS: AnswerLink = { to: "/conditions", label: "See the eating disorders and related conditions we treat" };
const APPROACH: AnswerLink = { to: "/our-approach", label: "Read about our approach to eating disorder care" };

export const answers: Answer[] = [
  // A. Getting in
  {
    slug: "hard-to-find-eating-disorder-therapist-portland",
    section: "getting-in",
    question: "Why is it so hard to get an eating disorder therapist appointment in Portland?",
    metaTitle: "Why Eating Disorder Therapists Are Hard to Book in Portland",
    metaDescription:
      "Many eating disorder specialists have limited openings and some work online only. Here are simple steps that can help you find an appointment a bit sooner.",
    micro:
      "It is hard because few therapists focus on eating disorders, and many have limited openings or work online only. Calling several providers, asking about openings and telehealth, and asking for referrals can help you find care sooner.",
    body: [
      "It is hard because there are not many eating disorder specialists, and the ones who do this work often have limited openings. Some see people online only. That can make the search feel slow and lonely. It does not mean you are doing something wrong.",
      "Here are a few things that can help:",
      {
        list: [
          "Call more than one provider. Do not wait on a single call back.",
          "Ask each office if they have openings now, and how long the wait may be.",
          "Ask if they offer telehealth. Online visits can give you more choices.",
          "Ask for referrals. If an office is full, they may know someone who is not.",
          "Write down who you called and what they said.",
        ],
      },
      "Looking for help in Portland can take a few tries. Each call still moves you closer to care. If things feel worse while you wait, tell your doctor.",
      "At Beyond Eating Recovery, our team can tell you about current availability when you call (360) 726-4141. We would rather give you a clear answer by phone than guess on a web page.",
    ],
    links: [CONDITIONS],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["first-eating-disorder-appointment", "online-vs-in-person-eating-disorder-therapy"],
    faqs: [
      { q: "Should I call more than one therapist?", a: "Yes. Calling several providers at once can save time. You can stop once you find a good fit." },
      { q: "What should I ask when I call?", a: "Ask about openings, wait times, telehealth, and who else they suggest if they are full." },
      { q: "What if I need help right now?", a: "If you are in crisis, call or text 988. For a medical emergency, call 911." },
    ],
  },
  {
    slug: "first-eating-disorder-appointment",
    section: "getting-in",
    question: "What happens at a first eating disorder appointment?",
    metaTitle: "What Happens at a First Eating Disorder Appointment?",
    metaDescription:
      "A first eating disorder appointment is mostly a conversation about your concerns, history and goals. Here is what to expect and what you can ask about.",
    micro:
      "A first appointment is mostly a conversation. You talk about your concerns, your history and your goals, and what kind of care may fit. There is no judgment, and you do not have to talk about your weight.",
    body: [
      "A first eating disorder appointment is mostly a conversation. You and a clinician talk about what worries you, what has been going on, and what you hope will change. You will not be judged. You do not have to talk about your weight to be taken seriously.",
      "In a first visit, a clinician will often ask about:",
      {
        list: [
          "What brought you in, in your own words",
          "Your history with food, eating and your body",
          "Your health, sleep, mood and stress",
          "Your goals, and what kind of care may fit",
        ],
      },
      "You can ask questions too. You can ask how the clinician works, what the next steps are, and who else may be part of your care. You can also say, \"I am not ready to talk about that yet.\" That is okay.",
      "Every office handles a first visit a little differently. At Beyond Eating Recovery, our team can explain our own intake steps when you call (360) 726-4141. Our in-person office is in Portland.",
    ],
    links: [APPROACH],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
      { href: "/faq#what-to-expect", label: "What to expect: our FAQ" },
    ],
    related: ["therapist-or-dietitian-or-both", "will-eating-disorder-therapist-talk-about-weight"],
    faqs: [
      { q: "Will I be weighed at the first visit?", a: "Practices differ. You can ask about this before you book, and you can say what feels okay for you." },
      { q: "How long is a first appointment?", a: "It varies by provider. Ask the office when you schedule so you know what to plan for." },
      { q: "What should I bring?", a: "A list of your questions and concerns can help. Ask the office if they need any forms ahead of time." },
    ],
  },
  {
    slug: "eating-disorder-therapy-cost-portland",
    section: "getting-in",
    question: "How much does eating disorder therapy cost in Portland?",
    metaTitle: "How Much Does Eating Disorder Therapy Cost in Portland?",
    metaDescription:
      "Eating disorder therapy costs vary by provider, session type and insurance plan. Here are the questions to ask about fees and payment before a first visit.",
    micro:
      "There is no single price. The cost depends on the provider, the type of session and your insurance plan. Before a first visit, ask about fees, insurance, superbills and payment options so there are no surprises.",
    body: [
      "The cost of eating disorder therapy in Portland varies a lot, so there is no single price. It depends on the provider, the type of session, and your insurance plan.",
      "Before your first visit, ask any provider these questions:",
      {
        list: [
          "What is the fee for each kind of session?",
          "Do you work with my insurance plan?",
          "Can you give me a superbill to send to my insurance?",
          "What payment options do you have?",
          "Is there a fee if I miss or cancel a visit?",
        ],
      },
      "A superbill is a receipt with the codes an insurance company asks for. Some plans pay back part of the cost when you send one in. Check with your plan first, because the rules differ.",
      "It is fine to ask about money. Clear answers before you start can lower stress later.",
      "We do not list fees on this page. At Beyond Eating Recovery, our team can answer your questions about fees, insurance and payment by phone at (360) 726-4141.",
    ],
    links: [{ to: "/contact", label: "Contact our team with questions about fees and payment" }],
    serviceLinks: [
      { href: "/services#good-faith-estimate", label: "Good Faith Estimate information" },
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["does-insurance-cover-eating-disorder-therapy", "insurance-denied-eating-disorder-treatment"],
    faqs: [
      { q: "What is a superbill?", a: "It is a detailed receipt from your provider. You can send it to your insurance plan and ask to be paid back." },
      { q: "Should I ask about cost before the first visit?", a: "Yes. Ask about fees, insurance and payment options before you book, so you know what to expect." },
      { q: "Who can tell me what my plan will pay?", a: "Your insurance plan can. Call the member number on your card and ask about your benefits." },
    ],
  },
  {
    slug: "insurance-denied-eating-disorder-treatment",
    section: "getting-in",
    question: "My insurance denied eating disorder treatment. What can I do?",
    metaTitle: "Insurance Denied Eating Disorder Treatment? What to Do",
    metaDescription:
      "If your insurance denied eating disorder treatment, you are allowed to appeal. Learn the general steps, from a written denial letter to an external review.",
    micro:
      "You can ask your plan to look again. You are allowed to appeal. Ask for the denial in writing, ask your provider for a letter of medical necessity, file an internal appeal, and request an external review.",
    body: [
      "You can ask your plan to change its decision. A denial is not always the final answer. You are allowed to appeal.",
      "These are steps many people take:",
      {
        list: [
          "Ask for the denial in writing, and ask for the reason.",
          "Ask your provider about a letter of medical necessity. This letter explains why the care is needed.",
          "File an internal appeal. This asks your plan to look at the decision again.",
          "Request an external review. This means someone outside your plan looks at the decision.",
          "In Oregon, contact the Division of Financial Regulation for consumer help.",
        ],
      },
      "Keep copies of every letter. Write down the date of each call and the name of the person you spoke with. Your denial letter should list the deadlines, so read it closely.",
      "This page is general information. It is not legal advice. Your plan's letter explains the exact steps for your case.",
      "Appeals can be tiring. It is okay to ask a family member or friend to help with calls and forms. If you have questions about care while you sort this out, you can call Beyond Eating Recovery in Portland at (360) 726-4141.",
    ],
    links: [CONDITIONS],
    serviceLinks: [
      { href: "/contact#insurance-section", label: "Insurance information" },
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["does-insurance-cover-eating-disorder-therapy", "eating-disorder-therapy-cost-portland"],
    faqs: [
      { q: "Can I appeal an insurance denial?", a: "Yes. You are allowed to appeal. Your denial letter should explain how to start and when the deadline is." },
      { q: "What is a letter of medical necessity?", a: "It is a letter from your provider that explains why the care is needed." },
      { q: "Who can help me in Oregon?", a: "The Oregon Division of Financial Regulation offers consumer help with insurance problems." },
    ],
  },
  {
    slug: "does-insurance-cover-eating-disorder-therapy",
    section: "getting-in",
    question: "Does insurance cover eating disorder therapy and nutrition counseling?",
    metaTitle: "Does Insurance Cover Eating Disorder Therapy?",
    metaDescription:
      "Many plans cover some mental health care and some nutrition counseling, but coverage differs. Here are four questions to ask your insurance plan first.",
    micro:
      "Many plans cover some mental health care and some nutrition counseling, but coverage differs from plan to plan. The best way to know is to call the member number on your card and ask specific questions.",
    body: [
      "Many insurance plans cover some mental health care and some nutrition counseling, but what is covered differs from plan to plan. The only way to know for sure is to ask your own plan.",
      "Call the member number on the back of your insurance card. Then ask these four questions:",
      {
        list: [
          "Does my plan cover outpatient mental health therapy?",
          "Does my plan cover nutrition counseling with a registered dietitian?",
          "Do I need a referral or an approval before I start?",
          "What will I pay for each visit, and is there a limit on the number of visits?",
        ],
      },
      "Write down the answers, the date, and the name of the person you talked to. Therapy and nutrition counseling are often handled in different ways by the same plan, so ask about each one.",
      "If the answers are confusing, ask the person to explain again in plain words. You can also ask them to send the answer in writing.",
      "We do not list insurance plans on this page. At Beyond Eating Recovery in Portland, our team can answer your insurance questions by phone at (360) 726-4141.",
    ],
    links: [{ to: "/contact", label: "Contact us with your insurance questions" }],
    serviceLinks: [
      { href: "/contact#insurance-section", label: "Insurance information" },
      { href: "/services#dietitian-services", label: "Dietitian services at Beyond Eating Recovery" },
    ],
    related: ["eating-disorder-therapy-cost-portland", "insurance-denied-eating-disorder-treatment"],
    faqs: [
      { q: "How do I find out what my plan covers?", a: "Call the member number on your insurance card and ask about therapy and nutrition counseling." },
      { q: "Is nutrition counseling covered the same way as therapy?", a: "Not always. Plans often handle them in different ways, so ask about each one." },
      { q: "What if my plan says no?", a: "You are allowed to appeal. Ask for the denial and the reason in writing." },
    ],
  },

  // B. Not sick enough
  {
    slug: "eating-disorder-not-underweight",
    section: "not-sick-enough",
    question: "Can I have an eating disorder if I'm not underweight?",
    metaTitle: "Can I Have an Eating Disorder If I'm Not Underweight?",
    metaDescription:
      "Yes. Eating disorders happen in all body sizes, and weight alone does not show whether someone is struggling. Learn what matters more than the scale does.",
    micro:
      "Yes. Eating disorders happen in bodies of every size. Weight alone does not show whether someone is struggling. What matters is how you think, feel and act around food and your body.",
    body: [
      "Yes, you can have an eating disorder if you are not underweight. Eating disorders happen in all body sizes. Weight alone does not show whether someone is struggling.",
      "Many people think an eating disorder has one look. That is not true. A person can be in real pain around food and still look \"fine\" to others. That gap can make people wait a long time before they ask for help.",
      "What matters more than size is what your days are like. You might notice things like:",
      {
        list: [
          "Thoughts about food or your body that take up a lot of your day",
          "Strict rules about eating that feel scary to break",
          "Guilt or shame after you eat",
          "Hiding how you eat from other people",
        ],
      },
      "This list is not a test, and it is not a diagnosis. It is a way to notice what is going on.",
      "If any of this sounds like you, your worry counts. You do not need to reach a certain size to deserve care. At Beyond Eating Recovery in Portland, our approach is HAES®-informed, so care is not based on your size. You can call (360) 726-4141 to talk about what you are noticing.",
    ],
    links: [{ to: "/conditions/atypical-anorexia", label: "Learn about atypical anorexia, which can happen at any body size" }],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
      { href: "/services#dietitian-services", label: "Dietitian services at Beyond Eating Recovery" },
    ],
    related: ["doctor-said-normal-weight-eating-disorder", "eating-disorder-or-bad-relationship-with-food"],
    faqs: [
      { q: "Do you have to be thin to have an eating disorder?", a: "No. Eating disorders happen in all body sizes." },
      { q: "Can weight show if someone has an eating disorder?", a: "Not by itself. Weight alone does not show whether someone is struggling." },
      { q: "Who can tell me if I have an eating disorder?", a: "A licensed clinician who knows eating disorders can do an assessment and talk it through with you." },
    ],
  },
  {
    slug: "doctor-said-normal-weight-eating-disorder",
    section: "not-sick-enough",
    question: "My doctor said I'm fine because my weight is normal. Now what?",
    metaTitle: "Doctor Said My Weight Is Normal. Now What?",
    metaDescription:
      "If your doctor said you are fine because your weight is normal, your worry still counts. You can ask for a second opinion and an eating disorder assessment.",
    micro:
      "Your worry still counts. You can ask for a second opinion. Describe the behaviors and worries you notice, not only your weight. An eating disorder specialist can do an assessment and help you sort it out.",
    body: [
      "You can still ask for help, and you can get a second opinion. Being told you are fine when you do not feel fine is hard. It makes sense if you feel brushed off or confused. Your worry still counts.",
      "Weight is only one piece of information. It does not show what your thoughts are like or how you eat each day. Many doctors get little training in eating disorders, so some signs get missed.",
      "Here are some next steps:",
      {
        list: [
          "Ask for a second opinion. This is a normal thing to do.",
          "Describe the behaviors and worries you notice, not only your weight.",
          "Write your concerns down before the visit so you do not forget them.",
          "Ask to see an eating disorder specialist for an assessment.",
        ],
      },
      "A specialist looks at the whole picture. That includes your eating, your thoughts, your mood and your health.",
      "You know your own life best. If something feels wrong, it is worth a closer look. At Beyond Eating Recovery in Portland, our team can talk with you about what an assessment looks like. Call (360) 726-4141.",
    ],
    links: [
      { to: "/conditions/atypical-anorexia", label: "Learn about atypical anorexia, which can happen at any body size" },
      { to: "/conditions/anorexia-nervosa", label: "Read about anorexia nervosa" },
    ],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["eating-disorder-not-underweight", "eating-disorder-or-bad-relationship-with-food"],
    faqs: [
      { q: "Can I ask for a second opinion?", a: "Yes. Asking for a second opinion is a normal thing to do." },
      { q: "What should I tell the next clinician?", a: "Describe the behaviors and worries you notice, not only your weight." },
      { q: "Who can assess for an eating disorder?", a: "An eating disorder specialist can do an assessment and talk with you about what they find." },
    ],
  },
  {
    slug: "binge-eating-without-purging",
    section: "not-sick-enough",
    question: "What if I only binge and don't purge?",
    metaTitle: "What If I Only Binge and Don't Purge?",
    metaDescription:
      "Binge eating disorder is a recognized eating disorder, even without purging. Shame is common and does not mean failure. Help that is not diet-focused exists.",
    micro:
      "Binge eating without purging can still be an eating disorder. Binge eating disorder is a recognized eating disorder. Shame is common and does not mean you failed. Help exists that is not focused on dieting.",
    body: [
      "If you binge and do not purge, it can still be an eating disorder. Binge eating disorder is a recognized eating disorder. It is real, and it deserves care.",
      "Many people who binge feel a lot of shame. They may eat in secret or feel out of control. They may promise themselves it will never happen again. Shame is very common. It does not mean you failed, and it does not mean you are weak.",
      "Bingeing is not about willpower. For many people, strict food rules and going without food make the urge to binge stronger. Stress and hard feelings can play a part too.",
      "Help exists that is not focused on dieting. Care can look at:",
      {
        list: [
          "What is going on before and after a binge",
          "Feelings that are hard to sit with",
          "Eating in a steady way, without harsh rules",
          "The shame that keeps the pattern going",
        ],
      },
      "You do not have to fix this alone, and you do not have to wait until it gets worse. Beyond Eating Recovery has an office in Portland. You can call our team at (360) 726-4141 to ask questions.",
    ],
    links: [{ to: "/conditions/binge-eating-disorder", label: "Learn about binge eating disorder and how we help" }],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
      { href: "/services#dietitian-services", label: "Dietitian services at Beyond Eating Recovery" },
    ],
    related: ["eating-disorder-or-bad-relationship-with-food", "will-eating-disorder-therapist-talk-about-weight"],
    faqs: [
      { q: "Is binge eating a real eating disorder?", a: "Yes. Binge eating disorder is a recognized eating disorder." },
      { q: "Does bingeing mean I have no willpower?", a: "No. Bingeing is not about willpower, and shame does not mean you failed." },
      { q: "Will I be put on a diet?", a: "Help exists that is not focused on dieting. You can ask any provider how they work before you start." },
    ],
  },
  {
    slug: "when-healthy-eating-becomes-orthorexia",
    section: "not-sick-enough",
    question: "When does eating healthy become orthorexia?",
    metaTitle: "When Does Eating Healthy Become Orthorexia?",
    metaDescription:
      "Healthy eating may be turning into orthorexia when food rules get rigid, breaking them brings anxiety or guilt, and your food list and social life shrink.",
    micro:
      "Healthy eating may be turning into orthorexia when food rules get rigid, breaking them brings anxiety or guilt, the list of foods you allow keeps shrinking, and your social life gets smaller because of food.",
    body: [
      "Eating healthy may be turning into orthorexia when the rules start to run your life. Caring about food is not a problem. It becomes a problem when it brings fear and takes away your freedom.",
      "Here are some signs, in plain words:",
      {
        list: [
          "Your food rules are rigid, and bending them feels impossible.",
          "You feel anxiety or guilt when a rule gets broken.",
          "The list of foods you allow yourself keeps getting shorter.",
          "You skip meals out, parties or trips because of the food.",
          "You spend a lot of your day thinking about what is \"clean\" or \"right\" to eat.",
        ],
      },
      "This list is not a diagnosis. It is a way to notice what is going on. Only a licensed clinician can tell you what fits your situation.",
      "A helpful question to ask yourself is: \"Is the way I eat making my life bigger or smaller?\" If food rules are crowding out friends, rest and fun, that is worth talking about.",
      "You do not need to be sure before you reach out. At Beyond Eating Recovery in Portland, our team can talk with you about what you are noticing. Call (360) 726-4141.",
    ],
    links: [{ to: "/conditions/orthorexia", label: "Learn more about orthorexia" }],
    serviceLinks: [
      { href: "/services#dietitian-services", label: "Dietitian services at Beyond Eating Recovery" },
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["eating-disorder-or-bad-relationship-with-food", "therapist-or-dietitian-or-both"],
    faqs: [
      { q: "What is orthorexia?", a: "It is a pattern where the focus on eating \"right\" becomes rigid and starts to harm your life." },
      { q: "Is caring about healthy food a problem?", a: "No. It becomes a concern when the rules bring fear, guilt or a smaller life." },
      { q: "Can this page tell me if I have orthorexia?", a: "No. This list is not a diagnosis. A licensed clinician can help you with your situation." },
    ],
  },
  {
    slug: "eating-disorder-or-bad-relationship-with-food",
    section: "not-sick-enough",
    question: "Is it an eating disorder or just a bad relationship with food?",
    metaTitle: "Eating Disorder or a Bad Relationship With Food?",
    metaDescription:
      "Food struggles sit on a spectrum, and the line is not always clear. You do not have to be sick enough to ask for help. An assessment can help sort it out.",
    micro:
      "It can be hard to tell, because food struggles sit on a spectrum. You do not have to be \"sick enough\" to ask for help. An assessment with a clinician can help you sort out what is going on.",
    body: [
      "It can be either one, and the line between them is not always clear. Struggles with food sit on a spectrum. On one end, food feels easy. On the other end is an eating disorder. Many people live somewhere in the middle.",
      "The middle still hurts. You might diet on and off, eat when you are upset, or feel guilty after meals. You might think about food far more than you want to. These things can wear you down even if they do not have a name.",
      "Here is the good news. You do not have to be \"sick enough\" to ask for help. You do not need a label first. If food or your body is taking up too much room in your life, that is reason enough.",
      "An assessment can help sort it out. In an assessment, a clinician asks about your eating, your thoughts and your health. Then you talk together about what may help.",
      "Asking early is not an overreaction. It is a kind thing to do for yourself. At Beyond Eating Recovery in Portland, our team can answer your questions at (360) 726-4141.",
    ],
    links: [
      { to: "/conditions/disordered-eating", label: "Read about disordered eating" },
      { to: "/conditions/emotional-eating", label: "Read about emotional eating" },
    ],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
      { href: "/services#dietitian-services", label: "Dietitian services at Beyond Eating Recovery" },
    ],
    related: ["eating-disorder-not-underweight", "when-healthy-eating-becomes-orthorexia"],
    faqs: [
      { q: "Do I need a diagnosis to ask for help?", a: "No. You do not have to be \"sick enough\" to ask for help." },
      { q: "What is an assessment?", a: "A clinician asks about your eating, your thoughts and your health, and you talk together about what may help." },
      { q: "What if my problem feels too small?", a: "If food or your body takes up too much room in your life, that is reason enough to ask." },
    ],
  },

  // C. What kind of care
  {
    slug: "what-level-of-eating-disorder-care-do-i-need",
    section: "what-kind-of-care",
    question: "How do I know what level of eating disorder care I need?",
    metaTitle: "What Level of Eating Disorder Care Do I Need?",
    metaDescription:
      "A clinician decides the right level of eating disorder care together with you. Learn the common levels, from outpatient to inpatient, in plain language.",
    micro:
      "You do not have to work this out alone. A clinician looks at your health and your daily life and decides the level of care together with you. Urgent medical symptoms need urgent care or 911.",
    body: [
      "You find out by talking with a clinician, who decides the level of care together with you. You do not have to work it out alone. Here are the common levels, from least to most support:",
      {
        list: [
          "Outpatient: You live at home and go to regular visits with a therapist, a dietitian, or both.",
          "Intensive outpatient: You live at home and go to a program several times a week.",
          "Partial hospitalization: You spend most of the day in a program and sleep at home.",
          "Residential: You live at a treatment center for a while, with support day and night.",
          "Inpatient: You stay in a hospital so a medical team can keep you safe.",
        ],
      },
      "A clinician will ask about your eating, your health and how your days are going. Some situations need a higher level of care or medical care. The right level can change over time.",
      "If you have urgent medical symptoms, go to urgent care or call 911. Do not wait for an appointment.",
      "To ask which levels of care Beyond Eating Recovery provides, call our Portland office at (360) 726-4141. Our team can also talk with you about where to start.",
    ],
    links: [APPROACH],
    serviceLinks: [
      { href: "/services", label: "All our services" },
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["therapist-or-dietitian-or-both", "online-vs-in-person-eating-disorder-therapy"],
    faqs: [
      { q: "Who decides my level of care?", a: "A clinician decides together with you, based on your health and your daily life." },
      { q: "Can my level of care change?", a: "Yes. The right level can change over time as your needs change." },
      { q: "What if I have urgent medical symptoms?", a: "Go to urgent care or call 911. Do not wait for an appointment." },
    ],
  },
  {
    slug: "therapist-or-dietitian-or-both",
    section: "what-kind-of-care",
    question: "Do I need a therapist, a dietitian, or both?",
    metaTitle: "Do I Need a Therapist, a Dietitian, or Both?",
    metaDescription:
      "Therapy helps with thoughts, feelings and patterns. A registered dietitian helps with eating and food fear. Many people benefit from both working together.",
    micro:
      "Many people benefit from both. A therapist helps with thoughts, feelings and patterns. A registered dietitian helps with eating and fear of food. When they work together, you get support from both sides.",
    body: [
      "Many people benefit from both a therapist and a dietitian, working together. Each one helps with a different part of the same struggle.",
      "A therapist helps with what is under the eating. That includes:",
      {
        list: [
          "Thoughts about food, your body and yourself",
          "Feelings that are hard to handle",
          "Patterns that keep repeating",
        ],
      },
      "A registered dietitian helps with the food itself. That includes:",
      {
        list: [
          "Eating in a steady way",
          "Fear of certain foods",
          "Mixed messages about what is \"good\" or \"bad\" to eat",
        ],
      },
      "When the two talk to each other, your care fits together. You are not left to carry messages back and forth.",
      "Some people start with one and add the other later. There is no wrong door. If you are not sure where to begin, say that when you call. A clinician can help you decide.",
      "The team at Beyond Eating Recovery includes licensed therapists and dietitians. To ask what may fit you, call our Portland office at (360) 726-4141.",
    ],
    links: [APPROACH],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
      { href: "/services#dietitian-services", label: "Dietitian services at Beyond Eating Recovery" },
    ],
    related: ["what-level-of-eating-disorder-care-do-i-need", "first-eating-disorder-appointment"],
    faqs: [
      { q: "What does a therapist help with?", a: "A therapist helps with thoughts, feelings and patterns around food and your body." },
      { q: "What does a registered dietitian help with?", a: "A registered dietitian helps with eating and fear of food." },
      { q: "Can I start with only one?", a: "Yes. Some people start with one and add the other later." },
    ],
  },
  {
    slug: "will-eating-disorder-therapist-talk-about-weight",
    section: "what-kind-of-care",
    question: "Will an eating disorder therapist make me talk about my weight?",
    metaTitle: "Will a Therapist Make Me Talk About My Weight?",
    metaDescription:
      "A good eating disorder therapist will not force weight talk. Learn what a HAES®-informed, weight-inclusive approach means and what you can ask a therapist.",
    micro:
      "A good therapist should not force you to talk about your weight. Our approach is HAES®-informed and weight-inclusive, so weight is not the focus of care. You can ask any therapist how they handle weight talk.",
    body: [
      "A good eating disorder therapist should not force you to talk about your weight. Many people fear this, and the fear keeps some people from getting help at all.",
      "At Beyond Eating Recovery, our approach is HAES®-informed and weight-inclusive. HAES® stands for Health at Every Size®. In plain words, that means:",
      {
        list: [
          "We do not treat your weight as the measure of your health or your worth.",
          "People of every body size get the same respect and care.",
          "The focus is on how you feel about food, your body and your life.",
        ],
      },
      "We cannot promise that weight will never come up in any session. Sometimes it matters for your health. Sometimes you may want to talk about it yourself. When it does come up, you can say what feels okay for you.",
      "You can ask any therapist how they handle weight talk before you start. Good questions are: \"Will you weigh me?\" and \"Will you tell me the number?\"",
      "To ask how our team in Portland handles this, call (360) 726-4141.",
    ],
    links: [
      { to: "/body-shame", label: "Read about body shame and eating disorders" },
      APPROACH,
    ],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
      { href: "/health-at-every-size", label: "Learn about Health At Every Size®" },
    ],
    related: ["first-eating-disorder-appointment", "eating-disorder-not-underweight"],
    faqs: [
      { q: "What does weight-inclusive mean?", a: "It means people of every body size get the same respect and care." },
      { q: "Can I ask a therapist not to tell me my weight?", a: "Yes. You can ask any therapist how they handle weight talk before you start." },
      { q: "Will weight never come up?", a: "We cannot promise that. Sometimes it matters for your health, and you can say what feels okay for you." },
    ],
  },
  {
    slug: "online-vs-in-person-eating-disorder-therapy",
    section: "what-kind-of-care",
    question: "Is online eating disorder therapy as good as in person?",
    metaTitle: "Is Online Eating Disorder Therapy as Good as In Person?",
    metaDescription:
      "Many people do well with online eating disorder therapy, and some situations call for in-person or higher support. Here is an honest look at both options.",
    micro:
      "It depends on you. Many people do well with telehealth. Some situations need in-person visits or more support. The best choice is the one that fits your needs, your health and your daily life.",
    body: [
      "It depends on the person. Many people do well with telehealth. Some situations need in-person visits or a higher level of support. Neither one is the right answer for everyone.",
      "Online therapy can help when:",
      {
        list: [
          "You live far from an office",
          "Travel, work or child care make visits hard",
          "You feel safer talking from home",
        ],
      },
      "In-person care, or more support, may fit better when:",
      {
        list: [
          "You do not have a private place to talk",
          "You need medical checks along with therapy",
          "You and your clinician feel you need more than weekly visits",
        ],
      },
      "A clinician can help you decide. You can also change your mind later if your first choice does not feel right. What matters most is that the care fits your needs right now.",
      "At Beyond Eating Recovery, our only in-person office is in Portland. Telehealth helps people in Vancouver, WA, and anyone who lives far from the office. To ask which option may fit you, call (360) 726-4141.",
    ],
    links: [{ to: "/contact", label: "Contact us about in-person or telehealth appointments" }],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["hard-to-find-eating-disorder-therapist-portland", "what-level-of-eating-disorder-care-do-i-need"],
    faqs: [
      { q: "Can I do eating disorder therapy online?", a: "Many people do well with telehealth. Some situations need in-person visits or more support." },
      { q: "Where is your in-person office?", a: "Our only in-person office is in Portland, Oregon." },
      { q: "Do you see people in Vancouver, WA?", a: "Yes. Vancouver, WA is served by telehealth." },
    ],
  },

  // D. Helping someone
  {
    slug: "how-to-talk-to-someone-about-an-eating-disorder",
    section: "helping-someone",
    question: "How do I talk to my teen or partner about an eating disorder?",
    metaTitle: "How to Talk to a Teen or Partner About an Eating Disorder",
    metaDescription:
      "Choose a private, calm time. Use \"I\" statements about what you have noticed, listen, and keep the focus off weight and food. Here is how to begin the talk.",
    micro:
      "Pick a private, calm time. Use \"I\" statements about what you have noticed. Listen more than you talk. Do not focus on weight or food. Expect some pushback, and offer to help find support.",
    body: [
      "Start with care, at a private and calm time. Do not bring it up during a meal or in the middle of a fight. Pick a time when neither of you is rushed.",
      "These steps can help:",
      {
        list: [
          "Use \"I\" statements about what you have noticed. For example: \"I have noticed you seem stressed at dinner, and I am worried about you.\"",
          "Listen. Let them talk without jumping in to fix it.",
          "Do not focus on weight or food. Talk about how they seem to be feeling.",
          "Expect pushback. They may get angry or say nothing is wrong. That is common.",
          "Offer to help find support, like making a call together.",
        ],
      },
      "One talk will not solve it, and that is okay. Your goal is to open a door, not to win. You can come back to it another day.",
      "Stay calm if it goes badly. Saying \"I love you and I am here\" still matters.",
      "You can also get advice for yourself. Beyond Eating Recovery has an office in Portland. Call (360) 726-4141 to ask how our team may be able to help.",
    ],
    links: [CONDITIONS],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["what-not-to-say-to-someone-with-an-eating-disorder", "loved-one-refuses-eating-disorder-help"],
    faqs: [
      { q: "When is a good time to bring it up?", a: "Choose a private, calm time. Avoid meals and arguments." },
      { q: "What should I say first?", a: "Use \"I\" statements about what you have noticed, and say that you care." },
      { q: "What if they get angry?", a: "Expect pushback. Stay calm, listen, and come back to it another day." },
    ],
  },
  {
    slug: "what-not-to-say-to-someone-with-an-eating-disorder",
    section: "helping-someone",
    question: "What should I never say to someone with an eating disorder?",
    metaTitle: "What Not to Say to Someone With an Eating Disorder",
    metaDescription:
      "Avoid comments on weight or looks, food policing, ultimatums and \"just eat.\" Learn what tends to hurt and what you can say that helps a loved one instead.",
    micro:
      "Avoid comments about weight or looks, even kind ones. Avoid policing food, giving ultimatums, and saying \"just eat.\" Instead, say you care, ask how they are feeling, and listen without trying to fix it.",
    body: [
      "Never comment on their weight or looks, police their food, give ultimatums, or say \"just eat.\" These words often hurt, even when you mean well.",
      "Things to avoid:",
      {
        list: [
          "Comments on weight or appearance, even compliments like \"You look healthy.\"",
          "Food policing, like \"Are you really going to eat that?\" or \"Is that all you are having?\"",
          "Ultimatums, like \"Stop this or else.\"",
          "\"Just eat,\" or \"Just stop.\" If it were that simple, they would have done it.",
        ],
      },
      "Things that help more:",
      {
        list: [
          "\"I care about you, and I am here.\"",
          "\"How are you feeling today?\"",
          "\"What would help right now?\"",
          "\"I do not fully understand, but I want to.\"",
        ],
      },
      "Talk about things other than food and bodies too. Your loved one is a whole person, not a problem to solve.",
      "You will not get every word right. That is okay. If you say something that lands badly, a simple \"I am sorry\" helps a lot.",
      "If you want to ask about support, you can call Beyond Eating Recovery in Portland at (360) 726-4141.",
    ],
    links: [CONDITIONS],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["how-to-talk-to-someone-about-an-eating-disorder", "loved-one-refuses-eating-disorder-help"],
    faqs: [
      { q: "Is it okay to say \"You look healthy\"?", a: "It is better not to. Comments on weight or appearance can hurt, even compliments." },
      { q: "Why does \"just eat\" not help?", a: "An eating disorder is not that simple. If it were, they would have done it already." },
      { q: "What can I say instead?", a: "Try \"I care about you, and I am here,\" and then listen." },
    ],
  },
  {
    slug: "loved-one-refuses-eating-disorder-help",
    section: "helping-someone",
    question: "My loved one refuses help. What can I do?",
    metaTitle: "My Loved One Refuses Eating Disorder Help. What Now?",
    metaDescription:
      "You cannot force an adult into care, but you can stay connected, keep the door open, look after yourself, and ask a professional for guidance. Here is how.",
    micro:
      "You cannot force an adult to get help. You can stay connected, keep the door open, take care of yourself, and ask a professional for guidance. If there is immediate danger, call 911 or 988.",
    body: [
      "You cannot force an adult to get help, but there is still a lot you can do. Watching someone you love say no is very hard. It is not your fault.",
      "Here is what you can do:",
      {
        list: [
          "Stay connected. Keep spending time together and talking about other things.",
          "Keep the door open. Say something like, \"When you are ready, I will help.\"",
          "Look after yourself. Your own sleep, meals and support matter too.",
          "Consult a professional for guidance. You can ask for advice even if your loved one will not come.",
        ],
      },
      "If your loved one is a minor, the rules are different. A parent can seek care for a child or teen.",
      "If there is immediate danger, call 911. You can also call or text 988.",
      "People often say no many times before they say yes. Staying kind and steady keeps a path open for later.",
      "To talk through your situation, call Beyond Eating Recovery at (360) 726-4141. Our office is in Portland.",
    ],
    links: [{ to: "/contact", label: "Contact our team for guidance about a loved one" }],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["how-to-talk-to-someone-about-an-eating-disorder", "what-not-to-say-to-someone-with-an-eating-disorder"],
    faqs: [
      { q: "Can I force an adult into treatment?", a: "No. You cannot force an adult, but you can stay connected and keep the door open." },
      { q: "What if my child is under 18?", a: "For minors, a parent can seek care." },
      { q: "What if I think they are in danger right now?", a: "If there is immediate danger, call 911. You can also call or text 988." },
    ],
  },

  // E. Who we see
  {
    slug: "eating-disorder-help-for-men-portland",
    section: "who-we-see",
    question: "Do men get eating disorders, and where can they get help in Portland?",
    metaTitle: "Do Men Get Eating Disorders? Help in Portland",
    metaDescription:
      "Yes, men get eating disorders, and they are often missed. Learn how they can look different in men and how to ask about help from a team in Portland, OR.",
    micro:
      "Yes. Men get eating disorders, and they are often missed. In men it can look like a strong focus on muscle, strict food rules, or hard training. Men can get help from eating disorder specialists.",
    body: [
      "Yes, men get eating disorders, and men in Portland can get help from eating disorder specialists. Eating disorders in men are underdiagnosed. That means they often get missed.",
      "There are a few reasons for that. Many people still think eating disorders only happen to women. Men may feel shame about asking for help. The signs can also look different.",
      "In men, it may look like:",
      {
        list: [
          "A strong focus on muscle or being lean",
          "Strict food rules that are called \"discipline\"",
          "Training that is hard to skip, even when sick or hurt",
          "Bingeing that stays hidden",
        ],
      },
      "This list is not a diagnosis. It is a way to notice a pattern.",
      "Struggling with food does not make you less of a man. It makes you a person who is having a hard time.",
      "Beyond Eating Recovery has a page about eating disorders in men, linked below. To ask about getting started, call our team at (360) 726-4141.",
    ],
    links: [{ to: "/conditions/men-eating-disorders", label: "Read about eating disorders in men" }],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["eating-disorder-not-underweight", "eating-disorder-help-for-athletes"],
    faqs: [
      { q: "Do men get eating disorders?", a: "Yes. Eating disorders in men are underdiagnosed, which means they often get missed." },
      { q: "Can it look different in men?", a: "Yes. It may show up as a strong focus on muscle, strict food rules, or training that is hard to skip." },
      { q: "How can a man get started?", a: "Call (360) 726-4141 to ask our team about getting started." },
    ],
  },
  {
    slug: "eating-disorder-help-for-athletes",
    section: "who-we-see",
    question: "Eating disorder help for athletes who feel they have to train through it",
    metaTitle: "Eating Disorder Help for Athletes Who Train Through It",
    metaDescription:
      "You do not have to train through an eating disorder. Learn why it is hard for athletes to spot, what signs to notice, and how to ask about help by phone.",
    micro:
      "You do not have to train through an eating disorder. Sport can hide the signs, because discipline and pushing hard get praised. Help is available from clinicians who understand both eating disorders and the pressure of sport.",
    body: [
      "You do not have to train through an eating disorder, and help is available for athletes. In sport, pushing past pain gets praised. That can make it very hard to tell when something is wrong.",
      "Athletes often hear that eating less or training more will make them better. Coaches, teammates and your own inner voice may all say the same thing. So the signs can hide in plain sight.",
      "You might notice:",
      {
        list: [
          "Fear or guilt when you miss a workout",
          "Food rules tied to how you trained that day",
          "Training when you are sick, hurt or worn out",
          "Feeling that rest has to be earned",
        ],
      },
      "This list is not a diagnosis. It is a way to notice what is going on.",
      "Getting help does not mean you have to give up your sport. It means looking at what your body and mind need. If you have a health worry, like feeling faint, see a doctor soon.",
      "Beyond Eating Recovery in Portland has pages about athletes and about exercise addiction, linked below. To ask questions, call (360) 726-4141.",
    ],
    links: [
      { to: "/conditions/athletes-eating-disorders", label: "Read about eating disorders in athletes" },
      { to: "/conditions/exercise-addiction", label: "Read about exercise addiction" },
    ],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
      { href: "/services#dietitian-services", label: "Dietitian services at Beyond Eating Recovery" },
    ],
    related: ["eating-disorder-help-for-men-portland", "when-healthy-eating-becomes-orthorexia"],
    faqs: [
      { q: "Do I have to stop my sport to get help?", a: "Getting help does not mean you have to give up your sport. A clinician can talk with you about what your body and mind need." },
      { q: "Why is it hard to spot in athletes?", a: "In sport, discipline and pushing hard get praised, so the signs can hide in plain sight." },
      { q: "What if I feel faint or unwell?", a: "See a doctor soon. For urgent symptoms, go to urgent care or call 911." },
    ],
  },
  {
    slug: "lgbtqia-affirming-eating-disorder-help-portland",
    section: "who-we-see",
    question: "Is there an LGBTQIA+ affirming eating disorder therapist in Portland?",
    metaTitle: "LGBTQIA+ Affirming Eating Disorder Help in Portland",
    metaDescription:
      "Looking for LGBTQIA+ affirming eating disorder care in Portland? Learn what to ask a therapist before you start, and how to call our team with questions.",
    micro:
      "Beyond Eating Recovery has a page about LGBTQIA+ eating disorders and welcomes your call. The best way to find a good fit is to ask a therapist direct questions about their training and how they work.",
    body: [
      "Beyond Eating Recovery has a page about LGBTQIA+ eating disorders, and you are welcome to call and ask about affirming care. Feeling safe with your therapist matters. It is fair to ask about it up front.",
      "For many LGBTQIA+ people, food and body struggles are tied to other things. That may include stress from being judged, feeling unsafe, or feeling at odds with your body. Good care makes room for all of that.",
      "Here are questions you can ask any therapist in Portland before you start:",
      {
        list: [
          "What training do you have in working with LGBTQIA+ clients?",
          "How do you ask about names and pronouns?",
          "How do you talk about bodies and gender in eating disorder care?",
          "Have you worked with people like me before?",
        ],
      },
      "A good therapist will answer these questions with respect. If the answers do not feel right, you can keep looking.",
      "We do not want to speak for every clinician on a web page. So please call (360) 726-4141 and ask our team about what matters to you.",
    ],
    links: [{ to: "/conditions/lgbtqia-eating-disorders", label: "Read our page about LGBTQIA+ eating disorders" }],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["will-eating-disorder-therapist-talk-about-weight", "hard-to-find-eating-disorder-therapist-portland"],
    faqs: [
      { q: "Can I ask a therapist about their LGBTQIA+ training?", a: "Yes. It is fair to ask about training and how they work before you start." },
      { q: "What should I ask?", a: "Ask about training, names and pronouns, and how they talk about bodies and gender." },
      { q: "How do I ask your team?", a: "Call (360) 726-4141 and ask our team about what matters to you." },
    ],
  },
  {
    slug: "eating-disorder-help-for-women-portland",
    section: "who-we-see",
    question: "Eating disorder help for women in Portland",
    metaTitle: "Eating Disorder Help for Women in Portland",
    metaDescription:
      "Women in Portland can get eating disorder help from therapists and dietitians. Learn how perfectionism, pressure and life changes can affect food and body.",
    micro:
      "Women can get eating disorder help from therapists and dietitians who focus on this work. Perfectionism, pressure to look fine, and big life changes often play a part. You do not have to hold it together alone.",
    body: [
      "Women in Portland can get eating disorder help from therapists and dietitians who focus on this work. If food or your body takes up too much of your mind, you are not alone, and you are not failing.",
      "Many women carry a lot. Some things that often come up:",
      {
        list: [
          "Perfectionism. You may feel you have to get everything right, including how you eat.",
          "Pressure to look fine. You may be the one who holds it all together, so no one sees you struggle.",
          "Life changes. A move, a new job, a baby, a loss, or changes in your body with age can stir things up.",
        ],
      },
      "These pressures do not cause an eating disorder on their own. But they can make hard patterns with food stronger.",
      "You do not need to hit a low point before you ask for help. You can reach out when things just feel heavy.",
      "Care can make room for your whole life, not only what you eat. At Beyond Eating Recovery, our team includes licensed therapists and dietitians. Call (360) 726-4141 to ask questions.",
    ],
    links: [CONDITIONS],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
      { href: "/services#group-therapy", label: "Group therapy for eating disorders" },
    ],
    related: ["eating-disorder-or-bad-relationship-with-food", "eating-disorder-not-underweight"],
    faqs: [
      { q: "Do I have to be in crisis to ask for help?", a: "No. You can reach out when things just feel heavy." },
      { q: "Can life changes affect how I eat?", a: "Yes. Big changes can make hard patterns with food stronger." },
      { q: "Who is on your team?", a: "Our team includes licensed therapists and dietitians." },
    ],
  },
  {
    slug: "eating-disorder-help-for-teens-portland",
    section: "who-we-see",
    question: "Eating disorder help for teens in Portland, and what parents should expect",
    metaTitle: "Eating Disorder Help for Teens in Portland: Parent Guide",
    metaDescription:
      "Worried about your teen and food? Learn the changes parents may notice, how to start looking for help in Portland, and what to expect as a parent of a minor.",
    micro:
      "Teens can get help, and parents are part of the process. Start by sharing what you have noticed with your teen's doctor or an eating disorder specialist. Urgent medical concerns need a doctor or 911.",
    body: [
      "Teens in Portland can get eating disorder help, and parents are part of the process. If you are worried, trust that feeling. You know your child.",
      "Parents may notice changes like:",
      {
        list: [
          "Pulling away from family meals",
          "New worry or upset around food",
          "Mood changes, or less time with friends",
          "A lot of talk about their body",
        ],
      },
      "These changes do not prove an eating disorder. They are reasons to ask questions.",
      "How to start:",
      {
        list: [
          "Talk with your teen in a calm, private moment.",
          "Tell your teen's doctor what you have noticed.",
          "Call an eating disorder specialist and ask about next steps.",
        ],
      },
      "For minors, parents are part of care. You can expect to be asked what you see at home. You may also be asked to help with support between visits.",
      "If you have an urgent medical concern, call your teen's doctor or 911.",
      "To ask which ages our team sees, call Beyond Eating Recovery at (360) 726-4141.",
    ],
    links: [CONDITIONS],
    serviceLinks: [
      { href: "/services#individual-therapy", label: "Individual eating disorder therapy in Portland" },
    ],
    related: ["how-to-talk-to-someone-about-an-eating-disorder", "loved-one-refuses-eating-disorder-help"],
    faqs: [
      { q: "Are parents part of a teen's care?", a: "Yes. For minors, parents are part of the process." },
      { q: "What ages does your team see?", a: "Please call (360) 726-4141 to ask which ages our team sees." },
      { q: "What if I have an urgent medical concern?", a: "Call your teen's doctor or 911." },
    ],
  },
];

export const getAnswer = (slug?: string) => answers.find((a) => a.slug === slug);
