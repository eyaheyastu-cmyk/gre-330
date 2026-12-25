// Manhattan 5 lb., ভাগ 4: Geometry-র পাঁচ chapter আর Advanced Quant
addCh(String.raw`
@triangle
# কোণ একটা একটা করে লিখে যাওয়া
ছবিতে যা জানা তা বসান, তারপর এক ধাপ করে এগোন: সমান বাহু পেলে সমান কোণ, সোজা line পেলে 180°, triangle পেলে 180°।
= বাইরের কোণ = দূরের দুই ভেতরের কোণের যোগফল
? In triangle ABC, point D is on side BC, AD = BD, and angle B is 40°. What is angle ADC?
> AD = BD, তাই angle BAD-ও 40°।
> ADC হলো triangle ABD-এর বাইরের কোণ: 40 + 40।
! 80°
? The three exterior angles of a triangle, one at each vertex, are a°, 110°, and 130°. What is a?
> বাইরের কোণের যোগফল 360।
! 120
~ "Figure not drawn to scale" লেখা থাকলে চোখে সমান দেখালেও সমান ধরবেন না।
* AB = AC আর angle A = 50°। Angle B? :: 65°
# একই base, একই height
Height একই থাকলে চূড়া যেখানেই সরুক area বদলায় না। আর একই triangle-এর area যেকোনো বাহুকে base ধরে বের করা যায়।
= base₁ × height₁ = base₂ × height₂ (একই triangle-এ)
? In a right triangle with legs 6 and 8, what is the height drawn to the hypotenuse?
> Area = [[1//2]] × 6 × 8 = 24।
> Hypotenuse 10, তাই [[1//2]] × 10 × h = 24।
! 4.8
? Point D is the midpoint of side BC of triangle ABC. The area of ABC is 30. What is the area of ABD?
> BD = DC, height একই।
! 15
~ Median দুই ভাগে area সমান করে, কোণ না।
* Parallel দুই line-এর একটায় base, অন্যটায় চূড়া। চূড়া সরালে area? :: একই থাকে
@circle
# কাটলে surface বাড়ে, volume না
প্রতিবার কাটলে দুটো নতুন তল বের হয়। Volume-এর যোগফল একই থাকে।
= কয়টা ছোট box = প্রতি দিকে কয়টা বসে, তার গুণফল
? A cube of edge 4 is cut into cubes of edge 1. What is the total surface area of the small cubes?
> 4 × 4 × 4 = 64টা, প্রতিটার surface 6।
! 384 (আগে ছিল 96)
? A solid cylinder of radius 3 is cut into 4 shorter cylinders by cuts parallel to its base. How much surface area is added?
> 3টা কাটা, প্রতিটায় 2টা circle: 6টা।
> 6 × 9π।
! 54π
~ 1 foot = 12 inch, কিন্তু 1 cubic foot = 12³ = 1,728 cubic inch। আগে সব বাহু এক unit-এ আনুন।
* 10 × 10 × 10 box-এ 2 × 2 × 5 কয়টা বসে? :: 5 × 5 × 2 = 50
# বাহু জানলেও area জানা না-ও থাকতে পারে
চারটা কাঠি দিয়ে বানানো চতুর্ভুজকে চেপে কাত করলে বাহু একই থাকে, area কমে।
= একই perimeter-এর rectangle-এ square-এর area সবচেয়ে বড়
? A parallelogram has sides 6 and 9. What is the greatest possible area?
> সোজা দাঁড়ালে rectangle।
! 54
? A rectangle has perimeter 28. Can its area be 50?
> সবচেয়ে বড় area 7 × 7 = 49।
! না
~ Area জানা থাকলে perimeter-এর নিচের সীমা আছে, উপরের সীমা নেই। 100 × 0.36-ও area 36।
* Rhombus-এর বাহু 5। Area কি 25-এর বেশি হতে পারে? :: না
@coord
# ছবি দেখে slope আর intercept
আগে দুটো চিহ্ন দেখুন: line ডানে উঠছে না নামছে, আর y-axis-কে 0-র উপরে না নিচে কাটছে। এতেই বেশিরভাগ option বাদ যায়।
= নামতে থাকা line যত খাড়া, slope তত **ছোট** (−3 < −1)
? A line falls from left to right and crosses the y-axis below the origin. Which quadrant does it miss?
> Slope negative, y-intercept negative।
! Quadrant I
? The line y = mx + b passes through (−4, 0) and (0, 6). What are m and b?
> b = 6। ডানে 4 গেলে উপরে 6।
! m = 1.5, b = 6
~ 3y = 6x + 9-এর slope 6 না। আগে y একা করুন: y = 2x + 3।
* Slope positive, y-intercept negative। x-intercept-এর চিহ্ন? :: positive
# Grid-এ area
সমান্তরাল বা খাড়া একটা বাহু খুঁজুন, সেটাই base। বাকি point থেকে সোজা দূরত্বই height।
? What is the area of the triangle with vertices (1, 3), (9, 3), and (4, −2)?
> Base: 9 − 1 = 8।
> Height: 3 − (−2) = 5।
! 20
? A quadrilateral has vertices (−3, 0), (0, 2), (3, 0), and (0, −6). What is its area?
> x-axis বরাবর কাটুন, base 6।
> উপরে [[1//2]] × 6 × 2 = 6, নিচে [[1//2]] × 6 × 6 = 18।
! 24
~ চূড়াটা base-এর বাইরে ডানে বা বাঁয়ে থাকলেও height একই নিয়মে।
* (0, 0), (5, 0), (12, 4)। Area? :: 10
@number
# n³ − n আর পরপর গুণফল
= n³ − n = (n − 1) × n × (n + 1)
পরপর তিনটা integer-এর মধ্যে একটা 3-এর multiple, আর অন্তত একটা even। তাই গুণফল সবসময় 6 দিয়ে যায়। n odd হলে দুই পাশে দুটো even, তার একটা 4-এর multiple, তাই 24 দিয়েও যায়।
? If n is an odd integer, must n² − 1 be divisible by 8?
> (n − 1)(n + 1): পাশাপাশি দুটো even।
> একটা 4-এর multiple, অন্যটা 2-এর।
! হ্যাঁ
? For how many integers n from 1 to 20 is n³ − n divisible by 4?
> n odd হলে যায়: 10টা।
> n even হলে শুধু n নিজে 4-এর multiple হতে হবে: 5টা।
! 15
~ n = 1 বা 0 হলে গুণফল 0, আর 0 সব positive সংখ্যা দিয়ে ভাগ যায়।
* 5 × 6 × 7 কি 6 দিয়ে যায়? :: হ্যাঁ, 210 ÷ 6 = 35
@exponent
# শেষ না হওয়া root
পুরো রাশিটার নাম x দিন। ভেতরে ঠিক সেটাই আবার লুকিয়ে আছে।
= x = √(a + √(a + ...)) → x² = a + x
? What is √(6 + √(6 + √(6 + ...)))?
> x² = 6 + x → x² − x − 6 = 0।
> x = 3 বা −2। Root negative না।
! 3
~ অনুমান করতে চাইলে দুই-তিন ধাপ calculator-এ চাপুন: √6 = 2.45, √8.45 = 2.91, √8.91 = 2.98।
* √(20 + √(20 + ...)) :: 5
@prob
# Grid-এ কয়টা পথ
শুধু ডানে আর উপরে যাওয়া যায়। প্রতিটা পথে ডানের আর উপরের ধাপের সংখ্যা একই, শুধু ক্রম আলাদা।
= m ধাপ ডানে, n ধাপ উপরে → (m + n)C(n)
? A robot moves 3 blocks east and 2 blocks north, one block at a time. How many paths are possible?
> 5 ধাপের কোন 2টা north: 5C2।
! 10
~ ঘরের সংখ্যা না, ধাপের সংখ্যা গুনুন।
* 2 ডানে, 2 উপরে :: 4C2 = 6
# Expected value: লম্বা সময়ের গড়
= প্রতিটা ফল × তার probability, সব যোগ
? A ticket wins $50 with probability 0.1 and $5 with probability 0.2, and otherwise wins nothing. What is the expected winning?
> 50 × 0.1 + 5 × 0.2 = 5 + 1।
! $6
? A spinner shows 1, 2, or 3 with probabilities in the ratio 1 : 1 : 2. What is the expected value?
> Probability [[1//4]], [[1//4]], [[2//4]]।
> [[1 + 2 + 6//4]]।
! 2.25
~ Probability-গুলোর যোগফল 1 হচ্ছে কি না আগে দেখুন।
* একটা সাধারণ die-এর expected value? :: 3.5
`);
QS.push(
{id:"triangle11",t:"triangle",d:3,k:"ne",q:"In triangle ABC, AB = AC. Point D is on side AC, and AD = BD = BC. What is the degree measure of angle A?",a:"36",e:"Angle A = x হলে ABD = x, তাই BDC = 2x। BD = BC, তাই C = 2x। AB = AC, তাই B = 2x। 5x = 180, x = **36**।"},
{id:"triangle12",t:"triangle",d:2,k:"qc",q:"Lines k and m are parallel. Points P and Q are on line k, and points R and S are different points on line m.",A:"The area of triangle PQR",B:"The area of triangle PQS",a:2,e:"Base PQ একই, দুই line-এর দূরত্বই height। **সমান**।"},
{id:"circle12",t:"circle",d:3,k:"ne",q:"A solid cube with edge length 6 is cut into 27 identical smaller cubes. The total surface area of the 27 cubes is how much greater than the surface area of the original cube?",a:"432",e:"ছোট cube-এর বাহু 2, surface 24। 27 × 24 = 648। আগের 216। তফাত **432**।"},
{id:"circle13",t:"circle",d:2,k:"qc",q:"A rhombus with side length 7 is not a square.",A:"The area of the rhombus",B:"49",a:1,e:"কাত হলে height 7-এর কম, তাই area 49-এর কম। **B বড়**।"},
{id:"circle14",t:"circle",d:2,k:"mc",q:"The radius of a right circular cylinder is tripled and its height is divided by 3. The new volume is how many times the original volume?",o:["[[1//3]]","1","3","9","27"],a:2,e:"r²-এর জন্য 9 গুণ, height-এর জন্য ÷ 3। **3**।"},
{id:"coord12",t:"coord",d:3,k:"ms",q:"A line in the xy-plane passes through quadrants I, II, and III and does not pass through quadrant IV. Which of the following must be true? Select all that apply.",o:["The slope is positive.","The y-intercept is positive.","The x-intercept is negative.","The slope is greater than 1."],a:[0,1,2],e:"III থেকে II হয়ে I-এ ওঠে। তাই ডানে উঠছে, x-axis বাঁয়ে আর y-axis উপরে কাটে। কত খাড়া তা জানা নেই। **প্রথম তিনটা**।"},
{id:"coord13",t:"coord",d:2,k:"ne",q:"What is the area of the triangle with vertices (−3, 2), (5, 2), and (1, −4)?",a:"24",e:"Base 8, height 6। [[1//2]] × 8 × 6 = **24**।"},
{id:"number16",t:"number",d:2,k:"mc",q:"If n is an integer greater than 1, n³ − n must be divisible by which of the following?",o:["4","6","8","9","12"],a:1,e:"পরপর তিনটা integer-এর গুণফল। n = 2 দিলে 6, তাই বাকিগুলো বাদ। **6**।"},
{id:"exponent14",t:"exponent",d:3,k:"ne",q:"The expression √(12 + √(12 + √(12 + ...))) continues without end. What is its value?",a:"4",e:"x² = 12 + x → (x − 4)(x + 3) = 0। Root negative না, তাই **4**।"},
{id:"prob16",t:"prob",d:2,k:"ne",q:"A delivery cart must travel 4 blocks east and 2 blocks north on a rectangular street grid, moving only east or north. How many different routes are possible?",a:"15",e:"6 ধাপের কোন 2টা north: 6C2 = **15**।"},
{id:"prob17",t:"prob",d:3,k:"ne",q:"In a game, a player wins $10 with probability 0.25, wins $2 with probability 0.25, and loses $3 with probability 0.5. What is the expected gain, in dollars, per game?",a:"1.5",e:"2.5 + 0.5 − 1.5 = **1.5**।"},
);
addHint({
"5lb-826": `হেলানো 6 না, লম্ব 4 হলো height|circle.0
Perimeter 18, 7 দুবার বাদ|circle.0
Diagonal parallelogram-কে সমান দুই ভাগ করে|circle.0 triangle.8
Area 12, এক বাহু 2|circle.0
3-4-5 খুঁজুন|triangle.3 circle.0
আগে base, তারপর Pythagoras|triangle.2 triangle.3
6-8-10, তারপর area ÷ 12|triangle.3 circle.0
9-12-15, triangle-এর area আগে|triangle.3 circle.0
সব বাহু 6 হলে? 4 × 9 হলে?|circle.9 qc.2
সবচেয়ে বড় area হয় square-এ|circle.9
Diagonal = বাহু × √2|triangle.4
Trapezoid-এ দুই বাহুর গড় × height|circle.0
বাহু বাড়লে প্রতিটা কোণ কী হয়?|circle.1
দুই base-এর গড় = 42 ÷ height|circle.0 inequality.0
বাহু অর্ধেক, area?|triangle.6
বড় rectangle − ছোট rectangle|circle.5 circle.0
ছয়টা তল, তিন জোড়া|circle.6
এক তল = 96 ÷ 6|circle.6
এক কিনারে 6টা বসে|circle.8
বাইরের সব কোণের যোগ 360|circle.1
বাহু অর্ধেক, area চার ভাগের এক|triangle.6
AEB-তে 3-4-5, AD = 6|triangle.3 circle.0
প্রতিটা আকারের সব কোণ সমান|circle.1
Width আগে, তারপর 2(l + w)|circle.0 exponent.4
সব cm-এ আনুন, area ÷ area|ratio.4 circle.8
কাত করলে area কমে|circle.9 qc.2
6টা equilateral triangle|triangle.5 circle.1
এক square 9, বাইরের বাহু গুনুন|circle.0
কাত না করলে সবচেয়ে বড়|circle.9
কয়টা টুকরো? প্রতিটার surface 40|circle.8 circle.6
s³ = 6s²|circle.6 algebra.0`,
"5lb-846": `আগে r|circle.2
আগে r|circle.2
2πr = 8, r-এ π থাকবে|circle.2
r = 2.5|circle.2
πr² = 2πr|circle.2 algebra.0
r = 2-এর দুই পাশে মান বসান|circle.2 qc.2
দুটোরই r বের করুন|circle.2
16π বনাম 12π|circle.2
Fraction-এর square|circle.2 fdp.0
Diameter-ই সবচেয়ে লম্বা chord|circle.4 circle.2
0.01² = কয় ঘর?|fdp.2 circle.2
শুধু 2πr-এ বসান|circle.2
r > 3.5, r² কত থেকে শুরু?|circle.2 qc.2
Radius 2 গুণ, area 2² গুণ|triangle.6 circle.2
চার ভাগের এক ভাগ|circle.3
12 ভাগের এক ভাগ, π বনাম 3|circle.3
পুরো পরিধি 14π|circle.3
চার ভাগের তিন ভাগ|circle.3
24π, 144π-এর কত ভাগ?|circle.3
360-এর দশ ভাগের এক|circle.3
দুটো radius যোগ করতে ভুলবেন না|circle.3
64π-এর কত ভাগ? Arc-ও তত ভাগ|circle.3
Arc পরিধির আট ভাগের এক|circle.3
[[1//4]] আর [[1//8]] ভাগ|circle.3
πr²h|circle.6
πr²h-এ বসান|circle.6
r²h = 24, r = 1 আর r = 4 দেখুন|circle.6 qc.2
আধা box = 32, তারপর πr²h|circle.6
r² চার ভাগের এক, h দ্বিগুণ|circle.6 ratio.3
Arc ABC যায় B হয়ে, ছোট arc AC বাদ দিন|circle.4 circle.3
দুবার কাটা, কয়টা নতুন circle?|circle.8
Central কোণ x-এর দ্বিগুণ|circle.4 circle.3
60 বনাম 300|circle.3 ratio.0
AB বড়জোর diameter, πr² = 25|circle.2 circle.4`,
"5lb-868": `Height 6, হেলানো 9 না|triangle.2
সমান বাহুর সামনে সমান কোণ|triangle.7
a = 60, b = 90|triangle.0 circle.1
120 = 100 + x|triangle.7
মুখোমুখি কোণ c = x|triangle.0
5-12-13|triangle.3
তৃতীয় কোণ 75, কোন দুই বাহু সমান?|triangle.7 triangle.1
অন্য leg আগে|triangle.2 triangle.3
37 + 53 = 90|triangle.3 triangle.0
Leg = 7|triangle.4
বাঁয়েরটা equilateral, ডানেরটা 5-12-13|triangle.5 triangle.3
YW height, base শুধু ZX|triangle.2 triangle.3
y জানা, x একা জানা যায়?|triangle.0 qc.2
5 বা 8, দুটোই চলে?|triangle.1 qc.2
2, 2, 11 হয়?|triangle.1
বড় কোণের সামনে বড় বাহু|triangle.1
বাইরের কোণ|triangle.7
4-ই hypotenuse হতে পারে?|triangle.3 qc.2
y কি 60-এর কম? কোন বাহু কার সামনে?|triangle.1
BC = x, AB = 3x|triangle.3
Equilateral আর খুব চ্যাপ্টা, দুটো দেখুন|triangle.5 qc.2
একই height, সমান base|triangle.8
25 + 49 মেলে?|triangle.3
তৃতীয় কোণ 44, কে কার সামনে?|triangle.1
2 < x < 20|triangle.1 number.8
আগে তৃতীয় বাহুর সীমা|triangle.1 inequality.1
Hypotenuse সবচেয়ে বড় বাহু|triangle.3
13.5² বনাম 5² + 12²|triangle.9
x² + (2x)²|triangle.3
E মাঝখানে, তাই ছোটটা অর্ধেক|triangle.6
দুই বাহুর তফাত তৃতীয়টার চেয়ে ছোট|triangle.1
ছোট বাহু 2, পুরো বাহু 10|triangle.6
4 < তৃতীয় < 22|triangle.1 qc.2
Area = [[s²√3//4]]|triangle.5
A কোণ বের করে মেলান|triangle.1
y = 3x, সোজা line-এ 180|triangle.7
[[1//2]]x² = 50|triangle.4 triangle.2
ডান অংশে base আগে, তারপর বাঁ অংশ|triangle.3
ছোট triangle-এ দুই বাহু সমান, বড়টায়?|triangle.6
তিন বাহু Pythagoras-এ বসান|triangle.3 algebra.4
উপরের পুরো কোণটা y না|triangle.0
দুটোই area-র দ্বিগুণ|triangle.8
BE : BC = 6 : 10|triangle.6 ratio.2
বাইরের কোণ|triangle.7
Angle ADB কত? সমান বাহু খুঁজুন|triangle.7
6 হলো x√3|triangle.4
মই 2x, উচ্চতা 60°-এর সামনে|triangle.4
CB = x, AC = 2x, area থেকে x|triangle.2 triangle.3
দুই বাহু সমান বসান|triangle.7 algebra.0
সমান বাহু ধরে সব কোণ লিখুন|triangle.7
45-45-90 দুবার, 10 থেকে ভেতরে|triangle.4
1 : √3, decimal করে মেলান|triangle.4 fdp.1
প্রতিটা তথ্য একা। কে hypotenuse জানা আছে?|triangle.3 qc.3
তিনটা বাইরের কোণ|triangle.7 circle.1
4 → 10, ছোটটার hypotenuse 5|triangle.6 triangle.3
বাঁয়ের base 5। মাঝের কোণে দুই triangle মেলান|triangle.6 triangle.7`,
"5lb-918": `দুটোই নামছে, কোনটা কম খাড়া?|coord.8
x-axis আর y-axis থেকে কত দূরে কাটে?|coord.8
নামছে, y-axis উপরে কাটছে|coord.8
খাড়া line হলো x = কিছু|coord.1 coord.8
b-এর জন্য point বসান|coord.2
y-এর বদল ÷ x-এর বদল|coord.1
ডানে 2 গেলে 3-এর বেশি উঠতে হবে|coord.1 inequality.8
ডানে 2, নিচে 4|coord.1
ডানে 6, উপরে 7|coord.4
সবচেয়ে দূরের দুটো: তফাত 8 আর 12|coord.4 exponent.4
y একা করুন|coord.8 coord.2
প্রতিটা x বসান|coord.2
প্রতিটা x বসান|coord.5 function.0
চূড়া (0, −2), উপরে খোলা|coord.5
চূড়া বাঁয়ে আর উপরে|coord.5 coord.6
চূড়া (0, 1), নিচে খোলা|coord.5
চূড়া থেকে h আর k, তারপর x = −3|coord.5
চূড়া (3, −1), উপরে খোলা। বাঁ পাশে y কত?|coord.7 coord.5
y একা করুন, তারপর y = 0|coord.2
(2, 4) প্রথম line-এ, আগে p|coord.2 algebra.1
Slope 4, এক ধাপ করে|coord.1
Slope-এর উল্টো, চিহ্ন বদল|coord.3 exponent.6
প্রতিটা slope 0.5-এর কম, negative-ও হতে পারে|coord.3 qc.2
উপর ÷ ডান = [[1//3]]|coord.1
বাঁয়ে 5 গেলে কত নামে?|coord.1
প্রথম দুটো point একই উচ্চতায়|coord.9
Origin দিয়ে গেলে y-intercept 0|coord.3
a² + b² = c² + d²|coord.4
Slope positive আর negative, দুটো আঁকুন|coord.8 qc.2
(0, 0) বসালে মেলে? প্রতিটা আলাদা|coord.2 inequality.3
MK-কে base ধরে দুই ভাগ|coord.9
y একা করুন|coord.3 coord.8
Slope [[1//6]] লাগবে, প্রতিটায় y একা|coord.3 coord.8`,
"5lb-948": `3-4-5, perimeter 12|triangle.3 circle.0
r = 6 হলো rectangle-এর এক বাহু|circle.2 circle.0
Center থেকে দূরত্ব 9 আর 4|coord.4 number.8
4s = s², 2πr = πr²|circle.2 circle.0
Tangent-এ 90°, OC = 6|circle.4 triangle.3
r = 5, বাহু 10|circle.5
Diameter = বাহু|circle.5
r = বাহুর অর্ধেক, তার square|circle.5
Diameter = square-এর diagonal|circle.5 triangle.4
বাহু = [[10//√2]]|triangle.4
চার কোনায় চারটা একই triangle|circle.5 triangle.2
একই পাশের দুই ভেতরের কোণ|triangle.0
দুই রকম কোণ: বড় আর ছোট|triangle.0
360 থেকে দুটো 35 বাদ|triangle.0
[[1//2]]f² = 25|triangle.4 circle.0
2x + 3x + x = 90|triangle.0
x মাঝখানে 4.5, উচ্চতা?|triangle.5 coord.4
x + y = 90, ডানের triangle-এর তৃতীয় কোণ|triangle.7
একই base, parallel line|triangle.8
90° কোণের সামনে diameter|circle.4
√(36 + 64 + 100)|circle.6
বাহু × √2 = 20|triangle.4
বাহু আগে, r তার অর্ধেক|circle.5 triangle.4
ছোটটার hypotenuse 10|triangle.4`,
"5lb-973": `Probability [[1//21]], [[2//21]], ...|prob.14
প্রথম train-এ 4 minute-এর লোক। মোট কয়টা train?|function.4 stats.0
ডানের ছোট triangle-এ area-র অর্ধেক|prob.8 triangle.6
দুটো বিয়োগ করুন, x negative|qc.1 algebra.0
5 + 2x সবসময় odd|number.7
Width w, নতুন height 4w, পুরোনো 4w + 9|circle.6 algebra.0
(x − 4)² বানিয়ে |x − 4| = u ধরুন|inequality.7 algebra.4
Diagonal 10। সবচেয়ে বড় area কখন?|circle.5 circle.9
Diagonal-এর অর্ধেক|circle.6
(c − 1)c(c + 1), কোন c-তে 4 দিয়ে যায় না?|number.11
x − y even আর x ÷ y even, তাহলে y?|number.1 number.2
এক digit-এর কোন সংখ্যা 120-কে ভাগ করে না?|number.6 number.5
25 mm ÷ 0.05|ratio.4 circle.2
k জানা আছে?|function.10 qc.2
Diameter 6√3, B কোণ 90°|circle.4 triangle.4
প্রতিটা p বসিয়ে মেলান|algebra.6 wordp.6
20টা পদ, প্রতিটা [[1//60]] আর [[1//41]]-এর মাঝে|data.4 inequality.1
ঠিক দুজন + তিনজনই, ÷ 9C3|prob.2 prob.3
x² = 2 + x|exponent.9
A চলে 45 minute, B 15 minute|wordp.1
81 × 125, y = 1 আর y = 3 দেখুন|number.3 qc.2
সব 2-এর power, ছোটটা প্রায় কিছুই না|exponent.2 data.4
উল্টো চিহ্নের root দিয়ে উপর-নিচ গুণ|exponent.5
0.81x = 1.44y|fdp.6 exponent.4
ছোট উদাহরণে sum odd না even?|number.7 number.1
w-র বদল = BMI-র বদল × h² ÷ 703|function.10 qc.1
প্রতি bag-এ আলাদা, তারপর গড়|prob.5 prob.4
62__, _62_, __62, একটা দুবার গোনা|prob.12 prob.7
ছয়টার যোগ 18। কোন digit বাদ দেওয়া যায়?|number.5 prob.1
প্রথম আর শেষ multiple-এর গড়|function.4 number.8
Parallel থেকে সমান কোণ, triangle FDE|triangle.7
7 ধাপ, 3টা north|prob.13
দ্বিতীয়টা red হওয়ার chance আলাদা না|prob.5
সব 5-এর power, exponent-এর চিহ্ন|exponent.0 inequality.5
(প্রথম + শেষ) ÷ 2 × কয়টা|function.4 number.8
x even, তারপর x odd|number.1 exponent.0
c হলো বাইরের কোণ|triangle.7
14 পদের গড় = (প্রথম + শেষ) ÷ 2|function.4 qc.1
a^{64} − 1 বারবার ভাঙুন|algebra.8
বাহু 8 ধরুন, পরিধি 28|algebra.6 circle.2
দুই সমীকরণ, calorie আর cost|algebra.1
সমান ব্যবধানের sequence, দুটোই 3 ধাপ|function.4
12x কি 5 দিয়ে যায়?|number.4 number.6
বড় square-এর বাহু 2 ধরুন|circle.5 algebra.6
4-কে 2² করুন, 5 কয়টা?|exponent.8
তফাত হলো শুধু 32তম পদ|function.4 qc.1
4 থেকে দূরত্বের square-এর গড়, তারপর root|stats.4
প্রতি x-এর সংখ্যা লিখে 25 আর 75% খুঁজুন|stats.3 data.3
13y = 7z|number.9 number.6
x একা করুন, তারপর পেছনে যান|function.9
দুটো লিখে power cancel করুন|function.3 exponent.0
গড় × কয়টা, দুই দলে|function.4 ratio.0
a₄ = a₃² − a₂² কে ভাঙুন|algebra.3 function.9
a₅-কে a₁ আর a₃ দিয়ে লিখুন|function.9 stats.0
|[[x + 1//x]]| = u ধরুন|function.3 inequality.7
দুই পাশ square, X = 2 পরীক্ষা|inequality.0 exponent.4
s² 100 থেকে 144|triangle.5 inequality.1
−(3y − 9) < 8 − 2x < 3y − 9|inequality.4
দুটোই জানে 30%-এর বেশি, বাকি 40%-এর 20%|prob.7 fdp.6
4 ÷ 3² = [[4//9]], n আরও বাড়লে?|ratio.3` });
addCh(String.raw`
@triangle
# Right, acute না obtuse
সবচেয়ে বড় বাহু c ধরে c² আর a² + b² মেলান।
= c² = a² + b² → 90°। c² > a² + b² → 90°-এর বেশি। c² < a² + b² → 90°-এর কম।
? A triangle has sides 6, 7, and 10. Is its largest angle greater than 90°?
> 100 বনাম 36 + 49 = 85। 100 বড়।
! হ্যাঁ
? Sides 9, 10, and 12: is the largest angle greater than 90°?
> 144 বনাম 81 + 100 = 181। 144 ছোট।
! না, 90°-এর কম
~ আগে দেখুন triangle হয় কি না। 3, 4, 8 দিয়ে triangle-ই হয় না।
* 5, 12, 12.5। বড় কোণ? :: 156.25 < 169, তাই 90°-এর কম
`);
Object.entries({
triangle: `Angle chasing|Fill in one angle at a time. An exterior angle equals the sum of the two remote interior angles.
Same base, same height|Moving the top vertex along a parallel line does not change the area.
Right, acute, or obtuse|Compare the square of the longest side with the sum of the other two squares.`,
circle: `Cutting solids|Cutting adds surface area but never changes the total volume.
Sides alone may not fix the area|Tilting a four-sided figure keeps its sides but shrinks its area.`,
coord: `Reading slope and intercept from a picture|Check two signs first. A steeper falling line has a smaller slope.
Area on the grid|Use a horizontal or vertical side as the base.`,
number: `n³ − n and consecutive products|n³ − n = (n − 1)n(n + 1), so it is always divisible by 6.`,
exponent: `Endless roots|Call the whole expression x. Then x² = a + x.`,
prob: `Paths on a grid|Choose which of the steps go north.
Expected value|Multiply each result by its probability and add.` }).forEach(([k, v]) => EN[k].push(...v.split("\n").map(l => [l.slice(0, l.indexOf("|")), l.slice(l.indexOf("|") + 1)])));
QS.forEach(q => { Q[q.id] = q; });
