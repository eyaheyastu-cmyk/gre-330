// ETS Quantitative Reasoning বই ধরে যোগ করা concept (অধ্যায়ের শেষে), আর বইয়ের প্রশ্ন নম্বর → hint → concept
const ADD = String.raw`
@number
# মাঝে কয়টা আছে, গোনা
= দুই প্রান্ত ধরে: শেষ − প্রথম + 1। দুই প্রান্ত বাদে: শেষ − প্রথম − 1।
Even বা odd গুনতে আগে 2 দিয়ে ভাগ করে ছোট সংখ্যা বানান, তারপর একই নিয়ম।
? How many even integers are greater than 10 and less than 40?
> 12 থেকে 38। 2 দিয়ে ভাগ করলে 6 থেকে 19।
> 19 − 6 + 1 = 14।
! 14
~ লাইনে দাঁড়ানোর প্রশ্নে নিজেকে গুনতে ভুলবেন না: সামনে 8, পেছনে 10 মানে মোট 19 জন।
* 25 থেকে 75, দুই প্রান্ত সহ, কয়টা integer? :: 51
@fdp
# ঘুরে আসা decimal
[[1//7]]-এর মতো fraction-এ digit একটা চক্রে ঘোরে। কত নম্বর digit, সেটা remainder দিয়ে ধরুন।
= 0.333... = [[1//3]], 0.777... = [[7//9]], 0.2727... = [[27//99]]
? What is the 40th digit to the right of the decimal point in the decimal form of [[5//37]]?
> [[5//37]] = 0.135135...। চক্র 3।
> 40 ÷ 3-এ remainder 1, তাই চক্রের প্রথমটা।
! 1
~ 0.999... ঠিক 1-এর সমান, কম না।
* 0.444... + 0.555... :: [[4//9]] + [[5//9]] = 1
# Number line-এ সমান ভাগ
পুরো দূরত্ব বের করুন, কয় ভাগ দেখুন, তারপর শুরু থেকে গুনে এগোন।
? Points P, Q, and R lie in order on a number line at [[1//4]], q, and [[5//6]]. PQ is twice QR. What is q?
> পুরো দূরত্ব: [[10//12]] − [[3//12]] = [[7//12]]।
> 3 ভাগের 2 ভাগ: [[7//18]]।
> [[1//4]] + [[7//18]] = [[9//36]] + [[14//36]]।
! [[23//36]]
* 2 আর 11-এর মাঝের দূরত্বের এক-তৃতীয়াংশ পথে কোন সংখ্যা? :: 2 + 3 = 5
@algebra
# Fraction কখন 0, কখন অচল
= Fraction 0 হয় শুধু উপরেরটা 0 হলে। নিচেরটা 0 হলে মান নেই (undefined)।
? [[(x − 1)(x + 4)//(x + 4)(x − 7)]] = 0. What is x?
> উপর 0: x = 1 বা −4।
> x = −4 নিলে নিচও 0, তাই বাদ।
! 1
~ উপর-নিচ কেটে দেওয়ার আগে দেখুন কোন মান বাদ গেল।
* [[x² − 9//x + 5]] = 0 :: x = 3 বা −3
@wordp
# কাজ আর বিশ্রামের চক্র
চক্রের দৈর্ঘ্য = কাজ + বিশ্রাম। একটা সময়রেখা আঁকুন, দুই চক্রের LCM পর্যন্ত দেখলেই যথেষ্ট।
? Machine P runs 5 hours and then rests 1 hour, repeatedly. Machine Q runs 7 hours and then rests 1 hour, repeatedly. Both start at 6:00 a.m. When do they first rest at the same time?
> P বিশ্রাম নেয় 5-6, 11-12, 17-18, 23-24 ঘণ্টায়।
> Q বিশ্রাম নেয় 7-8, 15-16, 23-24 ঘণ্টায়।
> প্রথম মিল 23-24। 6:00 a.m. + 23 ঘণ্টা।
! পরদিন ভোর 5:00 থেকে 6:00
* 25, 30 আর 50 minute পরপর তিনটা কাজ একসাথে শুরু। আবার কখন একসাথে? :: LCM 150 minute, মানে 2.5 ঘণ্টা পরে
@function
# ভেতরের জিনিস আগে মেলান
f(x) না দিয়ে f(x + 1) বা f([[x//2]]) দিলে, ভেতরটা যত চাই ততটা হতে x কত লাগে, আগে সেটা বের করুন।
? The function f is defined by f(2x − 1) = x² + x for all numbers x. What is f(7)?
> 2x − 1 = 7, তাই x = 4।
> 16 + 4।
! 20
~ ডান পাশে সোজা 7 বসাবেন না। x = 4, 7 না।
* f(x + 5) = 3x হলে f(9)? :: x = 4, তাই 12
# f(−x) আর একই মান ফিরে আসা
= সব x-এ f(−x) = f(x) হলে even, যেমন x²। f(−x) = −f(x) হলে odd, যেমন x³।
f(x + p) = f(x) মানে প্রতি p ঘর পরে একই মান।
? Is f(x) = [[x//x² + 4]] even, odd, or neither?
> f(−x) = [[−x//x² + 4]] = −f(x)।
! Odd
? If f(x + 3) = f(x) for all x and f(2) = 9, what is f(14)?
> 14 − 2 = 12, 3-এর multiple।
! 9
* x³ + 1 even না odd? :: কোনোটাই না
# আগের পদ দিয়ে পরের পদ
Rule-টা সামনে চালান, দরকার হলে উল্টো করে পেছনেও।
? Each term after the first is 3 times the preceding term, minus 4. The 3rd term is 29. What is the 1st term?
> পেছনে: (29 + 4) ÷ 3 = 11।
> (11 + 4) ÷ 3 = 5।
! 5
~ পেছনে যেতে কাজের ক্রমও উল্টো: আগে 4 যোগ, পরে 3 দিয়ে ভাগ।
* প্রথম দুই পদ 2 আর 6, এরপর প্রতিটা আগের সবগুলোর গড়। 4র্থ পদ? :: 3য় = 4, 4র্থ = [[2 + 6 + 4//3]] = 4
@coord
# কোন দিকটা ধরব: region
= y > mx + b মানে line-এর উপরে, y < mx + b মানে নিচে। Point বসিয়ে দেখলেই চলে।
? Region R is bounded by x = 0, y = 0, and 2x + 5y = 40. Is (10, 5) inside R?
> 2(10) + 5(5) = 45 > 40।
! না, বাইরে
? Point (a, b) lies on the line y = 0.8x in quadrant I. Which is greater, a or b?
> b = 0.8a।
! a
* একই region-এ (6, 5)? :: 12 + 25 = 37 < 40, ভেতরে
@circle
# Area আর বেড়া একসাথে
বাহু l আর w ধরুন। একটা সমীকরণ area থেকে, আরেকটা বেড়া থেকে। কোন পাশে বেড়া নেই খেয়াল করুন।
? A rectangular garden of area 600 square feet has a wall on one side and 70 feet of fence on the other three sides. What could its dimensions be?
> l + 2w = 70, lw = 600।
> (70 − 2w)w = 600 → w² − 35w + 300 = 0 → w = 15 বা 20।
! 40 × 15 অথবা 30 × 20
~ একই area-তে perimeter আলাদা হতে পারে: 36-এর জন্য 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6।
* Integer বাহু, area 20। কয়টা আলাদা perimeter? :: 3টা (42, 24, 18)
@stats
# SD দিয়ে মাপা
= মান = mean + k × SD। k হলো mean থেকে কত SD দূরে।
? A value of 40 is 2 standard deviations below the mean, and 70 is 3 standard deviations above it. Find the mean.
> মাঝে 5 SD = 30, তাই SD = 6।
> 40 + 12।
! 52
? In a normal distribution with mean 60, the value 48 is at about the 16th percentile. Estimate the standard deviation.
> 16th percentile মানে mean-এর 1 SD নিচে।
! 12
* Mean 20, SD 4। 2 SD-র ভেতরে কোন সীমা? :: 12 থেকে 28
# সবচেয়ে কম বা বেশি কত হতে পারে
Table-এ শুধু range থাকলে আসল মান জানা নেই। চরম মান বসিয়ে দেখুন।
? A list of 9 positive integers has median 8 and greatest value 20. What is the least possible sum?
> মাঝেরটা 8। নিচের 4টা সবচেয়ে ছোট: 1, 1, 1, 1।
> উপরের 4টা: 8, 8, 8, 20।
> 4 + 8 + 24 + 20।
! 56
? Heights are grouped as 140-149, ..., 170-179, and every group has students. What is the least possible range?
> সবচেয়ে ছোটজন 149, সবচেয়ে বড়জন 170।
! 21
~ "different integers" লেখা থাকলে 1, 1, 1 চলে না।
* 5টা আলাদা positive integer, median 6। সর্বনিম্ন sum? :: 1 + 2 + 6 + 7 + 8 = 24
@prob
# Probability distribution
সব ভাগের probability যোগ করলে 1। Continuous হলে area-ই probability।
= P(a < X < b) = মাঝের ভাগগুলোর যোগফল
? X lies in the intervals 0-1, 1-2, 2-3, 3-4 with probabilities 0.1, 0.35, 0.4, 0.15. What is P(1 < X < 3)?
> 0.35 + 0.4।
! 0.75
* একই X-এর জন্য P(X > 3)? :: 0.15
# কত থেকে কত হতে পারে
কতটা overlap জানা না থাকলে দুই চরম দেখুন।
= max(P(A), P(B)) ≤ P(A বা B) ≤ P(A) + P(B), তবে 1-এর বেশি না।
? P(A) = 0.3 and P(B) = 0.45. What is the range of possible values of P(A or B)?
> পুরো overlap: 0.45।
> একদম overlap নেই: 0.75।
! 0.45 থেকে 0.75
? Set A has 20 members, set B has 26. At least 3 members of A are not in B. What is the least number of members of B not in A?
> দুটোতেই আছে সবচেয়ে বেশি 17।
> 26 − 17।
! 9
~ Overlap জানা না থাকলে P(A) × P(B) করবেন না, সেটা শুধু independent হলে।
* P(A) = 0.7, P(B) = 0.6। P(A এবং B) কমপক্ষে কত? :: 0.3
# শর্ত দিয়ে সাজানো
কড়া শর্তের জিনিসটা আগে বসান, তারপর বাকিগুলো।
? The letters P, Q, R, S, T are arranged in a row. P must be 2nd and Q must not be next to P. How many arrangements?
> Q বসতে পারে 4th বা 5th: 2 ভাবে।
> বাকি 3টা অক্ষর 3 জায়গায়: 6।
! 12
? How many three-digit integers have digits that are all different?
> প্রথমটা 0 বাদে 9, পরেরটা 9, শেষেরটা 8।
! 648
* 5 জনের সারিতে A একদম প্রথমে। কয় ভাবে? :: 24
`;
const addCh = s => s.trim().split(/\n(?=@)/).forEach(b => { const [h, ...r] = b.split(/\n(?=# )/); CH[h.slice(1).trim()].push(...r.map(c => { const [t, ...l] = c.split("\n"); return { t: t.slice(2), l: l.filter(Boolean), nw: 1 }; })); });
addCh(ADD);
QS.push(
{id:"number11",t:"number",d:2,k:"ne",q:"How many odd integers are greater than 20 and less than 80?",a:"30",e:"21 থেকে 79: (79 − 21) ÷ 2 + 1 = **30**।"},
{id:"fdp11",t:"fdp",d:3,k:"ne",q:"What is the 50th digit to the right of the decimal point in the decimal form of [[2//7]]?",a:"8",e:"[[2//7]] = 0.285714..., চক্র 6। 50 ÷ 6-এ remainder 2, দ্বিতীয়টা **8**।"},
{id:"fdp12",t:"fdp",d:2,k:"qc",q:"The bar shows repeating decimals.",A:"0.666... + 0.444...",B:"1.1",a:0,e:"[[6//9]] + [[4//9]] = [[10//9]] = 1.111..., 1.1-এর চেয়ে সামান্য বেশি। **A বড়**।"},
{id:"algebra11",t:"algebra",d:2,k:"qc",q:"[[x(x − 5)//(x + 2)(x − 8)]] = 0",A:"x",B:"−1",a:0,e:"x = 0 বা 5, দুটোতেই নিচেরটা 0 না। দুটোই −1-এর বেশি। **A বড়**।"},
{id:"wordp11",t:"wordp",d:3,k:"ne",q:"Light A flashes every 24 seconds and light B every 40 seconds. They flash together at time 0. How many times do they flash together in the next 10 minutes?",a:"5",e:"LCM 120 seconds = 2 minutes। 10 ÷ 2 = **5** বার (শুরুরটা বাদে)।"},
{id:"function11",t:"function",d:3,k:"ne",q:"The function f is defined by f([[x//3]]) = x² − 1 for all numbers x. What is f(2)?",a:"35",e:"[[x//3]] = 2 হলে x = 6। 36 − 1 = **35**।"},
{id:"function12",t:"function",d:2,k:"mc",q:"Which of the following functions satisfies f(−x) = f(x) for all numbers x?",o:["x³","x² + x","x⁴ − 3x²","x³ + 2","|x| + x"],a:2,e:"শুধু জোড় power থাকলে চিহ্ন হারিয়ে যায়: **x⁴ − 3x²**। |x| + x: x = 1-এ 2, x = −1-এ 0।"},
{id:"function13",t:"function",d:3,k:"ms",q:"In a sequence, each term after the first is twice the preceding term, minus 1. The 3rd term is 17. Which of the following are in the sequence? Select all that apply.",o:["5","7","9","33"],a:[0,2,3],e:"পেছনে: 17 → 9 → 5। সামনে: 33। তাই **5, 9, 33**।"},
{id:"coord11",t:"coord",d:2,k:"ms",q:"Region R is bounded by x = 0, y = 0, and 3x + 4y = 48. Which of the following points lie inside R? Select all that apply.",o:["(4, 8)","(8, 7)","(10, 4)","(12, 3)"],a:[0,2],e:"3x + 4y: 44, 52, 46, 48। 48-এর কম হলে ভেতরে: **(4, 8), (10, 4)**। (12, 3) ঠিক line-এর উপর, ভেতরে না।"},
{id:"circle11",t:"circle",d:3,k:"ms",q:"A rectangular pen of area 800 square feet uses 80 feet of fence on three sides; the fourth side is a barn. Which of the following could be the length, in feet, of a side of the pen? Select all that apply.",o:["10","20","40","60"],a:[1,2],e:"l + 2w = 80, lw = 800 → w² − 40w + 400 = 0 → w = **20**, l = **40**। একটাই মাপ সম্ভব।"},
{id:"stats11",t:"stats",d:3,k:"ne",q:"In a distribution, 31 is 1.5 standard deviations below the mean and 49 is 3 standard deviations above the mean. What is the mean?",a:"37",e:"4.5 SD = 18, SD = 4। 31 + 6 = **37**।"},
{id:"stats12",t:"stats",d:3,k:"ne",q:"A list of 11 positive integers has median 9 and greatest value 15. What is the least possible sum of the integers?",a:"65",e:"পাঁচটা 1, মাঝে 9, তারপর চারটা 9, শেষে 15: 5 + 9 + 36 + 15 = **65**।"},
{id:"prob11",t:"prob",d:2,k:"ne",q:"X takes values in the intervals 0 to 1, 1 to 2, 2 to 3, and 3 to 4 with probabilities 0.12, 0.28, p, and 0.25. What is p?",a:"0.35",e:"সব মিলে 1: 1 − 0.65 = **0.35**।"},
{id:"prob12",t:"prob",d:3,k:"ms",q:"The probability of event A is 0.4 and the probability of event B is 0.25. Which of the following could be the probability that A or B, or both, occurs? Select all that apply.",o:["0.25","0.4","0.6","0.7"],a:[1,2],e:"সবচেয়ে কম 0.4 (B পুরো A-র ভেতরে), সবচেয়ে বেশি 0.65। তাই **0.4, 0.6**।"},
{id:"prob13",t:"prob",d:3,k:"ne",q:"The letters A, B, C, D, E are arranged in a row so that C is in the middle and A is not next to C. How many arrangements are possible?",a:"12",e:"A বসে 1st বা 5th-এ: 2 ভাবে। বাকি 3টা 3! = 6। মোট **12**।"},
);
// set → "প্রথম ধাপ|concept" ; concept = অধ্যায়.ক্রম
const HINT = { "quant-56": `চক্রের দৈর্ঘ্য বের করুন, 25 জোড় না বিজোড় ঘরে?|fdp.8
উপরের হিসাবটা আগে, তারপর ভাগ|qc.5
x + y যোগ করুন: 13n + 5। n বদলে দেখুন|number.7 qc.2
r আর s বসিয়ে দুটোর আসল মান বের করুন|inequality.5
n negative even: base উল্টে দিন, power positive হবে|exponent.1
Percent জানা, দাম জানা নেই|qc.2 fdp.4
5 ঘণ্টাকে second করুন|ratio.4
[[n(n + 1)//2]]-এ n = 200|function.4
বিজোড় যোগফল হলে একটা prime অবশ্যই 2|number.2
n = 45k + 18: দুই পদেই common কী?|number.6 number.5
পুরো দূরত্বকে BC-র ভাগে মাপুন: 1 + 3 + 1|fdp.9
Tax সহ মানে 100% + 8%|fdp.6
মোট আয় ÷ প্রতি mile|ratio.2
কোন কাজে fraction বদলায় না? গুণ আর ভাগ|fdp.0
z = −1, −0.5 বসিয়ে ভাঙুন|exponent.6 inequality.3
তিনটা ব্যবধানের LCM|wordp.7 number.4
756-কে prime-এ ভাঙুন|number.3
150 কি 3-এর multiple? চক্রে কোথায় শুরু|function.6
Indonesia বাদ দিন, বাকিটা 2 : 1 ভাগ|ratio.0`,
"quant-78": `Fraction 0 মানে উপরেরটা 0|algebra.7
x² দিয়ে দুই পাশ গুণ করুন (positive)|qc.1
m-এর চিহ্ন জানা নেই|qc.2
PV ধ্রুব: চাপ আর আয়তন উল্টো|ratio.3
"x percent of"-কে [[x//100]] লিখুন|fdp.4
দুই bracket থেকে 2 আর 3 বের করুন|algebra.3
দুটো point line-এর কোন পাশে?|coord.7
প্রথমটাকে দ্বিতীয়টা দিয়ে ভাগ করলে y|algebra.2
আগে একটার দাম|algebra.6
উপরে-নিচে একই base, power বিয়োগ|exponent.0
√10 প্রায় 3.2। 0 আর negative গুনেছেন?|inequality.4 number.8
শুধু একটার মালিক মোট 1,000 জন|prob.7
20 দিয়ে গুণ করে গুছান|algebra.0 fdp.0
প্রতিটা point বসান: 60-এর কম হতে হবে|coord.7
অর্ধেকের 70% থাকে, তারপর 8 যোগ|fdp.6 algebra.6
প্রতি minute-এর কাজ যোগ|wordp.3
প্রতি 1 ঘর পরে একই মান|function.8`,
"quant-98": `কেন্দ্র থেকে কোণা = diagonal-এর অর্ধেক|coord.4 triangle.4
Perimeter ÷ বাহুর সংখ্যা|circle.1
Slope-এর চিহ্নটুকুই লাগবে|coord.1
y বদলালে কি কোণও বদলায়?|triangle.3 qc.4
Diameter সবচেয়ে লম্বা chord|circle.4
3-4-5: একটায় 12 feet|triangle.3
30-60-90, তারপর area|triangle.4 triangle.2
Volume থেকে r, তারপর 2πr|circle.6 circle.2
Square-এর diagonal = diameter, তারপর ভাগ|circle.5
Radius-এর ratio-কে square|triangle.6 circle.2
l + 2w = 140, lw = 2,400|circle.7
একটা উদাহরণ line আঁকুন, যেমন y = x − 1|coord.0 coord.2
r + s = 180|triangle.0 ratio.0`,
"quant-118": `মোট sum থেকে জানা দুটো বাদ|stats.0
20 জনে 45-54 দলের কয়জন? বয়স ঠিক জানা নেই|stats.8
পরপর সংখ্যায় mean = median|number.7 stats.0
মোট 90টা, বাদ যাবে 11, 22, ...|prob.10 number.8
"কিন্তু দুটোই না": দুটোই দুবার বাদ|prob.4
জোড়া 20টা, একই গুণফল আছে?|prob.0
Lemon বাদ দিলে নতুন মোট 85|fdp.4 data.1
R-এর median থেকে overlap গুনুন|number.8 stats.2
Positive কয়টা? 3টা তোলা|prob.2 prob.5
68 জন মোটের কত percent?|stats.6
যোগে SD বদলায় না, গুণে বদলায়|stats.4
দুই মানের মাঝে মোট কত SD?|stats.7
দুটোতেই সবচেয়ে বেশি কয়জন?|prob.9
মাঝের তিন ভাগ যোগ|prob.8
একক দেখুন: thousands|data.0 data.4
Graph-এর মান × পরিমাণ|data.1
Minute-কে ঘণ্টা, তারপর × $0.55|ratio.4 data.5
kg → pound → 5 pound-এর ভাগ|ratio.4
480 minute ÷ প্রতি dozen, দুই বছরে|data.5
বেশি বাড়ি যে বছরে, গড় সেদিকে|stats.1
Median-এর রেখা পড়ছেন তো?|fdp.5 data.1
Sum = mean × সংখ্যা|stats.0 data.5
মোট দামের 3%|fdp.4 data.4
মোট বৃদ্ধি ÷ 60 বছর|data.3
Student-এর টাকা ÷ income|fdp.4 data.4
প্রতি বছর ভাগটা অনুমান করুন|data.4`,
"quant-154": `ছবি আঁকুন: অর্ধেক RS + অর্ধেক ST|fdp.9
Median শূন্যের দুই পাশে, mean যেকোনো কিছু|stats.2 qc.2
36-এর factor জোড়াগুলো লিখুন|circle.7 number.3
Square খুলে যোগ করুন|algebra.3
যোগফল x + y বনাম z|triangle.1 qc.1
Nonmember = c − 10|wordp.0
n = 4, 5, 6 বসিয়ে দেখুন|number.3 qc.2
10 ÷ 11-এ remainder 10, 100-এ 1। চক্র?|number.6
x বসিয়ে quadratic: দুটো y|algebra.4
Area-র ratio থেকে root|triangle.6 circle.2
পাশাপাশি point-এর দূরত্ব|coord.4
ছোটজন সবচেয়ে বড়, বড়জন সবচেয়ে ছোট ধরুন|stats.8
x-এর জায়গায় −x বসান|function.8
0.1% = 10^{−3}|exponent.2 fdp.4
15th percentile প্রায় −1 SD|stats.7
60টা গাড়ি ধরুন: 30, 10, 10, 10|fdp.4 algebra.6
28 ÷ 7 = 4 বার দ্বিগুণ|function.5
12 − 6 আর 12 + 6|stats.7
19 থেকে পেছনে আর সামনে চলুন|function.9
Shandra নিজেকেও গুনুন|number.8
10^{6}x = [[9//x]]|algebra.0 exponent.4
900 million বনাম 42 million|data.4
Card সংখ্যা × সর্বনিম্ন, × সর্বোচ্চ দাম|inequality.6 data.5
বৃদ্ধি ÷ 1990-এর মান|fdp.5
মোট card থেকে দশটার যোগফল বাদ|data.5`,
"quant-186": `x negative: odd power-এর চিহ্ন?|inequality.5
দুই পাশ খুলে cancel করুন|qc.1
[[3//9]] + [[7//9]]|fdp.8
R-এর খরচ r ধরে দুটোই লিখুন|wordp.0 qc.1
Negative power মানে উল্টে দেওয়া|exponent.1
s = X-এর গড়, তার মানে কী?|stats.0
2π(r + 12) − 2πr|circle.2
নিচের দুই কোণ সমান, x বাইরের কোণ|triangle.0
8C4 আর 8C5|prob.2
Leg 2x আর 5x, area থেকে x|triangle.2 triangle.3
Percent point না, percent increase|fdp.5
সব 2-এর power করুন|exponent.2
সবার rate থেকে P আর R-এর rate বাদ|wordp.3
l আর 0.75l|circle.0 fdp.4
নিচের 10টা যত ছোট, উপরের 10টাও|stats.8
39 কেটে দিন, কোন y পুরো ভাগ যায়?|number.3
যাদের আছে 1 জন × যাদের নেই 4 জন|prob.2 prob.3
x + y + z = 2z, z জোড়|number.1
সর্বনিম্ন আর সর্বোচ্চ overlap|prob.9
গুণ করে ab আর a + b বসান|algebra.5
2012-তে সমান: 100 ধরে পেছনে যান|fdp.6
"Rest" অংশ ÷ মোট|data.1 data.5
বড় bar − ছোট bar|stats.3 data.1
Europe-এর 29% থেকে মোট বের করুন|data.5 fdp.4
কোনটা "must be true", শুধু সম্ভব না|data.5`,
"quant-212": `−6-এর নিচে মানে −5-এরও নিচে|inequality.0
x = 24, 25, 26 বসান|stats.2 qc.2
r² + t: একটা even, একটা odd|number.1 number.7
[[x + 3//2]] = 4 হতে x কত?|function.7
গড় বের করুন, median কার বেতন?|stats.2 stats.0
45°-এর চেয়ে কম কোণে x বড় না y?|coord.7 triangle.4
শুধু শেষ digit 4-এর power|number.7
Power গুছিয়ে দুই পাশ তুলনা|exponent.0 qc.2
R ধরে দুই দৈর্ঘ্য লিখুন|triangle.2 circle.0
Formula-য় C = 210 বসান|algebra.0
দুটোতেই আছে 30 − 25 = 5%|prob.7
n + f = 12, 3n + 5f = 52|algebra.1
x = −0.5, y = −0.1 বসান|exponent.6 inequality.5
H-এর জায়গা আগে ঠিক করুন|prob.10
j = 2, k = 10 বসিয়ে গুনুন|number.8 algebra.6
Root নিন: 23 × 10^{8}|exponent.4
পানির উচ্চতা × 1.1 = 270|circle.6 fdp.6
AB ভূমি, উচ্চতা কত লাগবে?|triangle.2 coord.0
চক্র 24 আর 48 ঘণ্টা, সময়রেখা আঁকুন|wordp.7
প্রতি দলের গড় × মানুষ|stats.1
প্রতিবার আগের সবগুলোর গড়|function.9
তিনটা সংখ্যা আলাদা বের করে মোট দিয়ে ভাগ|data.5 fdp.0
কোন সারির সংখ্যা কাছাকাছি?|stats.4
যোগ করে 4 দিয়ে ভাগ|stats.0 data.0
বৃদ্ধি ÷ spring-এর সংখ্যা|fdp.5` };
const BQ = {}, QREF = {};
const addHint = H => { for (const k in H) { BQ[k] = H[k].split("\n").map(l => { const z = l.lastIndexOf("|"), h = l.slice(0, z), c = l.slice(z + 1); return { h, c: c.trim().split(" ").filter(Boolean) }; }); BQ[k].forEach((q, i) => q.c.forEach(c => ((QREF[c] ??= {})[k] ??= []).push(i + 1))); } };
addHint(HINT);
// Official Guide 3rd ed-এর Math Review, PDF page
const OGP = { number: [252,253,254,252,252,,253,260], fdp: [255,260,259,163,264,265,266,285], ratio: [263,263,263,,263,263], exponent: [273,274,273,273,258,258,261], algebra: [275,277,277,271,279,278,,271], inequality: [280,280,280,261,281,262], wordp: [282,283,283,284,283,282,287], function: [281,281,282], coord: [287,289,290,289,288,293,294,291], triangle: [308,310,314,311,312,312,314], circle: [316,309,318,319,321,321,322,317], stats: [341,342,341,343,345,362,342,345], prob: [348,349,350,352,354,,,347,358,353], data: [330,333,339,336,,366], qc: [133,133,133,133,,133] };
