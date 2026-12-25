// পড়ার বই: অধ্যায় ধরে concept আর নিজের বানানো example। কোনো বই থেকে কপি না।
// @অধ্যায় · # concept · সাধারণ লাইন = ব্যাখ্যা · = নিয়ম · ? প্রশ্ন · > ধাপ · ! উত্তর · ~ ফাঁদ · * নিজে করুন :: উত্তর
// "বুঝেছি" চিহ্ন concept-এর ক্রম ধরে save হয়, তাই নতুন concept অধ্যায়ের শেষে যোগ করুন।
const EXTRA = [
{ id:"qc", en:"Quantitative Comparison", bn:"A বড়, B বড়, সমান, নাকি বলা যায় না" },
{ id:"roots", v:1, en:"Word roots", bn:"শব্দের টুকরো চিনে অচেনা শব্দ ধরা" },
{ id:"aw", v:1, en:"Issue essay", bn:"30 মিনিটে গোছানো যুক্তি লেখা" },
];
const READ = String.raw`
@number
# Integer, positive, zero
Integer মানে পূর্ণ সংখ্যা: ..., −2, −1, 0, 1, 2, ... Fraction বা decimal integer না। 0 even, কিন্তু positive-ও না, negative-ও না।
= Nonnegative মানে 0 বা তার বেশি। Positive মানে 0 বাদ।
? How many integers x satisfy −3 < x ≤ 4?
> −3 নেই, 4 আছে। তাই −2 থেকে 4।
> 4 − (−2) + 1 = 7।
! 7টা
* How many nonnegative integers are less than 5? :: 5টা: 0, 1, 2, 3, 4
# Even আর odd
জোড়-বিজোড়ের নিয়ম মুখস্থ না থাকলে 2 আর 3 বসিয়ে দেখুন।
= even ± even = even, odd ± odd = even, even ± odd = odd। গুণে একটাও even থাকলে ফল even।
? If a is odd and b is even, is a² + 3b + 1 odd or even?
> a² odd, 3b even, 1 odd।
> odd + even + odd = even।
! Even। যাচাই: a = 3, b = 2 দিলে 9 + 6 + 1 = 16।
~ ভাগের কোনো নিয়ম নেই। 6 ÷ 2 = 3 odd, 8 ÷ 2 = 4 even।
* n odd হলে n(n + 1) কী? :: Even, কারণ n + 1 even।
# Prime number
Prime-এর ঠিক দুটো আলাদা positive factor: 1 আর সে নিজে।
= 1 prime না। 2 একমাত্র even prime। 30-এর নিচে: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29।
? Is 91 prime?
> √91 প্রায় 9.5, তাই 2, 3, 5, 7 দিয়ে দেখলেই চলে।
> 91 = 7 × 13।
! না
~ 51 = 3 × 17, 57 = 3 × 19, 91 = 7 × 13। এই তিনটা দেখতে prime লাগে।
* 30 আর 40-এর মাঝে prime কয়টা? :: 2টা: 31, 37
# Prime factorization আর factor গোনা
প্রতিটা integer-কে prime-এর গুণফল হিসেবে একভাবেই লেখা যায়। এটাই factor, GCF, LCM সব প্রশ্নের চাবি।
= n = p^{a} × q^{b} হলে factor (a + 1)(b + 1)টা।
? How many positive factors does 360 have?
> 360 = 2^{3} × 3^{2} × 5^{1}।
> (3 + 1)(2 + 1)(1 + 1) = 24।
! 24টা
~ Prime factor (360-এর আলাদা prime factor তিনটা: 2, 3, 5) আর factor এক জিনিস না।
* 100-এর factor কয়টা? :: 2^{2} × 5^{2}, তাই 3 × 3 = 9টা
# GCF আর LCM
GCF: দুটোতেই যা আছে, ছোট power। LCM: সব prime, বড় power।
= GCF × LCM = দুই সংখ্যার গুণফল।
? Two bells ring every 12 and 18 minutes. They ring together at noon. When do they next ring together?
> 12 = 2^{2} × 3, 18 = 2 × 3^{2}।
> LCM = 2^{2} × 3^{2} = 36।
! 12:36-এ
* 24 আর 36-এর GCF? :: 12
# Divisibility-র shortcut
ভাগ না করেই বোঝা যায়।
= 3: digit-এর যোগফল 3 দিয়ে যায়। 4: শেষ দুই digit। 9: digit-এর যোগফল 9 দিয়ে যায়। 6: 2 আর 3 দুটো দিয়েই যায়।
? If the four-digit number 5,2n4 is divisible by 9, what is the digit n?
> 5 + 2 + n + 4 = 11 + n।
> 9-এর multiple হতে 11 + n = 18।
! n = 7
* 1,236 কি 12 দিয়ে ভাগ যায়? :: হ্যাঁ। যোগফল 12 (3 দিয়ে যায়), শেষে 36 (4 দিয়ে যায়)।
# Remainder
= n-কে d দিয়ে ভাগ করলে remainder r মানে n = dk + r, আর 0 ≤ r < d।
? When n is divided by 8, the remainder is 5. What is the remainder when 2n + 1 is divided by 8?
> সবচেয়ে সহজ n = 5।
> 2(5) + 1 = 11, 11 ÷ 8-এ remainder 3।
! 3
~ ছোট সংখ্যাকে বড় দিয়ে ভাগ করলে remainder ছোট সংখ্যাটাই: 5 ÷ 8-এ remainder 5।
* 50-এর কম কোন positive integer-গুলো 12 দিয়ে ভাগে remainder 7 দেয়? :: 7, 19, 31, 43
# পরপর সংখ্যা আর units digit
পরপর integer-এ গড় = median = (প্রথম + শেষ) ÷ 2। Power-এর শেষ digit চক্রে ঘোরে।
= পরপর k-টা integer-এর গুণফল সবসময় k! দিয়ে ভাগ যায়।
? What is the units digit of 3^{50}?
> চক্র: 3, 9, 7, 1। দৈর্ঘ্য 4।
> 50 ÷ 4-এ remainder 2, দ্বিতীয়টা 9।
! 9
* 2^{40}-এর units digit? :: চক্র 2, 4, 8, 6। 40 ÷ 4-এ remainder 0, তাই শেষেরটা: 6
@fdp
# Fraction-এর হিসাব
যোগ-বিয়োগে নিচের সংখ্যা সমান করুন, গুণে সোজা উপর-উপর নিচ-নিচ, ভাগে দ্বিতীয়টা উল্টে গুণ।
= [[a//b]] ÷ [[c//d]] = [[a//b]] × [[d//c]]
? What is [[3//4]] + [[5//6]]?
> LCM 12: [[9//12]] + [[10//12]]।
! [[19//12]]
~ [[a//b + c]] কে [[a//b]] + [[a//c]] করা যায় না। উপরের যোগ ভাঙা যায়, নিচেরটা না।
* [[2//3]] ÷ [[4//9]] :: [[2//3]] × [[9//4]] = [[3//2]]
# Fraction তুলনা
আড়াআড়ি গুণ করুন। যার উপরের সংখ্যার পাশে বড় গুণফল, সে বড়।
? Which is greater, [[7//12]] or [[9//16]]?
> 7 × 16 = 112, 9 × 12 = 108।
! [[7//12]]
= Positive fraction-এ উপরে বাড়লে বড় হয়, নিচে বাড়লে ছোট হয়।
* [[5//11]] আর [[1//2]]: কোনটা বড়? :: [[1//2]], কারণ 5 × 2 = 10 < 11
# Decimal আর place value
Tenths, hundredths, thousandths। Scientific notation-এ 0.00045 = 4.5 × 10^{−4}।
? What is 0.06 ÷ 0.0015?
> দুটোকেই 10,000 দিয়ে গুণ: 600 ÷ 15।
! 40
* 0.3 × 0.02 :: 0.006
# চেনা fraction, decimal, percent
এগুলো চোখ বুজে জানলে প্রতিটা test-এ কয়েক মিনিট বাঁচে।
= [[1//8]] = 12.5%, [[1//6]] ≈ 16.7%, [[1//5]] = 20%, [[1//3]] ≈ 33.3%, [[3//8]] = 37.5%, [[5//8]] = 62.5%, [[5//6]] ≈ 83.3%, [[7//8]] = 87.5%
? What is 37.5% of 64?
> [[3//8]] × 64 = 24।
! 24
* 240-এর 62.5% :: [[5//8]] × 240 = 150
# Percent-এর তিন প্রশ্ন
Part = percent × whole। কোনটা whole সেটা ধরাই আসল কাজ। "of"-এর পরে যা থাকে সেটাই whole।
? 18 is what percent of 45?
> [[18//45]] = [[2//5]]।
! 40%
? 18 is 45 percent of what number?
> 0.45w = 18, w = 40।
! 40
* 150 হলো কোন সংখ্যার 120%? :: 125
# Percent change
= Change % = [[নতুন − পুরোনো//পুরোনো]] × 100। নিচে সবসময় **পুরোনোটা**।
? A price falls from $80 to $60. What is the percent decrease? What percent increase brings it back?
> কমা: [[20//80]] = 25%।
> ফেরা: [[20//60]] = 33.3%।
! 25% কমে, ফিরতে 33[[1//3]]% বাড়তে হবে
~ "Percent" আর "percentage point" আলাদা। 20% থেকে 25% মানে 5 percentage point, কিন্তু 25 percent বৃদ্ধি।
* 50 থেকে 65: কত % বাড়ল? :: 30%
# পরপর percent change
যোগ-বিয়োগ করবেন না, multiplier গুণ করুন।
= 20% বাড়া = ×1.2, 15% কমা = ×0.85
? A salary rises 20% and then falls 10%. What is the net change?
> 1.2 × 0.9 = 1.08।
! 8% বৃদ্ধি
* 10% বেড়ে আবার 10% বাড়লে মোট? :: 1.21, মানে 21%
# Interest আর লাভ-ক্ষতি
Simple interest শুধু আসলের উপর। Compound interest আগের সুদের উপরও।
= Simple: P(1 + rt)। Compound (বছরে একবার): P(1 + r)^{t}।
? $1,000 is invested at 10% annual interest for 2 years. How much more does compound interest earn than simple interest?
> Simple: 1,000 × 1.2 = 1,200।
> Compound: 1,000 × 1.21 = 1,210।
! $10
* Cost $40, sell $52: profit cost-এর কত %? :: [[12//40]] = 30%
@ratio
# Ratio মানে ভাগ
3 : 5 মানে প্রতি 8 ভাগে 3 ভাগ আর 5 ভাগ। আসল সংখ্যা 3x আর 5x।
= Ratio থেকে আসল সংখ্যা জানা যায় না, শুধু অনুপাত।
? The ratio of cats to dogs in a shelter is 3 : 5, and there are 14 more dogs than cats. How many animals are there?
> 5x − 3x = 14, x = 7।
> মোট 8x = 56।
! 56
~ Cats হলো মোটের [[3//8]], [[3//5]] না।
* 4 : 7 ratio, মোট 55। বড়টা কত? :: x = 5, তাই 35
# দুটো ratio জোড়া দেওয়া
মাঝের জিনিসটা দুই ratio-তে সমান করুন।
? a : b = 3 : 4 and b : c = 6 : 5. What is a : c?
> b = 12 করুন: a : b = 9 : 12, b : c = 12 : 10।
! a : c = 9 : 10
* x : y = 1 : 2, y : z = 3 : 4 হলে x : z? :: 3 : 8
# Proportion আর cross multiply
= [[a//b]] = [[c//d]] হলে ad = bc
? If 5 notebooks cost $8, how much do 12 notebooks cost?
> [[5//8]] = [[12//x]] → 5x = 96।
! $19.20
~ দুই পাশে একক একই জায়গায় রাখুন: notebook উপরে তো দুই পাশেই উপরে।
* 6 : x = 9 : 12 :: x = 8
# সরাসরি আর উল্টো সম্পর্ক
Direct: একটা বাড়লে অন্যটা একই হারে বাড়ে (y = kx)। Inverse: একটা বাড়লে অন্যটা কমে (xy = k)।
? Six pumps empty a tank in 10 hours. How long do 15 such pumps take?
> কাজ সমান: 6 × 10 = 60 pump-hour।
> 60 ÷ 15 = 4।
! 4 ঘণ্টা
* y ∝ [[1//x]], x = 4 হলে y = 9। x = 6 হলে y? :: xy = 36, y = 6
# Unit বদলানো
একক fraction-এর মতো cancel করুন।
? A car travels 72 kilometers per hour. How many meters per second is that?
> [[72 × 1000//3600]] = 20।
! 20 m/s
* 3 yards = কত inch? (1 yard = 3 feet, 1 foot = 12 inches) :: 108
~ Area-র একক square হয়: 1 square yard = 9 square feet, 3 না।
# Ratio বদলে গেলে
যোগ-বিয়োগ হলে x দিয়ে লিখে সমীকরণ বানান।
? The ratio of red to blue beads is 2 : 3. After 10 red beads are added, the ratio is 4 : 3. How many blue beads are there?
> [[2x + 10//3x]] = [[4//3]] → 6x + 30 = 12x → x = 5।
> Blue = 3x = 15।
! 15
* 1 : 4 ratio। দুটোতেই 6 যোগ করলে 1 : 2। প্রথমে কয়টা করে ছিল? :: x + 6 : 4x + 6 = 1 : 2 → 2x + 12 = 4x + 6 → x = 3, তাই 3 আর 12
@exponent
# Exponent-এর নিয়ম
= x^{a} × x^{b} = x^{a+b}, x^{a} ÷ x^{b} = x^{a−b}, (x^{a})^{b} = x^{ab}, (xy)^{a} = x^{a}y^{a}
? Simplify (2x³)² × x^{4}.
> (2x³)² = 4x^{6}।
> 4x^{6} × x^{4} = 4x^{10}।
! 4x^{10}
~ x^{3} + x^{3} = 2x^{3}, x^{6} না। যোগে exponent বদলায় না।
* 5^{7} ÷ 5^{4} :: 125
# Zero, negative, fraction exponent
= x^{0} = 1 (x ≠ 0), x^{−n} = [[1//x^{n}]], x^{1/n} = n-তম root
? What is 8^{2/3} × 2^{−3}?
> 8^{2/3} = (cube root of 8)² = 4।
> 2^{−3} = [[1//8]]।
! [[1//2]]
* 27^{1/3} + 9^{0} :: 3 + 1 = 4
# Base সমান করুন
Power-এ x থাকলে দুই পাশকে একই prime base-এ আনুন।
? If 9^{x+1} = 27^{x−1}, what is x?
> 3^{2x+2} = 3^{3x−3}।
> 2x + 2 = 3x − 3।
! x = 5
* 8^{x} = 4^{6} :: 3x = 12, x = 4
# বড় power যোগ করলে common নিন
? What is 2^{10} + 2^{10} + 2^{11}?
> 2^{10} + 2^{10} = 2^{11}।
> 2^{11} + 2^{11} = 2^{12}।
! 2^{12} = 4,096
? 3^{8} − 3^{6} is divisible by which primes?
> 3^{6}(9 − 1) = 3^{6} × 2^{3}।
! 2 আর 3
* 5^{21} − 5^{20} :: 5^{20} × 4
# Root সরল করা
= √(ab) = √a × √b। কিন্তু √(a + b) ≠ √a + √b।
? Simplify √72 − √8.
> √72 = 6√2, √8 = 2√2।
! 4√2
~ √49 = 7, শুধু positive। কিন্তু x² = 49 হলে x = 7 **বা −7**।
* √(9 + 16) :: 5 (3 + 4 = 7 না)
# নিচ থেকে root সরানো
? Write [[6//√3]] without a radical in the denominator.
> উপর-নিচে √3 দিয়ে গুণ: [[6√3//3]]।
! 2√3
? [[4//√5 − 1]]
> উপর-নিচে (√5 + 1) দিয়ে গুণ: নিচে 5 − 1 = 4।
! √5 + 1
* [[10//√2]] :: 5√2
# 0 আর 1-এর মাঝের সংখ্যা
Square করলে ছোট হয়, root নিলে বড় হয়। QC-তে এটা প্রায়ই আসে।
= 0 < x < 1 হলে x² < x < √x। x > 1 হলে উল্টো।
? x = 0.25. Arrange x², x, √x from least to greatest.
> x² = 0.0625, √x = 0.5।
! x², x, √x
* −1 < x < 0 হলে x² আর x³: কোনটা বড়? :: x², কারণ সেটা positive
@algebra
# একটা সমীকরণ
দুই পাশে একই কাজ করুন। Fraction থাকলে আগে LCM দিয়ে গুণ।
? [[x//3]] + [[x//4]] = 14
> 12 দিয়ে গুণ: 4x + 3x = 168।
! x = 24
~ দুই পাশকে x দিয়ে ভাগ করবেন না, x = 0 হলে একটা উত্তর হারায়।
* 5(x − 2) = 3x + 4 :: x = 7
# দুটো সমীকরণ
একটাকে গুণ করে মিলিয়ে যোগ বা বিয়োগ করুন।
? 3x + 2y = 16 and x − 2y = 0
> যোগ করুন: 4x = 16, x = 4।
> y = 2।
! x = 4, y = 2
~ x + 2y = 5 আর 2x + 4y = 10 আসলে একই সমীকরণ। তাতে x-এর মান বের হয় না।
* x + y = 11, x − y = 3 :: x = 7, y = 4
# গোটা expression খুঁজুন
প্রশ্ন x + y চাইলে x আর y আলাদা করে লাগবে না।
? If 5x + 3y = 21 and x + 3y = 9, what is x + y?
> যোগ: 6x + 6y = 30।
! x + y = 5
* 2x + 7y = 10, 6x + y = 14 হলে x + y? :: 8x + 8y = 24, তাই 3
# তিনটা special product
= (a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², (a + b)(a − b) = a² − b²
? What is 103 × 97?
> (100 + 3)(100 − 3) = 10,000 − 9।
! 9,991
? If x² − y² = 40 and x − y = 4, what is x + y?
> (x + y)(4) = 40।
! 10
* 51² − 49² :: 100 × 2 = 200
# Quadratic: factor করা
এক পাশে 0 আনুন, তারপর গুণফল আর যোগফল মেলান।
? x² − 2x = 15
> x² − 2x − 15 = 0। গুণফল −15, যোগফল −2: −5 আর 3।
> (x − 5)(x + 3) = 0।
! x = 5 বা −3
~ (x − 5)(x + 3) = 7 হলে x − 5 = 7 লেখা যায় না। আগে 0 বানাতে হবে।
* x² + 7x + 12 = 0 :: x = −3 বা −4
# Quadratic formula আর root-এর যোগফল
= ax² + bx + c = 0 হলে x = [[−b ± √(b² − 4ac)//2a]]। যোগফল [[−b//a]], গুণফল [[c//a]]।
b² − 4ac positive হলে দুটো real root, 0 হলে একটা, negative হলে নেই।
? For what positive k does x² + kx + 25 = 0 have exactly one real solution?
> k² − 100 = 0।
! k = 10
* 2x² − 8x + 3 = 0-এর root দুটোর যোগফল? :: 4
# সংখ্যা বসানো (plugging in)
Option-এ variable থাকলে সহজ সংখ্যা বসান, উত্তর বের করুন, তারপর কোন option মেলে দেখুন।
? A rope of length L meters is cut into p equal pieces. How many meters long are 3 pieces?
> L = 20, p = 10 ধরি। এক টুকরা 2, তিন টুকরা 6।
> [[3L//p]] = [[60//10]] = 6। মেলে।
! [[3L//p]]
~ 0, 1 বা প্রশ্নে থাকা সংখ্যা বসাবেন না, একাধিক option মিলে যেতে পারে।
* Option-এ সংখ্যা থাকলে কী করবেন? :: মাঝেরটা (C) বসিয়ে শুরু করুন। ছোট না বড় লাগবে বুঝলে বাকি option কাটা যায়।
@inequality
# চিহ্ন কখন ঘোরে
= Negative দিয়ে গুণ বা ভাগ করলে < হয়ে যায় >। যোগ-বিয়োগে কিছু হয় না।
? −3x + 4 > 19
> −3x > 15।
> −3 দিয়ে ভাগ, চিহ্ন ঘুরল।
! x < −5
~ Variable দিয়ে গুণ-ভাগ করবেন না, যদি না জানেন সেটা positive নাকি negative।
* 7 − 2x ≤ 1 :: x ≥ 3
# জোড়া inequality
তিন অংশে একই কাজ করুন।
? −1 ≤ 2x + 3 < 9
> 3 বিয়োগ: −4 ≤ 2x < 6।
! −2 ≤ x < 3
* −6 < −3x < 9 :: −3 < x < 2
# Inequality যোগ করা
একই দিকের দুটো inequality **যোগ** করা যায়, বিয়োগ করা যায় না।
? 2 < x < 5 and 1 < y < 4. What are the possible values of x − y?
> −4 < −y < −1।
> যোগ: −2 < x − y < 4।
! −2 আর 4-এর মাঝে
* 3 < a < 7, 2 < b < 6: a + b? :: 5 আর 13-এর মাঝে
# Absolute value মানে দূরত্ব
|x − a| হলো number line-এ x থেকে a-র দূরত্ব।
= |x| = k (k > 0) মানে x = k বা −k
? |2x − 5| = 9
> 2x − 5 = 9 → x = 7।
> 2x − 5 = −9 → x = −2।
! 7 আর −2
~ |x − 3| = −2-এর কোনো সমাধান নেই। দূরত্ব negative হয় না।
* |x + 4| = 1 :: −3 আর −5
# Absolute value inequality
= |x| < k মানে −k < x < k (মাঝে)। |x| > k মানে x < −k বা x > k (বাইরে)।
? |x − 6| ≤ 2
> 6 থেকে দূরত্ব 2 বা কম।
! 4 ≤ x ≤ 8
? Write "between 10 and 24" as an absolute value inequality.
> মাঝখান 17, দূরত্ব 7।
! |x − 17| < 7
* |x| > 3 :: x < −3 বা x > 3
# চিহ্ন দেখে প্রশ্ন
xy > 0 মানে একই চিহ্ন। xy < 0 মানে উল্টো চিহ্ন। x² সবসময় ≥ 0।
? If x²y < 0 and xy > 0, what are the signs of x and y?
> x² positive, তাই y negative।
> xy positive, তাই x-ও negative।
! দুটোই negative
* a³b² < 0 হলে a? :: Negative
# সবচেয়ে বড় আর সবচেয়ে ছোট
গুণফলের সীমা চাইলে চার কোণা হিসাব করুন।
? −4 ≤ a ≤ 3 and −2 ≤ b ≤ 5. What is the least possible value of ab?
> (−4)(−2) = 8, (−4)(5) = −20, (3)(−2) = −6, (3)(5) = 15।
! −20
* −3 ≤ x ≤ 2 হলে x²-এর সর্বোচ্চ আর সর্বনিম্ন? :: 9 আর 0। সর্বনিম্ন 4 না, কারণ x = 0 হতে পারে।
@wordp
# বাক্য থেকে সমীকরণ
is = সমান, of = গুণ, "5 less than x" = x − 5 (উল্টো ক্রম), "twice as many A as B" = A = 2B।
? Rima has 5 fewer than three times as many books as Karim. Together they have 43. How many does Rima have?
> Karim k, Rima 3k − 5।
> 4k − 5 = 43, k = 12।
! 31
~ শেষে দেখুন প্রশ্ন কার সংখ্যা চায়। 12 option-এ থাকবেই।
* x-এর চেয়ে 7 কম হলো 20। x? :: 27
# দূরত্ব, গতি, সময়
= Distance = rate × time। মুখোমুখি বা উল্টো দিকে: গতি যোগ। একই দিকে তাড়া: গতি বিয়োগ।
? A bus leaves at 50 mph. One hour later a car follows at 70 mph. How long does the car need to catch the bus?
> Bus 50 mile এগিয়ে।
> ব্যবধান কমে ঘণ্টায় 20 mile। 50 ÷ 20 = 2.5।
! 2.5 ঘণ্টা
* 45 minutes-এ 60 km: ঘণ্টায় কত? :: 80 km/h
# গড় গতি
= Average speed = মোট দূরত্ব ÷ মোট সময়। দুই গতির গড় না।
? Nila drives 120 km at 60 km/h and returns at 40 km/h. What is her average speed?
> সময়: 2 + 3 = 5 ঘণ্টা। দূরত্ব 240।
! 48 km/h
~ 50 ভুল উত্তর। ধীর গতিতে বেশি সময় কাটে, তাই গড় ধীরটার দিকে টানে।
* 30 km/h-এ 1 ঘণ্টা, 60 km/h-এ 2 ঘণ্টা। গড়? :: 150 ÷ 3 = 50
# একসাথে কাজ
প্রতি ঘণ্টার কাজ যোগ করুন, সময় যোগ করবেন না।
= [[1//a]] + [[1//b]] = [[1//একসাথে সময়]]
? One pipe fills a tank in 6 hours and another in 12 hours. How long do they take together?
> [[1//6]] + [[1//12]] = [[3//12]] = [[1//4]]।
! 4 ঘণ্টা
~ উত্তর সবসময় দ্রুতজনের সময়ের চেয়ে কম হবে। না হলে ভুল।
* 3 ঘণ্টা আর 6 ঘণ্টা একসাথে? :: 2 ঘণ্টা
# মিশ্রণ
খাঁটি জিনিসের পরিমাণ ধরে সমীকরণ লিখুন।
? How many liters of pure water must be added to 20 liters of a 30% salt solution to make it 20% salt?
> লবণ: 6 liter, বদলায় না।
> 6 = 0.2(20 + w) → w = 10।
! 10 liter
* 10 liter 50% আর 30 liter 10% মেশালে? :: 5 + 3 = 8, [[8//40]] = 20%
# বয়স আর সময়
এখনকার বয়স variable ধরুন, তারপর যোগ-বিয়োগ।
? Tuhin is three times as old as Mou. In 10 years he will be twice as old. How old is Mou now?
> 3m + 10 = 2(m + 10)।
! m = 10
* 4 বছর আগে বয়স ছিল x। 6 বছর পরে? :: x + 10
# খরচ, আয়, লাভ
= Profit = revenue − cost। Revenue = দাম × সংখ্যা।
? A shop has fixed costs of $600 and pays $4 for each mug it sells at $10. How many mugs must it sell to break even?
> প্রতি mug-এ লাভ $6।
> 600 ÷ 6 = 100।
! 100টা
* একই দোকান $300 লাভ করতে কয়টা বেচবে? :: 900 ÷ 6 = 150
@function
# Function কী
f(x) = 2x + 1 মানে যা ঢোকাবেন, তাকে দ্বিগুণ করে 1 যোগ। x-এর জায়গায় পুরোটা বসান।
? If f(x) = x² − 3x, what is f(a + 1)?
> (a + 1)² − 3(a + 1) = a² + 2a + 1 − 3a − 3।
! a² − a − 2
~ f(a + 1) আর f(a) + 1 এক না।
* f(x) = 5 − x² হলে f(−2)? :: 1
# Function-এর ভেতরে function
f(g(x))-এ ভেতরেরটা আগে।
? f(x) = 3x, g(x) = x − 4. What is f(g(10)) − g(f(10))?
> g(10) = 6, f(6) = 18।
> f(10) = 30, g(30) = 26।
! −8
* একই f, g দিয়ে g(g(9))? :: 1
# Domain: কোন x চলবে না
= নিচের সংখ্যা 0 হতে পারবে না। Square root-এর ভেতর negative হতে পারবে না।
? What is the domain of f(x) = [[√(x + 2)//x − 3]]?
> x + 2 ≥ 0 → x ≥ −2।
> x ≠ 3।
! x ≥ −2, কিন্তু x ≠ 3
* √(9 − x²) কোন x-এ চলে? :: −3 ≤ x ≤ 3
# নতুন symbol
GRE নিজে নতুন চিহ্ন বানায়। ভয় নেই, সংজ্ঞায় যা আছে তাই করুন।
? For all numbers, a ◆ b = ab − 2b. What is 5 ◆ (3 ◆ 4)?
> 3 ◆ 4 = 12 − 8 = 4।
> 5 ◆ 4 = 20 − 8 = 12।
! 12
* একই নিয়মে 2 ◆ 7? :: 14 − 14 = 0
# Arithmetic sequence
প্রতিবার একই সংখ্যা যোগ হয়।
= a_{n} = a_{1} + (n − 1)d। যোগফল = [[n(প্রথম + শেষ)//2]]।
? What is the sum of the multiples of 3 from 3 to 90?
> 30টা পদ।
> [[30 × 93//2]] = 1,395।
! 1,395
~ পদ গুনতে (শেষ − প্রথম) ÷ d + 1। +1 ভুলবেন না।
* 5, 9, 13, ...-এর 20তম পদ? :: 5 + 19 × 4 = 81
# Geometric sequence
প্রতিবার একই সংখ্যা দিয়ে গুণ।
= a_{n} = a_{1} × r^{n−1}
? A population of 500 doubles every 3 hours. What is it after 12 hours?
> 12 ÷ 3 = 4 বার দ্বিগুণ।
> 500 × 16।
! 8,000
* 81, 27, 9, ...-এর 6ষ্ঠ পদ? :: [[1//3]]
# ঘুরে ঘুরে আসা pattern
কয়েকটা পদ লিখলেই চক্র ধরা পড়ে। তারপর remainder।
? The sequence 4, −1, 7, 4, −1, 7, ... repeats. What is the sum of the first 50 terms?
> এক চক্রের যোগফল 10। 50 = 16 চক্র + 2 পদ।
> 160 + 4 − 1।
! 163
* একই sequence-এর 100তম পদ? :: 100 ÷ 3-এ remainder 1, তাই 4
@coord
# Point আর quadrant
(x, y): আগে ডানে-বাঁয়ে, পরে উপরে-নিচে।
= Quadrant I (+, +), II (−, +), III (−, −), IV (+, −)
? If (a, b) is in quadrant II, in which quadrant is (b, a)?
> a < 0, b > 0। তাই (b, a) হলো (+, −)।
! Quadrant IV
* (−3, 5)-কে x-axis-এ প্রতিফলন করলে? :: (−3, −5)
# Slope
= Slope = [[y_{2} − y_{1}//x_{2} − x_{1}]]। ডানে উঠলে positive, ডানে নামলে negative।
? What is the slope of the line through (−1, 7) and (3, −1)?
> [[−1 − 7//3 − (−1)]] = [[−8//4]]।
! −2
~ সমান্তরাল ভূমির line-এর slope 0। খাড়া line-এর slope নেই (undefined)।
* (2, 5) আর (6, 7) :: [[1//2]]
# y = mx + b
m হলো slope, b হলো y-intercept। x-intercept পেতে y = 0 বসান।
? What is the x-intercept of 3x − 4y = 24?
> y = 0: 3x = 24।
! 8
? Write the equation of the line with slope 2 through (3, 1).
> 1 = 2(3) + b → b = −5।
! y = 2x − 5
* 2x + 5y = 10-এর slope? :: −[[2//5]]
# সমান্তরাল আর লম্ব
= Parallel: একই slope। Perpendicular: গুণফল −1 (উল্টে দিয়ে চিহ্ন বদল)।
? Line k is perpendicular to y = [[3//4]]x + 1 and passes through (0, 2). What is its equation?
> Slope −[[4//3]]।
! y = −[[4//3]]x + 2
* y = 5x-এর লম্ব line-এর slope? :: −[[1//5]]
# দূরত্ব আর midpoint
দূরত্ব মানে লুকানো right triangle, Pythagoras।
= Distance = √((x_{2} − x_{1})² + (y_{2} − y_{1})²)
? What is the distance between (1, 2) and (7, 10)?
> ডানে 6, উপরে 8।
! 10
* (1, 2) আর (7, 10)-এর midpoint? :: (4, 6)
# Parabola
y = a(x − h)² + k-এর চূড়া (h, k)। a > 0 হলে উপরের দিকে খোলা, তাই k সর্বনিম্ন।
? What are the x-intercepts and vertex of y = x² − 4x − 5?
> (x − 5)(x + 1) = 0 → x = 5, −1।
> চূড়ার x দুটোর মাঝে: 2। y = 4 − 8 − 5 = −9।
! x-intercept 5 আর −1, vertex (2, −9)
* y = −(x − 3)² + 7-এর সর্বোচ্চ মান? :: 7
# Graph সরানো আর circle
f(x) + 3: উপরে 3। f(x + 3): **বাঁয়ে** 3। −f(x): উল্টে যায়।
= Circle: (x − h)² + (y − k)² = r²
? Is the point (4, 6) inside the circle (x − 1)² + (y − 2)² = 36?
> 9 + 16 = 25 < 36।
! ভেতরে
* (x + 2)² + y² = 49-এর center আর radius? :: (−2, 0), 7
@triangle
# কোণ
= সোজা line-এ 180°। আড়াআড়ি দুই line-এ মুখোমুখি কোণ সমান। Triangle-এর তিন কোণে 180°।
Parallel line কাটলে সব ছোট কোণ সমান, সব বড় কোণ সমান, আর ছোট + বড় = 180°।
? Two angles of a triangle measure 48° and 67°. What is the exterior angle at the third vertex?
> বাইরের কোণ = বাকি দুটোর যোগফল।
! 115°
* Parallel line-এ একটা কোণ 110°। ছোট কোণ? :: 70°
# বাহু আর কোণ
বড় কোণের সামনে বড় বাহু। সমান কোণের সামনে সমান বাহু।
= তৃতীয় বাহু > বিয়োগফল, আর < যোগফল
? Two sides are 5 and 9. How many integer values can the third side have?
> 4 < x < 14: 5 থেকে 13।
! 9টা
* 3, 4, 8 দিয়ে triangle হয়? :: না, 3 + 4 < 8
# Area
= [[1//2]] × base × height। Height সবসময় base-এর উপর লম্ব।
? A triangle has base 10 and area 35. What is its height?
> 5h = 35।
! 7
~ Obtuse triangle-এ height বাইরে পড়তে পারে। হেলানো বাহুকে height ভাববেন না।
* Right triangle-এর leg 6 আর 11। Area? :: 33
# Pythagoras আর triplet
= a² + b² = c², c হলো সবচেয়ে বড় বাহু। 3-4-5, 5-12-13, 8-15-17, 7-24-25 আর তাদের multiple।
? A 26-foot ladder leans against a wall with its base 10 feet away. How high does it reach?
> 10-24-26 হলো 5-12-13-এর দ্বিগুণ।
! 24 feet
* Leg 9 আর 12। Hypotenuse? :: 15
# Special right triangle
= 45-45-90: x, x, x√2। 30-60-90: x, x√3, 2x (30°-এর সামনে x)।
? The diagonal of a square is 10. What is its area?
> বাহু [[10//√2]], square করলে 50।
! 50
? In a 30-60-90 triangle the hypotenuse is 14. What is the longer leg?
> ছোট leg 7।
! 7√3
* 45-45-90-এ leg 5। Hypotenuse? :: 5√2
# Equilateral triangle
তিন বাহু সমান, তিন কোণ 60°। মাঝ বরাবর কাটলে দুটো 30-60-90।
= Area = [[s²√3//4]]
? What is the area of an equilateral triangle with side 6?
> [[36√3//4]]।
! 9√3
* Side 8 হলে height? :: 4√3
# Similar triangle
কোণ এক হলে আকার এক, বাহু সমানুপাতিক।
= বাহুর ratio k হলে area-র ratio k²
? Two similar triangles have sides in the ratio 2 : 5. The smaller has area 12. What is the larger area?
> [[25//4]] × 12।
! 75
~ Area-তে k না, k²। Volume-এ k³।
* বাহু তিনগুণ করলে area? :: 9 গুণ
@circle
# চতুর্ভুজ
= Rectangle: lw। Parallelogram: base × height। Trapezoid: [[1//2]](b_{1} + b_{2})h।
Square-এর সব বাহু সমান, সব কোণ 90°। Parallelogram-এর সামনাসামনি বাহু আর কোণ সমান।
? A trapezoid has parallel sides 8 and 14 and height 5. What is its area?
> [[1//2]] × 22 × 5।
! 55
* Rectangle-এর perimeter 30, এক বাহু 9। Area? :: 9 × 6 = 54
# Polygon-এর কোণ
= n বাহুর ভেতরের কোণের যোগফল (n − 2) × 180°। বাইরের কোণের যোগফল সবসময় 360°।
? What is each interior angle of a regular octagon?
> 6 × 180 = 1,080। 1,080 ÷ 8।
! 135°
* Hexagon-এর ভেতরের কোণের যোগফল? :: 720°
# Circle-এর ভিত্তি
= Circumference = 2πr। Area = πr²। Diameter = 2r।
? The area of a circle is 49π. What is its circumference?
> r = 7।
! 14π
~ π-এর মান বসানোর আগে option দেখুন। বেশিরভাগ উত্তর π রেখেই দেওয়া।
* Radius দ্বিগুণ করলে area? :: 4 গুণ
# Arc আর sector
পুরো circle-এর কত ভাগ, সেটাই সব।
= [[কোণ//360]] = [[arc//circumference]] = [[sector area//πr²]]
? A sector has radius 6 and central angle 80°. What is its area?
> [[80//360]] = [[2//9]]। [[2//9]] × 36π।
! 8π
* Radius 9, কোণ 120°। Arc কত? :: [[1//3]] × 18π = 6π
# Circle-এর ভেতরের কোণ
= Arc-এর উপর inscribed কোণ = central কোণের অর্ধেক। Diameter-এর উপর inscribed কোণ 90°। Tangent, radius-এর সাথে 90°।
? Triangle ABC is inscribed in a circle, AB is a diameter of length 13, and AC = 5. What is BC?
> C কোণ 90°, তাই 5-12-13।
! 12
* Central angle 100° হলে একই arc-এর inscribed angle? :: 50°
# ভেতরে বসানো আকার
Square-এর ভেতরে circle: diameter = বাহু। Circle-এর ভেতরে square: diameter = diagonal।
? A circle is inscribed in a square of side 8. What is the area outside the circle but inside the square?
> 64 − 16π।
! 64 − 16π
~ ছায়া দেওয়া অংশ = বড় − ছোট। সোজা formula খুঁজবেন না।
* Radius 5 circle-এর ভেতরে বসানো square-এর area? :: Diagonal 10, area 50
# 3D আকার
= Box: volume lwh, surface 2(lw + lh + wh)। Cylinder: volume πr²h, surface 2πr² + 2πrh। Box-এর কোণাকুণি √(l² + w² + h²)।
? What is the longest rod that fits in a box 2 by 3 by 6?
> √(4 + 9 + 36) = √49।
! 7
* Cylinder: r = 3, h = 5। Total surface area? :: 18π + 30π = 48π
@stats
# Mean
= Sum = mean × সংখ্যা। প্রায় সব mean প্রশ্ন sum দিয়ে সহজ হয়।
? The mean of 6 numbers is 14. When one is removed, the mean of the rest is 12. Which number was removed?
> 84 − 60।
! 24
* 4টা test-এর গড় 80। পঞ্চমটায় কত পেলে গড় 82? :: 410 − 320 = 90
# Weighted mean
বড় দল গড়কে নিজের দিকে টানে।
? 20 students average 70 and 30 students average 80. What is the overall average?
> [[1400 + 2400//50]]।
! 76
~ 75 না। 80-ওয়ালা দল বড়, তাই গড় 80-র কাছে।
* দুই দলের গড় 60 আর 90, মোট গড় 70। কোন দল বড়? :: 60-এর দল, 2 : 1
# Median আর mode
Median: সাজানোর পরে মাঝেরটা। জোড় সংখ্যক হলে মাঝের দুটোর গড়। Mode: সবচেয়ে বেশিবার যেটা।
? What is the median of 12, 3, 9, 20, 7, 9?
> সাজানো: 3, 7, 9, 9, 12, 20।
! 9
~ আগে **সাজান**। সবচেয়ে বড়টা 20 থেকে 2,000 করলেও median বদলায় না, mean বদলায়।
* 1, 2, 3, 4, 100: mean আর median? :: 22 আর 3
# Range আর quartile
Range = বড় − ছোট। Q1, Q2, Q3 data-কে চার ভাগ করে। Q2 = median।
= Interquartile range = Q3 − Q1, মাঝের 50% data।
? Find the interquartile range of 2, 4, 5, 7, 8, 10, 13, 15.
> নিচের অর্ধেক 2, 4, 5, 7 → Q1 = 4.5।
> উপরের অর্ধেক 8, 10, 13, 15 → Q3 = 11.5।
! 7
Boxplot-এ box-এর দুই পাশ Q1 আর Q3, মাঝের দাগ median, দুই লেজ min আর max।
* Boxplot-এর box-এ কত % data? :: প্রায় 50%
# Standard deviation
Mean থেকে সংখ্যাগুলো গড়ে কতটা ছড়ানো। সাধারণত হিসাব করতে হয় না, তুলনা করতে হয়।
= সবগুলোতে c যোগ করলে SD একই। সবগুলোকে k দিয়ে গুণ করলে SD |k| গুণ।
? Set A is 4, 6, 8. Set B is 104, 106, 108. Which has the greater standard deviation?
> B = A + 100। ছড়ানো একই।
! সমান
? Find the standard deviation of 2, 4, 6, 8.
> Mean 5। দূরত্বের square: 9, 1, 1, 9। গড় 5।
! √5
* সব সংখ্যা সমান হলে SD? :: 0
# Normal distribution
ঘণ্টার মতো আকার। Mean = median = mode, মাঝখানে।
= Mean ± 1 SD-তে প্রায় 68%, ± 2 SD-তে প্রায় 95%। এক পাশে: 34%, 14%, 2%।
? Scores are normally distributed with mean 500 and standard deviation 100. About what percent are between 400 and 700?
> 400 থেকে 500: 34%। 500 থেকে 700: 34 + 14।
! প্রায় 82%
* একই test-এ 600-এর উপরে? :: প্রায় 16%
# Percentile
80th percentile মানে প্রায় 80% মানুষ আপনার সমান বা নিচে। 80% নম্বর না।
? In a normal distribution, about what percentile is a value 1 SD above the mean?
> 50 + 34।
! প্রায় 84th
* Median কোন percentile? :: 50th
@prob
# গোনার মূল নিয়ম
= পরপর ধাপ হলে **গুণ**। এটা অথবা ওটা হলে (একসাথে না) **যোগ**।
? A menu has 4 soups, 5 mains, and 3 desserts. How many three-course meals are possible?
> 4 × 5 × 3।
! 60
* 3-digit সংখ্যা কয়টা যাদের সব digit odd? :: 5 × 5 × 5 = 125
# Order লাগলে: permutation
= n জনকে সারিতে n! ভাবে। n থেকে r জন সাজাতে [[n!//(n − r)!]]।
? In how many ways can gold, silver, and bronze be awarded among 8 runners?
> 8 × 7 × 6।
! 336
? How many arrangements are there of the letters in LEVEL?
> 5! ÷ (2! × 2!): L দুটো, E দুটো।
! 30
* 5টা বই তাকে সাজানো যায় কত ভাবে? :: 120
# Order না লাগলে: combination
= nCr = [[n!//r!(n − r)!]]। Committee, দল, হাতে তাস: order লাগে না।
? A team of 2 boys and 3 girls is chosen from 5 boys and 6 girls. How many teams are possible?
> 5C2 = 10, 6C3 = 20।
! 200
~ President আর secretary আলাদা পদ, তাই order লাগে। দুজন member হলে লাগে না।
* 7C2 :: 21
# Probability
= P = [[পছন্দের ফল//মোট ফল]], সবসময় 0 থেকে 1। P(না) = 1 − P(হ্যাঁ)।
? An integer from 1 to 20 is chosen at random. What is the probability that it is prime?
> 2, 3, 5, 7, 11, 13, 17, 19: 8টা।
! [[2//5]]
* দুটো coin-এ অন্তত একটা head? :: 1 − [[1//4]] = [[3//4]]
# And, or
= P(A এবং B) = P(A) × P(B), যদি independent হয়। P(A বা B) = P(A) + P(B) − P(দুটোই)।
? P(A) = 0.5, P(B) = 0.4, and A and B are independent. What is P(A or B)?
> দুটোই: 0.2।
> 0.5 + 0.4 − 0.2।
! 0.7
* একটা die-তে 6, আর coin-এ head? :: [[1//12]]
# ফেরত না রেখে তোলা
প্রতিবার মোট একটা করে কমে।
? A bag has 5 red and 3 blue balls. Two are drawn without replacement. What is the probability that both are red?
> [[5//8]] × [[4//7]] = [[20//56]]।
! [[5//14]]
* একই bag থেকে দুটোই blue? :: [[3//8]] × [[2//7]] = [[3//28]]
# "অন্তত একটা"
সোজা পথে অনেক case। উল্টো পথে একটাই।
= P(অন্তত একটা) = 1 − P(একটাও না)
? A shooter hits with probability [[2//3]]. What is the probability of at least one hit in 3 shots?
> একটাও না: [[1//3]] × [[1//3]] × [[1//3]] = [[1//27]]।
! [[26//27]]
* 3টা coin-এ অন্তত একটা tail? :: [[7//8]]
# Overlapping set (Venn)
= মোট = A + B − দুটোই + কোনোটাই না
? Of 80 students, 45 take math, 38 take biology, and 12 take neither. How many take both?
> 80 = 45 + 38 − x + 12 → x = 15।
! 15
* উপরের উদাহরণে শুধু math নেয় কতজন? :: 45 − 15 = 30
@data
# আগে graph পড়ুন, পরে প্রশ্ন
30 সেকেন্ড দিন: title, axis, একক (thousands নাকি millions), নিচের ছোট নোট।
= প্রশ্নের প্রথম কাজ: কোন graph, কোন সারি, কোন বছর।
? A graph's axis reads "Sales (in thousands of dollars)" and a bar reaches 45. What were the sales?
> 45 × 1,000।
! $45,000
~ Percent-এর graph থেকে আসল সংখ্যা পেতে মোট লাগে। মোট না থাকলে তুলনা করা যায় না।
* Pie chart-এ 15%, মোট $800। কত? :: $120
# Bar, line, circle graph
Bar তুলনা দেখায়, line সময়ের সাথে বদল, circle মোটের ভাগ।
? In a circle graph, rent is 30% of a $2,400 budget. What is the central angle of the rent sector?
> 0.30 × 360।
! 108°
* Line graph-এ সবচেয়ে খাড়া অংশ কী বোঝায়? :: ওই সময়ে সবচেয়ে বেশি বদল (পরিমাণে, percent-এ না)
# Scatterplot আর trend line
প্রতিটা বিন্দু একজন মানুষ বা একটা জিনিস। Trend line হলো গড়পড়তা সম্পর্ক।
? A trend line passes through (2, 30) and (6, 50), where x is hours studied and y is score. What does it predict for 5 hours?
> Slope 5। 30 + 3 × 5।
! 45
~ সম্পর্ক থাকা মানেই কারণ না। Correlation আর causation আলাদা।
* একটা বিন্দু trend line-এর উপরে: মানে? :: আসল মান অনুমানের চেয়ে বেশি
# Histogram আর frequency table
Histogram-এ bar মানে একটা range-এ কতগুলো আছে।
? Scores 1, 2, 3, 4 occur 3, 5, 8, 4 times. What are the mean and median?
> মোট 20। Sum = 3 + 10 + 24 + 16 = 53।
> 10 আর 11 নম্বর মান: দুটোই 3।
! Mean 2.65, median 3
~ Mean বের করতে 1, 2, 3, 4-এর গড় নেবেন না। কতবার আছে সেটা দিয়ে গুণ লাগবে।
* উপরের data-য় mode? :: 3
# কাছাকাছি মান ধরুন
Option দূরে দূরে থাকলে round করুন।
? From 1,987 to 3,042 is approximately what percent increase? (A) 34% (B) 53% (C) 153%
> 2,000 থেকে 3,000: 50%।
! (B) 53%
~ 153% হলো নতুনটা পুরোনোর কত ভাগ, বৃদ্ধি না।
* 498-এর 31% প্রায়? :: 500 × 0.31 = 155-এর কাছে
# কয়েক ধাপের প্রশ্ন
এক graph থেকে percent, অন্যটা থেকে মোট, তারপর গুণ।
? In 2010 a firm had 400 workers, 35% of them women. In 2020 it had 500, 44% of them women. What was the percent increase in the number of women?
> 140 আর 220।
> [[80//140]] ≈ 0.571।
! প্রায় 57%
~ 44 − 35 = 9 ভুল উত্তর। মোট বদলেছে, তাই আসল সংখ্যা লাগবে।
* একই firm-এ পুরুষ কত বাড়ল? :: 260 থেকে 280, মানে 20
@qc
# চারটা উত্তর, সবসময় একই
A: Quantity A বড়। B: Quantity B বড়। C: সমান। D: তথ্য দিয়ে বলা যায় না।
= দুই পাশে শুধু পরিষ্কার সংখ্যা থাকলে উত্তর কখনো D না।
? A: 17 × 23. B: 400.
> 17 × 23 = 20² − 3² = 391।
! B বড়
* A: √50, B: 7 :: A বড়, কারণ 7² = 49
# হিসাব না, তুলনা
দুই পাশ থেকে একই জিনিস কেটে দিন।
= দুই পাশে যোগ-বিয়োগ সবসময় চলে। গুণ-ভাগ শুধু positive দিয়ে।
? x > 0. A: 5x + 9. B: 3x + 9.
> 9 আর 3x cancel করুন: 2x বনাম 0।
! A বড়
* A: [[1//2]] + [[1//3]] + [[1//7]], B: [[1//3]] + [[1//7]] + [[1//4]] :: A বড়, [[1//2]] বনাম [[1//4]]
# D খুঁজুন: দুবার সংখ্যা বসান
একবার সহজ সংখ্যা, তারপর উল্টো ধরনের। দুবার দুই ফল এলেই D।
= যা বসাবেন: 0, 1, negative, 0 আর 1-এর মাঝের fraction, বড় সংখ্যা।
? A: x². B: x.
> x = 2: A বড়।
> x = 0.5: B বড়।
! D
~ দুবার একই ফল এলে সেটা প্রমাণ না। তৃতীয়টা একটু অদ্ভুত নিন।
* x integer, x ≠ 0। A: x², B: x :: D। x = 2 দিলে A বড়, x = 1 দিলে সমান
# শর্তটা কাজে লাগান
মাঝখানে যা দেওয়া আছে, সেটা কোনো কারণেই দেওয়া।
? xy < 0. A: |x + y|. B: |x| + |y|.
> উল্টো চিহ্ন, তাই যোগে কাটাকাটি হয়।
> x = 3, y = −2: 1 বনাম 5।
! B বড়
* xy > 0 হলে একই প্রশ্ন? :: C, একই চিহ্নে দুটো সমান
# ছবিকে বিশ্বাস করবেন না
Figure সবসময় মাপমতো আঁকা না। যা লেখা আছে বা প্রমাণ হয়, শুধু সেটাই সত্যি।
? In triangle PQR, angle P looks like 90° but nothing is marked. PQ = 3 and PR = 4. A: QR. B: 5.
> P 90° হলে 5, কিন্তু কোণ বদলানো যায়।
! D
~ তবে coordinate system, number line আর data graph মাপমতো আঁকা থাকে।
* ছবিতে দুটো কোণ সমান দেখায়, লেখা নেই। ধরা যাবে? :: না
# কঠিন হিসাব এড়ান
উত্তর ঠিক কত, সেটা না। কে বড়, শুধু সেটা।
? A: 0.49 × 812. B: 406.
> 406 হলো 812-র ঠিক অর্ধেক। 0.49 অর্ধেকের কম।
! B বড়
? A: 101^{2} − 99^{2}. B: 400.
> (200)(2) = 400।
! C, সমান
* A: [[11//21]], B: [[50//101]] :: A বড়। [[11//21]] অর্ধেকের বেশি, [[50//101]] অর্ধেকের কম
@tc
# Option দেখার আগে নিজের শব্দ ভাবুন
আগে option দেখলে ভুল শব্দও ঠিক মনে হতে পারে।
= 1) পুরো বাক্য পড়ুন। 2) Clue খুঁজুন। 3) নিজের সহজ শব্দ বসান, বাংলা হলেও চলবে। 4) তারপর মেলান।
? The normally ______ critic wrote an unexpectedly warm review.
> unexpectedly warm, তাই normally = কড়া।
> নিজের শব্দ: harsh।
! caustic, acerbic ধরনের কিছু
* "Though wealthy, she lived ______ life." নিজের শব্দ? :: সাদামাটা: austere, frugal, spartan
# একই দিকের সংকেত
because, since, and, so, thus, therefore, indeed, semicolon (;), colon (:)। এগুলোর পরে একই কথা চলে।
? His prose is ______: he never uses two words where one will do.
> Colon-এর পরে ব্যাখ্যা: কম শব্দ।
! terse, concise, laconic
~ Colon আর semicolon বেশিরভাগ সময় বাক্যের উত্তরটাই অন্য ভাষায় বলে দেয়।
* "The evidence is weak; indeed, it is ______." :: আরও জোরালো করে দুর্বল: negligible, flimsy
# উল্টো দিকের সংকেত
but, although, despite, yet, however, rather than, far from, paradoxically, ostensibly, once ... now।
? Far from being ______, the committee examined every receipt twice.
> Far from = উল্টো। Committee খুব সতর্ক।
! negligent, careless
~ "not", "hardly", "anything but" থাকলে নিজের শব্দটা আবার উল্টে দেখুন।
* "Once ______, the theory is now taught in every school." :: একসময় অগ্রহণযোগ্য: heretical, controversial
# শব্দটা ভালো অর্থের, নাকি খারাপ
সঠিক শব্দ মনে না এলে শুধু + বা − লিখুন। তারপর উল্টো চিহ্নের option বাদ দিন।
? The film's few moments of charm cannot redeem its ______ plot.
> redeem দরকার, মানে plot খারাপ: −।
! hackneyed, trite চলবে। Ingenious, lucid বাদ।
* "Critics lauded her ______ analysis." + না −? :: +, যেমন incisive, astute
# ছোট তথ্যেও clue থাকে
"a single \"no\"", "three pages on a doorknob": এমন ছোট ছবিটাই clue।
? The author's ______ is evident in his three-page description of a doorknob.
> তিন page একটা হাতলের জন্য: অতিরিক্ত খুঁটিনাটি বা অতিরিক্ত কথা।
! prolixity, verbosity
* "He tips waiters more than the cost of the meal." কেমন মানুষ? :: munificent, magnanimous
# চেনা শব্দের অচেনা অর্থ
সহজ শব্দ দেখে নিশ্চিন্ত হবেন না।
= qualify = সীমাবদ্ধ করা, arrest = থামানো, tender = প্রস্তাব দেওয়া, want = অভাব, check = আটকানো, flag = ঝিমিয়ে পড়া, champion = পক্ষ নেওয়া, plastic = সহজে আকার বদলায়
? New evidence led the author to ______ her earlier claim, limiting it to coastal towns.
> limiting = সীমা টানা।
! qualify
* "The dam checked the river's flow." checked? :: আটকে দিয়েছে
@tcm
# সহজ blank আগে
Blank (i) থেকে শুরু করার কোনো নিয়ম নেই। যেখানে clue সবচেয়ে পরিষ্কার, সেখান থেকে।
? The minister's (i)______ manner misled many; behind the easy jokes was a mind that (ii)______ every detail.
> misled, তাই ভেতরে-বাইরে উল্টো।
> (i)-এর clue: easy jokes = হালকা মেজাজ।
> (ii) উল্টো: খুব খুঁটিয়ে দেখে।
! (i) flippant, (ii) scrutinized
* তিন blank-এর একটা ভুল হলে কত নম্বর? :: 0। সব ঠিক হতে হবে, আংশিক নম্বর নেই
# Blank-এর মধ্যে সম্পর্ক
দুটো blank একই দিকে নাকি উল্টো, সেটা আগে ঠিক করুন।
? The more the company (i)______ its safety record, the more (ii)______ reporters became.
> The more ... the more: একসাথে বাড়ে।
> Company গলা ফাটাচ্ছে, reporter-রা সন্দেহ করছে।
! (i) touted, (ii) skeptical
* "What was once (i)___ is now (ii)___": দুটো blank? :: উল্টো
# দ্বিতীয় বাক্যে প্রায়ই clue থাকে
লম্বা passage-এ শেষের বাক্যটা প্রথমটাকে বুঝিয়ে দেয়।
? The island's economy is remarkably (i)______. When tourism collapsed, fishing and farming simply (ii)______.
> tourism ধসেও চলল: একাধিক আয়ের পথ, টেকসই।
! (i) resilient, (ii) took up the slack
~ প্রথম blank-এ আটকে থাকবেন না। পুরোটা পড়ে ফিরে আসুন।
* প্রথম বাক্যে কোনো clue নেই। কী করবেন? :: পরের বাক্য পড়ুন, উত্তর সেখানে
# বাক্যের দিক অনুসরণ করুন
প্রতিটা মোড়ে একটা তীর আঁকুন: → একই দিক, ← উল্টো।
? Her early novels were (i)______, selling a few hundred copies. (←) Yet critics (ii)______ them, (→) and by her death she was regarded as (iii)______.
> কম বিক্রি: অচেনা।
> Yet: critics পছন্দ করেছে।
> and: শেষে বড় মাপের লেখক।
! (i) obscure, (ii) extolled, (iii) a luminary
* Yet-এর বদলে "and" থাকলে (ii)? :: উল্টে যেত: ignored, dismissed
# শেষে পুরোটা পড়ে দেখুন
সব blank বসিয়ে একবারে পুরোটা পড়ুন। অর্থ মেলে তো?
? Because the drug's benefits were (i)______, the agency was (ii)______ to approve it.
> দুটো অর্থ সম্ভব: ভালো ফল → রাজি, অথবা দুর্বল ফল → অনিচ্ছুক।
> Option দেখে যে জোড়াটা একসাথে আছে সেটা নিন।
! modest + reluctant, অথবা substantial + eager। মিশিয়ে না।
~ এক blank ভালো অর্থের, আরেকটা খারাপ অর্থের নিলে বাক্যের অর্থ মেলে না।
* because দুই পাশকে কী করে? :: কারণ আর ফল, তাই দিক মেলে
@se
# দুটো শব্দ, একই অর্থের বাক্য
6টা option থেকে 2টা। দুটোই বসে, **আর** দুই বাক্যের অর্থ এক।
= আগে নিজের শব্দ, তারপর জোড়া খুঁজুন। একটা ভুল হলে পুরোটা ভুল।
? His ______ remarks bored even his friends. (banal, witty, trite, acerbic, brief, learned)
> bored: একঘেয়ে, পুরোনো কথা।
! banal, trite
* ঠিক শব্দ পেলেন কিন্তু জোড়া নেই। কী বুঝবেন? :: ওটা সম্ভবত উত্তর না, অন্য জোড়া দেখুন
# জোড়া দেখলেই নেবেন না
প্রায়ই দুটো বা তিনটা জোড়া থাকে, তার একটা উল্টো অর্থের।
? Unlike her ______ brother, Lina speaks to everyone. (garrulous, reticent, loquacious, taciturn, generous, astute)
> Unlike + সবার সাথে কথা বলে, তাই ভাই চুপচাপ।
> জোড়া দুটো: garrulous/loquacious আর reticent/taciturn।
! reticent, taciturn
* এখানে garrulous জোড়াটা কেন ঠিক মনে হয়? :: Lina-কে মানায়, কিন্তু blank ভাইয়ের
# যে শব্দের জোড়া নেই
একটা শব্দ দারুণ বসে, কিন্তু সঙ্গী নেই।
? The speech was ______, full of phrases everyone had heard before. (hackneyed, eloquent, clichéd, lengthy, inspiring, inaudible)
> lengthy হতেও পারে, কিন্তু clue বলছে পুরোনো phrase।
! hackneyed, clichéd
* lengthy বাদ কেন, দুটো কারণ? :: Clue মেলে না, জোড়াও নেই
# জোড়াটা হুবহু সমার্থক না-ও হতে পারে
অভিধানে সমার্থক না হলেও বাক্যে একই কাজ করলে চলে।
? The new rule will ______ small farms, which cannot afford the equipment. (hurt, benefit, burden, ignore, assist, define)
> hurt আর burden সমার্থক না, কিন্তু বাক্যের অর্থ এক।
! hurt, burden
~ উল্টোটাও সত্যি: সমার্থক জোড়া হলেই ঠিক না, আগে বাক্যে বসতে হবে।
* benefit/assist জোড়া কেন ভুল? :: "cannot afford" খারাপ দিকের clue
# সমার্থক শব্দের জোড়া শিখুন
SE-র গতি আসে জোড়া চেনা থেকে।
= mitigate/alleviate, exacerbate/aggravate, ephemeral/transient, candid/forthright, lucid/perspicuous, obdurate/intransigent, prosaic/mundane, laud/extol
? The medicine did little to ______ the pain. (alleviate, exacerbate, diagnose, mitigate, prolong, explain)
> did little to: ওষুধের কাজ কমানো।
! alleviate, mitigate
* obdurate-এর জোড়া দুটো বলুন :: intransigent, intractable (একগুঁয়ে)
@rc
# Passage কীভাবে পড়বেন
সব মনে রাখার দরকার নেই। প্রতি paragraph-এ একটা প্রশ্ন: লেখক এটা কেন লিখলেন?
= খেয়াল রাখুন: মূল দাবি, মোড় (but, yet, however), লেখকের মনোভাব, উদাহরণ কীসের জন্য।
? "Many scholars believe X. Recent work, however, suggests Y." Where is the author's point?
> however-এর পরে।
! Y-তে
~ "Many believe", "It is often said" দিয়ে শুরু মানে লেখক সম্ভবত সেটা ভাঙতে যাচ্ছেন।
* Passage পড়তে কত সময়? :: ছোট: 1 থেকে 1.5 মিনিট, লম্বা: 3 মিনিটের মতো
# Main idea
পুরো passage-কে ঢাকে, খুব ছোটও না, খুব বড়ও না।
? A passage says a press fed an existing appetite for reading. Which is the main idea: (A) Merchants needed clerks. (B) The press expanded a literacy that had already begun. (C) Technology changes society.
> A একটা খুঁটিনাটি। C অনেক বড়।
! B
~ ভুল option-এর তিন চেহারা: খুব সরু, খুব চওড়া, আধা সত্যি।
* Primary purpose প্রশ্নে কোন শব্দ আগে দেখবেন? :: Verb: describe, refute, reconcile, propose। Verb ভুল হলে পুরোটা বাদ
# Detail প্রশ্ন
"According to the passage" মানে উত্তর passage-এ লেখা আছে, একটু অন্য ভাষায়।
? Passage: "Lower prices allowed the habit to spread." Which matches? (A) Cheaper books widened readership. (B) Books became better.
> lower prices = cheaper, spread = widened।
! A
~ Passage-এর হুবহু শব্দ দেখে option নেবেন না। ভুল option-এই হুবহু শব্দ বেশি থাকে।
* Detail প্রশ্নে স্মৃতি থেকে উত্তর দেবেন? :: না, লাইনটা আবার দেখে নিন
# Inference
"suggests", "implies", "can be inferred": ঠিক এক ধাপ দূরে, বেশি না।
? "Unlike her later work, the first novel was ignored." What can be inferred?
> Unlike, তাই পরের কাজ উল্টো।
! পরের কাজ মনোযোগ পেয়েছিল
~ all, never, only, must থাকলে সাবধান। নরম শব্দ (some, may, often) সাধারণত নিরাপদ।
* "Few of the paintings are signed." বোঝা যায়? :: বেশিরভাগই স্বাক্ষর ছাড়া
# Function: কেন বলা হলো
"in order to" প্রশ্ন জিজ্ঞেস করে কাজটা, কথাটা না।
? An author who doubts forest cooperation mentions that carbon amounts are "too small to matter." Why?
> জনপ্রিয় ধারণাকে দুর্বল করতে।
! দাবির বিরুদ্ধে প্রমাণ দিতে
* একটা উদাহরণের কাজ খুঁজতে কোথায় তাকাবেন? :: ঠিক আগের বাক্যে, উদাহরণ সেটাকেই বোঝায়
# Argument: দুর্বল আর জোরালো করা
প্রমাণ → সিদ্ধান্ত। মাঝের ফাঁকটাই assumption।
= Weaken: অন্য কারণ দেখান। Strengthen: অন্য কারণ বাদ দিন। Assumption: উল্টে দিলে যুক্তি ভেঙে যায়।
? After a new bike lane, accidents fell 30 percent, so the lane made cycling safer. What would weaken this?
> অন্য কারণ: লোকে cycle চালানোই কমিয়েছে।
! "The number of cyclists fell by half"
* "যারা vitamin খায় তারা বেশি সুস্থ" থেকে "vitamin সুস্থ করে"। ফাঁক? :: যারা vitamin খায় তারা হয়তো আগে থেকেই স্বাস্থ্য-সচেতন
# Select all, আর বাক্য বাছাই
প্রতিটা option আলাদা প্রশ্ন ধরে হ্যাঁ/না করুন। একটা, দুটো বা তিনটাই ঠিক হতে পারে।
? "Select the sentence that gives a reason for a claim." How do you start?
> claim-টা কোথায় আগে ধরুন, তারপর because, for, since খুঁজুন।
! যে বাক্যের পুরোটা কাজটা করে
~ আংশিক মেলা বাক্য নেবেন না।
* তিন option-এর দুটো ঠিক, আপনি একটা বাছলেন। নম্বর? :: 0
@roots
# শব্দ ভেঙে পড়ুন
Prefix (আগে) + root (মাঝে) + suffix (পরে)। অচেনা শব্দেও দিকটা ধরা যায়।
? What might "circumspect" mean? (circum = around, spec = look)
> চারপাশে তাকায়।
! সতর্ক
~ Root শুধু প্রাথমিক ধারণা দেয়। শেষ কথা বাক্যের clue।
* "introspection"? (intro = ভেতরে, spec = দেখা) :: নিজের ভেতরে তাকানো, আত্মবিশ্লেষণ
# ভালো আর খারাপ
= bene, bon = ভালো। mal, mis, dys = খারাপ। eu = সুন্দর, ভালো।
benevolent (পরোপকারী), benign (নিরীহ), malevolent (অন্যের ক্ষতি চায়), malady (রোগ), euphemism (নরম করে বলা), dysfunction (ঠিকমতো কাজ না করা)
? "malediction" (dict = say)?
> খারাপ + বলা।
! অভিশাপ
* "benediction"? :: আশীর্বাদ
# না, বিরুদ্ধে, উল্টো
= a/an, in/im/il/ir, un, non = না। anti, contra, ob = বিরুদ্ধে। dis = আলাদা, না।
apathy (অনুভূতি নেই), impecunious (টাকা নেই), contradict (উল্টো বলা), obstruct (বাধা দেওয়া), dissonance (সুর না মেলা)
? "implacable" (plac = শান্ত করা)?
> শান্ত করা যায় না।
! যাকে কিছুতেই শান্ত করা যায় না
~ in সবসময় "না" না। Invaluable মানে অমূল্য, inflammable মানে সহজে জ্বলে।
* "amorphous"? (morph = আকার) :: আকারহীন
# কথা বলা
= loqu, locut = বলা। dict = বলা। voc = ডাকা। verb = শব্দ। log = কথা, বিদ্যা।
loquacious (বাচাল), eloquent (গুছিয়ে বলতে পারে), verbose (বেশি শব্দ), equivocal (দুই রকম অর্থ), revoke (ফিরিয়ে নেওয়া), eulogy (প্রশংসার বক্তৃতা)
? "circumlocution"?
> চারপাশে ঘুরে + বলা।
! ঘুরিয়ে-পেঁচিয়ে বলা
* "vociferous"? :: জোর গলায় চেঁচিয়ে বলে
# মন আর অনুভূতি
= path = অনুভূতি। am = ভালোবাসা। phil = ভালোবাসা। mis = ঘৃণা। cred = বিশ্বাস। anim = মন, প্রাণ।
empathy (অন্যের অনুভূতি বোঝা), amiable (মিশুক), bibliophile (বইপ্রেমী), misanthrope (মানুষ সহ্য করতে পারে না), credulous (সহজে বিশ্বাস করে), magnanimous (মনটা বড়)
? "incredulous"?
> in + বিশ্বাস।
! বিশ্বাস করতে পারছে না
~ incredulous মানুষের জন্য, incredible ঘটনার জন্য।
* "antipathy"? :: মনের ভেতরের তীব্র অপছন্দ
# চলা, টানা, ধরা
= ced/cess = যাওয়া। tract = টানা। duc = নিয়ে যাওয়া। ten/tin = ধরে রাখা। grad/gress = ধাপ। vert/vers = ঘোরা।
recede (পিছিয়ে যাওয়া), intractable (যাকে টেনে বাগে আনা যায় না), induce (প্ররোচিত করা), tenacious (আঁকড়ে থাকে), digress (প্রসঙ্গ ছেড়ে যাওয়া), averse (মুখ ফেরানো, অনিচ্ছুক)
? "retract"?
> পেছনে + টানা।
! কথা ফিরিয়ে নেওয়া
* "precede" আর "proceed"? :: আগে যাওয়া, আর সামনে এগোনো
# সময় আর পরিমাণ
= chron = সময়। temp = সময়। ante/pre = আগে। post = পরে। omni/pan = সব। poly/multi = অনেক। equ = সমান।
anachronism (ভুল যুগের জিনিস), temporize (সময় কাটানো), antediluvian (বহু পুরোনো), posthumous (মৃত্যুর পরে), omniscient (সব জানে), panacea (সব রোগের ওষুধ), equanimity (মনের স্থিরতা)
? "contemporary" (con = একসাথে)?
> একসাথে + সময়।
! একই সময়ের
* "extemporaneous"? :: প্রস্তুতি ছাড়া, তখনই তখনই
# আলো, পরিষ্কার, লুকানো
= luc/lum = আলো। clar = পরিষ্কার। crypt = লুকানো। lat = লুকানো। spec/spic = দেখা। ten/tenu = পাতলা।
lucid (একদম পরিষ্কার), luminary (উজ্জ্বল মানুষ), cryptic (রহস্যময়), latent (ভেতরে লুকানো), perspicacious (গভীরে দেখতে পায়), attenuate (পাতলা বা দুর্বল করা)
? "elucidate"?
> বাইরে + আলো।
! পরিষ্কার করে বোঝানো
* "translucent"? :: আলো কিছুটা ভেতর দিয়ে যায়
@aw
# কী চায়
একটা বক্তব্য, সাথে নির্দেশ। আপনি কতটা একমত আর কেন, সেটা 30 মিনিটে লিখবেন। ঠিক-ভুল উত্তর নেই, যুক্তির মান দেখে।
= Score 0 থেকে 6। দেখে: পরিষ্কার অবস্থান, কারণ আর উদাহরণ, গোছানো, ভাষার নিয়ন্ত্রণ।
? Prompt (নিজের বানানো): "Universities should require every student to take at least one course in the arts." How do you respond?
> হ্যাঁ, না, নাকি শর্তসাপেক্ষ? একটা বাছুন।
! শর্তসাপেক্ষ অবস্থান লেখা সবচেয়ে সহজ: "মোটামুটি একমত, তবে..."
~ নির্দেশটা পড়ুন। কখনো বলে "কোন পরিস্থিতিতে ভুল হতে পারে সেটা আলোচনা করুন"। না করলে নম্বর কমে।
* 330 কি essay-র উপর নির্ভর করে? :: না, 330 শুধু Verbal + Quant। তবে অনেক program আলাদা করে AW 4.0-এর মতো চায়
# 30 মিনিট ভাগ করুন
= 5 মিনিট ভাবা, 20 মিনিট লেখা, 5 মিনিট পড়ে দেখা
? What goes on the scratch paper in the first five minutes?
> দুই পাশের 2-3টা করে কারণ।
> প্রতিটার জন্য একটা বাস্তব উদাহরণ।
> যে পাশে উদাহরণ ভালো, সেটাই আপনার পাশ।
! অবস্থান + 2টা কারণ + 1টা উল্টো যুক্তির জবাব
* উদাহরণ মনে না এলে? :: নিজের পড়াশোনা, দেশ, গবেষণা থেকে নিন। আপনার নিজের বিষয় সবচেয়ে ভালো উৎস
# Thesis: এক বাক্যে অবস্থান
? Weak: "There are many opinions about arts courses." Make it a thesis.
> অবস্থান + কারণ + সীমা।
! "Although a rigid requirement may burden some programs, universities should ask every student to take one arts course, because it trains habits of attention that technical courses rarely demand."
= Although [সীমা], [অবস্থান], because [মূল কারণ]।
* Thesis কোথায় থাকবে? :: প্রথম paragraph-এর শেষ বাক্যে
# Body paragraph-এর কাঠামো
= দাবি → কেন → নির্দিষ্ট উদাহরণ → তাই কী
? Write a body paragraph supporting arts courses.
> দাবি: observation শেখায়।
> কেন: ছবি বা সুর তাড়াহুড়ো করে বোঝা যায় না।
> উদাহরণ: একজন biology student আর microscope।
! "Arts courses teach students to look before they judge. A painting does not yield its meaning at a glance; it rewards those who return to it. A biology student who has practised this patience is better prepared to notice the irregular cell that a hurried observer would miss. The benefit of the course, then, reaches well beyond the gallery."
~ "For example, many people..." উদাহরণ না। কে, কী, কোথায় থাকতে হবে।
* প্রতিটা body-তে কয়টা মূল কথা? :: একটাই
# উল্টো যুক্তির জবাব
অন্য পক্ষকে সম্মান দিয়ে বলুন, তারপর দেখান আপনারটা কেন তবু টেকে। High score-এর বড় অংশ এখান থেকে।
? Counterargument: some degree programs are already full. How do you answer?
> মেনে নিন: চাপ সত্যি।
> সীমা টানুন: একটাই course, নিজের পছন্দের।
! "Admittedly, students in demanding programs have little room in their schedules. Yet a single course, chosen from a wide list, is a modest cost."
= Admittedly / Granted / To be sure ... Yet / Still / Nevertheless ...
* উল্টো যুক্তি লিখলে কি অবস্থান দুর্বল হয়? :: না, জবাব দিলে বরং জোরালো হয়
# ভাষা: সহজ আর নির্ভুল
কঠিন শব্দ জোর করে বসাবেন না। ছোট-বড় বাক্য মিশিয়ে লিখুন।
= জোড়া দেওয়ার শব্দ: moreover, by contrast, consequently, for instance, in short
? Fix: "In today's modern world, technology it is playing a vital role in everybody's life."
> কথাটা খালি, আর "technology it" ভুল।
! "Technology now shapes how most students read, write, and argue."
~ বাংলাভাষীদের common ভুল: article (a, the) বাদ পড়া, he/she-র সাথে verb-এর s, আর plural-এর s। শেষ 5 মিনিট শুধু এগুলো দেখুন।
* কত শব্দ লিখব? :: নির্দিষ্ট নিয়ম নেই। 4-5 paragraph, 400-500 শব্দ ভালো লক্ষ্য
`;
const CH = {};
READ.trim().split(/\n(?=@)/).forEach(b => { const [h, ...r] = b.split(/\n(?=# )/); CH[h.slice(1).trim()] = r.map(c => { const [t, ...l] = c.split("\n"); return { t: t.slice(2), l: l.filter(Boolean) }; }); });
// প্রতিটা passage-এর বাক্য ধরে বাংলা, ক্রম PASS-এর বাক্যের সাথে মেলে
const TR = {
p1:["কয়েক দশক ধরে biologist-রা বলে এসেছেন octopus একা থাকা প্রাণী, শুধু মিলনের সময় দেখা করে।","অস্ট্রেলিয়ার উপকূলের কাছে এক জায়গার পর্যবেক্ষণ এই ধারণাকে জটিল করে দিয়েছে।","সেখানে এক ডজন বা তারও বেশি octopus হাতের নাগালের দূরত্বে গর্তে থাকে, আর প্রায়ই একে অন্যকে সংকেত দেয়, তাড়া করে, বের করে দেয়।","তবে এখনই ধরে নেওয়া ঠিক হবে না যে octopus স্বভাবে সামাজিক।","জায়গাটায় খাবার প্রচুর, কিন্তু গর্ত বানানোর মতো জায়গা কম। যেখানে দরকারি জিনিস জমা, প্রাণীরা সেখানে জড়ো হতেই পারে, একে অন্যের সঙ্গ থেকে কিছু না পেয়েও।","পর্যবেক্ষণ থেকে যা বোঝা যায়: \"একা থাকে\" কথাটা যতটা বলে, octopus-এর আচরণ তার চেয়ে নমনীয়।"],
p2:["ইউরোপে সাধারণ মানুষের পড়তে শেখার কৃতিত্ব প্রায়ই ছাপাখানাকে দেওয়া হয়।","কিন্তু সময়ের হিসাব এত পরিষ্কার না।","ছাপাখানা আসার আগের শতকেই কয়েকটা বাণিজ্যিক শহরে পড়তে জানা মানুষ বাড়ছিল, কারণ ব্যবসায়ীদের হিসাব রাখার কেরানি লাগত আর তা যোগাতে শহরের স্কুলও বাড়ছিল।","কারও কারও মতে, হাতে লিখে বই নকল করার কারখানাগুলো order সামলাতে হিমশিম খাচ্ছিল।","তার মানে ছাপাখানা পড়ার খিদে তৈরি করেনি, আগে থেকেই থাকা খিদে মিটিয়েছে।","এতে তার গুরুত্ব কমে না: বইয়ের দাম কমিয়ে সে পড়ার অভ্যাসকে প্রথম শহরগুলোর অনেক বাইরে ছড়িয়ে দিয়েছে।"],
p3:["Marlow শহর প্রধান রাস্তায় সুরক্ষিত cycle lane বসানোর পরের বছরে দুর্ঘটনায় আহত cyclist-এর সংখ্যা 30 percent কমেছে।","শহরের কর্মকর্তাদের সিদ্ধান্ত: lane-এর কারণে Marlow-তে cycle চালানো নিরাপদ হয়েছে।"],
p4:["Ecology-র খুব কম ধারণাই \"সহযোগী বন\"-এর মতো মানুষের কল্পনা কেড়েছে, যেখানে গাছেরা মাটির নিচের ছত্রাকের জাল দিয়ে চিনি, এমনকি সতর্কবার্তাও ভাগ করে।","ছত্রাকগুলো সত্যি, আর টব ও ছোট জমিতে গবেষকরা এক চারা থেকে আরেক চারায় carbon যেতে দেখেছেন।","কিন্তু চারা থেকে আস্ত বনে লাফ দেওয়াটা journal-এর চেয়ে জনপ্রিয় বইয়ে বেশি আত্মবিশ্বাসের সাথে হয়েছে।","পরিণত বনে অন্য পথ, যেমন সোজা মাটি দিয়ে যাওয়া, বাদ দেওয়া কঠিন, আর carbon-এর পরিমাণও প্রায়ই এত কম যে গাছটার তাতে কিছু আসে যায় না।","এর কোনোটাই প্রমাণ করে না যে গাছ সহযোগিতা করে না।","তবে বোঝা যায়, পরীক্ষা করার মতো একটা অনুমানকে প্রমাণিত ফল ভেবে নেওয়া হয়েছে, আর তার কারণ হয়তো data-র জোর না, গল্পটার আকর্ষণ।"],
p5:["ইতিহাসবিদরা বহুদিন ধরে ব্যক্তিগত চিঠিকে সাধারণ মানুষের মনের জানালা হিসেবে মূল্য দিয়েছেন।","সাম্প্রতিক গবেষণা সতর্ক হতে বলছে।","উনিশ শতকের অনেক বাড়িতে চিঠি পরিবার আর অতিথিদের সামনে জোরে পড়া হতো, আর জনপ্রিয় বইয়ে শোক থেকে প্রেম, সব উপলক্ষের তৈরি বাক্য পাওয়া যেত।","যিনি লিখেছেন \"আনন্দে আত্মহারা\", তিনি হয়তো সত্যি অনুভূতি জানাচ্ছিলেন, হয়তো বাঁধা বুলি লিখছিলেন, হয়তো দুটোই।","কিছু গবেষক এতদূর গেছেন যে আবেগের প্রমাণ হিসেবে চিঠিকে পুরো বাতিল করেছেন।","এটা বাড়াবাড়ি।","চিঠি এক রকম অভিনয় ছিল বলে সেগুলো অকেজো হয় না, শুধু কী জানায় সেটা বদলে যায়।","কোন সমাজ কোন বুলি শেখাত, আর কে কোথায় তা থেকে সরে গেছে, তাতে বোঝা যায় কোন অনুভূতি আশা করা হতো, মেনে নেওয়া হতো, বা সন্দেহের চোখে দেখা হতো।","চিঠি ব্যক্তিগত আবেগের বাজে thermometer হতে পারে, তবু আবেগের সামাজিক নিয়মের দারুণ মানচিত্র।"],
p6:["গত বছর একটা software company কর্মীদের বাসা থেকে কাজ করবে কি না, সেটা বেছে নিতে দিয়েছিল।","যারা বাসা বেছে নিয়েছিল, তারা অফিসে থাকা কর্মীদের চেয়ে গড়ে 15 percent বেশি project শেষ করেছে।","তাই director-এর যুক্তি: সবাইকে বাসা থেকে কাজ করতে বাধ্য করলে মোট শেষ হওয়া project বাড়বে।"],
p7:["নদী আটকানোর বাঁধ উল্টো বন্যার ক্ষতি বাড়িয়ে দিতে পারে, শুনতে অদ্ভুত হলেও।","ছোট ছোট ঘন ঘন বন্যা আগে মানুষকে বিপদের কথা মনে করাত। বাঁধ সেগুলো আটকে পেছনের জমিকে নিরাপদ মনে করায়।","তারপর বাড়ি, রাস্তা, কারখানা গড়ে ওঠে।","শেষে যখন অস্বাভাবিক বড় বন্যা বাঁধ টপকায়, তখন সেটা এমন এলাকায় আঘাত করে যা বাঁধ বানানোর সময়ের চেয়ে অনেক ঘনবসতি।","গবেষকরা একে বলেন \"levee effect\"।","শিক্ষাটা এই না যে বাঁধ অকেজো, কারণ বেশিরভাগ বছর বাঁধ ঠিক তার কাজটাই করে।","শিক্ষাটা হলো, বাঁধ যে নির্মাণকে উৎসাহ দেয়, সেটাই তার সুফল খেয়ে ফেলতে পারে।","যেখানে বাঁধের সাথে প্লাবনভূমিতে বাড়ি বানানোর সীমা ছিল, সেখানে চরম বছরে ক্ষতি সাধারণত কম হয়েছে।","অন্য কথায়, engineering সবচেয়ে ভালো কাজ করে যখন তাকে একা কাজ করতে বলা হয় না।"],
p8:["শিল্পীর টিকে থাকা ছবির প্রায় এক-তৃতীয়াংশে ফাঁকা জায়গা আছে। আগের সমালোচকরা ভাবতেন এটা অস্থির স্বভাবের প্রমাণ, যে শুরু করে শেষ করতে পারে না।","নথিপত্রের সাথে এই ব্যাখ্যা মেলানো কঠিন।","অনেক ছবি সই করা, কয়েকটা শিল্পীর জীবদ্দশায় পুরো দামে বিক্রি হয়েছে, আর একটা কোনো বদল ছাড়াই দুবার প্রদর্শিত হয়েছে।","যে ছবি ফেলে দেওয়া মনে করেন, শিল্পী সাধারণত সেটা সই করেন না, বেচেন না, দেখানও না।","অন্তত এই ছবিগুলোতে ফাঁকা canvas নিজেই নকশার অংশ ছিল, সেটাই বেশি সম্ভব।","কিন্তু তাঁর studio-তে পাওয়া এক ডজন সই ছাড়া ছবির ব্যাপারে একই কথা বলা যায় না, ওগুলোর ফাঁকা জায়গায় কোনো নকশা ধরা পড়ে না।"],
p9:["সমুদ্র গরম হচ্ছে, তাই কিছু গবেষক তাপ সহ্য করতে পারে এমন coral দিয়ে নষ্ট reef ঠিক করার প্রস্তাব দিয়েছেন।","প্রথম পরীক্ষাগুলো আশা জাগায়: লাগানো coral এমন গ্রীষ্ম পার করেছে যাতে আশপাশেরগুলো মারা গেছে।","তবু পদ্ধতিটার সীমা আছে, যা এর সমর্থকরা কেবল এক ফাঁকে বলে যান।","সহ্যশক্তির প্রায়ই একটা দাম আছে: তাপ সওয়া coral প্রায়ই ধীরে বাড়ে, আর ধীরে বাড়া reef ঝড় আর ক্ষয়ের সাথে তাল রাখতে না-ও পারে।","সহ্যশক্তি অসীমও না। যে coral এক degree বেশি সইতে পারে, সে দুই degree না-ও পারতে পারে।","বেছে বেছে লাগানোটাকে সময় কেনার উপায় হিসেবে দেখাই সবচেয়ে ঠিক।","সেই সময় কেনার মতো কি না, তা নির্ভর করে সময়টা দিয়ে কী করা হয় তার উপর।"],
p10:["অনেকেই বিশ্বাস করেন মধ্যযুগের শিক্ষিত ইউরোপীয়রা পৃথিবীকে চ্যাপ্টা ভাবত।","ভাবত না।","সে যুগের পণ্ডিতরা গ্রিকদের কাছ থেকে গোল পৃথিবীর ধারণা আর তার কয়েকটা যুক্তি, দুটোই পেয়েছিলেন, আর বিশ্ববিদ্যালয়ের সাধারণ পাঠ্যবই এটা ধরেই নিত।","তারা অন্য রকম ভাবত, এই বিশ্বাসটাই বরং বেশ আধুনিক।","উনিশ শতকের লেখকরা এটা জনপ্রিয় করেন। তাঁরা অতীতকে কুসংস্কারের যুগ দেখাতে চেয়েছিলেন, যাতে পাশে নিজেদের যুগ বেশি উজ্জ্বল লাগে।","মনে হয় গল্পটা টিকে আছে কারণ এটা এখনও আমাদের অহংকারকে খুশি করে।"],
p11:["Delmont-এর যেসব রেস্তোরাঁ নিজের ইচ্ছায় menu-তে calorie লেখে, তাদের বেচা খাবারে গড়ে 120 calorie কম থাকে, যারা লেখে না তাদের তুলনায়।","তাই একটা স্বাস্থ্য সংগঠন সব রেস্তোরাঁয় calorie লেখা বাধ্যতামূলক করতে বলছে। তাদের অনুমান, এতে বাইরে খাওয়ার সময় মানুষের calorie কমবে।"],
p12:["সমালোচকরা অনুবাদের প্রশংসা করেন এই বলে যে পড়লে অনুবাদ মনে হয় না।","এই প্রশংসা ধরে নেয়, অনুবাদকের সবচেয়ে বড় সাফল্য হলো অদৃশ্য হয়ে যাওয়া, যেন বইটা পাঠকের নিজের ভাষাতেই লেখা।","অনেক সমালোচকের আপত্তি, এই মসৃণতার দাম দেয় মূল বইটা: বাগধারা সমান করে ফেলা হয়, অচেনা রীতি বুঝিয়ে উড়িয়ে দেওয়া হয়, আর অনুবাদ সাহিত্য যে ভিন্নতার মুখোমুখি করাতে পারত, পাঠক সেটা থেকেই বেঁচে যায়।","তাঁরা এমন অনুবাদ চান যাতে মূলের অচেনা ভাব কিছুটা থাকে।","আপত্তিটা কাজের একটা সংশোধন, কিন্তু সেটাও এমন শক্ত নিয়ম হয়ে যেতে পারে, যা আগেরটার মতোই দমবন্ধ করা।","বিদেশি পাঠকের কাছে যা অদ্ভুত, ওই ভাষার মানুষের কাছে তা সবসময় অদ্ভুত না।","মূল ভাষায় যে কথা সাধারণ ছিল, আক্ষরিক অনুবাদে সেটা এমন উদ্ভট হয়ে যায় যা লেখক কখনো চাননি।","সেরা অনুবাদকরা মনে হয় কোনো দলের নিয়মই মানেন না।","তাঁরা বাক্য ধরে ধরে ভাবেন, এই অদ্ভুত ভাবটা লেখকের নিজের নাকি শুধু ভাষার। প্রথমটা রাখেন, দ্বিতীয়টা ছেড়ে দেন।"],
p13:["শীতে দক্ষিণে উড়ে যাওয়া পাখিরা ঠান্ডা থেকে পালাচ্ছে, এমনটাই সাধারণত বলা হয়।","অথচ অনেক ছোট পাখি পালকের কারণে, খেতে পেলে, কম তাপমাত্রা ভালোই সহ্য করে।","শীত শুধু উষ্ণতা না, খাবারও কেড়ে নেয়: পোকামাকড় উধাও হয়, বরফে বীজ ঢেকে যায়।","পোকা খাওয়া পাখিরা সাধারণত চলে যায়, আর যারা বীজ বা ফলে চলে যেতে পারে তাদের অনেকেই থেকে যায়।","আরেকটা ইঙ্গিতময় ব্যাপার: সাধারণত চলে যায় এমন কিছু জাতের কিছু পাখি এখন সেসব শহরে সারা শীত থাকছে, যেখানে মানুষ feeder ভরে রাখে।"],
};
const PT = { p1:"Octopuses and company", p2:"Before the press", p3:"Bicycle lanes in Marlow", p4:"The cooperative forest", p5:"Reading old letters", p6:"Working from home", p7:"The levee effect", p8:"Bare canvas", p9:"Heat-tolerant corals", p10:"The flat-earth story", p11:"Calories on the menu", p12:"The invisible translator", p13:"Why birds fly south" };
const sents = p => PASS[p].x.split("\n").map(x => x.split(/(?<=[.?!]["”]?)\s+/));
