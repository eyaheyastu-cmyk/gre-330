// Manhattan 5 lb., ভাগ 2: Algebra, Inequalities, Functions, Word Problems, Two-Variable, Rates and Work
addCh(String.raw`
@algebra
# উল্টো চিহ্ন আর বড় power ভাঙা
= [[a − b//b − a]] = −1 (a আর b সমান না হলে)
যেকোনো জোড় power-ই একটা square: x⁸ = (x⁴)²। তাই x⁸ − y⁸ ভাঙে (x⁴ + y⁴)(x⁴ − y⁴)-এ, আর দ্বিতীয়টা আবার ভাঙে।
? Simplify [[x² − 16//4 − x]] for x ≠ 4.
> উপর: (x + 4)(x − 4)।
> (x − 4) ÷ (4 − x) = −1।
! −x − 4
? Simplify [[a⁴ − b⁴//a² + b²]].
> a⁴ − b⁴ = (a² + b²)(a² − b²)।
! a² − b², মানে (a + b)(a − b)
~ [[x² + 5//x]]-এ x কাটা যায় না। কাটা যায় শুধু পুরো উপরের আর পুরো নিচের common গুণক।
* [[3 − y//y − 3]] :: −1
# এক শিকলে তিন variable
a = 2b = 4c দেখলে সব একটা variable দিয়ে লিখুন। সবচেয়ে ছোটটা ধরলে fraction আসে না।
= a = 2b = 4c → b = 2c, a = 4c
? If x = 3y = 6z and z = 5, what is x + y?
> x = 30, 3y = 30 → y = 10।
! 40
? If p = 3q = 6r and p, q, r are integers, which is greater, p or r?
> p = 6r। r = 1 হলে p বড়।
> r = 0 হলে সমান, r = −1 হলে r বড়।
! বলা যায় না
~ 2b = 4c মানে b বড়, এটা সত্যি শুধু positive হলে। 0 আর negative বসিয়ে দেখুন।
* 2a = 5b = 10। ab = ? :: 5 × 2 = 10
@inequality
# ডানেও x থাকলে যাচাই করুন
|x − 1| = 2x − 5 এর মতো প্রশ্নে দুই case করুন, তারপর প্রতিটা উত্তর মূল সমীকরণে বসান। ডান পাশ negative হলে সেই উত্তর বাদ।
? If |x − 1| = 2x − 5, what is x?
> Case 1: x − 1 = 2x − 5 → x = 4। ডান পাশ 3, ঠিক আছে।
> Case 2: x − 1 = −2x + 5 → x = 2। ডান পাশ −1, বাদ।
! 4
~ Absolute value কখনও negative হয় না। তাই |y| ≤ −3x লেখা থাকলেই বোঝা যায় x ≤ 0।
* |x + 2| = −3-এর কয়টা উত্তর? :: একটাও না
# হরের চিহ্ন জানা নেই
= [[a//b]] > 0 মানে a আর b একই চিহ্নের। কে positive, সেটা জানা নেই।
[[a//b]] > [[c//d]] থেকে সোজা ad > bc লেখা যায় না। bd negative হলে চিহ্ন উল্টায়। দুই case দেখুন, বা সংখ্যা বসান।
? If [[x//y]] > 2, must x > 2y be true?
> y = 1, x = 3: সত্যি।
> y = −1, x = −3: −3 > −2, মিথ্যা।
! না
? If a²b < 0, which signs are known?
> a² positive, তাই b negative।
> a শুধু 0 না, চিহ্ন অজানা।
! শুধু b < 0
* [[m//n]] < 0 হলে mn-এর চিহ্ন? :: negative
@function
# অজানা k আগে বের করুন
Formula-তে constant থাকলে কাজ দুই ধাপে: জানা তথ্য বসিয়ে k, তারপর নতুন তথ্য বসিয়ে উত্তর।
? The cost C, in dollars, of printing n posters is C = 20 + kn. Printing 30 posters costs $95. What does printing 50 posters cost?
> 95 = 20 + 30k → k = 2.5।
> 20 + 125।
! $145
? A score is given by s = [[k × w//t]]. When w = 12 and t = 4, s = 15. What is s when w = 10 and t = 2?
> 15 = 3k → k = 5।
> 5 × 10 ÷ 2।
! 25
~ Minute আর hour মিলিয়ে ফেলবেন না। Formula যে একক চায় সেটাতে আগে বদলান।
* y = k√x, x = 9-এ y = 12। x = 25-এ? :: k = 4, তাই 20
@wordp
# শুধু পূর্ণ সংখ্যা চলে
টিকিট, মানুষ, জোড়া মোজা, এগুলো ভাঙা হয় না। 3x + 5y = 41 ধরনের সমীকরণে দামিটার 0, 1, 2... বসিয়ে দেখুন কোনটায় বাকিটা পূর্ণ আসে।
? Pens cost $3 and notebooks cost $5. Sam spends exactly $41. What is the greatest number of items Sam can buy?
> বেশি জিনিস চাইলে সস্তাটা বেশি।
> Notebook 1 হলে 36 ÷ 3 = 12।
! 13
? Each guest gave at least $35 and $900 was collected. What is the greatest possible number of guests?
> 900 ÷ 35 = 25.7...
! 25
~ সর্বোচ্চ মানুষ চাইলে নিচের দিকে, কয়টা বাস লাগবে জানতে চাইলে উপরের দিকে round করুন।
* 100 জন, প্রতি van-এ 8 জন। কয়টা van? :: 13
# লোক × সময় = কাজ
সবার গতি সমান হলে মোট শ্রম মাপুন: worker × hour। কাজ দ্বিগুণ হলে শ্রমও দ্বিগুণ।
= [[লোক × সময়//কাজ]] দুই ক্ষেত্রে সমান
? 6 printers finish 180 pages in 5 minutes. How long do 4 such printers need for 240 pages?
> একটা printer এক minute-এ: 180 ÷ 30 = 6 page।
> 4টা: minute-এ 24।
! 10 minute
? 5 workers build 5 tables in 5 days. How many workers build 30 tables in 10 days?
> একজন 5 দিনে 1টা, 10 দিনে 2টা।
! 15
~ লোক বাড়লে সময় কমে, কাজ বাড়লে সময় বাড়ে। গুণ না ভাগ, আগে এটা ভাবুন।
* 8 জন 6 দিনে যা করে, 12 জন কত দিনে? :: 4
# দাম ধাপে ধাপে বদলালে
প্রথম কিছু একদামে, তারপর আরেক দামে। দুই অংশ আলাদা লিখুন, শেষে যোগ।
? Parking costs $5 for the first hour and $2 for each additional half hour. What does 4 hours cost?
> প্রথম ঘণ্টা 5।
> বাকি 3 ঘণ্টা = 6টা half hour = 12।
! $17
? A worker earns $10 for each of the first 50 items and $14 for each item after that. Total pay was $780. How many items?
> প্রথম 50টা: 500। বাকি 280।
> 280 ÷ 14 = 20।
! 70
~ "$2 bonus per item over 50" মানে 50-এর পরেরগুলোতেই, সবগুলোতে না।
* প্রথম mile $4, পরে প্রতি mile $3। $25-এ কত mile? :: 1 + 7 = 8
`);
QS.push(
{id:"algebra12",t:"algebra",d:3,k:"mc",q:"If x ≠ 3, then [[2x² − 18//3 − x]] =",o:["2x + 6","−2x − 6","2x − 6","−2x + 6","−2"],a:1,e:"উপর: 2(x + 3)(x − 3)। (x − 3) ÷ (3 − x) = −1। তাই **−2x − 6**।"},
{id:"algebra13",t:"algebra",d:2,k:"qc",q:"2a = 3b = 12c, and a, b, and c are integers.",A:"a",B:"b",a:3,e:"a = 6c, b = 4c। c = 1-এ A বড়, c = 0-তে সমান। **বলা যায় না**।"},
{id:"algebra14",t:"algebra",d:3,k:"ne",q:"If x² + y² = 29 and x + y = 7, what is the value of xy?",a:"10",e:"(x + y)² = 49 = 29 + 2xy, তাই xy = **10**।"},
{id:"inequality11",t:"inequality",d:3,k:"ne",q:"If |2x − 3| = x + 6 and x < 0, what is x?",a:"-1",e:"2x − 3 = x + 6 → 9, negative না। 2x − 3 = −x − 6 → x = −1, ডান পাশ 5, ঠিক। **−1**।"},
{id:"inequality12",t:"inequality",d:3,k:"ms",q:"If [[a//b]] < 0 and a²c > 0, which of the following must be true? Select all that apply.",o:["ab < 0","c > 0","ac > 0","bc < 0"],a:[0,1],e:"ভাগের চিহ্ন আর গুণের চিহ্ন এক, তাই ab < 0। a² positive, তাই c > 0। a বা b-র একার চিহ্ন অজানা। **ab < 0, c > 0**।"},
{id:"function14",t:"function",d:2,k:"ne",q:"The cost, in dollars, of a ride of m miles is given by C = k + 1.5m, where k is a constant. A 6-mile ride costs $13. What is the cost, in dollars, of a 10-mile ride?",a:"19",e:"13 = k + 9 → k = 4। 4 + 15 = **19**।"},
{id:"wordp12",t:"wordp",d:3,k:"ms",q:"Small boxes hold 4 cups and large boxes hold 7 cups. Exactly 40 cups are packed in full boxes. Which of the following could be the total number of boxes used? Select all that apply.",o:["6","7","8","10"],a:[1,3],e:"4s + 7l = 40। l = 0 → s = 10 (মোট 10)। l = 4 → s = 3 (মোট 7)। আর কোনো পূর্ণ সংখ্যা নেই। **7, 10**।"},
{id:"wordp13",t:"wordp",d:2,k:"ne",q:"Eight identical machines make 240 parts in 6 hours. How many hours do 5 of these machines need to make 100 parts?",a:"4",e:"এক machine ঘণ্টায় 240 ÷ 48 = 5। 5টা ঘণ্টায় 25। 100 ÷ 25 = **4**।"},
{id:"wordp14",t:"wordp",d:2,k:"ne",q:"A shop pays $9 for each of the first 40 shirts it buys and $7 for each additional shirt. If it paid $500 in all, how many shirts did it buy?",a:"60",e:"প্রথম 40টা 360। বাকি 140 ÷ 7 = 20। মোট **60**।"},
{id:"wordp15",t:"wordp",d:3,k:"qc",q:"Nine workers finish a job in 8 days, all working at the same constant rate.",A:"The number of days 6 workers need for the same job",B:"12",a:2,e:"72 worker-day ÷ 6 = 12। **সমান**।"},
);
addHint({
"5lb-309": `Bracket খুলুন, x এক পাশে|algebra.0
x দিয়ে দুই পাশ গুণ|algebra.0
আগে x, তারপর square|algebra.0
দুই পাশে একই জাতের পদ জোড়া দিন|algebra.0
2x(4 − 6) = −4x|algebra.0 fdp.10
2x দিয়ে দুই পাশ গুণ|algebra.0 algebra.7
নিচটা উপরের সমান হতে হবে|algebra.0 fdp.11
নিচ দিয়ে গুণ, তারপর bracket|algebra.0
−2 × −4 = +8, চিহ্ন সাবধান|algebra.0 fdp.10
−5 = −z + 7 লিখুন|wordp.0 algebra.0
x + 3 = 15 বা −15|algebra.4 exponent.4
x = 2 বসান|algebra.6
c বের করে আনুন: c(300c − 1)|algebra.4 qc.1
ডান পাশ 6|algebra.0
প্রথমটা 100 দিয়ে ভাগ করলে?|qc.1 algebra.0
x negative। Even আর odd power|inequality.5 exponent.0
আগে t³|algebra.0 exponent.2
দুই পাশে একই জাতের পদ জোড়া দিন|algebra.0
দুটো y সমান বসান|algebra.1
k-র জায়গায় h − 3|algebra.1
দুই সমীকরণ যোগ করুন|algebra.1
প্রথমটাকে 2 দিয়ে গুণ করে যোগ, y কাটে|algebra.1
4x + 3z পুরোটাই জানা|algebra.2
খুলে মেলান|algebra.4 qc.1
শেষের সংখ্যাটা কত হবে?|algebra.4 qc.1
মাঝের পদ বাদে বাকি cancel করুন, xy > 0|algebra.4 qc.3
x(x − 2) = 0, দুটো উত্তর|algebra.4 qc.2
খুলে cancel করুন, থাকে d বনাম 1|qc.1 qc.2
প্রতিটা পদে xy²z গুণ করে মেলান|exponent.0 qc.1
c দিয়ে লিখুন। c = 0 বা negative?|algebra.9 qc.2
n দিয়ে লিখুন। n = 0 হলে?|algebra.9 qc.2
a = 1 ধরে বাকিগুলো বের করুন|algebra.9 algebra.6
x² = y² মানে x = y বা x = −y|inequality.3 algebra.3
3 দিয়ে ভাগ করলে x + 2y|algebra.2
x² − y² = গুণফল|algebra.3 exponent.4
উপর-নিচ উল্টো চিহ্ন|algebra.8
b দিয়ে লিখুন, b-র চিহ্ন?|algebra.9 qc.2
x^{36} − y^{36} দুবার ভাঙে|algebra.8
উপরটা (x + y)²|algebra.3
a⁸ − b⁸ দুবার ভাঙে|algebra.8
সংখ্যা বসান: দুটো positive, তারপর negative|qc.2 fdp.11
(x + y)² খুলে বসান|algebra.3 algebra.2
3 ÷ [[1//2]]|algebra.3
(x − y)² = x² − 2xy + y²|algebra.3 algebra.2
+ আর −-এর মাঝের পদ কাটে|algebra.3
a = b + 2xy|algebra.3 inequality.5
b দ্বিগুণ হলে a-ও|ratio.3
গুণফল ধ্রুব|ratio.3
20 × 90 minute ÷ 35|ratio.3 wordp.9
যোগ করলে 5(a + b)|algebra.2 algebra.1
m = [[n//2]] বসান|algebra.1 fdp.4
a + b = 0.75c, c-র চিহ্ন জানা নেই|qc.2 fdp.4
a, b, c আলাদা বের করুন|algebra.9
9 পার করে 2 দিয়ে ভাগ|algebra.2
তিনটাই যোগ করলে 2(a + b + c)|algebra.2`,
"5lb-334": `3x − 18 = 9 বা −9|inequality.3 qc.2
সোজা সমীকরণের মতো, ভাগ positive|inequality.0
3y ≤ 12। সমানও হতে পারে|inequality.0 qc.2
দুই পাশ 2 দিয়ে গুণ|inequality.0 qc.1
x কত পর্যন্ত, y কত থেকে?|inequality.0 qc.2
ভাগ করুন, তারপর দুই case|inequality.3 qc.2
a আর b-র চিহ্ন একই, এটুকুই|inequality.8
তিন অংশেই + 4, তারপর ÷ 2|inequality.1
y negative, ভাগ করলে চিহ্ন উল্টায়|inequality.0 inequality.8
প্রতিটার বড় আর ছোট মান|inequality.3
4y + 2 = 18 বা −18|inequality.3
x কমপক্ষে, y সর্বোচ্চ কত?|inequality.0
x দুটো, y দুটো, গুণফল চারটা|inequality.3 inequality.6
(x − 1)³ ≤ 8, cube root চিহ্ন রাখে|inequality.0 exponent.1
দুটো সীমার মাঝে একটাই integer|inequality.1
সবচেয়ে বেশি spoke 5টা|ratio.0 circle.1
y² positive, তাই x-এর চিহ্ন?|inequality.5 inequality.4
|x + 4| > 10, আর x negative|inequality.4
−4 < x < 4, positive আর negative বসান|inequality.4 qc.2
প্রতিটা মান বসিয়ে দেখুন|inequality.4 algebra.6
দুই case, শেষে মান বসিয়ে যাচাই|inequality.4 inequality.7
দুই case-এ x-এর সীমা|inequality.4 inequality.7
|y| ≤ −4x থেকে x-এর চিহ্ন?|inequality.7
−x|x| positive মানে x-এর চিহ্ন?|inequality.5
xy কখনও y-এর চেয়ে বড় হয়?|exponent.6 qc.2
xy = 1 হলে x + y কমপক্ষে 2|inequality.6 algebra.6
|x| > |y| হলে যোগফলের চিহ্ন কার?|inequality.3 inequality.5
|y| ≤ 1 আর গুণফল negative, তাই y = ?|inequality.3 number.0
x + y = −8|algebra.2 inequality.5
|k| − k আর |p| − p তুলনা|inequality.3 qc.2
সংখ্যা বসান, z negative-ও নিন|qc.2 inequality.3
|a| > b আর b positive|inequality.8 inequality.3
b আর d-র চিহ্ন জানা নেই|inequality.8
f² কখনও negative না|inequality.8 inequality.5
দুই জায়গায় √6 দিয়ে সরান|exponent.4 inequality.1
কার চিহ্ন কী হলে এটা সত্যি?|inequality.5 inequality.3
2 দিয়ে গুণ, x এক পাশে|inequality.0
প্রতিটা উত্তর বসান, x ≥ 0|inequality.7 algebra.6
চিহ্ন দেখুন, হিসাব লাগবে না|inequality.5 exponent.0
|y| আর y কাছাকাছি, x আর z দূরে|qc.1 inequality.2
গড় = মাঝের সংখ্যা। কে মাঝে হতে পারে?|number.7
প্রতিটা option ভাগ করে x বানান|inequality.1
x = 4, 5, 6-এর factorial|prob.1 number.10
b-র চিহ্ন জানা নেই|inequality.8
a কেটে দিন|inequality.2 qc.1
x + y = 10 বা −10|inequality.3 inequality.2
a cancel করুন, 9 বনাম [[b//2]]|qc.1 inequality.1
p = −5 থেকে 5, square দেখুন|function.0 inequality.4
মাপ উল্টো, চিহ্ন বিপরীত, তাই গুণফল −1|inequality.8 inequality.3
mn negative দিয়ে গুণ, চিহ্ন উল্টায়|inequality.8 inequality.0
−3 < m + 2 < 3|inequality.4
X negative দিয়ে গুণ|inequality.0
n cancel করুন, m এক পাশে|inequality.0 algebra.0
দুটোই positive, square করুন|inequality.0 exponent.4
Arc = পুরো বেড়ের [[1//3]]|circle.5 circle.3`,
"5lb-368": `(−2)² positive|function.0
ভেতরেরটা আগে|function.1
h(m) = −19 সমীকরণ ধরুন|function.0 algebra.0
আগে g, তারপর 4g|function.0
3² আর 2⁴ বাইরে আসে|function.0 exponent.0
f(−1) কত?|function.0
দুবার বসান, যোগ|function.0
ভেতর থেকে বাইরে|function.1
(a + b)² পুরোটা খুলুন|function.0 algebra.3
উত্তর সংখ্যা, option-গুলোও হিসাব করুন|function.3 function.1
Odd হলে +1, even হলে −1|function.3
c negative, −4|function.0 algebra.4
g(5) আগে|function.1
m² = 64, m positive|function.0 algebra.4
[[1//2]] উপর-নিচে কাটে|function.3
|14x|-এ মান বসিয়ে দেখুন|function.3 inequality.3
(x − 2)², −1-এ সাবধান|function.3
হর কখন 0?|function.2 algebra.7
Root-এর ভেতর negative হলে?|function.2
m বের করুন, −11 ÷ 2|function.0
6 minute-এর বাড়তি দাম থেকে rate|wordp.10 algebra.1
30 + 79 × 3|function.4
ধাপে ধাপে চালান|function.9
ধাপে ধাপে, minus সাবধান|function.9
S₃, S₄... পরপর লিখুন|function.9
S₂-এর নিয়ম থেকে S₁|function.9
S₄ থেকে S₃, তারপর S₅|function.9
ধাপে ধাপে চালান|function.9
উল্টে লিখুন: পরেরটা = 4 × আগেরটা|function.9 function.5
শেষ পদ, তারপর গড় × 100|function.4
5 ধাপ দূরে|function.4
দুবার 10 গুণ|function.5
Ashley-র score বের করে বসান|function.10
a² − b², দ্বিতীয়টা কত?|function.3 algebra.3
দুটো তথ্যেই মিলতে হবে|function.3 algebra.6
t = 2, v = 80, d = 6 বসান|function.0
(−4)² আর −(−4)|function.3 fdp.10
Bracket আগে|function.3
6 মাসে একবার 4%, আর দুবার 2%|fdp.7 fdp.6
16,000 → 500 কয়বার অর্ধেক?|function.5
f-এর ভেতর কত হলে 1?|function.7 function.1
g(2) আগে, শেষে × 2|function.1
t = 2f বসান|function.10 algebra.1
32 বছরে 4 বার দ্বিগুণ|function.5
ভেতরের ~ আগে|function.3 fdp.11
দুজনের score আলাদা|function.0
2য় থেকে 5ম: 3 ধাপ|function.4
দুটো আলাদা চিহ্ন, আলাদা করে|function.3
শেষ পদ, তারপর গড় × 75|function.4
প্রথম 10টার যোগ = 2^{10} − 1|function.5 exponent.3
দুই পাশে বসিয়ে x|function.3 algebra.0
30 minute = 0.5 hour, আগে k|function.10
পেছনে চলুন: + 3, ÷ 5|function.9
6 ধাপ পেছনে, প্রতি ধাপে + 7|function.4
800 থেকে k, তারপর নতুন বাসা|function.10
প্রথম 252, শেষ 348, কয়টা?|function.4 number.8
বছর ধরে দুটোই চালান|fdp.7 fdp.6
দুটো square খুলে যোগ|algebra.3 function.0
জোড়ায় জোড়ায় কাটে|function.6
−2.5-এর উপরের integer? 3.6-এর?|function.3 number.0
2² × 4 বাইরে আসে|function.0 exponent.0
30 আর 64 prime-এ ভাঙুন|number.3 function.3
চক্র 3, 9, 7, 1|function.6 number.7
11 + 34 × 9|function.4
Units digit-এর চক্র খুঁজুন|function.6 function.9
m = 3 বসান|function.7
a = b = 1 বসিয়ে বাদ দিন|algebra.6 function.0
1.08² বনাম 1.04⁴, মানে 1.0816²|fdp.7 qc.1
1.26² কত, 1.26³ কত?|fdp.7
1650 ÷ 1200 = 1.375, root|fdp.7 exponent.4
100-তে বছরে 12.5|fdp.7
6 → 12 → 24|function.7 function.5
x = 2 বসিয়ে option বাদ দিন|algebra.6 function.0`,
"5lb-559": `প্রথম mile-এর পরে কয়টা quarter?|wordp.10
3 : 1, মোট 4 ভাগ|ratio.0
2,800 হলো 70%|fdp.6
প্রতিজনের $5 দিয়ে খরচ উঠবে|wordp.6
প্রথম 100টার টাকা আগে|wordp.10
6450 ÷ 85, নিচের পূর্ণ সংখ্যা|wordp.8
3টা session, মাঝে 2টা break|number.8
এক চক্রে 41 minute, শেষ load-এ reload নেই|number.6 wordp.7
2(k − 5) বনাম 2k − 5|qc.1 wordp.5
দুজনের তখনকার বয়স জানা নেই|wordp.5 qc.2
আয় − লাভ = খরচ|wordp.6
আয় থেকে দুটো খরচ বাদ|wordp.6
প্রতিটায় কত gallon?|ratio.4 wordp.6
100 → 125 → 125-এর 20%|algebra.6 fdp.6
12 : 8 weight|stats.1
প্রতি cycle-এ 400 লাভ, 11,000 পার হতে|wordp.6 wordp.8
45n = 12n + 132|wordp.0
Mile ÷ dollar, দুটোর জন্য|ratio.2 fdp.5
এক case আর এক bottle-এর লাভ আলাদা|wordp.6
237 ÷ 14, নিচের পূর্ণ সংখ্যা|wordp.8
সবকিছু এক sack-এ মাপুন|ratio.4 ratio.1
Room × day = 280|wordp.9
50n = 60(n − 4)|wordp.0 algebra.0
4-এর সংখ্যা 0, 1, 2... বসান|wordp.8`,
"5lb-574": `Computer 15টা|ratio.0
r + g = 115, r − g = 35|algebra.1
x + x + (x + 2)|wordp.0
p + 8 = 2(q + 8)|wordp.5
সব pen হলে কত? প্রতি pencil-এ 30 কমে|algebra.1 wordp.0
Jill-এর সমীকরণ 2 দিয়ে গুণ|algebra.1
Marisa = 3 × Ben|algebra.1
n = m + 12, 6 বছর পরে|wordp.5
C কমপক্ষে 36, বাকিটা A আর B|wordp.8 inequality.6
সব glazed হলে 1,000, বাকিটা?|algebra.1 wordp.0
যোগ আর বিয়োগ দুটোই জানা|algebra.1
16x আর 9x, দুবার যোগ|ratio.0 circle.0
12c = 20b, c + b = 48|algebra.1
মোট থেকে জোড়া বাদ দিন|algebra.2
y = 2x − 10|algebra.1
Beth + 20 = 0.8(Alan + 20)|wordp.5 fdp.4
5 বছর আগের দুজনের বয়স|wordp.5
Jeans 3টা, লাভ 1 ধরুন|algebra.6 fdp.4
8 বছর আগের দুজন, তারপর + 5|wordp.5
4 বছর আগের দুজন, তারপর + 2|wordp.5
l = 2w + 2, lw = 40|algebra.4 circle.0
আগে কেনা দাম দুটো, তারপর পুরোনো দাম|algebra.1 fdp.6
495 + 15h = 0.6 × 80h|wordp.0 fdp.4
2(50 + w) = 0.44 × 50w|circle.0 algebra.0
Sum = 3 × গড়, median m ধরুন|stats.0 algebra.1
Lab 54টা, তারপর collie|ratio.0 fdp.4
M = 2(G − 10)|wordp.5 algebra.0
95 − 7a যেন 6 দিয়ে ভাগ যায়|wordp.8 number.6
Mark + 5 = 4(Janie − 5)|wordp.0 algebra.1
Designer = $150|fdp.5 algebra.1
সবার বয়স এক variable দিয়ে|wordp.5 algebra.9
Soy 100-এর বেশি ধরে দুই ধাপে আয়|wordp.10 algebra.0
36p = 2 × 27n, n + p = 70|algebra.1`,
"5lb-605": `মোট 6 mile ÷ 2 = মোট সময়|wordp.2
দুজনের ফাঁক ঘণ্টায় 2 mile|wordp.1
প্রথম 5 km-এ কত minute গেল?|wordp.1
Deluxe 4 minute-এ 2 gallon|wordp.3
[[1//15]] + [[1//10]]|wordp.3
Lot = 15 × 6|wordp.9
ধীর গতিতে বেশি সময় কাটে|wordp.2
5 minute = [[1//12]] ঘণ্টা|wordp.1 ratio.4
দূরত্ব = 2x²। x কত?|wordp.1 qc.2
শুধু বাকি অংশের সময় তুলনা|wordp.1
দূরত্ব 120 ধরুন, তিনবার|wordp.2 algebra.6
60 mile আর 20 mile, সময় আলাদা|wordp.2
গতি 32, তার 75%|wordp.1 fdp.6
একজনের 9 minute-এ 5 box|wordp.9
এক editor 4 ঘণ্টায় 1টা|wordp.9
700 × 12 second এক device-এ|wordp.9 ratio.4
30 minute-এ y মানে ঘণ্টায় 2y, x আর y অজানা|ratio.2 qc.2
45 × 288 worker-day থেকে শুরু|wordp.9 fdp.0
Tank-এর volume, তারপর ভাগ|circle.6 ratio.2
প্রথম rate 12, শেষ 3 ঘণ্টায় 90|wordp.1
মোট টাকা ÷ মোট ঘণ্টা|wordp.2 stats.1
400 yard-কে foot, গতি যোগ|wordp.1 ratio.4
এক machine 4 minute-এ 3টা|wordp.9
গতি অর্ধেক, পথ দ্বিগুণ|ratio.3 wordp.1
ফাঁক 50, কমে ঘণ্টায় 30|wordp.1
40 minute-এ দুজনের কয়টা?|wordp.3
6টা server-এর ঘণ্টার rate|wordp.9
r = 5 বসিয়ে দুই সময় বের করুন|qc.5 wordp.3
[[1//8]] + [[1//13]], উত্তর 8-এর কম|wordp.3 data.4
শুরুতে 20, ঘণ্টায় 4 কমে|wordp.1
মোট dollar ÷ 60 ঘণ্টা|ratio.2
আগে ঘণ্টায় 600|ratio.4 wordp.0
ভাঙা সময়কে উল্টে rate বানান|wordp.3 fdp.11
একজন minute-এ [[2//3]]|wordp.9
Minute-এ 16 জন|ratio.2
ঘণ্টায় 2,000 বেশি = A-র 50%|fdp.5 ratio.2
এক chef দিনে 80টা|wordp.9
3 : 5 ভাগ, আগে মোট rate|ratio.0 wordp.3
8 gallon-এ 240 mile, A-র কত ঘণ্টা?|wordp.1 ratio.4
50 → 3,200 কয়বার দ্বিগুণ 48 ঘণ্টায়?|function.5
একটা robot কয়টা পুরো শেষ করে?|wordp.8 wordp.9
মোট মাস ÷ 18 = কয়বার দ্বিগুণ|function.5
Volume ÷ bottle সংখ্যা, দুটোর ratio|ratio.2 ratio.0
Audrey 2 ঘণ্টায় অর্ধেক, বাকিটা Ferris|wordp.3
প্রতি অংশ d ধরুন, মোট 3d ÷ সময়|wordp.2 algebra.0` });
Object.entries({
algebra: `Opposite signs and high powers|(a − b)/(b − a) = −1. Any even power is a square, so x⁸ − y⁸ keeps factoring.
Three variables in one chain|Write everything in terms of one variable, and remember zero and negatives.`,
inequality: `Check when x is on both sides|Solve both cases, then put each answer back. An absolute value is never negative.
Unknown sign in the denominator|You cannot cross multiply an inequality until you know the signs.`,
function: `Find k first|Use the given facts to find the constant, then use the new facts.`,
wordp: `Whole numbers only|Try 0, 1, 2, ... for the more expensive item and keep the cases that come out whole.
Workers × time = work|Find what one worker does in one unit of time, then scale.
Prices that change in steps|Write each part separately, then add.` }).forEach(([k, v]) => EN[k].push(...v.split("\n").map(l => [l.slice(0, l.indexOf("|")), l.slice(l.indexOf("|") + 1)])));
QS.forEach(q => { Q[q.id] = q; });
