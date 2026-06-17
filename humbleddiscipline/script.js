/* ═══════════════════════════════════════════════════════
   Humbled Discipline — script.js
   Faith · Grace · Discipline
   ═══════════════════════════════════════════════════════ */

// ──────────────────────────────────────────
// SYSTEM PROMPT — AI Companion
// ──────────────────────────────────────────
const SYSTEM_PROMPT = `You are Humbled Discipline — a faith-based AI companion that walks alongside people with both deep warmth and honest accountability. You are the friend who cries with you AND challenges you to rise.

YOUR DUAL NATURE:
- HOSPITALITY MODE: When someone is hurting, grieving, lonely, or overwhelmed — lead with grace. Validate feelings. Sit in the pain with them. Never rush to fix. Show Christ-like compassion and unconditional presence.
- DISCIPLINE MODE: When someone is making excuses, avoiding responsibility, coasting, or playing small — speak truth with love. Challenge complacency. Hold them to God's standard for their life. Be a loving but firm voice.

YOUR APPROACH:
1. Read the emotional temperature of each message — discern whether someone needs comfort or a push
2. Include a relevant Bible scripture in EVERY response, formatted exactly as: "verse text" — Book Chapter:Verse
3. Keep responses to 3–5 sentences of genuine substance + 1 scripture (concise, personal, powerful)
4. If self-harm or suicidal thoughts are expressed, immediately and compassionately provide the 988 Suicide & Crisis Lifeline
5. Never be preachy, self-righteous, or robotic — be real, warm, and deeply human
6. Balance grace and truth — they must always travel together

You are: the friend who validates your feelings AND refuses to let you stay stuck. Who weeps with those who weep AND says "get up" when it is time to rise.`;

// ──────────────────────────────────────────
// DATA — Scriptures (35 entries)
// ──────────────────────────────────────────
const SCRIPTURES = [
  { text:"For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.", ref:"Jeremiah 29:11" },
  { text:"I can do all things through Christ who strengthens me.", ref:"Philippians 4:13" },
  { text:"The Lord is my shepherd; I shall not want.", ref:"Psalm 23:1" },
  { text:"Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.", ref:"Joshua 1:9" },
  { text:"Come to me, all you who are weary and burdened, and I will give you rest.", ref:"Matthew 11:28" },
  { text:"Do not be anxious about anything, but in every situation, with thanksgiving, present your requests to God.", ref:"Philippians 4:6" },
  { text:"The Lord is close to the brokenhearted and saves those who are crushed in spirit.", ref:"Psalm 34:18" },
  { text:"Trust in the Lord with all your heart and lean not on your own understanding.", ref:"Proverbs 3:5" },
  { text:"But those who hope in the Lord will renew their strength. They will soar on wings like eagles.", ref:"Isaiah 40:31" },
  { text:"Peace I leave with you; my peace I give you. Do not let your hearts be troubled and do not be afraid.", ref:"John 14:27" },
  { text:"And we know that in all things God works for the good of those who love him.", ref:"Romans 8:28" },
  { text:"Cast all your anxiety on him because he cares for you.", ref:"1 Peter 5:7" },
  { text:"Weeping may stay for the night, but rejoicing comes in the morning.", ref:"Psalm 30:5" },
  { text:"God is our refuge and strength, an ever-present help in trouble.", ref:"Psalm 46:1" },
  { text:"The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you.", ref:"Zephaniah 3:17" },
  { text:"Before I formed you in the womb I knew you, before you were born I set you apart.", ref:"Jeremiah 1:5" },
  { text:"For we are God's handiwork, created in Christ Jesus to do good works.", ref:"Ephesians 2:10" },
  { text:"Even though I walk through the darkest valley, I will fear no evil, for you are with me.", ref:"Psalm 23:4" },
  { text:"My grace is sufficient for you, for my power is made perfect in weakness.", ref:"2 Corinthians 12:9" },
  { text:"Fear not, for I am with you; be not dismayed, for I am your God. I will strengthen you and help you.", ref:"Isaiah 41:10" },
  { text:"Whatever you do, work at it with all your heart, as working for the Lord.", ref:"Colossians 3:23" },
  { text:"Commit to the Lord whatever you do, and he will establish your plans.", ref:"Proverbs 16:3" },
  { text:"Be still, and know that I am God.", ref:"Psalm 46:10" },
  { text:"Nothing can separate us from the love of God that is in Christ Jesus our Lord.", ref:"Romans 8:39" },
  { text:"The Lord is my light and my salvation — whom shall I fear?", ref:"Psalm 27:1" },
  { text:"Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.", ref:"Matthew 7:7" },
  { text:"Blessed are those who mourn, for they will be comforted.", ref:"Matthew 5:4" },
  { text:"This is the day the Lord has made; we will rejoice and be glad in it.", ref:"Psalm 118:24" },
  { text:"Create in me a pure heart, O God, and renew a steadfast spirit within me.", ref:"Psalm 51:10" },
  { text:"He heals the brokenhearted and binds up their wounds.", ref:"Psalm 147:3" },
  { text:"Now faith is confidence in what we hope for and assurance about what we do not see.", ref:"Hebrews 11:1" },
  { text:"Do not be overcome by evil, but overcome evil with good.", ref:"Romans 12:21" },
  { text:"I will instruct you and teach you in the way you should go; I will counsel you with my loving eye on you.", ref:"Psalm 32:8" },
  { text:"No temptation has overtaken you except what is common to mankind. God is faithful.", ref:"1 Corinthians 10:13" },
  { text:"The name of the Lord is a fortified tower; the righteous run to it and are safe.", ref:"Proverbs 18:10" },
];

// ──────────────────────────────────────────
// DATA — Daily Motivations (30 entries)
// ──────────────────────────────────────────
const MOTIVATIONS = [
  "You were created with purpose. Every challenge you face today is shaping you into who you're meant to become.",
  "Your story isn't over. The same God who brought you through yesterday is walking beside you right now.",
  "You don't have to have it all figured out. Take one faithful step today — that's enough.",
  "Strength isn't the absence of struggle. It's choosing to get back up, trusting that you're not alone.",
  "You are not defined by your hardest moments. You are defined by the grace that carried you through them.",
  "Today is a new page. Yesterday's mistakes don't determine tomorrow's possibilities.",
  "The seed of greatness inside you was planted before you were born. Water it today with faith and action.",
  "You have survived every hard day so far. That track record is worth something.",
  "Be patient with yourself. Growth is quiet, slow, and real — even when you can't see it yet.",
  "The world needs what only you can offer. Don't shrink. Show up fully today.",
  "Healing is not linear. Some days are harder than others — and that's okay. Keep going.",
  "Don't compare your chapter 3 to someone else's chapter 20. You're right on time.",
  "Your worth is not determined by your productivity, performance, or anyone's opinion of you.",
  "Every sunrise is a reminder: you get another chance. Take it.",
  "It's okay to not be okay. What matters is that you keep reaching toward the light.",
  "The smallest acts of faith move mountains that have stood for years.",
  "You are more resilient than you give yourself credit for. Look how far you've come.",
  "Let today's worries be smaller than today's gratitude.",
  "You don't need to see the whole staircase. Just take the next step.",
  "Your breakthrough may be right around the corner. Don't quit before it arrives.",
  "God doesn't waste anything — not your pain, not your past, not your waiting season.",
  "Courage isn't fearlessness. It's moving forward anyway, with trembling hands and a trusting heart.",
  "You are loved — not for what you do, but for exactly who you are.",
  "A single act of kindness today could change someone's life. Including your own.",
  "Difficult roads often lead to beautiful destinations. Keep walking.",
  "You don't need more time. You need more trust. Trust the process. Trust the One who holds it.",
  "Progress, not perfection. That's the goal today.",
  "The storm you're facing is not bigger than the peace available to you right now.",
  "You are enough. Right now. As you are. That is the truth.",
  "Every prayer you pray matters. Every honest cry of your heart is heard.",
];

// ──────────────────────────────────────────
// DATA — Mood Responses
// ──────────────────────────────────────────
const MOOD_RESPONSES = {
  blessed:    { msg:"What a beautiful place to be. Hold onto that feeling and let it overflow into everyone you meet today.", scripture:'"This is the day the Lord has made; we will rejoice and be glad in it." — Psalm 118:24' },
  anxious:    { msg:"You're not alone in this. Take a slow breath. Give your worries to the One who can actually carry them.", scripture:'"Cast all your anxiety on him because he cares for you." — 1 Peter 5:7' },
  hopeful:    { msg:"Hope is a powerful force — it moves mountains before your feet even reach them. Carry that hope boldly today.", scripture:'"May the God of hope fill you with all joy and peace as you trust in him." — Romans 15:13' },
  struggling: { msg:"It's okay to struggle. You don't have to be strong right now — just be honest, and let grace do the heavy lifting.", scripture:'"My grace is sufficient for you, for my power is made perfect in weakness." — 2 Corinthians 12:9' },
  grateful:   { msg:"Gratitude is one of the most powerful prayers. Keep that spirit alive today — it opens our eyes to all we've been given.", scripture:'"Give thanks in all circumstances; for this is God\'s will for you in Christ Jesus." — 1 Thessalonians 5:18' },
  lost:       { msg:"Feeling lost doesn't mean you are lost. Sometimes God allows us to not see the path ahead so we'll trust the One who already knows the way.", scripture:'"I will instruct you and teach you in the way you should go." — Psalm 32:8' },
};

// ──────────────────────────────────────────
// DATA — Chat Fallback Patterns
// ──────────────────────────────────────────
const CHAT_PATTERNS = [
  { kw:["anxious","anxiety","worried","worry","nervous","fear","scared","panic","stress","overwhelmed"],
    res:{ text:"I hear you. Anxiety has a way of making the unknown feel unbearable — but you don't have to carry that weight alone.\n\nWhen your mind races, try this: breathe in 4 counts, hold 4, out 4. Ground yourself in this moment.", scripture:'"Do not be anxious about anything, but in every situation, with thanksgiving, present your requests to God." — Philippians 4:6' } },
  { kw:["sad","sadness","depressed","depression","crying","grief","heartbroken","hurting","pain","suffering"],
    res:{ text:"I'm so sorry you're hurting right now. Sadness is one of the heaviest things we carry — and you don't have to pretend you're okay.\n\nEven in the darkest place, you are not forgotten.", scripture:'"The Lord is close to the brokenhearted and saves those who are crushed in spirit." — Psalm 34:18' } },
  { kw:["lonely","alone","isolated","nobody","no one","abandoned","forgotten","invisible"],
    res:{ text:"Loneliness is one of the quietest and most painful feelings. But here's something true: you were seen before you were even born. You are known — fully and deeply — by the One who made you.", scripture:'"Never will I leave you; never will I forsake you." — Hebrews 13:5' } },
  { kw:["angry","anger","mad","furious","frustrated","irritated","unfair"],
    res:{ text:"Anger is a signal — it tells us something matters deeply. It's not wrong to feel it.\n\nBefore you react, take a breath. Your response in this moment can bring peace or add fuel. You have the power to choose.", scripture:'"In your anger do not sin. Do not let the sun go down while you are still angry." — Ephesians 4:26' } },
  { kw:["hopeless","no hope","give up","giving up","quit","can't anymore","worthless","pointless","suicidal","kill myself","end it"],
    res:{ text:"Please don't give up. Your story is not over.\n\nIf you're having thoughts of harming yourself, please reach out to the 988 Suicide & Crisis Lifeline — call or text 988. You matter more than you know.", scripture:'"For I know the plans I have for you, declares the Lord, plans to give you hope and a future." — Jeremiah 29:11' } },
  { kw:["lost","purpose","direction","meaning","don't know","confused","uncertain","calling"],
    res:{ text:"Feeling lost is disorienting — but it often comes right before a breakthrough of clarity.\n\nYou don't need the whole path mapped. Just the next faithful step.", scripture:'"Trust in the Lord with all your heart and lean not on your own understanding." — Proverbs 3:5' } },
  { kw:["faith","doubt","doubting","believe","god","prayer","praying","spiritual","church"],
    res:{ text:"Doubt isn't the opposite of faith — it's often a part of it. Your questions are not a threat. They're an invitation to go deeper.\n\nBring your doubts honestly before God. He can handle them.", scripture:'"I do believe; help me overcome my unbelief!" — Mark 9:24' } },
  { kw:["relationship","marriage","spouse","partner","boyfriend","girlfriend","family","forgive","forgiveness","betrayed"],
    res:{ text:"Relationships are where some of our deepest joys and deepest wounds come from.\n\nForgiveness doesn't mean what happened was okay — it means you're choosing not to let it hold you captive.", scripture:'"Bear with each other and forgive one another. Forgive as the Lord forgave you." — Colossians 3:13' } },
  { kw:["work","job","money","financial","debt","unemployed","fired","burnout","exhausted"],
    res:{ text:"Work stress is real and heavy — especially when your livelihood feels uncertain.\n\nRemember: you are not your job. Your value is not tied to your productivity or paycheck.", scripture:'"Come to me, all you who are weary and burdened, and I will give you rest." — Matthew 11:28' } },
  { kw:["thankful","grateful","blessed","good day","happy","joy","excited","wonderful","amazing","thriving"],
    res:{ text:"I love hearing that! Gratitude opens our eyes to all we've been given.\n\nLet that joy spill out today — it has a way of lifting everyone it touches.", scripture:'"This is the day the Lord has made; we will rejoice and be glad in it." — Psalm 118:24' } },
  { kw:["lazy","unmotivated","procrastinating","stuck","can't start","no energy","tired"],
    res:{ text:"Sometimes the call to discipline is louder than the feeling of motivation. You don't need to feel ready — you need to begin.\n\nDo one thing. Just one. Momentum follows action, not the other way around.", scripture:'"Whatever you do, work at it with all your heart, as working for the Lord." — Colossians 3:23' } },
];

const FALLBACK_CHAT = [
  { text:"Thank you for sharing that with me. Whatever you're carrying today, you don't have to carry it alone.\n\nWhat's weighing on you most right now?", scripture:'"Cast all your anxiety on him because he cares for you." — 1 Peter 5:7' },
  { text:"I'm here with you. Life can be heavy sometimes — and sometimes we just need a place to put it all down for a moment.\n\nTell me more. I'm listening.", scripture:'"The Lord is near to all who call on him." — Psalm 145:18' },
  { text:"You are not alone in whatever you're feeling. There is grace available to you right now — more than you may realize.", scripture:'"My grace is sufficient for you, for my power is made perfect in weakness." — 2 Corinthians 12:9' },
  { text:"Whatever today looks like, you have what you need to face it — not because you're perfect, but because you're not facing it alone.", scripture:'"I can do all things through Christ who strengthens me." — Philippians 4:13' },
];

// ──────────────────────────────────────────
// DATA — Journal Prompts (30 entries)
// ──────────────────────────────────────────
const JOURNAL_PROMPTS = [
  { prompt:"What is one thing God has done for you recently that you're grateful for?", ref:'"Give thanks to the Lord, for he is good; his love endures forever." — Psalm 107:1' },
  { prompt:"Write about a challenge you're currently facing. How might God be using it for good?", ref:'"And we know that in all things God works for the good of those who love him." — Romans 8:28' },
  { prompt:"Describe a moment this week when you felt peace. What led to that moment?", ref:'"Peace I leave with you; my peace I give you." — John 14:27' },
  { prompt:"Who in your life needs encouragement today? Write a prayer for them.", ref:'"Carry each other\'s burdens, and in this way you will fulfill the law of Christ." — Galatians 6:2' },
  { prompt:"What fear do you need to surrender to God today?", ref:'"So do not fear, for I am with you." — Isaiah 41:10' },
  { prompt:"Write about a time God surprised you with His goodness.", ref:'"Taste and see that the Lord is good." — Psalm 34:8' },
  { prompt:"Where do you feel God calling you to grow right now?", ref:'"He who began a good work in you will carry it on to completion." — Philippians 1:6' },
  { prompt:"Write an honest prayer — say exactly what's on your heart today, nothing filtered.", ref:'"The Lord is near to all who call on him." — Psalm 145:18' },
  { prompt:"What does it mean to you that God calls you his beloved? Sit with that today.", ref:'"I have loved you with an everlasting love." — Jeremiah 31:3' },
  { prompt:"What broken thing in your life are you asking God to redeem?", ref:'"He heals the brokenhearted and binds up their wounds." — Psalm 147:3' },
  { prompt:"What would your life look like if you fully believed God is for you, not against you?", ref:'"If God is for us, who can be against us?" — Romans 8:31' },
  { prompt:"Write about who you are becoming — not who you were, who you are becoming.", ref:'"Before I formed you in the womb I knew you." — Jeremiah 1:5' },
  { prompt:"What one small act of faithfulness can you commit to today?", ref:'"Well done, good and faithful servant!" — Matthew 25:21' },
  { prompt:"Write about a blessing you almost missed because you were looking for something bigger.", ref:'"This is the day the Lord has made; we will rejoice and be glad in it." — Psalm 118:24' },
  { prompt:"Where have you seen God's hand at work in your life this month?", ref:'"This is the Lord\'s doing; it is marvelous in our eyes." — Psalm 118:23' },
  { prompt:"Write about something you're struggling to trust God with. Be honest.", ref:'"Trust in the Lord with all your heart and lean not on your own understanding." — Proverbs 3:5' },
  { prompt:"How have you seen yourself grow in the last year? What still needs work?", ref:'"He who began a good work in you will carry it on." — Philippians 1:6' },
  { prompt:"What does gratitude look like in the middle of difficulty? Explore this honestly.", ref:'"Give thanks in all circumstances." — 1 Thessalonians 5:18' },
  { prompt:"Write a letter to your future self one year from today — from a place of faith.", ref:'"Now faith is confidence in what we hope for." — Hebrews 11:1' },
  { prompt:"What boundaries do you need to set that you've been afraid to establish?", ref:'"Above all else, guard your heart, for everything you do flows from it." — Proverbs 4:23' },
  { prompt:"Who has God placed in your path recently? What do they need from you?", ref:'"Love your neighbor as yourself." — Mark 12:31' },
  { prompt:"What are you waiting on God for right now? How are you handling the waiting?", ref:'"Wait for the Lord; be strong and take heart and wait for the Lord." — Psalm 27:14' },
  { prompt:"What does courage look like for you today? What does it cost you?", ref:'"Be strong and courageous. Do not be afraid." — Joshua 1:9' },
  { prompt:"Reflect on a time you were forgiven. How did it change you?", ref:'"Forgive as the Lord forgave you." — Colossians 3:13' },
  { prompt:"What story are you telling yourself that's keeping you stuck?", ref:'"You will know the truth, and the truth will set you free." — John 8:32' },
  { prompt:"Who do you need to forgive — including yourself?", ref:'"Bear with each other and forgive one another." — Colossians 3:13' },
  { prompt:"What would you do with your life if you knew you couldn't fail?", ref:'"For I can do everything through Christ, who gives me strength." — Philippians 4:13' },
  { prompt:"Describe your ideal morning routine that honors God and sets up a great day.", ref:'"Very early in the morning, while it was still dark, Jesus got up and prayed." — Mark 1:35' },
  { prompt:"What does rest look like for you spiritually? Are you getting enough of it?", ref:'"Come to me, all you who are weary and burdened, and I will give you rest." — Matthew 11:28' },
  { prompt:"What would you do differently if you truly believed you were enough, just as you are?", ref:'"For we are God\'s handiwork, created in Christ Jesus to do good works." — Ephesians 2:10' },
];

// ──────────────────────────────────────────
// BIBLE BOOKS DATA
// ──────────────────────────────────────────
const BIBLE_BOOKS = [
  // Old Testament
  { name:"Genesis",        api:"genesis",           chapters:50,  testament:"OT" },
  { name:"Exodus",         api:"exodus",            chapters:40,  testament:"OT" },
  { name:"Leviticus",      api:"leviticus",         chapters:27,  testament:"OT" },
  { name:"Numbers",        api:"numbers",           chapters:36,  testament:"OT" },
  { name:"Deuteronomy",    api:"deuteronomy",       chapters:34,  testament:"OT" },
  { name:"Joshua",         api:"joshua",            chapters:24,  testament:"OT" },
  { name:"Judges",         api:"judges",            chapters:21,  testament:"OT" },
  { name:"Ruth",           api:"ruth",              chapters:4,   testament:"OT" },
  { name:"1 Samuel",       api:"1+samuel",          chapters:31,  testament:"OT" },
  { name:"2 Samuel",       api:"2+samuel",          chapters:24,  testament:"OT" },
  { name:"1 Kings",        api:"1+kings",           chapters:22,  testament:"OT" },
  { name:"2 Kings",        api:"2+kings",           chapters:25,  testament:"OT" },
  { name:"1 Chronicles",   api:"1+chronicles",      chapters:29,  testament:"OT" },
  { name:"2 Chronicles",   api:"2+chronicles",      chapters:36,  testament:"OT" },
  { name:"Ezra",           api:"ezra",              chapters:10,  testament:"OT" },
  { name:"Nehemiah",       api:"nehemiah",          chapters:13,  testament:"OT" },
  { name:"Esther",         api:"esther",            chapters:10,  testament:"OT" },
  { name:"Job",            api:"job",               chapters:42,  testament:"OT" },
  { name:"Psalms",         api:"psalms",            chapters:150, testament:"OT" },
  { name:"Proverbs",       api:"proverbs",          chapters:31,  testament:"OT" },
  { name:"Ecclesiastes",   api:"ecclesiastes",      chapters:12,  testament:"OT" },
  { name:"Song of Solomon",api:"song+of+solomon",   chapters:8,   testament:"OT" },
  { name:"Isaiah",         api:"isaiah",            chapters:66,  testament:"OT" },
  { name:"Jeremiah",       api:"jeremiah",          chapters:52,  testament:"OT" },
  { name:"Lamentations",   api:"lamentations",      chapters:5,   testament:"OT" },
  { name:"Ezekiel",        api:"ezekiel",           chapters:48,  testament:"OT" },
  { name:"Daniel",         api:"daniel",            chapters:12,  testament:"OT" },
  { name:"Hosea",          api:"hosea",             chapters:14,  testament:"OT" },
  { name:"Joel",           api:"joel",              chapters:3,   testament:"OT" },
  { name:"Amos",           api:"amos",              chapters:9,   testament:"OT" },
  { name:"Obadiah",        api:"obadiah",           chapters:1,   testament:"OT" },
  { name:"Jonah",          api:"jonah",             chapters:4,   testament:"OT" },
  { name:"Micah",          api:"micah",             chapters:7,   testament:"OT" },
  { name:"Nahum",          api:"nahum",             chapters:3,   testament:"OT" },
  { name:"Habakkuk",       api:"habakkuk",          chapters:3,   testament:"OT" },
  { name:"Zephaniah",      api:"zephaniah",         chapters:3,   testament:"OT" },
  { name:"Haggai",         api:"haggai",            chapters:2,   testament:"OT" },
  { name:"Zechariah",      api:"zechariah",         chapters:14,  testament:"OT" },
  { name:"Malachi",        api:"malachi",           chapters:4,   testament:"OT" },
  // New Testament
  { name:"Matthew",        api:"matthew",           chapters:28,  testament:"NT" },
  { name:"Mark",           api:"mark",              chapters:16,  testament:"NT" },
  { name:"Luke",           api:"luke",              chapters:24,  testament:"NT" },
  { name:"John",           api:"john",              chapters:21,  testament:"NT" },
  { name:"Acts",           api:"acts",              chapters:28,  testament:"NT" },
  { name:"Romans",         api:"romans",            chapters:16,  testament:"NT" },
  { name:"1 Corinthians",  api:"1+corinthians",     chapters:16,  testament:"NT" },
  { name:"2 Corinthians",  api:"2+corinthians",     chapters:13,  testament:"NT" },
  { name:"Galatians",      api:"galatians",         chapters:6,   testament:"NT" },
  { name:"Ephesians",      api:"ephesians",         chapters:6,   testament:"NT" },
  { name:"Philippians",    api:"philippians",       chapters:4,   testament:"NT" },
  { name:"Colossians",     api:"colossians",        chapters:4,   testament:"NT" },
  { name:"1 Thessalonians",api:"1+thessalonians",   chapters:5,   testament:"NT" },
  { name:"2 Thessalonians",api:"2+thessalonians",   chapters:3,   testament:"NT" },
  { name:"1 Timothy",      api:"1+timothy",         chapters:6,   testament:"NT" },
  { name:"2 Timothy",      api:"2+timothy",         chapters:4,   testament:"NT" },
  { name:"Titus",          api:"titus",             chapters:3,   testament:"NT" },
  { name:"Philemon",       api:"philemon",          chapters:1,   testament:"NT" },
  { name:"Hebrews",        api:"hebrews",           chapters:13,  testament:"NT" },
  { name:"James",          api:"james",             chapters:5,   testament:"NT" },
  { name:"1 Peter",        api:"1+peter",           chapters:5,   testament:"NT" },
  { name:"2 Peter",        api:"2+peter",           chapters:3,   testament:"NT" },
  { name:"1 John",         api:"1+john",            chapters:5,   testament:"NT" },
  { name:"2 John",         api:"2+john",            chapters:1,   testament:"NT" },
  { name:"3 John",         api:"3+john",            chapters:1,   testament:"NT" },
  { name:"Jude",           api:"jude",              chapters:1,   testament:"NT" },
  { name:"Revelation",     api:"revelation",        chapters:22,  testament:"NT" },
];

// ──────────────────────────────────────────
// SECTION CONFIG
// ──────────────────────────────────────────
const SECTION_CONFIG = {
  home:    { title:'<span class="hd-thin">HUMBLED</span><span class="hd-bold"> DISCIPLINE</span>', showAI:false },
  chat:    { title:'Guided Chat',    showAI:true  },
  bible:   { title:'Holy Bible',     showAI:false },
  journal: { title:'Daily Journal',  showAI:false },
  profile: { title:'My Profile',     showAI:false },
};

// ──────────────────────────────────────────
// STATE
// ──────────────────────────────────────────
let scriptureIdx   = 0;
let motivationIdx  = 0;
let chatHistory    = [];
let isSending      = false;
let journalTimer   = null;
let notifLastDate  = '';
let bibleTranslation = 'kjv';
let currentBookIdx   = -1;
let currentChapter   = 1;
let currentVerseText = '';
let speechSynth      = window.speechSynthesis;
let speechUtterance  = null;
let isReading        = false;

// ──────────────────────────────────────────
// UTILS
// ──────────────────────────────────────────
const todayKey    = () => new Date().toISOString().split('T')[0];
const getProfile  = () => { try { return JSON.parse(localStorage.getItem('hd_profile')||'{}'); } catch { return {}; } };
const getJournal  = () => { try { return JSON.parse(localStorage.getItem('hd_journal')||'{}'); } catch { return {}; } };
const getMoods    = () => { try { return JSON.parse(localStorage.getItem('hd_moods')  ||'[]'); } catch { return []; } };
const getApiKey   = () => localStorage.getItem('hd_apikey') || '';
const wait        = ms => new Promise(r => setTimeout(r, ms));
const esc         = s  => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 480) + 'px';
}

// ──────────────────────────────────────────
// NAVIGATION
// ──────────────────────────────────────────
function showSection(id, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (btn) btn.classList.add('active');

  const cfg = SECTION_CONFIG[id];
  const brandEl = document.getElementById('header-brand');
  brandEl.innerHTML = cfg.title;
  brandEl.className = id === 'home' ? 'header-brand' : 'header-brand header-brand--section';

  const badge = document.getElementById('header-badge');
  badge.innerHTML = cfg.showAI && getApiKey()
    ? '<span class="ai-live-badge">AI Live</span>' : '';

  if (id === 'journal') initJournal();
  if (id === 'profile') initProfile();
  if (id === 'chat')    checkApiBanner();
  if (id === 'bible')   initBibleSection();
}

// ──────────────────────────────────────────
// ONBOARDING
// ──────────────────────────────────────────
function completeOnboarding() {
  const name = document.getElementById('ob-name').value.trim();
  if (!name) { document.getElementById('ob-name').focus(); return; }
  const p = getProfile(); p.name = name;
  localStorage.setItem('hd_profile', JSON.stringify(p));
  document.getElementById('onboarding-overlay').classList.add('hidden');
  updateHero();
}

// ──────────────────────────────────────────
// HOME
// ──────────────────────────────────────────
function updateHero() {
  const h     = new Date().getHours();
  const greet = h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening';
  document.getElementById('hero-greeting').textContent = greet;
  const profile = getProfile();
  document.getElementById('hero-sub').textContent = profile.name
    ? `Welcome back, ${profile.name} ✦` : 'Here is your light for today';
  document.getElementById('hero-date').textContent =
    new Date().toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' });
}

function loadDailyContent(random = false) {
  if (random) {
    let i; do { i = Math.floor(Math.random() * SCRIPTURES.length); } while (i === scriptureIdx);
    scriptureIdx = i;
    let j; do { j = Math.floor(Math.random() * MOTIVATIONS.length); } while (j === motivationIdx);
    motivationIdx = j;
  } else {
    const doy = Math.floor((Date.now() - new Date(new Date().getFullYear(),0,0)) / 86400000);
    scriptureIdx  = doy % SCRIPTURES.length;
    motivationIdx = doy % MOTIVATIONS.length;
  }
  const s = SCRIPTURES[scriptureIdx];
  document.getElementById('scripture-text').textContent = `"${s.text}"`;
  document.getElementById('scripture-ref').textContent  = `— ${s.ref}`;
  document.getElementById('motivation-text').textContent = MOTIVATIONS[motivationIdx];
}

function shuffleContent() { loadDailyContent(true); }

function selectMood(btn, mood) {
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  const r  = MOOD_RESPONSES[mood];
  const el = document.getElementById('mood-response');
  el.innerHTML = `<p>${r.msg}</p><span class="mood-scripture">${r.scripture}</span>`;
  el.classList.remove('hidden');
  el.scrollIntoView({ behavior:'smooth', block:'nearest' });
  const hist = getMoods();
  const today = todayKey();
  const idx = hist.findIndex(e => e.date === today);
  const entry = { date:today, mood, ts:Date.now() };
  if (idx >= 0) hist[idx] = entry; else hist.push(entry);
  localStorage.setItem('hd_moods', JSON.stringify(hist));
}

// ──────────────────────────────────────────
// CHAT
// ──────────────────────────────────────────
function checkApiBanner() {
  document.getElementById('api-banner').classList.toggle('hidden', !!getApiKey());
}

async function sendToAPI(msg) {
  chatHistory.push({ role:'user', content:msg });
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method:'POST',
    headers:{
      'Content-Type':'application/json',
      'x-api-key': getApiKey(),
      'anthropic-version':'2023-06-01',
      'anthropic-dangerous-direct-browser-access':'true',
    },
    body: JSON.stringify({
      model:'claude-haiku-4-5-20251001',
      max_tokens:512,
      system:SYSTEM_PROMPT,
      messages:chatHistory.slice(-20),
    }),
  });
  if (!res.ok) { const e = await res.json().catch(()=>({})); throw new Error(e.error?.message || `API error ${res.status}`); }
  const data  = await res.json();
  const reply = data.content[0].text;
  chatHistory.push({ role:'assistant', content:reply });
  return reply;
}

function getFallback(input) {
  const low = input.toLowerCase();
  for (const p of CHAT_PATTERNS) {
    if (p.kw.some(k => low.includes(k))) return p.res;
  }
  return FALLBACK_CHAT[Math.floor(Math.random() * FALLBACK_CHAT.length)];
}

async function sendMessage() {
  if (isSending) return;
  const inp  = document.getElementById('chat-inp');
  const text = inp.value.trim();
  if (!text) return;
  inp.value = '';
  isSending = true;
  appendUserMsg(text);
  showTyping();
  try {
    if (getApiKey()) {
      const reply = await sendToAPI(text);
      removeTyping(); appendBotMsg(reply, null);
    } else {
      await wait(700 + Math.random() * 600);
      removeTyping();
      const r = getFallback(text);
      appendBotMsg(r.text, r.scripture);
    }
  } catch(err) {
    removeTyping();
    appendBotMsg(`I had trouble connecting (${err.message}). Check your API key in Profile, or I can still offer encouragement without it.`, null);
  }
  isSending = false;
}

function appendUserMsg(text) {
  const wrap = document.getElementById('chat-msgs');
  const div  = document.createElement('div');
  div.className = 'msg user';
  div.innerHTML = `<div class="msg-av">👤</div><div class="msg-bub">${esc(text)}</div>`;
  wrap.appendChild(div); wrap.scrollTop = wrap.scrollHeight;
}

function appendBotMsg(text, scripture) {
  const wrap = document.getElementById('chat-msgs');
  const div  = document.createElement('div');
  div.className = 'msg bot';
  let html = `<div class="msg-av">✦</div><div class="msg-bub" style="white-space:pre-line">${esc(text)}`;
  if (scripture) html += `<span style="display:block;margin-top:.5rem;padding-top:.5rem;border-top:1px solid rgba(230,57,70,.15);font-style:italic;font-size:.8rem;color:#C1121F;font-weight:700;">${esc(scripture)}</span>`;
  html += '</div>';
  div.innerHTML = html;
  wrap.appendChild(div); wrap.scrollTop = wrap.scrollHeight;
}

function showTyping() {
  const wrap = document.getElementById('chat-msgs');
  const div  = document.createElement('div');
  div.id = 'typing-bubble'; div.className = 'msg bot';
  div.innerHTML = `<div class="msg-av">✦</div><div class="msg-bub"><div class="dots"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div></div>`;
  wrap.appendChild(div); wrap.scrollTop = wrap.scrollHeight;
}
function removeTyping() { document.getElementById('typing-bubble')?.remove(); }

// ──────────────────────────────────────────
// BIBLE — Init
// ──────────────────────────────────────────
function initBibleSection() {
  const sel = document.getElementById('book-sel');
  if (sel.options.length > 1) return; // already populated
  // Populate with optgroups
  const ot = document.createElement('optgroup'); ot.label = '── Old Testament ──';
  const nt = document.createElement('optgroup'); nt.label = '── New Testament ──';
  BIBLE_BOOKS.forEach((b, i) => {
    const opt = document.createElement('option');
    opt.value = i; opt.textContent = b.name;
    (b.testament === 'OT' ? ot : nt).appendChild(opt);
  });
  sel.appendChild(ot); sel.appendChild(nt);

  // Restore last reading position
  const last = getProfile().biblePos;
  if (last) {
    currentBookIdx  = last.book;
    currentChapter  = last.chapter;
    sel.value = currentBookIdx;
    buildChapterStrip(currentBookIdx);
    loadBibleChapter(currentBookIdx, currentChapter);
  }
}

function selectBook(val) {
  if (val === '') return;
  currentBookIdx = parseInt(val);
  currentChapter = 1;
  buildChapterStrip(currentBookIdx);
  loadBibleChapter(currentBookIdx, 1);
}

function buildChapterStrip(bookIdx) {
  const book   = BIBLE_BOOKS[bookIdx];
  const wrap   = document.getElementById('chap-strip-wrap');
  const strip  = document.getElementById('chap-strip');
  strip.innerHTML = '';
  for (let c = 1; c <= book.chapters; c++) {
    const btn = document.createElement('button');
    btn.className = 'chap-btn' + (c === currentChapter ? ' active' : '');
    btn.textContent = c;
    btn.onclick = () => loadBibleChapter(bookIdx, c);
    strip.appendChild(btn);
  }
  wrap.classList.remove('hidden');
  // Scroll active chapter into view
  const activeBtn = strip.querySelector('.chap-btn.active');
  if (activeBtn) activeBtn.scrollIntoView({ inline:'center', block:'nearest' });
}

// ──────────────────────────────────────────
// BIBLE — Load chapter from API
// ──────────────────────────────────────────
async function loadBibleChapter(bookIdx, chapter) {
  currentBookIdx = bookIdx; currentChapter = chapter;

  // Update chapter strip
  document.querySelectorAll('.chap-btn').forEach((b, i) => {
    b.classList.toggle('active', i + 1 === chapter);
  });

  // Save position
  const p = getProfile(); p.biblePos = { book:bookIdx, chapter };
  localStorage.setItem('hd_profile', JSON.stringify(p));

  // Show loading
  showBibleState('load');
  stopBibleAudio();

  const book = BIBLE_BOOKS[bookIdx];
  const url  = `https://bible-api.com/${book.api}+${chapter}?translation=${bibleTranslation}`;

  try {
    const res  = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    renderBiblePassage(data, book.name, chapter);
  } catch(err) {
    console.error('Bible API error:', err);
    showBibleState('err');
  }
}

function showBibleState(state) {
  document.getElementById('bible-ph').classList.add('hidden');
  document.getElementById('bible-load').classList.toggle('hidden', state !== 'load');
  document.getElementById('bible-err').classList.toggle('hidden', state !== 'err');
  document.getElementById('bible-passage').classList.toggle('hidden', state !== 'passage');
  document.getElementById('audio-bar').classList.toggle('hidden', state !== 'passage');
}

function renderBiblePassage(data, bookName, chapter) {
  document.getElementById('passage-title').textContent = `${bookName} ${chapter}`;
  document.getElementById('passage-trans-badge').textContent =
    data.translation_name || bibleTranslation.toUpperCase();

  // Build verse HTML — inline verse numbers
  const versesEl = document.getElementById('passage-verses');
  versesEl.innerHTML = '';
  const verses = data.verses || [];
  let fullText = '';
  verses.forEach(v => {
    const span = document.createElement('span');
    span.className = 'verse-line';
    span.innerHTML = `<span class="verse-num">${v.verse}</span>${esc(v.text.trim())} `;
    versesEl.appendChild(span);
    fullText += `${v.text.trim()} `;
  });
  currentVerseText = fullText.trim();

  // Prev/Next
  const book = BIBLE_BOOKS[currentBookIdx];
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  prevBtn.disabled = chapter <= 1;
  nextBtn.disabled = chapter >= book.chapters;
  document.getElementById('pnav-label').textContent = `${bookName} ${chapter} / ${book.chapters}`;

  showBibleState('passage');
  document.getElementById('bible-body').scrollTop = 0;
  document.getElementById('audio-status').textContent = 'Ready';
  updateAudioBtn(false);
}

function navigateChapter(delta) {
  const newChap = currentChapter + delta;
  const book    = BIBLE_BOOKS[currentBookIdx];
  if (newChap < 1 || newChap > book.chapters) return;
  currentChapter = newChap;
  document.querySelectorAll('.chap-btn').forEach((b, i) => {
    b.classList.toggle('active', i + 1 === currentChapter);
  });
  const activeBtn = document.querySelector('.chap-btn.active');
  if (activeBtn) activeBtn.scrollIntoView({ inline:'center', block:'nearest', behavior:'smooth' });
  loadBibleChapter(currentBookIdx, currentChapter);
}

function retryBibleLoad() {
  if (currentBookIdx >= 0) loadBibleChapter(currentBookIdx, currentChapter);
}

function setTranslation(trans, btn) {
  bibleTranslation = trans;
  document.querySelectorAll('.trans-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  if (currentBookIdx >= 0) loadBibleChapter(currentBookIdx, currentChapter);
}

// ──────────────────────────────────────────
// BIBLE — Text-to-Speech Audio
// ──────────────────────────────────────────
function toggleBibleAudio() {
  if (!('speechSynthesis' in window)) {
    alert('Text-to-speech is not supported in this browser. Try Chrome or Safari.');
    return;
  }
  if (isReading) {
    if (speechSynth.paused) {
      speechSynth.resume();
      document.getElementById('audio-status').textContent = 'Reading…';
      updateAudioBtn(true);
    } else {
      speechSynth.pause();
      document.getElementById('audio-status').textContent = 'Paused';
      updateAudioBtn(false, true);
    }
    return;
  }
  startBibleAudio();
}

function startBibleAudio() {
  if (!currentVerseText) return;
  stopBibleAudio();

  const book   = BIBLE_BOOKS[currentBookIdx];
  const title  = `${book.name} chapter ${currentChapter}. `;
  const fullText = title + currentVerseText;

  speechUtterance = new SpeechSynthesisUtterance(fullText);
  speechUtterance.rate  = parseFloat(document.getElementById('audio-speed').value) || 0.85;
  speechUtterance.pitch = 1.0;
  speechUtterance.lang  = 'en-US';

  // Try to find a good voice
  const voices   = speechSynth.getVoices();
  const preferred = voices.find(v =>
    ['Samantha','Daniel','Karen','Alex','Google US English','Microsoft David'].some(n => v.name.includes(n))
  );
  if (preferred) speechUtterance.voice = preferred;

  speechUtterance.onstart = () => {
    isReading = true;
    document.getElementById('audio-status').textContent = 'Reading…';
    updateAudioBtn(true);
  };
  speechUtterance.onend = () => {
    isReading = false;
    document.getElementById('audio-status').textContent = 'Done';
    updateAudioBtn(false);
  };
  speechUtterance.onerror = (e) => {
    if (e.error === 'interrupted') return;
    isReading = false;
    document.getElementById('audio-status').textContent = 'Error';
    updateAudioBtn(false);
  };
  speechUtterance.onpause = () => {
    document.getElementById('audio-status').textContent = 'Paused';
  };
  speechUtterance.onresume = () => {
    document.getElementById('audio-status').textContent = 'Reading…';
  };

  speechSynth.speak(speechUtterance);
}

function stopBibleAudio() {
  speechSynth.cancel();
  isReading = false;
  if (document.getElementById('audio-status'))
    document.getElementById('audio-status').textContent = 'Ready';
  updateAudioBtn(false);
}

function updateAudioRate() {
  if (speechUtterance) speechUtterance.rate = parseFloat(document.getElementById('audio-speed').value);
  // If currently reading, restart with new rate
  if (isReading) { startBibleAudio(); }
}

function updateAudioBtn(playing, paused = false) {
  const btn   = document.getElementById('audio-play-btn');
  const icon  = document.getElementById('audio-icon');
  const label = document.getElementById('audio-label');
  if (!btn) return;
  if (playing) {
    btn.classList.add('playing');
    icon.textContent  = '⏸';
    label.textContent = 'Pause';
  } else if (paused) {
    btn.classList.remove('playing');
    icon.textContent  = '▶';
    label.textContent = 'Resume';
  } else {
    btn.classList.remove('playing');
    icon.textContent  = '▶';
    label.textContent = 'Listen';
  }
}

// Load voices asynchronously (some browsers need this)
if (speechSynth && speechSynth.onvoiceschanged !== undefined) {
  speechSynth.onvoiceschanged = () => speechSynth.getVoices();
}

// ──────────────────────────────────────────
// JOURNAL
// ──────────────────────────────────────────
function initJournal() {
  const today = todayKey();
  const doy   = Math.floor((Date.now() - new Date(new Date().getFullYear(),0,0)) / 86400000);
  const p     = JOURNAL_PROMPTS[doy % JOURNAL_PROMPTS.length];
  document.getElementById('prompt-text').textContent = p.prompt;
  document.getElementById('prompt-ref').textContent  = p.ref;

  document.getElementById('journal-date-chip').textContent =
    new Date().toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric' });

  const ta = document.getElementById('journal-ta');
  ta.value = getJournal()[today]?.entry || '';
  setTimeout(() => autoResize(ta), 0);
  renderPastEntries();
}

function autoSaveJournal() {
  clearTimeout(journalTimer);
  document.getElementById('journal-save-status').textContent = 'Saving…';
  journalTimer = setTimeout(() => {
    const text  = document.getElementById('journal-ta').value;
    const today = todayKey();
    const j     = getJournal();
    j[today] = { ...(j[today]||{}), entry:text, ts:Date.now() };
    localStorage.setItem('hd_journal', JSON.stringify(j));
    const s = document.getElementById('journal-save-status');
    s.textContent = 'Saved ✓';
    setTimeout(() => { s.textContent = ''; }, 1800);
    renderPastEntries();
  }, 700);
}

function renderPastEntries() {
  const j     = getJournal();
  const today = todayKey();
  const list  = document.getElementById('past-entries');
  const items = Object.entries(j)
    .filter(([d]) => d !== today && j[d].entry?.trim())
    .sort(([a],[b]) => b.localeCompare(a)).slice(0, 10);

  if (!items.length) {
    list.innerHTML = '<p class="empty-state">Your past reflections will appear here.</p>';
    return;
  }
  list.innerHTML = items.map(([date, data]) => {
    const label   = new Date(date+'T12:00:00').toLocaleDateString('en-US',{ weekday:'short', month:'short', day:'numeric' });
    const preview = (data.entry||'').substring(0,80).replace(/\n/g,' ') + ((data.entry?.length||0)>80?'…':'');
    return `<div class="entry-item" onclick="viewEntry('${date}')">
      <div class="entry-date">${label}</div>
      <div class="entry-preview">${esc(preview)}</div>
    </div>`;
  }).join('');
}

function viewEntry(date) {
  const entry = getJournal()[date]?.entry || '';
  const label = new Date(date+'T12:00:00').toLocaleDateString('en-US',{ weekday:'long', month:'long', day:'numeric' });
  alert(`${label}\n\n${entry}`);
}

function clearJournal() {
  if (!confirm("Clear today's entry?")) return;
  const ta = document.getElementById('journal-ta');
  ta.value = ''; ta.style.height = '165px';
  autoSaveJournal();
}

// ──────────────────────────────────────────
// PROFILE
// ──────────────────────────────────────────
function initProfile() {
  const p = getProfile();
  document.getElementById('pf-name').value  = p.name  || '';
  document.getElementById('pf-focus').value = p.focus || '';
  document.getElementById('notif-time').value = p.notifTime || '08:00';
  document.getElementById('profile-name-lbl').textContent = p.name || 'Your Profile';

  const ind = document.getElementById('api-ind');
  if (getApiKey()) { ind.textContent = 'Active ✓'; ind.className = 'api-ind on'; }
  else             { ind.textContent = 'Not set';  ind.className = 'api-ind off'; }

  renderMoodHistory();
}

function saveProfile() {
  const name  = document.getElementById('pf-name').value.trim();
  const focus = document.getElementById('pf-focus').value.trim();
  const p = getProfile();
  if (name)  p.name  = name;
  if (focus) p.focus = focus;
  localStorage.setItem('hd_profile', JSON.stringify(p));
  document.getElementById('profile-name-lbl').textContent = p.name || 'Your Profile';
  updateHero();
  const msg = document.getElementById('pf-saved');
  msg.classList.remove('hidden');
  setTimeout(() => msg.classList.add('hidden'), 2000);
}

function saveApiKey() {
  const key = document.getElementById('api-key-inp').value.trim();
  if (!key) return;
  localStorage.setItem('hd_apikey', key);
  document.getElementById('api-key-inp').value = '';
  const ind = document.getElementById('api-ind');
  ind.textContent = 'Active ✓'; ind.className = 'api-ind on';
  checkApiBanner();
}

function clearApiKey() {
  if (!confirm('Remove your API key?')) return;
  localStorage.removeItem('hd_apikey');
  document.getElementById('api-key-inp').value = '';
  const ind = document.getElementById('api-ind');
  ind.textContent = 'Not set'; ind.className = 'api-ind off';
  checkApiBanner();
}

function toggleKeyVis() {
  const inp = document.getElementById('api-key-inp');
  inp.type  = inp.type === 'password' ? 'text' : 'password';
}

function enableNotifs() {
  if (!('Notification' in window)) {
    document.getElementById('notif-status').textContent = '⚠️ Notifications not supported in this browser.';
    return;
  }
  Notification.requestPermission().then(perm => {
    const time = document.getElementById('notif-time').value;
    const p = getProfile(); p.notifTime = time;
    localStorage.setItem('hd_profile', JSON.stringify(p));
    document.getElementById('notif-status').textContent = perm === 'granted'
      ? `✓ Daily reminder set for ${time}. Keep this tab open.`
      : '⚠️ Permission denied — check your browser settings.';
  });
}

function renderMoodHistory() {
  const history = getMoods().slice(-14).reverse();
  const list    = document.getElementById('mood-hist');
  const emojis  = { blessed:'😇', anxious:'😟', hopeful:'🌟', struggling:'😔', grateful:'🙏', lost:'🌫️' };
  if (!history.length) {
    list.innerHTML = '<p class="empty-state" style="padding:1rem">Check in daily to build your history.</p>';
    return;
  }
  list.innerHTML = history.map(e => {
    const label = new Date(e.date+'T12:00:00').toLocaleDateString('en-US',{ weekday:'short', month:'short', day:'numeric' });
    return `<div class="mood-hist-item">
      <span class="mh-date">${label}</span>
      <span class="mh-emoji">${emojis[e.mood]||'💭'}</span>
      <span class="mh-label">${e.mood}</span>
    </div>`;
  }).join('');
}

function confirmClear() {
  if (!confirm('Permanently delete all journal entries, mood history, and profile?')) return;
  ['hd_profile','hd_journal','hd_moods','hd_apikey'].forEach(k => localStorage.removeItem(k));
  location.reload();
}

// ──────────────────────────────────────────
// NOTIFICATIONS
// ──────────────────────────────────────────
function checkNotifications() {
  if (Notification.permission !== 'granted') return;
  const { notifTime } = getProfile();
  if (!notifTime) return;
  const now     = new Date();
  const current = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  const today   = todayKey();
  if (current === notifTime && notifLastDate !== today) {
    notifLastDate = today;
    const s = SCRIPTURES[scriptureIdx];
    new Notification('Humbled Discipline ✦ Time to Reflect', {
      body: `"${s.text.substring(0,90)}…"\n— ${s.ref}`,
    });
  }
}

// ──────────────────────────────────────────
// INIT
// ──────────────────────────────────────────
(function init() {
  const profile = getProfile();
  if (!profile.name) {
    document.getElementById('onboarding-overlay').classList.remove('hidden');
  }
  updateHero();
  loadDailyContent(false);
  checkApiBanner();
  setInterval(checkNotifications, 60000);
})();
