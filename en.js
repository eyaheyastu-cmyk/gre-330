// প্রতিটা concept-এর English নাম আর সারাংশ, ক্রম CH-এর সাথে মেলে
const EN = Object.fromEntries(Object.entries({
number: `Integers, positive, zero|Integers are whole numbers and their opposites. Zero is even, but neither positive nor negative.
Even and odd|Sums of two evens or two odds are even; mixed sums are odd. A product is even if any factor is even.
Prime numbers|A prime has exactly two positive factors. 1 is not prime, and 2 is the only even prime.
Prime factorization and counting factors|Write n as a product of prime powers, add 1 to each exponent, and multiply to count its factors.
GCF and LCM|For the GCF take the lowest power of shared primes; for the LCM take the highest power of every prime.
Divisibility shortcuts|Digit sums test 3 and 9; the last two digits test 4; 6 needs both 2 and 3.
Remainders|If n divided by d leaves r, then n = dk + r. Try the smallest value that fits.
Consecutive integers and units digits|For evenly spaced numbers, mean = median. Units digits of powers repeat in cycles.
Counting how many lie between|Inclusive count: last − first + 1. For evens or odds, divide by 2 first.`,
fdp: `Fraction operations|Use a common denominator to add; multiply straight across; to divide, multiply by the reciprocal.
Comparing fractions|Cross multiply: the larger product sits beside the larger fraction.
Decimals and place value|Shift both decimal points equally before dividing.
Common equivalents|Know eighths, sixths, fifths and thirds as percents by heart.
Three percent questions|Part = percent × whole. The whole usually follows the word "of".
Percent change|Divide the change by the original value, never by the new one.
Successive percent changes|Multiply the factors: up 20% is ×1.2, down 15% is ×0.85.
Interest and profit|Simple interest grows on the principal only; compound interest also grows on past interest.
Repeating decimals|Find the length of the cycle, then use a remainder to locate any digit.
Equal parts on a number line|Find the total distance, split it into parts, and step along from the start.`,
ratio: `A ratio means parts|In 3 : 5 the actual amounts are 3x and 5x, and the total is 8x.
Joining two ratios|Make the shared term equal in both ratios.
Proportions|If a/b = c/d, then ad = bc. Keep matching units in matching places.
Direct and inverse variation|Direct: y = kx. Inverse: xy = k.
Converting units|Treat units like factors that cancel. Area units are squared.
When a ratio changes|Write the amounts with x, apply the change, and solve.`,
exponent: `Exponent rules|Add exponents when multiplying equal bases, subtract when dividing, multiply for a power of a power.
Zero, negative, and fractional exponents|A negative exponent means a reciprocal; a fractional exponent means a root.
Make the bases equal|Rewrite both sides with one prime base, then set the exponents equal.
Factor out the common power|Sums of large powers need factoring, not exponent rules.
Simplifying roots|Split products under a root, never sums. The radical sign means the nonnegative root.
Clearing roots from a denominator|Multiply by the root, or by the conjugate.
Numbers between 0 and 1|Squaring makes them smaller; taking a root makes them larger.`,
algebra: `One linear equation|Do the same thing to both sides. Clear fractions first.
Two equations|Add or subtract the equations to remove one variable.
Solve for the whole expression|If the question asks for x + y, you may not need x or y alone.
Three special products|(a + b)², (a − b)², and a² − b² appear constantly.
Factoring quadratics|Get 0 on one side, then find two numbers with the right product and sum.
Quadratic formula, sum and product of roots|The sum of the roots is −b/a and the product is c/a.
Plugging in numbers|Replace variables with easy values and test the choices.
When a fraction is zero or undefined|It is 0 only when the numerator is 0 and the denominator is not.`,
inequality: `When the sign flips|Multiplying or dividing by a negative number reverses the inequality.
Compound inequalities|Do the same operation to all three parts.
Adding inequalities|You may add inequalities that point the same way, but never subtract them.
Absolute value is distance|Split |x| = k into x = k and x = −k.
Absolute value inequalities|"Less than" gives a segment; "greater than" gives two rays.
Questions about signs|A positive product means same signs; a negative product means opposite signs.
Greatest and least values|For a product of ranges, test all four corners.`,
wordp: `From words to equations|Translate piece by piece, and check whose value is asked for.
Distance, rate, time|Moving toward each other: add rates. Catching up: subtract rates.
Average speed|Total distance divided by total time, not the average of the speeds.
Working together|Add rates, not times. The answer is less than the faster time.
Mixtures|Track the amount of the pure ingredient.
Ages|Let today's age be the variable, then add or subtract years.
Cost, revenue, profit|Profit = revenue − cost.
Cycles of work and rest|Add work and rest to get the cycle, draw a timeline, and look up to the LCM.`,
function: `A function is a machine|Replace every x with the whole input.
A machine inside a machine|For f(g(x)), work from the inside out.
Domain|No zero denominators and no negative numbers under a square root.
Made-up symbols|Follow the definition exactly as given.
Arithmetic sequences|Add the same number each time. Sum = number of terms × average of first and last.
Geometric sequences|Multiply by the same number each time.
Repeating patterns|Find the cycle, then use the remainder.
Match the inside first|Given f(2x − 1), first find the x that produces the input you want.
f(−x) and repeating values|Even functions ignore the sign of x; odd functions flip it. f(x + p) = f(x) repeats every p.
Each term from the one before|Run the rule forward, or undo it to go back.`,
coord: `Points and quadrants|Signs of (x, y) by quadrant: I (+, +), II (−, +), III (−, −), IV (+, −).
Slope|Rise over run. Horizontal lines have slope 0; vertical lines have none.
y = mx + b|m is the slope and b is the y-intercept. Set y = 0 for the x-intercept.
Parallel and perpendicular lines|Parallel slopes are equal; perpendicular slopes multiply to −1.
Distance and midpoint|Distance is a hidden Pythagorean theorem; the midpoint is an average.
Parabolas|The vertex lies midway between the x-intercepts.
Shifting graphs, circles|f(x + 3) moves left, not right. Read the center and radius from the circle's equation.
Regions|Test a point in the inequality to see which side of the line it is on.`,
triangle: `Angles|A straight line and the angles of a triangle each total 180°.
Sides and angles|The third side is more than the difference and less than the sum of the other two.
Area|Half the base times the perpendicular height.
Pythagorean theorem and triples|Know 3-4-5, 5-12-13, 8-15-17, 7-24-25 and their multiples.
Special right triangles|45-45-90: x, x, x√2. 30-60-90: x, x√3, 2x.
Equilateral triangles|Cut one in half to get two 30-60-90 triangles.
Similar triangles|If sides scale by k, areas scale by k².`,
circle: `Quadrilaterals|Know the areas of rectangles, parallelograms, and trapezoids.
Angles of polygons|Interior angles total (n − 2) × 180°; exterior angles always total 360°.
Circle basics|Circumference 2πr, area πr².
Arcs and sectors|Angle/360 is the fraction of both the circumference and the area.
Angles inside a circle|An inscribed angle is half its central angle; one on a diameter is 90°.
Inscribed shapes|Link the square's side or diagonal to the circle's diameter.
Three-dimensional figures|Volume and surface area of boxes and cylinders.
Area and fencing together|Write one equation for the area and one for the fence, then solve.`,
stats: `Mean|Turn every mean into a sum: sum = mean × count.
Weighted mean|The larger group pulls the average toward itself.
Median and mode|Sort first. The median ignores how extreme the ends are.
Range and quartiles|The interquartile range, Q3 − Q1, covers the middle half of the data.
Standard deviation|It measures spread. Adding a constant changes nothing; multiplying scales it.
Normal distribution|About 68% lies within 1 SD of the mean and about 95% within 2.
Percentiles|The 80th percentile is a position, not a score of 80%.
Measuring in standard deviations|value = mean + k × SD.
Least and greatest possible values|Push the unknown values to their extremes while keeping the conditions.`,
prob: `The basic counting rule|Multiply for steps in a row; add for either-or choices.
Order matters: permutations|Use factorials, and divide for repeated letters.
Order does not matter: combinations|Divide out the arrangements of the chosen group.
Probability|Favorable outcomes over total outcomes; P(not A) = 1 − P(A).
And, or|Multiply for independent events; for "or", subtract the overlap.
Drawing without replacement|The total drops by one each time.
"At least one"|Subtract the chance of none from 1.
Overlapping sets|Total = A + B − both + neither.
Probability distributions|All probabilities total 1. Add the pieces you need.
How low, how high|With unknown overlap, test full overlap and no overlap.
Arrangements with conditions|Place the restricted item first.`,
data: `Read the graph before the question|Check titles, units, and footnotes.
Bar, line, and circle graphs|Bars compare, lines show change, circles show shares.
Scatterplots and trend lines|A trend line gives a prediction, not proof of cause.
Histograms and frequency tables|Weight each value by how often it occurs.
Estimate|Round when the choices are far apart.
Multistep questions|Take the percent from one graph and the total from another.`,
qc: `Four answers, always the same|If both quantities are plain numbers, the answer is never D.
Compare, do not calculate|Cancel what the two sides share.
Look for D: plug in twice|Try easy numbers, then strange ones: 0, 1, negatives, fractions.
Use the condition|The information in the middle is there for a reason.
Do not trust the picture|Figures may not be drawn to scale; graphs and number lines are.
Avoid hard arithmetic|You only need to know which side is larger.`,
tc: `Your own word before the choices|Predict a simple word, then match it.
Same-direction signals|because, so, indeed, semicolons, and colons continue the idea.
Opposite-direction signals|but, although, despite, and far from reverse it.
Good or bad is half the work|Mark the blank + or − and cut the choices.
Small details are clues|A concrete detail often defines the blank.
Common words, uncommon meanings|qualify, arrest, want, check, and flag have second meanings.`,
tcm: `Easiest blank first|You need not start with blank (i).
How the blanks relate|Decide whether they agree or oppose before looking at choices.
The second sentence is often the key|Read to the end before choosing.
Follow the turns of the story|Draw an arrow at each signal word.
Reread the whole thing|All blanks must tell one consistent story.`,
se: `Two words, one meaning|Both words must fit and the two sentences must mean the same.
Do not grab the first pair|Pairs with the opposite meaning are common traps.
The lonely word|A word that fits but has no partner is wrong.
Pairs need not be exact synonyms|They must do the same job in this sentence.
Collect pairs|Speed comes from recognizing pairs at sight.`,
rc: `How to read a passage|Ask why the author wrote each paragraph.
Main idea|Not too narrow, not too broad.
Detail questions|The answer is in the passage, in other words.
Inference|Go exactly one step beyond the text.
Function: why it is there|Ask what the sentence does, not what it says.
Weakening and strengthening arguments|Find the gap between evidence and conclusion.
Select all, and choosing a sentence|Judge each option on its own.`,
roots: `Take words apart|Prefix + root + suffix gives you a direction, not a final answer.
Good and bad|bene and eu are good; mal, mis, and dys are bad.
Not, against, opposite|a, in, un, anti, contra, ob.
Speaking|loqu, dict, voc, verb, log.
Mind and feeling|path, am, phil, cred, anim.
Moving, pulling, holding|ced, tract, duc, ten, grad, vert.
Time and quantity|chron, temp, ante, post, omni, poly, equ.
Light, clear, hidden|luc, clar, crypt, lat, spec, tenu.`,
aw: `What the task wants|Take a clear position and support it with reasons and examples.
Divide the 30 minutes|5 to plan, 20 to write, 5 to check.
Thesis: your position in one sentence|Although [limit], [position], because [reason].
Building a body paragraph|Claim, reason, specific example, consequence.
Answering the other side|Concede a point, then show why your view still holds.
Language: simple and correct|Clear sentences beat rare words.`
}).map(([k, v]) => [k, v.split("\n").map(l => [l.slice(0, l.indexOf("|")), l.slice(l.indexOf("|") + 1)])]));
// EN mode-এ মেনু আর শিরোনামের অনুবাদ
const UI = {"কাগজে করলে নম্বর লিখুন":"Worked on paper? Enter your score", "বাক্যটা ঠিক করে লিখুন":"Rewrite the sentence", "মূল বাক্য":"Original", "আপনার উত্তর":"Your answer", "দাগ দেওয়া শব্দ বইয়ের থেকে আলাদা। অর্থ আর ব্যাকরণ ঠিক থাকলে আলাদা শব্দেও চলে।":"Marked words differ from the book. Other wording is fine if the meaning and grammar are right.", "নিজে মিলিয়ে নিন":"Check it yourself", "মিলিয়ে দেখুন":"Check it yourself", "মিলিয়ে দেখার তালিকা":"Checklist", "লেখক কী দাবি করছেন, নিজের ভাষায় বলেছি":"I stated the author's claim in my own words", "কোন কথাগুলো ধরে নেওয়া হয়েছে, অন্তত দুটো দেখিয়েছি":"I named at least two assumptions", "প্রতিটা ভুল প্রমাণিত হলে যুক্তির কী হয় বলেছি":"I said what happens to the argument if each one is false", "নির্দেশে ঠিক যা চাওয়া হয়েছে সেটাই করেছি":"I did exactly what the instructions ask", "শুরুতেই নিজের মত পরিষ্কার বলেছি":"I stated my position clearly at the start", "অন্তত দুটো নির্দিষ্ট উদাহরণ দিয়েছি":"I gave at least two specific examples", "বিপরীত মতটা ধরে তার উত্তর দিয়েছি":"I answered the opposing view", "বড় করে দেখুন":"Enlarge","ছোট করুন":"Shrink", "5 lb. বইয়ের test":"5 lb. book tests", "কাগজের বই দেখে করলে answer sheet":"Working from the printed book? Use the answer sheet", "PDF খোলা হচ্ছে":"Opening the PDF", "আপনার 5 lb. বইয়ের PDF বেছে নিন":"Choose your 5 lb. book PDF", "প্রশ্নগুলো ওই PDF থেকেই দেখানো হয়। একবার বেছে নিলেই চলবে, আর ফাইলটা আপনার ডিভাইসেই থাকে।":"The questions are shown from that PDF. You choose it once, and the file stays on your device.", "PDF বেছে নিন":"Choose PDF", "Official Guide-এর test":"Official Guide tests", "ETS-এর আসল প্রশ্ন। দুই section শেষ হলে 130-170 score দেখাবে।":"Real ETS questions. Finish both sections to see your 130-170 score.", "বইয়ের ছক অনুযায়ী score (130 থেকে 170)":"Score from the book's table (130 to 170)", "শেষ করলে score দেখাবে।":"to see your score.", "Score বের করতে দুই section লাগে।":"A score needs both sections. Finish", "আপনার essay":"Your essay", "কাগজে করুন, তারপর বইয়ের উত্তরের সাথে মিলিয়ে নিন।":"Work it out on paper, then compare with the book's answer.", "কাছাকাছি মানের হয়েছে":"Close to this level", "আরও কাজ লাগবে":"Needs more work", "আমার উত্তর মিলেছে":"My answer matches", "মেলেনি":"It does not match", "Score 6 পাওয়া essay দেখুন":"See the essay that scored 6", "বইয়ের উত্তর দেখুন":"See the book's answer", "বইয়ের উত্তর":"Book's answer", "নিচের দাগ যত লম্বা, প্রশ্নটা তত বেশি পরীক্ষার্থী পেরেছে।":"A longer line means more test takers got it right.", "পরীক্ষার্থী এটা পেরেছে।":"of test takers got this right.", "পরীক্ষার্থী এটা পেরেছে। আপনি কঠিন একটা পেরেছেন।":"of test takers got this right. You solved a hard one.", "পরীক্ষার্থী এটা পেরেছে। এটা আগে ঠিক করুন, নম্বর সহজে বাড়বে।":"of test takers got this right. Fix this one first for easy points.", "এটা অন্য ফাইল। 1197 পাতার Manhattan 5 lb. PDF-টা দিন।":"This is a different file. Choose the 1197-page Manhattan 5 lb. PDF.", "ফাইলটা খোলা যায়নি। আবার চেষ্টা করুন।":"The file could not be opened. Try again.", "প্রশ্নটা আনা যায়নি। পাতাটা আবার খুলুন।":"The question could not be loaded. Open the page again.", "এখনও কোনো test দেননি।":"No tests taken yet.", "সময় ভাগ, প্রশ্ন বাদ দেওয়া, ভুল থেকে শেখা":"Pacing, skipping, and learning from mistakes","পড়া হয়েছে":"Read","আগে এগুলো পড়ুন":"Study these first","বেশি সময় লেগেছে":"Took the most time","সময় শুরু করুন":"Start the clock","আনুমানিক score":"Approximate score","বইয়ের তালিকা":"Back to the book","আবার দিন":"Take it again","Test-এর দিনের plan":"Test day plan","5 lb. বইয়ের answer sheet":"Answer sheets for the 5 lb. book","প্রশ্ন বইয়ে, উত্তর এখানে। জমা দিলে নিজেই মিলিয়ে দেয়।":"Read the questions in the book and mark your answers here. The sheet grades itself.","অন্য বইয়ের test":"Tests in your other books","চলছে":"In progress","Answer sheet খুলুন":"Open the answer sheet","বই খুলে প্রশ্ন পড়ুন, উত্তর এখানে দাগ দিন। Option-এ অক্ষর না থাকলে উপর থেকে A, B, C ধরুন।":"Read the questions in the book and mark your answers here. If the choices have no letters, count A, B, C from the top.","বইয়ের key-তে C লেখা, কিন্তু বইয়ের ব্যাখ্যাটা B-র কথাই বলে। তাই এখানে B ধরা হয়েছে।":"The book's key says C, but its explanation describes B, so B is counted here.", "প্রমাণ":"Evidence","ধরে নেওয়া হয়েছে":"Assumed","সিদ্ধান্ত":"Conclusion","ছোট যুক্তি: assumption, weaken, explain, boldface":"Short arguments: assumption, weaken, explain, boldface", "স্বল্পভাষী আর বাচাল":"Few words, many words","প্রশংসা আর তোষামোদ":"Praise and flattery","সমালোচনা আর তিরস্কার":"Criticism and reproach","সমর্থন করা":"Support","দুর্বল করা আর কমানো":"Weaken and lessen","জেদি আর নমনীয়":"Stubborn and flexible","অস্থায়ী আর স্থায়ী":"Brief and lasting","স্পষ্ট আর অস্পষ্ট":"Clear and unclear","সতর্ক আর অসতর্ক":"Careful and careless","সততা আর প্রতারণা":"Honesty and deception","রাগ, দুঃখ আর আনন্দ":"Anger, sorrow and joy","অলস আর পরিশ্রমী":"Lazy and hardworking","মিতব্যয় আর অপচয়":"Thrift and waste","নতুন, পুরোনো আর সাধারণ":"New, old and ordinary","বেশি আর কম":"Plenty and scarcity","বিচক্ষণ আর নির্বোধ":"Shrewd and foolish","দয়ালু আর উপকারী":"Kind and helpful","ক্ষতিকর আর খারাপ":"Harmful and wicked","যুক্তি, মত আর গবেষণা":"Reasoning and research","মীমাংসা আর বিরোধ":"Settlement and conflict","সংযম আর ভোগ":"Restraint and indulgence","সাহস আর ভয়":"Courage and fear","অহংকার আর বিনয়":"Pride and humility","ভদ্রতা আর অভদ্রতা":"Polite and rude","বিদ্রূপ আর অবজ্ঞা":"Mockery and contempt","গোপন আর প্রকাশ্য":"Hidden and open","শুরু, দেরি আর শেষ":"Beginning, delay and end","বাড়া আর কমা":"Growth and decline","ভাষা, শিল্প আর লেখা":"Language, art and writing","আইন আর ক্ষমতা":"Law and power","দোষ আর মুক্তি":"Guilt and release","মেশানো, মিল আর ভাগ":"Mixing, likeness and division","প্রচলিত আর অপ্রচলিত":"Conventional and unconventional","আগ্রহ আর উদাসীনতা":"Interest and indifference","মূল বিষয় থেকে সরে যাওয়া":"Straying from the point","জরুরি আর তুচ্ছ":"Vital and trivial","পছন্দ আর বিদ্বেষ":"Liking and hostility","সম্ভাবনা আর সন্দেহ":"Possibility and doubt","ঘটানো আর আটকানো":"Causing and blocking","ত্যাগ করা আর এড়ানো":"Giving up and avoiding","লেখকের মনোভাব (RC-র জন্য)":"Author's attitude (for RC)","শান্ত আর প্রফুল্ল":"Calm and cheerful","প্রতারণা আর বিশ্বাসভঙ্গ":"Deceit and betrayal","ক্ষয়, পরাজয় আর অচলাবস্থা":"Decay, defeat and deadlock","প্রশংসা, নিন্দা আর অনুরোধ":"Praise, blame and pleading","স্পষ্ট ভাষা আর হিসেবি ব্যবহার":"Clear language and careful use","অনভিজ্ঞ আর অমনোযোগী":"Inexperienced and inattentive","মানুষের ধরন":"Kinds of people","প্রাচুর্য, শব্দ আর উজ্জ্বলতা":"Abundance, sound and brightness","কঠিন passage-এর শব্দ":"Words from hard passages",  "ব্যাখ্যা":"Explanation", "আয়ত্তে":"Mastered","আবার দেখুন":"Review again","শব্দ আয়ত্তে":"words mastered","সঠিক":"Correct","ভুল হয়েছে":"Incorrect","ফলাফল":"Results","প্রশ্ন":"Questions","Mark করুন":"Mark","Mark সরান":"Unmark","আগেরটা":"Previous","পরেরটা":"Next","নিশ্চিত, জমা দিন":"Yes, submit","সব উত্তর দেওয়া হয়েছে":"All answered","আরেক set":"Another set","ফিরে যান":"Back","ভুল প্রশ্ন":"Missed questions","ভুল প্রশ্ন আর শব্দ":"Missed questions and words","আবার করুন":"Redo","এখনও শুরু হয়নি":"Not started","এখন কিছু জমা নেই":"Nothing saved yet","এখন কিছু নেই।":"Nothing here yet.","Topic অনুযায়ী ফল":"Accuracy by topic","আবার শুরু করুন":"Continue","মনে রাখুন":"Remember","মনে রাখুন:":"Remember:","শেখা শব্দের Quiz":"Quiz on learned words","বইয়ের test":"Tests in your books","Passage-এর বাংলা সারাংশ":"Summary in Bangla","বাক্যে চাপলে বাংলা অর্থ দেখাবে।":"Tap a sentence for the Bangla.", "আজ":"Today","শব্দ":"Words","অগ্রগতি":"Progress","খুঁজুন":"Search","সমাধান দেখুন":"Show solution","উত্তর:":"Answer:","সতর্কতা:":"Watch out:","চেষ্টা করুন:":"Try it:","বুঝেছি":"Got it","বুঝেছি ✓":"Got it ✓","পড়া শুরু":"Start reading","যেখানে ছিলেন সেখান থেকে":"Continue","Practice শুরু":"Start practice","10টা নতুন প্রশ্ন":"10 new questions","এবার practice":"Now practise","আপনার বইয়ে এই topic-এর প্রশ্ন":"Questions on this topic in your books","পরীক্ষার আগে মনে রাখুন":"Remember before the test","Passage পড়ুন":"Read passages","সব passage":"All passages","সব বাংলা দেখুন":"Show all Bangla","বাংলা লুকান":"Hide Bangla","এই passage-এর প্রশ্ন":"Questions on this passage","এই passage-এর GRE শব্দ":"GRE words in this passage","অর্থ দেখুন":"Show meaning","ভুলে গেছি":"Forgot","কষ্ট হয়েছে":"Hard","পেরেছি":"Got it","দেখুন":"Check","উত্তর দেখুন":"Check answer","পরের প্রশ্ন":"Next question","আগের প্রশ্ন":"Previous","শেষ করুন":"Finish","জমা দিন":"Submit","শুরু করুন":"Start","ঘড়ি ধরে test":"Timed tests","আগের ফলাফল":"Past results","আমার বই":"My books","সব বই":"All books","আবার করতে হবে":"To redo","কয়টা করেছেন":"Attempted","কয়টা ঠিক":"Correct","ভুল প্রশ্নের নম্বর":"Wrong question numbers","ঠিক হয়েছে":"Correct","উচ্চারণ":"Listen","কার্ডে শিখুন":"Learn with cards","Quiz দিন":"Take a quiz","quiz":"quiz","সব দল":"All groups","দিন টানা":"day streak","শব্দ পাকা":"words mastered","আজকের লক্ষ্য":"Today's goal","নতুন ও review শব্দ":"New and review words","Practice প্রশ্ন":"Practice questions","আজ review":"Review today","টানা দিন":"Day streak","সরাসরি practice":"Go to practice","Lesson পড়ুন":"Read the lesson","ভুলগুলো আবার করি":"Redo my mistakes","আমার বইয়ের হিসাব":"My book log","আগে নিজে মনে করার চেষ্টা করুন, তারপর দেখুন।":"Try to recall it first, then check.","বইয়ের পুরো test আর section":"Full tests and sections in your books","প্রশ্ন ধরে hint":"Hints by question number","আবার পড়ুন":"Read again","যেকোনো শব্দ, topic বা passage খুঁজুন":"Find any word, topic, or passage","কাছাকাছি:":"Synonyms:", "শুধু এই device-এ save": "Saved on this device only", "Sync হয়েছে": "Synced", "কুইজ": "Quiz", "সব group": "All groups", "শব্দের তালিকা": "Word list", "শেখা শব্দের quiz": "Quiz on learned words", "এখনও করেননি": "Not started", "বাকি": "left", "পাকা": "Mastered", "শিখছেন": "Learning", "ভুলে যাচ্ছেন": "Slipping", "গত 14 দিন": "Last 14 days", "দিনে কতগুলো শব্দ আর প্রশ্ন করেছেন": "Words and questions per day", "শব্দের অবস্থা": "Word status", "কোন topic কেমন যাচ্ছে": "Accuracy by topic", "ভুলের খাতা": "Mistakes", "এখন খালি।": "Empty for now.", "এখন খালি। Practice-এ ভুল হলে এখানে জমা হবে।": "Empty for now. Missed practice questions will collect here.", "আপনার plan": "Your plan", "পরীক্ষার তারিখ": "Test date", "দিনে নতুন শব্দ": "New words per day", "বদলালেই save হয়।": "Changes save automatically.", "Quant ছোট test": "Short Quant test", "Verbal ছোট test": "Short Verbal test", "এই topic-এর lesson": "Lesson for this topic", "পরের passage:": "Next passage:", "বইয়ে কোথায়:": "In your books:", "Section গুলোর প্রশ্ন আর সময় আসল GRE-র মতো। শেষ না হওয়া পর্যন্ত উত্তর দেখাবে না।": "Question counts and timing match the real GRE sections. Answers stay hidden until you finish.", "বই থেকে ঘড়ি ধরে দিন, তারপর score এখানে লিখুন।": "Take these from your books with a timer, then record the score here.", "প্রতিটা concept-এ বাংলা ব্যাখ্যা, নিয়ম, ধাপে ধাপে উদাহরণ, আর একটা ছোট প্রশ্ন। অধ্যায় শেষে practice। লক্ষ্য 90% ঠিক।": "Each concept has an explanation, a rule, worked examples, and a short question. Practise at the end of the chapter and aim for 90%.", "আগে পুরোটা English-এ পড়ুন। আটকালে বাক্যে চাপুন, বাংলা অর্থ নিচে খুলবে।": "Read it all in English first. If a sentence stops you, tap it for the Bangla.", "Page নম্বরগুলো আপনার PDF-এর, ছাপা নম্বর না। বড় set একবারে শেষ করতে হবে না, 15-20টা করে করুন আর সংখ্যা বাড়ান। লিখলেই save হয়।": "Page numbers are your PDF's, not the printed ones. Split large sets into 15 to 20 questions. Entries save as you type.", "ভুল হয়েছিল":"Got wrong", "ছবি আছে":"Has a figure", "Hint শুধু প্রথম ধাপ। আগে নিজে চেষ্টা করুন। নম্বরে চাপলে hint আর কোন concept লাগবে সেটা খুলবে।": "A hint is only the first step, written in Bangla. Try the question first, then tap its number for the hint and the concepts it needs.", "কাছাকাছি অর্থের শব্দ একসাথে সাজানো, কারণ Sentence Equivalence-এ একই অর্থের দুটো শব্দ খুঁজতে হয়।": "Words are grouped by meaning, because Sentence Equivalence asks for two words that mean the same.", "কিছু পাওয়া গেল না। ছোট করে বা অন্য বানানে লিখে দেখুন।": "Nothing found. Try a shorter word or another spelling.", "A বড়": "A is greater", "B বড়": "B is greater", "A বড়।": "A is greater.", "সমান": "Equal", "বনাম": "vs.", "না": "No", "Level বেছে practice": "Practice by level", "পুরো বই থেকে একই রকম কঠিন 10টা প্রশ্ন। না করা প্রশ্ন আগে আসে।": "10 questions of one level from the whole book. Ones you have not done come first.", "গড় পরীক্ষার্থীর সাথে তুলনা": "Compared with the average test taker", "আপনি": "You", "গড় পরীক্ষার্থী": "Average test taker", "Level অনুযায়ী ফল": "Results by level", "Magoosh-এর পুরো test": "Full Magoosh test", "এই ক্রমে দিন। Verbal 1 শেষে 10 মিনিট বিরতি।": "Take the sections in this order, with a 10-minute break after Verbal 1.", "2টা essay, 60 মিনিট": "2 essays, 60 minutes", "বইয়ের আলোচনা": "The book's discussion", "বইয়ের আলোচনা দেখুন": "See the book's discussion", "(আপনার উত্তর)": "(your answer)", "(সঠিক উত্তর)": "(correct answer)", "সঠিক উত্তর:": "Correct answer:" };
