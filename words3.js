// প্রশ্নে আসা বাকি শব্দ: word|part of speech|বাংলা অর্থ|English synonym
const GLTX = `flaw|n|ত্রুটি|fault, defect
derive|v|কোনো উৎস থেকে পাওয়া|obtain from
conceal|v|লুকানো|hide
contradict|v|উল্টো কথা বলা; বিরোধী হওয়া|go against
confuse|v|গুলিয়ে ফেলা|mix up
refine|v|আরও নিখুঁত করা|improve, purify
sophisticated|a|উন্নত ও জটিল; পরিশীলিত|complex, refined
assertion|n|জোর দিয়ে বলা কথা|claim
isolate|v|আলাদা করে রাখা|separate
intensify|v|আরও তীব্র করা|strengthen
provoke|v|উসকে দেওয়া; রাগানো|incite, anger
perceive|v|টের পাওয়া; বুঝতে পারা|notice
premature|a|সময়ের আগেই ঘটা|too early
inconsistency|n|অসংগতি; কথায় বা কাজে অমিল|lack of agreement
mislead|v|ভুল ধারণা দেওয়া|deceive
epoch|n|যুগ|era
overlook|v|খেয়াল না করা; উপেক্ষা করা|miss, ignore
criterion|n|বিচারের মাপকাঠি|standard
puritan|n|নৈতিকতায় অতি কঠোর মানুষ|strict moralist
implication|n|যা সরাসরি বলা হয়নি কিন্তু বোঝায়|suggestion, consequence
disregard|v|গুরুত্ব না দেওয়া|ignore
precede|v|আগে ঘটা বা আসা|come before
confound|v|হতভম্ব করা; গুলিয়ে ফেলা|puzzle, mix up
distort|v|বিকৃত করা|twist
predator|n|শিকারি প্রাণী|hunter
indifference|n|উদাসীনতা|lack of interest
belie|v|আসল অবস্থা ঢেকে ভুল ধারণা দেওয়া|misrepresent, contradict
erroneous|a|ভুল|wrong
depict|v|ছবিতে বা কথায় তুলে ধরা|portray
assimilation|n|নিজের ভেতরে মিশিয়ে নেওয়া|absorption
reinforce|v|আরও মজবুত করা|strengthen
disprove|v|ভুল প্রমাণ করা|refute
suppress|v|দমন করা; চেপে রাখা|hold back
illuminate|v|আলোকিত করা; পরিষ্কার করে বোঝানো|light up, clarify
dispassionate|a|আবেগ ছাড়া, নিরপেক্ষ|impartial
verifiable|a|সত্য কিনা যাচাই করা যায় এমন|provable
inhibit|v|বাধা দেওয়া|restrain
underlie|v|মূল কারণ বা ভিত্তি হওয়া|be the basis of
rigidity|n|কঠোরতা; অনমনীয়তা|stiffness
implant|v|গেঁথে দেওয়া|insert
secrete|v|নিঃসরণ করা; লুকিয়ে রাখা|give off; hide
fleeting|a|ক্ষণস্থায়ী|brief
enigmatic|a|রহস্যময়, বোঝা কঠিন|mysterious
benign|a|ক্ষতিকর নয়; সদয়|harmless, kindly
tirade|n|রাগের লম্বা বক্তৃতা|angry speech
contention|n|দাবি; তর্ক|claim; dispute
tacit|a|মুখে না বলেও বোঝা যায় এমন|unspoken, implied
articulate|a|গুছিয়ে কথা বলতে পারে এমন|well-spoken
paradox|n|পরস্পরবিরোধী মনে হলেও সত্য হতে পারে এমন কথা|seeming contradiction
scholarly|a|গবেষণামূলক; পণ্ডিতসুলভ|academic
misconception|n|ভুল ধারণা|wrong idea
condense|v|ঘন বা সংক্ষিপ্ত করা|compress
contaminate|v|দূষিত করা|pollute
prevail|v|জয়ী হওয়া; প্রচলিত থাকা|win; be common
exaggerate|v|বাড়িয়ে বলা|overstate
derivative|a|অন্যের নকল, মৌলিক নয়|unoriginal
dispersal|n|ছড়িয়ে পড়া|scattering
transcend|v|সীমা ছাড়িয়ে যাওয়া|go beyond
fleece|v|ঠকিয়ে টাকা নেওয়া|swindle
hostility|n|শত্রুতা|enmity
painstaking|a|খুব যত্ন করে করা|thorough, careful
supersede|v|পুরোনোটার জায়গা নেওয়া|replace
convoluted|a|প্যাঁচানো, জটিল|complicated
erode|v|আস্তে আস্তে ক্ষয় করা|wear away
replicate|v|হুবহু আবার করা|copy, repeat
ameliorate|v|অবস্থার উন্নতি করা|improve
dissent|v|ভিন্নমত জানানো|disagree
miser|n|কৃপণ লোক|stingy person
implicit|a|সরাসরি বলা হয়নি, কিন্তু বোঝা যায়|implied
enlighten|v|জ্ঞান দেওয়া; বুঝিয়ে দেওয়া|inform
fruitful|a|ফলপ্রসূ|productive
condone|v|অন্যায় দেখেও মেনে নেওয়া|overlook, forgive
analogy|n|দুই জিনিসের মিল দেখিয়ে তুলনা|comparison
disperse|v|ছড়িয়ে দেওয়া|scatter
unify|v|এক করা|unite
discourage|v|নিরুৎসাহিত করা|deter
inconclusive|a|নিশ্চিত সিদ্ধান্ত দেয় না এমন|not decisive
restrain|v|সংযত রাখা; আটকানো|hold back
portrayal|n|চিত্রণ; যেভাবে তুলে ধরা হয়|depiction
anachronistic|a|ভুল সময়ের, যুগের সাথে মেলে না|out of its time
inimical|a|ক্ষতিকর; বিরুদ্ধ|hostile, harmful
fortuitous|a|হঠাৎ, সৌভাগ্যক্রমে ঘটা|happening by chance
emulate|v|কাউকে আদর্শ ধরে তার মতো হওয়ার চেষ্টা করা|imitate
compel|v|বাধ্য করা|force
discredit|v|বিশ্বাসযোগ্যতা নষ্ট করা|damage the reputation of
stabilize|v|স্থির করা|steady
embellish|v|সাজানো; বাড়তি কথা জুড়ে দেওয়া|decorate
postpone|v|পিছিয়ে দেওয়া|delay
imitate|v|অনুকরণ করা|copy
adaptive|a|পরিবেশের সাথে মানিয়ে নিতে পারে এমন|able to adjust
inherently|r|স্বভাবগতভাবে|by nature
stimulant|n|উত্তেজক জিনিস|something that excites
precursor|n|যা আগে এসে পরেরটার পথ তৈরি করে|forerunner
terrestrial|a|পৃথিবীর; স্থলের|of the earth, land
persist|v|টিকে থাকা; লেগে থাকা|continue
boredom|n|একঘেয়েমি|tedium
condemn|v|তীব্র নিন্দা করা; দোষী ঘোষণা করা|denounce
generosity|n|উদারতা|kindness in giving
spontaneity|n|স্বতঃস্ফূর্ততা|natural, unplanned action
authoritative|a|নির্ভরযোগ্য ও কর্তৃত্বপূর্ণ|reliable, official
confine|v|সীমাবদ্ধ রাখা; আটকে রাখা|restrict
resemble|v|দেখতে একরকম হওয়া|look like
intricate|a|সূক্ষ্ম ও জটিল|detailed, complex
garrison|n|সেনাঘাঁটি|military post
disabuse|v|ভুল ধারণা ভেঙে দেওয়া|undeceive
tepid|a|কুসুম গরম; উৎসাহহীন|lukewarm
effusive|a|আবেগ উপচে পড়া|gushing
mimic|v|নকল করা|imitate
invalidate|v|বাতিল বা ভুল প্রমাণ করা|nullify
insightful|a|গভীরভাবে বুঝতে পারে এমন|perceptive
foresee|v|আগেই আন্দাজ করা|predict
trenchant|a|তীক্ষ্ণ ও জোরালো|sharp, incisive
chronology|n|ঘটনার সময়ক্রম|time order
aggrandize|v|ক্ষমতা বা গুরুত্ব বাড়িয়ে দেখানো|make greater
arduous|a|কঠিন ও পরিশ্রমের|difficult, tiring
misanthrope|n|মানুষকে অপছন্দ করে এমন ব্যক্তি|hater of people
vigor|n|শক্তি ও উদ্যম|energy
saturate|v|পুরোপুরি ভিজিয়ে বা ভরে ফেলা|soak, fill fully
anomalous|a|নিয়মের বাইরে, অস্বাভাবিক|irregular
forgery|n|জালিয়াতি; জাল জিনিস|fake
abandonment|n|পরিত্যাগ|giving up
constrain|v|সীমা বেঁধে দেওয়া|restrict
pagan|n|প্রাচীন বহু-দেবতায় বিশ্বাসী|non-monotheist
reconciliation|n|মিটমাট; মিলন|restoring harmony
obstacle|n|বাধা|barrier
coherent|a|সুসংগত, গোছানো|logical, consistent
inadequacy|n|অপর্যাপ্ততা; ঘাটতি|insufficiency
heighten|v|বাড়ানো|intensify
variability|n|বদলানোর প্রবণতা|changeability
obviate|v|আগেই ব্যবস্থা নিয়ে দরকারটাই দূর করা|make unnecessary
overshadow|v|অন্যের কাছে গুরুত্ব হারানো বা ঢাকা পড়ানো|outshine
monotonous|a|একঘেয়ে|dull, unvarying
intractable|a|সামলানো বা সমাধান করা কঠিন|stubborn, unmanageable
commonplace|a|খুব সাধারণ|ordinary
defy|v|প্রকাশ্যে অমান্য করা|resist openly
divergence|n|আলাদা দিকে সরে যাওয়া; পার্থক্য|difference
betray|v|বিশ্বাসঘাতকতা করা; প্রকাশ করে ফেলা|be disloyal; reveal
ambivalence|n|একই বিষয়ে দ্বিধা, ভালো-মন্দ দুই অনুভূতি|mixed feelings
onerous|a|ভারী ও কষ্টকর দায়িত্ব|burdensome
camouflage|v|আশপাশের সাথে মিশে লুকানো|disguise
disguise|v|ছদ্মবেশ নেওয়া; লুকানো|hide the identity of
plummet|v|খুব দ্রুত পড়ে যাওয়া|fall sharply
denounce|v|প্রকাশ্যে তীব্র নিন্দা করা|condemn
stimulate|v|উদ্দীপ্ত করা|arouse, excite
perfunctory|a|দায়সারা|done without care
oration|n|আনুষ্ঠানিক বক্তৃতা|formal speech
serenity|n|শান্ত ভাব|calmness
discard|v|ফেলে দেওয়া|throw away
divert|v|অন্যদিকে ঘোরানো; মনোযোগ সরানো|redirect
tarnish|v|উজ্জ্বলতা বা সুনাম নষ্ট করা|stain
plentiful|a|প্রচুর|abundant
redundancy|n|অপ্রয়োজনীয় পুনরাবৃত্তি|needless repetition
disapproval|n|অপছন্দ; অসম্মতি|censure
remnant|n|অবশিষ্ট অংশ|leftover
manipulate|v|কৌশলে নিয়ন্ত্রণ করা|control cleverly
tranquillity|n|প্রশান্তি|calm
tranquil|a|শান্ত|peaceful
comprehend|v|বুঝতে পারা|understand
cultivate|v|চাষ করা; যত্নে গড়ে তোলা|develop
empiricism|n|অভিজ্ঞতা ও পরীক্ষা থেকেই জ্ঞান আসে, এই মত|reliance on observation
deceive|v|ঠকানো|trick
indignant|a|অন্যায় দেখে ক্ষুব্ধ|angry at injustice
incendiary|a|আগুন লাগায় বা উত্তেজনা ছড়ায় এমন|inflammatory
assert|v|জোর দিয়ে বলা|claim firmly
peccadillo|n|ছোটখাটো দোষ|minor fault
prescient|a|ভবিষ্যৎ আগেই বুঝতে পারে এমন|foresighted
catharsis|n|আবেগ প্রকাশ করে মন হালকা হওয়া|emotional release
defer|v|পিছিয়ে দেওয়া; অন্যের মত মেনে নেওয়া|postpone; yield
adoration|n|গভীর ভালোবাসা ও ভক্তি|worship
eccentricity|n|অদ্ভুত স্বভাব|oddness
tout|v|বাড়িয়ে প্রচার করা|promote loudly
tortuous|a|আঁকাবাঁকা, প্যাঁচানো|winding
abscond|v|চুপিচুপি পালিয়ে যাওয়া|flee secretly
artisan|n|কারিগর|craftsperson
quiescence|n|নিস্তব্ধ, নিষ্ক্রিয় অবস্থা|inactivity
quiescent|a|শান্ত ও নিষ্ক্রিয়|inactive
mute|a|নীরব|silent
ridicule|v|উপহাস করা|mock
scrutiny|n|খুঁটিয়ে পরীক্ষা|close examination
scrutinize|v|খুঁটিয়ে দেখা|examine closely
vacillate|v|সিদ্ধান্তে দোদুল্যমান থাকা|waver
waver|v|দ্বিধায় দোলা|hesitate
indict|v|আনুষ্ঠানিকভাবে অভিযুক্ত করা|accuse formally
lackluster|a|নিষ্প্রাণ, উজ্জ্বলতাহীন|dull
desiccate|v|পুরোপুরি শুকিয়ে ফেলা|dry out
jeopardize|v|ঝুঁকিতে ফেলা|endanger
profundity|n|গভীরতা|depth
indecisive|a|সিদ্ধান্ত নিতে পারে না এমন|hesitant
dissemble|v|আসল ভাব লুকিয়ে ভান করা|feign, disguise
fallacy|n|ভুল যুক্তি বা ধারণা|mistaken belief
prevalence|n|ব্যাপক প্রচলন|widespread presence
indeterminate|a|অনির্দিষ্ট|not fixed
venerable|a|বয়স ও জ্ঞানের কারণে শ্রদ্ধেয়|respected
complacent|a|আত্মতুষ্ট|self-satisfied
complacency|n|আত্মতুষ্টি|self-satisfaction
endemic|a|নির্দিষ্ট অঞ্চলে সবসময় পাওয়া যায় এমন|native, regularly found
communal|a|সবার মিলিত|shared
subsistence|n|কোনোমতে বেঁচে থাকা|bare survival
intuition|n|যুক্তি ছাড়াই মনে যা ঠিক মনে হয়|instinct
revolt|n|বিদ্রোহ|rebellion
elevate|v|উঁচু করা; উন্নত করা|raise
emancipation|n|মুক্তি|freedom
weary|a|ক্লান্ত|tired
theatrical|a|নাটকীয়|dramatic
thrive|v|ভালোভাবে বেড়ে ওঠা|flourish
flourish|v|সমৃদ্ধ হওয়া|thrive
subdue|v|দমন করা; বশে আনা|overcome
adhere|v|লেগে থাকা; মেনে চলা|stick
pacifist|n|যুদ্ধবিরোধী|opponent of war
impartiality|n|নিরপেক্ষতা|fairness
overturn|v|উল্টে দেওয়া; বাতিল করা|reverse
demur|v|আপত্তি জানানো|object
elated|a|দারুণ খুশি|overjoyed
understate|v|কমিয়ে বলা|play down
frustrate|v|ব্যর্থ করা; হতাশ করা|thwart
hasten|v|তাড়াতাড়ি করা|speed up
unfounded|a|ভিত্তিহীন|baseless
supplant|v|জায়গা দখল করা|replace
repulsion|n|তীব্র ঘৃণা বা বিকর্ষণ|disgust
tempt|v|লোভ দেখানো|entice
gullible|a|সহজে ঠকানো যায় এমন|easily fooled
impair|v|দুর্বল বা ক্ষতি করা|damage
imperturbable|a|কিছুতেই অস্থির হয় না এমন|calm
omit|v|বাদ দেওয়া|leave out
commensurate|a|সমানুপাতিক, মানানসই|in proportion
perplex|v|হতবুদ্ধি করা|puzzle
sincerity|n|আন্তরিকতা|honesty
maunder|v|এলোমেলো বকা|ramble
derision|n|উপহাস|mockery
defiance|n|প্রকাশ্য অবাধ্যতা|open resistance
flatter|v|তোষামোদ করা|praise insincerely
disrupt|v|বিঘ্ন ঘটানো|interrupt
spontaneous|a|স্বতঃস্ফূর্ত|unplanned
fidelity|n|বিশ্বস্ততা; হুবহু মিল|loyalty; accuracy
brittle|a|ভঙ্গুর|easily broken
glide|v|মসৃণভাবে ভেসে চলা|move smoothly
intuitive|a|না শিখেই সহজে বোঝা যায় এমন|instinctive
reluctance|n|অনিচ্ছা|unwillingness
discriminate|v|পার্থক্য করা; বৈষম্য করা|distinguish
irrational|a|অযৌক্তিক|illogical
expel|v|বের করে দেওয়া|drive out
subtle|a|সূক্ষ্ম, সহজে ধরা যায় না|delicate, hard to notice
subtlety|n|সূক্ষ্মতা|fineness
fluctuate|v|ওঠানামা করা|vary irregularly
synthesize|v|একাধিক জিনিস মিলিয়ে নতুন কিছু বানানো|combine
relegate|v|নিচের স্তরে নামিয়ে দেওয়া|demote
neutrality|n|নিরপেক্ষতা|taking no side
patronize|v|নিয়মিত ক্রেতা হওয়া; ছোট করে দেখা|support; talk down to
collide|v|ধাক্কা লাগা|crash
aptitude|n|স্বাভাবিক দক্ষতা|natural ability
aver|v|দৃঢ়ভাবে বলা|assert
justifiable|a|যুক্তিসংগত|defensible
embody|v|মূর্ত রূপ হওয়া|represent
inundate|v|প্লাবিত করা; চাপে ফেলা|flood
stanza|n|কবিতার স্তবক|verse group
chary|a|সাবধানী|cautious
enamored|a|মুগ্ধ, প্রেমে পড়া|in love with
artifice|n|চালাকি; কৃত্রিম কৌশল|trickery
incomprehensible|a|বোঝা যায় না এমন|unintelligible
dogmatism|n|প্রমাণ ছাড়াই নিজের মতে অনড় থাকা|rigid belief
recede|v|পিছিয়ে যাওয়া|move back
furnish|v|সরবরাহ করা|supply
apathy|n|উদাসীনতা|lack of interest
lascivious|a|কামুক|lustful
glib|a|মুখে সাবলীল কিন্তু আন্তরিক নয়|smooth but insincere
conspire|v|ষড়যন্ত্র করা|plot
ascertain|v|নিশ্চিতভাবে জানা|find out
evoke|v|মনে জাগিয়ে তোলা|call forth
disquiet|n|অস্বস্তি|unease
sporadically|r|মাঝে মাঝে, অনিয়মিতভাবে|occasionally
gainsay|v|অস্বীকার করা|deny
nonplussed|a|হতভম্ব|bewildered
impenetrable|a|ভেদ করা বা বোঝা যায় না এমন|dense, unfathomable
redoubtable|a|সমীহ জাগায় এমন শক্তিশালী|formidable
assay|v|পরীক্ষা করে মান যাচাই করা|analyze
delude|v|ভুল বিশ্বাস করানো|deceive
apprise|v|জানানো|inform
depress|v|মন খারাপ করা; নামানো|sadden, lower
cunning|a|ধূর্ত|sly
poignant|a|মনে গভীর কষ্ট জাগায় এমন|touching
flout|v|নিয়ম প্রকাশ্যে অবজ্ঞা করা|openly disobey
impromptu|a|প্রস্তুতি ছাড়া|unrehearsed
premeditated|a|আগে থেকে পরিকল্পিত|planned
intrinsic|a|ভেতরের, স্বভাবগত|inherent
extrinsic|a|বাইরে থেকে আসা|external
nebulous|a|অস্পষ্ট|vague
deter|v|ভয় দেখিয়ে বিরত রাখা|discourage
indemnify|v|ক্ষতিপূরণ দেওয়া|compensate
truculent|a|ঝগড়াটে ও আক্রমণাত্মক|aggressive
rigor|n|কঠোরতা; নিখুঁততা|strictness
rigorous|a|কঠোর ও নিখুঁত|strict, thorough
tenacity|n|হাল না ছাড়ার গুণ|persistence
snub|v|ইচ্ছা করে অবজ্ঞা করা|slight
reactionary|a|পরিবর্তনের বিরোধী|opposing progress
solitary|a|একা|alone
lament|v|বিলাপ করা|mourn
propagate|v|ছড়ানো; বংশবৃদ্ধি করা|spread
diverge|v|আলাদা দিকে যাওয়া|branch off
converge|v|এক বিন্দুতে মেলা|come together
renown|n|খ্যাতি|fame
deprive|v|বঞ্চিত করা|take away
nourish|v|পুষ্টি দেওয়া|feed
arrogant|a|অহংকারী|haughty
surpass|v|ছাড়িয়ে যাওয়া|exceed
illiterate|a|নিরক্ষর|unable to read
hoard|v|জমিয়ে রাখা|stockpile
alienate|v|দূরে সরিয়ে দেওয়া|estrange
transitory|a|ক্ষণস্থায়ী|short-lived
admirable|a|প্রশংসনীয়|worthy of praise
repute|n|সুনাম|reputation
obscurity|n|অস্পষ্টতা; অখ্যাত অবস্থা|being unknown
mediator|n|মধ্যস্থতাকারী|go-between
mediate|v|মধ্যস্থতা করা|intercede
constituent|n|উপাদান; ভোটার|component
safeguard|v|রক্ষা করা|protect
aberration|n|স্বাভাবিকের বাইরে কিছু|deviation
incompatible|a|একসাথে মেলে না|not able to coexist
accumulate|v|জমা হওয়া|gather
deduce|v|যুক্তি দিয়ে সিদ্ধান্তে আসা|infer
coincide|v|একই সময়ে ঘটা; মিলে যাওয়া|happen together
somber|a|গম্ভীর ও বিষণ্ন|gloomy
resurrect|v|আবার ফিরিয়ে আনা|revive
erudition|n|গভীর পাণ্ডিত্য|learning
deteriorate|v|খারাপ হতে থাকা|worsen
detachment|n|নির্লিপ্ততা|aloofness
diffidence|n|আত্মবিশ্বাসের অভাব|shyness
frugality|n|মিতব্যয়িতা|thrift
fanciful|a|কাল্পনিক|imaginary
carnivore|n|মাংসাশী প্রাণী|meat eater
herbivore|n|তৃণভোজী প্রাণী|plant eater
prolixity|n|অতিরিক্ত কথা|wordiness
vociferous|a|জোর গলায় মত জানায় এমন|loud
cynicism|n|মানুষের ভালো উদ্দেশ্যে অবিশ্বাস|distrust of motives
deviation|n|নিয়ম থেকে সরে যাওয়া|departure
abridge|v|সংক্ষিপ্ত করা|shorten
abridged|a|সংক্ষেপিত|shortened
deferential|a|সম্মান দেখায় এমন|respectful
deference|n|সম্মান দেখিয়ে মেনে নেওয়া|respect
extravagance|n|অপচয়; বাড়াবাড়ি|excess
extravagant|a|অপচয়ী; মাত্রাছাড়া|wasteful
immutable|a|কখনও বদলায় না|unchangeable
menace|n|হুমকি|threat
inference|n|প্রমাণ থেকে টানা সিদ্ধান্ত|conclusion
consolidate|v|একত্র করে মজবুত করা|strengthen, combine
lionize|v|তারকার মতো সম্মান দেওয়া|treat as a celebrity
forbid|v|নিষেধ করা|prohibit
outmoded|a|সেকেলে|old-fashioned
dilate|v|প্রসারিত হওয়া|widen
illusory|a|বাস্তব নয়, মায়া|deceptive, unreal
refrain|v|বিরত থাকা|abstain
pedestrian|a|সাদামাটা, কল্পনাহীন|dull, ordinary
susceptible|a|সহজে প্রভাবিত বা আক্রান্ত হয়|vulnerable
antagonistic|a|বিরোধী|hostile
antagonism|n|বিরোধিতা|hostility
philanthropist|n|দানশীল মানুষ|generous donor
forestall|v|আগে ব্যবস্থা নিয়ে ঠেকানো|prevent
pristine|a|একদম অক্ষত ও পরিষ্কার|unspoiled
applaud|v|প্রশংসা করা|praise
prevarication|n|এড়িয়ে যাওয়া বা ঘুরিয়ে মিথ্যা বলা|evasion of truth
uphold|v|সমর্থন করা; বজায় রাখা|support
provocation|n|উসকানি|incitement
adversary|n|প্রতিপক্ষ|opponent
startle|v|চমকে দেওয়া|surprise
displace|v|জায়গা থেকে সরানো|replace
scarcity|n|অভাব|shortage
perpetuate|v|চালু রাখা|make last
plod|v|ধীরে কষ্ট করে চলা|trudge
prolong|v|দীর্ঘ করা|extend
timid|a|ভীরু|shy
timidity|n|ভীরুতা|shyness
moderation|n|পরিমিতি|avoiding extremes
intrigue|v|কৌতূহল জাগানো|fascinate
equivocation|n|ইচ্ছা করে অস্পষ্ট কথা|ambiguous talk
unfeigned|a|খাঁটি, ভান নয়|genuine
elegy|n|শোকের কবিতা|mournful poem
elegiac|a|শোকময়|mournful
dilute|v|পাতলা বা দুর্বল করা|weaken
nostalgic|a|পুরোনো দিনের কথা মনে করে আবেগী|longing for the past
irritate|v|বিরক্ত করা|annoy
humility|n|বিনয়|modesty
connoisseur|n|রুচিশীল বিশেষজ্ঞ|expert judge
soothe|v|শান্ত করা|calm
insincere|a|আন্তরিক নয়|not genuine
avert|v|ঠেকানো; চোখ ফেরানো|prevent
viscous|a|ঘন ও আঠালো|thick, sticky
treacherous|a|বিশ্বাসঘাতক; বিপজ্জনক|disloyal; dangerous
revitalize|v|নতুন প্রাণ দেওয়া|give new life
flounder|v|হাবুডুবু খাওয়া; দিশাহারা হওয়া|struggle
strut|v|গর্ব করে হাঁটা|swagger
luminous|a|উজ্জ্বল|glowing
dilemma|n|দুই কঠিন পথের একটা বেছে নেওয়ার সমস্যা|hard choice
perjury|n|শপথ নিয়ে মিথ্যা বলা|lying under oath
withhold|v|আটকে রাখা, না দেওয়া|keep back
collusion|n|গোপন যোগসাজশ|secret cooperation
neutralize|v|প্রভাব নষ্ট করা|counteract
tact|n|অন্যকে কষ্ট না দিয়ে বলার বুদ্ধি|diplomacy
agitate|v|অস্থির করা; নাড়ানো|stir up
dissolve|v|গলে যাওয়া; ভেঙে দেওয়া|melt; end
kinship|n|আত্মীয়তা|family relation
reiterate|v|আবার বলা|repeat
simplistic|a|অতিরিক্ত সরল করে দেখা|oversimplified
eradicate|v|নির্মূল করা|wipe out
vexation|n|বিরক্তি|annoyance
recluse|n|নিভৃতচারী মানুষ|hermit
quibble|v|তুচ্ছ বিষয়ে তর্ক করা|argue over trifles
occlude|v|বন্ধ করে দেওয়া|block
porous|a|ছিদ্রযুক্ত|full of tiny holes
conformity|n|নিয়ম বা সবার সাথে মিল রেখে চলা|compliance
evaporate|v|বাষ্প হয়ে উড়ে যাওয়া|vanish
improvise|v|প্রস্তুতি ছাড়াই তৈরি করা|make up on the spot
indulge|v|নিজেকে বা অন্যকে প্রশ্রয় দেওয়া|pamper
nugatory|a|মূল্যহীন|worthless
ponderous|a|ভারী ও ধীর; একঘেয়ে|heavy, dull
parochial|a|সংকীর্ণ দৃষ্টির|narrow-minded
officious|a|না চাইতেই নাক গলায় এমন|meddlesome
foible|n|ছোট দুর্বলতা|minor weakness
prerequisite|n|আগে যা থাকতেই হবে|requirement
stigmatize|v|কলঙ্কিত করা|brand as shameful
deluge|n|প্লাবন|flood
apologist|n|কোনো মত বা কাজের পক্ষ নেওয়া ব্যক্তি|defender
mercenary|a|শুধু টাকার জন্য কাজ করে এমন|greedy for pay
vanquish|v|পরাজিত করা|defeat
providential|a|সৌভাগ্যক্রমে ঠিক সময়ে ঘটা|lucky
platitude|n|বহুবার বলা সাধারণ কথা|cliché
libertine|n|নৈতিকতা না মানা মানুষ|immoral person
recant|v|আগের কথা প্রকাশ্যে ফিরিয়ে নেওয়া|withdraw a statement
restive|a|অস্থির, অধৈর্য|restless
complaisant|a|অন্যকে খুশি রাখতে রাজি|eager to please
impeccable|a|নিখুঁত|flawless
pedantry|n|পাণ্ডিত্য জাহির করা|showing off learning
repel|v|তাড়ানো; বিকর্ষণ করা|drive back
stasis|n|স্থির অবস্থা|no change
anecdote|n|ছোট মজার ঘটনা|short story
overture|n|সূচনা; প্রথম প্রস্তাব|opening
transmute|v|এক রূপ থেকে অন্য রূপে বদলানো|transform
besmirch|v|সুনামে দাগ লাগানো|sully
sully|v|নোংরা বা কলঙ্কিত করা|stain
scruple|n|নৈতিক দ্বিধা|moral doubt
paragon|n|আদর্শ উদাহরণ|model of excellence
nadir|n|সর্বনিম্ন বিন্দু|lowest point
zenith|n|সর্বোচ্চ বিন্দু|highest point
apex|n|চূড়া|peak
duplicity|n|দুমুখো আচরণ|deceitfulness
irate|a|খুব রাগান্বিত|furious
spartan|a|খুব সাদামাটা, বিলাসহীন|austere
prudish|a|অতিরিক্ত লজ্জাশীল|overly proper
effete|a|দুর্বল, শক্তি হারানো|weak, worn out
abet|v|অন্যায়ে সাহায্য করা|assist in wrongdoing
fulmination|n|তীব্র নিন্দা|angry protest
agog|a|অধীর আগ্রহী|eager
callous|a|অন্যের কষ্টে নির্বিকার|unfeeling
apposite|a|একদম উপযুক্ত|appropriate
zealot|n|গোঁড়া সমর্থক|fanatic
magnanimity|n|মহানুভবতা|generosity of spirit
unscrupulous|a|নীতিহীন|dishonest
dissuade|v|বুঝিয়ে বিরত করা|discourage
pique|v|কৌতূহল জাগানো; মনে আঘাত দেওয়া|arouse; offend
versatile|a|নানা কাজে দক্ষ|many-skilled
convoke|v|সভা ডাকা|summon
disconcert|v|অস্বস্তিতে ফেলা|unsettle
nonchalance|n|গা-ছাড়া ভাব|casual unconcern
dirge|n|শোকগান|funeral song
devoid|a|একেবারে নেই এমন|lacking
immaterial|a|গুরুত্বহীন; অশরীরী|irrelevant
antithetical|a|একদম বিপরীত|opposite
blatant|a|নির্লজ্জভাবে স্পষ্ট|obvious
acumen|n|তীক্ষ্ণ বিচারবুদ্ধি|keen insight
dissolution|n|ভেঙে যাওয়া|breaking up
myopic|a|অদূরদর্শী|shortsighted
crescendo|n|ধীরে ধীরে জোরে ওঠা|gradual increase
flawless|a|নিখুঁত|perfect
inadvertently|r|না জেনে, অনিচ্ছায়|unintentionally
inadvertent|a|অনিচ্ছাকৃত|unintentional
dismay|n|হতাশা ও দুশ্চিন্তা|alarm
rapture|n|চরম আনন্দ|ecstasy
fetid|a|দুর্গন্ধযুক্ত|stinking
arid|a|শুষ্ক|dry
unseemly|a|অশোভন|improper
estrangement|n|সম্পর্কে দূরত্ব|separation
contemptible|a|ঘৃণার যোগ্য|despicable
contemptuous|a|তাচ্ছিল্যপূর্ণ|scornful
sedulous|a|অধ্যবসায়ী|diligent
solicitous|a|যত্ন ও চিন্তা দেখায় এমন|caring, concerned
haphazardly|r|এলোমেলোভাবে|randomly
pious|a|ধার্মিক|devout
soar|v|অনেক উঁচুতে ওঠা|rise high
dupe|v|বোকা বানানো|trick
pundit|n|বিশেষজ্ঞ মতদাতা|expert
renege|v|কথা দিয়ে না রাখা|break a promise
incense|v|খুব রাগানো|enrage
meretricious|a|বাইরে চটকদার, ভেতরে ফাঁপা|falsely attractive
torment|v|যন্ত্রণা দেওয়া|torture
lucidity|n|স্পষ্টতা|clarity
extant|a|এখনও টিকে আছে|still existing
congruent|a|মিল আছে এমন|matching
alacrity|n|আগ্রহ নিয়ে দ্রুত কাজ করা|cheerful readiness
recapitulate|v|সংক্ষেপে আবার বলা|summarize
mortify|v|লজ্জায় ফেলা|humiliate
humiliate|v|অপমান করা|shame
impetus|n|এগিয়ে যাওয়ার প্রেরণা|driving force
tangible|a|ছোঁয়া যায়, বাস্তব|concrete
demeaning|a|মর্যাদা কমায় এমন|degrading
demean|v|ছোট করা|degrade
pessimism|n|সব খারাপ হবে ভাবা|gloomy outlook
forfeit|v|দোষে বা ভুলে হারানো|lose
extenuate|v|অপরাধের গুরুত্ব কমানো|lessen
hypocrisy|n|ভণ্ডামি|insincerity
hypocritical|a|ভণ্ড|insincere
retract|v|ফিরিয়ে নেওয়া|withdraw
imperil|v|বিপদে ফেলা|endanger
bland|a|স্বাদহীন; সাদামাটা|dull
plausibility|n|বিশ্বাসযোগ্যতা|believability
notoriety|n|কুখ্যাতি|bad fame
prodigious|a|বিশাল; বিস্ময়কর|enormous
reverence|n|গভীর শ্রদ্ধা|deep respect
reverent|a|শ্রদ্ধাপূর্ণ|respectful
bogus|a|ভুয়া|fake
thrift|n|মিতব্যয়িতা|economy
prodigality|n|বেহিসাবি খরচ|wastefulness
volubility|n|অনর্গল কথা বলা|talkativeness
loquacity|n|বাচালতা|talkativeness
aloof|a|দূরত্ব রেখে চলে এমন|distant
aloofness|n|দূরত্ব রেখে চলা|distance
circumscribe|v|সীমা টেনে দেওয়া|limit
encompass|v|অন্তর্ভুক্ত করা|include
frivolous|a|হালকা, গুরুত্বহীন|silly, trivial
deflect|v|অন্যদিকে ঘুরিয়ে দেওয়া|turn aside
peculiarity|n|বিশেষ বা অদ্ভুত বৈশিষ্ট্য|odd feature
visionary|a|দূরদর্শী|farsighted
nuance|n|সূক্ষ্ম পার্থক্য|slight difference
discern|v|স্পষ্ট বুঝতে পারা|detect
discernment|n|ঠিকভাবে বিচার করার ক্ষমতা|good judgment
venal|a|ঘুষখোর|corrupt
forsake|v|ছেড়ে চলে যাওয়া|abandon
penury|n|চরম দারিদ্র্য|poverty
indolence|n|অলসতা|laziness
cloying|a|অতিরিক্ত মিষ্টি, বিরক্তিকর|sickly sweet
cloy|v|অতিরিক্ত মিষ্টিতে বিরক্তি আনা|sicken with excess
pretense|n|ভান|false show
diminutive|a|খুব ছোট|tiny
indiscretion|n|অবিবেচক কাজ|careless act
rebuttal|n|পাল্টা যুক্তি|counterargument
oblivious|a|কিছুই খেয়াল নেই এমন|unaware
recompense|n|প্রতিদান; ক্ষতিপূরণ|payment
debatable|a|তর্কসাপেক্ষ|open to question
preponderance|n|সংখ্যায় বা জোরে বেশি থাকা|majority
spurn|v|ঘৃণার সাথে ফিরিয়ে দেওয়া|reject
avaricious|a|লোভী|greedy
pensive|a|চিন্তামগ্ন|thoughtful
evade|v|এড়িয়ে যাওয়া|avoid
cryptic|a|গোপন অর্থের, ধোঁয়াটে|mysterious
inveigle|v|মিষ্টি কথায় ভুলিয়ে করানো|coax
lassitude|n|অবসাদ|weariness
lethargy|n|ঝিমিয়ে থাকা ভাব|sluggishness
ludicrous|a|হাস্যকর|absurd
inept|a|অদক্ষ|clumsy
utopian|a|আদর্শ কিন্তু অবাস্তব|idealistic
culpability|n|দোষ|blame
buoyant|a|ভাসে এমন; হাসিখুশি|floating; cheerful
impervious|a|ভেতরে ঢোকে না; প্রভাব পড়ে না|not affected
hasty|a|তাড়াহুড়োর|rushed
lucrative|a|লাভজনক|profitable
misguided|a|ভুল ধারণা থেকে করা|mistaken
dissonance|n|বেমানান ভাব, অমিল|lack of harmony
disparity|n|বৈষম্য; বড় পার্থক্য|inequality
authenticity|n|খাঁটি হওয়া|genuineness
estimable|a|সম্মানের যোগ্য|worthy
implausible|a|বিশ্বাসযোগ্য নয়|unlikely
perfidious|a|বিশ্বাসঘাতক|treacherous
abolish|v|পুরোপুরি বন্ধ করা|end
foment|v|গোলমাল উসকে দেওয়া|stir up
smother|v|দম বন্ধ করা; চাপা দেওয়া|suffocate
deliberation|n|ভেবেচিন্তে আলোচনা|careful thought
vacillation|n|দোদুল্যমানতা|indecision
feint|n|ধোঁকা দেওয়ার ভঙ্গি|deceptive move
culminate|v|চূড়ান্ত পর্যায়ে পৌঁছানো|reach a climax
perish|v|মারা যাওয়া; ধ্বংস হওয়া|die
pertain|v|সম্পর্কিত হওয়া|relate
unanimous|a|সর্বসম্মত|fully agreed
feud|n|দীর্ঘদিনের ঝগড়া|long quarrel
hesitant|a|দ্বিধাগ্রস্ত|unsure
substantive|a|বাস্তব ও গুরুত্বপূর্ণ|meaningful
squelch|v|চেপে বন্ধ করা|crush, silence
circumvent|v|কৌশলে এড়ানো|bypass
recast|v|নতুন রূপ দেওয়া|reshape
consternation|n|হতভম্ব ও উদ্বিগ্ন ভাব|dismay
distill|v|মূল অংশ বের করা|extract the essence
ostracism|n|সমাজ থেকে একঘরে করা|exclusion
ostracize|v|একঘরে করা|exclude
simultaneous|a|একই সময়ে ঘটা|at the same time
prohibitive|a|এত বেশি যে করা যায় না|too costly
laudatory|a|প্রশংসামূলক|praising
laudable|a|প্রশংসার যোগ্য|praiseworthy
subordinate|a|অধীন, নিচের পদের|lower in rank
dissident|n|ভিন্নমতাবলম্বী|protester
intimidate|v|ভয় দেখানো|frighten
habitual|a|অভ্যাসগত|usual
poise|n|শান্ত আত্মবিশ্বাস|composure
retard|v|গতি কমানো|slow down
resentment|n|মনে জমে থাকা ক্ষোভ|bitterness
boor|n|অভদ্র লোক|rude person
insensitive|a|অন্যের অনুভূতি বোঝে না|unfeeling
effrontery|n|ঔদ্ধত্য|shameless boldness
efficacy|n|কার্যকারিতা|effectiveness
efficacious|a|কার্যকর|effective
cower|v|ভয়ে কুঁকড়ে যাওয়া|cringe
cringe|v|ভয়ে বা লজ্জায় গুটিয়ে যাওয়া|flinch
adversity|n|দুর্দিন|hardship
dread|n|প্রচণ্ড ভয়|fear
grudge|n|মনে পুষে রাখা রাগ|resentment
unfettered|a|বাধাহীন|free
beneficent|a|উপকারী, দয়ালু|doing good
bombast|n|ফাঁপা, জাঁকালো কথা|pompous speech
pacify|v|শান্ত করা|calm
falter|v|থমকে যাওয়া|hesitate
stint|v|কম করে দেওয়া|be sparing
chicanery|n|চালাকি করে ঠকানো|trickery
concession|n|ছাড় দেওয়া|compromise
qualm|n|মনের খচখচানি|misgiving
soliloquy|n|একা একা বলা কথা|monologue
incite|v|উসকে দেওয়া|provoke
inert|a|নিষ্ক্রিয়|motionless
burnish|v|ঘষে চকচকে করা|polish
savor|v|উপভোগ করে স্বাদ নেওয়া|enjoy
condescension|n|নিজেকে বড় ভেবে কথা বলা|patronizing manner
aristocracy|n|অভিজাত শ্রেণি|nobility
heretical|a|প্রচলিত বিশ্বাসের বিরুদ্ধে|unorthodox
heresy|n|প্রচলিত বিশ্বাসের বিরোধী মত|unorthodox belief
reassure|v|আশ্বস্ত করা|comfort
intricacy|n|সূক্ষ্ম জটিলতা|complexity
exert|v|শক্তি বা প্রভাব খাটানো|apply
ruthless|a|নির্মম|merciless
rectify|v|সংশোধন করা|correct
feign|v|ভান করা|pretend
castigation|n|কঠোর তিরস্কার|harsh criticism
grievance|n|অভিযোগ|complaint
intemperance|n|মাত্রাছাড়া আচরণ|excess
restitution|n|ক্ষতিপূরণ; ফিরিয়ে দেওয়া|repayment
marginal|a|সামান্য; প্রান্তিক|slight
perceptible|a|টের পাওয়া যায় এমন|noticeable
imperceptible|a|টের পাওয়া যায় না এমন|unnoticeable
incidental|a|গৌণ, আনুষঙ্গিক|minor, by chance
swerve|v|হঠাৎ দিক বদলানো|turn sharply
dispel|v|সন্দেহ বা ভয় দূর করা|drive away
cacophony|n|কর্কশ, বেসুরো শব্দ|harsh noise
goad|v|খুঁচিয়ে করানো|prod
shrill|a|কর্কশ ও তীক্ষ্ণ|high-pitched
scarce|a|দুর্লভ|rare
ingenious|a|চতুর ও উদ্ভাবনী|inventive
ingenuity|n|উদ্ভাবনী বুদ্ধি|inventiveness
consign|v|কোনো জায়গায় বা কারও হাতে দিয়ে দেওয়া|hand over
presumption|n|ধরে নেওয়া; ঔদ্ধত্য|assumption; arrogance
clumsy|a|আনাড়ি|awkward
discordant|a|বেসুরো, বেমানান|clashing
amusement|n|আমোদ|fun
enumerate|v|একটা একটা করে বলা|list
brevity|n|সংক্ষিপ্ততা|shortness
conclusive|a|চূড়ান্ত প্রমাণ দেয় এমন|decisive
loom|v|বিপদ সামনে এসে দাঁড়ানো|appear threateningly
nurture|v|যত্নে লালন করা|care for
discomfit|v|অপ্রস্তুত করা|embarrass
impulsive|a|না ভেবে কাজ করে এমন|rash
predisposition|n|স্বাভাবিক ঝোঁক|tendency
extinguish|v|নিভিয়ে ফেলা|put out
authoritarian|a|কড়া নিয়ন্ত্রণ চায় এমন|strict, undemocratic
inopportune|a|অসময়ের|badly timed
adorn|v|সাজানো|decorate
insinuate|v|ইঙ্গিতে খারাপ কিছু বলা|hint slyly
artlessness|n|সরলতা|simplicity
repress|v|দমিয়ে রাখা|hold down
reinstate|v|আগের পদে বা অবস্থায় ফেরানো|restore
sever|v|কেটে আলাদা করা|cut off
dogma|n|প্রশ্ন ছাড়া মেনে নেওয়া বিশ্বাস|fixed belief
slur|n|অপমানজনক কথা|insult
episodic|a|টুকরো টুকরো ঘটনায় গড়া|in separate parts
vindictive|a|প্রতিশোধপরায়ণ|vengeful
implacable|a|যাকে শান্ত করা যায় না|unappeasable
nullify|v|বাতিল করা|cancel
elusive|a|ধরা বা বোঝা কঠিন|hard to catch
sordid|a|নোংরা, হীন|dirty, base
occult|a|গোপন, রহস্যময়|hidden
wheedle|v|তোষামোদ করে আদায় করা|coax
cajole|v|মিষ্টি কথায় রাজি করানো|coax
frailty|n|দুর্বলতা|weakness
indignation|n|অন্যায়ের প্রতি ক্ষোভ|righteous anger
facile|a|অতি সহজ, অগভীর|superficial
obligatory|a|বাধ্যতামূলক|required
baneful|a|ক্ষতিকর|harmful
baleful|a|অশুভ, ভয় জাগানো|menacing
outstrip|v|ছাড়িয়ে যাওয়া|surpass
allege|v|প্রমাণ ছাড়া অভিযোগ করা|claim
delusion|n|ভ্রান্ত বিশ্বাস|false belief
deify|v|দেবতার মতো মানা|worship
ruminate|v|গভীরভাবে ভাবা|ponder
leniency|n|শাস্তিতে নরম ভাব|mercy
swindle|v|প্রতারণা করা|cheat
unconscionable|a|বিবেকহীন, চরম অন্যায্য|outrageous
insidious|a|চুপিচুপি ক্ষতি করে এমন|secretly harmful
slanderous|a|মিথ্যা বদনামমূলক|defamatory
subservient|a|অতিরিক্ত বাধ্য|submissive
servile|a|দাসসুলভ|submissive
turgid|a|ফোলানো, জাঁকালো (লেখা)|pompous
grandiloquent|a|বড় বড় শব্দের জাঁকালো কথা|pompous
berate|v|রেগে বকা দেওয়া|scold
rampage|n|ধ্বংসাত্মক তাণ্ডব|violent spree
maudlin|a|অতিরিক্ত আবেগপ্রবণ, কাঁদুনে|tearfully sentimental
quagmire|n|জলাভূমি; কঠিন পরিস্থিতি|difficult situation
autodidact|n|নিজে নিজে শেখা মানুষ|self-taught person
utilitarian|a|কাজে লাগাটাই আসল এমন|practical
presage|v|আগাম ইঙ্গিত দেওয়া|foreshadow
cumbersome|a|ভারী ও ঝামেলার|unwieldy
beguile|v|মুগ্ধ করে ভোলানো|charm, deceive
sycophant|n|তোষামোদকারী|flatterer
odious|a|ঘৃণ্য|hateful
depose|v|ক্ষমতা থেকে সরানো|remove from office
sanguinary|a|রক্তাক্ত|bloody
variegated|a|নানা রঙের|multicolored
pulchritude|n|সৌন্দর্য|beauty
minutia|n|খুব ছোট খুঁটিনাটি|tiny detail
enthrall|v|মুগ্ধ করে রাখা|captivate
lull|v|শান্ত করে ঘুম পাড়ানো|calm
dissipate|v|মিলিয়ে যাওয়া; অপচয় করা|scatter; waste
aphorism|n|ছোট নীতিবাক্য|short wise saying
maxim|n|নীতিবাক্য|proverb
orthodoxy|n|প্রচলিত বিশ্বাস|accepted belief
parlous|a|বিপজ্জনক|dangerous
oligarchy|n|অল্প কয়েকজনের শাসন|rule by a few
plutocracy|n|ধনীদের শাসন|rule by the rich
rectitude|n|নৈতিক সততা|moral uprightness
turpitude|n|নীচতা|wickedness
auxiliary|a|সহায়ক|supporting
whet|v|আগ্রহ বাড়ানো; ধার দেওয়া|sharpen
sophistry|n|চাতুরিপূর্ণ ভুল যুক্তি|false reasoning
prattle|v|বকবক করা|chatter
blather|v|আজেবাজে বকা|talk nonsense
adumbrate|v|হালকা আভাস দেওয়া|outline, foreshadow
congenial|a|মনের মতো, আন্তরিক|pleasant
fester|v|ভেতরে ভেতরে খারাপ হতে থাকা|rot
tantamount|a|প্রায় একই কথা|equivalent
peruse|v|মন দিয়ে পড়া|read carefully
garnish|v|খাবার সাজানো|decorate
glean|v|একটু একটু করে জোগাড় করা|gather
penalize|v|শাস্তি দেওয়া|punish
inane|a|অর্থহীন, বোকা|silly
masquerade|v|ছদ্মবেশে থাকা|pretend
debase|v|মান কমানো|degrade
deface|v|চেহারা নষ্ট করা|vandalize
rancorous|a|তিক্ত ও বিদ্বেষপূর্ণ|bitter
dote|v|অতিরিক্ত আদর করা|adore
depreciate|v|দাম কমা|lose value
remuneration|n|পারিশ্রমিক|payment
vulgar|a|অশালীন|crude
interpolate|v|মাঝখানে ঢোকানো|insert
explicate|v|বিস্তারিত ব্যাখ্যা করা|explain
frantic|a|দিশেহারা, উন্মত্ত|desperate
attest|v|সত্য বলে সাক্ষ্য দেওয়া|confirm
farce|n|হাস্যকর নাটক বা ঘটনা|absurd comedy
fluke|n|ভাগ্যক্রমে সফলতা|lucky chance
rife|a|ভরপুর (সাধারণত খারাপ কিছু)|widespread
anathema|n|চরম অপছন্দের জিনিস|something hated
conundrum|n|ধাঁধা, কঠিন সমস্যা|puzzle
macabre|a|মৃত্যু-সংক্রান্ত ভয়ংকর|gruesome
contrive|v|কৌশলে বানানো|devise
contrivance|n|কৃত্রিম কৌশল|device, scheme
exorbitant|a|অতিরিক্ত দামি|excessive
boon|n|আশীর্বাদ, বড় সুবিধা|blessing
gauche|a|সামাজিকভাবে আনাড়ি|awkward
garner|v|সংগ্রহ করা|gather
tendentious|a|পক্ষপাতদুষ্ট|biased
eminence|n|উচ্চ খ্যাতি|distinction
earnest|a|আন্তরিক ও গম্ভীর|sincere
amend|v|সংশোধন করা|revise
titular|a|শুধু নামে পদধারী|in name only
touchstone|n|বিচারের মাপকাঠি|standard
procure|v|জোগাড় করা|obtain
anguish|n|তীব্র কষ্ট|agony
philippic|n|তীব্র নিন্দার বক্তৃতা|bitter speech
panacea|n|সব সমস্যার এক সমাধান|cure-all
hale|a|সুস্থ ও সবল|healthy
loathsome|a|ঘৃণ্য|disgusting
equable|a|শান্ত, সহজে বদলায় না|even-tempered
homage|n|শ্রদ্ধা নিবেদন|tribute
expeditious|a|দ্রুত ও দক্ষ|prompt
rejuvenation|n|নতুন প্রাণ ফিরে পাওয়া|renewal
conjectural|a|অনুমাননির্ভর|speculative
irrefutable|a|ভুল প্রমাণ করা যায় না|undeniable
incontrovertible|a|তর্কাতীত|undeniable
censorious|a|দোষ ধরতে ব্যস্ত|fault-finding
labile|a|অস্থির, সহজে বদলায়|unstable
sere|a|শুকনো|withered
ignominious|a|লজ্জাজনক|disgraceful
defile|v|অপবিত্র করা|pollute
resplendent|a|ঝলমলে|dazzling
contiguous|a|পাশাপাশি লাগানো|adjacent
inoffensive|a|কাউকে কষ্ট দেয় না|harmless
sarcastic|a|বিদ্রূপাত্মক|mocking
sinuous|a|আঁকাবাঁকা|winding
saccharine|a|অতিরিক্ত মিষ্টি|overly sweet
scurvy|a|হীন, জঘন্য|mean
lurk|v|ওত পেতে থাকা|hide in wait
misnomer|n|ভুল নাম|wrong name
extemporaneous|a|প্রস্তুতি ছাড়া বলা|unrehearsed
abjure|v|শপথ করে ত্যাগ করা|renounce
meddle|v|নাক গলানো|interfere
aggrieved|a|অন্যায়ের শিকার বলে ক্ষুব্ধ|wronged
adroit|a|দক্ষ|skillful
maladroit|a|আনাড়ি|clumsy
annihilate|v|সম্পূর্ণ ধ্বংস করা|destroy
palliate|v|কারণ দূর না করে কষ্ট কমানো|ease
dejected|a|মনমরা|sad
sagacity|n|প্রজ্ঞা|wisdom
panache|n|আত্মবিশ্বাসী জমকালো ভঙ্গি|flair
cosmopolitan|a|বিশ্বজনীন|worldly
disseminate|v|তথ্য ছড়িয়ে দেওয়া|spread
dissemination|n|প্রচার, ছড়িয়ে দেওয়া|spreading
promulgate|v|আনুষ্ঠানিকভাবে প্রচার করা|proclaim
bellicose|a|যুদ্ধপ্রিয়|warlike
diligence|n|অধ্যবসায়|hard work
asperity|n|কর্কশতা|harshness
hallow|v|পবিত্র মানা|make holy
hone|v|দক্ষতায় শান দেওয়া|sharpen
travesty|n|হাস্যকর বিকৃত রূপ|mockery
bucolic|a|গ্রামের শান্ত জীবনের|rural
urbanity|n|মার্জিত ভদ্রতা|refinement
grievous|a|গুরুতর|very serious
credence|n|বিশ্বাস|belief
credulity|n|সহজে বিশ্বাস করার স্বভাব|gullibility
dross|n|আবর্জনা|waste
viability|n|টিকে থাকার সম্ভাবনা|ability to succeed
impertinent|a|বেয়াদব|rude
bemused|a|বিভ্রান্ত|confused
ascribe|v|কারণ হিসেবে ধরা|attribute
subliminal|a|মনের অজান্তে কাজ করে এমন|below awareness
populace|n|সাধারণ মানুষ|common people
cerebral|a|বুদ্ধিনির্ভর|intellectual
insoluble|a|গলে না; সমাধান হয় না|unsolvable
folly|n|বোকামি|foolishness
deem|v|মনে করা|consider
endeavor|n|প্রচেষ্টা|attempt
rationale|n|যুক্তি, কারণ|reasoning
obstruct|v|বাধা দেওয়া|block
imposition|n|চাপিয়ে দেওয়া|burden
confer|v|দেওয়া; আলোচনা করা|grant; discuss
severity|n|কঠোরতা|harshness
repellent|a|ঘৃণা জাগায় এমন|disgusting
scanty|a|খুবই কম|meager
histrionic|a|অতিনাটকীয়|overdramatic
amorphous|a|নির্দিষ্ট আকার নেই|shapeless
eulogize|v|উচ্চ প্রশংসা করা|praise
encomium|n|আনুষ্ঠানিক উচ্চ প্রশংসা|tribute
ramification|n|জটিল পরিণতি|consequence
recount|v|বর্ণনা করা|narrate
unpropitious|a|প্রতিকূল|unfavorable
signify|v|বোঝানো|mean
mitigation|n|তীব্রতা কমানো|lessening
hapless|a|দুর্ভাগা|unlucky
morale|n|মনোবল|team spirit
puerile|a|ছেলেমানুষি|childish
minuscule|a|অতি ক্ষুদ্র|tiny
profane|a|ধর্মকে অসম্মান করে এমন|irreverent
boisterous|a|হইচই করা|noisy
temperance|n|সংযম|moderation
precariously|r|ঝুঁকিপূর্ণ, নড়বড়েভাবে|insecurely
affability|n|মিশুক স্বভাব|friendliness
genial|a|হাসিখুশি ও আন্তরিক|friendly
equitable|a|ন্যায্য|fair
inequitable|a|অন্যায্য|unfair
discrepancy|n|অমিল|difference
milieu|n|সামাজিক পরিবেশ|setting
upheaval|n|বড় ধরনের ওলটপালট|disruption
skittish|a|সহজে ভয় পায়|nervous
indecorous|a|অশোভন|improper
decorous|a|শোভন, ভদ্র|proper
idiosyncrasy|n|নিজস্ব অদ্ভুত অভ্যাস|quirk
caprice|n|হঠাৎ খেয়াল|whim
prominence|n|বিশিষ্টতা|importance
antedate|v|আগের সময়ের হওয়া|come before
assertive|a|আত্মবিশ্বাসে মত জানায় এমন|confident
lure|v|লোভ দেখিয়ে টানা|entice
enchant|v|মন্ত্রমুগ্ধ করা|charm
imprudent|a|অবিবেচক|unwise
predicament|n|মুশকিলের অবস্থা|difficult situation
latitude|n|কাজের স্বাধীনতা|freedom
impetuously|r|না ভেবে হঠাৎ|rashly
nomadic|a|যাযাবর|wandering
ecstatic|a|আনন্দে আত্মহারা|overjoyed
euphoric|a|চরম খুশি|elated
astound|v|বিস্ময়ে হতবাক করা|amaze
devastate|v|ধ্বংস করা|ruin
grudgingly|r|অনিচ্ছায়|reluctantly
piquant|a|ঝাঁঝালো; আকর্ষণীয়|spicy, stimulating
boastful|a|বড়াই করে এমন|bragging
flimsy|a|ঠুনকো|weak
deceit|n|প্রতারণা|dishonesty
conviviality|n|আড্ডার আনন্দ|sociability
buoy|v|ভাসিয়ে রাখা; মন ভালো করা|uplift
dilatory|a|দেরি করায় এমন|slow
mediocre|a|মাঝারি মানের|average
inveterate|a|বহুদিনের অভ্যাসে গাঁথা|habitual
incoherent|a|অগোছালো, বোঝা যায় না|unclear
stagnation|n|অগ্রগতি থেমে থাকা|lack of growth
rudimentary|a|একদম প্রাথমিক|basic
verbiage|n|অপ্রয়োজনীয় শব্দ|wordiness
query|n|প্রশ্ন|question
preternatural|a|অস্বাভাবিক, অলৌকিক|supernatural
undeniable|a|অস্বীকার করা যায় না|certain
cognizant|a|সচেতন|aware
scourge|n|বড় দুর্ভোগের কারণ|cause of suffering
rebuff|v|রুক্ষভাবে ফিরিয়ে দেওয়া|reject
jubilant|a|উল্লসিত|overjoyed
surly|a|খিটখিটে ও অভদ্র|bad-tempered
amble|v|ধীরেসুস্থে হাঁটা|stroll
grovel|v|নিজেকে ছোট করে অনুনয় করা|beg humbly
encumber|v|বোঝা চাপানো|burden
allay|v|ভয় বা কষ্ট কমানো|relieve
malodorous|a|দুর্গন্ধযুক্ত|smelly
proliferation|n|দ্রুত সংখ্যা বৃদ্ধি|rapid increase
demise|n|মৃত্যু; পতন|end
unwarranted|a|অযৌক্তিক, দরকার ছিল না|unjustified
indiscriminate|a|বাছবিচার ছাড়া|random
listlessness|n|উৎসাহহীনতা|lack of energy
felicity|n|সুখ; যথাযথ প্রকাশ|happiness
rueful|a|অনুতপ্ত|regretful
courteous|a|ভদ্র|polite
lugubrious|a|অতিরিক্ত বিষণ্ন|mournful
cloister|v|নিভৃতে আলাদা রাখা|seclude
pugnacious|a|মারমুখী|quarrelsome
transgression|n|নিয়ম ভাঙা|violation
engulf|v|পুরো গ্রাস করা|swallow up
wanton|a|অকারণ ও বেপরোয়া|reckless
peevish|a|সহজে বিরক্ত হয়|irritable
petulant|a|বাচ্চাদের মতো খিটখিটে|sulky
epigram|n|বুদ্ধিদীপ্ত ছোট উক্তি|witty saying
infraction|n|নিয়ম লঙ্ঘন|violation
animate|v|প্রাণবন্ত করা|enliven
soporific|a|ঘুম পাড়ানো|sleep-inducing
pungent|a|তীব্র ঝাঁঝালো|sharp
raze|v|পুরো ভেঙে ফেলা|demolish
docile|a|শান্ত ও বাধ্য|obedient
creed|n|বিশ্বাসের মূলনীতি|belief system
immaculate|a|দাগহীন, একদম পরিষ্কার|spotless
turbulence|n|উত্তাল অবস্থা|disorder
turbulent|a|উত্তাল|stormy
turmoil|n|চরম অস্থিরতা|confusion
improbable|a|হওয়ার সম্ভাবনা কম|unlikely
subsume|v|বড় দলের ভেতরে ধরা|include
anonymity|n|নাম গোপন থাকা|being unnamed
foreboding|n|খারাপ কিছু হবে এমন অনুভূতি|bad feeling
perseverance|n|লেগে থাকার গুণ|persistence
persevere|v|হাল না ছাড়া|persist
halcyon|a|শান্তি আর সুখের (দিন)|peaceful
resound|v|প্রতিধ্বনিত হওয়া|echo
baffle|v|হতবুদ্ধি করা|puzzle
bleak|a|নিরানন্দ, আশাহীন|gloomy
withstand|v|সহ্য করে টিকে থাকা|resist
toil|v|কঠোর পরিশ্রম করা|labor
virulent|a|মারাত্মক বিষাক্ত|extremely harmful
cornucopia|n|প্রাচুর্য|abundance
purge|v|অবাঞ্ছিত কিছু সরিয়ে ফেলা|get rid of
negate|v|অকার্যকর করা|cancel
sedative|n|শান্ত করার ওষুধ|calming drug
antidote|n|বিষের প্রতিষেধক|remedy
relapse|v|আবার খারাপ অবস্থায় ফেরা|slip back
pliant|a|নমনীয়|flexible
stray|v|পথ থেকে সরে যাওয়া|wander
futility|n|নিষ্ফলতা|uselessness
adulteration|n|ভেজাল মেশানো|making impure
adulterate|v|ভেজাল মেশানো|contaminate
overhaul|v|আগাগোড়া ঠিক করা|renovate
acclaim|n|ব্যাপক প্রশংসা|praise
equilibrium|n|ভারসাম্য|balance
undercut|v|দুর্বল করে দেওয়া|undermine
obedient|a|বাধ্য|compliant
arbitrator|n|সালিশকারী|judge
nondescript|a|বিশেষ কিছু নেই এমন|ordinary
preamble|n|ভূমিকা|introduction
ascend|v|ওপরে ওঠা|climb
peremptory|a|হুকুমের সুরে|commanding
irrevocable|a|আর ফেরানো যায় না|final
invulnerable|a|ক্ষতি করা যায় না|unable to be harmed
veritable|a|সত্যিকারের|genuine
flaunt|v|জাহির করা|show off
satirize|v|ব্যঙ্গ করা|mock
taunt|v|খোঁচা দিয়ে কথা বলা|tease
unintelligible|a|বোঝা যায় না|incomprehensible
intelligible|a|বোঝা যায় এমন|clear
necessitate|v|দরকার করে তোলা|require
prohibit|v|নিষিদ্ধ করা|forbid
inconstancy|n|স্থির না থাকা|changeableness
vilify|v|বদনাম করা|defame
momentous|a|খুব গুরুত্বপূর্ণ|significant
multifaceted|a|নানা দিক আছে এমন|many-sided
agility|n|চটপটে ভাব|nimbleness
regression|n|পিছিয়ে যাওয়া|going back
resent|v|মনে মনে ক্ষুব্ধ হওয়া|feel bitter about
vigilant|a|সদা সতর্ক|watchful
fluster|v|ঘাবড়ে দেওয়া|confuse
counterbalance|v|সমান চাপ দিয়ে ভারসাম্য আনা|offset
decimate|v|বড় অংশ ধ্বংস করা|destroy
jeer|v|বিদ্রূপ করে চিৎকার করা|mock
fidget|v|উসখুস করা|move restlessly
congregate|v|জড়ো হওয়া|gather
shirk|v|দায়িত্ব এড়ানো|avoid duty
unearth|v|খুঁজে বের করা|dig up
impart|v|জানানো; দেওয়া|give, tell
fracas|n|হইচই মারামারি|noisy fight
constrict|v|সংকুচিত করা|tighten
exigent|a|জরুরি|urgent
concise|a|সংক্ষিপ্ত ও স্পষ্ট|brief
underrate|v|কম মূল্যায়ন করা|undervalue
contravene|v|নিয়মের বিরুদ্ধে যাওয়া|violate
circumlocution|n|ঘুরিয়ে-পেঁচিয়ে বলা|roundabout speech
perturb|v|উদ্বিগ্ন করা|disturb
dampen|v|উৎসাহ কমানো|reduce
filibuster|v|লম্বা বক্তৃতায় কাজ আটকানো|obstruct
benevolence|n|দয়া|kindness
atrophy|v|ব্যবহার না হয়ে শুকিয়ে যাওয়া|waste away
quell|v|দমন করা|suppress
counterfeit|a|জাল|fake
embezzlement|n|অন্যের টাকা আত্মসাৎ|theft of funds
astringent|a|কঠোর; কষা|harsh
emollient|a|নরম বা শান্ত করে এমন|soothing
extemporize|v|প্রস্তুতি ছাড়া বলা|improvise
disputatious|a|তর্কপ্রিয়|argumentative
concur|v|একমত হওয়া|agree
infertility|n|অনুর্বরতা; বন্ধ্যাত্ব|barrenness
bask|v|আরামে উপভোগ করা|enjoy warmth
gloat|v|অন্যের ব্যর্থতায় খুশি হওয়া|be smug
hoax|n|ধোঁকা|trick
flinch|v|ভয়ে বা ব্যথায় পিছিয়ে যাওয়া|wince
forbear|v|নিজেকে বিরত রাখা|refrain
apprehensive|a|শঙ্কিত|anxious
engross|v|পুরো মন কেড়ে নেওয়া|absorb
ebullience|n|উচ্ছ্বাস|enthusiasm
introspection|n|নিজের মন নিয়ে ভাবা|self-examination
monotony|n|একঘেয়েমি|sameness
refutation|n|ভুল প্রমাণ করা যুক্তি|disproof
resilience|n|দ্রুত সামলে ওঠার ক্ষমতা|ability to recover
resilient|a|দ্রুত সামলে ওঠে এমন|quick to recover
impassioned|a|আবেগে ভরা|passionate
topple|v|উল্টে ফেলা|overthrow
obstinacy|n|জেদ|stubbornness
magnify|v|বড় করে দেখানো|enlarge
exposition|n|বিস্তারিত ব্যাখ্যা|explanation
axiom|n|স্বতঃসিদ্ধ কথা|accepted truth
axiomatic|a|স্বতঃসিদ্ধ|self-evident
expedient|a|সুবিধাজনক, নীতিসম্মত নাও হতে পারে|advantageous
expiate|v|প্রায়শ্চিত্ত করা|atone for
distraught|a|দুশ্চিন্তায় অস্থির|very upset
headstrong|a|একগুঁয়ে|stubborn
trample|v|পায়ে মাড়ানো|crush
vogue|n|হালের ফ্যাশন|fashion
lampoon|v|তীব্র ব্যঙ্গ করা|ridicule
deprivation|n|বঞ্চনা|lack
ingrained|a|গভীরে গেঁথে যাওয়া|deep-rooted
indelible|a|মোছা যায় না|permanent
preempt|v|আগেভাগে কাজ করে ঠেকানো|forestall
benefactor|n|সাহায্যকারী দাতা|donor
fervor|n|প্রবল আবেগ|passion
spendthrift|n|বেহিসাবি খরচ করে যে|wasteful spender
coax|v|আদর করে রাজি করানো|persuade gently
emissary|n|দূত|messenger
defamation|n|মানহানি|slander
suppliant|a|মিনতি করছে এমন|begging
precipitous|a|খুব খাড়া; হঠাৎ|steep
fret|v|দুশ্চিন্তা করা|worry
revere|v|গভীর শ্রদ্ধা করা|respect deeply
recourse|n|সাহায্যের উপায়|source of help
flamboyant|a|চোখধাঁধানো|showy
unwittingly|r|না জেনে|unknowingly
stingy|a|কৃপণ|miserly
divest|v|কিছু কেড়ে নেওয়া; ছেড়ে দেওয়া|strip away
sneer|v|তাচ্ছিল্যের হাসি দেওয়া|scoff
manifestation|n|স্পষ্ট প্রকাশ|sign
overtly|r|প্রকাশ্যে|openly
abeyance|n|সাময়িক স্থগিত অবস্থা|suspension
ossify|v|শক্ত হয়ে যাওয়া, আর বদলায় না|harden
infuriate|v|প্রচণ্ড রাগানো|enrage
conform|v|নিয়ম মেনে চলা|comply
afflict|v|কষ্ট দেওয়া|cause suffering to
impregnable|a|দখল করা যায় না|unconquerable
induce|v|ঘটানো; রাজি করানো|cause; persuade
impunity|n|শাস্তি থেকে রেহাই|freedom from punishment
vituperate|v|গালিগালাজ করা|abuse verbally
propitiate|v|রাগ ভাঙিয়ে খুশি করা|appease
cleave|v|চিরে ভাগ করা; লেগে থাকা|split; stick
entreat|v|মিনতি করা|beg
chivalrous|a|বীরোচিত ও ভদ্র|gallant
plaintive|a|করুণ সুরের|sorrowful
jovial|a|হাসিখুশি|cheerful
veneer|n|বাইরের পাতলা আবরণ|surface appearance
quaff|v|ঢকঢক করে পান করা|drink heartily
exorcise|v|খারাপ কিছু দূর করা|drive out
pervade|v|সবখানে ছড়িয়ে থাকা|spread through
affluent|a|ধনী|wealthy
repugnant|a|ঘৃণা জাগায় এমন|disgusting
degenerate|v|অবনতি হওয়া|decline
ominous|a|অশুভ ইঙ্গিত দেয় এমন|threatening
allegiance|n|আনুগত্য|loyalty
harmonious|a|মিলমিশের|peaceful
relent|v|নরম হওয়া|give in
descendant|n|বংশধর|offspring
conscientious|a|দায়িত্বশীল ও যত্নবান|careful
speciousness|n|ঠিক মনে হলেও আসলে ভুল হওয়া|false appeal
tractability|n|সহজে সামলানো যায় এমন গুণ|manageability
jargon|n|বিশেষ পেশার শব্দ|technical language
glacial|a|বরফশীতল; খুব ধীর|icy; slow
consequential|a|গুরুত্বপূর্ণ|important
distend|v|ফুলে ওঠা|swell
revile|v|গালি দিয়ে নিন্দা করা|criticize abusively
truce|n|যুদ্ধবিরতি|ceasefire
consolation|n|সান্ত্বনা|comfort
willful|a|ইচ্ছাকৃত; একগুঁয়ে|deliberate
prerogative|n|বিশেষ অধিকার|privilege
altruism|n|নিঃস্বার্থ পরোপকার|selflessness
sway|v|প্রভাবিত করা|influence
strident|a|কর্কশ ও জোরালো|harsh, loud
insensible|a|অনুভূতিহীন; অজ্ঞান|unaware
disillusion|v|মোহ ভাঙা|disenchant
admonish|v|সতর্ক করে বকা|warn, scold
zeal|n|প্রবল উৎসাহ|enthusiasm
permeable|a|ভেতর দিয়ে তরল যেতে পারে এমন|penetrable
anarchy|n|অরাজকতা|lawlessness
depravity|n|নৈতিক অধঃপতন|wickedness
sparse|a|বিরল, ছাড়া ছাড়া|thin
stratagem|n|ধোঁকা দেওয়ার কৌশল|clever plan
epithet|n|বিশেষণমূলক নাম বা গালি|descriptive name
illicit|a|বেআইনি|illegal
despicable|a|ঘৃণ্য|vile
muffle|v|শব্দ চাপা দেওয়া|deaden
steadfast|a|অটল|loyal, firm
barren|a|অনুর্বর|infertile
consummate|a|পরম দক্ষ, নিখুঁত|perfect
levity|n|গম্ভীর সময়ে হালকা ভাব|lightness
audacity|n|দুঃসাহস|boldness
luxuriant|a|ঘন ও প্রাচুর্যময়|lush
babble|v|অস্পষ্ট বকবক করা|chatter
demote|v|নিচের পদে নামানো|downgrade
indulgence|n|প্রশ্রয়; বিলাস|leniency; luxury
burlesque|n|ব্যঙ্গাত্মক নকল|parody
repose|n|বিশ্রাম|rest
provisional|a|সাময়িক|temporary`;
