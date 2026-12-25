// Manhattan 5 lb., ভাগ 6: Reading Comprehension আর Logic
VTOPICS.push({ id:"logic", v:1, en:"Argument Questions", bn:"ছোট যুক্তি: assumption, weaken, explain, boldface", pages:{ "5lb":"229 (Logic-Based Reading)" }, learn:[] });
T.logic = VTOPICS.at(-1); CH.logic = []; EN.logic = [];
BOOKS.find(b => b.id === "5lb").s.find(x => x[0] === 229)[4] = "logic";
addCh(String.raw`
@rc
# কোনটা লেখকের মত, কোনটা অন্যের
Passage-এ একাধিক মত থাকে। প্রতিটা মতের পাশে মনে মনে নাম লিখুন: critics, scholars, নাকি author।
= critics argue, some believe, according to X: অন্যের মত। perhaps, surprisingly, too far, in fact: লেখক নিজে কথা বলছেন।
? "Critics call the novel shapeless. The charge is unfair." What does the author think of the novel's shape?
> প্রথম বাক্য critics-এর। দ্বিতীয় বাক্যে unfair লেখকের নিজের রায়।
! Critics-এর অভিযোগ ঠিক না
~ Option-এ অন্যের মত হুবহু থাকলেও "the author believes" প্রশ্নে সেটা ভুল।
* "X claims that..." এর পরের কথাটা কি লেখক মানেন? :: এখনও জানা যায় না, পরের বাক্য দেখুন
# Tone: কতটা কড়া
GRE-র লেখকরা সাধারণত সংযত। Option-এর শব্দ passage-এর চেয়ে বেশি কড়া হলে বাদ দিন।
= আগে ঠিক করুন: পক্ষে, বিপক্ষে, নাকি মাঝামাঝি। তারপর মাপুন কতটা।
? "Her evidence is thin in places, but the central point stands." How would you describe the tone?
> একটা দুর্বলতা মানা হলো, but-এর পরে সমর্থন।
! Qualified approval (শর্তসহ সমর্থন)
~ দুই শব্দের option-এ দুটোই মিলতে হবে। একটা শব্দ ভুল মানে পুরো option ভুল।
* qualified এখানে কী অর্থে? :: সীমিত, শর্তসহ; "যোগ্য" অর্থে না
# Context-এ শব্দের অর্থ
প্রশ্নে সাধারণত চেনা শব্দের কম চেনা অর্থ আসে। শব্দটা ঢেকে বাক্যে নিজের একটা শব্দ বসান।
= নিজের শব্দ → option-এর সাথে মেলান → বাক্যে বসিয়ে আবার পড়ুন।
? "The technique was once peculiar to a single workshop." What does peculiar mean here?
> peculiar to + কারও নাম: শুধু তারই।
! unique, শুধু ওই workshop-এর
~ শব্দটার সবচেয়ে চেনা অর্থ (peculiar = strange) প্রায়ই ভুল option হিসেবে থাকে।
* "The committee will entertain the proposal." entertain মানে? :: বিবেচনা করা (consider)
# EXCEPT আর NOT প্রশ্ন
চারটা option passage-এ আছে, একটা নেই। যেটা নেই, সেটাই উত্তর।
= প্রতিটা option-এর জন্য passage-এ লাইন খুঁজুন। পেলে বাদ দিন।
? A passage says the bridge is old, narrow, and closed to trucks. "All are mentioned EXCEPT: (A) its age (B) its width (C) its color."
> old = age, narrow = width। রঙের কথা কোথাও নেই।
! C
~ অভ্যাসবশত "সত্যি" option বেছে নেওয়া সবচেয়ে সাধারণ ভুল। EXCEPT শব্দটা মনে রেখে এগোন।
* চারটার লাইন পেলেন, পঞ্চমটার পেলেন না। উত্তর? :: পঞ্চমটা
# Passage কীভাবে সাজানো
Structure প্রশ্নে বিষয় না, ধাপ জিজ্ঞেস করে: আগে কী করা হলো, তারপর কী।
= প্রতি paragraph-কে একটা verb দিন: introduces, supports, questions, qualifies, concludes।
? P1: a theory. P2: evidence against part of it. P3: a revised version. What is the structure?
> theory → আংশিক আপত্তি → সংশোধন।
! A theory is presented, challenged in part, and revised
~ Option-এর প্রথম অংশ মিললেই নেবেন না। শেষ অংশে ভুল বেশি থাকে।
* "refute" আর "qualify" এর তফাত? :: refute: ভুল প্রমাণ করা, qualify: সীমা দেওয়া
# Passage-এর নিয়ম নতুন উদাহরণে
"Which of the following is an example of..." প্রশ্নে আগে সংজ্ঞাটা এক লাইনে লিখুন, তারপর প্রতি option-এ মেলান।
= সংজ্ঞার প্রতিটা শর্ত মিলতে হবে, বিষয় মেলার দরকার নেই।
? A free rider uses a shared benefit without paying for it. Which fits: (A) a customer who gets a discount (B) a neighbor who enjoys the street lights but refuses to pay the lighting fee?
> শর্ত দুটো: সবার সুবিধা ভোগ করা, টাকা না দেওয়া। A টাকা দিচ্ছে।
! B
* Passage বিজ্ঞানের, option-টা ব্যবসার। বাদ দেবেন? :: না, শুধু সম্পর্কটা মেলান
@logic
# প্রমাণ, সিদ্ধান্ত, মাঝের ফাঁক
প্রতিটা argument-এ দুটো অংশ: যা জানা আছে (প্রমাণ), আর লেখক যা দাবি করছেন (সিদ্ধান্ত)।
= therefore, so, thus, should এর পরে সিদ্ধান্ত। because, since, studies show এর পরে প্রমাণ।
? "The café is always full. It must be making money." What are the evidence and the conclusion?
> প্রমাণ: ভিড়। সিদ্ধান্ত: লাভ। ফাঁক: ভিড় মানেই লাভ, এটা ধরে নেওয়া।
! Evidence: full; conclusion: making money
~ সিদ্ধান্ত সবসময় শেষে থাকে না। প্রথম বা মাঝের বাক্যেও থাকতে পারে।
* দুটো বাক্যের কোনটা সিদ্ধান্ত, কীভাবে বুঝবেন? :: "কেন?" জিজ্ঞেস করুন। যেটার উত্তর অন্যটা দেয়, সেটাই সিদ্ধান্ত
# Assumption: উল্টে দিয়ে পরীক্ষা
Assumption হলো এমন কথা যা লেখা নেই, কিন্তু সত্যি না হলে যুক্তি টেকে না।
= Option-টাকে উল্টো করে পড়ুন। যুক্তি ভেঙে গেলে সেটাই assumption।
? "Red cars get more speeding tickets, so red makes people drive faster." Test: "Police do not notice red cars more than others."
> উল্টো করুন: police লাল গাড়ি বেশি খেয়াল করে। তাহলে ticket বেশি হওয়ার অন্য কারণ পাওয়া গেল।
> যুক্তি ভেঙে গেল।
! এটা একটা assumption
~ যে option যুক্তিকে শুধু ভালো করে, কিন্তু না হলেও চলে, সেটা assumption না।
* Assumption কি passage-এ লেখা থাকে? :: না, লেখা থাকলে সেটা প্রমাণ
# Weaken আর strengthen
প্রমাণকে মিথ্যা বলা যাবে না। প্রমাণ থেকে সিদ্ধান্তে যাওয়ার পথটা দুর্বল বা শক্ত করুন।
= Weaken: সিদ্ধান্ত না মানার একটা কারণ। Strengthen: ফাঁকটা বন্ধ করে এমন তথ্য।
? "Sales rose after the new logo, so the logo raised sales." What weakens this?
> অন্য কারণ দেখান।
! "A rival store closed in the same month."
~ Topic মিললেও সিদ্ধান্তে প্রভাব না ফেললে option-টা অপ্রাসঙ্গিক।
* "Most seriously weakens" মানে কি পুরো ভুল প্রমাণ করা? :: না, পাঁচটার মধ্যে সবচেয়ে বেশি দুর্বল করা
# একসাথে ঘটা মানেই কারণ না
A আর B একসাথে দেখা গেলে চারটা সম্ভাবনা: A থেকে B, B থেকে A, দুটোরই অন্য কারণ, অথবা কাকতালীয়।
= সিদ্ধান্ত যদি "A থেকে B" হয়, বাকি তিনটা দিয়ে আক্রমণ করুন।
? "Married people are healthier, so marriage improves health." What else could explain this?
> উল্টো দিক: যারা সুস্থ, তাদের বিয়ে হওয়ার সম্ভাবনা হয়তো বেশি।
! Healthier people may be more likely to marry
~ "X-এর পরে Y হয়েছে" থেকে "X-এর কারণে Y" ধরে নেওয়া একই ভুল।
* ice cream বিক্রি আর ডুবে যাওয়া একসাথে বাড়ে। কারণ? :: গরম আবহাওয়া, দুটোরই আলাদা কারণ
# অমিল ব্যাখ্যা করা
Resolve বা explain প্রশ্নে দুটো তথ্যই সত্যি। এমন option চাই যাতে দুটো একসাথে সম্ভব হয়।
= আগে বলুন: "কেন ... হলো, যদিও ...?" তারপর উত্তর খুঁজুন।
? "The clinic hired more doctors, yet waiting times grew." What explains both?
> ডাক্তার বাড়ার পরেও অপেক্ষা বাড়ল, মানে রোগী আরও বেশি বেড়েছে।
! The number of patients grew even faster
~ যে option শুধু একটা তথ্য ব্যাখ্যা করে, বা অমিলটা আরও বাড়ায়, সেটা ভুল।
* একটা তথ্যকে মিথ্যা বলে এমন option? :: বাদ, দুটোই সত্যি ধরতে হবে
# তুলনাটা কি ঠিক
দুই দলের তুলনা দেখলে জিজ্ঞেস করুন: দল দুটো কি একই রকম? Percent, নাকি সংখ্যা?
= [[12//100]] of 1,000 আর [[8//100]] of 2,000: percent বেশি হলেই সংখ্যা বেশি না।
? School A: 10% of 200 students failed. School B: 6% of 500 failed. Which had more failures?
> A: 20 জন। B: 30 জন।
! School B
~ Survey দেখলে ভাবুন কারা উত্তর দিয়েছে। যারা উত্তর দেয়, তারা সবার মতো না-ও হতে পারে।
* যারা নিজেরা একটা কাজ বেছে নিয়েছে তাদের সাথে বাকিদের তুলনায় সমস্যা? :: তারা আগে থেকেই আলাদা হতে পারে
# যতটুকু নিশ্চিত, ততটুকু
"Must be true" বা "supported by the statements" প্রশ্নে নতুন কিছু যোগ করবেন না। তথ্য থেকে যা এড়ানো যায় না, সেটাই উত্তর।
= সাধারণত সবচেয়ে সাদামাটা option-টাই ঠিক।
? "To enter, a person must be 18 and have an ID." Rana has an ID. What follows?
> বয়স জানা নেই।
! কিছুই নিশ্চিত না, Rana ঢুকতে পারবেন কি না বলা যায় না
~ "সব A হলো B" থেকে "সব B হলো A" বলা যায় না।
* must have আর enough, পার্থক্য? :: must have: এটা ছাড়া হবে না। enough: এটা থাকলেই হবে
# Plan কাজ করবে তো?
Plan থাকলে তিনটা জিনিস দেখুন: লক্ষ্য কী, কাজটা কী, আর কাজ থেকে লক্ষ্যে পৌঁছাতে কী লাগবে।
= দুর্বল করে: কাজটা করা গেলেও লক্ষ্য পূরণ হয় না।
? "To reduce sugar intake, the school will remove soda machines." What suggests the plan will fail?
> লক্ষ্য কম চিনি, শুধু machine সরানো না।
! Students buy the same drinks from a shop next door
~ "Plan-টা জনপ্রিয় না" বা "খরচ বেশি" সাধারণত লক্ষ্য পূরণ নিয়ে কিছু বলে না।
* Plan-এর লক্ষ্য কোথায় পাবেন? :: to reduce, in order to, aiming to এর পরে
# Boldface বাক্যের কাজ
প্রতিটা bold অংশের জন্য তিনটা প্রশ্ন: এটা তথ্য নাকি মত? কার মত? লেখকের সিদ্ধান্তের পক্ষে নাকি বিপক্ষে?
= আগে লেখকের মূল সিদ্ধান্ত খুঁজুন, তারপর bold অংশের ভূমিকা ঠিক করুন।
? "Experts expected a loss. **The firm made a profit.** So the experts were wrong." What is the role of the bold sentence?
> এটা তথ্য, "experts were wrong" এর পক্ষে।
! Evidence for the author's conclusion
~ দুই bold অংশের জন্য option-এর দুই ভাগই মেলাতে হবে।
* লেখক যে মতের বিরুদ্ধে, option-এ সেটার নাম কী হতে পারে? :: a position the author rejects, a claim the argument challenges
# কী জানলে বিচার করা যাবে
Evaluate প্রশ্নে এমন তথ্য চাই, যার উত্তর হ্যাঁ হলে যুক্তি একদিকে যায়, না হলে অন্যদিকে।
= দুই উত্তর বসিয়ে দেখুন। দুটোতেই যুক্তি একই থাকলে তথ্যটা অপ্রাসঙ্গিক।
? "Injuries fell after bike lanes opened, so the lanes are safer." Is it useful to know whether fewer people cycled?
> হ্যাঁ হলে: injury কমার অন্য কারণ আছে। না হলে: lane-এর পক্ষে যায়।
! Yes, it is useful
* যুক্তির গঠন মেলানোর প্রশ্নে কী মেলাবেন? :: ধাপ আর সম্পর্ক, বিষয় না
`);
Object.entries({
rc: `Whose view is it?|Label every opinion: the author's, or someone else's.
Tone: how strong?|Decide the direction first, then the degree.
Words in context|Cover the word, supply your own, then match it.
EXCEPT and NOT questions|Find a line for four choices; the one without a line is the answer.
How the passage is built|Give each paragraph a verb.
Applying the passage to a new case|Match every condition of the definition, not the topic.`,
logic: `Evidence, conclusion, and the gap|Ask what is known and what is claimed.
Assumptions: the reversal test|Reverse the choice; if the argument collapses, it was assumed.
Weaken and strengthen|Accept the facts and test the step to the conclusion.
Happening together is not causing|Check the reverse direction, a common cause, and chance.
Explaining a mismatch|Both facts are true; find what lets them be true together.
Is the comparison fair?|Check who is in each group, and percents against numbers.
Only what must be true|Add nothing; the plainest choice is often right.
Will the plan work?|Compare the goal, the action, and what must hold between them.
The job of a boldface sentence|Fact or opinion, whose, and for or against the conclusion.
What would you need to know?|A useful fact pushes the argument one way or the other.` }).forEach(([k, v]) => EN[k].push(...v.split("\n").map(l => [l.slice(0, l.indexOf("|")), l.slice(l.indexOf("|") + 1)])));
// m = [প্রমাণ, ফাঁক, সিদ্ধান্ত], c = সিদ্ধান্তের বাক্য, b = bold বাক্য
Object.assign(PASS, {
p14:{ bn:"সাধারণ ধারণা: railway জোর করে সব শহরে এক সময় চালু করেছে। একজন ইতিহাসবিদ দেখিয়েছেন, অনেক শহরের ব্যবসায়ীরা আগেই এটা চেয়েছিলেন। লেখকের একটা আপত্তি আছে, তবু মূল কথাটা মানেন: শহরগুলোও এই পরিবর্তনের অংশ ছিল।", x:"Before the 1840s, most English towns kept their own time, set by the sun. Standard accounts hold that the railways imposed a single time on towns that did not want it. Timetables, after all, could not work if noon arrived in Bristol ten minutes after it arrived in London.\nOne historian's study of town council minutes complicates this account. In many towns, she finds, merchants and postmasters had petitioned for London time before any line had opened. Resistance was real, but it was brief and concentrated in a few cathedral cities, where the clergy regarded the sun's noon as the only honest one. She perhaps makes too much of the petitions, since merchants were hardly typical residents. Even so, her evidence makes it difficult to go on describing the change as something done to the towns rather than, in part, by them." },
p15:{ bn:"Amazon-এর মাটিতে phosphorus কম, বৃষ্টিতে ধুয়ে যায়। Sahara-র ধুলা কিছুটা ফিরিয়ে দেয়। কিন্তু data অল্প কয়েক বছরের, আর এক বছরে গাছের বেশির ভাগ phosphorus আসে ঝরা পাতা থেকে। ধুলার গুরুত্ব সম্ভবত দীর্ঘ সময়ে।", x:"The soils of the Amazon basin are poor in phosphorus, a nutrient that heavy rain steadily washes away. Each year, however, winds carry dust from the Sahara across the Atlantic, and some of it contains phosphorus. Estimates suggest that the amount arriving is close to the amount lost. It is tempting to conclude that the forest depends on the desert.\nYet the estimates rest on a few years of satellite data, and the quantity of dust varies widely from one year to the next. Phosphorus recycled from fallen leaves, moreover, supplies far more of what trees use in any single year. The dust may matter most over centuries, by replacing small losses that recycling cannot." },
p16:{ bn:"একজন সমালোচকের অভিযোগ: museum-এর label লম্বা হওয়ায় মানুষ ছবির চেয়ে লেখা বেশি দেখে। লেখক কিছুটা মানেন, কিন্তু বলেন সময় দিয়ে মাপা ঠিক না। আসল প্রশ্ন: label চোখকে কোথায় নিয়ে যায়।", x:"Museum labels have grown longer, and one critic complains that visitors now read more than they look. The complaint has some force: in one gallery, visitors were found to spend more seconds on the label than on the painting beside it. But time is a crude measure. A visitor who learns that a dark corner once held a portrait, later painted over, may look for only ten seconds and see more than another sees in a minute. The proper question is not how long labels are but where they send the eye." },
p17:{ bn:"যারা breakfast খায় তাদের নম্বর বেশি। তাই principal ভাবছেন free breakfast দিলে school-এর নম্বর বাড়বে।", c:[1], m:["যারা breakfast খায়, তাদের নম্বর বেশি","দুই দলের মধ্যে অন্য কোনো বড় পার্থক্য নেই","Free breakfast দিলে নম্বর বাড়বে"], x:"Students at Kalden High School who eat breakfast score higher on morning exams, on average, than students who do not. The principal concludes that serving a free breakfast to every student will raise the school's exam scores." },
p18:{ bn:"Bus দ্বিগুণ হলো, অপেক্ষার সময় অর্ধেক হলো, তবু অপেক্ষা নিয়ে অভিযোগ বাড়ল।", x:"Two years ago the city of Tarin doubled the number of buses on its busiest route, and the average wait for a bus fell by half. Yet the number of complaints about waiting on that route has risen every month since." },
p19:{ bn:"কিছু অর্থনীতিবিদ বলেন parking-এর দাম বাড়ালে ক্রেতা কমবে। কিন্তু তিনটা শহরে দাম বাড়ার পরে বিক্রি বেড়েছে। তাই লেখকের মতে দাম বাড়ানো উচিত।", b:[1,3], c:[3], m:["তিন শহরে parking-এর দাম বাড়ার পর বিক্রি বেড়েছে","বিক্রি বাড়ার অন্য কোনো কারণ ছিল না","শহরগুলোর parking-এর দাম বাড়ানো উচিত"], x:"Some economists argue that raising the price of parking downtown will drive shoppers away. In three cities that raised parking prices, however, downtown sales rose within a year. Higher prices discourage all-day parking, so spaces open up more often and more shoppers can find one. Cities worried about downtown business should therefore consider charging more for parking, not less." },
p20:{ bn:"Airport A-তে 12% flight দেরি করেছে, B-তে 8%। একজন যাত্রী ধরে নিলেন A থেকেই বেশি সংখ্যক flight দেরিতে ছেড়েছে।", c:[1], m:["A-তে 12% দেরি, B-তে 8%","দুই airport-এর মোট flight-এর সংখ্যা কাছাকাছি","A থেকে বেশি flight দেরিতে ছেড়েছে"], x:"Last year 12 percent of flights leaving Airport A were delayed, compared with 8 percent of flights leaving Airport B. A traveler concludes that more delayed flights left from Airport A than from Airport B." },
p21:{ bn:"Board-এর প্রত্যেক সদস্যের অন্তত একটা বই আছে। Press-এর কর্মী board-এ থাকতে পারেন না। Amina-র কোনো বই নেই, Karim press-এ কাজ করেন।", x:"Every member of the review board has published at least one book. No one who works for the press may serve on the review board. Amina has never published a book, and Karim works for the press." },
p22:{ bn:"সৈকতের ময়লা কমাতে Port Selin café-তে plastic cup বন্ধ করে ফেরতযোগ্য glass চালু করবে।", c:[1], m:["Café-তে plastic cup-এর বদলে ফেরতযোগ্য glass","সৈকতের ময়লা আসলে café-র cup থেকেই আসে","সৈকতের ময়লা কমবে"], x:"Port Selin plans to ban plastic cups in all of its beachfront cafés and to have drinks served in glasses that customers must return in order to recover a deposit. Officials say that the plan will greatly reduce the litter on the town's beaches." },
p23:{ bn:"পত্রিকার website-এর survey-তে প্রায় 90% বলেছেন online পড়তে ভালো লাগে। Editor তাই ছাপা সংস্করণ বন্ধ করতে চান।", c:[2], m:["Website-এর survey-তে প্রায় 90% online পছন্দ করেন","Survey-তে উত্তরদাতারা সব পাঠকের মতো","ছাপা সংস্করণ বন্ধ করা উচিত"], x:"In a survey posted on its website, the Daily Courier asked readers how they prefer to read the news. Nearly 90 percent of those who responded said that they prefer to read it online. The editor concludes that the paper should end its printed edition." },
p24:{ bn:"অনেকে বলেন রাস্তার আলো অপরাধ ঠেকায়। লেখকের মত: মধ্যরাতের পরে আলো কমানো উচিত। যেখানে কমানো হয়েছে সেখানে অপরাধ বদলায়নি, আর বাঁচানো টাকায় রাতের bus চালানো যাবে।", c:[1], m:["আলো কমানো এলাকায় অপরাধ বদলায়নি, টাকা বাঁচে","ওই এলাকাগুলো বাকি শহরের মতো","মধ্যরাতের পরে আলো কমানো উচিত"], x:"Bright street lighting is often defended as a way to prevent crime. The city should nonetheless dim its lights after midnight. Crime records show no change in the districts where dimming has been tried. The money saved, moreover, would pay for two more night buses, which residents say would make them feel safer than any lamp." },
});
Object.assign(PASS.p3, { c:[1], m:["Lane বসানোর পরের বছরে আহত cyclist 30% কম","Cyclist-এর সংখ্যা বা অন্য কিছু বদলায়নি","Lane-এর কারণে cycle চালানো নিরাপদ হয়েছে"] });
Object.assign(PASS.p6, { c:[2], m:["যারা বাসা বেছে নিয়েছেন, তারা 15% বেশি project শেষ করেছেন","দুই দলের কর্মীরা আগে থেকে একই রকম ছিলেন","সবাই বাসা থেকে কাজ করলে project বাড়বে"] });
Object.assign(PASS.p11, { c:[1], m:["যারা calorie লেখে, তাদের খাবারে 120 calorie কম","দুই ধরনের রেস্তোরাঁ বাকি সব দিকে একই","সবাই লিখলে মানুষ কম calorie খাবে"] });
Object.assign(PT, { p14:"One clock for every town", p15:"Dust across an ocean", p16:"Reading the wall", p17:"Breakfast and exams", p18:"More buses, more complaints", p19:"The price of parking", p20:"Two airports", p21:"The review board", p22:"Cups on the beach", p23:"A website survey", p24:"Dimming the lights" });
Object.assign(TR, {
p14:["1840-এর দশকের আগে ইংল্যান্ডের বেশির ভাগ শহর সূর্য দেখে নিজের আলাদা সময় রাখত।","প্রচলিত বর্ণনা হলো, railway এমন সব শহরের উপর এক সময় চাপিয়ে দিয়েছে যারা এটা চায়নি।","কারণ Bristol-এ দুপুর যদি London-এর দশ মিনিট পরে আসে, তাহলে timetable কাজ করবে না।","একজন ইতিহাসবিদের শহর পরিষদের নথি নিয়ে গবেষণা এই বর্ণনাকে জটিল করে দেয়।","তিনি দেখেছেন, অনেক শহরে railway চালু হওয়ার আগেই ব্যবসায়ী আর postmaster-রা London-এর সময় চেয়ে আবেদন করেছিলেন।","আপত্তি সত্যিই ছিল, কিন্তু অল্প সময়ের জন্য, আর কয়েকটা cathedral শহরে, যেখানে যাজকরা সূর্যের দুপুরকেই একমাত্র আসল দুপুর মনে করতেন।","আবেদনগুলোকে তিনি হয়তো একটু বেশি গুরুত্ব দিয়েছেন, কারণ ব্যবসায়ীরা সাধারণ বাসিন্দাদের মতো ছিলেন না।","তবু তাঁর প্রমাণের পরে বলা কঠিন যে পরিবর্তনটা শুধু শহরের উপর চাপানো হয়েছিল। আংশিকভাবে শহরগুলো নিজেরাও এটা করেছে।"],
p15:["Amazon অববাহিকার মাটিতে phosphorus কম। প্রবল বৃষ্টি এই পুষ্টি উপাদান ক্রমাগত ধুয়ে নেয়।","তবে প্রতি বছর বাতাস Sahara থেকে Atlantic পার করে ধুলা আনে, আর তার কিছুটায় phosphorus থাকে।","হিসাব বলছে, যতটা আসে তা যতটা হারায় তার কাছাকাছি।","তাই ভাবতে ইচ্ছা হয় যে বনটা মরুভূমির উপর নির্ভর করে।","কিন্তু এই হিসাব মাত্র কয়েক বছরের satellite data থেকে, আর ধুলার পরিমাণ বছরে বছরে অনেক বদলায়।","তাছাড়া এক বছরে গাছ যতটা phosphorus ব্যবহার করে, তার অনেক বেশি অংশ আসে ঝরা পাতা থেকে।","ধুলার গুরুত্ব সম্ভবত শতাব্দী ধরে: ঝরা পাতা যে ছোট ঘাটতি পূরণ করতে পারে না, ধুলা সেটা পূরণ করে।"],
p16:["Museum-এর label লম্বা হয়েছে, আর একজন সমালোচকের অভিযোগ, দর্শকরা এখন দেখার চেয়ে বেশি পড়েন।","অভিযোগটায় কিছু যুক্তি আছে: এক gallery-তে দেখা গেছে, দর্শকরা ছবির চেয়ে পাশের label-এ বেশি সময় দেন।","কিন্তু সময় একটা মোটা দাগের মাপ।","যে দর্শক জানেন যে অন্ধকার কোণটায় একসময় একটা প্রতিকৃতি ছিল, পরে রঙে ঢাকা হয়েছে, তিনি দশ second-এ অন্যের এক মিনিটের চেয়ে বেশি দেখতে পারেন।","আসল প্রশ্ন label কত লম্বা তা না, বরং label চোখকে কোথায় নিয়ে যায়।"],
p17:["Kalden High School-এ যারা breakfast খায়, তারা সকালের পরীক্ষায় গড়ে বেশি নম্বর পায়, যারা খায় না তাদের তুলনায়।","Principal-এর সিদ্ধান্ত: সব student-কে free breakfast দিলে school-এর নম্বর বাড়বে।"],
p18:["দুই বছর আগে Tarin শহর সবচেয়ে ব্যস্ত route-এ bus দ্বিগুণ করেছে, আর গড় অপেক্ষার সময় অর্ধেক হয়েছে।","তবু এরপর থেকে প্রতি মাসে ওই route-এ অপেক্ষা নিয়ে অভিযোগ বেড়েছে।"],
p19:["কিছু অর্থনীতিবিদ বলেন, শহরের কেন্দ্রে parking-এর দাম বাড়ালে ক্রেতারা চলে যাবেন।","কিন্তু যে তিন শহর দাম বাড়িয়েছে, সেখানে এক বছরের মধ্যে কেন্দ্রের বিক্রি বেড়েছে।","দাম বেশি হলে কেউ সারা দিন গাড়ি রাখেন না, তাই জায়গা ঘন ঘন খালি হয় আর বেশি ক্রেতা জায়গা পান।","তাই যেসব শহর কেন্দ্রের ব্যবসা নিয়ে চিন্তিত, তাদের parking-এর দাম কমানো না, বাড়ানোর কথা ভাবা উচিত।"],
p20:["গত বছর Airport A থেকে ছাড়া flight-এর 12 percent দেরি করেছে, আর Airport B-র 8 percent।","একজন যাত্রীর সিদ্ধান্ত: B-র চেয়ে A থেকে বেশি সংখ্যক flight দেরিতে ছেড়েছে।"],
p21:["Review board-এর প্রত্যেক সদস্য অন্তত একটা বই প্রকাশ করেছেন।","যিনি press-এ কাজ করেন, তিনি board-এ থাকতে পারেন না।","Amina কখনও বই প্রকাশ করেননি, আর Karim press-এ কাজ করেন।"],
p22:["Port Selin সৈকতের সব café-তে plastic cup বন্ধ করে এমন glass-এ পানীয় দিতে চায়, যা ফেরত দিলে জমা টাকা পাওয়া যাবে।","কর্মকর্তারা বলছেন, এতে সৈকতের ময়লা অনেক কমবে।"],
p23:["Daily Courier তাদের website-এ একটা survey দিয়ে পাঠকদের জিজ্ঞেস করেছে, তারা কীভাবে খবর পড়তে পছন্দ করেন।","যারা উত্তর দিয়েছেন তাদের প্রায় 90 percent বলেছেন, online পড়তে পছন্দ করেন।","Editor-এর সিদ্ধান্ত: পত্রিকার ছাপা সংস্করণ বন্ধ করা উচিত।"],
p24:["উজ্জ্বল রাস্তার আলোকে প্রায়ই অপরাধ ঠেকানোর উপায় বলা হয়।","তবু শহরের উচিত মধ্যরাতের পরে আলো কমিয়ে দেওয়া।","যেসব এলাকায় আলো কমিয়ে দেখা হয়েছে, সেখানে অপরাধের হিসাবে কোনো পরিবর্তন নেই।","তাছাড়া বাঁচানো টাকায় রাতে আরও দুটো bus চালানো যাবে, আর বাসিন্দারা বলেন, তাতে তারা যেকোনো বাতির চেয়ে বেশি নিরাপদ বোধ করবেন।"],
});
VQ.push(
{id:"rc35",t:"rc",d:2,p:"p14",k:"mc",ev:[3,7],q:"The primary purpose of the passage is to",o:["defend a standard account against recent criticism","present evidence that qualifies a familiar account","explain why railways needed accurate timetables","compare the views of merchants and clergy","argue that local time was better than London time"],a:1,e:"প্রথম paragraph-এ প্রচলিত ধারণা, দ্বিতীয়টায় সেটাকে সীমিত করে এমন প্রমাণ। পুরো বাতিল না, তাই **qualifies**।"},
{id:"rc36",t:"rc",d:2,p:"p14",k:"mc",ev:[6,7],q:"The author's attitude toward the historian's study is best described as",o:["dismissive","unreserved admiration","qualified approval","complete neutrality","mild amusement"],a:2,e:"\"perhaps makes too much\" একটা আপত্তি, \"Even so\" এর পরে সমর্থন: **qualified approval**।"},
{id:"rc37",t:"rc",d:3,p:"p14",k:"ss",q:"Select the sentence in which the author expresses a reservation about the historian's evidence.",a:6,e:"\"She **perhaps makes too much** of the petitions\": এখানে লেখক নিজে আপত্তি করছেন। \"Resistance was real\" ইতিহাসবিদের কাজ নিয়ে আপত্তি না।"},
{id:"rc38",t:"rc",d:2,p:"p14",k:"mc",ev:[5],q:"In the context in which it appears, \"honest\" most nearly means",o:["sincere","legal","genuine","modest","outspoken"],a:2,e:"দুপুর কথা বলে না, তাই sincere বা outspoken চলে না। যাজকদের চোখে সূর্যের দুপুরই আসল: **genuine**।"},
{id:"rc39",t:"rc",d:2,p:"p15",k:"ms",ev:[4],q:"The passage gives which of the following as reasons for caution about the conclusion that the forest depends on the desert? Select all that apply.",o:["The estimates are based on data from a short period.","The quantity of dust differs considerably from year to year.","Dust from the Sahara contains no phosphorus."],a:[0,1],e:"একই বাক্যে দুটো কারণ আছে। তৃতীয়টা passage-এর উল্টো: \"some of it contains phosphorus\"।"},
{id:"rc40",t:"rc",d:2,p:"p15",k:"mc",ev:[5],q:"The author mentions fallen leaves in order to",o:["explain how rain removes nutrients from soil", "argue that Saharan dust harms trees", "show that the forest is growing more quickly than before", "question the accuracy of satellite data", "identify a larger source of phosphorus in the short term"],a:4,e:"\"supplies **far more** of what trees use in **any single year**\": অল্প সময়ের হিসাবে পাতাই বড় উৎস।"},
{id:"rc41",t:"rc",d:3,p:"p15",k:"mc",ev:[6],q:"The role that the final sentence assigns to dust is most similar to that of",o:["a large loan that must be repaid with interest","a salary that covers most of a family's monthly costs","a small yearly deposit that makes up for fees an account slowly loses","a prize that is won once and never again","a tax that rises as income rises"],a:2,e:"ছোট ঘাটতি, লম্বা সময়, ধীরে পূরণ। তিনটাই মেলে শুধু ছোট বার্ষিক জমায়। Salary হলো বড় উৎস, সেটা ঝরা পাতার মতো।"},
{id:"rc42",t:"rc",d:2,p:"p15",k:"mc",ev:[0,1,2,5],q:"The passage mentions all of the following about phosphorus EXCEPT:",o:["Rain removes it from the soil.","Some of it reaches the Amazon from another continent.","It is recycled from fallen leaves.","It determines how tall trees can grow.","The amounts gained and lost may be nearly equal."],a:3,e:"চারটার জন্য লাইন আছে। গাছের **উচ্চতা** নিয়ে কোথাও কিছু নেই।"},
{id:"rc43",t:"rc",d:3,p:"p16",k:"mc",ev:[0,1],q:"The author and the critic would most likely agree that",o:["visitors may give labels more time than the paintings", "labels should be removed from galleries", "time is a crude measure of attention", "longer labels always help visitors see more", "most visitors do not read labels"],a:0,e:"লেখক মানেন \"The complaint has some force\"। \"crude measure\" শুধু লেখকের মত, critic-এর না।"},
{id:"rc44",t:"rc",d:3,p:"p16",k:"mc",ev:[0,1,4],q:"Which of the following best describes the organization of the passage?",o:["A theory is proposed, tested, and confirmed.", "Two complaints are compared, and one is accepted in full.", "A practice is praised and its history is traced.", "A problem is described and several solutions are listed.", "A complaint is reported, partly granted, and answered by changing the question."],a:4,e:"অভিযোগ → \"has some force\" → \"The proper question is not ... but ...\"। শেষ ধাপটা **প্রশ্নটাই বদলে দেয়**।"},
{id:"rc45",t:"rc",d:2,p:"p16",k:"ss",q:"Select the sentence that uses an imagined case to support a claim.",a:3,e:"\"A visitor who learns ... **may** look for only ten seconds\": কল্পিত একজন দর্শক, যা আগের দাবিকে (time is a crude measure) সমর্থন করে।"},
{id:"rc46",t:"rc",d:2,p:"p16",k:"mc",ev:[4],q:"It can be inferred that the author would judge a label successful if it",o:["could be read in under ten seconds", "kept visitors in the gallery longer", "listed every owner of the painting", "led visitors to notice something in the painting", "was praised by critics"],a:3,e:"\"where they send the eye\": label-এর কাজ চোখকে ছবির দিকে নেওয়া। সময় লেখকের মাপকাঠি না।"},
{id:"lg1",t:"logic",d:2,p:"p17",k:"mc",q:"Which of the following is an assumption on which the principal's conclusion depends?",o:["Most students at the school already eat breakfast.", "Free breakfasts are cheaper than extra teachers.", "Morning exams are harder than afternoon exams.", "The difference in scores is not due mainly to some other difference between the two groups of students.", "Every student will enjoy the food that is served."],a:3,e:"উল্টো করুন: নম্বরের পার্থক্যের আসল কারণ অন্য কিছু। তাহলে breakfast দিয়ে লাভ হবে না, যুক্তি ভেঙে যায়।"},
{id:"lg2",t:"logic",d:2,p:"p17",k:"mc",q:"Which of the following, if true, most seriously weakens the principal's conclusion?",o:["Students who skip breakfast are mostly those who work late into the night and sleep very little.", "Some students who eat breakfast at home would also accept a free one.", "A neighboring school serves a free lunch.", "The morning exams cover mathematics and reading.", "Average scores at the school have changed little in five years."],a:0,e:"নম্বর কমের কারণ তাহলে **কম ঘুম**, breakfast না। Breakfast দিলেও ঘুমের সমস্যা থেকে যাবে।"},
{id:"lg3",t:"logic",d:2,p:"p18",k:"mc",q:"Which of the following, if true, best explains the apparent discrepancy?",o:["The new buses use less fuel than the old ones.", "The city did not add buses to any other route.", "The improved service attracted so many new riders that far more people now wait on the route.", "Some riders had asked for more buses.", "The average wait on the route is now shorter than on any other route."],a:2,e:"প্রতিজনের অপেক্ষা কম, কিন্তু **মানুষ অনেক বেশি**, তাই মোট অভিযোগ বেশি। শেষ option অমিলটা আরও বাড়ায়।"},
{id:"lg4",t:"logic",d:3,p:"p19",k:"mc",q:"In the argument, the two portions in boldface play which of the following roles?",o:["The first is a position the author rejects; the second is evidence against it.","The first is evidence against a position the author rejects; the second is the author's conclusion.","The first is the author's conclusion; the second is evidence for it.","The first explains why a result occurred; the second states that result.","The first is a prediction; the second shows that the prediction was wrong."],a:1,e:"প্রথমটা তথ্য, economists-দের মতের বিপক্ষে। দ্বিতীয়টায় **therefore** আর **should**: লেখকের সিদ্ধান্ত।"},
{id:"lg5",t:"logic",d:3,p:"p19",k:"mc",q:"Which of the following, if true, most seriously weakens the argument?",o:["Some drivers complain whenever prices rise.", "Economists often disagree about the effects of prices.", "The three cities raised prices by different amounts.", "Many shoppers visit downtown on weekends.", "In the same year, each of the three cities opened a large concert hall downtown."],a:4,e:"বিক্রি বাড়ার **অন্য কারণ** পাওয়া গেল: concert hall। তাহলে parking-এর দামের ভূমিকা অনিশ্চিত।"},
{id:"lg6",t:"logic",d:2,p:"p20",k:"mc",q:"Which of the following, if true, would show that the traveler's conclusion is false?",o:["Airport A is older than Airport B.", "Most delays at both airports lasted less than an hour.", "Twice as many flights left Airport B as left Airport A.", "Airport A had fewer delays than it had the year before.", "Passengers at Airport B complained more often about delays."],a:2,e:"A-তে 100টা flight ধরুন: দেরি 12টা। B-তে 200টা: 200-এর 8% = **16টা**। Percent কম, কিন্তু সংখ্যা বেশি।"},
{id:"lg7",t:"logic",d:2,p:"p21",k:"ms",q:"If the statements above are true, which of the following must also be true? Select all that apply.",o:["Amina is not a member of the review board.","Karim is not a member of the review board.","Karim has published at least one book."],a:[0,1],e:"Amina-র বই নেই, তাই সদস্য হতে পারেন না। Karim press-এর কর্মী, তাই তিনিও না। Karim-এর বই আছে কি না, বলা নেই।"},
{id:"lg8",t:"logic",d:2,p:"p22",k:"mc",q:"Which of the following, if true, most strongly suggests that the plan will not achieve its goal?",o:["Glasses cost more to buy than plastic cups do.", "The beaches are busiest in the summer.", "Some cafés already serve coffee in glasses.", "Most of the cups and wrappers found on the beaches are brought from home by visitors.", "Customers must stand in line to recover their deposits."],a:3,e:"লক্ষ্য সৈকতের ময়লা কমানো। ময়লা যদি **বাসা থেকে** আসে, café-র নিয়মে তা কমবে না।"},
{id:"lg9",t:"logic",d:1,p:"p23",k:"mc",q:"The editor's reasoning is most vulnerable to the criticism that it",o:["relies on people who, by answering on the website, may already favor reading online","assumes that readers dislike the news itself","fails to say how many pages the paper has","confuses the price of a paper with its quality","ignores the opinions of the paper's reporters"],a:0,e:"Survey ছিল **website-এ**। যারা শুধু ছাপা পত্রিকা পড়েন, তারা হয়তো survey-টা দেখেনইনি।"},
{id:"lg10",t:"logic",d:2,p:"p24",k:"ss",q:"Select the sentence that states the main conclusion of the argument.",a:1,e:"**should nonetheless**: লেখকের দাবি দ্বিতীয় বাক্যে। পরের দুটো বাক্য এর কারণ দেয়।"},
{id:"lg11",t:"logic",d:3,p:"p24",k:"ms",q:"Which of the following, if true, would strengthen the argument? Select all that apply.",o:["The districts where dimming was tried are similar to the rest of the city.","The number of people out at night in those districts did not fall during the trial.","Street lamps cost less today than they did ten years ago."],a:[0,1],e:"1: পরীক্ষার ফল পুরো শহরে খাটে। 2: রাস্তা ফাঁকা থাকার কারণে অপরাধ কম হয়েছে, এই সন্দেহ দূর হয়। 3: বরং সাশ্রয় কমায়।"},
{id:"lg12",t:"logic",d:2,p:"p22",k:"ms",q:"Which of the following, if true, would strengthen the officials' prediction? Select all that apply.",o:["Plastic cups from the cafés make up most of the litter on the beaches.","In a similar town with the same deposit, nearly all glasses are returned.","The cafés sell more hot drinks in winter than in summer."],a:[0,1],e:"1: ময়লার উৎস আসলেই café। 2: মানুষ glass ফেলে যাবে না। 3 ময়লার সাথে সম্পর্কহীন।"},
);
VQ.forEach(q => { Q[q.id] = q; });
Object.assign(Q.rc16, { k:"ss", a:8, o:undefined });
Object.entries({ p3:[0], p6:[1], p11:[0], p17:[0], p19:[1,2], p20:[0], p22:[0], p23:[1], p24:[2,3] }).forEach(([k, v]) => { PASS[k].e = v; });
// কোন বাক্যে প্রমাণ: উত্তরের পরে passage-এ দাগ দেখায়
Object.entries({ rc1:[1,5], rc2:[4], rc3:[4], rc4:[2], rc5:[3,4], rc7:[4,5], rc8:[3], rc9:[5], rc10:[7,8], rc11:[7,8], rc12:[2,3], rc15:[1,2], rc17:[1,5,6], rc18:[2,3], rc19:[4,5], rc21:[5], rc22:[3], rc23:[3,4], rc24:[1,3,4], rc25:[4,5], rc26:[2], rc29:[8], rc30:[4], rc31:[2], rc32:[2], rc33:[2,4], rc34:[4], lg3:[0,1], lg7:[0,1,2] }).forEach(([k, v]) => { Q[k].ev = v; });
addHint({
"5lb-136": `মতটা একদিকে না, দুই দিকই দেখানো হয়েছে। কোন option এই ভারসাম্য ধরে?|rc.1 rc.8
কারণটা প্রথম কয়েক লাইনেই লেখা, "unable to" খুঁজুন|rc.2
number আর proportion এক জিনিস না। মোট সংখ্যা কি জানা যায়?|rc.3 logic.5
passage শুধু বলছে তারা যুদ্ধে কী করতেন আর মারা গেলে কী বলা হতো|rc.3 logic.6
However-এর পরে লেখক কোনটাকে বেশি ভয়ের বলছেন?|rc.1
virus "in the same way" চিকিৎসা করা যায় না। তাহলে bacteria?|rc.3
পরের বাক্যেই ব্যাখ্যা: নিজের প্রজননের উপায় আছে কি?|rc.2
শুধু supernova না, supernova দেখে মানুষের চিন্তা কীভাবে বদলাল|rc.1
"visible for more than a year" মিলিয়ে দেখুন। few visible মানে কি কেউ দেখেনি?|rc.6 rc.3
Galileo-র lecture-এ কারা এসেছিল?|rc.2
"must have been good people, but they stayed home": এই যুক্তির মানে কী? passage শুধু Antigua নিয়ে|rc.6 rc.3
Vienna বনাম বাকি Europe: একই opera, দুই রকম সাড়া|rc.1
আগের বাক্য: Vienna-র দর্শক খুশি ছিল না। মিশ্রণটা কীসের কারণ?|rc.4
"ambivalent at best": at best মানে সবচেয়ে ভালো ধরলেও এতটুকু|rc.3 rc.8
However-এর পরের লাইন আর mortgage না পেলে দামের কী হয়|rc.6 rc.3
সংজ্ঞা: দুর্বল এলাকার মানুষকে বেশি দামে খারাপ জিনিস বেচা|rc.12
ধাপগুলো সাজান: ঋণ নেই → দাম কমে → মালিক ছেড়ে যায় → ?|rc.11 rc.2
germophobic শব্দটা, "in some cultures", আর saliva-তে bacteria ছাড়া আর কী থাকে|rc.6 rc.3
chess-এর তুলনা দেখানো হলো, তারপর "A better model"|rc.1 rc.11
rivals, আবার colleagues আর teachers|rc.3
Yellow Hair আগে আঁকা। The Dream থেকে কোন রঙ বাদ গেছে?|rc.2
"the older artist" কথাটা কাকে বলা?|rc.2
লেখকের model হলো conversation। কোন ঘটনা সেটার সবচেয়ে কাছে?|rc.12 logic.2
লেখক timeline-এর না-বলা বার্তা নিয়ে পুরো paragraph লিখেছেন কেন?|rc.3
"danger" শব্দ, আবার ঠাট্টা নেই। দুটো শব্দই মেলান|rc.8
implicit message মানে কি কোনো subliminal প্রভাব নেই?|rc.10
Why আর How নেই: কোন জিনিসের অভাব?|rc.2
myopic এখানে চোখের রোগ না, সরু দৃষ্টিভঙ্গি। একটা option-এর সরাসরি অর্থও "আধা-অন্ধ"|rc.9
দ্বিতীয় paragraph: ছাপা, পাঠক, coffeehouse। এগুলো সমালোচনাকে কী করেছিল?|rc.11 rc.4
"countless aristocrats who sued on Rohan's behalf"|rc.3
দ্বিতীয় paragraph-এ censorship নিয়ে কী বলা আছে?|rc.2
জালিয়াতিটা কে করেছে বলা নেই। বাকি দুটোর লাইন খুঁজুন|rc.6 rc.2
শেষ paragraph: রানির বদনাম রাজতন্ত্রে ছড়ায়। দেখা হয়েছিল কি না বলা আছে?|rc.6 rc.3
দুটো শব্দই মিলতে হবে। disinterested মানে নিরপেক্ষ|rc.8
তত্ত্ব, তারপর একের পর এক আপত্তি। ভাষা কি ব্যঙ্গের, নাকি শান্ত?|rc.11 rc.8
"free" আর "negotiations" শব্দ দুটো নিয়েই আপত্তি|rc.3 rc.7
উদাহরণের পরের কথাটা দেখুন: "free labor has hardly been free at all"|rc.4
"bereft of significant economic roles" কে Davis ভালো বলছেন, নাকি খারাপ?|rc.7 rc.3
পুরো passage কার তত্ত্বের বিরুদ্ধে?|rc.1
peculiar to Picasso: শুধু তাঁরই|rc.9
একটা ছবির বর্ণনা, আর শেষ দুই বাক্যে Picasso-র কথা|rc.1
প্রতি option-এর লাইন খুঁজুন। "best" কোথাও বলা আছে?|rc.10
লম্বা তালিকাটা (plays, speakers, music...) মিলিয়ে দেখুন|rc.10
"the most promising is, by far": লেখক কী চান?|rc.1
committee কী দেখে, আর কী দেখা উচিত ছিল?|rc.2
আপত্তি তোলা হলো, তারপর However|rc.4 rc.11
শেষ বাক্য: ভুল তথ্যওয়ালা film থেকেও শেখা যায় কীভাবে?|rc.3
popular museum attraction কোনটা, আর brainy কোনটা? গুলিয়ে ফেলবেন না|rc.6 rc.3
precarious, yet stable; energy; more complex than one might presume|rc.6 rc.2
তাঁর নিয়ম: খালি জিনিস, আর যতটুকু প্রয়োজন ততটুকু|rc.12
"rich would have great difficulty protecting the property"|rc.3
কীভাবে গরিবদের রাজি করানো হয়, সেই বাক্যটা খুঁজুন (rhetoric)|rc.6
necessary for the ___ of those taking it: বেঁচে থাকার জন্য কী?|rc.9
Lackey সৈনিক নিয়ে কী বলেন, Merari রাষ্ট্র নিয়ে কী বলেন?|rc.7
state actor-এর উল্টো দলটা কারা?|rc.9
target, circumstance, size: এগুলো কঠিন করার কারণ। কোনটা শুধু প্রসঙ্গ?|rc.10
Option-এর শব্দ মাপুন: significantly better, same kind of problems। কোনটা নরম?|rc.6 rc.8
"far too self-centered to relate": film দেখে শিশুটি কী বোধ করে?|rc.4
informed viewer: যার জ্ঞান আছে|rc.9
"completely unprecedented", "first time in history": একদম আলাদা কাজ|rc.1
"reconstructing the visual experience": কী জানা নেই? EXCEPT মনে রাখুন|rc.10
দুটো নতুনত্ব: একটানা কাহিনি, আর সাধারণ মানুষের ছবি। Parthenon-এর পরে হলেও কোনটা বিরল?|rc.12
দুই লেখক, দুই পদ্ধতি। Cisneros-এর উদাহরণ কী প্রমাণ করে?|rc.3
Allende: একই setting। Cisneros: কোনোটাই এক না। দুজনের মিল কী কী আছে?|rc.7 rc.2
Rothbard: আগের economist-রা ভালো ছিলেন, তবু Smith-এর প্রভাব বেশি|rc.6 rc.7
নিজের স্বার্থে কাজ, অজান্তে সবার জন্য ন্যায্য ফল|rc.12
প্রথম বাক্য দুটো: virtue আর success-এর সম্পর্ক আছে কি?|rc.1
Vionnet-এর উদাহরণ দিয়ে কী দেখানো হচ্ছে: ভালো গুণ, তবু অজানা|rc.4
seal-এর মতো: রাতে কোথায়, দিনে কোথায়? পুরুষ নিয়ে আলাদা লাইনও দেখুন|rc.3
scientist না বললে পাঠক তাঁর কোন জিনিস নিয়ে সন্দেহ করবেন?|rc.4 rc.9
"humans inevitably fail to anticipate": Japan এখানে একটা উদাহরণ|rc.1
মূল কারণ: উপরের শ্রেণি গরিব, নিচের শ্রেণি ধনী|rc.12 logic.2
Conversely-এর পরের অংশ: রক্তপাতের সম্ভাবনা কীসে বাড়ল?|rc.3
Prinz Eugen কোথাকার ছিলেন, আর major power কারা?|rc.3 logic.6
দুটো ব্যাখ্যা: একটা ছোট করে দেখানো, অন্যটার পক্ষে প্রমাণ|rc.11 rc.7
idiom, film, পড়াশোনা: লাইন খুঁজুন। দুই পেশার মিল আলোচনা হয়েছে কি?|rc.10
free rider "problem" হতে হলে অনেকে এমন করায় ব্যবস্থাটা ভেঙে পড়তে হবে|rc.12
"In some cases": তাহলে অন্য ক্ষেত্রে?|rc.3
diverged মানে আগে এক ছিল। মত (Paabo) আর জানা তথ্য আলাদা করুন|rc.6 rc.7
critics তিন রকম আপত্তি তুলেছেন। archaeological শব্দটা খুঁজুন|rc.6 rc.7
কোন কোন কারণে echo হয় না, তালিকা করুন। শ্রোতার সংখ্যা কি আছে?|rc.10
anechoic মানে শব্দ শুষে নেয়। cathedral আর mountain কোথায় আছে?|rc.6 rc.2
"women are viewed as" মানে de Beauvoir নিজে মানেন না। বেছে নেওয়া আর চাপানো, কোনটাকে তিনি দোষ বলেন?|rc.6 rc.7
always শব্দটা দেখুন। freely chosen আর inflicted আলাদা|rc.6 rc.2
একজন দার্শনিক, তাঁর উপর প্রভাব, তাঁর ধারণা। ভাষা রাগী কি?|rc.1 rc.8
প্রথম বাক্যটাই প্রশ্ন: science আর non-science-এর পার্থক্য|rc.1
Galileo-র নিয়ম: ফল না মিললে hypothesis বাদ। Aristotle কী করেছিলেন?|rc.12 rc.3
উপন্যাস থেকে সমাজের ছবি|rc.1
ঘরে বসে স্বামীর সাথে কথা বলা কি লেখকের মতে যথেষ্ট?|rc.3 rc.7
প্রথম বাক্যে যুদ্ধ, আর "absent till night"। সমাজ আর উপন্যাস আলাদা রাখুন|rc.6 rc.3
ভুল প্রমাণ করতে হলে কী দেখতে হবে? কোনটায় সেটা দেখা অসম্ভব?|rc.12
Popper কেন এটাতে সময় দেননি, লেখক কি একমত?|rc.7
"first definition" আর "second definition": পার্থক্য দেখানো হচ্ছে|rc.4 rc.11
"To use an example from the theater"|rc.4
hegemony মানে বলপ্রয়োগ ছাড়া মেনে নেওয়ানো। কোনটা শুধু শক্তি?|rc.12 rc.10
Pitkin-এর quotation-এর ভেতরের শব্দ|rc.2
"outdated", "falls short": কোন বাক্যে?|rc.6
দুই পক্ষই ন্যায্যভাবে দেখানো হয়েছে। লেখক কি কাউকে জয়ী বলেছেন?|rc.1
উদাহরণের আগের বাক্য: prediction ঠিক, explanation দুর্বল|rc.4
electron আর stadium-এর আসন: কী বোঝাচ্ছে? evenly spaced কি লেখা আছে?|rc.6 rc.4
প্রথম বাক্য থেকেই বিষয় ঠিক হয়ে গেছে|rc.1
"constituents of ordinary matter" কার কথা?|rc.10
"zero resistance", আর প্রতিটা option-এর অতিরিক্ত দাবি খুঁজুন|rc.3 rc.8
exclusion principle কে মানে, কে মানে না?|rc.2
নিয়ম: দুজন একই অবস্থায় থাকতে পারে না। identical শব্দটা খুঁজুন|rc.12
Frey: পুরস্কার ছাড়া ভেতরের তাগিদ। তিনজনের কার লাভ নেই?|rc.12 rc.6
সমালোচনা অনেক, কিন্তু "useless" বলা হয়েছে কি?|rc.1 rc.8
Veblen, Sen, Tversky: কে কী বলেছেন মিলিয়ে নিন। proportional কি লেখা আছে?|rc.6 rc.7
repudiate = প্রত্যাখ্যান করা, নিন্দা করা|rc.9
শেষ বাক্যে Feyerabend-এর উদ্দেশ্য লেখা|rc.4 rc.7
প্রথম paragraph সমস্যা (apathy), দ্বিতীয়টা "is a response to that"|rc.11 rc.4
passive role-এর উল্টো: নিজে কিছু করার ক্ষমতা|rc.9
সংজ্ঞা: একই সাথে দেখেন আর তৈরি করেন|rc.12
"Even when performers move out into the audience" তাহলে কি যাওয়া যায়?|rc.10
tableau কোন form-এর, Image নাকি Forum?|rc.10 rc.2
inward, না outward? fusion কোথায় ঘটে?|rc.6 rc.2
heavy element → hydrogen cloud → নতুন তারা আর গ্রহ|rc.3
"overcoming outward ___": কোনটা মাধ্যাকর্ষণের বিপক্ষে?|rc.3
"to impress", আর পাশের "seemingly fragile" বাড়ি। Renaissance ideal মানে কি তখনই তৈরি?|rc.6 rc.3
একটা প্রজাতির ছোট দল, নতুন কী আবিষ্কার?|rc.1
"differs from other animal behavior where..." 28 female মানে কি সবাই?|rc.6 rc.3
canard মানে ভুল বলে ধরা ধারণা। "However" এর পরে কী দেখা গেল?|rc.2
holistic, non-corporeal: এক সত্তা, শরীরের বাইরে। NOT মনে রাখুন|rc.6 rc.10
Allied-দের আলাদা আলাদা উদ্দেশ্য। যুদ্ধের সময় আর যুদ্ধের পরে আলাদা করুন|rc.6 rc.3
প্রতি দেশের লাভটা আগে লিখুন, তারপর উল্টো তথ্য খুঁজুন|rc.6 logic.2
analogy আর Einstein দুটোই একই কথার জন্য: particle কীভাবে আচরণ করে?|rc.1
"deeply troubled by the idea of nature being ___"|rc.3 rc.7
box না খুললে জানা যায়? never শব্দটা দেখুন|rc.6 rc.8
দর্শক না জানলে lens থাকে না। scripted মানে improvisational কি?|rc.6 rc.3
প্রথম বাক্য: similar origins, very different approaches|rc.1
দুটোরই শেষ লক্ষ্য মানুষ কথা বলুক। antagonize কার বেলায় বলা?|rc.6 rc.7
প্রশ্নের উত্তর যে পারে না তাকে diploma: কী নিয়ে ব্যঙ্গ?|rc.3 rc.4
মূল নীতি: না জানলে মানুষ বেশি অংশ নেয়। উল্টো কী হতে পারে?|rc.6 logic.2
ক্ষতি, উপকার, নিয়ন্ত্রণ: তিনটার লাইন আলাদা paragraph-এ|rc.6 rc.2
seemingly মানে দেখতে এক রকম, আসলে আরেক রকম|rc.4 rc.9
ubiquitous, stymie, p53: তিনটা শব্দ ধরে মেলান|rc.6 rc.3
অল্প কয়েকটা phrase দিয়ে অসীম কথোপকথন: receptor কম হলে কী সমস্যা?|rc.4
analogy-র দুই পাশ বসান: phrases = receptors, conversation = ?|rc.12 rc.6
তিনটা দোষের তালিকা আছে। excessive focus আর insufficient attention উল্টো|rc.6 rc.2
বেশির ভাগ ছাত্রই যদি exception হয়, তাহলে শব্দটা ঠিক কি?|rc.4 rc.7
তিনি কী দিয়ে নিজেকে ঘিরে রাখেন, আর nature-কে কী ভাবেন?|rc.6 rc.3
naturalism-এর বৈশিষ্ট্য লিখুন: scientific, environment, heredity। Decadent-রাও করলে?|rc.6 logic.2
average দিয়ে কী হারিয়ে যায়?|rc.2
"single-cell" আর "distribution"। দ্বিতীয় option পুরোনো পদ্ধতির|rc.6 rc.3
civil war কার সাথে কার? NOT মনে রাখুন|rc.10
আগে শাসক, এখন সাহায্যপ্রার্থী|rc.3
মাথায় আঘাতের পরে কী বদলে গেল?|rc.4
director-এর মাথায় আরেক director, তার মাথায় আরেকজন...|rc.6 rc.4
Aristotle আর Descartes এক কারণে মানতেন, সবাই না। কোনটা যুক্তিতে নিশ্চিত?|rc.6 logic.6
"leaving the overall effects of the drug without evaluation"|rc.7 rc.2
কার উপর প্রভাব সবচেয়ে বেশি ছিল?|rc.3
মুখ চেনা আর মুখের ভাব চেনা এক জিনিস না|rc.10
originated with the Ashanti; "other animal-god characters"; কয়টা মহাদেশ?|rc.6 rc.3
P1: আবিষ্কার। P2: Why does it exist?|rc.1 rc.11
"Just an instant after the Big Bang"|rc.2
"accidentally stumbled", অন্য team-এর সাথে কথা বলতে হয়েছিল|rc.3
Sousa: phonograph মানুষকে গান শেখা থেকে সরাবে, আর রেকর্ড আন্তরিক না। এর উল্টো উদাহরণ?|rc.6 logic.2
national throat আর chest: কার গান গাওয়ার শক্তি?|rc.9
"completely determined by": এই কথাটা কোন বাক্যে?|rc.6
zero reflection ছাড়া ideal না। Doppler shift আর "extremely low" দেখুন|rc.6 rc.8
অন্য বিজ্ঞানের পদ্ধতি এখানে কাজে লেগেছে|rc.4 rc.9
universals থাকা উচিত, এর কারণ বলছে কোন বাক্য? শেষ দিকে দেখুন|rc.6
Gray-র দল data দিয়ে কী চ্যালেঞ্জ করছেন?|rc.3 rc.7
দুই তত্ত্ব, একটা পরীক্ষা, ফল কোনটার বিপক্ষে?|rc.1
relative velocity আর absolute velocity এক না|rc.10 rc.2
exactly as we observe = বদলায় না। only valid theory কি বলা হয়েছে?|rc.6 rc.3
বাতিল করা ধারণা: দেবতারা মিলে এক plan করেন। এর পক্ষে কী লাগবে?|logic.2 rc.7
historical conflict-এর বর্ণনায় unbiased মানে কোন পক্ষ নেওয়া হয়নি|rc.9
"certain boundaries", "own agenda", "beyond the gods"|rc.6 rc.3
একদল scatter করে, অন্যদল absorb করে তারপর longer wavelength|rc.2
290–320 nm-এর আলো পেলে absorber-এর electron কোথায় যায়?|rc.12 rc.3
wavelength কী দিয়ে ঠিক হয়, সেই বাক্যটা খুঁজুন (determined by)|rc.6
"For all we know": oral রূপেও Christian হতে পারে। King Arthur's court কি লেখা আছে?|rc.6 rc.3
"seemingly perfect Christian behavior is superficial": কাজ ঠিক, আর কী লাগবে?|rc.3
theory: pagan ভুল বোঝাবুঝির নিন্দা। pagan চরিত্রকে সোজাসুজি প্রশংসা করলে?|logic.2
তিনি কেন Persian-এর সাথে বিয়ে দিলেন? always শব্দটা দেখুন|rc.6 rc.3
দুটো ভুলের একটা না করলেও ফল একই হলে?|logic.2 logic.3
"more subdued appreciation for the details of American life"|rc.9 rc.3
quotation-এর আগের বাক্য কী দাবি করছে?|rc.4
যুদ্ধের আগে আর পরের রুচি আলাদা। কোনটা তাঁকে সাহায্য করেনি?|rc.10`,
"5lb-229": `Guideline কী চায়, আর board কী দিয়েছে? শুধু এতটুকু|logic.6
প্রমাণ: lottery হলো gambling। সিদ্ধান্ত: officials কিনবে না। মাঝের বাক্যটা লিখুন|logic.0 logic.2
তিন দিকে একটা ভালো হলে অন্যটা "best" থাকে কি? সবচেয়ে কম দাবি নিন|logic.6
ticket বেশি মানে কি দ্রুত চালায়, নাকি police বেশি দেখে?|logic.1 logic.3
সকাল আর বিকাল, কখন বেশি জাগা? উল্টে দেখুন|logic.1
ITEL-এর কারণ: ঝুঁকি নেওয়ার স্বাধীনতা। এটা কর্মীদের কাছে জরুরি কেন?|logic.2
চিহ্ন নেই মানেই কি মৃত? অন্য কারণে তিন সপ্তাহ না দেখা যেতে পারে?|logic.2 logic.3
বানানো সহজ, তবু ব্যবহার হয়নি। অসুবিধাটা জিনিসের কোন ধর্মে?|logic.4
একটা কারণ সরালে কি অন্য কারণ থাকে না?|logic.2 logic.3
লেখকের মতে উঁচু class-এ দুর্বলতা তৈরি হচ্ছে। কোন তথ্য বলে তা হচ্ছে না?|logic.2
"for the time being" আর "carefully rebuild": সময়ের পার্থক্য|logic.8
দাবি শহরের শিল্প-এলাকা নিয়ে, প্রমাণ beach নিয়ে। মানুষ কি ওখানে থাকতে চাইবে?|logic.2 logic.5
গবেষণায় ভালো ছিল high-quality outpatient care। সেটা কি দেওয়া হয়েছিল?|logic.4
কোন option-এর নিজের কথাটাই মানা কঠিন? বাকি চারটা যুক্তির আসল ত্রুটি|logic.0 rc.10
সূর্য আর বাতাস থেকে "stable" শক্তি পেতে কী ধরে নিতে হয়?|logic.1 logic.7
residue নেই surface-এ। কিন্তু ভেতরে?|logic.1
মানুষ জানলেও পারবে কি না, সেটা ভাবুন|logic.7
জিনিস X-এ সস্তা, তবু কেনে না। দেশে ফেরার পথে কী হয়?|logic.4
সব moisture কি plumbing থেকে? উল্টো দিকটাও ভাবুন: mold থেকে পানি?|logic.1 logic.3
লক্ষ্য: মানুষ বাড়া কমানো। building কম হলেও এক building-এ কত মানুষ?|logic.7
কাঁচামালের দাম বাড়লেও chocolate-এর দাম না বাড়তে পারে কখন?|logic.9
লাভ কমার কারণ কি আসলেই কাঁচামাল? অন্য কারণ খুঁজুন|logic.3 logic.2
দুই দল কি শুরু থেকেই একই লক্ষ্যের? farmer পরিবার নিয়ে ভাবুন|logic.5 logic.2
লক্ষ্য লাভ, আর safety-র খরচ আছে। তারা কী ধরে নিয়েছে?|logic.7 logic.1
শেষ বাক্য হলো পরামর্শ। bold অংশ দুটো কোন strategy-র পক্ষে?|logic.8
smoker-রা বেশি nervous। উল্টো দিক হতে পারে?|logic.3 logic.1
পরীক্ষা দিয়ে মানুষ আটকালে কাজ হবে শুধু যদি রোগ মানুষ থেকে ছড়ায়|logic.7
50% আর 30%। restriction কি পুরো ban ছিল? শর্তটা দেখুন|logic.5 logic.2
চারটা দুর্বল করে, একটা করে না। "whereabouts" নিয়ে কিছু বলে না কোনটা?|logic.2 rc.10
"Under the new law, motorists can be...": আগে কী ছিল?|logic.6
"greatest percentage change" কথাটা থাকা মানে সবার change কি সমান?|logic.6
লক্ষ্য মোট চিনি কমানো। machine-এ পানীয় ছাড়া আর কী বিক্রি হয়?|logic.7
সুস্থ হওয়ায় বিয়ে, নাকি বিয়ে হওয়ায় সুস্থ?|logic.3 logic.1
erroneously শব্দটা দেখুন। দ্বিতীয় bold কি তথ্য নাকি সিদ্ধান্ত?|logic.8
"পদ্ধতি ভুল ছিল" ছাড়া ভুল report-এর আর কী কারণ থাকতে পারে?|logic.1
1/3 of all seniors আর 1/3 of 80%: গুণ করে দেখুন|logic.5 logic.6
আইন কী নিষেধ করে, আর কর্মীরা কী পাচ্ছেন না?|logic.6
দেরিতে টাকা দিলে কোম্পানির কোনো লাভ আছে কি?|logic.2
America কম উৎপাদন করলে বাজারে মোট গম কমবেই?|logic.2 logic.3
mutation আগে, নাকি plague আগে?|logic.1 logic.3
গঠন: ভালো জিনিস, তবু না বলুন, তাতে অন্যরা ঠিক কাজ করতে বাধ্য হবে|logic.9
"past 5 years" আর "must"। শুধু লেখা শর্ত মেলান|logic.6
প্রমাণ গ্রামের, সিদ্ধান্ত শহরের। শহরে বাড়তি সমস্যা আছে কি?|logic.5 logic.2
Researchers believe: কারণ নাকি মত? শেষ বাক্য কীসের পক্ষে?|logic.8
শেষ বাক্যের পরামর্শ কে করবে? সেটা কাজ করে কি?|logic.7 logic.2
পাশ দিয়ে যাওয়া train: আগে কাছে আসে, পরে দূরে যায়। শ্রোতা কোন train-এ?|rc.12
ring হারালেও যদি কয়টা হারিয়েছে জানা যেত?|logic.1
immune system নিরীহ gluten-কে কী ভাবে? cure আর all শব্দ সাবধানে|logic.6
সিদ্ধান্ত: ভাষা রঙ চেনায় প্রভাব ফেলে না। কোন গবেষণা উল্টো দেখায়?|logic.2
"bad air" ভুল ধারণা থেকে এসেছে। দ্বিতীয় বাক্য কী বোঝায়?|logic.8
scientist-রা কেন বিদেশি company-তে গেলেন?|logic.6
critics-এর অভিযোগ: science-কে গুরুত্ব নেই। বিজ্ঞানের কারণেই mission বাদ হয়ে থাকলে?|logic.2
LEAST strengthens: কোনটা বরং ঝুঁকি কমার কথা বলে?|logic.2 rc.10
permit আছে এমন জায়গা আর নেই এমন জায়গা তুলনা করুন|logic.5 logic.2
$83 খরচ, কিন্তু মানুষগুলো কি এমনিতেই downtown-এ আসত?|logic.2 logic.3
tax কখন দেবেন: এখন, নাকি অবসরে। দুই সময়ের হার কি এক?|logic.9
71% আর 60%: যারা survey-র উত্তর দেয় তারা কেমন মানুষ?|logic.4 logic.5
symptom দেখা যাওয়ার আগেই ছড়ায়। কোন উপায় সেটাও ঠেকায়?|logic.7
লম্বা আর বেশি বেতন: দুটোরই আলাদা কোনো কারণ আছে কি?|logic.3 logic.2
লক্ষ্যের দুটো অংশ: teacher ধরে রাখা, আর মান। নতুন নিয়মে মানের ক্ষতি?|logic.7 logic.2
দুই দল executives, লেখক শেষে কার পক্ষে?|logic.8 rc.7
cigarette কমালেও শরীরে nicotine কি কমেছে?|logic.2 logic.5
diagnosed শব্দটা দেখুন। রোগ কম, নাকি ধরা পড়ে কম?|logic.1 logic.5
বাইরে খেললে ভালো আচরণ, নাকি ভালো আচরণের ছাত্ররাই বাইরে খেলে?|logic.3 logic.1
আলাদা কিনলে খরচ কমবে কি না, সেটা কীসের উপর নির্ভর করে?|logic.9
দাম variable cost-এর কত গুণ হলে খরচ ওঠে, আর আসলে কত গুণে বিক্রি হবে?|logic.4` });
