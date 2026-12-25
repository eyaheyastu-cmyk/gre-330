// Manhattan 5 lb., ভাগ 3: Variables-in-the-Choices, Ratios, Averages, SD, Probability, Data
addCh(String.raw`
@ratio
# মোট কত হতে পারে
Ratio 5 : 4 হলে জিনিস 5x আর 4x, মোট 9x। জিনিস ভাঙা যায় না, তাই মোট হবে 9-এর multiple।
= a : b সবচেয়ে ছোট পূর্ণ সংখ্যায় থাকলে মোট হবে (a + b)-এর multiple
? Shelf A holds 20% more books than Shelf B. Which could be the total: 44, 50, or 60?
> 120 : 100 = 6 : 5, মোট 11x।
! 44
? The ratio of men to women is 3 : 4, and the ratio of adults to children is 5 : 2. What is the smallest possible number of adults?
> Adult হতে হবে 7-এর multiple, আবার 5-এরও।
! 35
~ আগে ratio-টা পুরো ছোট করুন। 6 : 10 দেখে 16-এর multiple ধরলে ভুল, আসলে 3 : 5, মানে 8-এর।
* B-এর চেয়ে A 50% বেশি। মোট কোন সংখ্যার multiple? :: 3 : 2, তাই 5
# কোনটা আগে শেষ হয়
প্রতিটা উপকরণ দিয়ে কয় ভাগ বানানো যায় আলাদা দেখুন। সবচেয়ে ছোটটাই সীমা।
? One team needs 2 drivers and 5 guides. There are 11 drivers and 22 guides. How many teams can be formed, and how many people are left?
> Driver দিয়ে 5, guide দিয়ে 4। তাই 4টা দল।
> দলে গেল 4 × 7 = 28, মোট 33।
! 4টা দল, 5 জন বাকি
? A drink is 3 parts juice to 1 part syrup. With 10 cups of juice and 5 cups of syrup, what is the most drink that can be made?
> Juice: 10 ÷ 3 = 3.33 ভাগ। Syrup: 5 ভাগ।
> 3.33 ভাগ × 4।
! [[40//3]] cup
~ মানুষ বা দল হলে নিচের পূর্ণ সংখ্যা নিন। তরল হলে fraction চলে।
* 3টা চাকা আর 1টা seat লাগে। 20 চাকা, 8 seat। কয়টা গাড়ি? :: 6
@stats
# গড়ের তফাত দিয়ে শর্টকাট
পুরো যোগফল আবার করতে হয় না। শুধু sum কত বদলাল দেখুন, তারপর n দিয়ে ভাগ।
= গড়ের বদল = [[sum-এর বদল//n]]
? The mean of 12 readings was 50, but one reading of 34 had been entered as 46. What is the correct mean?
> Sum কমে 12, গড় কমে 12 ÷ 12 = 1।
! 49
? A student averages 82 on 4 tests. What score on the 5th test makes the average 85?
> আগের 4টার প্রতিটায় ঘাটতি 3, মোট 12।
> 85 + 12।
! 97
~ নতুন সংখ্যা যোগ হলে n বদলায়, ভুল শোধরালে n একই থাকে।
* 5 জনের গড় 20। একজন 15 বেশি পেল। নতুন গড়? :: 23
# Curve আর boxplot-এর চেহারা
ছড়ানো curve মানে SD বড়, সরু আর উঁচু মানে SD ছোট। চূড়া ডানে মানে mean বড়। দুটো চূড়া মানে সাধারণত দুটো আলাদা দল।
= Normal হলে ± 1 SD-র ভেতরে সব সময় প্রায় 68%, SD যা-ই হোক
? Curve P is narrow with its peak at 40. Curve Q is wide with its peak at 60. Both are normal. Which has the larger standard deviation, and which has the larger share of its data within 1 SD of its mean?
> Q বেশি ছড়ানো, তাই তার SD বড়।
> ভাগটা দুটোতেই প্রায় 68%।
! SD বড় Q-র, ভাগ সমান
? In a boxplot the right whisker is much longer than the left. Can the data be 10, 11, 12, 13, 14?
> পর পর সংখ্যার boxplot দুই পাশে সমান।
! না
~ Boxplot থেকে range, Q1, median, Q3 জানা যায়। Mean আর কতজন আছে, এগুলো জানা যায় না।
* Box খুব চওড়া কিন্তু লেজ ছোট। কী বড়? :: Interquartile range
@prob
# তিন দল, কেউ তিনটাতেই নেই
তিন দলের সংখ্যা যোগ করলে যারা দুটোতে আছে তারা দুবার গোনা হয়। একবার বাদ দিন।
= মোট = A + B + C − (ঠিক দুটোতে) + (কোনোটায় না)
? Everyone in a group of 70 plays tennis, golf, or chess, and no one plays all three. 40 play tennis, 25 play golf, and 20 play chess. How many play exactly two?
> 40 + 25 + 20 = 85।
> 85 − 70।
! 15
~ কেউ তিনটাতেই থাকলে সে তিনবার গোনা হয়, তাই তাকে 2 বার বাদ দিতে হয়।
* A 30, B 20, C 10, ঠিক দুটোতে 8, তিনটাতে কেউ নেই। মোট? :: 52
# Digit ধরে গোনা, নেওয়া বা না নেওয়া
প্রতি ঘরে কয়টা digit বসতে পারে লিখে গুণ করুন। আর যেখানে প্রতিটা জিনিস "নেব বা নেব না", সেখানে প্রতিটার জন্য 2।
= n টা ঐচ্ছিক জিনিস → 2^{n} ভাবে
? How many integers from 4,000 to 6,999 have a units digit that is a multiple of 5?
> হাজার: 4, 5, 6 → 3। মাঝের দুটো 10 × 10। শেষেরটা 0 বা 5 → 2।
! 600
? A pizza can have any of 5 toppings, or none. It comes in 2 sizes. How many different pizzas are possible?
> 2 × 2⁵।
! 64
~ চার digit-এর সংখ্যায় প্রথম ঘরে 0 বসে না। Code বা license plate-এ বসে।
* শুধু 1 আর 2 দিয়ে 6 digit-এর কয়টা সংখ্যা? :: 2⁶ = 64
@data
# শুধু percent দেওয়া থাকলে
Percent change থেকে আসল সংখ্যা জানা যায় না। আবার শুধু ডলারে বদল দেওয়া থাকলে percent জানা যায় না। আগে দেখুন কোন কলামে কোনটা।
= একজনে কত, তার বদল = [[উপরের গুণক//নিচের গুণক]]
? A shop's costs rose 21% and its number of customers rose 10%. By what percent did cost per customer rise?
> 1.21 ÷ 1.10 = 1.1।
! 10%
? Sales rose $30,000 at Shop M and $20,000 at Shop N. Which had the greater percent increase?
> আগে কত ছিল দেওয়া নেই।
! বলা যায় না
~ 21% − 10% = 11% না। বিয়োগ না, ভাগ।
* Revenue বাড়ল, cost কমল। Profit? :: নিশ্চিত বাড়ল
`);
QS.push(
{id:"algebra15",t:"algebra",d:2,k:"mc",q:"If n notebooks cost a total of d dollars, what is the cost, in dollars, of k notebooks after a 20 percent discount?",o:["[[4dk//5n]]","[[5dk//4n]]","[[4dn//5k]]","[[dk//5n]]","[[4nk//5d]]"],a:0,e:"n = 2, d = 10, k = 3 বসান: একটা $5, তিনটা $15, ছাড়ে $12। [[4 × 10 × 3//5 × 2]] = 12। **[[4dk//5n]]**।"},
{id:"ratio11",t:"ratio",d:3,k:"ms",q:"In a club, the ratio of seniors to juniors is 3 : 4 and the ratio of juniors to freshmen is 6 : 5. There are no other members. Which of the following could be the total number of members? Select all that apply.",o:["31","57","62","93","100"],a:[0,2,3],e:"Junior 12 করলে 9 : 12 : 10। মোট 31-এর multiple। **31, 62, 93**।"},
{id:"ratio12",t:"ratio",d:3,k:"ne",q:"Each kit contains 4 bolts, 3 nuts, and 2 plates. There are 90 bolts, 60 nuts, and 52 plates. After the greatest possible number of kits is made, how many pieces are left over in all?",a:"22",e:"Bolt দিয়ে 22, nut দিয়ে 20, plate দিয়ে 26। তাই 20 kit। বাকি 10 + 0 + 12 = **22**।"},
{id:"stats13",t:"stats",d:2,k:"ne",q:"The average of 10 measurements was reported as 47. One measurement of 35 had been entered by mistake as 53. What is the correct average?",a:"45.2",e:"Sum 18 কমে, গড় 1.8 কমে। 47 − 1.8 = **45.2**।"},
{id:"stats14",t:"stats",d:3,k:"ms",q:"A boxplot of a large data set shows a minimum of 10, first quartile 20, median 40, third quartile 50, and maximum 90. Which of the following must be true? Select all that apply.",o:["The interquartile range is 30.","The range is 80.","The mean is 40.","The data are normally distributed."],a:[0,1],e:"50 − 20 = 30, 90 − 10 = 80। Boxplot থেকে mean জানা যায় না, আর median মাঝখানে না, তাই normal না। **প্রথম দুটো**।"},
{id:"stats15",t:"stats",d:3,k:"qc",q:"The average of 4 numbers is 20, and none of the numbers is greater than 26.",A:"The least possible value of any of the numbers",B:"2",a:2,e:"বাকি তিনটা 26 করে 78। 80 − 78 = 2। **সমান**।"},
{id:"prob14",t:"prob",d:2,k:"ne",q:"Each of 90 members of a center takes at least one of art, music, and chess, and no one takes all three. If 50 take art, 40 take music, and 30 take chess, how many members take exactly two of them?",a:"30",e:"50 + 40 + 30 = 120। 120 − 90 = **30**।"},
{id:"prob15",t:"prob",d:3,k:"ne",q:"How many odd integers from 3,000 to 7,999 have a tens digit greater than 6?",a:"750",e:"হাজার 5টা, শতক 10টা, দশক 7, 8, 9 → 3টা, একক 5টা। 5 × 10 × 3 × 5 = **750**।"},
{id:"data11",t:"data",d:3,k:"ms",q:"From 2019 to 2020, a company's revenue increased by $40,000, its number of customers decreased by 5 percent, and its total costs decreased by 10 percent. Which of the following must be true? Select all that apply.",o:["Revenue per customer increased.","Profit increased.","Revenue increased by more than 5 percent.","Cost per customer decreased."],a:[0,1,3],e:"Revenue বাড়ল, customer কমল, তাই প্রথমটা ঠিক। Cost কমায় profit বাড়ল। 0.90 ÷ 0.95 < 1, তাই চতুর্থটাও। Revenue কত percent বাড়ল জানা নেই। **1, 2, 4**।"},
{id:"data12",t:"data",d:2,k:"qc",q:"From 2020 to 2021, sales at Shop P increased by 10 percent and sales at Shop Q increased by 20 percent.",A:"The dollar increase in sales at Shop P",B:"The dollar increase in sales at Shop Q",a:3,e:"2020-এ কার বিক্রি কত ছিল দেওয়া নেই। **বলা যায় না**।"},
);
addHint({
"5lb-636": `সপ্তাহের মোট শব্দ ÷ 7|algebra.6
Length = [[w//2]]|algebra.6 circle.0
প্রতি shirt-এ আয় আর খরচ আলাদা|algebra.6 wordp.6
ছোটটা s, বড়টা xs|wordp.0 algebra.0
L = 6 বসান|algebra.6 wordp.5
4k + x = 3(k + x)|wordp.5
1.3 × 1.5|fdp.6
Second থেকে minute, শেষে 60 দিয়ে ভাগ|algebra.6 ratio.4
ঘণ্টায় হাতে থাকে 78 − 10|wordp.6 function.0
d = 4 বসান|algebra.6 number.7
16 দিয়ে গুণ, 100 দিয়ে ভাগ|ratio.4
মোট ওজন 6 + x|fdp.4 algebra.6
বছরে 2 বার, প্রতিবার × 1.015|fdp.7
প্রথম minute বাদে থাকে x − 1|wordp.10
c = 100, p = 1 বসান|algebra.6 ratio.4
6টা ভেতরের কোণ, একটা হলো 180 − x|circle.1
b = a + 2, c = a + 4|number.7 algebra.6
একটা pen-এর দাম [[20m//n]] cent|algebra.6 ratio.4
প্রথম 10টার commission একটা স্থির অংশ|wordp.10 algebra.6
l বসিয়ে p, তারপর area মেলান|algebra.6 circle.0`,
"5lb-656": `মোট 5 + 4-এর multiple|ratio.6
মোট দুটো সংখ্যার multiple হতে হবে|ratio.6 number.4
Beans-কে 2 ভাগ ধরুন|ratio.6
Dog আগে, bird পরে|ratio.0
Girl কতজন?|ratio.0
Blue উপরে|ratio.0
নিচে বসবে মোট|ratio.0
1 : 0.5 মানে 2 : 1|ratio.2
5 ভাগে 4 ভাগ|ratio.0
এক ভাগ = 4|ratio.0
Truck হলো 3 ভাগ|ratio.0
5 ভাগে 3 ভাগ|ratio.0
পুরো sheet-এর অর্ধেক|ratio.2
9 হলো 36-এর কত ভাগ?|ratio.2
Viola আর violin আগে যোগ|ratio.0 wordp.0
দুটোকেই 5 দিয়ে গুণ|ratio.0
তফাত 3 ভাগ = 27|ratio.0
তফাত 6 ভাগ = 300|ratio.0
তফাত 1 ভাগ|ratio.0
তফাত 1 ভাগ|ratio.0
g জন এলে 2g জন গেল|ratio.5
এক পাশে কয়টা বসে? তারপর square|ratio.4 circle.0
মোট মানুষ 11 আর 16, দুটোরই multiple|ratio.6
গ্লাস 12 ভাগ ধরুন|ratio.1 fdp.12
16 × 49 = g²। g-এর চিহ্ন?|ratio.2 qc.2
3 দিয়ে ভাগ, বাকিটা 5 দিয়েও|number.5 ratio.6
David 1, Fouad 5, দুজনে মিলে 20%|ratio.0 fdp.4
কোন পদে সবচেয়ে কম দল হয়?|ratio.7
Oil আর vinegar, কোনটা আগে শেষ?|ratio.7
25 হলো 5-এর কয় গুণ?|ratio.2
3 ভাগ = 15|ratio.0
x-এর মান জানা নেই|ratio.2 qc.2
House প্রতি robot-hour|wordp.9
A একটা ভাগ, B-তে x আছে|qc.2 wordp.1
এক robot ঘণ্টায় 4টা|wordp.9
বাকিটার বাকিটা = $40|fdp.12 fdp.4
Water x, acetone 2x|ratio.5
3x × 2x = 150|ratio.0 circle.0
Student-এর ভাগ এক করুন: 8 আর 5|ratio.1
যারা আসেনি তাদের ভাগ|algebra.6 ratio.2
তফাত 1 ভাগ = 10|ratio.0
প্রতি অংশের সময় আলাদা, যোগ|wordp.2
প্রতি minute-এ আসলে কত বাড়ে?|wordp.3
Minute-এ 40|ratio.4
Lemuw → schilling → rubel|ratio.4
সময় 3x আর 5x, rate যোগ|wordp.3 ratio.3
টাকা ÷ মানুষ, দুই ratio ভাগ|ratio.2 fdp.11
10 ভাগে 2 ভাগ|ratio.0
সময়ের ratio 3 : 4, মোট 63|ratio.0
প্রতি cup-এ [[1//3]]|ratio.2
x = 60, দূরত্ব 2 আর 1 অংশ|wordp.2 algebra.6
তফাত 0.70 = 2 ভাগ|ratio.0 algebra.1
Unemployed কতজন আগে|fdp.4 ratio.0
Improper fraction বানিয়ে ভাগ|fdp.11
[[3//2]] ÷ [[3//5]] গুণ 400|ratio.2
মোট 40 can, কয়টা box?|ratio.4 wordp.0
তফাত 3 ভাগ, 10 বারে|ratio.0 wordp.0
5 : 4, মোট 9-এর multiple|ratio.6
1.35 : 1 কে পূর্ণ সংখ্যায় আনুন|ratio.6 fdp.4
1 : 2 : 8|ratio.6
Murb = 60 ধরে দুই coin-এর দাম|algebra.6 ratio.2
Red দুই ratio-তে এক করুন|ratio.1 ratio.6
আগের মোট 10-এর multiple। z কত পর্যন্ত?|ratio.6 fdp.4
c = 1 ধরুন|algebra.6 algebra.9`,
"5lb-695": `Sum 40 থেকে কত হলো?|stats.0 stats.9
Rey = 0 ধরুন|algebra.6 stats.2
প্রতি quiz-এ ঘাটতি 2|stats.9
দুটো sum বিয়োগ করুন|stats.0 algebra.2
Test-টা তিনবার গুনুন|stats.1
সংখ্যাগুলো যোগ, 3 দিয়ে ভাগ|stats.0
মোট 48|stats.0
সব সংখ্যা সমান হলে?|stats.8 stats.3
x সবচেয়ে ছোট, সাজান|stats.2
n + 11 = 4n|stats.0 algebra.0
x = 0 বসান|algebra.6 stats.2
নতুনটা গড়ের 6 বেশি, 6 ভাগে ভাগ|stats.9
60 হলো 40 আর 80-র ঠিক মাঝখানে|stats.1
কোন দল বড়?|stats.1
(640 + 128) ÷ 16|stats.0
x + y + z negative বা 0 হলে?|stats.0 qc.2
দুটো subject আলাদা করে|stats.9
নতুন মোট 296|stats.0
মোট 3,300 লাগবে|stats.0 stats.9
7 × 95 থেকে 5টার যোগ বাদ|stats.0
মাঝের জন সর্বোচ্চ 12|stats.8
সবার বয়স 18 হলে?|stats.8 stats.3
দুটোর sum আলাদা করুন|stats.0
মাঝের সংখ্যাটা দুবার গোনা। বিয়োগে কাটে|stats.0 number.7
a + b + c আগে|stats.0 algebra.2
আগের sum − পরের sum|stats.0
910 − 900|stats.0
মোট radio ÷ মোট মানুষ|stats.1
Joe আর Dave-এর ঘাটতি আলাদা|stats.9
65 কোনটার কাছে? দূরত্বের ratio|wordp.4 stats.1
Sum বাড়ে 22, বছর 11টা|stats.9 number.8
প্রতিটা mix-এর গড় আলাদা|stats.1 wordp.4
সমান ব্যবধানের sequence|function.4 stats.2
110 থেকে কত বেশি, শুধু সেটার গড়|stats.0 data.3
5 : 3 দলে 62 আর 70|stats.1
প্রতিটায় 5 যোগ হলে ছড়ানো বদলায়?|stats.4
মোট 202, একজন 0 পেতে পারে|stats.8
12 বাড়ল, 4 ভাগে|stats.9
2, 3, 4 ছাড়া চলে? কোনটা বেশিবার?|stats.2 stats.8
সমান ব্যবধানের sequence|function.4 stats.2
4x + y = 6x|stats.0 algebra.0
বাকিগুলো সবাই 80 হলে n কত লাগে?|stats.8 inequality.0
বাকি তিনজন সর্বোচ্চ দিলে|stats.8
বাকি 5টা যত ছোট সম্ভব, আলাদা|stats.8
দুটো জোড়াই মাঝের থেকে সমান দূরে|function.4 number.7
মাঝেরটা 88, তার পরে কয়টা?|number.7
Median 10-এর উপরে, নিচে, দুটোই চেষ্টা|stats.8 qc.2
মাঝেরটা 4.4, উপরেরটা কোন সীমায়?|stats.8 qc.2`,
"5lb-724": `সবচেয়ে বড়টা বদলালে মাঝেরটা নড়ে?|stats.4 stats.2
গড় থেকে দূরত্ব দেখুন|stats.4
গুণ করলে SD |k| গুণ|stats.4
প্রতিটা উদাহরণ {1, 2, 3} দিয়ে দেখুন|stats.4 algebra.6
Normal লেখা আছে?|stats.6 qc.2
SD থেকে চিহ্ন জানা যায় কি?|stats.4 stats.0
নিচের 6টার median, উপরের 6টার median|stats.3
Mean আর SD দেওয়া নেই|stats.6 qc.2
24 আর 27, mean থেকে কয় SD?|stats.5
$25 কয় SD উপরে?|stats.5
112,000 কয় SD উপরে? 8,000-এর কত ভাগ?|stats.5
77 থেকে 80 আর 74 সমান দূরে|stats.5
−1 SD থেকে +1.5 SD|stats.5 stats.7
দুই ওজনের মাঝে 3 SD|stats.7
Min, Q1, median, Q3, max মেলান|stats.3 stats.10
প্রথম 5টার median, শেষ 5টার median|stats.3
Mean-এর কাছে মাত্র একজন|stats.5 stats.10
0 কয় SD নিচে?|stats.5
32 আর 100 − 68|stats.6
4.2 ± 14.2|stats.7
24টা সংখ্যা, প্রতি ভাগে 3টা|stats.3 number.8
11 জনের sum 55, বাকি 9 জনের?|stats.8
সবচেয়ে বড় frequency কোনটার?|stats.2 data.3
Quintile থেকে আসল score জানা যায়?|stats.6 qc.2
Percent চেয়েছে, সংখ্যা না|stats.6
xy = 18-এর সব জোড়া, 20-এর চেয়ে বড় হয়?|stats.3 number.3
2nd = −2 SD, 84th = +1 SD|stats.7
{1, 2} আর {1, 5, 5, 5, 5, 9} দেখুন|stats.3 qc.2
Mean = 77 − এক SD|stats.7
250 আর 420-এর ঠিক মাঝে|stats.7 stats.5
9 আর 15 অন্তত 1 SD দূরে|stats.5
মাঝে বেশি মান থাকলে ছড়ানো কমে|stats.4
Range জানা, কয়টা মাঝে আছে জানা নেই|stats.4 qc.2
68% মানে দুই পাশে 1 SD|stats.5
চওড়া কোনটা? চূড়া ডানে কোনটার?|stats.10 stats.4
প্রতি percentile-এ 300 ÷ 100 জন|stats.6
কারও 200 পাওয়া কি বাধ্যতামূলক?|stats.6 stats.8
দুটো চূড়া, ডানেরটা ছোট|stats.10
বাঁ পাশ হঠাৎ কাটা|stats.10
"Could" মানে একটা সম্ভাবনাই যথেষ্ট|stats.10
Y সরু, X চওড়া|stats.10 stats.4
ডানের লেজ লম্বা|stats.10
দুই পাশ সমান। কোন set-এর ব্যবধান সমান?|stats.10 stats.3
Median box-এর কোন পাশে?|stats.10 stats.3
দাগ = median, দুই মাথা = min, max|stats.3 stats.10
3.0 কোন গড়ের কাছে?|stats.1`,
"5lb-751": `10টার মধ্যে কয়টা গড়ের উপরে?|prob.3 number.7
100 ÷ 3, নিচের পূর্ণ সংখ্যা|prob.3 number.8
প্রতি পছন্দ গুণ|prob.0
4 × 4 × 4, তারপর 2 × 2|prob.0
5 × 5, তারপর digit 10 করে|prob.0
দুটোই ঘটতে হবে, গুণ|prob.4
মোট কয়টা? Prime গুনুন, 2 থেকে শুরু|prob.3 number.2
5 জন সারিতে|prob.1
8 × 4 × s = 320|prob.0
পদ আলাদা, 10 × 9 × ...|prob.1
প্রথম digit 0 হতে পারে না|prob.12
প্রতি condiment নেওয়া বা না নেওয়া|prob.12
দুটোই, গুণ|prob.4
প্রথম ঘরে 0 বাদ|prob.12 prob.1
1 − P(blue)|prob.3
সব পছন্দ গুণ|prob.0
26 × 26 × 10⁴, অনুমানেই হবে|prob.0 qc.1
বাদ শব্দটা কয়টা digit-এর সাথে আসে?|prob.0
[[1//12]], তারপর একটা কমে|prob.5
1, 2, 3 দুবার|prob.4
প্রথমটা যেকোনো red, দ্বিতীয়টা একটাই|prob.5
139 = 75 + 110 − x|prob.7
প্রতি ঘরে 2টা পছন্দ|prob.12
যোগফল 8-এর জোড়া গুনুন, order সহ|prob.3
শেষেরটা স্থির, বাকি 4টা|prob.12 prob.0
যোগফল − 5 = 25|prob.11
24-এর সব factor গুনুন|prob.3 number.3
9 + 7 − 5 + 6|prob.7
প্রতি দশে 2, 3, 5, 7|prob.12 number.2
ঘর ধরে: 5, 10, 4, 5|prob.12
12 জন থেকে 2 জন|prob.2
Blue না এমন মেয়ে কতজন?|prob.3
HTT কয় ভাবে সাজে?|prob.3 prob.1
উল্টো: দুবারই 4 বা কম|prob.6
Odd × odd হলেই odd|prob.4 number.1
11!, তারপর একই অক্ষরের factorial দিয়ে ভাগ|prob.1
সবাই odd, তাহলে ab + c?|number.1 prob.3
উল্টো: 7 দিনই শুকনো|prob.6
যোগফল 2, 3, 5, 7, 11|prob.3 number.2
প্রথমে odd, তারপর যোগফল odd থাকতে হবে|prob.4 number.1
Jan-এর সাথে আর কে? মোট জোড়া 6C2|prob.2 prob.3
একসাথে হয় না, তাই যোগ|prob.4
যোগ করে দুটোই-এর অংশ বাদ|prob.4
আগে "কোনোটাই না" বের করুন|prob.6 prob.4
p জানা নেই, p² বনাম (1 − p)²|prob.4 qc.2
উল্টো: 3 দিনই শুকনো|prob.6
মোট − যেখানে দুজন পাশাপাশি|prob.10
প্রতি কোনা থেকে 9টা, দুবার গোনা|circle.1 prob.2
President, vice, তারপর 10 থেকে 3|prob.1 prob.2
9C8 = 9C1|prob.2
4 জন বাছা = 2 জন বাদ|prob.2 qc.1
দুটোতেই order লাগে|prob.1
56 বাছা = 44 বাদ|prob.2 qc.1
মোট থেকে শুধু business বাদ|prob.7
9টা আলাদা অক্ষর, order লাগে|prob.1
36 হয় শুধু 6, 6-এ|prob.6
উল্টো: কোনোটাই না|prob.4 prob.6
উল্টো: 5 দিনই শুকনো|prob.6
উল্টো: তিনজনই মহিলা|prob.6 prob.2
220 থেকে ঠিক দুটোর সংখ্যা বাদ|prob.11
দুটোই আছে কতজন, কমপক্ষে 0|prob.7 prob.9`,
"5lb-783": `শুধু girl-এর কলাম|data.0 fdp.4
নিচে বসবে মোট 60|data.0
নিচে সবাই, শুধু girl না|data.0
35 আর 25, ভিত্তি 25|fdp.5
Spanish আর মোট, দুটোই বদলায়|data.5 fdp.4
60 জন, 30 আর 31তম কে?|data.3 stats.2
Hours × employee যোগ, ÷ 60|data.3 stats.1
Mode হলো hours, employee-এর সংখ্যা না|data.3 stats.3
বাঁ graph, Winnemucca, 20-এর উপরে|data.1
দুই graph-ই লাগবে, Galveston|data.1 data.4
July ÷ সব মাসের যোগ|data.4 fdp.4
তফাত ÷ St. Louis|fdp.5 data.4
(49 + 9) ÷ 557|data.4
557-এর মাঝেরটা 279তম|data.3 stats.2
Max − min, সবচেয়ে লম্বা দাগ|data.1 stats.3
Average ÷ pet সংখ্যা|data.5
বৃদ্ধি ÷ 2000-এর মান|fdp.5 data.4
কাদের বদলের percent প্রায় সমান?|data.4 ratio.2
Water হলো B-র bar-এর উপরের অংশ|data.1
Elevation graph-এ প্রায় একই উচ্চতা|data.1
2000-এর সবচেয়ে উঁচু bar|data.3 stats.2
1950-এর bar বাঁ থেকে যোগ করে 1,500|data.3 stats.2
3.0 আর তার বাঁয়ের bar, ÷ 3,000|data.3 data.4
উল্টো অংশ আগে যোগ করুন|data.3 data.4
Cost-এর দাগ সবচেয়ে খাড়া কোথায়?|data.1
Cost-এর দাগ সবচেয়ে সমতল কোথায়?|data.1
প্রথম 6 মাস অনুমান করে যোগ|data.4 stats.0
Cost দাগ temperature-এর কত নিচে?|data.5 data.1
Curve-এর সবচেয়ে নিচের জায়গা|data.2
12,000-এর উচ্চতায় বাঁ পাশে|data.2
Curve-এর চূড়া|data.2
4.2% = 1,000-এ 42। বিন্দু দেখুন, curve না|data.2 ratio.4
উপরে male, নিচে female|data.1 ratio.0
সব male যোগ করে 76 বাদ|prob.7 data.1
হালকা bar বেশি লম্বা কোথায়?|data.1
আগে female tennis|data.1 ratio.0
আসল revenue দেওয়া আছে?|data.6
[[cost-এর গুণক//customer-এর গুণক]]|data.6
Revenue আর cost, দুটোর দিক দেখুন|data.6 wordp.6
আসল সংখ্যা ছাড়া কোনটা নিশ্চিত?|data.6
"Could": চরম মান তুলনা করুন|data.1 inequality.1
130 = bar-এর বাঁ মাথা, 205 = ডান মাথা|data.0 data.1
এক সারি, দুটো ঘর|data.0
নিচের দুই সারি, ডানের তিন কলাম|data.0 fdp.4
ভিত্তি এই সারির মোট|data.0 fdp.4
প্রতিটা option-এর ঘরগুলো যোগ|data.5 data.0
1, 2 আর 3 জনের ভাগ যোগ|data.1
7.6 কোটির 6.7%|data.4 fdp.4
Percent × জনসংখ্যা|data.5
পাশাপাশি দুটো ভাগ যোগ|data.1` });
Object.entries({
ratio: `Possible totals|With a : b in lowest terms, a whole-number total is a multiple of a + b.
Which one runs out first|Find how many sets each ingredient allows. The smallest number is the limit.`,
stats: `Shortcuts with the change in the mean|Change in the mean = change in the sum ÷ n.
Reading curves and boxplots|A wider curve has a larger SD. A boxplot does not show the mean.`,
prob: `Three groups, no one in all three|Total = A + B + C − (in exactly two) + (in none).
Counting digits, and take it or leave it|Multiply the choices for each place. n optional items give 2ⁿ ways.`,
data: `When only percents are given|A percent change alone does not give the actual amounts.` }).forEach(([k, v]) => EN[k].push(...v.split("\n").map(l => [l.slice(0, l.indexOf("|")), l.slice(l.indexOf("|") + 1)])));
QS.forEach(q => { Q[q.id] = q; });
