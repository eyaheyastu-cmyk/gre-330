// Manhattan 5 lb., ভাগ 1: Arithmetic, Fractions, Percents, Divisibility, Exponents, Number Properties
addCh(String.raw`
@fdp
# কোন কাজটা আগে
= Bracket → power → × ÷ (বাঁ থেকে ডানে) → + − (বাঁ থেকে ডানে)
সবচেয়ে বেশি ভুল হয় minus চিহ্নে। Bracket-এর আগে minus থাকলে ভেতরের সবগুলোর চিহ্ন উল্টায়।
? What is 20 − 2(3 − 7)² ÷ 4?
> Bracket: 3 − 7 = −4। Power: 16।
> 2 × 16 ÷ 4 = 8।
> 20 − 8।
! 12
? Which is greater, −4² or (−4)²?
> −4² মানে −(4²) = −16।
> (−4)² = 16।
! (−4)²
~ 12 ÷ 2 × 3 = 18, 2 না। × আর ÷ সমান মর্যাদার, বাঁ থেকে ডানে।
* 15 − (6 − (4 − 1)) :: 15 − 3 = 12
# Fraction-এর ভেতর fraction
দুই পথ। উপরের আর নিচের অংশ আলাদা করে এক fraction বানান, তারপর উল্টে গুণ। নাহলে সব ছোট হরের LCM দিয়ে উপর-নিচ গুণ করুন।
? Simplify [[1//2]] ÷ ([[1//3]] + [[1//4]]).
> LCM 12 দিয়ে উপর-নিচ গুণ: 6 আর 4 + 3।
! [[6//7]]
? If 6 ÷ (1 + [[2//x]]) = 4, what is x?
> 1 + [[2//x]] = [[6//4]] = 1.5।
> [[2//x]] = 0.5।
! 4
~ [[a//b + c]]-কে [[a//b]] + [[a//c]] করা যায় না। ভাঙা যায় শুধু উপরের যোগ।
* 3 ÷ [[1//5]] :: 15
# দুই দল মিলিয়ে কত ভাগ
এক দলের সংখ্যা ধরে নিন (হর দিয়ে ভাগ যায় এমন, যেমন 100 বা 60)। অন্য দলটা তার থেকে বের করুন। তারপর মানুষ গুনুন, percent না।
? 60% of the men and 30% of the women at a firm drive to work. There are half as many men as women. What percent of all the employees drive to work?
> মহিলা 100, পুরুষ 50।
> গাড়িতে: 30 + 30 = 60, মোট 150।
! 40%
~ 60% আর 30%-এর গড় 45% না। বড় দল গড়কে নিজের দিকে টানে।
* [[1//2]] of the boys and [[1//5]] of the girls sing; সমান সংখ্যক ছেলে-মেয়ে। মোট কত ভাগ? :: 10 + 10 জন ধরলে [[7//20]]
@number
# জানা factor থেকে কী নিশ্চিত
সংখ্যাটা জানা নেই, শুধু জানা কী দিয়ে ভাগ যায়। যে prime গুলো নিশ্চিত আছে সেগুলো লিখে রাখুন, বাকিটা "হয়তো"।
= n যদি 12 দিয়ে ভাগ যায়, n-এ অন্তত 2 × 2 × 3 আছে
? If n is divisible by 6 and by 10, must n be divisible by 60?
> 6 = 2 × 3, 10 = 2 × 5। একই 2 দুবার গোনা যাবে না।
> নিশ্চিত শুধু LCM: 30।
! না, n = 30
? If n is a positive integer and n² is divisible by 72, what is the largest integer that must divide n?
> 72 = 2³ × 3²। n²-এ প্রতিটা prime জোড়ায় থাকে, তাই n²-এ অন্তত 2⁴ × 3²।
> n-এ অন্তত 2² × 3।
! 12
~ "must" প্রশ্নে শর্ত মানে এমন সবচেয়ে ছোট সংখ্যাটা বসিয়ে যাচাই করুন।
* x, 8 দিয়ে আর y, 9 দিয়ে ভাগ যায়। xy অন্তত কোন সংখ্যা দিয়ে ভাগ যাবেই? :: 72
# Factorial আর লুকানো prime
= 5! = 5 × 4 × 3 × 2 × 1
10!-এ কয়টা 3 আছে জানতে 3, 6, 9 দেখুন: 3-এ একটা, 6-এ একটা, 9-এ দুটো। মোট চারটা।
? What is the greatest integer k for which 2^{k} is a factor of 8!?
> 2-এ 1টা, 4-এ 2টা, 6-এ 1টা, 8-এ 3টা।
! 7
? Simplify [[12!//10!]].
> 10! কাটা যায়, থাকে 12 × 11।
! 132
~ 6! ÷ 3! মানে 2! না। খুলে cancel করুন: 6 × 5 × 4 = 120।
* 15!-এ কয়টা 5? :: 5, 10, 15 থেকে 3টা
@exponent
# 10-এর power দিয়ে decimal সরানো
= × 10^{n} → point ডানে n ঘর। × 10^{−n} → বাঁয়ে n ঘর
একই সংখ্যা নানাভাবে লেখা যায়: 0.045 = 4.5 × 10^{−2} = 45 × 10^{−3}। সামনেরটা বড় হলে power ছোট হয়।
? If 0.0036 × 10^{x} = 3.6 × 10⁴, what is x?
> 0.0036 = 3.6 × 10^{−3}।
> x − 3 = 4।
! 7
? What is [[0.0008 × 10⁶//4 × 10^{−1}]]?
> উপর: 800। নিচ: 0.4।
! 2,000
* 52,000-কে 5.2 × 10^{?} :: 4
# শূন্য গোনা
প্রতিটা 2 × 5 জোড়া একটা 10। শেষে কয়টা 0, মানে কয়টা জোড়া হয়।
? How many zeros are at the end of 4⁵ × 25³?
> 4⁵ = 2^{10}, 25³ = 5⁶।
> জোড়া হয় 6টা।
! 6
? In the decimal form of [[7//2³ × 5⁶]], how many zeros come after the decimal point before the first nonzero digit?
> উপর-নিচে 2³ গুণ: [[56//10⁶]]।
> 0.000056।
! 4
~ 10⁶ দেখে 6টা শূন্য বলবেন না। উপরের সংখ্যাটা কয় digit সেটা বাদ যাবে: 6 − 2 = 4।
* 2⁷ × 5⁴-এর শেষে কয়টা 0? :: 4
`);
QS.push(
{id:"fdp13",t:"fdp",d:1,k:"ne",q:"What is the value of 30 − 3(2 − 6)² ÷ 8?",a:"24",e:"(−4)² = 16। 3 × 16 ÷ 8 = 6। 30 − 6 = **24**।"},
{id:"fdp14",t:"fdp",d:2,k:"qc",q:"The two quantities use the same number, 5.",A:"−5² + 30",B:"(−5)² − 20",a:2,e:"A: −25 + 30 = 5। B: 25 − 20 = 5। **সমান**।"},
{id:"fdp15",t:"fdp",d:3,k:"ne",q:"40% of the full-time staff and 70% of the part-time staff at a store walk to work. There are twice as many full-time staff as part-time staff. What percent of all the staff walk to work?",a:"50",e:"Part-time 100, full-time 200। হাঁটে 70 + 80 = 150, মোট 300। **50%**।"},
{id:"fdp16",t:"fdp",d:3,k:"ne",q:"If 10 ÷ (2 + [[3//x]]) = 4, what is x?",a:"6",e:"2 + [[3//x]] = 2.5, তাই [[3//x]] = 0.5, x = **6**।"},
{id:"number12",t:"number",d:3,k:"ne",q:"If n is a positive integer and n² is divisible by 200, what is the largest integer that must be a factor of n?",a:"20",e:"200 = 2³ × 5²। n²-এ অন্তত 2⁴ × 5², তাই n-এ 2² × 5 = **20**।"},
{id:"number13",t:"number",d:3,k:"ne",q:"What is the greatest integer k for which 3^{k} is a factor of 12!?",a:"5",e:"3, 6, 12-এ একটা করে, 9-এ দুটো: মোট **5**।"},
{id:"number14",t:"number",d:2,k:"ms",q:"The integer x is divisible by 15 and by 6. Which of the following must be factors of x? Select all that apply.",o:["10","18","30","90"],a:[0,2],e:"LCM 30, তাই নিশ্চিত শুধু 30 আর তার factor: **10, 30**। x = 30-এ 18, 90 চলে না।"},
{id:"number15",t:"number",d:2,k:"qc",q:"p is divisible by 4 and q is divisible by 14; p and q are positive integers.",A:"The least possible value of pq",B:"The least positive integer divisible by both 4 and 14",a:0,e:"A: 4 × 14 = 56। B: LCM = 28। **A বড়**।"},
{id:"exponent11",t:"exponent",d:2,k:"ne",q:"If 0.00052 × 10^{x} = 5.2 × 10³, what is x?",a:"7",e:"0.00052 = 5.2 × 10^{−4}। x − 4 = 3, x = **7**।"},
{id:"exponent12",t:"exponent",d:3,k:"ne",q:"How many consecutive zeros are at the end of the integer 8⁴ × 125³?",a:"9",e:"8⁴ = 2^{12}, 125³ = 5⁹। জোড়া হয় **9**টা।"},
{id:"exponent13",t:"exponent",d:3,k:"ne",q:"When [[3//2⁵ × 5⁷]] is written as a decimal, how many zeros come after the decimal point before the first nonzero digit?",a:"5",e:"উপর-নিচে 2² গুণ: [[12//10⁷]] = 0.0000012। শূন্য **5**টা।"},
);
addHint({
"5lb-289": `Bracket-এর আগে minus, ভেতরের চিহ্ন উল্টায়|fdp.10
আগে bracket, তারপর গুণ। Minus কয়টা?|fdp.10
× আর ÷ বাঁ থেকে ডানে|fdp.10
সবচেয়ে ভেতরের bracket থেকে শুরু|fdp.10
হিসাব ছাড়াই: দুটো কি একই জিনিস?|qc.1
−2³ আর (−2)² আলাদা করে|fdp.10
5² বের করে আনুন|exponent.3
B-তে bracket খুলুন|fdp.10 qc.1
Bracket-এর ভেতরে × আগে|fdp.10
শুধু সামনের সংখ্যা মেলান, শূন্য সমান|qc.1 exponent.7
কোন column গুলো কেটে যায়? বাকিটা যোগ|function.4
প্রথম 4 সপ্তাহ লিখুন, pattern দেখা যাবে|function.9 function.5
দুই গল্প 1 শব্দে কত cent?|ratio.4
আয় − ভাড়া (4 দিন) − mile খরচ|wordp.6
কে কোন দলে? 4 বছরের জন free|data.0
সবাই child হলে $36, প্রতি adult-এ $3 বাড়ে|wordp.0
দশমিকের ঠিক পরের ঘরটা tenths|fdp.2
Tens আর tenths আলাদা ঘর|fdp.2
পুরো বছর গুনুন, শেষ জন্মদিন পার হয়েছে কি?|qc.5
May-তে 31 দিন, প্রতি 6-এ 1টা free|fdp.4 number.6
300 foot-কে inch বানান, নতুন foot দিয়ে ভাগ|ratio.4
Pedro-র মোট বদল: −2 + 5|algebra.6
বাকি 24 জন সবচেয়ে কম দিলে শেষজন সবচেয়ে বেশি|stats.8
13 জনে 60, বাকি সবাই যত সমান|stats.8
এক tissue-র দাম, দুই box-এ|ratio.4
Pint থেকে gallon, তারপর [[3//10]]|ratio.4 fdp.0
Kilogram থেকে pound-এ × নাকি ÷?|ratio.4
C = 30 বসিয়ে উল্টো দিকে সমাধান|algebra.0
12 ঘণ্টা = 720 minute। তারপর তুলনা|ratio.4 qc.1
Liter → gallon → mile → kilometer|ratio.4
আগে inch, তারপর area|ratio.4
1 ঘণ্টা = 3,600 second|ratio.4
দুটোকেই gram করুন|ratio.4
মোট foot → yard, উপরের পূর্ণ সংখ্যা|ratio.4
5,500 million ÷ 75 million|exponent.7 data.4
4,500 million ÷ 1.75 million|exponent.7 ratio.2
70 trillion ÷ 7 billion|exponent.7 data.4
সময় = দূরত্ব ÷ গতি, দুবার, তারপর range|wordp.1 stats.3`,
"5lb-408": `60 হর ধরলে সব মেলে|fdp.0
চিহ্ন আর আকার অনুমান করুন|fdp.0 fdp.1
Limerick → Cairo → Halifax, উল্টো পথে ভাগ|fdp.0 algebra.0
26 জন মোটের কত ভাগ? 1 থেকে বাকিগুলো বাদ|fdp.0
এক dose-এ মোট কত ounce?|fdp.0
Notebook = [[1//4]]-এর [[1//6]]|fdp.0
Point কয় ঘর সরল, power সেটা শোধ করছে?|exponent.7
আগে সোজা decimal লিখুন|exponent.7
10-এর এক-পঞ্চমাংশ কত?|fdp.0
x = y = 1, তারপর 2, 2 বসান|qc.2 fdp.0
Prime-এ ভেঙে cancel করুন, গুণ করবেন না|fdp.0 number.3
ভাগের ভাগ: 12 জন ধরুন|algebra.6 fdp.0
আগে red convertible, তারপর 1 থেকে বাদ|fdp.0
এক pie = 8 টুকরো|fdp.0
[[21//49]] ছোট করুন, দ্বিগুণ করুন, decimal|fdp.3 fdp.1
B-কে দুই ভাগে ভাঙুন|qc.1 fdp.0
নিচের দিকটা আগে, আলাদা করে|fdp.11
A-তে 8টা, B-তে 16টা ধরুন|algebra.6 fdp.3
সংখ্যা বসান: Gina-র কালো বেশি, পরে সাদা বেশি|qc.2
প্রতিটা bowl মোট soup-এর অর্ধেক|fdp.0
× [[1//2]], x-এর power বদলায় না|fdp.0
ভাগ মানে উল্টে গুণ|fdp.11
Root গুলো এক করুন, prime-এ ভাঙুন|exponent.4
সবার হর 8xy করুন, তারপর factor|fdp.0 algebra.3
Hundredth-এ কে উপরে তুলল?|fdp.2
নিচের যোগটা আগে এক fraction|fdp.11
প্রতিটাকে prime-এ ভেঙে cancel করুন|number.3
7.58 + 0.00333...|fdp.8
A আর B-তে root এক করে cancel করুন|exponent.4 qc.1
√2 × √3 = √6 হর বানান|exponent.5
প্রতিটা পদ আগে আলাদা ছোট করুন|fdp.0 exponent.0
Nuts মোট − nuts আর fruit দুটোই|prob.7 fdp.0
Junior আর senior-এর সংখ্যা ধরুন|fdp.12
মহিলা 100, পুরুষ 40|fdp.12
দুই পাশ ছোট করুন, চিহ্ন জানা আছে কি?|exponent.0 qc.2
[[24//3√2]] আগে ছোট করুন|exponent.5
[[1//2]] + [[1//m]] এক করুন|fdp.0 qc.1
x = n + d লিখুন। √2 বসিয়ে দেখুন|exponent.5 qc.2
আগে সবগুলোর decimal মান|fdp.2 fdp.10
তিনটার চিহ্ন? তারপর −1-এর চেয়ে বড় মাপের কারা|inequality.5 fdp.1
[[1//3]], [[1//5]], [[1//7]]... চক্র কত লম্বা?|fdp.8
(a − b)² + (a + b)², মাঝের পদ কাটে|algebra.3
নিচের পুরোটা 3-এর সমান|fdp.11
rs = √3 যত জায়গায় পারেন বসান|exponent.4 algebra.2
উল্টে গুণ, তারপর root এক|exponent.4 fdp.11
দুটোকেই 1 + কিছু লিখুন। চিহ্ন?|qc.1 inequality.5
উপর-নিচে গুণ করে 10-এর power বানান|exponent.8 fdp.1
p-র চিহ্ন জানা নেই|inequality.0 qc.2
y − 2x আর 2x − y উল্টো চিহ্ন|fdp.11 algebra.3
উপর আর নিচ আলাদা, তারপর উল্টে গুণ|fdp.11
2.5⁴ আর 3.5⁴-এর কাছাকাছি|exponent.4`,
"5lb-443": `"as a percent of" আর "increase" এক না|fdp.4 fdp.5
Lorena-র 80% = Ken-এর 120%|fdp.6
0.88 × 1.18 বনাম 0.87 × 1.19|fdp.6
x%-এর y আর y%-এর x|fdp.4 qc.1
Roselba > 2 × Jane, percent একই|qc.1 fdp.4
দুটো গুণক: 2.5 আর 3.5|fdp.6
0.84 × 1.16 কি 1?|fdp.6
0.05x = 12|fdp.4
ডান-বাঁ দুদিকেই 100 cancel করুন|fdp.4
[[x//100]] × 13 = 39|fdp.4
14 ÷ 56|fdp.5
[[1//4]] × 30 = [[3//4]]x|fdp.4 fdp.3
বদল ÷ পুরোনোটা|fdp.5
63 হলো x-এর 70%|fdp.6
কত কমল ÷ 75|fdp.5
2.3 × 0.15 × 400|fdp.4
আগে 45% of 80, তারপর 24 থেকে বৃদ্ধি|fdp.4 fdp.5
0.1 × 0.3 × x = 12|fdp.4
y কেটে যাবে|fdp.4
a = 100 ধরুন|algebra.6 fdp.4
1.2 × 0.75 × 1.6|fdp.6
0.9-কে 5 বার গুণ, 0.5-এর সাথে|fdp.6
এক kisti কত? 18-এ কয়টা?|fdp.4 wordp.0
100 → 50 → ?|fdp.6
200,000 × 0.6 × 0.8|fdp.6
1.5 × 1,000 বনাম 0.8 × 1,800|fdp.6
দুই পাশ আলাদা হিসাব, তারপর ভাগ|fdp.4
1.2 × 0.85 × 1.07|fdp.6
Nora $2 হলে Mary-র কত cent?|algebra.6 fdp.5
দুটো সংখ্যা আগে বের করুন|fdp.6 fdp.5
30 দিনে 10 বার দ্বিগুণ। বৃদ্ধি = নতুন − 1 গুণ|function.5 fdp.5
0.85x = 612|fdp.6
40%-এর base আর 30%-এর base আলাদা|fdp.6 fdp.4
0.65 × 1.1ⁿ > 1, n বসিয়ে দেখুন|fdp.7
100 ধরুন, বাকি 30-এর 30% যায়|algebra.6 fdp.6
গুণের ক্রম বদলালে কী হয়?|fdp.6
0.9x − 10 বনাম 0.9(x − 10)|fdp.6 qc.1
দামি bean 10টা × $5, 60 দিয়ে ভাগ|fdp.4
মোট 100: coffee 5 → 10, ফল কত থাকল?|algebra.6 ratio.0
200 × 0.85 + 35|fdp.6 fdp.5
দুই বছরের executive মহিলা আলাদা বের করুন|fdp.4 fdp.5
মেয়ে 100, ছেলে 80|fdp.12
A: 400 × 0.75 × 1.1|fdp.6
নতুন bill 12 + 1, tip আগের মতো 20%|fdp.4
Store Z কত percent? সেটাই 20টা|fdp.4
q = 8 ধরুন|algebra.6 fdp.4
পুরোনো class-এ উপরে কয়জন? নতুনদের মধ্যে?|stats.6 fdp.12
x-এর সীমা ভাবুন, দুই পাশ ছোট করুন|fdp.4 qc.2
2000 → 2001 গুণকটা 2004-এ লাগান|fdp.5 data.5
y = 200x|fdp.4
Tax-এর পরে বাকি 4,000|fdp.4
80 × 1.15 ÷ 4|fdp.6
1.25 × কত = 1?|fdp.6
পানি 20 ounce বদলায় না|wordp.4
100টা খেলা ধরুন: 80 আর 20|fdp.12
0.004 × 0.04 × 1.25|fdp.4 fdp.2
Seltzer বদলায় না, মোট বাড়ে|wordp.4
100টা shirt, বাকি 50-এর 30%|algebra.6
80%-এর 80%|fdp.4
শুধু দুটো মাপ বাড়ে: 1.1 × 1.1|fdp.6 circle.6
Area 4 গুণ মানে বৃদ্ধি কত?|fdp.5 circle.2
35% থেকে 5%, তারপর 20%|fdp.3 fdp.4
6 minute = 2 ধাপ পেছনে|fdp.6 function.5
69 ÷ 0.75 ÷ 1.15|fdp.6
90 আর 150-এর কাছে মান বসিয়ে দেখুন|fdp.6 qc.2
0.8 × 1.25 দেখুন|fdp.12 qc.5
x = [[y//100]] × z থেকে উল্টো অনুপাত|fdp.4 algebra.0
240 বনাম 180|fdp.5
Oil = 20-এর 35%। সেটাই tank-এর 40%|fdp.4
"200% larger" মানে 3 গুণ|fdp.5 wordp.4
150 × 1.6 থেকে 192|fdp.5
"150% greater" মানে 2.5 গুণ|fdp.5
প্রতিটার aluminum gram-এ, তারপর মোট|wordp.4
লাভ 32টা। মোট কত হলে অর্ধেক?|fdp.4
3 vote = 5% বৃদ্ধি, তাহলে আগে কত?|fdp.5
Sesame যোগে মোটও বাড়ে|wordp.4
x%-এর y = y%-এর x|fdp.4
100টা boat, used আর new-এর ছক|prob.7 algebra.6
306 আর 252: পুরো দাম মিলিয়ে দেখুন|fdp.6 data.0`,
"5lb-487": `65-এর factor গুনুন|number.3
"number" লেখা, integer না!|qc.2 number.0
Odd সংখ্যার even factor হয়?|number.1
Factor বনাম prime factor|number.3
LCM বড়টার সমান বা বেশি|number.4 qc.5
তিনটার LCM|number.4
18 = 2 × 3²|number.3
31 prime, 32 শুধু 2 দিয়ে|number.2 number.3
GCF বের করে তার factor গুনুন|number.4 number.3
GCF of 4,000 আর 180|number.4
LCM 42, তার বেশি নিশ্চিত না|number.9
4 factor-ওয়ালা এক digit: 6 আর 8|number.3
সবচেয়ে বড় square = GCF|number.4
2 × 3 × 11 ধরে factor লিখুন|number.3
m = 8, 16, 24 বসান|number.6 qc.2
x = 4, 10, 16... কোনটা দিয়ে কখনও যায় না?|number.6 number.9
64 = 2⁶ = 4³ = 8² = 64¹|exponent.2
k-তে ঠিক তিনটা 2|number.9
2⁴ × b|number.3
b + d = 4(a + c) + 4|number.6 algebra.2
210-এর factor 16টা, 42-এর multiple কয়টা?|number.3 prob.3
Poodle = 4-এর multiple, show dog = 7-এর|prob.7 number.4
কার দুটো আলাদা prime আছে?|number.3
পাশের সংখ্যায় common factor থাকে না|number.7 algebra.6
দুটো remainder আলাদা|number.6
x = 18, y = 12 বসান, পরে x = 18, y = 36|number.9
pq অন্তত 42|number.9 number.3
rs অন্তত 90|number.9 number.3
t²-এ অন্তত 2⁴|number.9
3 বের করে আনুন: 3(...)|number.9 number.5
463 ÷ 4-এর remainder|function.6
100 ÷ 7-এর remainder|function.6
x = 7h + 3|number.6
3.7 = [[37//10]], নিচ 10-এর multiple|ratio.0 number.9
x = 10y + 4, 5 দিয়ে ভাগ|number.6
Units digit-এর চক্র|number.7
Divisor remainder-এর চেয়ে বড় হতেই হবে|number.6
n³-এ prime তিনটা করে থাকে|number.9
10!-এ 3 আর 5 গুনুন|number.10
শূন্য মানে 2 আর 5, 99-এ আর কী?|number.3
মোট তিনটা 3 লাগবে, digit sum দেখুন|number.5 number.3
12-তে দুটো 2, আর চারটা দরকার|number.9 number.3
3^{x − 5} ÷ 5-কে terminating রাখতে কী লাগে?|exponent.0 exponent.8
Prime হতে মাত্র একটা power 1, বাকি 0|number.2 exponent.1`,
"5lb-510": `25 = 5²|exponent.2
216 = 6³|number.3 exponent.2
গুণে root এক করা যায়|exponent.4
যোগে root এক করা যায় না|exponent.4
88,000-কে square করুন|exponent.4 data.4
5,000 = 5 × 10³|number.3
9 = 3²|exponent.2
80-তে কয়টা 2? x কত হতে পারে|number.3 qc.2
সব 3 আর 10-এ ভাঙুন|exponent.2
∛m-এর মান আগে|algebra.2
নিচ থেকে একটা একটা করে উল্টান|exponent.1 fdp.11
উপরেরটার জায়গায় 4x² বসান|algebra.2
সবচেয়ে ভেতরের √4 থেকে বের হন|exponent.4
[[n//√n]] = √n|exponent.5
x^{2 − 1/3} = 9x|exponent.0 exponent.1
প্রতি ঘর [[2//5]], তারপর cube|fdp.9 exponent.1
2^{96} বের করে আনুন|exponent.3
2^{k} বের করে আনুন|exponent.3
81 = 9², দুটোকে 9-এর power করুন|exponent.2 qc.1
5^{k + 1} = 5 × 5^{k}|exponent.0
9 = 3²|exponent.2
x^{14} = (x⁷)²|exponent.0
Root মানে fraction power|exponent.1
সব 2 আর 5-এ ভাঙুন|exponent.2 exponent.1
ভাগে power বিয়োগ, minus সাবধান|exponent.0 exponent.1
12-এর কোন power odd?|exponent.1 number.1
[[5//2]] − [[1//2]]|exponent.1
দুই পাশ 10-এর power-এ লিখুন|exponent.7
10⁴ বের করে আনুন|exponent.3
নিচে a² − b²|exponent.5 algebra.3
4 = 2², 9 = 3²|exponent.2 exponent.1
27 আর 9 রেখে বাকিটা 10-এর power|exponent.7
[[1//2]] + [[1//3]]|exponent.1
[[2//3]] + [[5//4]]|exponent.1
n আর m সোজা decimal-এ|exponent.7
40^{48} বের করে আনুন|exponent.3 exponent.7
x^{3/2} = x × কী?|exponent.1
Prime-এ ভেঙে জোড়া বের করুন|exponent.4
2 আর 5-এর জোড়া গুনুন|exponent.8`,
"5lb-533": `C কোন পাশে বলা নেই|fdp.9 qc.2
সমান ফাঁকে mean = median|number.7
1, 3, 5, 7 বসান|number.7 number.1
জোড়া করুন: (1, 2), (3, 4)...|function.4 qc.1
Odd কয়টা থাকলে যোগফল odd?|number.1
5! আর 6! দুটোই even|number.10 number.1
14-এর multiple গুনুন|number.8 number.4
b positive হলে, b negative হলে|inequality.5
m-এর চিহ্ন ধরে দুই case|inequality.5
b²c > 0 থেকে c-র চিহ্ন|inequality.5
b-র মান জানা যায় কি? −1, 0, 1 বসান|qc.2
x = 3, y = −3 বসান|inequality.3 exponent.4
কোনটায় একটাও even factor নেই?|number.1
চিত্রে কে কোথায়? চিহ্ন ধরুন|inequality.5 qc.2
b, c, d positive-ও হতে পারে|inequality.5
x² positive, তাই y = 2|inequality.5 algebra.4
10^{11} even, 3^{13}-এ 3 আছে|number.6
(−1)-এর odd আর even power|inequality.5
Even power → 1। B-র চিহ্ন?|inequality.5
পরপর তিনটার একটা 3-এর multiple|number.7 number.9
xz = 9 → z odd|number.1
a²c < 0 থেকে c-র চিহ্ন|inequality.5
C, B-র দুই পাশেই হতে পারে|fdp.9
Sum = গড় × সংখ্যা|stats.0
সংখ্যা × (প্রথম + শেষ) ÷ 2|function.4
মাঝে 22 আর 23, দুপাশে 9টা করে|number.7
কোন দুটো সংখ্যা বাড়তি?|function.4
m আর n-এ common সব cancel করুন|number.10
y² হবে 36-এর square factor। Negative-ও!|number.3 exponent.4
তিনটাই জানা: 2, 4, 6|stats.3 stats.0
x = −1, y = 0.5 বসান|exponent.6 inequality.5
Range সবসময় 2। গড়?|stats.3 qc.2
সব x দিয়ে লিখুন। x = 0 হলে?|algebra.2 qc.2
xy = 4, x > 4y|number.2 inequality.6
abc odd মানে তিনটাই odd, d?|number.1
a < −2c আর b < a|inequality.2
n = 3 আর n = 4-এর set বানান|stats.2 qc.2
√x prime আর x even → x একটাই|number.2
fg odd, তাই h?|number.1
yz < 0 আর xyz ≥ 0 থেকে x|inequality.5
x = 4 না −4? শর্তে বসান|exponent.4 inequality.0
2 আর 5-এর power সমান করুন|exponent.8
x = 1 বসান|number.1 algebra.6
x = 6 আর x = −6|inequality.4 qc.2
a অন্তত 2|exponent.6 inequality.6
p আর w কারা হতে পারে?|number.2
x = 23 × 6k|number.9
|x| > |y|, x কি negative হতে পারে?|inequality.3
ছোটটা n ধরুন|number.7 algebra.0
প্রতিটা ভাগ integer থাকে কি? x = 2, 3|number.9 algebra.6
k = 19 × 18 × 17|number.10 number.3
4⁶25⁵ = 4 × 100⁵|exponent.8
234 ÷ 5-এর remainder|function.6
7-এর units digit: 7, 9, 3, 1|number.7
তিনটার units digit আলাদা, তারপর যোগ|number.7` });
Object.entries({
fdp: `Order of operations|Parentheses, powers, × and ÷ left to right, then + and − left to right. A minus sign in front of parentheses flips every sign inside.
Fractions inside fractions|Multiply top and bottom by the LCM of the small denominators, or combine each part and flip.
Combining two groups|Choose a size for one group, find the other, and count people rather than averaging percents.`,
number: `What a known factor guarantees|List the primes that must be there. Being divisible by a and b guarantees only their LCM.
Factorials and hidden primes|Expand and cancel. Count a prime once for every time it appears in the factors.`,
exponent: `Shifting decimals with powers of 10|Multiplying by a positive power of 10 moves the point right; a negative power moves it left.
Counting zeros|Each pair of 2 and 5 makes one zero at the end.` }).forEach(([k, v]) => EN[k].push(...v.split("\n").map(l => [l.slice(0, l.indexOf("|")), l.slice(l.indexOf("|") + 1)])));
QS.forEach(q => { Q[q.id] = q; });
