// প্রতি লাইন: word|part of speech|English meaning|বাংলা অর্থ|example (*word* = ফাঁকা হবে)|মনে রাখার কৌশল
// same = Sentence Equivalence-এ যেগুলো জোড়া হতে পারে
const GROUPS = [
{ id:"talk", bn:"স্বল্পভাষী আর বাচাল", same:["laconic terse succinct pithy","taciturn reticent","loquacious garrulous voluble","verbose prolix"], w:`
laconic|adj|using very few words|অল্প কথায় প্রকাশ করে এমন|Her *laconic* reply, a single "no," ended the interview.|Laconia (Sparta)-র লোকেরা এক শব্দে উত্তর দিত
terse|adj|brief and to the point, often abrupt|খুব সংক্ষিপ্ত, শুনতে একটু রুক্ষ লাগে|The editor sent back a *terse* note: "Rewrite this."|terse = tense মুডে short কথা
succinct|adj|expressed clearly in few words|অল্প কথায় কিন্তু পরিষ্কার করে বলা (প্রশংসা অর্থে)|A *succinct* abstract tells readers everything they need in five lines.|ভালো abstract সবসময় succinct
pithy|adj|short but full of meaning|ছোট কথা, কিন্তু ভেতরে গভীর মানে|Proverbs survive because they are *pithy* and easy to remember.|pith = ফলের ভেতরের শাঁস, মানে আসল সার
taciturn|adj|habitually silent; saying little|স্বভাবেই চুপচাপ, কথা বলতে চায় না|The *taciturn* farmer nodded but offered no opinion.|tacit (না বলা) থেকে taciturn
reticent|adj|unwilling to reveal thoughts or feelings|নিজের কথা খুলে বলতে চায় না, চেপে রাখে|He was *reticent* about his past and changed the subject whenever it came up.|reluctant to talk = reticent
loquacious|adj|very talkative|অনেক কথা বলে|The *loquacious* guide talked through the whole three-hour bus ride.|loqu = কথা বলা (eloquent, colloquial)
garrulous|adj|talking too much, especially about trivial things|তুচ্ছ বিষয় নিয়ে অনর্গল কথা বলে|Our *garrulous* neighbor kept us at the gate for an hour with gossip.|loquacious-এর চেয়ে বেশি negative
voluble|adj|speaking fast, fluently and at length|একটানা, দ্রুত কথা বলে যায়|Normally shy, she became *voluble* when the topic turned to cricket.|volume বেশি, কথাও বেশি
verbose|adj|using more words than needed|প্রয়োজনের চেয়ে বেশি শব্দ ব্যবহার করে|The *verbose* contract took ten pages to say what one page could.|verb = শব্দ, verbose = শব্দে ভরা
prolix|adj|tediously long and wordy|এত লম্বা লেখা যে পড়তে ক্লান্তি লাগে|Critics called the 900-page memoir *prolix* and badly in need of an editor.|pro + liquid: কথা বয়েই চলেছে
eloquent|adj|fluent and persuasive in speech|সুন্দর করে, মন ছুঁয়ে কথা বলতে পারে|Her *eloquent* appeal moved even the skeptics to donate.|loqu = কথা, e = বাইরে: কথা সুন্দরভাবে বের হয়` },
{ id:"praise", bn:"প্রশংসা আর তোষামোদ", same:["laud extol","adulation veneration","obsequious sycophantic","commend laud"], w:`
laud|verb|to praise highly|খুব প্রশংসা করা|Reviewers *laud* the novel for its honest portrait of village life.|applaud-এর ভেতরে laud আছে
extol|verb|to praise enthusiastically|উচ্ছ্বসিত হয়ে গুণগান করা|Advertisements *extol* the benefits of a cream that does almost nothing.|ex-toll: ঘণ্টা বাজিয়ে প্রশংসা
commend|verb|to praise formally; to recommend|আনুষ্ঠানিকভাবে প্রশংসা করা|The board voted to *commend* the nurses for their work during the outbreak.|recommend করি যাকে ভালো মনে করি
accolade|noun|an award or expression of praise|সম্মান, পুরস্কার বা বড় প্রশংসা|Winning the prize was the highest *accolade* of her career.|a-collar: গলায় মেডেল পরানো
adulation|noun|excessive admiration|অতিরিক্ত ভক্তি, অন্ধ প্রশংসা|The singer grew tired of the constant *adulation* of his fans.|adult fan-রাও পাগলের মতো ভক্ত
veneration|noun|deep respect, almost worship|গভীর শ্রদ্ধা, প্রায় ভক্তির মতো|The poet is held in *veneration* across the country.|venerable = শ্রদ্ধেয়
eulogy|noun|a speech praising someone who has died|মৃত মানুষের স্মরণে প্রশংসার বক্তৃতা|Her brother gave a moving *eulogy* at the funeral.|eu = ভালো, logy = কথা
panegyric|noun|an elaborate speech or text of praise|কারও প্রশংসায় ভরা জমকালো বক্তৃতা বা লেখা|The biography reads less like history than like a *panegyric* to the general.|প্রশংসার পুরো একটা প্যাকেজ
obsequious|adj|excessively eager to please or obey|অতিরিক্ত বিনয় দেখিয়ে তোষামোদ করে|The *obsequious* waiter bowed after every sentence.|obey থেকে ভাবুন, মাত্রা ছাড়িয়ে obey
sycophantic|adj|flattering powerful people for gain|লাভের আশায় ক্ষমতাবানের তোষামোদ করে|The dictator was surrounded by *sycophantic* ministers who never disagreed.|sick-o-fan: অসুস্থ রকমের fan
ingratiate|verb|to try to win favor by pleasing someone|খুশি করে কারও সুনজরে আসার চেষ্টা করা|He tried to *ingratiate* himself with the new boss by bringing her coffee.|in + gratia (favor): favor-এর ভেতরে ঢোকা
fawning|adj|displaying exaggerated flattery|অতিরিক্ত তোষামোদপূর্ণ|The magazine published a *fawning* profile that ignored the scandal.|fawn = হরিণছানার মতো পায়ে পায়ে ঘোরা` },
{ id:"criticize", bn:"সমালোচনা আর তিরস্কার", same:["censure rebuke reprimand reproach","castigate excoriate lambaste","disparage denigrate belittle","diatribe harangue tirade"], w:`
censure|verb|to criticize formally and severely|আনুষ্ঠানিকভাবে কড়া নিন্দা করা|The senate voted to *censure* the member for lying under oath.|censor কাটে, censure বকে
rebuke|verb|to criticize sharply|সরাসরি ধমক দেওয়া|The judge had to *rebuke* the lawyer for interrupting the witness.|re-boo-k: বারবার boo করা
reprimand|verb|to scold officially|অফিসিয়ালভাবে তিরস্কার করা|The school decided to *reprimand* the students rather than expel them.|demand করে ভুল ঠিক করতে বলা
reproach|verb|to express disapproval or disappointment|অভিমান বা হতাশা নিয়ে দোষ দেওয়া|You need not *reproach* yourself for a mistake anyone could make.|ভুলের কথা নিয়ে আবার approach করা
castigate|verb|to criticize or punish severely|খুব কঠোরভাবে তিরস্কার করা|Newspapers *castigate* officials who waste public money.|cast out করার মতো বকা
excoriate|verb|to criticize extremely harshly|অত্যন্ত কঠোর ভাষায় সমালোচনা করা|Critics were quick to *excoriate* the film as lazy and offensive.|মূল অর্থ চামড়া ছাড়ানো
lambaste|verb|to attack verbally; criticize severely|তীব্রভাবে সমালোচনা করা|Economists continued to *lambaste* the plan as reckless.|lamb-কে beat করার মতো ধোলাই
disparage|verb|to speak of as unimportant or bad|ছোট করে কথা বলা, হেয় করা|Do not *disparage* a method simply because it is old.|dis + par: সমান মর্যাদা থেকে নামানো
denigrate|verb|to unfairly attack the reputation of|অন্যায়ভাবে বদনাম করা|He would *denigrate* rivals instead of defending his own record.|নাম কালো করা
belittle|verb|to make someone seem unimportant|কাউকে তুচ্ছ করে দেখানো|Good teachers never *belittle* a sincere question.|be + little: ছোট বানানো
diatribe|noun|a bitter verbal attack|রাগে ভরা লম্বা আক্রমণাত্মক বক্তব্য|His speech began as a policy review and ended as a *diatribe* against the press.|die + tribe: পুরো গোষ্ঠীকে গালি
harangue|noun|a long, aggressive lecture|লম্বা, উচ্চস্বরে তিরস্কারমূলক বক্তৃতা|The players sat silently through the coach's twenty-minute *harangue*.|her anger লম্বা হয়ে harangue` },
{ id:"support", bn:"সমর্থন করা", same:["bolster buttress fortify","corroborate substantiate validate","champion advocate espouse"], w:`
bolster|verb|to support or strengthen|জোর বাড়ানো, support দেওয়া|New fossil evidence helped *bolster* the theory.|bolster = কোলবালিশ, ঠেকনা দেয়
buttress|verb|to reinforce or support|সমর্থন দিয়ে মজবুত করা|She used census data to *buttress* her argument.|দেয়াল ঠেকিয়ে রাখার থামকে buttress বলে
fortify|verb|to strengthen|আরও শক্তিশালী করা|Villagers worked all night to *fortify* the embankment before the flood.|fort = দুর্গ
corroborate|verb|to confirm with evidence|আলাদা প্রমাণ দিয়ে সত্যতা নিশ্চিত করা|Two witnesses were able to *corroborate* her account.|co + robust: একসাথে মিলে শক্ত করা
substantiate|verb|to provide evidence for|প্রমাণ দিয়ে দাবি দাঁড় করানো|The company could not *substantiate* its claim that the drink cures colds.|substance মানে ভেতরে সারবস্তু থাকা
validate|verb|to prove or confirm as sound|ঠিক আছে বলে প্রমাণ বা অনুমোদন করা|Independent labs must *validate* the test before it is used in hospitals.|valid বানানো
champion|verb|to fight for a cause|কোনো কিছুর পক্ষে জোরালোভাবে লড়া|She continued to *champion* girls' education long after retiring.|verb হিসেবে GRE-তে বেশি আসে
advocate|verb|to publicly recommend or support|প্রকাশ্যে কোনো কিছুর পক্ষে কথা বলা|Many doctors *advocate* walking for thirty minutes a day.|advocate মানে উকিল, পক্ষে কথা বলে
espouse|verb|to adopt or support a belief|কোনো মতবাদ গ্রহণ করে সমর্থন করা|Politicians often *espouse* ideals they do not practice.|spouse: মতবাদকে বিয়ে করে ফেলা
underscore|verb|to emphasize|গুরুত্ব দিয়ে তুলে ধরা|The accident served to *underscore* the need for better road signs.|নিচে দাগ দেওয়া = জোর দেওয়া
sanction|verb|to officially approve; also, to penalize|অনুমোদন দেওয়া; আবার শাস্তিও (context দেখুন)|The council refused to *sanction* construction on the wetland.|দুই উল্টো অর্থ, GRE-তে প্রায়ই আসে
endorse|verb|to publicly approve|প্রকাশ্যে সমর্থন জানানো|The union decided not to *endorse* either candidate.|তারকারা product endorse করে` },
{ id:"weaken", bn:"দুর্বল করা আর কমানো", same:["mitigate alleviate assuage","undermine subvert","enervate debilitate","wane abate subside"], w:`
mitigate|verb|to make less severe|ক্ষতি বা তীব্রতা কমানো|Planting mangroves can *mitigate* the damage caused by cyclones.|climate change mitigation মনে করুন
alleviate|verb|to make suffering easier to bear|কষ্ট হালকা করা|The medicine will *alleviate* the pain but not cure the disease.|levi = হালকা (levity)
assuage|verb|to ease an unpleasant feeling|মনের ভয়, রাগ বা অপরাধবোধ শান্ত করা|Nothing the pilot said could *assuage* the passengers' fear.|as-suave: নরম কথায় শান্ত করা
undermine|verb|to weaken gradually or secretly|ভেতরে ভেতরে দুর্বল করে দেওয়া|Constant exceptions *undermine* any rule.|নিচ থেকে mine খুঁড়লে ঘর ধসে
subvert|verb|to overthrow or corrupt from within|ভেতর থেকে ব্যবস্থা উল্টে দেওয়া|The rebels hoped to *subvert* the government without open war.|sub = নিচে, vert = ঘোরানো
enervate|verb|to drain of energy|শক্তি কমিয়ে নিস্তেজ করা|The April heat can *enervate* even healthy workers.|সাবধান! energize-এর উল্টো
debilitate|verb|to make very weak|খুব দুর্বল করে ফেলা|A long fever can *debilitate* a patient for weeks.|ability কেড়ে নেওয়া
attenuate|verb|to reduce in force or thickness|তীব্রতা কমানো, পাতলা করা|Thick walls *attenuate* the noise from the highway.|attenuated vaccine = দুর্বল করা জীবাণু
wane|verb|to decrease gradually|আস্তে আস্তে কমে যাওয়া|Public interest began to *wane* once the trial ended.|চাঁদ wax করে (বাড়ে), wane করে (কমে)
abate|verb|to become less intense|তীব্রতা কমে আসা|The ferry waited for the storm to *abate* before leaving.|a-beat: ঝড়ের beat কমছে
subside|verb|to sink or become calmer|ধীরে ধীরে কমে শান্ত হওয়া|Relief teams entered the area after the floodwater began to *subside*.|sub = নিচে, side = বসা
impede|verb|to slow down or block|বাধা দেওয়া, গতি কমানো|Heavy mud continued to *impede* the rescue.|ped = পা, পা আটকে দেওয়া` },
{ id:"stubborn", bn:"জেদি আর নমনীয়", same:["obdurate intransigent obstinate","recalcitrant refractory","tractable compliant amenable","dogmatic doctrinaire"], w:`
obstinate|adj|stubbornly refusing to change|একগুঁয়ে, কথা শুনবে না|The *obstinate* child refused to put on his shoes.|obstacle-এর মতো দাঁড়িয়ে থাকে
obdurate|adj|stubborn and hard-hearted|অনড়, কোনো আবেদনেই মন গলে না|Despite the family's pleas, the landlord remained *obdurate*.|dur = শক্ত (durable)
intransigent|adj|refusing to compromise|কোনোভাবেই আপস করতে রাজি না|Talks collapsed because both sides were *intransigent*.|in + transit: নিজের জায়গা থেকে নড়ে না
recalcitrant|adj|resisting authority or control|অবাধ্য, নিয়ম মানতে চায় না|The coach benched the *recalcitrant* player for skipping practice.|calc = গোড়ালি, অবাধ্য ঘোড়ার মতো
refractory|adj|hard to manage; resistant to treatment|নিয়ন্ত্রণ করা কঠিন; চিকিৎসায় সাড়া দেয় না|Doctors tried a new drug for the *refractory* infection.|treatment-কে refract করে ফিরিয়ে দেয়
dogmatic|adj|asserting opinions as if beyond question|নিজের মতকেই একমাত্র সত্য ভাবে|A *dogmatic* teacher discourages debate.|dogma = প্রশ্ন করা যাবে না এমন বিশ্বাস
doctrinaire|adj|applying theory without regard to practice|বাস্তবতা না দেখে শুধু তত্ত্ব আঁকড়ে থাকে|His *doctrinaire* economics ignored how real markets behave.|doctrine-এর অন্ধ ভক্ত
tractable|adj|easily managed or solved|সহজে সামলানো বা সমাধান করা যায়|Broken into parts, the problem became *tractable*.|tractor দিয়ে টেনে নেওয়া যায়
compliant|adj|willing to obey|কথা মেনে চলে|The factory became fully *compliant* with the new safety rules.|comply থেকে
amenable|adj|open to suggestion; agreeable|রাজি করানো যায়, প্রস্তাবে খোলা মন|The manager was *amenable* to changing the schedule.|"আমেন" বলে রাজি হয়
malleable|adj|easily shaped or influenced|সহজে গড়া বা প্রভাবিত করা যায়|Young minds are *malleable*, so early teachers matter.|mallet (হাতুড়ি) দিয়ে পিটিয়ে আকার দেওয়া যায়
tenacious|adj|holding firmly; persistent|হাল ছাড়ে না, লেগে থাকে (positive)|The *tenacious* reporter followed the story for six years.|ten = ধরে রাখা (retain)` },
{ id:"change", bn:"অস্থায়ী আর স্থায়ী", same:["capricious fickle mercurial","ephemeral transient evanescent fleeting","perennial enduring","sporadic intermittent"], w:`
capricious|adj|changing suddenly without reason|খামখেয়ালি, হঠাৎ হঠাৎ বদলায়|Farmers suffer when the monsoon turns *capricious*.|Capricorn ছাগলের মতো হঠাৎ লাফ
fickle|adj|changing loyalty or opinion often|মন ঘন ঘন বদলায়, ভরসা করা যায় না|*Fickle* fans abandoned the team after two losses.|flicker-এর মতো একবার জ্বলে একবার নেভে
mercurial|adj|with rapidly changing moods|mood খুব দ্রুত বদলায়|Working for the *mercurial* director meant expecting praise and fury in one hour.|mercury (পারদ) যেমন গড়ায়
volatile|adj|likely to change rapidly, often for the worse|অস্থির, যেকোনো সময় হঠাৎ বদলে যেতে পারে|Oil prices remain *volatile* while the conflict continues.|volatile liquid উবে যায়
ephemeral|adj|lasting a very short time|খুব অল্প সময় থাকে|Fame on social media is often *ephemeral*.|hemera = দিন, মানে এক দিনের জিনিস
transient|adj|passing quickly; temporary|সাময়িক, আসে আর চলে যায়|The side effects are *transient* and disappear within a day.|transit-এ থাকা যাত্রী
evanescent|adj|quickly fading from sight or memory|দ্রুত মিলিয়ে যায় এমন|The rainbow was *evanescent*, gone before we found a camera.|vanish-এর ভাই
perennial|adj|lasting or recurring year after year|বছরের পর বছর ধরে চলছে|Traffic is a *perennial* complaint in Dhaka.|annual = বছর, per = ধরে
enduring|adj|lasting for a long time|দীর্ঘস্থায়ী, টিকে থাকা|The poem's *enduring* appeal lies in its simplicity.|endure = টিকে থাকা
sporadic|adj|happening at irregular intervals|মাঝে মাঝে, নিয়ম ছাড়া ঘটে|After weeks of heavy fighting there was only *sporadic* gunfire.|spore-এর মতো এদিক ওদিক ছড়ানো
intermittent|adj|stopping and starting|থেমে থেমে চলে|*Intermittent* power cuts made online classes difficult.|inter = মাঝখানে, বিরতি দিয়ে
stagnant|adj|not moving or developing|স্থির, কোনো অগ্রগতি নেই|Wages stayed *stagnant* while prices rose.|বদ্ধ ডোবার পানি` },
{ id:"clear", bn:"স্পষ্ট আর অস্পষ্ট", same:["lucid pellucid perspicuous","opaque obscure abstruse","ambiguous equivocal","esoteric arcane recondite"], w:`
lucid|adj|clear and easy to understand|একদম পরিষ্কার, সহজে বোঝা যায়|Her *lucid* explanation made calculus seem easy.|luc = আলো
pellucid|adj|transparently clear|কাচের মতো স্বচ্ছ, স্পষ্ট|He writes *pellucid* prose that never needs a second reading.|per + lucid: পুরোপুরি lucid
opaque|adj|hard to understand; not transparent|অস্বচ্ছ, বোঝা যায় না|The *opaque* fee structure confused every customer.|আলো যায় না, অর্থও না
obscure|adj|unclear or little known|অস্পষ্ট বা প্রায় অচেনা|The quotation came from an *obscure* seventeenth-century diary.|obscure = অন্ধকারে ঢাকা
abstruse|adj|difficult to understand|এত জটিল যে বোঝা কঠিন|Few outside the field can follow his *abstruse* papers.|abstract + obtuse
esoteric|adj|understood by only a small group|শুধু অল্প কিছু বিশেষজ্ঞ বোঝে|The journal covers *esoteric* topics such as medieval tax seals.|eso = ভেতরের (insider)
arcane|adj|mysterious; known to few|রহস্যময়, সাধারণ মানুষের অজানা|The office still follows *arcane* rules nobody can explain.|arcana = গোপন জিনিস
recondite|adj|dealing with very obscure knowledge|খুব দুর্বোধ্য, গভীর জ্ঞানের বিষয়|The lecture on *recondite* grammar emptied the hall.|recon করে খুঁজে বের করতে হয়
ambiguous|adj|having more than one possible meaning|একাধিক মানে হতে পারে|The *ambiguous* wording of the law led to years of lawsuits.|ambi = দুই দিক
equivocal|adj|deliberately unclear; uncertain|ইচ্ছা করে অস্পষ্ট, দুই রকম অর্থ হয়|The study produced *equivocal* results, so no one changed policy.|equi + voc: দুই দিকে সমান কথা
elucidate|verb|to make clear; explain|বুঝিয়ে পরিষ্কার করা|The footnotes *elucidate* the poem's local references.|luc = আলো ফেলা
obfuscate|verb|to deliberately make unclear|ইচ্ছা করে অস্পষ্ট বা জটিল করা|Officials used jargon to *obfuscate* the real cost.|confuse-এর বড় ভাই` },
{ id:"careful", bn:"সতর্ক আর অসতর্ক", same:["meticulous scrupulous punctilious","circumspect prudent wary","fastidious finicky","rash impetuous"], w:`
meticulous|adj|very careful about details|খুঁটিনাটি সব ঠিক রাখে|A *meticulous* record of every sample saved the project.|গোছানো lab notebook ভাবুন
scrupulous|adj|very careful and morally honest|সৎ আর নিখুঁতভাবে যত্নশীল|She was *scrupulous* about crediting other people's ideas.|unscrupulous = নীতিহীন
punctilious|adj|strictly attentive to rules or etiquette|নিয়ম আর আদবকায়দায় খুব কঠোর|The *punctilious* host seated each guest by rank.|punctual আর নিয়মের পোকা
fastidious|adj|very hard to please; concerned with neatness|খুঁতখুঁতে, সহজে পছন্দ হয় না|He was so *fastidious* that a wrinkled tablecloth ruined his dinner.|fast food খাবেই না এমন খুঁতখুঁতে
finicky|adj|fussy; hard to please|অতিরিক্ত বাছবিচার করে|Cats are famously *finicky* eaters.|picky + fine
circumspect|adj|cautious; considering all risks|সব দিক ভেবে সাবধানে এগোয়|Banks became more *circumspect* about lending after the crisis.|circum = চারদিক, spect = দেখা
prudent|adj|acting with care for the future|বিচক্ষণ, ভবিষ্যৎ ভেবে চলে|It is *prudent* to keep three months of savings.|provident-এর আত্মীয়
wary|adj|cautious about possible danger|সতর্ক, সহজে ভরসা করে না|Investors are *wary* of companies that hide their losses.|beware থেকে wary
rash|adj|acting without careful thought|না ভেবে তাড়াহুড়ো করে করা|Quitting without another offer was a *rash* decision.|rush করে নেওয়া সিদ্ধান্ত
impetuous|adj|acting quickly without thinking|আবেগের বশে হঠাৎ কাজ করে|His *impetuous* proposal came three days after they met.|impulse থেকে ভাবুন
reckless|adj|not caring about danger|বেপরোয়া, পরিণতির পরোয়া নেই|*Reckless* driving kills thousands on our highways each year.|wreck হলেও less চিন্তা
negligent|adj|failing to take proper care|দায়িত্বে অবহেলা করে|The court found the hospital *negligent* for losing the test results.|neglect থেকে` },
{ id:"honest", bn:"সততা আর প্রতারণা", same:["candid forthright frank","mendacious duplicitous deceitful","specious spurious","ingenuous guileless artless"], w:`
candid|adj|honest and straightforward|মন খুলে সত্যি কথা বলে|In a *candid* interview, the minister admitted the plan had failed.|candid photo = সাজানো নয়
forthright|adj|direct and outspoken|সরাসরি আর সৎভাবে বলে|Her *forthright* answer surprised people used to excuses.|forth + right: সোজা সামনে
mendacious|adj|lying; untruthful|মিথ্যাবাদী|The *mendacious* witness changed his story three times.|mend: সত্যকে "মেরামত" করে বলে
duplicitous|adj|deceitful; two-faced|কথায় এক, কাজে আরেক; প্রতারক|The *duplicitous* agent was selling information to both sides.|duplicate = দুটো মুখ
disingenuous|adj|pretending to be sincere or unaware|জেনেও না জানার ভান করে|It is *disingenuous* to call the cuts a "gift" to workers.|genuine নয়
ingenuous|adj|innocent and trusting|সরলমনা, ছলচাতুরী বোঝে না|The *ingenuous* tourist handed his passport to a stranger.|ingenious (চালাক) নয়, সাবধান!
guileless|adj|without deception|মনে কোনো কুটিলতা নেই|Her *guileless* smile convinced everyone she meant no harm.|guile = চাতুরী, less = নেই
specious|adj|seeming true but actually false|শুনতে ঠিক লাগে, আসলে ভুল|The ad relies on the *specious* argument that natural means safe.|suspicious যুক্তি
spurious|adj|false; not genuine|ভুয়া, ভিত্তিহীন|The link between ice cream and drowning is *spurious*; summer causes both.|statistics-এর spurious correlation
fallacious|adj|based on a mistaken belief|ভুল যুক্তির ওপর দাঁড়ানো|It is *fallacious* to assume that what is popular is right.|fallacy থেকে
fabricate|verb|to invent in order to deceive|বানিয়ে বলা, জাল করা|The researcher was fired after he admitted he would *fabricate* data.|fabric-এর মতো গল্প বোনা
veracity|noun|truthfulness; accuracy|সত্যতা|Historians doubt the *veracity* of the king's own diary.|verify, very: ver = সত্য` },
{ id:"mood", bn:"রাগ, দুঃখ আর আনন্দ", same:["irascible choleric cantankerous","morose sullen","melancholy despondent dejected","ebullient exuberant","sanguine optimistic"], w:`
irascible|adj|easily angered|অল্পতেই রেগে যায়|Students avoided the *irascible* professor before his morning tea.|ire = রাগ
cantankerous|adj|bad-tempered and argumentative|খিটখিটে, ঝগড়াটে|The *cantankerous* old man complained about every guest.|can't + anchor: শান্ত থাকতে পারে না
belligerent|adj|hostile; ready to fight|আক্রমণাত্মক, ঝগড়া করতে প্রস্তুত|A *belligerent* customer began shouting at the cashier.|bell = যুদ্ধ (rebel)
morose|adj|gloomy and ill-tempered|বিষণ্ন আর গম্ভীর|He grew *morose* after losing his job and spoke to no one.|more rose নেই, শুধু মন খারাপ
sullen|adj|silently bad-tempered|অসন্তুষ্ট হয়ে চুপ করে থাকে|The *sullen* teenager answered every question with a shrug.|sulk করে বসে থাকা
despondent|adj|having lost all hope|একেবারে আশা হারিয়ে ফেলেছে|After the third rejection she felt *despondent*.|despair থেকে
melancholy|adj|deeply and thoughtfully sad|গভীর বিষণ্ন|The song's *melancholy* tune reminded him of home.|বৃষ্টির দিনের পুরোনো গান
ebullient|adj|bubbling with enthusiasm|আনন্দ আর উৎসাহে ভরপুর|The *ebullient* crowd sang long after the final whistle.|boil: আনন্দে ফুটছে
exuberant|adj|full of energy and joy|প্রাণবন্ত, উচ্ছ্বাসে ভরা|*Exuberant* children ran through the first rain of the season.|extra + bubbly
sanguine|adj|optimistic, especially in difficulty|কঠিন সময়েও আশাবাদী|Analysts are less *sanguine* about growth than the government is.|sang = গান, খুশিমনে আশা
placid|adj|calm and peaceful|শান্ত, নিস্তরঙ্গ|The *placid* lake showed no sign of last night's storm.|place শান্ত
apathetic|adj|showing no interest or feeling|কিছুতেই আগ্রহ নেই, উদাসীন|*Apathetic* voters stayed home on election day.|a = নেই, path = অনুভূতি` },
{ id:"energy", bn:"অলস আর পরিশ্রমী", same:["lethargic listless torpid","indolent slothful","diligent assiduous industrious","ardent fervent zealous"], w:`
lethargic|adj|lacking energy|ঝিমানো, শরীরে শক্তি নেই|A heavy lunch left the whole class *lethargic*.|lethargy: বিয়েবাড়ির খাওয়ার পর
listless|adj|lacking energy or interest|নিস্তেজ, কোনো কিছুতে মন নেই|The fever left him *listless* and pale.|কোনো to-do list নেই
torpid|adj|inactive; sluggish|নিশ্চল, প্রায় অসাড়|Bears become *torpid* during the winter months.|torpedo-র উল্টো, নড়েই না
indolent|adj|habitually lazy|স্বভাবে অলস|The *indolent* clerk let the files pile up for months.|in-dole: কাজ না করে ভাতা খায়
diligent|adj|hard-working and careful|মন দিয়ে পরিশ্রম করে|*Diligent* practice matters more than talent.|নিয়মিত পড়া ছাত্র
assiduous|adj|showing constant, careful effort|লেগে থেকে যত্ন নিয়ে কাজ করে|Through *assiduous* study she learned the language in a year.|as-sit: বসেই আছে টেবিলে
industrious|adj|hard-working|পরিশ্রমী, কর্মঠ|*Industrious* ants carried the crumbs away within minutes.|industrial নয়, সাবধান!
ardent|adj|very enthusiastic or passionate|প্রবল আগ্রহী, উৎসাহে ভরা|An *ardent* supporter of the club, he never missed a match.|ard = আগুন (arson)
fervent|adj|having passionate intensity|তীব্র আবেগ নিয়ে|It is my *fervent* hope that the schools reopen soon.|fever-এর মতো গরম আবেগ
zealous|adj|showing great, sometimes excessive, energy|অতি উৎসাহী|*Zealous* inspectors fined shops for the smallest errors.|zeal = প্রবল উদ্যম
galvanize|verb|to shock or excite into action|হঠাৎ উদ্দীপনা দিয়ে কাজে নামানো|The photograph helped *galvanize* the public to demand reform.|Galvani-র বৈদ্যুতিক শক
languish|verb|to remain neglected or grow weak|অবহেলায় দুর্বল হয়ে পড়ে থাকা|Thousands of cases *languish* in the courts for decades.|languid = নিস্তেজ` },
{ id:"money", bn:"মিতব্যয় আর অপচয়", same:["frugal thrifty","parsimonious miserly","profligate prodigal","opulent lavish sumptuous","destitute indigent impecunious"], w:`
frugal|adj|careful with money|হিসেবি, অপচয় করে না (positive)|*Frugal* habits let them buy a house by thirty.|নিজের রান্না, নিজের বাজার
parsimonious|adj|extremely unwilling to spend|অতিরিক্ত কৃপণ (negative)|The *parsimonious* owner refused to fix the broken fan.|parse করে প্রতিটা টাকা গোনে
miserly|adj|hoarding money; stingy|কৃপণ|His *miserly* employer paid for overtime with a cup of tea.|miser থেকে miserable জীবন
profligate|adj|recklessly wasteful|বেহিসেবি খরচ করে|*Profligate* spending emptied the city's budget by June.|profit উড়িয়ে late
prodigal|adj|wastefully extravagant|অপচয় করে সম্পদ শেষ করে ফেলে|The *prodigal* heir spent his inheritance in two years.|prodigy (প্রতিভা) নয়, সাবধান!
opulent|adj|rich and luxurious|জাঁকজমকপূর্ণ, বিলাসবহুল|The *opulent* palace had gold on every ceiling.|opal পাথরে সাজানো
lavish|adj|generous or extravagant|প্রচুর, উদারভাবে দেওয়া|They held a *lavish* wedding for two thousand guests.|বাংলাদেশি বিয়ে = lavish
destitute|adj|without money, food or shelter|একদম নিঃস্ব|River erosion left whole families *destitute*.|নদীভাঙনে সব হারানো মানুষ
indigent|adj|very poor|খুব গরিব, অভাবী|The clinic treats *indigent* patients free of charge.|in-dig-ent: খুঁড়ে খেতে হয়। indigenous নয়!
impecunious|adj|having little or no money|হাতে টাকা নেই এমন|The *impecunious* student lived on rice and lentils.|pecuniary = টাকা সংক্রান্ত, im = নেই
austere|adj|severely simple; strict|খুব সাদামাটা, কোনো বিলাসিতা নেই|The monks led an *austere* life with one meal a day.|austerity = সরকারের খরচ কমানো
munificent|adj|very generous|অত্যন্ত দানশীল|A *munificent* gift from an alumnus built the new library.|money + magnificent` },
{ id:"new", bn:"নতুন, পুরোনো আর সাধারণ", same:["novel innovative unprecedented","hackneyed trite banal platitudinous","obsolete antiquated outmoded","ubiquitous pervasive"], w:`
novel|adj|new and original|একদম নতুন ধরনের|The team found a *novel* way to filter arsenic from water.|novel coronavirus = নতুন
unprecedented|adj|never having happened before|আগে কখনও হয়নি|The river rose to an *unprecedented* height that year.|un + precedent: আগের নজির নেই
hackneyed|adj|overused and unoriginal|বেশি ব্যবহারে একঘেয়ে হয়ে যাওয়া|The speech was full of *hackneyed* phrases about "bright futures."|বারবার hack করা একই লাইন
trite|adj|lacking originality; overused|বহুবার বলা, নতুনত্ব নেই|"Time heals all wounds" sounds *trite* to someone grieving.|try-ed too many times
banal|adj|boringly ordinary|একঘেয়ে, সাধারণ|Their *banal* conversation never went beyond the weather.|ban করা উচিত এমন boring
obsolete|adj|no longer used|অচল, এখন আর ব্যবহার হয় না|Smartphones made pocket cameras almost *obsolete*.|floppy disk ভাবুন
antiquated|adj|old-fashioned; outdated|পুরোনো আমলের|The court still uses an *antiquated* paper filing system.|antique থেকে
archaic|adj|very old; belonging to the past|বহু প্রাচীন|The contract was written in *archaic* language.|archaeology-র জিনিস
ubiquitous|adj|present everywhere|সবখানে আছে|Tea stalls are *ubiquitous* in Bangladesh.|মোড়ে মোড়ে চায়ের দোকান
pervasive|adj|spreading through every part|সবদিকে ছড়িয়ে গেছে (প্রায়ই negative)|Corruption was so *pervasive* that no office was free of it.|per = ভেতর দিয়ে, vade = যাওয়া
prosaic|adj|ordinary and unimaginative|সাদামাটা, কল্পনাহীন|The truth was more *prosaic* than the rumors.|prose, কবিতার মতো নয়
quotidian|adj|daily; ordinary|রোজকার, নিত্যদিনের|The painter found beauty in *quotidian* objects such as buckets and brooms.|প্রতিদিনের quota` },
{ id:"many", bn:"বেশি আর কম", same:["copious abundant profuse","paucity dearth scarcity","superfluous redundant extraneous","plethora surfeit","meager scant"], w:`
copious|adj|large in quantity|প্রচুর পরিমাণে|She took *copious* notes during every lecture.|copy করে করে অনেক
profuse|adj|pouring out in large amounts|উপচে পড়া, অঢেল|He offered *profuse* apologies for arriving late.|pro + fuse (ঢালা)
plethora|noun|an excessive amount|প্রয়োজনের চেয়েও বেশি|A *plethora* of apps promises to teach you English.|plenty-র বড় ভাই
surfeit|noun|an excess, especially too much|এত বেশি যে বিরক্তি লাগে|A *surfeit* of sweets at Eid left everyone ill.|surplus + feast
paucity|noun|a very small amount; lack|অভাব, খুব অল্প|The *paucity* of data makes any conclusion risky.|pauper = গরিব, তথ্যের গরিবি
dearth|noun|a scarcity|ঘাটতি|There is a *dearth* of trained nurses in rural areas.|dear = দামি, কারণ কম
meager|adj|too small in amount|নামমাত্র, অপর্যাপ্ত|A *meager* salary barely covered his rent.|মাসের শেষের wallet
scant|adj|barely enough|খুবই সামান্য|The report paid *scant* attention to safety.|scan করেও পাওয়া যায় না
superfluous|adj|more than is needed|বাড়তি, না থাকলেও চলে|Delete every *superfluous* word from your essay.|super + flow: উপচে পড়া
redundant|adj|needlessly repeated|একই জিনিস আবার, অপ্রয়োজনীয়|"Free gift" is *redundant*, since every gift is free.|re = আবার
extraneous|adj|irrelevant; not essential|বাইরের, মূল বিষয়ের সাথে সম্পর্ক নেই|Ignore the *extraneous* details in a word problem.|extra জিনিস
negligible|adj|too small to matter|এত কম যে হিসাবে না ধরলেও চলে|The difference between the two groups was *negligible*.|neglect করা যায়` },
{ id:"smart", bn:"বিচক্ষণ আর নির্বোধ", same:["astute shrewd perspicacious","sagacious judicious sage","obtuse dense","erudite scholarly learned","naive credulous gullible"], w:`
astute|adj|able to judge people and situations well|দ্রুত আসল ব্যাপার বুঝে ফেলে|An *astute* investor sold before the crash.|a student of মানুষ
shrewd|adj|clever and practical, often in business|বিচক্ষণ, বাস্তব হিসাব ভালো বোঝে|Her *shrewd* bargaining saved the firm millions.|পুরান ঢাকার ব্যবসায়ী
perspicacious|adj|having keen insight|সূক্ষ্ম দৃষ্টি, গভীরে দেখতে পারে|A *perspicacious* reader notices what the narrator leaves out.|per + spec: ভেতর দিয়ে দেখা
sagacious|adj|wise and showing good judgment|জ্ঞানী, পরিণত বিচারবুদ্ধি|Villagers trusted the *sagacious* elder to settle disputes.|sage = ঋষি
judicious|adj|showing good judgment|ভেবেচিন্তে, বিচক্ষণভাবে|*Judicious* use of antibiotics slows resistance.|judge-এর মতো বিচার করে
discerning|adj|showing good taste or judgment|ভালো-মন্দ আলাদা করতে পারে|*Discerning* diners will notice the fresh spices.|আসল আর নকল চেনে
erudite|adj|having great knowledge from study|অনেক পড়াশোনা করা পণ্ডিত|The *erudite* librarian could quote poets in five languages.|rude নয়, e-rude-ite: শিক্ষিত
obtuse|adj|slow to understand|সহজ কথাও বুঝতে দেরি হয়|Either he was being *obtuse*, or he pretended not to get the hint.|obtuse angle ধারালো নয়, ভোঁতা
naive|adj|lacking experience; too trusting|অভিজ্ঞতা নেই, সহজে বিশ্বাস করে|It was *naive* to expect the thief to return the phone.|নতুন শহরে প্রথম দিন
credulous|adj|too ready to believe|যা বলা হয় তাই বিশ্বাস করে|*Credulous* buyers paid for land on the moon.|cred = বিশ্বাস (credit)
incredulous|adj|unwilling to believe|বিশ্বাসই করতে পারছে না|She gave an *incredulous* laugh when told the price.|incredible জিনিস শুনে মুখের ভাব
fatuous|adj|silly and pointless|বোকামিপূর্ণ, অর্থহীন|He made a *fatuous* remark about the famine and lost the room.|fat মাথা, us হাসছি` },
{ id:"good", bn:"দয়ালু আর উপকারী", same:["benevolent altruistic magnanimous","amiable affable genial","salubrious salutary","exemplary laudable"], w:`
benevolent|adj|kind and generous|দয়ালু, অন্যের ভালো চায়|A *benevolent* landlord cancelled the rent after the flood.|bene = ভালো, vol = ইচ্ছা
altruistic|adj|caring for others without selfishness|নিঃস্বার্থ|Donating a kidney to a stranger is a truly *altruistic* act.|alter = অন্য: অন্যের জন্য
magnanimous|adj|generous, especially to a rival|বড় মনের, হারলেও জিতলেও উদার|*Magnanimous* in victory, she praised her opponent first.|magna = বড়, anim = মন
amiable|adj|friendly and pleasant|বন্ধুসুলভ, মিশুক|The *amiable* driver chatted with every passenger.|ami = বন্ধু
affable|adj|easy to talk to|সহজে কথা বলা যায়, হাসিখুশি|Despite his fame he remained *affable* and answered every letter.|laughable নয়, a-fable: গল্প করা যায়
gregarious|adj|fond of company; sociable|মিশুক, মানুষের সঙ্গ ভালোবাসে|The *gregarious* student knew everyone in the hostel.|greg = দল (congregate)
salubrious|adj|health-giving|স্বাস্থ্যের জন্য ভালো|They moved to the hills for the *salubrious* air.|salute = সুস্বাস্থ্য
salutary|adj|producing a good effect, often through difficulty|উপকারী শিক্ষা দেয়, যদিও মজার নয়|Failing the first mock test was a *salutary* lesson.|কষ্ট দিয়ে ভালো করে
exemplary|adj|serving as an excellent model|অনুকরণ করার মতো ভালো|The nurse was honored for *exemplary* service.|example হওয়ার যোগ্য
innocuous|adj|harmless|নিরীহ, কোনো ক্ষতি নেই|An *innocuous* joke somehow started a fight.|innocent-এর মতো
conducive|adj|making something likely|সহায়ক, পরিবেশ তৈরি করে|A noisy room is not *conducive* to study.|conduct করে ভালো দিকে নেয়
auspicious|adj|suggesting future success|শুভ, ভালো লক্ষণ|Winning the first match was an *auspicious* start.|suspicious-এর উল্টো অনুভূতি` },
{ id:"bad", bn:"ক্ষতিকর আর খারাপ", same:["deleterious detrimental pernicious","malevolent malicious","noxious toxic","egregious flagrant","abhor loathe detest"], w:`
deleterious|adj|harmful, often in a subtle way|ক্ষতিকর|Lack of sleep has a *deleterious* effect on memory.|delete করে দেয় স্বাস্থ্য
detrimental|adj|causing harm|ক্ষতি করে|Skipping meals is *detrimental* to concentration.|detriment = ক্ষতি
pernicious|adj|harmful in a gradual, hidden way|ধীরে ধীরে, টের না পাইয়ে সর্বনাশ করে|Rumors have a *pernicious* influence on public trust.|per-nic: একটু একটু করে ধ্বংস
noxious|adj|poisonous or very harmful|বিষাক্ত|Workers wore masks against the *noxious* fumes.|toxic-এর সাথে মিল
malevolent|adj|wishing evil on others|অন্যের অমঙ্গল চায়|The villain gave a *malevolent* grin.|mal = খারাপ, vol = ইচ্ছা
malicious|adj|intending to do harm|ইচ্ছা করে ক্ষতি করতে চায়|*Malicious* software stole thousands of passwords.|malware = malicious software
egregious|adj|outstandingly bad|খুব স্পষ্টভাবে খারাপ|It was an *egregious* error to publish patients' names.|e + greg: দল থেকে আলাদা, তবে খারাপে
heinous|adj|extremely wicked|নৃশংস, ঘৃণ্য|The country was shocked by the *heinous* crime.|crime-এর সাথেই বেশি বসে
abhor|verb|to hate intensely|ভীষণ ঘৃণা করা|Pacifists *abhor* violence of every kind.|horror-এর মতো অনুভূতি
exacerbate|verb|to make worse|খারাপ অবস্থাকে আরও খারাপ করা|Scratching will only *exacerbate* the itch.|acerbic = তেতো, আরও তেতো করা
vitiate|verb|to spoil or make less effective|গুণ বা কার্যকারিতা নষ্ট করা|A single biased question can *vitiate* an entire survey.|vice (দোষ) ঢুকিয়ে দেওয়া
nefarious|adj|wicked or criminal|অত্যন্ত অসৎ, দুষ্ট|The app was used for *nefarious* purposes such as identity theft.|দূরে থাকুন: ne-far` },
{ id:"thinking", bn:"যুক্তি, মত আর গবেষণা", same:["conjecture surmise","refute rebut","empirical observational","tenuous flimsy","cogent compelling"], w:`
conjecture|noun|an opinion based on incomplete evidence|অনুমান, পুরো প্রমাণ নেই|What happened to the lost colony remains a matter of *conjecture*.|con + project: ছুড়ে দেওয়া ধারণা
surmise|verb|to guess from limited evidence|অল্প ইঙ্গিত থেকে অনুমান করা|From the empty shelves we could *surmise* that the shop had closed.|sir, my guess is...
postulate|verb|to assume as a basis for reasoning|যুক্তির শুরুতে সত্যি ধরে নেওয়া|Some physicists *postulate* that space itself is made of tiny units.|post করা প্রস্তাব
infer|verb|to conclude from evidence|প্রমাণ দেখে সিদ্ধান্তে আসা|From the wet street, one can *infer* that it rained.|RC-তে "It can be inferred that..."
refute|verb|to prove wrong|ভুল প্রমাণ করা|The new study appears to *refute* the earlier claim.|refuse শুধু না বলে, refute প্রমাণ করে
rebut|verb|to argue against|পাল্টা যুক্তি দেওয়া|Each team has two minutes to *rebut* its opponents.|re + but: "কিন্তু..."
empirical|adj|based on observation or experiment|পর্যবেক্ষণ বা data থেকে পাওয়া|There is little *empirical* support for the diet's claims.|আপনার data analysis = empirical
cogent|adj|clear, logical and convincing|জোরালো, মানতেই হয় এমন যুক্তি|She gave a *cogent* argument for lowering fares.|co-gent: ভদ্রলোকের মতো গোছানো যুক্তি
tenuous|adj|very weak or slight|খুব দুর্বল, সুতোর মতো পাতলা|The link between the two events is *tenuous* at best.|thin থেকে tenuous
paradigm|noun|a typical model or framework of thinking|চিন্তার মূল কাঠামো বা model|Germ theory created a new *paradigm* in medicine.|paradigm shift = চিন্তার ধরনই বদল
anomaly|noun|something that departs from what is expected|স্বাভাবিকের বাইরে, ব্যতিক্রম|One warm reading in a cold month was dismissed as an *anomaly*.|a + normal: normal নয়
bias|noun|an unfair or systematic leaning|একপেশে ঝোঁক|Asking only friends introduces *bias* into a survey.|selection bias মনে করুন` },
{ id:"conflict", bn:"মীমাংসা আর বিরোধ", same:["placate appease mollify pacify","discord dissension strife","contentious disputatious","conciliatory propitiatory","incongruous incompatible"], w:`
placate|verb|to make less angry|রাগ শান্ত করা|The airline offered free meals to *placate* angry passengers.|please + calm
appease|verb|to calm by giving what is demanded|দাবি মেনে শান্ত করা|Lowering taxes did little to *appease* the protesters.|a-peace: শান্তি আনা
mollify|verb|to soften someone's anger|কথা বা কাজে মন নরম করা|A sincere apology was enough to *mollify* her.|moll = নরম (mollusk)
conciliatory|adj|intended to end anger|মিটমাট করতে চায় এমন|He adopted a *conciliatory* tone after the shouting match.|council-এ বসে মীমাংসা
discord|noun|disagreement; lack of harmony|মতের অমিল, অশান্তি|Money was the main source of *discord* in the family.|dis + chord: সুর মেলে না
contentious|adj|causing or liking argument|তর্কের বিষয়, বিতর্কিত|Water sharing remains a *contentious* issue between the two countries.|contest থেকে
polemical|adj|strongly attacking an opinion|কড়া ভাষায় কোনো মতের বিরুদ্ধে লেখা|His *polemical* essay made more enemies than converts.|poll-এর আগে গরম তর্ক
antagonize|verb|to make hostile|কাউকে নিজের বিরুদ্ধে নিয়ে যাওয়া|Try not to *antagonize* the reviewers in your reply.|anti + agony
incongruous|adj|out of place; not fitting|বেমানান|A plastic chair looked *incongruous* in the royal hall.|in + congruent: মেলে না
disparate|adj|essentially different in kind|একেবারে আলাদা ধরনের|The committee united *disparate* groups: farmers, students and bankers.|separate-এর মতো
reconcile|verb|to make compatible or friendly again|মিল করানো, খাপ খাওয়ানো|It is hard to *reconcile* the two sets of results.|re + council: আবার একসাথে
consensus|noun|general agreement|সবার একমত হওয়া|There is broad *consensus* that the climate is warming.|consent সবার` },
];
