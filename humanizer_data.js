/* Anthocyan AI 8.1 humanizer data: synonyms, AI-tell removals, fillers, contractions. */
(function () {
  'use strict';
  var SYN = {
    important: ['key', 'major', 'central', 'critical'], use: ['apply', 'employ', 'draw on'],
    show: ['reveal', 'display', 'demonstrate'], make: ['build', 'create', 'produce'],
    think: ['believe', 'reason', 'judge'], help: ['aid', 'support', 'assist'],
    change: ['shift', 'adjust', 'alter'], good: ['strong', 'solid', 'sound'],
    bad: ['weak', 'poor', 'flawed'], problem: ['issue', 'challenge', 'difficulty'],
    result: ['outcome', 'finding', 'consequence'], big: ['large', 'major', 'vast'],
    small: ['minor', 'modest', 'slight'], fast: ['quick', 'rapid', 'swift'],
    slow: ['gradual', 'unhurried', 'steady'], new: ['fresh', 'recent', 'novel'],
    old: ['earlier', 'prior', 'established'], many: ['numerous', 'countless', 'a range of'],
    often: ['frequently', 'regularly', 'repeatedly'], very: ['highly', 'deeply', 'remarkably'],
    get: ['gain', 'obtain', 'receive'], give: ['provide', 'offer', 'grant'],
    start: ['begin', 'launch', 'open'], end: ['close', 'finish', 'conclude'],
    part: ['portion', 'segment', 'component'], clear: ['plain', 'evident', 'transparent'],
    complex: ['involved', 'layered', 'intricate'], simple: ['plain', 'basic', 'clean'],
    explain: ['clarify', 'spell out', 'unpack'], describe: ['depict', 'portray', 'outline'],
    improve: ['sharpen', 'strengthen', 'refine'], reduce: ['cut', 'trim', 'shrink'],
    increase: ['raise', 'boost', 'expand'], decrease: ['lower', 'ease', 'narrow'],
    happen: ['occur', 'unfold', 'arise'], need: ['require', 'call for', 'demand'],
    want: ['seek', 'aim for', 'hope for'], like: ['resemble', 'mirror', 'echo'],
    different: ['distinct', 'varied', 'diverse'], same: ['identical', 'matching', 'equal'],
    true: ['accurate', 'valid', 'correct'], false: ['invalid', 'mistaken', 'wrong'],
    beautiful: ['striking', 'elegant', 'lovely'], ugly: ['unsightly', 'crude', 'rough'],
    happy: ['glad', 'pleased', 'delighted'], sad: ['downcast', 'sombre', 'blue'],
    big: ['large', 'major', 'vast'], idea: ['notion', 'concept', 'insight'],
    story: ['account', 'tale', 'narrative'], question: ['query', 'puzzle', 'riddle'],
    answer: ['reply', 'response', 'solution'], work: ['effort', 'labor', 'output'],
    people: ['folks', 'individuals', 'readers'], thing: ['item', 'object', 'matter'],
    way: ['route', 'path', 'approach'], time: ['moment', 'period', 'span'],
    place: ['spot', 'site', 'setting'], reason: ['cause', 'motive', 'basis'],
    often_used: ['common', 'familiar', 'widespread'], hard: ['tough', 'demanding', 'steep'],
    easy: ['straightforward', 'simple', 'painless'], quickly: ['swiftly', 'rapidly', 'promptly'],
    slowly: ['gradually', 'steadily', 'bit by bit'], always: ['invariably', 'without fail', 'consistently'],
    never: ['not once', 'at no point', 'under no circumstances'], sometimes: ['at times', 'now and then', 'occasionally'],
    also: ['too', 'as well', 'besides'], but: ['yet', 'still', 'however'],
    because: ['since', 'as', 'for'], although: ['though', 'while', 'whereas'],
    therefore: ['so', 'hence', 'thus'], however: ['still', 'yet', 'nevertheless'],
    moreover: ['further', 'besides', 'additionally'], finally: ['at last', 'in the end', 'ultimately'],
    first: ['to begin with', 'first off', 'initially'], example: ['instance', 'case', 'illustration'],
    however_used: ['still', 'yet', 'conversely'], said: ['noted', 'observed', 'remarked'],
    shows: ['reveals', 'indicates', 'signals'], uses: ['employs', 'applies', 'leans on']
  };
  // AI-cliché tells mapped to plain human equivalents (case preserved by engine).
  var TELLS = {
    delve: 'explore', tapestry: 'range', landscape: 'field', leverage: 'use',
    robust: 'strong', crucial: 'key', vital: 'key', meticulous: 'careful',
    utilize: 'use', foster: 'encourage', seamless: 'smooth', dynamic: 'active',
    empower: 'enable', enhance: 'improve', optimize: 'improve', streamline: 'simplify',
    synergy: 'teamwork', navigate: 'handle', comprehensive: 'thorough',
    innovative: 'new', illustrate: 'show', demonstrate: 'show', testament: 'proof',
    intricate: 'complex', vibrant: 'lively', realm: 'area', unlock: 'open',
    groundbreaking: 'new', 'cutting-edge': 'latest', multifaceted: 'varied',
    foster: 'encourage', intricate: 'complex', pivotal: 'key', paramount: 'top',
    underscores: 'shows', highlights: 'shows', showcases: 'shows', boasts: 'has',
    nestled: 'located', plethora: 'many', myriad: 'many', embark: 'start',
    endeavor: 'try', facilitate: 'help', implement: 'carry out', groundbreaking: 'new',
    'deep dive': 'close look', 'game-changer': 'big shift', 'in today\'s fast-paced world': 'today',
    'it is important to note that': 'note that', 'needless to say': '', 'leverage': 'use'
  };
  // Filler phrases cut by Shorten mode: [pattern, replacement].
  var FILLERS = [
    'in order to|to', 'due to the fact that|because', 'at this point in time|now',
    'in the event that|if', 'for all intents and purposes|', 'very |', 'really |',
    'quite |', 'basically |', 'actually, |', 'needless to say,|', 'first and foremost,|first,',
    'last but not least,|finally,', 'as a matter of fact,|', 'by and large,|mostly,',
    'to be honest,|', 'to be fair,|', 'when it comes to|for', 'a large number of|many',
    'a small number of|few', 'in the near future|soon', 'is able to|can', 'are able to|can',
    'has the ability to|can', 'prior to|before', 'subsequent to|after', 'in addition to|besides',
    'with regard to|about', 'in spite of the fact that|although', 'despite the fact that|although',
    'it goes without saying that|', 'in my opinion,|', 'as it were|', 'so to speak|',
    'in a sense,|', 'at the end of the day,|', 'when all is said and done,|', 'lastly,|finally,'
  ];
  // Contractions: [full, short].
  var CONTRACTIONS = [
    ['do not', "don't"], ['does not', "doesn't"], ['did not', "didn't"],
    ['is not', "isn't"], ['are not', "aren't"], ['was not', "wasn't"], ['were not', "weren't"],
    ['have not', "haven't"], ['has not', "hasn't"], ['had not', "hadn't"],
    ['will not', "won't"], ['would not', "wouldn't"], ['should not', "shouldn't"],
    ['could not', "couldn't"], ['cannot', "can't"], ['can not', "can't"],
    ['it is', "it's"], ['that is', "that's"], ['there is', "there's"], ['here is', "here's"],
    ['I am', "I'm"], ['you are', "you're"], ['we are', "we're"], ['they are', "they're"],
    ['I have', "I've"], ['you have', "you've"], ['we have', "we've"], ['they have', "they've"],
    ['I will', "I'll"], ['you will', "you'll"], ['he will', "he'll"], ['she will', "she'll"],
    ['it will', "it'll"], ['we will', "we'll"], ['they will', "they'll"],
    ['let us', "let's"], ['do not', "don't"], ['that is', "that's"]
  ];
  // Casual/slang -> formal.
  var FORMALIZE = {
    gonna: 'going to', wanna: 'want to', gotta: 'must', kinda: 'somewhat', sorta: 'somewhat',
    stuff: 'material', things: 'matters', lots: 'many', tons: 'many', awesome: 'excellent',
    cool: 'notable', pretty: 'quite', really: 'very', very: 'highly', get: 'obtain',
    got: 'received', show: 'demonstrate', help: 'assist', fix: 'repair', check: 'verify',
    yeah: 'yes', nope: 'no', okay: 'acceptable', ok: 'acceptable', hey: 'hello',
    hi: 'greetings', bye: 'farewell', thanks: 'thank you', kid: 'child', guys: 'colleagues'
  };
  // Complex -> plain (Simple mode).
  var SIMPLIFY = {
    utilize: 'use', commence: 'start', terminate: 'end', purchase: 'buy', assist: 'help',
    sufficient: 'enough', require: 'need', inquire: 'ask', approximately: 'about',
    demonstrate: 'show', indicate: 'show', obtain: 'get', facilitate: 'help',
    implement: 'do', consequently: 'so', nevertheless: 'still', moreover: 'also',
    furthermore: 'also', additionally: 'also', therefore: 'so', however: 'but',
    regarding: 'about', subsequently: 'later', previously: 'before', currently: 'now',
    frequently: 'often', generally: 'mostly', significantly: 'much', substantially: 'much',
    numerous: 'many', various: 'many', commence: 'start', conclude: 'end',
    purchase: 'buy', request: 'ask', respond: 'answer', attempt: 'try'
  };
  var TRANSITIONS = {
    casual: ['You know, ', 'Honestly, ', 'To be fair, ', 'Essentially, ', 'Frankly, ', 'At the end of the day, '],
    academic: ['Furthermore, ', 'Consequently, ', 'In this context, ', 'Notably, ', 'Accordingly, ', 'Taken together, '],
    creative: ['Without warning, ', 'Strangely enough, ', 'As fate would have it, ', 'In that breathless moment, ', 'Against all odds, '],
    lyrical: ['Softly, ', 'Like low light through leaves, ', 'In the hush that followed, ', 'Slow as a Sunday, '],
    formal: ['Moreover, ', 'In addition, ', 'It follows that ', 'With respect to this, ', 'In summary, '],
    concise: ['So ', 'Thus, ', 'Next, ', 'Then, '],
    persuasive: ['Consider this: ', 'The evidence is clear: ', 'Ask yourself: ', 'Here is the bottom line: '],
    journalistic: ['Meanwhile, ', 'In response, ', 'According to reports, ', 'What happened next: '],
    technical: ['Specifically, ', 'In practice, ', 'Under these constraints, ', 'Formally, '],
    vivid: ['Picture this: ', 'Zoom in: ', 'Freeze that frame: ', 'Look closer: ']
  };
  window.HUMANIZER_DATA = { SYN: SYN, TELLS: TELLS, FILLERS: FILLERS, CONTRACTIONS: CONTRACTIONS, FORMALIZE: FORMALIZE, SIMPLIFY: SIMPLIFY, TRANSITIONS: TRANSITIONS };
})();
