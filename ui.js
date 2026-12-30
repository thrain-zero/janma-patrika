(function (root) {
const REG = {}; 'Andaman & Nicobar|अंडमान और निकोबार|ଆଣ୍ଡାମାନ ଓ ନିକୋବର;Andhra Pradesh|आंध्र प्रदेश|ଆନ୍ଧ୍ର ପ୍ରଦେଶ;Assam|असम|ଆସାମ;Chandigarh|चंडीगढ़|ଚଣ୍ଡୀଗଡ଼;Delhi|दिल्ली|ଦିଲ୍ଲୀ;Gujarat|गुजरात|ଗୁଜୁରାଟ;Haryana|हरियाणा|ହରିୟାଣା;Himachal Pradesh|हिमाचल प्रदेश|ହିମାଚଳ ପ୍ରଦେଶ;Jammu & Kashmir|जम्मू और कश्मीर|ଜମ୍ମୁ ଓ କାଶ୍ମୀର;Kerala|केरल|କେରଳ;Lakshadweep|लक्षद्वीप|ଲକ୍ଷଦ୍ୱୀପ;Maharashtra|महाराष्ट्र|ମହାରାଷ୍ଟ୍ର;Manipur|मणिपुर|ମଣିପୁର;Meghalaya|मेघालय|ମେଘାଳୟ;Karnataka|कर्नाटक|କର୍ଣ୍ଣାଟକ;Nagaland|नागालैंड|ନାଗାଲାଣ୍ଡ;Odisha|ओडिशा|ଓଡ଼ିଶା;Puducherry|पुडुचेरी|ପୁଡୁଚେରୀ;Punjab|पंजाब|ପଞ୍ଜାବ;Rajasthan|राजस्थान|ରାଜସ୍ଥାନ;Tamil Nadu|तमिलनाडु|ତାମିଲନାଡୁ;Tripura|त्रिपुरा|ତ୍ରିପୁରା;West Bengal|पश्चिम बंगाल|ପଶ୍ଚିମ ବଙ୍ଗ;Sikkim|सिक्किम|ସିକିମ;Arunachal Pradesh|अरुणाचल प्रदेश|ଅରୁଣାଚଳ ପ୍ରଦେଶ;Mizoram|मिज़ोरम|ମିଜୋରାମ;Goa|गोवा|ଗୋଆ;Bihar|बिहार|ବିହାର;Madhya Pradesh|मध्य प्रदेश|ମଧ୍ୟ ପ୍ରଦେଶ;Uttar Pradesh|उत्तर प्रदेश|ଉତ୍ତର ପ୍ରଦେଶ;Chhattisgarh|छत्तीसगढ़|ଛତିଶଗଡ଼;Jharkhand|झारखंड|ଝାଡ଼ଖଣ୍ଡ;Uttarakhand|उत्तराखंड|ଉତ୍ତରାଖଣ୍ଡ;Telangana|तेलंगाना|ତେଲେଙ୍ଗାନା;Ladakh|लद्दाख|ଲଦାଖ;Dadra, Daman & Diu|दादरा, दमन और दीव|ଦାଦ୍ରା, ଦାମନ ଓ ଦିଉ;Nepal|नेपाल|ନେପାଳ;Bangladesh|बांग्लादेश|ବାଂଲାଦେଶ;Pakistan|पाकिस्तान|ପାକିସ୍ତାନ;Sri Lanka|श्रीलंका|ଶ୍ରୀଲଙ୍କା;Bhutan|भूटान|ଭୁଟାନ'.split(';').forEach(l => { const a = l.split('|'); REG[a[0]] = { hi: a[1], or: a[2] }; }); root.REGION = REG;
const T = `
good || Good || अच्छा || ଭଲ
mixed || Mixed || मिला-जुला || ମିଶ୍ରିତ
care || Weak || कमज़ोर || ଦୁର୍ବଳ
strong || Strong || मज़बूत || ମଜବୁତ
average || Average || सामान्य || ମଧ୍ୟମ
weak || Weak || कमज़ोर || ଦୁର୍ବଳ
helps || Helps || शुभ || ଶୁଭ
mild || Mild || हल्का || ହାଲୁକା
nAnswers || Answers || उत्तर || ଉତ୍ତର
nChart || Chart || कुंडली || କୁଣ୍ଡଳୀ
nTiming || Timing || समय || ସମୟ
nToday || Today || आज || ଆଜି
nHelp || Help || मदद || ସାହାଯ୍ୟ
back || Back || वापस || ଫେରନ୍ତୁ
homeL || Home || मुख्य पेज || ମୂଳ ପୃଷ୍ଠା
homeT || Your birth sky, read the old Indian way. || आपके जन्म का आकाश, पुरानी भारतीय दृष्टि से। || ଆପଣଙ୍କ ଜନ୍ମର ଆକାଶ, ପୁରୁଣା ଭାରତୀୟ ଦୃଷ୍ଟିରେ।
openMine || Open my chart || मेरी कुंडली खोलें || ମୋ କୁଣ୍ଡଳୀ ଖୋଲନ୍ତୁ
makeC || Make a birth chart || जन्म कुंडली बनाएँ || ଜନ୍ମ କୁଣ୍ଡଳୀ ତିଆରି କରନ୍ତୁ
dob0 || Enter new details || नया विवरण भरें || ନୂଆ ବିବରଣୀ ଦିଅନ୍ତୁ
skyNow || Real stars above {0} at this moment, moving at their true speed. || इस क्षण {0} के ऊपर के असली तारे, अपनी असली गति से चलते हुए। || ଏହି ମୁହୂର୍ତ୍ତରେ {0} ଉପରର ପ୍ରକୃତ ତାରା, ନିଜ ପ୍ରକୃତ ଗତିରେ।
skyNow0 || Real stars at this moment, moving at their true speed. || इस क्षण के असली तारे, अपनी असली गति से चलते हुए। || ଏହି ମୁହୂର୍ତ୍ତର ପ୍ରକୃତ ତାରା, ନିଜ ପ୍ରକୃତ ଗତିରେ।
dl || Download the Android app || Android ऐप डाउनलोड करें || Android ଆପ୍ ଡାଉନଲୋଡ୍ କରନ୍ତୁ
dlS || Free, about 6 MB. Works without internet. || मुफ़्त, लगभग 6 MB। बिना इंटरनेट चलता है। || ମାଗଣା, ପ୍ରାୟ 6 MB। ଇଣ୍ଟରନେଟ ବିନା ଚାଲେ।
getApp || Get the app || ऐप पाएँ || ଆପ୍ ପାଆନ୍ତୁ
dl1 || Tap the download button and wait for it to finish. || डाउनलोड बटन दबाएँ और पूरा होने दें। || ଡାଉନଲୋଡ୍ ବଟନ୍ ଦବାନ୍ତୁ ଓ ଶେଷ ହେବାକୁ ଦିଅନ୍ତୁ।
dl2 || Open the downloaded file. Android may ask you to allow installs from your browser. || डाउनलोड हुई फ़ाइल खोलें। Android ब्राउज़र से इंस्टॉल की अनुमति माँग सकता है। || ଡାଉନଲୋଡ୍ ହୋଇଥିବା ଫାଇଲ୍ ଖୋଲନ୍ତୁ। Android ବ୍ରାଉଜରରୁ ଇନଷ୍ଟଲ୍ ପାଇଁ ଅନୁମତି ମାଗିପାରେ।
dl3 || Tap Install. Charts saved on this website stay here, so enter them again in the app. || इंस्टॉल दबाएँ। इस वेबसाइट पर सहेजी कुंडलियाँ यहीं रहती हैं, इसलिए ऐप में उन्हें फिर से भरें। || ଇନଷ୍ଟଲ୍ ଦବାନ୍ତୁ। ଏହି ୱେବସାଇଟରେ ସାଇତା କୁଣ୍ଡଳୀ ଏଠାରେ ରହେ, ତେଣୁ ଆପରେ ପୁଣି ଭରନ୍ତୁ।
dl4 || The app is not from the Play Store, so Android may show a warning. It needs Android 7 or newer. There is no iPhone app; on an iPhone, use this website. || यह ऐप Play Store से नहीं है, इसलिए Android चेतावनी दिखा सकता है। Android 7 या नया चाहिए। iPhone का ऐप नहीं है; iPhone पर यह वेबसाइट इस्तेमाल करें। || ଏହି ଆପ୍ Play Storeରୁ ନୁହେଁ, ତେଣୁ Android ସତର୍କତା ଦେଖାଇପାରେ। Android 7 ବା ନୂଆ ଦରକାର। iPhone ଆପ୍ ନାହିଁ; iPhoneରେ ଏହି ୱେବସାଇଟ୍ ବ୍ୟବହାର କରନ୍ତୁ।
change || Change || बदलें || ବଦଳାନ୍ତୁ
close || Close || बंद करें || ବନ୍ଦ କରନ୍ତୁ
size || Text size || अक्षर का आकार || ଅକ୍ଷର ଆକାର
s0 || Normal || सामान्य || ସାଧାରଣ
s1 || Large || बड़ा || ବଡ଼
s2 || Largest || सबसे बड़ा || ସବୁଠାରୁ ବଡ଼
and || and || और || ଓ
lang || Language || भाषा || ଭାଷା
dTitle || Before you begin || शुरू करने से पहले || ଆରମ୍ଭ କରିବା ଆଗରୁ
d1 || This app was made completely using AI, with astrology information found on the internet. || यह ऐप पूरी तरह AI से और इंटरनेट पर मिली ज्योतिष की जानकारी से बनाया गया है। || ଏହି ଆପ୍ ସମ୍ପୂର୍ଣ୍ଣ ଭାବେ AI ଦ୍ୱାରା ଓ ଇଣ୍ଟରନେଟରୁ ମିଳିଥିବା ଜ୍ୟୋତିଷ ତଥ୍ୟରୁ ତିଆରି ହୋଇଛି।
d2 || It is not based on any scientific fact or evidence. || यह किसी वैज्ञानिक तथ्य या प्रमाण पर आधारित नहीं है। || ଏହା କୌଣସି ବୈଜ୍ଞାନିକ ତଥ୍ୟ ବା ପ୍ରମାଣ ଉପରେ ଆଧାରିତ ନୁହେଁ।
d3 || Please treat it only as something for leisure and fun. Do not use it to decide about health, money, marriage or anything important. || इसे केवल मनोरंजन और फ़ुर्सत की चीज़ समझें। सेहत, पैसा, विवाह या किसी ज़रूरी बात का निर्णय इससे न लें। || ଏହାକୁ କେବଳ ମନୋରଞ୍ଜନ ଓ ଅବସର ସମୟର ଜିନିଷ ବୋଲି ଭାବନ୍ତୁ। ସ୍ୱାସ୍ଥ୍ୟ, ଟଙ୍କା, ବିବାହ ବା କୌଣସି ଜରୁରୀ ନିଷ୍ପତ୍ତି ଏଥିରୁ ନିଅନ୍ତୁ ନାହିଁ।
dOk || I understand || ठीक है, समझ लिया || ମୁଁ ବୁଝିଲି
fTitle || Did you know? || क्या आप जानते हैं? || ଆପଣ ଜାଣନ୍ତି କି?
f1 || Great Brahmarshis such as Vasishtha lived in the time of Shri Ram. The coronation was set for the auspicious Pushya star, and Vasishtha himself guided the preparations. || श्री राम के समय में वशिष्ठ जैसे महान ब्रह्मर्षि थे। राज्याभिषेक के लिए शुभ पुष्य नक्षत्र चुना गया था, और तैयारियाँ स्वयं वशिष्ठ जी ने कराईं। || ଶ୍ରୀରାମଙ୍କ ସମୟରେ ବଶିଷ୍ଠଙ୍କ ଭଳି ମହାନ ବ୍ରହ୍ମର୍ଷି ଥିଲେ। ରାଜ୍ୟାଭିଷେକ ପାଇଁ ଶୁଭ ପୁଷ୍ୟା ନକ୍ଷତ୍ର ବଛାଯାଇଥିଲା, ଓ ସ୍ୱୟଂ ବଶିଷ୍ଠ ପ୍ରସ୍ତୁତି କରାଇଥିଲେ।
f2 || Yet it seems even they did not notice what was coming: 14 years of forest life and struggle, beginning that very day. || फिर भी लगता है कि वे भी नहीं देख पाए कि आगे क्या है: उसी दिन से 14 वर्ष का वनवास और संघर्ष। || ତଥାପି ଲାଗେ, ଆଗକୁ କ'ଣ ଅଛି ସେମାନେ ମଧ୍ୟ ଜାଣିପାରି ନଥିଲେ: ସେହି ଦିନରୁ 14 ବର୍ଷର ବନବାସ ଓ ସଂଘର୍ଷ।
f3 || So read your chart with a light heart. || इसलिए अपनी कुंडली हल्के मन से पढ़ें। || ତେଣୁ ନିଜ କୁଣ୍ଡଳୀ ହାଲୁକା ମନରେ ପଢ଼ନ୍ତୁ।
start || Start || शुरू करें || ଆରମ୍ଭ କରନ୍ତୁ
app || Janma Patrika || जन्म पत्रिका || ଜନ୍ମ ପତ୍ରିକା
fIntro || Enter your birth details to read about your health, money, marriage, work and family. || सेहत, पैसा, विवाह, काम और परिवार के बारे में पढ़ने के लिए अपना जन्म विवरण भरें। || ସ୍ୱାସ୍ଥ୍ୟ, ଟଙ୍କା, ବିବାହ, କାମ ଓ ପରିବାର ବିଷୟରେ ପଢ଼ିବା ପାଇଁ ଜନ୍ମ ବିବରଣୀ ଦିଅନ୍ତୁ।
fG || Groom's birth details || वर का जन्म विवरण || ବରଙ୍କ ଜନ୍ମ ବିବରଣୀ
fB || Bride's birth details || वधू का जन्म विवरण || କନ୍ୟାଙ୍କ ଜନ୍ମ ବିବରଣୀ
saved || Open a saved chart || सहेजी हुई कुंडली खोलें || ସାଇତା କୁଣ୍ଡଳୀ ଖୋଲନ୍ତୁ
remove || Remove || हटाएँ || ହଟାନ୍ତୁ
newC || New chart || नई कुंडली || ନୂଆ କୁଣ୍ଡଳୀ
dob || Date of birth || जन्म तिथि || ଜନ୍ମ ତାରିଖ
day || Day || दिन || ଦିନ
month || Month || महीना || ମାସ
year || Year || साल || ବର୍ଷ
pob || Place of birth || जन्म स्थान || ଜନ୍ମ ସ୍ଥାନ
town || Town or city || शहर या क़स्बा || ସହର ବା ଗାଁ
noTown || No match. Try the nearest town; a few kilometres change almost nothing. || नहीं मिला। पास का शहर लिखें; कुछ किलोमीटर से लगभग कोई फ़र्क नहीं पड़ता। || ମିଳିଲା ନାହିଁ। ପାଖ ସହର ଲେଖନ୍ତୁ; କିଛି କିଲୋମିଟରରେ ପ୍ରାୟ କିଛି ଫରକ ପଡ଼େ ନାହିଁ।
loadT || Looking through more towns… || और शहरों में खोज रहे हैं… || ଅଧିକ ସହରରେ ଖୋଜୁଛି…
moreT || More places match. Type more letters, or add a comma and the country or state. || और भी जगहें मिलती हैं। कुछ और अक्षर लिखें, या अल्पविराम लगाकर देश या राज्य लिखें। || ଆହୁରି ସ୍ଥାନ ମିଳୁଛି। ଆଉ କିଛି ଅକ୍ଷର ଲେଖନ୍ତୁ, କିମ୍ବା କମା ଦେଇ ଦେଶ ବା ରାଜ୍ୟ ଲେଖନ୍ତୁ।
nearT || near {0} || {0} के पास || {0} ପାଖରେ
rough || Rough guide only. The birth time can change these. || यह केवल मोटा अंदाज़ा है। जन्म समय से ये बदल सकते हैं। || ଏହା କେବଳ ମୋଟାମୋଟି ଅନୁମାନ। ଜନ୍ମ ସମୟ ଅନୁସାରେ ଏଗୁଡ଼ିକ ବଦଳିପାରେ।
dayDiv || The day in parts || दिन के हिस्से || ଦିନର ଭାଗ
daySk || See which part holds your birth time || देखें कि आपका जन्म समय किस हिस्से में है || ଆପଣଙ୍କ ଜନ୍ମ ସମୟ କେଉଁ ଭାଗରେ ଅଛି ଦେଖନ୍ତୁ
daySu || See how the birth time would change the answers || देखें कि जन्म समय से उत्तर कैसे बदलेंगे || ଜନ୍ମ ସମୟରେ ଉତ୍ତର କିପରି ବଦଳିବ ଦେଖନ୍ତୁ
dayK || The sign rising in the east, the Lagna, changes about every two hours. Each part of the day gives a different chart. Yours is marked. || पूर्व में उगती राशि, यानी लग्न, लगभग हर दो घंटे में बदलती है। दिन का हर हिस्सा अलग कुंडली देता है। आपका हिस्सा चिह्नित है। || ପୂର୍ବରେ ଉଦୟ ହେଉଥିବା ରାଶି, ଅର୍ଥାତ୍ ଲଗ୍ନ, ପ୍ରାୟ ପ୍ରତି ଦୁଇ ଘଣ୍ଟାରେ ବଦଳେ। ଦିନର ପ୍ରତ୍ୟେକ ଭାଗ ଅଲଗା କୁଣ୍ଡଳୀ ଦିଏ। ଆପଣଙ୍କ ଭାଗ ଚିହ୍ନିତ ହୋଇଛି।
dayU || The sign rising in the east, the Lagna, changes about every two hours. Your birth time is not known, so any of these could be yours. If someone remembers roughly when, look at that part. || पूर्व में उगती राशि, यानी लग्न, लगभग हर दो घंटे में बदलती है। जन्म समय पता नहीं है, इसलिए इनमें से कोई भी आपका हो सकता है। किसी को मोटा समय याद हो तो वह हिस्सा देखें। || ପୂର୍ବରେ ଉଦୟ ହେଉଥିବା ରାଶି, ଅର୍ଥାତ୍ ଲଗ୍ନ, ପ୍ରାୟ ପ୍ରତି ଦୁଇ ଘଣ୍ଟାରେ ବଦଳେ। ଜନ୍ମ ସମୟ ଜଣା ନାହିଁ, ତେଣୁ ଏଥିରୁ ଯେକୌଣସିଟି ଆପଣଙ୍କର ହୋଇପାରେ। କାହାର ମୋଟାମୋଟି ସମୟ ମନେ ଥିଲେ ସେହି ଭାଗ ଦେଖନ୍ତୁ।
rising || {0} rising || लग्न {0} || ଲଗ୍ନ {0}
yourT || Your time || आपका समय || ଆପଣଙ୍କ ସମୟ
moonD || The Moon that day || उस दिन का चंद्र || ସେହି ଦିନର ଚନ୍ଦ୍ର
moonIn || Moon in {0} || चंद्र राशि {0} || ଚନ୍ଦ୍ର ରାଶି {0}
dayN || * Except for your own part, each is worked out for its middle. Near an edge, a few minutes can change the result. || * आपके अपने हिस्से को छोड़कर हर हिस्सा उसके बीच के समय से निकाला गया है। किनारे के पास कुछ मिनट से नतीजा बदल सकता है। || * ଆପଣଙ୍କ ନିଜ ଭାଗ ଛଡ଼ା ପ୍ରତ୍ୟେକ ଭାଗ ତାହାର ମଝି ସମୟରୁ ଗଣାଯାଇଛି। ଧାର ପାଖରେ କିଛି ମିନିଟ୍‌ରେ ଫଳ ବଦଳିପାରେ।
sameI || Same moment in India || भारत में वही क्षण || ଭାରତରେ ସେହି ମୁହୂର୍ତ୍ତ
skyT || The sky at your birth || आपके जन्म का आकाश || ଆପଣଙ୍କ ଜନ୍ମର ଆକାଶ
skyS || Looking south from {0}, at that exact moment. || ठीक उसी क्षण, {0} से दक्षिण की ओर देखते हुए। || ଠିକ୍ ସେହି ମୁହୂର୍ତ୍ତରେ, {0}ରୁ ଦକ୍ଷିଣ ଦିଗକୁ ଚାହିଁଲେ।
skyN || Looking north from {0}, at that exact moment. || ठीक उसी क्षण, {0} से उत्तर की ओर देखते हुए। || ଠିକ୍ ସେହି ମୁହୂର୍ତ୍ତରେ, {0}ରୁ ଉତ୍ତର ଦିଗକୁ ଚାହିଁଲେ।
skyB || Below the horizon: {0}. || क्षितिज के नीचे: {0}। || ଦିଗବଳୟ ତଳେ: {0}।
skyR || Sun, Moon and planets are placed from their real positions. The background stars are only decoration. Rahu and Ketu are points, not bodies, so they are not drawn. || सूर्य, चंद्र और ग्रह अपनी असली जगह पर बनाए गए हैं। पीछे के तारे केवल सजावट हैं। राहु और केतु पिंड नहीं, बिंदु हैं, इसलिए नहीं बनाए गए। || ସୂର୍ଯ୍ୟ, ଚନ୍ଦ୍ର ଓ ଗ୍ରହମାନେ ନିଜ ପ୍ରକୃତ ସ୍ଥାନରେ ଅଙ୍କା ଯାଇଛନ୍ତି। ପଛର ତାରା କେବଳ ସାଜସଜ୍ଜା। ରାହୁ ଓ କେତୁ ପିଣ୍ଡ ନୁହଁନ୍ତି, ବିନ୍ଦୁ, ତେଣୁ ଅଙ୍କା ଯାଇନାହାନ୍ତି।
east || East || पूर्व || ପୂର୍ବ
west || West || पश्चिम || ପଶ୍ଚିମ
north || North || उत्तर || ଉତ୍ତର
south || South || दक्षिण || ଦକ୍ଷିଣ
askP || Switch the chart? || कुंडली बदलें? || କୁଣ୍ଡଳୀ ବଦଳାଇବେ?
askP2 || The birth star, life periods and better times will change. || जन्म नक्षत्र, दशाएँ और बेहतर समय बदल जाएँगे। || ଜନ୍ମ ନକ୍ଷତ୍ର, ଦଶା ଓ ଭଲ ସମୟ ବଦଳିଯିବ।
askP3 || The matching score and dates can change. || मिलान के अंक और तारीख़ें बदल सकती हैं। || ମିଳାଣ ଅଙ୍କ ଓ ତାରିଖ ବଦଳିପାରେ।
askO || Open this chart? || यह कुंडली खोलें? || ଏହି କୁଣ୍ଡଳୀ ଖୋଲିବେ?
askD || Remove this chart? || यह कुंडली हटाएँ? || ଏହି କୁଣ୍ଡଳୀ ହଟାଇବେ?
askD2 || You would have to enter it again. || इसे फिर से भरना पड़ेगा। || ଏହାକୁ ପୁଣି ଭରିବାକୁ ପଡ଼ିବ।
switch || Yes, switch || हाँ, बदलें || ହଁ, ବଦଳାନ୍ତୁ
open || Yes, open || हाँ, खोलें || ହଁ, ଖୋଲନ୍ତୁ
keep || No, go back || नहीं, रहने दें || ନାହିଁ, ଥାଉ
useLL || Enter latitude and longitude instead || इसके बदले अक्षांश और देशांतर भरें || ଏହା ବଦଳରେ ଅକ୍ଷାଂଶ ଓ ଦ୍ରାଘିମା ଦିଅନ୍ତୁ
useTown || Search for a town instead || इसके बदले शहर खोजें || ଏହା ବଦଳରେ ସହର ଖୋଜନ୍ତୁ
lat || Latitude, 21.21 || अक्षांश, 21.21 || ଅକ୍ଷାଂଶ, 21.21
lon || Longitude, 86.12 || देशांतर, 86.12 || ଦ୍ରାଘିମା, 86.12
tob || Time of birth || जन्म समय || ଜନ୍ମ ସମୟ
zIn || Enter the time the clock showed in India (IST). || वही समय भरें जो भारत की घड़ी में था (भारतीय समय)। || ଭାରତର ଘଣ୍ଟାରେ ଯେଉଁ ସମୟ ଥିଲା, ତାହା ଦିଅନ୍ତୁ (ଭାରତୀୟ ସମୟ)।
zAt || Enter the time the clock showed in {0}. Do not convert it to Indian time. || वही समय भरें जो वहाँ की घड़ी में था: {0}। उसे भारतीय समय में न बदलें। || ସେଠାକାର ଘଣ୍ଟାରେ ଯେଉଁ ସମୟ ଥିଲା, ତାହା ଦିଅନ୍ତୁ: {0}। ଏହାକୁ ଭାରତୀୟ ସମୟକୁ ବଦଳାନ୍ତୁ ନାହିଁ।
zOff || On that date the clock there was {0}. Daylight saving is already counted. || उस तारीख़ को वहाँ की घड़ी {0} पर थी। गर्मियों में घड़ी आगे करने का हिसाब इसमें शामिल है। || ସେହି ତାରିଖରେ ସେଠାକାର ଘଣ୍ଟା {0} ଥିଲା। ଖରାଦିନେ ଘଣ୍ଟା ଆଗକୁ କରିବାର ହିସାବ ଏଥିରେ ଅଛି।
nTwice || * Clocks were set back that night, so this time came twice. The first one is used. || * उस रात घड़ियाँ पीछे की गई थीं, इसलिए यह समय दो बार आया। पहला लिया गया है। || * ସେହି ରାତିରେ ଘଣ୍ଟା ପଛକୁ କରାଯାଇଥିଲା, ତେଣୁ ଏହି ସମୟ ଦୁଇଥର ଆସିଥିଲା। ପ୍ରଥମଟି ନିଆଯାଇଛି।
nGap || * Clocks were moved forward then, so this time did not exist there. Please check the birth time. || * तब घड़ियाँ आगे की गई थीं, इसलिए वहाँ यह समय आया ही नहीं। जन्म समय जाँच लें। || * ସେତେବେଳେ ଘଣ୍ଟା ଆଗକୁ କରାଯାଇଥିଲା, ତେଣୁ ସେଠାରେ ଏହି ସମୟ ଆସିନଥିଲା। ଜନ୍ମ ସମୟ ଯାଞ୍ଚ କରନ୍ତୁ।
nOldZ || * Clock records before 1970 are less certain in some countries. If the real clock differed, the Lagna and houses may change. || * कुछ देशों में 1970 से पहले के घड़ी के रिकॉर्ड पूरी तरह पक्के नहीं हैं। असली घड़ी अलग रही हो तो लग्न और भाव बदल सकते हैं। || * କିଛି ଦେଶରେ 1970 ପୂର୍ବର ଘଣ୍ଟା ରେକର୍ଡ ପୂରା ନିଶ୍ଚିତ ନୁହେଁ। ପ୍ରକୃତ ଘଣ୍ଟା ଅଲଗା ଥିଲେ ଲଗ୍ନ ଓ ଭାବ ବଦଳିପାରେ।
nPolar || * This birthplace is near the North or South Pole. The old rules were not written for such places, so the Lagna and houses are less certain. || * यह जन्म स्थान ध्रुव के पास है। पुराने नियम ऐसी जगहों के लिए नहीं बने थे, इसलिए लग्न और भाव कम पक्के हैं। || * ଏହି ଜନ୍ମ ସ୍ଥାନ ମେରୁ ପାଖରେ। ପୁରୁଣା ନିୟମ ଏପରି ସ୍ଥାନ ପାଇଁ ଲେଖାଯାଇନଥିଲା, ତେଣୁ ଲଗ୍ନ ଓ ଭାବ କମ୍ ନିଶ୍ଚିତ।
hour || Hour || घंटा || ଘଣ୍ଟା
min || Min || मिनट || ମିନିଟ୍
sec || Sec || सेकंड || ସେକେଣ୍ଡ
tHint || Seconds are optional. Midnight is 12 am and noon is 12 pm. || सेकंड ज़रूरी नहीं। रात 12 से दिन 12 के पहले तक "रात-सुबह (AM)" चुनें, दिन 12 से रात 12 के पहले तक "दिन-शाम (PM)"। || ସେକେଣ୍ଡ ଜରୁରୀ ନୁହେଁ। ରାତି 12ରୁ ଦିନ 12 ପୂର୍ବ ପର୍ଯ୍ୟନ୍ତ "ରାତି-ସକାଳ (AM)" ବାଛନ୍ତୁ, ଦିନ 12ରୁ ରାତି 12 ପୂର୍ବ ପର୍ଯ୍ୟନ୍ତ "ଦିନ-ସନ୍ଧ୍ୟା (PM)"।
noTime || I don't know the time || मुझे समय नहीं पता || ମୋତେ ସମୟ ଜଣା ନାହିଁ
make || Make my chart || मेरी कुंडली बनाएँ || ମୋ କୁଣ୍ଡଳୀ ତିଆରି କରନ୍ତୁ
addP || Add this person || यह व्यक्ति जोड़ें || ଏହି ବ୍ୟକ୍ତିଙ୍କୁ ଯୋଡ଼ନ୍ତୁ
offline || Your details stay in this browser and are not sent anywhere. || आपका विवरण इसी ब्राउज़र में रहता है और कहीं भेजा नहीं जाता। || ଆପଣଙ୍କ ବିବରଣୀ ଏହି ବ୍ରାଉଜରରେ ହିଁ ରହେ ଓ କେଉଁଠାକୁ ପଠାଯାଏ ନାହିଁ।
eDate || Check the date of birth. Enter a real date from 1900 onwards, with a four-digit year. || जन्म तिथि जाँचें। 1900 के बाद की सही तारीख़, चार अंकों के साल के साथ भरें। || ଜନ୍ମ ତାରିଖ ଯାଞ୍ଚ କରନ୍ତୁ। 1900 ପରର ଠିକ୍ ତାରିଖ, ଚାରି ଅଙ୍କର ବର୍ଷ ସହ ଦିଅନ୍ତୁ।
eLL || Enter latitude and longitude as numbers, for example 21.21 and 86.12. Use a minus sign for south and west. || अक्षांश और देशांतर अंकों में भरें, जैसे 21.21 और 86.12। दक्षिण और पश्चिम के लिए ऋण चिह्न (-) लगाएँ। || ଅକ୍ଷାଂଶ ଓ ଦ୍ରାଘିମା ଅଙ୍କରେ ଦିଅନ୍ତୁ, ଯେପରି 21.21 ଓ 86.12। ଦକ୍ଷିଣ ଓ ପଶ୍ଚିମ ପାଇଁ ବିଯୁକ୍ତ ଚିହ୍ନ (-) ଦିଅନ୍ତୁ।
ePlace || Choose the birthplace from the list that appears as you type. || लिखते समय जो सूची आए, उसमें से जन्म स्थान चुनें। || ଲେଖିବା ବେଳେ ଆସୁଥିବା ତାଲିକାରୁ ଜନ୍ମ ସ୍ଥାନ ବାଛନ୍ତୁ।
eTime || Enter the hour from 1 to 12 and the minutes from 0 to 59, or tick "I don't know the time". || घंटा 1 से 12 और मिनट 0 से 59 भरें, या "मुझे समय नहीं पता" चुनें। || ଘଣ୍ଟା 1ରୁ 12 ଓ ମିନିଟ୍ 0ରୁ 59 ଦିଅନ୍ତୁ, କିମ୍ବା "ମୋତେ ସମୟ ଜଣା ନାହିଁ" ବାଛନ୍ତୁ।
eFut || That birth time is in the future. Check the date and time. || यह समय अभी आया नहीं है। तारीख़ और समय जाँचें। || ଏହି ସମୟ ଏପର୍ଯ୍ୟନ୍ତ ଆସିନାହିଁ। ତାରିଖ ଓ ସମୟ ଯାଞ୍ଚ କରନ୍ତୁ।
unkT || time not known || समय पता नहीं || ସମୟ ଜଣା ନାହିଁ
before || Before {0} || {0} से पहले || {0} ପୂର୍ବରୁ
after || After {0} || {0} के बाद || {0} ପରେ
to || {0} to {1} || {0} से {1} || {0}ରୁ {1}
split || The Moon changed its star or its sign on this date. Which part of the day was the birth in? A guess is fine. || इस तारीख़ को चंद्र ने नक्षत्र या राशि बदली थी। जन्म दिन के किस हिस्से में हुआ? अंदाज़ा भी चलेगा। || ଏହି ତାରିଖରେ ଚନ୍ଦ୍ର ନକ୍ଷତ୍ର ବା ରାଶି ବଦଳାଇଥିଲେ। ଜନ୍ମ ଦିନର କେଉଁ ସମୟରେ ହୋଇଥିଲା? ଅନୁମାନ ମଧ୍ୟ ଚଳିବ।
splitN || Chosen: {0} star, Moon in {1}. || चुना हुआ: नक्षत्र {0}, चंद्र राशि {1}। || ବଛା ହୋଇଛି: ନକ୍ଷତ୍ର {0}, ଚନ୍ଦ୍ର ରାଶି {1}।
splitS || Every planet stayed in the same sign all day, so the chart looks the same for each choice. Your birth star, life periods and better times do change. || उस पूरे दिन हर ग्रह उसी राशि में रहा, इसलिए हर विकल्प में कुंडली एक जैसी दिखती है। जन्म नक्षत्र, दशा और बेहतर समय बदलते हैं। || ସେହି ଦିନ ସାରା ପ୍ରତ୍ୟେକ ଗ୍ରହ ସେହି ରାଶିରେ ଥିଲେ, ତେଣୁ ପ୍ରତ୍ୟେକ ବିକଳ୍ପରେ କୁଣ୍ଡଳୀ ସମାନ ଦେଖାଯାଏ। ଜନ୍ମ ନକ୍ଷତ୍ର, ଦଶା ଓ ଭଲ ସମୟ ବଦଳେ।
moRef || Houses are counted from the Moon here because the birth time is not known, so its own house says nothing special. Its sign and star matter more. || जन्म समय पता न होने से यहाँ भाव चंद्र से गिने गए हैं, इसलिए चंद्र का अपना भाव कुछ ख़ास नहीं बताता। उसकी राशि और नक्षत्र ज़्यादा मायने रखते हैं। || ଜନ୍ମ ସମୟ ଜଣା ନ ଥିବାରୁ ଏଠାରେ ଭାବ ଚନ୍ଦ୍ରଙ୍କଠାରୁ ଗଣାଯାଇଛି, ତେଣୁ ଚନ୍ଦ୍ରଙ୍କ ନିଜ ଭାବ କିଛି ବିଶେଷ କୁହେ ନାହିଁ। ତାଙ୍କ ରାଶି ଓ ନକ୍ଷତ୍ର ଅଧିକ ମହତ୍ତ୍ୱପୂର୍ଣ୍ଣ।
from18 || These periods are counted from age 18. || ये समय 18 साल की उम्र से गिने गए हैं। || ଏହି ସମୟ 18 ବର୍ଷ ବୟସରୁ ଗଣାଯାଇଛି।
dEnd || The 120-year cycle of life periods is complete for this birth date. || इस जन्म तारीख़ के लिए दशाओं का 120 साल का चक्र पूरा हो चुका है। || ଏହି ଜନ୍ମ ତାରିଖ ପାଇଁ ଦଶାର 120 ବର୍ଷର ଚକ୍ର ସମ୍ପୂର୍ଣ୍ଣ ହୋଇସାରିଛି।
bd || Birth details || जन्म विवरण || ଜନ୍ମ ବିବରଣୀ
bRashi || Moon sign (rashi) || राशि || ରାଶି
bRashiL || Ruler of the Moon sign || राशि स्वामी || ରାଶି ଅଧିପତି
bNakL || Ruler of the birth star || नक्षत्र स्वामी || ନକ୍ଷତ୍ର ଅଧିପତି
bLagL || Ruler of the Lagna || लग्न स्वामी || ଲଗ୍ନ ଅଧିପତି
bName || First letters for a name || नाम के पहले अक्षर || ନାମର ପ୍ରଥମ ଅକ୍ଷର
bGana || Gana || गण || ଗଣ
bYoni || Yoni || योनि || ଯୋନି
bNadi || Nadi || नाड़ी || ନାଡ଼ୀ
ganas || Deva, Manushya, Rakshasa || देव, मनुष्य, राक्षस || ଦେବ, ମନୁଷ୍ୟ, ରାକ୍ଷସ
nadis || Adi, Madhya, Antya || आदि, मध्य, अंत्य || ଆଦ୍ୟ, ମଧ୍ୟ, ଅନ୍ତ୍ୟ
yonis || Horse, Elephant, Sheep, Serpent, Dog, Cat, Rat, Cow, Buffalo, Tiger, Deer, Monkey, Mongoose, Lion || अश्व, गज, मेष, सर्प, श्वान, मार्जार, मूषक, गौ, महिष, व्याघ्र, मृग, वानर, नकुल, सिंह || ଅଶ୍ୱ, ଗଜ, ମେଷ, ସର୍ପ, ଶ୍ୱାନ, ମାର୍ଜାର, ମୂଷିକ, ଗୋ, ମହିଷ, ବ୍ୟାଘ୍ର, ମୃଗ, ବାନର, ନକୁଳ, ସିଂହ
letters || Chu Che Cho La|Li Lu Le Lo|A I U E|O Va Vi Vu|Ve Vo Ka Ki|Ku Gha Nga Chha|Ke Ko Ha Hi|Hu He Ho Da|Di Du De Do|Ma Mi Mu Me|Mo Ta Ti Tu|Te To Pa Pi|Pu Sha Na Tha|Pe Po Ra Ri|Ru Re Ro Ta|Ti Tu Te To|Na Ni Nu Ne|No Ya Yi Yu|Ye Yo Bha Bhi|Bhu Dha Pha Dha|Bhe Bho Ja Ji|Khi Khu Khe Kho|Ga Gi Gu Ge|Go Sa Si Su|Se So Da Di|Du Tha Jha Nya|De Do Cha Chi || चु चे चो ला|ली लू ले लो|अ ई उ ए|ओ वा वी वु|वे वो का की|कु घ ङ छ|के को हा ही|हु हे हो डा|डी डू डे डो|मा मी मू मे|मो टा टी टू|टे टो पा पी|पु ष ण ठ|पे पो रा री|रू रे रो ता|ती तू ते तो|ना नी नू ने|नो या यी यू|ये यो भा भी|भू धा फा ढा|भे भो जा जी|खी खू खे खो|गा गी गु गे|गो सा सी सू|से सो दा दी|दू थ झ ञ|दे दो चा ची || ଚୁ ଚେ ଚୋ ଲା|ଲୀ ଲୂ ଲେ ଲୋ|ଅ ଈ ଉ ଏ|ଓ ବା ବୀ ବୁ|ବେ ବୋ କା କୀ|କୁ ଘ ଙ ଛ|କେ କୋ ହା ହୀ|ହୁ ହେ ହୋ ଡା|ଡୀ ଡୂ ଡେ ଡୋ|ମା ମୀ ମୂ ମେ|ମୋ ଟା ଟୀ ଟୂ|ଟେ ଟୋ ପା ପୀ|ପୁ ଷ ଣ ଠ|ପେ ପୋ ରା ରୀ|ରୂ ରେ ରୋ ତା|ତୀ ତୂ ତେ ତୋ|ନା ନୀ ନୂ ନେ|ନୋ ଯା ଯୀ ଯୂ|ଯେ ଯୋ ଭା ଭୀ|ଭୂ ଧା ଫା ଢା|ଭେ ଭୋ ଜା ଜୀ|ଖୀ ଖୂ ଖେ ଖୋ|ଗା ଗୀ ଗୁ ଗେ|ଗୋ ସା ସୀ ସୂ|ସେ ସୋ ଦା ଦୀ|ଦୂ ଥ ଝ ଞ|ଦେ ଦୋ ଚା ଚୀ
nName || * From later tradition. Letters differ a little between regions, so your family priest may use others. || * यह बाद की परंपरा से है। अक्षर अलग-अलग क्षेत्रों में थोड़े बदलते हैं, इसलिए आपके पंडित दूसरे अक्षर ले सकते हैं। || * ଏହା ପରବର୍ତ୍ତୀ ପରମ୍ପରାରୁ। ଅକ୍ଷର ଅଞ୍ଚଳ ଅନୁସାରେ ଟିକେ ବଦଳେ, ତେଣୁ ଆପଣଙ୍କ ପଣ୍ଡିତ ଅନ୍ୟ ଅକ୍ଷର ନେଇପାରନ୍ତି।
nName4 || * From later tradition, and letters differ between regions. The birth time decides which one of the four is yours. || * यह बाद की परंपरा से है और अक्षर क्षेत्र के अनुसार बदलते हैं। चार में से आपका अक्षर जन्म समय से तय होता है। || * ଏହା ପରବର୍ତ୍ତୀ ପରମ୍ପରାରୁ ଓ ଅକ୍ଷର ଅଞ୍ଚଳ ଅନୁସାରେ ବଦଳେ। ଚାରୋଟିରୁ କେଉଁଟି ଆପଣଙ୍କର, ତାହା ଜନ୍ମ ସମୟରୁ ସ୍ଥିର ହୁଏ।
varaN || Counted from sunrise, so a birth before sunrise belongs to the day before. || वार सूर्योदय से गिना जाता है, इसलिए सूर्योदय से पहले का जन्म पिछले वार में आता है। || ବାର ସୂର୍ଯ୍ୟୋଦୟରୁ ଗଣାଯାଏ, ତେଣୁ ସୂର୍ଯ୍ୟୋଦୟ ପୂର୍ବର ଜନ୍ମ ପୂର୍ବ ଦିନର ବାରରେ ପଡ଼େ।
dayP || Panchang of the day || दिन का पंचांग || ଦିନର ପଞ୍ଜିକା
dayFor || {0}, with times for {1}. || {0}, समय {1} के लिए। || {0}, ସମୟ {1} ପାଇଁ।
sunR || Sunrise || सूर्योदय || ସୂର୍ଯ୍ୟୋଦୟ
sunS || Sunset || सूर्यास्त || ସୂର୍ଯ୍ୟାସ୍ତ
rahu || Rahu Kaal || राहु काल || ରାହୁ କାଳ
nRahu || * Rahu Kaal is a later custom: many people do not begin new work in it. If you live in another town, these times differ by some minutes or more. || * राहु काल बाद की परंपरा है: कई लोग इसमें नया काम शुरू नहीं करते। आप दूसरे शहर में रहते हैं तो ये समय कुछ मिनट या ज़्यादा अलग होंगे। || * ରାହୁ କାଳ ପରବର୍ତ୍ତୀ ପରମ୍ପରା: ଅନେକ ଲୋକ ଏଥିରେ ନୂଆ କାମ ଆରମ୍ଭ କରନ୍ତି ନାହିଁ। ଆପଣ ଅନ୍ୟ ସହରରେ ରହୁଥିଲେ ଏହି ସମୟ କିଛି ମିନିଟ୍ ବା ଅଧିକ ଅଲଗା ହେବ।
house || {0o} house || भाव {0} || ଭାବ {0}
fromL || From {0}, which rules this house and sits in your {1o}. || {0} से, जो इस भाव का स्वामी है और भाव {1} में बैठा है। || {0}ଙ୍କଠାରୁ, ଯିଏ ଏହି ଭାବର ଅଧିପତି ଓ ଭାବ {1}ରେ ଅଛନ୍ତି।
lv0 || It is weak in your chart, so good results come in smaller measure. || यह कुंडली में कमज़ोर है, इसलिए अच्छा फल कम मिलता है। || ଏହା କୁଣ୍ଡଳୀରେ ଦୁର୍ବଳ, ତେଣୁ ଭଲ ଫଳ କମ୍ ମିଳେ।
lv1 || It has average strength, so expect about half the effect. || इसका बल सामान्य है, इसलिए लगभग आधा फल समझें। || ଏହାର ବଳ ମଧ୍ୟମ, ତେଣୁ ପ୍ରାୟ ଅଧା ଫଳ ଭାବନ୍ତୁ।
lv2 || It is strong in your chart, so expect the full effect. || यह कुंडली में मज़बूत है, इसलिए पूरा फल समझें। || ଏହା କୁଣ୍ଡଳୀରେ ମଜବୁତ, ତେଣୁ ପୂରା ଫଳ ଭାବନ୍ତୁ।
fromP || From {0}, which sits here. || {0} से, जो यहाँ बैठा है। || {0}ଙ୍କଠାରୁ, ଯିଏ ଏଠାରେ ଅଛନ୍ତି।
lookG || {0} looks at this house and supports it. || {0} की दृष्टि इस भाव को सहारा देती है। || {0}ଙ୍କ ଦୃଷ୍ଟି ଏହି ଭାବକୁ ସାହାଯ୍ୟ କରେ।
lookB || {0} looks at this house and harms it. || {0} की दृष्टि इस भाव को हानि पहुँचाती है। || {0}ଙ୍କ ଦୃଷ୍ଟି ଏହି ଭାବକୁ କ୍ଷତି କରେ।
saOwn || Equal to a ruler, and head of a city or town. || शासक के समान, और नगर या पुर के मुखिया। || ଶାସକଙ୍କ ସମାନ, ଓ ନଗର ବା ସହରର ମୁଖିଆ।
moWane || Your Moon was waning, and the verse turns the good result around: a weak body, fear, no power and no wealth. || आपका चंद्र कृष्ण पक्ष का है, और श्लोक इसमें फल उलटा बताता है: कमज़ोर शरीर, भय, न शक्ति न धन। || ଆପଣଙ୍କ ଚନ୍ଦ୍ର କୃଷ୍ଣ ପକ୍ଷର, ଓ ଶ୍ଲୋକ ଏଥିରେ ଫଳ ଓଲଟା କହେ: ଦୁର୍ବଳ ଶରୀର, ଭୟ, କ୍ଷମତା ନାହିଁ ଓ ଧନ ନାହିଁ।
ask || What would you like to know? || आप क्या जानना चाहते हैं? || ଆପଣ କ'ଣ ଜାଣିବାକୁ ଚାହାଁନ୍ତି?
lifeNow || Your life now || आपका अभी का जीवन || ଆପଣଙ୍କ ବର୍ତ୍ତମାନ ଜୀବନ
phase || This phase of life || जीवन का यह दौर || ଜୀବନର ଏହି ସମୟ
until || Until {0} || {0} तक || {0} ପର୍ଯ୍ୟନ୍ତ
abt || about {0} || लगभग {0} || ପ୍ରାୟ {0}
nature || Your nature || आपका स्वभाव || ଆପଣଙ୍କ ସ୍ୱଭାବ
natSub || {0} Moon sign, {1} star || चंद्र राशि {0}, नक्षत्र {1} || ଚନ୍ଦ୍ର ରାଶି {0}, ନକ୍ଷତ୍ର {1}
more || More about your life || जीवन के बारे में और || ଜୀବନ ବିଷୟରେ ଅଧିକ
belief || These answers come from old Indian astrology books. They are tradition, not proven fact. Make big decisions with facts and people you trust. || ये उत्तर पुराने भारतीय ज्योतिष ग्रंथों से हैं। यह परंपरा है, सिद्ध तथ्य नहीं। बड़े निर्णय तथ्यों और भरोसेमंद लोगों के साथ लें। || ଏହି ଉତ୍ତର ପୁରୁଣା ଭାରତୀୟ ଜ୍ୟୋତିଷ ଗ୍ରନ୍ଥରୁ ଆସିଛି। ଏହା ପରମ୍ପରା, ପ୍ରମାଣିତ ତଥ୍ୟ ନୁହେଁ। ବଡ଼ ନିଷ୍ପତ୍ତି ତଥ୍ୟ ଓ ଭରସାଯୋଗ୍ୟ ଲୋକଙ୍କ ସହ ନିଅନ୍ତୁ।
says || What your chart says || आपकी कुंडली क्या कहती है || ଆପଣଙ୍କ କୁଣ୍ଡଳୀ କ'ଣ କହେ
favour || In your favour || आपके पक्ष में || ଆପଣଙ୍କ ପକ୍ଷରେ
both || Some of both || कुछ अच्छा, कुछ कठिन || କିଛି ଭଲ, କିଛି କଷ୍ଟ
careful || Against you || आपके विरुद्ध || ଆପଣଙ୍କ ବିପକ୍ଷରେ
when || When? || कब? || କେବେ?
unkDates || The birth time is not known, so these dates can be wrong by a year or more. || जन्म समय पता नहीं है, इसलिए ये तारीख़ें एक साल या ज़्यादा आगे-पीछे हो सकती हैं। || ଜନ୍ମ ସମୟ ଜଣା ନାହିଁ, ତେଣୁ ଏହି ତାରିଖ ବର୍ଷେ ବା ଅଧିକ ଆଗପଛ ହୋଇପାରେ।
better || Better times || बेहतर समय || ଭଲ ସମୟ
slow || Difficult times || कठिन समय || କଷ୍ଟର ସମୟ
noBetter || No strongly favourable period comes in the next 15 years. || अगले 15 सालों में कोई विशेष शुभ समय नहीं आता। || ଆଗାମୀ 15 ବର୍ଷରେ କୌଣସି ବିଶେଷ ଶୁଭ ସମୟ ଆସୁନାହିଁ।
now || Now || अभी || ବର୍ତ୍ତମାନ
work || What work suits you? || आपको कौन सा काम जँचता है? || ଆପଣଙ୍କୁ କେଉଁ କାମ ମାନେ?
govt || What about a government job? || सरकारी नौकरी? || ସରକାରୀ ଚାକିରି?
gov2 || The Sun, which stands for government, is well placed in your chart. Tradition favours government service for you. || सरकार का कारक सूर्य आपकी कुंडली में अच्छी जगह है। परंपरा आपके लिए सरकारी सेवा को शुभ मानती है। || ସରକାରର କାରକ ସୂର୍ଯ୍ୟ ଆପଣଙ୍କ କୁଣ୍ଡଳୀରେ ଭଲ ସ୍ଥାନରେ ଅଛନ୍ତି। ପରମ୍ପରା ଅନୁସାରେ ସରକାରୀ ସେବା ଆପଣଙ୍କ ପାଇଁ ଶୁଭ।
gov1 || The Sun, which stands for government, has average strength in your chart. Government and private work are both open to you. || सरकार के कारक सूर्य का बल आपकी कुंडली में सामान्य है। सरकारी और निजी, दोनों रास्ते खुले हैं। || ସରକାରର କାରକ ସୂର୍ଯ୍ୟଙ୍କ ବଳ ଆପଣଙ୍କ କୁଣ୍ଡଳୀରେ ମଧ୍ୟମ। ସରକାରୀ ଓ ବେସରକାରୀ, ଦୁଇଟିଯାକ ବାଟ ଖୋଲା।
gov0 || The Sun, which stands for government, is not strong in your chart. Tradition says it takes more tries and patience. It does not rule it out. || सरकार का कारक सूर्य आपकी कुंडली में मज़बूत नहीं है। परंपरा कहती है कि ज़्यादा कोशिश और धैर्य लगेगा। यह असंभव नहीं है। || ସରକାରର କାରକ ସୂର୍ଯ୍ୟ ଆପଣଙ୍କ କୁଣ୍ଡଳୀରେ ମଜବୁତ ନୁହନ୍ତି। ପରମ୍ପରା ଅନୁସାରେ ଅଧିକ ଚେଷ୍ଟା ଓ ଧୈର୍ଯ୍ୟ ଦରକାର। ଏହା ଅସମ୍ଭବ ନୁହେଁ।
persons || Person by person || हर रिश्ते के बारे में || ପ୍ରତ୍ୟେକଙ୍କ ବିଷୟରେ
fam4 || Mother and home || माँ और घर || ମାଆ ଓ ଘର
fam9 || Father || पिता || ବାପା
fam3 || Brothers and sisters || भाई-बहन || ଭାଇଭଉଣୀ
fam5 || Children || संतान || ସନ୍ତାନ
mdQ || Is there Mangal dosha? || क्या मंगल दोष है? || ମଙ୍ଗଳ ଦୋଷ ଅଛି କି?
md0 || No. Mars is not in a place that causes it. || नहीं। मंगल ऐसे स्थान में नहीं है। || ନାହିଁ। ମଙ୍ଗଳ ସେପରି ସ୍ଥାନରେ ନାହିଁ।
md1 || Cancelled. Mars is in a place that causes it, but a benefic planet joins or looks at it, so the verse does not apply. || रद्द। मंगल ऐसे स्थान में है, पर शुभ ग्रह उसके साथ या उस पर दृष्टि में है, इसलिए श्लोक लागू नहीं होता। || ରଦ୍ଦ। ମଙ୍ଗଳ ସେପରି ସ୍ଥାନରେ ଅଛି, କିନ୍ତୁ ଶୁଭ ଗ୍ରହ ତା ସହ ଅଛି ବା ତାକୁ ଦେଖୁଛି, ତେଣୁ ଶ୍ଲୋକ ଲାଗୁ ହୁଏ ନାହିଁ।
md2 || Yes. The verses say the spouse dies first, unless both husband and wife have it. || हाँ। श्लोक कहते हैं कि जीवनसाथी की मृत्यु पहले होती है, जब तक पति-पत्नी दोनों में यह न हो। || ହଁ। ଶ୍ଲୋକ କହେ ଯେ ଜୀବନସାଥୀଙ୍କ ମୃତ୍ୟୁ ଆଗ ହୁଏ, ଯଦି ପତି-ପତ୍ନୀ ଦୁହିଁଙ୍କର ଏହା ନଥାଏ।
md3 || Not by the old verses. Only later custom counts this place of Mars. || पुराने श्लोकों से नहीं। मंगल के इस स्थान को केवल बाद की परंपरा गिनती है। || ପୁରୁଣା ଶ୍ଲୋକ ଅନୁସାରେ ନାହିଁ। ମଙ୍ଗଳର ଏହି ସ୍ଥାନକୁ କେବଳ ପରବର୍ତ୍ତୀ ପରମ୍ପରା ଗଣେ।
canDo || What you can do || आप क्या कर सकते हैं || ଆପଣ କ'ଣ କରିପାରିବେ
why || Why does it say this? || ऐसा क्यों कहा गया? || ଏପରି କାହିଁକି କୁହାଗଲା?
forAst || For those who know astrology || ज्योतिष जानने वालों के लिए || ଜ୍ୟୋତିଷ ଜାଣିଥିବା ଲୋକଙ୍କ ପାଇଁ
karaka || The planets that stand for this topic: {0}. || इस विषय के कारक ग्रह: {0}। || ଏହି ବିଷୟର କାରକ ଗ୍ରହ: {0}।
seen || How others see you || लोग आपको कैसे देखते हैं || ଲୋକେ ଆପଣଙ୍କୁ କିପରି ଦେଖନ୍ତି
inside || How you feel inside || आप भीतर से कैसे हैं || ଆପଣ ଭିତରୁ କିପରି
star || Your birth star || आपका जन्म नक्षत्र || ଆପଣଙ୍କ ଜନ୍ମ ନକ୍ଷତ୍ର
fLag || From your rising sign (Lagna), {0}. Phaladeepika ch. 9, verse {1}. || आपके लग्न {0} से। फलदीपिका, अध्याय 9, श्लोक {1}। || ଆପଣଙ୍କ ଲଗ୍ନ {0}ରୁ। ଫଳଦୀପିକା, ଅଧ୍ୟାୟ 9, ଶ୍ଲୋକ {1}।
fMoon || From your Moon sign (rashi), {0}. Phaladeepika ch. 9, verses {1} and 13. || आपकी चंद्र राशि {0} से। फलदीपिका, अध्याय 9, श्लोक {1} और 13। || ଆପଣଙ୍କ ଚନ୍ଦ୍ର ରାଶି {0}ରୁ। ଫଳଦୀପିକା, ଅଧ୍ୟାୟ 9, ଶ୍ଲୋକ {1} ଓ 13।
fNak || From your nakshatra, {0}. Brihat Samhita ch. 101 and Brihat Jataka ch. 16. They say it comes fully true only when the Moon is strong. || आपके नक्षत्र {0} से। बृहत् संहिता, अध्याय 101 और बृहत् जातक, अध्याय 16। उनके अनुसार पूरा फल तभी मिलता है जब चंद्र बली हो। || ଆପଣଙ୍କ ନକ୍ଷତ୍ର {0}ରୁ। ବୃହତ୍ ସଂହିତା, ଅଧ୍ୟାୟ 101 ଓ ବୃହତ୍ ଜାତକ, ଅଧ୍ୟାୟ 16। ସେମାନଙ୍କ ମତରେ ଚନ୍ଦ୍ର ବଳବାନ ଥିଲେ ହିଁ ପୂରା ଫଳ ମିଳେ।
c1 || Your birth chart || आपकी जन्म कुंडली || ଆପଣଙ୍କ ଜନ୍ମ କୁଣ୍ଡଳୀ
c9 || Your marriage chart || आपकी विवाह कुंडली || ଆପଣଙ୍କ ବିବାହ କୁଣ୍ଡଳୀ
c10 || Your career chart || आपकी करियर कुंडली || ଆପଣଙ୍କ କ୍ୟାରିୟର କୁଣ୍ଡଳୀ
b1 || Birth || जन्म || ଜନ୍ମ
b9 || Marriage || विवाह || ବିବାହ
b10 || Career || करियर || କ୍ୟାରିୟର
tapIt || Tap a planet or a box to learn what it means. || किसी ग्रह या ख़ाने को छूकर उसका अर्थ जानें। || କୌଣସି ଗ୍ରହ ବା ଘରକୁ ଛୁଇଁ ତାହାର ଅର୍ଥ ଜାଣନ୍ତୁ।
x1 || Each box is one part of your life. The white box is your first house; the counting starts there. || हर ख़ाना जीवन का एक हिस्सा है। सफ़ेद ख़ाना आपका पहला भाव (लग्न) है; गिनती वहीं से शुरू होती है। || ପ୍ରତ୍ୟେକ ଘର ଜୀବନର ଗୋଟିଏ ଭାଗ। ଧଳା ଘର ଆପଣଙ୍କ ପ୍ରଥମ ଭାବ (ଲଗ୍ନ); ଗଣନା ସେଠାରୁ ଆରମ୍ଭ ହୁଏ।
x1u || Each box is one part of your life. The counting starts from the box with the Moon, because the birth time is not known. || हर ख़ाना जीवन का एक हिस्सा है। जन्म समय पता नहीं है, इसलिए गिनती चंद्र वाले ख़ाने से शुरू होती है। || ପ୍ରତ୍ୟେକ ଘର ଜୀବନର ଗୋଟିଏ ଭାଗ। ଜନ୍ମ ସମୟ ଜଣା ନ ଥିବାରୁ ଗଣନା ଚନ୍ଦ୍ର ଥିବା ଘରୁ ଆରମ୍ଭ ହୁଏ।
x9 || This chart (D9, navamsa) is a closer look at marriage and at the inner strength of each planet. || यह कुंडली (D9, नवांश) विवाह और हर ग्रह के भीतरी बल को पास से दिखाती है। || ଏହି କୁଣ୍ଡଳୀ (D9, ନବାଂଶ) ବିବାହ ଓ ପ୍ରତ୍ୟେକ ଗ୍ରହର ଭିତର ବଳକୁ ନିକଟରୁ ଦେଖାଏ।
x10 || This chart (D10, dashamsha) is a closer look at work and public life. || यह कुंडली (D10, दशांश) काम और सामाजिक जीवन को पास से दिखाती है। || ଏହି କୁଣ୍ଡଳୀ (D10, ଦଶାଂଶ) କାମ ଓ ସାମାଜିକ ଜୀବନକୁ ନିକଟରୁ ଦେଖାଏ।
starN || A small R means the planet appeared to move backwards. || छोटे "व" का अर्थ है कि ग्रह उल्टा चलता दिख रहा था (वक्री)। || ଛୋଟ "ବ" ର ଅର୍ଥ ଗ୍ରହ ପଛକୁ ଯାଉଥିବା ପରି ଦେଖାଯାଉଥିଲା (ବକ୍ରୀ)।
planets || Planets || ग्रह || ଗ୍ରହମାନେ
yogas || Special combinations (yogas) || विशेष योग || ବିଶେଷ ଯୋଗ
yNote || They act mostly in the periods of the planets involved. || ये मुख्यतः अपने ग्रहों के समय में असर दिखाते हैं। || ଏହା ମୁଖ୍ୟତଃ ନିଜ ଗ୍ରହର ସମୟରେ ପ୍ରଭାବ ଦେଖାଏ।
yBy || Formed by {0}. || बनाने वाले ग्रह: {0}। || ଗଠନକାରୀ ଗ୍ରହ: {0}।
details || Details || विवरण || ବିବରଣୀ
exact || Exact positions || सटीक स्थिति || ସଠିକ୍ ସ୍ଥିତି
panch || Panchang on the birth date || जन्म दिन का पंचांग || ଜନ୍ମ ଦିନର ପଞ୍ଜିକା
lagna || Lagna || लग्न || ଲଗ୍ନ
pada || pada {0} || चरण {0} || ପାଦ {0}
tithi || Tithi || तिथि || ତିଥି
nakshatra || Nakshatra || नक्षत्र || ନକ୍ଷତ୍ର
yoga || Yoga || योग || ଯୋଗ
karana || Karana || करण || କରଣ
vara || Weekday || वार || ବାର
sunrise || Sunrise before birth || जन्म से पहले का सूर्योदय || ଜନ୍ମ ପୂର୍ବର ସୂର୍ଯ୍ୟୋଦୟ
ayan || Lahiri ayanamsa || लाहिरी अयनांश || ଲାହିରୀ ଅୟନାଂଶ
shukla || Shukla || शुक्ल || ଶୁକ୍ଳ
krishna || Krishna || कृष्ण || କୃଷ୍ଣ
purnima || Purnima, full moon || पूर्णिमा || ପୂର୍ଣ୍ଣିମା
amavasya || Amavasya, new moon || अमावस्या || ଅମାବାସ୍ୟା
retro || retrograde || वक्री || ବକ୍ରୀ
combust || combust || अस्त || ଅସ୍ତ
vargo || vargottama || वर्गोत्तम || ବର୍ଗୋତ୍ତମ
style || Chart style || कुंडली की शैली || କୁଣ୍ଡଳୀର ଶୈଳୀ
East || East || पूर्वी || ପୂର୍ବ
North || North || उत्तरी || ଉତ୍ତର
South || South || दक्षिणी || ଦକ୍ଷିଣ
styleN || East is the style used in Odisha. || पूर्वी शैली ओडिशा में चलती है। || ପୂର୍ବ ଶୈଳୀ ଓଡ଼ିଶାରେ ଚଳେ।
inBirth || In your birth chart || आपकी जन्म कुंडली में || ଆପଣଙ୍କ ଜନ୍ମ କୁଣ୍ଡଳୀରେ
inDiv || In this chart || इस कुंडली में || ଏହି କୁଣ୍ଡଳୀରେ
pIn || {0} is in {1}, in the {2o} house. This house is about: {3}. || {0} {1} राशि में, भाव {2} में है। यह भाव इनसे जुड़ा है: {3}। || {0} {1} ରାଶିରେ, ଭାବ {2}ରେ ଅଛନ୍ତି। ଏହି ଭାବ ଏସବୁ ବିଷୟରେ: {3}।
sameS || It keeps the same sign as in the birth chart, which makes it steadier. || यह जन्म कुंडली वाली ही राशि में है, इसलिए अधिक स्थिर है। || ଏହା ଜନ୍ମ କୁଣ୍ଡଳୀର ସେହି ରାଶିରେ ଅଛି, ତେଣୁ ଅଧିକ ସ୍ଥିର।
means || What it means for you || आपके लिए इसका अर्थ || ଆପଣଙ୍କ ପାଇଁ ଏହାର ଅର୍ଥ
asRuler || As ruler of your {0o} house, {1} || भाव {0} ({1}) के स्वामी के रूप में || ଭାବ {0} ({1})ର ଅଧିପତି ଭାବେ
howS || How strong is it? || यह कितना मज़बूत है? || ଏହା କେତେ ମଜବୁତ?
wRetro || It appeared to move backwards when you were born (retrograde), which the texts count as added strength. || जन्म के समय यह उल्टा चलता दिख रहा था (वक्री); ग्रंथ इसे अतिरिक्त बल मानते हैं। || ଜନ୍ମ ସମୟରେ ଏହା ପଛକୁ ଯାଉଥିବା ପରି ଦେଖାଯାଉଥିଲା (ବକ୍ରୀ); ଗ୍ରନ୍ଥ ଏହାକୁ ଅଧିକ ବଳ ମାନେ।
wComb || It is very close to the Sun, so its light is hidden (combust). This lowers its strength. || यह सूर्य के बहुत पास है, इसलिए इसका प्रकाश छिप जाता है (अस्त)। इससे बल घटता है। || ଏହା ସୂର୍ଯ୍ୟଙ୍କ ବହୁତ ପାଖରେ, ତେଣୁ ଏହାର ଆଲୋକ ଲୁଚିଯାଏ (ଅସ୍ତ)। ଏଥିରେ ବଳ କମେ।
wVar || It is in the same sign in the birth and marriage charts, which adds strength (vargottama). || यह जन्म और विवाह कुंडली में एक ही राशि में है, इससे बल बढ़ता है (वर्गोत्तम)। || ଏହା ଜନ୍ମ ଓ ବିବାହ କୁଣ୍ଡଳୀରେ ସମାନ ରାଶିରେ ଅଛି, ଏଥିରେ ବଳ ବଢ଼େ (ବର୍ଗୋତ୍ତମ)।
wDig || It is in the direction where it works best. || यह उस दिशा में है जहाँ सबसे अच्छा काम करता है। || ଏହା ଯେଉଁ ଦିଗରେ ସବୁଠାରୁ ଭଲ କାମ କରେ, ସେଠାରେ ଅଛି।
wNb || A helper planet in an angle cancels this weakness. || केंद्र में एक सहायक ग्रह इस कमज़ोरी को रद्द करता है। || କେନ୍ଦ୍ରରେ ଏକ ସହାୟକ ଗ୍ରହ ଏହି ଦୁର୍ବଳତାକୁ ରଦ୍ଦ କରେ।
active || When is it most active? || यह कब सबसे सक्रिय है? || ଏହା କେବେ ସବୁଠାରୁ ସକ୍ରିୟ?
longP || Its long period: {0}. || इसका लंबा समय: {0}। || ଏହାର ଦୀର୍ଘ ସମୟ: {0}।
longX || Its long period has already passed. || इसका लंबा समय बीत चुका है। || ଏହାର ଦୀର୍ଘ ସମୟ ସରିଯାଇଛି।
shortP || Its next short period: {0}. || इसका अगला छोटा समय: {0}। || ଏହାର ପରବର୍ତ୍ତୀ ଛୋଟ ସମୟ: {0}।
signR || Sign and ruler || राशि और स्वामी || ରାଶି ଓ ଅଧିପତି
signRt || The sign here is {0}. Its ruling planet is {1}. || यहाँ की राशि {0} है। इसका स्वामी ग्रह {1} है। || ଏଠାର ରାଶି {0}। ଏହାର ଅଧିପତି ଗ୍ରହ {1}।
here || Planets here || यहाँ के ग्रह || ଏଠାର ଗ୍ରହ
hereN || No planet sits here. That is normal; most charts have empty houses. The ruling planet then decides. || यहाँ कोई ग्रह नहीं है। यह सामान्य है; ज़्यादातर कुंडलियों में ख़ाली भाव होते हैं। तब स्वामी ग्रह फल देता है। || ଏଠାରେ କୌଣସି ଗ୍ରହ ନାହିଁ। ଏହା ସାଧାରଣ; ଅଧିକାଂଶ କୁଣ୍ଡଳୀରେ ଖାଲି ଭାବ ଥାଏ। ତେବେ ଅଧିପତି ଗ୍ରହ ଫଳ ଦିଏ।
second || This chart is used as a second opinion. For the full reading, open the same house in the birth chart. || यह कुंडली दूसरी राय के लिए है। पूरा फल पढ़ने के लिए जन्म कुंडली में यही भाव खोलें। || ଏହି କୁଣ୍ଡଳୀ ଦ୍ୱିତୀୟ ମତ ପାଇଁ। ପୂରା ଫଳ ପାଇଁ ଜନ୍ମ କୁଣ୍ଡଳୀରେ ସେହି ଭାବ ଖୋଲନ୍ତୁ।
ph1 || A good phase || अच्छा दौर || ଭଲ ସମୟ
ph0 || A mixed phase || मिला-जुला दौर || ମିଶ୍ରିତ ସମୟ
phm || A difficult phase || कठिन दौर || କଷ୍ଟର ସମୟ
focus || Until {0}. The focus is on: {1}. || {0} तक। ध्यान इन पर है: {1}। || {0} ପର୍ଯ୍ୟନ୍ତ। ଧ୍ୟାନ ଏସବୁ ଉପରେ: {1}।
bigger || The bigger picture || बड़ी तस्वीर || ବଡ଼ ଚିତ୍ର
bigT || You are in a long period led by {0}: {1}. It is about: {2}. || आप {0} के लंबे समय में हैं: {1}। यह इनसे जुड़ा है: {2}। || ଆପଣ {0}ଙ୍କ ଦୀର୍ଘ ସମୟରେ ଅଛନ୍ତି: {1}। ଏହା ଏସବୁ ବିଷୟରେ: {2}।
bookS || What the old book says about {0} placed like yours (BPHS ch. 47): || ऐसे स्थित {0} के बारे में पुराना ग्रंथ कहता है (बृहत् पाराशर, अध्याय 47): || ଏପରି ସ୍ଥିତ {0}ଙ୍କ ବିଷୟରେ ପୁରୁଣା ଗ୍ରନ୍ଥ କହେ (ବୃହତ୍ ପାରାଶର, ଅଧ୍ୟାୟ 47):
within || Within it, {0} leads now: || इसके भीतर अभी {0} का समय है: || ତା ଭିତରେ ବର୍ତ୍ତମାନ {0}ଙ୍କ ସମୟ:
slowNow || Slow planets now || अभी धीमे ग्रह || ବର୍ତ୍ତମାନ ଧୀର ଗ୍ରହ
fJu || From Jupiter, the helper || शुभ गुरु से || ଶୁଭ ଗୁରୁଙ୍କଠାରୁ
fSa || From Saturn, the strict teacher || सख़्त शनि से || କଠୋର ଶନିଙ୍କଠାରୁ
coming || The coming years || आने वाले साल || ଆଗାମୀ ବର୍ଷ
inP || {0} period within the {1} period || {1} के समय में {0} का समय || {1}ଙ୍କ ସମୟରେ {0}ଙ୍କ ସମୟ
sade || Sade Sati || साढ़े साती || ସାଢ଼େସାତି
ss1 || You are in Sade Sati until {0}. || आप {0} तक साढ़े साती में हैं। || ଆପଣ {0} ପର୍ଯ୍ୟନ୍ତ ସାଢ଼େସାତିରେ ଅଛନ୍ତି।
ss2 || You are not in Sade Sati now. The next one begins in {0}. || आप अभी साढ़े साती में नहीं हैं। अगली {0} में शुरू होगी। || ଆପଣ ବର୍ତ୍ତମାନ ସାଢ଼େସାତିରେ ନାହାନ୍ତି। ପରବର୍ତ୍ତୀଟି {0}ରେ ଆରମ୍ଭ ହେବ।
ss3 || You are not in Sade Sati now. || आप अभी साढ़े साती में नहीं हैं। || ଆପଣ ବର୍ତ୍ତମାନ ସାଢ଼େସାତିରେ ନାହାନ୍ତି।
ssT || About seven and a half years when Saturn passes the 12th, 1st and 2nd places from your birth Moon. The Phaladeepika (ch. 26) gives for these: first, tiring work without result, loss of money to enemies, and illness of spouse and children; then disease and funeral rites; then loss of money and of children. || लगभग साढ़े सात साल, जब शनि आपके जन्म चंद्र से 12वें, पहले और दूसरे स्थान से गुज़रता है। फलदीपिका (अध्याय 26) इनका फल कहती है: पहले निष्फल मेहनत, शत्रुओं से धन हानि, और जीवनसाथी व संतान की बीमारी; फिर रोग और अंतिम संस्कार; फिर धन और संतान की हानि। || ପ୍ରାୟ ସାଢ଼େ ସାତ ବର୍ଷ, ଯେତେବେଳେ ଶନି ଆପଣଙ୍କ ଜନ୍ମ ଚନ୍ଦ୍ରଙ୍କଠାରୁ 12ଶ, ପ୍ରଥମ ଓ ଦ୍ୱିତୀୟ ସ୍ଥାନ ଦେଇ ଯାଏ। ଫଳଦୀପିକା (ଅଧ୍ୟାୟ 26) ଏହାର ଫଳ କହେ: ପ୍ରଥମେ ନିଷ୍ଫଳ ପରିଶ୍ରମ, ଶତ୍ରୁଙ୍କ ଯୋଗୁ ଧନ ହାନି, ଓ ଜୀବନସାଥୀ ଓ ସନ୍ତାନଙ୍କ ରୋଗ; ତା ପରେ ରୋଗ ଓ ଅନ୍ତିମ ସଂସ୍କାର; ତା ପରେ ଧନ ଓ ସନ୍ତାନ ହାନି।
ssAll || All Sade Sati dates || साढ़े साती की सभी तारीख़ें || ସାଢ଼େସାତିର ସବୁ ତାରିଖ
sp1 || Beginning || शुरुआत || ଆରମ୍ଭ
sp2 || Middle || मध्य || ମଧ୍ୟ
sp3 || End || अंत || ଶେଷ
allP || All long periods (mahadasha) || सभी लंबे समय (महादशा) || ସବୁ ଦୀର୍ଘ ସମୟ (ମହାଦଶା)
dw2 || A good day || अच्छा दिन || ଭଲ ଦିନ
dw1 || A fairly good day || ठीक-ठाक अच्छा दिन || ମୋଟାମୋଟି ଭଲ ଦିନ
dw0 || A mixed day || मिला-जुला दिन || ମିଶ୍ରିତ ଦିନ
dwm1 || A fairly bad day || कुछ ख़राब दिन || ଟିକେ ଖରାପ ଦିନ
dwm2 || A bad day || ख़राब दिन || ଖରାପ ଦିନ
today || Today || आज || ଆଜି
tomorrow || Tomorrow || आने वाला कल || ଆସନ୍ତାକାଲି
yesterday || Yesterday || बीता कल || ଗତକାଲି
prevD || Day before || पिछला दिन || ପୂର୍ବ ଦିନ
nextD || Next day || अगला दिन || ପର ଦିନ
short || The day in short || दिन संक्षेप में || ସଂକ୍ଷେପରେ ଦିନ
dMoon || From the Moon, in {0} || {0} राशि के चंद्र से || {0} ରାଶିରେ ଥିବା ଚନ୍ଦ୍ରଙ୍କଠାରୁ
dStar || From the day's star, {0} ({1} tara) || दिन के नक्षत्र {0} से ({1} तारा) || ଦିନର ନକ୍ଷତ୍ର {0}ରୁ ({1} ତାରା)
weeks || These weeks and months || ये सप्ताह और महीने || ଏହି ସପ୍ତାହ ଓ ମାସ
tFrom || From {0}, {1o} from your Moon || {0} से, आपके चंद्र से स्थान {1} || {0}ଙ୍କଠାରୁ, ଆପଣଙ୍କ ଚନ୍ଦ୍ରଙ୍କଠାରୁ ସ୍ଥାନ {1}
held || Partly held back for now. || अभी कुछ रुका हुआ। || ବର୍ତ୍ତମାନ କିଛି ଅଟକିଛି।
bigCh || Big changes ahead || आगे के बड़े बदलाव || ଆଗକୁ ବଡ଼ ପରିବର୍ତ୍ତନ
enters || {0} enters {1} || {0} का {1} में प्रवेश || {0}ଙ୍କ {1}ରେ ପ୍ରବେଶ
howUse || How to use this app || ऐप कैसे चलाएँ || ଆପ୍ କିପରି ବ୍ୟବହାର କରିବେ
u1 || Answers: tap a topic such as Health or Money. || उत्तर: सेहत या पैसा जैसे विषय को छुएँ। || ଉତ୍ତର: ସ୍ୱାସ୍ଥ୍ୟ ବା ଟଙ୍କା ଭଳି ବିଷୟକୁ ଛୁଅନ୍ତୁ।
u2 || Chart: tap any planet or box to learn about it. || कुंडली: किसी ग्रह या ख़ाने को छूकर जानें। || କୁଣ୍ଡଳୀ: କୌଣସି ଗ୍ରହ ବା ଘରକୁ ଛୁଇଁ ଜାଣନ୍ତୁ।
u3 || Timing: see which years look better. || समय: कौन से साल बेहतर हैं, देखें। || ସମୟ: କେଉଁ ବର୍ଷ ଭଲ, ଦେଖନ୍ତୁ।
u4 || Marriage matching: compare two charts and find dates. || विवाह मिलान: दो कुंडलियाँ मिलाएँ और तारीख़ें देखें। || ବିବାହ ମେଳ: ଦୁଇଟି କୁଣ୍ଡଳୀ ମିଳାନ୍ତୁ ଓ ତାରିଖ ଦେଖନ୍ତୁ।
u5 || Change: add another person, or open a saved chart. || बदलें: दूसरा व्यक्ति जोड़ें या सहेजी कुंडली खोलें। || ବଦଳାନ୍ତୁ: ଅନ୍ୟ ବ୍ୟକ୍ତି ଯୋଡ଼ନ୍ତୁ ବା ସାଇତା କୁଣ୍ଡଳୀ ଖୋଲନ୍ତୁ।
nTaught || * The old book's page for this could not be read, so this is the commonly taught version. || * इसका पुराना ग्रंथ-पृष्ठ पढ़ा नहीं जा सका, इसलिए यह प्रचलित रूप है। || * ଏହାର ପୁରୁଣା ଗ୍ରନ୍ଥ ପୃଷ୍ଠା ପଢ଼ିହେଲା ନାହିଁ, ତେଣୁ ଏହା ପ୍ରଚଳିତ ରୂପ।
nKoota || * Books give slightly different points for this part, so another app or priest may get a slightly different total. || * इस भाग के अंक अलग-अलग ग्रंथों में थोड़े अलग हैं, इसलिए दूसरे ऐप या पंडित का कुल अंक थोड़ा अलग हो सकता है। || * ଏହି ଭାଗର ଅଙ୍କ ଭିନ୍ନ ଭିନ୍ନ ଗ୍ରନ୍ଥରେ ଟିକେ ଅଲଗା, ତେଣୁ ଅନ୍ୟ ଆପ୍ ବା ପଣ୍ଡିତଙ୍କ ମୋଟ ଅଙ୍କ ଟିକେ ଅଲଗା ହୋଇପାରେ।
nDate || * Not on the published 2027 list we compared. Other almanacs may skip this day. || * यह दिन 2027 की उस प्रकाशित सूची में नहीं है जिससे मिलान किया गया। दूसरे पंचांग इसे छोड़ सकते हैं। || * ଯେଉଁ ପ୍ରକାଶିତ 2027 ତାଲିକା ସହ ମିଳାଯାଇଛି, ସେଥିରେ ଏହି ଦିନ ନାହିଁ। ଅନ୍ୟ ପଞ୍ଜିକା ଏହାକୁ ଛାଡ଼ିପାରେ।
nDateC || Only 2027 dates, except March, were compared with a published list. || केवल 2027 की तारीख़ें (मार्च छोड़कर) प्रकाशित सूची से मिलाई गई हैं। || କେବଳ 2027ର ତାରିଖ (ମାର୍ଚ୍ଚ ଛାଡ଼ି) ପ୍ରକାଶିତ ତାଲିକା ସହ ମିଳାଯାଇଛି।
nOwn || * Good, Mixed and Weak are this app's own summary, not words from the old books. || * "अच्छा", "मिला-जुला" और "कमज़ोर" इस ऐप का अपना सार है, पुराने ग्रंथों के शब्द नहीं। || * "ଭଲ", "ମିଶ୍ରିତ" ଓ "ଦୁର୍ବଳ" ଏହି ଆପର ନିଜ ସାରାଂଶ, ପୁରୁଣା ଗ୍ରନ୍ଥର ଶବ୍ଦ ନୁହେଁ।
nTimes || * Better and difficult times are this app's own reading of the periods. || * बेहतर और कठिन समय इस ऐप ने दशाओं से स्वयं निकाले हैं। || * ଭଲ ଓ କଷ୍ଟର ସମୟ ଏହି ଆପ୍ ଦଶାରୁ ନିଜେ ବାହାର କରିଛି।
nEdgeL || * Your Lagna is very close to the edge of a sign. If the birth time is off by a few minutes, the Lagna and houses may change. || * आपका लग्न राशि के किनारे के बहुत पास है। जन्म समय कुछ मिनट ग़लत हो तो लग्न और भाव बदल सकते हैं। || * ଆପଣଙ୍କ ଲଗ୍ନ ରାଶିର ଧାରର ବହୁତ ପାଖରେ। ଜନ୍ମ ସମୟ କିଛି ମିନିଟ୍ ଭୁଲ ଥିଲେ ଲଗ୍ନ ଓ ଭାବ ବଦଳିପାରେ।
nEdgeM || * Your birth Moon is very close to the edge of a star. Another app may show the next star, and the period dates would change. || * आपका जन्म चंद्र नक्षत्र के किनारे के बहुत पास है। दूसरा ऐप अगला नक्षत्र दिखा सकता है, और दशा की तारीख़ें बदल जाएँगी। || * ଆପଣଙ୍କ ଜନ୍ମ ଚନ୍ଦ୍ର ନକ୍ଷତ୍ରର ଧାରର ବହୁତ ପାଖରେ। ଅନ୍ୟ ଆପ୍ ପାଖ ନକ୍ଷତ୍ର ଦେଖାଇପାରେ, ଓ ଦଶାର ତାରିଖ ବଦଳିଯିବ।
starQ || What does * mean? || * का क्या अर्थ है? || * ର ଅର୍ଥ କ'ଣ?
starA || The sources differ, or the old book could not be read, or it is this app's own summary. A short note beside it says which. || स्रोतों में अंतर है, या पुराना ग्रंथ पढ़ा नहीं जा सका, या यह इस ऐप का अपना सार है। पास का छोटा नोट बताता है कि कौन सी बात है। || ଉତ୍ସରେ ଭିନ୍ନତା ଅଛି, ବା ପୁରୁଣା ଗ୍ରନ୍ଥ ପଢ଼ିହେଲା ନାହିଁ, ବା ଏହା ଏହି ଆପର ନିଜ ସାରାଂଶ। ପାଖର ଛୋଟ ଟିପ୍ପଣୀ କେଉଁଟି ତାହା କହେ।
words || What the words mean || शब्दों का अर्थ || ଶବ୍ଦର ଅର୍ଥ
wordsT || Good means better than most charts. Mixed means about average. Weak means below most charts. In lists, + is a good result, − is a bad result and ± is some of both. || "अच्छा" यानी ज़्यादातर कुंडलियों से बेहतर। "मिला-जुला" यानी सामान्य। "कमज़ोर" यानी ज़्यादातर कुंडलियों से कम। सूची में + अच्छा फल है, − बुरा फल है और ± में दोनों हैं। || "ଭଲ" ଅର୍ଥ ଅଧିକାଂଶ କୁଣ୍ଡଳୀଠାରୁ ଭଲ। "ମିଶ୍ରିତ" ଅର୍ଥ ସାଧାରଣ। "ଦୁର୍ବଳ" ଅର୍ଥ ଅଧିକାଂଶ କୁଣ୍ଡଳୀଠାରୁ କମ୍। ତାଲିକାରେ + ଭଲ ଫଳ, − ଖରାପ ଫଳ ଓ ± ରେ ଦୁଇଟିଯାକ।
believe || How much should I believe? || कितना मानें? || କେତେ ବିଶ୍ୱାସ କରିବେ?
bel1 || The planet positions and period dates are calculated by standard astronomy and were checked on 1,500 random births against the Swiss Ephemeris. || ग्रहों की स्थिति और तारीख़ें मानक खगोल गणना से हैं और 1,500 जन्मों पर स्विस एफ़ेमेरिस से जाँची गई हैं। || ଗ୍ରହ ସ୍ଥିତି ଓ ତାରିଖ ମାନକ ଜ୍ୟୋତିର୍ବିଜ୍ଞାନ ଗଣନାରୁ ଆସିଛି ଓ 1,500 ଜନ୍ମ ଉପରେ ସ୍ୱିସ୍ ଏଫିମେରିସ୍ ସହ ଯାଞ୍ଚ ହୋଇଛି।
bel2 || The readings are tradition. Scientific studies have not found that astrology can predict events. Rely on doctors, facts and people you trust. || यहाँ लिखे फल परंपरा से आते हैं। वैज्ञानिक अध्ययनों में यह नहीं पाया गया कि ज्योतिष घटनाएँ बता सकता है। डॉक्टर, तथ्यों और भरोसेमंद लोगों पर निर्भर रहें। || ଫଳ ପରମ୍ପରାରୁ ଆସିଛି। ବୈଜ୍ଞାନିକ ଅଧ୍ୟୟନରେ ଜ୍ୟୋତିଷ ଘଟଣା କହିପାରେ ବୋଲି ମିଳିନାହିଁ। ଡାକ୍ତର, ତଥ୍ୟ ଓ ଭରସାଯୋଗ୍ୟ ଲୋକଙ୍କ ଉପରେ ନିର୍ଭର କରନ୍ତୁ।
notice || Read the first notice again || पहली सूचना फिर पढ़ें || ପ୍ରଥମ ସୂଚନା ପୁଣି ପଢ଼ନ୍ତୁ
mName || Marriage matching || विवाह मिलान || ବିବାହ ମେଳ
mSub || Compare two charts and find good dates || दो कुंडलियाँ मिलाएँ, शुभ तारीख़ें देखें || ଦୁଇଟି କୁଣ୍ଡଳୀ ମିଳାନ୍ତୁ, ଶୁଭ ତାରିଖ ଦେଖନ୍ତୁ
mIntro || Enter the birth details of both people. The app compares their birth Moons by the traditional 36-point method. || दोनों का जन्म विवरण भरें। ऐप पारंपरिक 36 गुण विधि से दोनों के जन्म चंद्र का मिलान करता है। || ଦୁହିଁଙ୍କ ଜନ୍ମ ବିବରଣୀ ଦିଅନ୍ତୁ। ଆପ୍ ପାରମ୍ପରିକ 36 ଗୁଣ ପଦ୍ଧତିରେ ଦୁହିଁଙ୍କ ଜନ୍ମ ଚନ୍ଦ୍ର ମିଳାଏ।
mSame || Both entries are the same. Enter two different people. || दोनों विवरण एक जैसे हैं। दो अलग लोगों का विवरण भरें। || ଦୁଇଟି ବିବରଣୀ ସମାନ। ଦୁଇ ଜଣ ଅଲଗା ଲୋକଙ୍କ ବିବରଣୀ ଦିଅନ୍ତୁ।
srcB || (BPHS ch. 24, verse {0}) || (बृहत् पाराशर, अध्याय 24, श्लोक {0}) || (ବୃହତ୍ ପାରାଶର, ଅଧ୍ୟାୟ 24, ଶ୍ଲୋକ {0})
harms || Harmful || अशुभ || ଅଶୁଭ
srcT || Planet movements: Phaladeepika ch. 26. || ग्रहों की चाल: फलदीपिका, अध्याय 26। || ଗ୍ରହଙ୍କ ଗତି: ଫଳଦୀପିକା, ଅଧ୍ୟାୟ 26।
srcD || (BPHS ch. 47) || (बृहत् पाराशर, अध्याय 47) || (ବୃହତ୍ ପାରାଶର, ଅଧ୍ୟାୟ 47)
suL0 || Aries is rising, so the verse adds eye disease. || मेष लग्न होने से श्लोक आँखों का रोग भी कहता है। || ମେଷ ଲଗ୍ନ ହେତୁ ଶ୍ଲୋକ ଆଖି ରୋଗ ମଧ୍ୟ କହେ।
suL3 || Cancer is rising, so the verse adds cataract. || कर्क लग्न होने से श्लोक मोतियाबिंद भी कहता है। || କର୍କଟ ଲଗ୍ନ ହେତୁ ଶ୍ଲୋକ ମୋତିଆବିନ୍ଦୁ ମଧ୍ୟ କହେ।
suL4 || Leo is rising, so the verse adds night blindness. || सिंह लग्न होने से श्लोक रतौंधी भी कहता है। || ସିଂହ ଲଗ୍ନ ହେତୁ ଶ୍ଲୋକ ରାତିକଣା ମଧ୍ୟ କହେ।
suL6 || Libra is rising, so the verse adds poverty and loss of children. || तुला लग्न होने से श्लोक ग़रीबी और संतान की हानि भी कहता है। || ତୁଳା ଲଗ୍ନ ହେତୁ ଶ୍ଲୋକ ଦାରିଦ୍ର୍ୟ ଓ ସନ୍ତାନ ହାନି ମଧ୍ୟ କହେ।
hard || Difficult || कठिन || କଷ୍ଟକର
srcP || (Phaladeepika ch. 8, verse {0}) || (फलदीपिका, अध्याय 8, श्लोक {0}) || (ଫଳଦୀପିକା, ଅଧ୍ୟାୟ 8, ଶ୍ଲୋକ {0})
srcYP || (Phaladeepika ch. {0}, verse {1}) || (फलदीपिका, अध्याय {0}, श्लोक {1}) || (ଫଳଦୀପିକା, ଅଧ୍ୟାୟ {0}, ଶ୍ଲୋକ {1})
srcYB || (BPHS ch. {0}, verse {1}) || (बृहत् पाराशर, अध्याय {0}, श्लोक {1}) || (ବୃହତ୍ ପାରାଶର, ଅଧ୍ୟାୟ {0}, ଶ୍ଲୋକ {1})
srcNo || No verse found. || श्लोक नहीं मिला। || ଶ୍ଲୋକ ମିଳିଲା ନାହିଁ।
pw || In plain words: || सीधे शब्दों में: || ସିଧା କଥାରେ:
w_steal || A warning to keep money dealings honest. It does not prove that anyone is a thief. || पैसों के मामले में ईमानदार रहने की चेतावनी। यह किसी को चोर साबित नहीं करता। || ଟଙ୍କା କାରବାରରେ ସଚ୍ଚୋଟ ରହିବାର ଚେତାବନୀ। ଏହା କାହାକୁ ଚୋର ପ୍ରମାଣ କରେ ନାହିଁ।
w_thief8 || Work under other people, with a temptation to earn dishonestly. A warning, not proof that anyone is a thief. || दूसरों के अधीन काम, और बेईमानी से कमाने का लालच। यह चेतावनी है, किसी के चोर होने का प्रमाण नहीं। || ଅନ୍ୟଙ୍କ ଅଧୀନରେ କାମ, ଓ ଅସାଧୁ ଉପାୟରେ ରୋଜଗାରର ଲୋଭ। ଏହା ଚେତାବନୀ, କେହି ଚୋର ହେବାର ପ୍ରମାଣ ନୁହେଁ।
w_affair || A pull towards affairs, so a warning to stay loyal. It does not prove that anyone is unfaithful. || पराए संबंधों की ओर खिंचाव, इसलिए वफ़ादार रहने की चेतावनी। यह किसी को बेवफ़ा साबित नहीं करता। || ପର ସମ୍ପର୍କ ପ୍ରତି ଆକର୍ଷଣ, ତେଣୁ ବିଶ୍ୱସ୍ତ ରହିବାର ଚେତାବନୀ। ଏହା କାହାକୁ ଅବିଶ୍ୱସ୍ତ ପ୍ରମାଣ କରେ ନାହିଁ।
w_temper || Anger, harsh words or selfishness can push people away. It is a habit to watch, not a fixed nature. || गुस्सा, कड़वी बात या स्वार्थ लोगों को दूर कर सकता है। यह ध्यान रखने की आदत है, पक्का स्वभाव नहीं। || ରାଗ, କଟୁ କଥା ବା ସ୍ୱାର୍ଥ ଲୋକଙ୍କୁ ଦୂରେଇ ଦେଇପାରେ। ଏହା ଧ୍ୟାନ ଦେବାର ଅଭ୍ୟାସ, ସ୍ଥାୟୀ ସ୍ୱଭାବ ନୁହେଁ।
w_vice || Bad company or bad habits could pull you down. It is a warning about choices, and the choice stays yours. || बुरी संगत या बुरी आदतें नुकसान कर सकती हैं। यह चुनाव के बारे में चेतावनी है, और चुनाव आपका है। || ଖରାପ ସଙ୍ଗ ବା ଖରାପ ଅଭ୍ୟାସ କ୍ଷତି କରିପାରେ। ଏହା ବାଛିବା ବିଷୟରେ ଚେତାବନୀ, ଓ ବାଛିବା ଆପଣଙ୍କ ହାତରେ।
w_poor || Money may come slowly or slip away, so save early and avoid risky loans. It does not mean you must stay poor. || पैसा देर से आ सकता है या हाथ से निकल सकता है, इसलिए बचत करें और जोखिम भरे कर्ज़ से बचें। इसका अर्थ यह नहीं कि ग़रीब ही रहेंगे। || ଟଙ୍କା ଡେରିରେ ଆସିପାରେ ବା ହାତରୁ ଚାଲିଯାଇପାରେ, ତେଣୁ ସଞ୍ଚୟ କରନ୍ତୁ ଓ ବିପଦପୂର୍ଣ୍ଣ ଋଣରୁ ଦୂରେଇ ରୁହନ୍ତୁ। ଏହାର ଅର୍ଥ ନୁହେଁ ଯେ ଗରିବ ହୋଇ ହିଁ ରହିବେ।
w_child || Delay, distance or worry over children. A chart cannot tell whether you will have them; a doctor can advise. || संतान को लेकर देरी, दूरी या चिंता। संतान होगी या नहीं, यह कुंडली नहीं बता सकती; सलाह डॉक्टर दे सकते हैं। || ସନ୍ତାନ ନେଇ ଡେରି, ଦୂରତା ବା ଚିନ୍ତା। ସନ୍ତାନ ହେବ କି ନାହିଁ, ତାହା କୁଣ୍ଡଳୀ କହିପାରେ ନାହିଁ; ଡାକ୍ତର ପରାମର୍ଶ ଦେଇପାରିବେ।
w_chloss || Worry over children. Many children died young when these books were written. It is not a forecast for yours. || संतान की चिंता। जब ये ग्रंथ लिखे गए, तब बहुत बच्चे छोटी उम्र में चले जाते थे। यह आपके बच्चों की भविष्यवाणी नहीं है। || ସନ୍ତାନଙ୍କ ଚିନ୍ତା। ଏହି ଗ୍ରନ୍ଥ ଲେଖାଯିବା ବେଳେ ଅନେକ ଶିଶୁ ଛୋଟ ବୟସରେ ଚାଲିଯାଉଥିଲେ। ଏହା ଆପଣଙ୍କ ସନ୍ତାନଙ୍କ ଭବିଷ୍ୟବାଣୀ ନୁହେଁ।
w_spouse || Distance, or worry over a partner's health. Nobody can know from a chart who dies first, or when. || जीवनसाथी से दूरी, या उनकी सेहत की चिंता। किसकी मृत्यु पहले या कब होगी, यह कुंडली से कोई नहीं जान सकता। || ଜୀବନସାଥୀଙ୍କଠାରୁ ଦୂରତା, ବା ସେମାନଙ୍କ ସ୍ୱାସ୍ଥ୍ୟର ଚିନ୍ତା। କାହାର ମୃତ୍ୟୁ ଆଗ ବା କେବେ ହେବ, ତାହା କୁଣ୍ଡଳୀରୁ କେହି ଜାଣିପାରିବେ ନାହିଁ।
w_pill || Worry over a partner's health, or distance between you. A reminder to care for each other, not a forecast. || जीवनसाथी की सेहत की चिंता, या आपस में दूरी। यह एक-दूसरे का ध्यान रखने की याद है, भविष्यवाणी नहीं। || ଜୀବନସାଥୀଙ୍କ ସ୍ୱାସ୍ଥ୍ୟର ଚିନ୍ତା, ବା ପରସ୍ପର ମଧ୍ୟରେ ଦୂରତା। ଏହା ପରସ୍ପରର ଯତ୍ନ ନେବାର ମନେପକାଇବା, ଭବିଷ୍ୟବାଣୀ ନୁହେଁ।
w_marry || Finding a partner or living together may need more patience. The verse does not decide how your marriage will go. || साथी मिलने में या साथ रहने में ज़्यादा धैर्य लग सकता है। आपका विवाह कैसा होगा, यह श्लोक तय नहीं करता। || ସାଥୀ ପାଇବାରେ ବା ଏକାଠି ରହିବାରେ ଅଧିକ ଧୈର୍ଯ୍ୟ ଲାଗିପାରେ। ଆପଣଙ୍କ ବିବାହ କେମିତି ହେବ, ତାହା ଶ୍ଲୋକ ସ୍ଥିର କରେ ନାହିଁ।
w_partner || A partner may be hard to live with, so choose slowly and by conduct. It is not a judgement on anyone you are married to. || साथी के साथ निभाना कठिन हो सकता है, इसलिए सोच-समझकर और व्यवहार देखकर चुनें। यह आपके जीवनसाथी पर फ़ैसला नहीं है। || ସାଥୀଙ୍କ ସହ ଚଳିବା କଷ୍ଟକର ହୋଇପାରେ, ତେଣୁ ଭାବିଚିନ୍ତି ଓ ବ୍ୟବହାର ଦେଖି ବାଛନ୍ତୁ। ଏହା ଆପଣଙ୍କ ଜୀବନସାଥୀଙ୍କ ଉପରେ ରାୟ ନୁହେଁ।
w_mother || Distance from the mother, or worry over the mother's health. It does not foretell a death. || माता से दूरी, या माता की सेहत की चिंता। यह मृत्यु की भविष्यवाणी नहीं है। || ମାତାଙ୍କଠାରୁ ଦୂରତା, ବା ମାତାଙ୍କ ସ୍ୱାସ୍ଥ୍ୟର ଚିନ୍ତା। ଏହା ମୃତ୍ୟୁର ଭବିଷ୍ୟବାଣୀ ନୁହେଁ।
w_father || Distance or disagreement with the father, or worry over the father's health. It does not foretell a death. || पिता से दूरी या मतभेद, या पिता की सेहत की चिंता। यह मृत्यु की भविष्यवाणी नहीं है। || ପିତାଙ୍କ ସହ ଦୂରତା ବା ମତଭେଦ, ବା ପିତାଙ୍କ ସ୍ୱାସ୍ଥ୍ୟର ଚିନ୍ତା। ଏହା ମୃତ୍ୟୁର ଭବିଷ୍ୟବାଣୀ ନୁହେଁ।
w_home || House, land or vehicles may come late or with trouble. Check the papers well before you buy. || घर, ज़मीन या वाहन देर से या परेशानी के साथ मिल सकते हैं। ख़रीदने से पहले काग़ज़ अच्छी तरह जाँचें। || ଘର, ଜମି ବା ଯାନ ଡେରିରେ ବା ଅସୁବିଧା ସହ ମିଳିପାରେ। କିଣିବା ପୂର୍ବରୁ କାଗଜପତ୍ର ଭଲ ଭାବେ ଯାଞ୍ଚ କରନ୍ତୁ।
w_ill || A reminder to look after your health and have check-ups. It is not a diagnosis. || सेहत का ध्यान रखने और जाँच कराने की याद। यह रोग की पहचान नहीं है। || ସ୍ୱାସ୍ଥ୍ୟର ଯତ୍ନ ନେବା ଓ ଯାଞ୍ଚ କରାଇବାର ମନେପକାଇବା। ଏହା ରୋଗ ନିର୍ଣ୍ଣୟ ନୁହେଁ।
w_looks || Old books describe bodies bluntly, and often wrongly. It says nothing about your worth. || पुराने ग्रंथ शरीर का वर्णन कठोर शब्दों में करते हैं, और अक्सर ग़लत। इससे आपका मूल्य तय नहीं होता। || ପୁରୁଣା ଗ୍ରନ୍ଥ ଶରୀରର ବର୍ଣ୍ଣନା କଠୋର ଶବ୍ଦରେ କରେ, ଓ ଅନେକ ସମୟରେ ଭୁଲ। ଏଥିରୁ ଆପଣଙ୍କ ମୂଲ୍ୟ ସ୍ଥିର ହୁଏ ନାହିଁ।
w_enemy || Rivals, disputes or opposition. Keep your papers in order and do not feed a quarrel. || प्रतिद्वंद्वी, विवाद या विरोध। अपने काग़ज़ ठीक रखें और झगड़े को न बढ़ाएँ। || ପ୍ରତିଦ୍ୱନ୍ଦ୍ୱୀ, ବିବାଦ ବା ବିରୋଧ। ନିଜ କାଗଜପତ୍ର ଠିକ୍ ରଖନ୍ତୁ ଓ ଝଗଡ଼ା ବଢ଼ାନ୍ତୁ ନାହିଁ।
w_sib || Distance or quarrels with brothers and sisters. Staying in touch can help. || भाई-बहनों से दूरी या झगड़ा। संपर्क बनाए रखने से मदद मिल सकती है। || ଭାଇ-ଭଉଣୀଙ୍କ ସହ ଦୂରତା ବା ଝଗଡ଼ା। ଯୋଗାଯୋଗ ରଖିଲେ ସାହାଯ୍ୟ ମିଳିପାରେ।
w_work || Work may change often or move slowly. Build steady skills and plan before taking big risks. || काम बार-बार बदल सकता है या धीरे बढ़ सकता है। हुनर पक्का करें और बड़ा जोखिम लेने से पहले योजना बनाएँ। || କାମ ବାରମ୍ବାର ବଦଳିପାରେ ବା ଧୀରେ ଆଗକୁ ଯାଇପାରେ। ଦକ୍ଷତା ବଢ଼ାନ୍ତୁ ଓ ବଡ଼ ବିପଦ ନେବା ପୂର୍ବରୁ ଯୋଜନା କରନ୍ତୁ।
w_serve || Paid work under other people, which the old book looks down on. Today that is an ordinary job. || दूसरों के अधीन नौकरी, जिसे पुराना ग्रंथ छोटा मानता है। आज यह एक सामान्य नौकरी है। || ଅନ୍ୟଙ୍କ ଅଧୀନରେ ଚାକିରି, ଯାହାକୁ ପୁରୁଣା ଗ୍ରନ୍ଥ ଛୋଟ ମାନେ। ଆଜି ଏହା ଏକ ସାଧାରଣ ଚାକିରି।
w_dull || Study may need extra effort and steady habits. It is not a measure of your intelligence. || पढ़ाई में ज़्यादा मेहनत और नियमित आदत लग सकती है। यह आपकी बुद्धि का माप नहीं है। || ପାଠପଢ଼ାରେ ଅଧିକ ପରିଶ୍ରମ ଓ ନିୟମିତ ଅଭ୍ୟାସ ଲାଗିପାରେ। ଏହା ଆପଣଙ୍କ ବୁଦ୍ଧିର ମାପ ନୁହେଁ।
w_respect || Blame or disrespect from others at times. It is about how people may act, not about your worth. || कभी-कभी दूसरों से दोष या अनादर। यह लोगों के व्यवहार की बात है, आपके मूल्य की नहीं। || ବେଳେବେଳେ ଅନ୍ୟଙ୍କଠାରୁ ଦୋଷ ବା ଅନାଦର। ଏହା ଲୋକଙ୍କ ବ୍ୟବହାର କଥା, ଆପଣଙ୍କ ମୂଲ୍ୟର ନୁହେଁ।
w_sad || Low spirits or little comfort at times. It need not last. If sadness stays, talk to someone you trust. || कभी-कभी उदासी या कम सुख। यह हमेशा रहे, ज़रूरी नहीं। उदासी बनी रहे तो किसी भरोसेमंद से बात करें। || ବେଳେବେଳେ ମନଦୁଃଖ ବା କମ୍ ସୁଖ। ଏହା ସବୁଦିନ ରହିବ ବୋଲି ନୁହେଁ। ମନଦୁଃଖ ଲାଗି ରହିଲେ ବିଶ୍ୱାସୀ ଲୋକଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ।
w_faith || Doubt about religion, which the old book counts as a fault. That is the view of its time. || धर्म पर संदेह, जिसे पुराना ग्रंथ दोष मानता है। यह उस समय की सोच है। || ଧର୍ମ ଉପରେ ସନ୍ଦେହ, ଯାହାକୁ ପୁରୁଣା ଗ୍ରନ୍ଥ ଦୋଷ ମାନେ। ଏହା ସେହି ସମୟର ଭାବନା।
w_nature || Old books draw people in strong colours. Millions share this sign or star, so take it as a habit to watch, not a verdict. || पुराने ग्रंथ लोगों का चित्र गहरे रंगों में खींचते हैं। यह राशि या नक्षत्र करोड़ों लोगों का है, इसलिए इसे ध्यान रखने की आदत मानें, फ़ैसला नहीं। || ପୁରୁଣା ଗ୍ରନ୍ଥ ଲୋକଙ୍କୁ ଗାଢ଼ ରଙ୍ଗରେ ଆଙ୍କେ। ଏହି ରାଶି ବା ନକ୍ଷତ୍ର କୋଟି କୋଟି ଲୋକଙ୍କର, ତେଣୁ ଏହାକୁ ଧ୍ୟାନ ଦେବାର ଅଭ୍ୟାସ ଭାବନ୍ତୁ, ରାୟ ନୁହେଁ।
w_chma || Rough trades, and friction with the mother. The old book lists trades of its own time; it does not fix yours. || कठोर धंधे, और माता से अनबन। पुराना ग्रंथ अपने समय के धंधे गिनाता है; वह आपका काम तय नहीं करता। || କଠୋର ବେପାର, ଓ ମାତାଙ୍କ ସହ ମନାନ୍ତର। ପୁରୁଣା ଗ୍ରନ୍ଥ ନିଜ ସମୟର ବେପାର ଗଣାଏ; ଏହା ଆପଣଙ୍କ କାମ ସ୍ଥିର କରେ ନାହିଁ।
w_mangal || This is the old verse's claim, not a proven fact. About one chart in five has it, and nobody can know from a chart who dies first. || यह पुराने श्लोक का दावा है, सिद्ध तथ्य नहीं। लगभग पाँच में से एक कुंडली में यह होता है, और किसकी मृत्यु पहले होगी, यह कुंडली से कोई नहीं जान सकता। || ଏହା ପୁରୁଣା ଶ୍ଲୋକର ଦାବି, ପ୍ରମାଣିତ ତଥ୍ୟ ନୁହେଁ। ପ୍ରାୟ ପାଞ୍ଚଟିରୁ ଗୋଟିଏ କୁଣ୍ଡଳୀରେ ଏହା ଥାଏ, ଓ କାହାର ମୃତ୍ୟୁ ଆଗ ହେବ, ତାହା କୁଣ୍ଡଳୀରୁ କେହି ଜାଣିପାରିବେ ନାହିଁ।
w_md || The book lists the worst a hard period can bring. Read it as pressure, and take care with health, money and legal matters. The events named need not happen. || ग्रंथ कठिन समय की सबसे बुरी बातें गिनाता है। इसे दबाव का समय समझें, और सेहत, पैसे व कानूनी मामलों में सावधान रहें। लिखी घटनाएँ हों ही, ज़रूरी नहीं। || ଗ୍ରନ୍ଥ କଷ୍ଟ ସମୟର ସବୁଠାରୁ ଖରାପ କଥା ଗଣାଏ। ଏହାକୁ ଚାପର ସମୟ ଭାବନ୍ତୁ, ଓ ସ୍ୱାସ୍ଥ୍ୟ, ଟଙ୍କା ଓ ଆଇନଗତ କଥାରେ ସାବଧାନ ରୁହନ୍ତୁ। ଲେଖାଥିବା ଘଟଣା ନିଶ୍ଚୟ ଘଟିବ ବୋଲି ନୁହେଁ।
w_Su || This passes in about a month, and everyone gets this turn. Read it as strain, not as the exact events named. || यह लगभग एक महीने में बीत जाता है, और यह बारी सबकी आती है। इसे तनाव समझें, लिखी घटनाएँ नहीं। || ଏହା ପ୍ରାୟ ଏକ ମାସରେ ବିତିଯାଏ, ଓ ଏହି ପାଳି ସମସ୍ତଙ୍କର ଆସେ। ଏହାକୁ ଚାପ ଭାବନ୍ତୁ, ଲେଖାଥିବା ଘଟଣା ନୁହେଁ।
w_Ma || This usually passes in about six weeks, and everyone gets this turn. Read it as strain, not as the exact events named. || यह आमतौर पर लगभग छह हफ़्ते में बीत जाता है, और यह बारी सबकी आती है। इसे तनाव समझें, लिखी घटनाएँ नहीं। || ଏହା ସାଧାରଣତଃ ପ୍ରାୟ ଛଅ ସପ୍ତାହରେ ବିତିଯାଏ, ଓ ଏହି ପାଳି ସମସ୍ତଙ୍କର ଆସେ। ଏହାକୁ ଚାପ ଭାବନ୍ତୁ, ଲେଖାଥିବା ଘଟଣା ନୁହେଁ।
w_Ju || This lasts about a year, and everyone gets this turn. Read it as strain, not as the exact events named. || यह लगभग एक साल रहता है, और यह बारी सबकी आती है। इसे तनाव समझें, लिखी घटनाएँ नहीं। || ଏହା ପ୍ରାୟ ଏକ ବର୍ଷ ରହେ, ଓ ଏହି ପାଳି ସମସ୍ତଙ୍କର ଆସେ। ଏହାକୁ ଚାପ ଭାବନ୍ତୁ, ଲେଖାଥିବା ଘଟଣା ନୁହେଁ।
w_Sa || This lasts about two and a half years, and everyone gets this turn. Read it as strain, not as the exact events named. || यह लगभग ढाई साल रहता है, और यह बारी सबकी आती है। इसे तनाव समझें, लिखी घटनाएँ नहीं। || ଏହା ପ୍ରାୟ ଅଢ଼େଇ ବର୍ଷ ରହେ, ଓ ଏହି ପାଳି ସମସ୍ତଙ୍କର ଆସେ। ଏହାକୁ ଚାପ ଭାବନ୍ତୁ, ଲେଖାଥିବା ଘଟଣା ନୁହେଁ।
w_turn || These turns come to everyone. Read a hard line as strain, not as the exact events named. || ये बारियाँ सबकी आती हैं। कठोर पंक्ति को तनाव समझें, लिखी घटनाएँ नहीं। || ଏହି ପାଳି ସମସ୍ତଙ୍କର ଆସେ। କଠୋର ଧାଡ଼ିକୁ ଚାପ ଭାବନ୍ତୁ, ଲେଖାଥିବା ଘଟଣା ନୁହେଁ।
amL || am || रात-सुबह (AM) || ରାତି-ସକାଳ (AM)
pmL || pm || दिन-शाम (PM) || ଦିନ-ସନ୍ଧ୍ୟା (PM)
groom || Groom || वर || ବର
bride || Bride || वधू || କନ୍ୟା
choose || Enter birth details || जन्म विवरण भरें || ଜନ୍ମ ବିବରଣୀ ଦିଅନ୍ତୁ
mGo || Match the charts || मिलान करें || ମେଳ କରନ୍ତୁ
mBoth || Enter both people's details first. || पहले दोनों का विवरण भरें। || ପ୍ରଥମେ ଦୁହିଁଙ୍କ ବିବରଣୀ ଦିଅନ୍ତୁ।
mAdult || Marriage matching is only for adults. Both people must be 18 or older. || विवाह मिलान केवल वयस्कों के लिए है। दोनों की उम्र 18 या अधिक होनी चाहिए। || ବିବାହ ମେଳ କେବଳ ବୟସ୍କଙ୍କ ପାଇଁ। ଦୁହିଁଙ୍କ ବୟସ 18 ବା ଅଧିକ ହେବା ଦରକାର।
mScore || {0} out of 36 || 36 में से {0} गुण || 36ରୁ {0} ଗୁଣ
mv3 || An excellent match by the traditional count. || पारंपरिक गिनती से उत्तम मिलान। || ପାରମ୍ପରିକ ଗଣନା ଅନୁସାରେ ଉତ୍ତମ ମେଳ।
mv2 || A good match by the traditional count. || पारंपरिक गिनती से अच्छा मिलान। || ପାରମ୍ପରିକ ଗଣନା ଅନୁସାରେ ଭଲ ମେଳ।
mv1 || An acceptable match. Tradition asks for at least 18. || स्वीकार्य मिलान। परंपरा कम से कम 18 माँगती है। || ଗ୍ରହଣଯୋଗ୍ୟ ମେଳ। ପରମ୍ପରା ଅତି କମରେ 18 ମାଗେ।
mv0 || Below 18, which tradition considers low. || 18 से कम, जिसे परंपरा कम मानती है। || 18ରୁ କମ୍, ଯାହାକୁ ପରମ୍ପରା କମ୍ ମାନେ।
mParts || The eight parts || आठ कूट || ଆଠଟି କୂଟ
k_varna || Varna: outlook on work and duty. It comes from the Moon sign, not from family or caste. || वर्ण: काम और कर्तव्य के प्रति सोच। यह चंद्र राशि से है, परिवार या जाति से नहीं। || ବର୍ଣ୍ଣ: କାମ ଓ କର୍ତ୍ତବ୍ୟ ପ୍ରତି ଦୃଷ୍ଟିଭଙ୍ଗୀ। ଏହା ଚନ୍ଦ୍ର ରାଶିରୁ, ପରିବାର ବା ଜାତିରୁ ନୁହେଁ।
k_vashya || Vashya: attraction and influence on each other. || वश्य: एक-दूसरे पर आकर्षण और प्रभाव। || ବଶ୍ୟ: ପରସ୍ପର ପ୍ରତି ଆକର୍ଷଣ ଓ ପ୍ରଭାବ।
k_tara || Tara: well-being and luck together. || तारा: साथ में कुशलता और भाग्य। || ତାରା: ଏକାଠି ମଙ୍ଗଳ ଓ ଭାଗ୍ୟ।
k_yoni || Yoni: physical closeness and comfort. || योनि: शारीरिक निकटता और सहजता। || ଯୋନି: ଶାରୀରିକ ନିକଟତା ଓ ସହଜତା।
k_maitri || Graha maitri: friendship of minds. || ग्रह मैत्री: मन की मित्रता। || ଗ୍ରହ ମୈତ୍ରୀ: ମନର ବନ୍ଧୁତା।
k_gana || Gana: temperament and daily nature. || गण: स्वभाव और रोज़ का व्यवहार। || ଗଣ: ସ୍ୱଭାବ ଓ ନିତିଦିନିଆ ବ୍ୟବହାର।
k_bhakoot || Bhakoot: family life and prosperity. || भकूट: पारिवारिक जीवन और समृद्धि। || ଭକୂଟ: ପାରିବାରିକ ଜୀବନ ଓ ସମୃଦ୍ଧି।
k_nadi || Nadi: tradition links it to health and children. It is not a medical test. || नाड़ी: परंपरा इसे सेहत और संतान से जोड़ती है। यह चिकित्सकीय जाँच नहीं है। || ନାଡ଼ୀ: ପରମ୍ପରା ଏହାକୁ ସ୍ୱାସ୍ଥ୍ୟ ଓ ସନ୍ତାନ ସହ ଯୋଡ଼େ। ଏହା ଡାକ୍ତରୀ ପରୀକ୍ଷା ନୁହେଁ।
mWatch || What tradition checks first || परंपरा सबसे पहले क्या देखती है || ପରମ୍ପରା ପ୍ରଥମେ କ'ଣ ଦେଖେ
nadi0 || Nadi dosha: both have the same nadi. Families often ask a priest about this one. || नाड़ी दोष: दोनों की नाड़ी एक है। परिवार अक्सर इस पर पंडित से पूछते हैं। || ନାଡ଼ୀ ଦୋଷ: ଦୁହିଁଙ୍କ ନାଡ଼ୀ ଏକା। ପରିବାର ପ୍ରାୟ ଏ ବିଷୟରେ ପଣ୍ଡିତଙ୍କୁ ପଚାରନ୍ତି।
nadiX || Same nadi, but a traditional exception applies, so the dosha is treated as cancelled. || नाड़ी एक है, पर पारंपरिक अपवाद लागू है, इसलिए दोष कटा हुआ माना जाता है। || ନାଡ଼ୀ ଏକା, କିନ୍ତୁ ପାରମ୍ପରିକ ବ୍ୟତିକ୍ରମ ଲାଗୁ, ତେଣୁ ଦୋଷ କଟିଯାଇଛି ବୋଲି ମନାଯାଏ।
nadi1 || No nadi dosha. || नाड़ी दोष नहीं है। || ନାଡ଼ୀ ଦୋଷ ନାହିଁ।
bh0 || Bhakoot dosha: the two Moon signs stand in a difficult count. || भकूट दोष: दोनों चंद्र राशियाँ कठिन गिनती में हैं। || ଭକୂଟ ଦୋଷ: ଦୁଇ ଚନ୍ଦ୍ର ରାଶି କଷ୍ଟକର ଗଣନାରେ ଅଛି।
bhX || Bhakoot count is difficult, but the sign rulers are friends or the same, so it is treated as cancelled. || भकूट की गिनती कठिन है, पर राशि स्वामी मित्र या एक ही हैं, इसलिए दोष कटा हुआ माना जाता है। || ଭକୂଟ ଗଣନା କଷ୍ଟକର, କିନ୍ତୁ ରାଶି ଅଧିପତି ବନ୍ଧୁ ବା ଏକା, ତେଣୁ ଦୋଷ କଟିଯାଇଛି ବୋଲି ମନାଯାଏ।
bh1 || No bhakoot dosha. || भकूट दोष नहीं है। || ଭକୂଟ ଦୋଷ ନାହିଁ।
mg0 || Mangal dosha: neither has it. || मंगल दोष: दोनों में नहीं है। || ମଙ୍ଗଳ ଦୋଷ: ଦୁହିଁଙ୍କର ନାହିଁ।
mg2 || Mangal dosha: both have it, which cancels it. || मंगल दोष: दोनों में है, इसलिए रद्द हो जाता है। || ମଙ୍ଗଳ ଦୋଷ: ଦୁହିଁଙ୍କର ଅଛି, ତେଣୁ ରଦ୍ଦ ହୁଏ।
mg1 || Mangal dosha: only the {0} has it, so it is not cancelled. The verses say the spouse dies first. || मंगल दोष: केवल {0} में है, इसलिए रद्द नहीं होता। श्लोक कहते हैं कि जीवनसाथी की मृत्यु पहले होती है। || ମଙ୍ଗଳ ଦୋଷ: କେବଳ {0}ଙ୍କର ଅଛି, ତେଣୁ ରଦ୍ଦ ହୁଏ ନାହିଁ। ଶ୍ଲୋକ କହେ ଯେ ଜୀବନସାଥୀଙ୍କ ମୃତ୍ୟୁ ଆଗ ହୁଏ।
mg1x || Mangal dosha: only by later custom or in a cancelled form, not by the old verses. || मंगल दोष: केवल बाद की परंपरा से या रद्द रूप में है, पुराने श्लोकों से नहीं। || ମଙ୍ଗଳ ଦୋଷ: କେବଳ ପରବର୍ତ୍ତୀ ପରମ୍ପରାରୁ ବା ରଦ୍ଦ ରୂପରେ ଅଛି, ପୁରୁଣା ଶ୍ଲୋକରୁ ନୁହେଁ।
mEach || Marriage in each chart || हर कुंडली में विवाह || ପ୍ରତ୍ୟେକ କୁଣ୍ଡଳୀରେ ବିବାହ
mYears || Good years for both || दोनों के लिए अच्छे साल || ଦୁହିଁଙ୍କ ପାଇଁ ଭଲ ବର୍ଷ
mNoY || No strongly favourable stretch is shared in the next 8 years. This does not mean you should wait. || अगले 8 सालों में दोनों का कोई ख़ास शुभ समय साथ नहीं पड़ता। इसका अर्थ यह नहीं कि रुकना चाहिए। || ଆଗାମୀ 8 ବର୍ଷରେ ଦୁହିଁଙ୍କ ବିଶେଷ ଶୁଭ ସମୟ ଏକାଠି ପଡ଼ୁନାହିଁ। ଏହାର ଅର୍ଥ ନୁହେଁ ଯେ ଅପେକ୍ଷା କରିବା ଉଚିତ୍।
mDates || Auspicious wedding dates || विवाह के शुभ मुहूर्त || ବିବାହର ଶୁଭ ମୁହୂର୍ତ୍ତ
mFind || Finding dates… || तारीख़ें खोजी जा रही हैं… || ତାରିଖ ଖୋଜା ଚାଲିଛି…
mDateT || These days pass the usual wedding rules and suit both birth stars. Times are for {0}. || ये दिन विवाह के सामान्य नियमों पर खरे हैं और दोनों के नक्षत्रों के अनुकूल हैं। समय {0} के लिए है। || ଏହି ଦିନ ବିବାହର ସାଧାରଣ ନିୟମ ପୂରଣ କରେ ଓ ଦୁହିଁଙ୍କ ନକ୍ଷତ୍ର ପାଇଁ ଅନୁକୂଳ। ସମୟ {0} ପାଇଁ।
mBest || Best || सर्वोत्तम || ସର୍ବୋତ୍ତମ
mLagna || Good rising sign {0}: {1} || शुभ लग्न {0}: {1} || ଶୁଭ ଲଗ୍ନ {0}: {1}
nextDay || next day || अगले दिन || ପର ଦିନ
mNoD || No date in the next three years passes every rule for both. A priest can suggest exceptions. || अगले तीन सालों में कोई तारीख़ दोनों के लिए सभी नियमों पर खरी नहीं उतरती। पंडित अपवाद बता सकते हैं। || ଆଗାମୀ ତିନି ବର୍ଷରେ କୌଣସି ତାରିଖ ଦୁହିଁଙ୍କ ପାଇଁ ସବୁ ନିୟମ ପୂରଣ କରୁନାହିଁ। ପଣ୍ଡିତ ବ୍ୟତିକ୍ରମ କହିପାରିବେ।
mPriest || Almanacs differ, so please confirm the final date and time with your family priest and local panjika. || पंचांगों में अंतर होता है, इसलिए अंतिम तारीख़ और समय अपने पंडित और स्थानीय पंचांग से पक्का करें। || ପଞ୍ଜିକାରେ ଭିନ୍ନତା ଥାଏ, ତେଣୁ ଶେଷ ତାରିଖ ଓ ସମୟ ନିଜ ପଣ୍ଡିତ ଓ ସ୍ଥାନୀୟ ପଞ୍ଜିକାରୁ ନିଶ୍ଚିତ କରନ୍ତୁ।
mNote || This is only what traditional astrology suggests. A score cannot measure love, respect or character, and many happy couples score low. Marry only by both people's free choice. || यह केवल पारंपरिक ज्योतिष का सुझाव है। अंक प्रेम, सम्मान या चरित्र नहीं माप सकते, और बहुत से सुखी जोड़ों के अंक कम होते हैं। विवाह केवल दोनों की अपनी मर्ज़ी से करें। || ଏହା କେବଳ ପାରମ୍ପରିକ ଜ୍ୟୋତିଷର ପରାମର୍ଶ। ଅଙ୍କ ଭଲପାଇବା, ସମ୍ମାନ ବା ଚରିତ୍ର ମାପିପାରେ ନାହିଁ, ଓ ଅନେକ ସୁଖୀ ଦମ୍ପତିଙ୍କ ଅଙ୍କ କମ୍ ଥାଏ। ବିବାହ କେବଳ ଦୁହିଁଙ୍କ ନିଜ ଇଚ୍ଛାରେ କରନ୍ତୁ।
mUnk || A birth time is missing. If the Moon changed its star or sign that day, choose the part of the day below; the score can change with it. || एक जन्म समय नहीं है। उस दिन चंद्र ने नक्षत्र या राशि बदली हो तो नीचे दिन का हिस्सा चुनें; उससे अंक बदल सकते हैं। || ଗୋଟିଏ ଜନ୍ମ ସମୟ ନାହିଁ। ସେଦିନ ଚନ୍ଦ୍ର ନକ୍ଷତ୍ର ବା ରାଶି ବଦଳାଇଥିଲେ ତଳେ ଦିନର ଭାଗ ବାଛନ୍ତୁ; ଏହାଦ୍ୱାରା ଅଙ୍କ ବଦଳିପାରେ।
techT || Books and method || ग्रंथ और विधि || ଗ୍ରନ୍ଥ ଓ ପଦ୍ଧତି
tech1 || Books: Brihat Parashara Hora Shastra or BPHS (ch. 24 house lords, ch. 34 and 41 yogas, ch. 47 periods, ashtakavarga), Phaladeepika (ch. 6, 7 and 18 yogas, ch. 8 planets in houses, ch. 9 signs, ch. 26 movements), Brihat Samhita and Brihat Jataka (birth stars, wedding stars). They were read in English translation and are retold in short, plain words. Where a verse gives two results, the app picks the one that fits your chart. Fields of work and some vedha pairs follow the commonly taught version. || ग्रंथ: बृहत् पाराशर होरा शास्त्र (अध्याय 24 भावेश, 34 और 41 योग, अध्याय 47 दशा, अष्टकवर्ग), फलदीपिका (अध्याय 6, 7, 18 योग, 8 भावों में ग्रह, 9 राशि, 26 गोचर), बृहत् संहिता और बृहत् जातक (जन्म नक्षत्र, विवाह नक्षत्र)। इन्हें अंग्रेज़ी अनुवाद में पढ़कर छोटे, सीधे शब्दों में लिखा गया है। जहाँ श्लोक दो फल देता है, वहाँ ऐप आपकी कुंडली वाला फल चुनता है। काम के क्षेत्र और कुछ वेध प्रचलित रूप से हैं। || ଗ୍ରନ୍ଥ: ବୃହତ୍ ପାରାଶର ହୋରା ଶାସ୍ତ୍ର (ଅଧ୍ୟାୟ 24 ଭାବେଶ, 34 ଓ 41 ଯୋଗ, ଅଧ୍ୟାୟ 47 ଦଶା, ଅଷ୍ଟକବର୍ଗ), ଫଳଦୀପିକା (ଅଧ୍ୟାୟ 6, 7, 18 ଯୋଗ, 8 ଭାବରେ ଗ୍ରହ, 9 ରାଶି, 26 ଗୋଚର), ବୃହତ୍ ସଂହିତା ଓ ବୃହତ୍ ଜାତକ (ଜନ୍ମ ନକ୍ଷତ୍ର, ବିବାହ ନକ୍ଷତ୍ର)। ଏଗୁଡ଼ିକୁ ଇଂରାଜୀ ଅନୁବାଦରେ ପଢ଼ି ଛୋଟ, ସିଧା ଶବ୍ଦରେ ଲେଖାଯାଇଛି। ଯେଉଁଠାରେ ଶ୍ଲୋକ ଦୁଇଟି ଫଳ ଦିଏ, ଆପ୍ ଆପଣଙ୍କ କୁଣ୍ଡଳୀ ସହ ମିଳୁଥିବା ଫଳ ବାଛେ। କାମର କ୍ଷେତ୍ର ଓ କିଛି ବେଧ ପ୍ରଚଳିତ ରୂପରେ ଅଛି।
tech2 || Method: Lahiri ayanamsa, whole-sign houses, mean Rahu and Ketu, Vimshottari years of 365.25 days. Births outside India use the birthplace's own clock, with past clock changes taken from this device's time zone records. In India IST is UTC+5:30. For Indian births from September 1942 to October 1945, Indian clocks ran one hour ahead; subtract that hour. Good, Mixed and Weak, the advice and the better times are this app's own summary. Full Shadbala is calculated only for the Sun and Moon, on the Past life tab. || विधि: लाहिरी अयनांश, पूर्ण राशि भाव, मध्यम राहु-केतु, 365.25 दिन का विंशोत्तरी वर्ष। भारत के बाहर के जन्म में वहीं की घड़ी ली जाती है और घड़ी के पुराने बदलाव इस फ़ोन या कंप्यूटर के रिकॉर्ड से आते हैं। भारत में IST यानी UTC+5:30। सितंबर 1942 से अक्टूबर 1945 तक भारत की घड़ियाँ एक घंटा आगे थीं; वह घंटा घटाएँ। अच्छा, मिला-जुला, कमज़ोर, सलाह और बेहतर समय इस ऐप का अपना सार है। पूरा षड्बल केवल सूर्य और चंद्र का, पूर्वजन्म वाले भाग के लिए निकाला गया है। || ପଦ୍ଧତି: ଲାହିରୀ ଅୟନାଂଶ, ପୂର୍ଣ୍ଣ ରାଶି ଭାବ, ମଧ୍ୟମ ରାହୁ-କେତୁ, 365.25 ଦିନର ବିଂଶୋତ୍ତରୀ ବର୍ଷ। ଭାରତ ବାହାରର ଜନ୍ମରେ ସେଠାକାର ଘଣ୍ଟା ନିଆଯାଏ ଓ ଘଣ୍ଟାର ପୁରୁଣା ପରିବର୍ତ୍ତନ ଏହି ଫୋନ ବା କମ୍ପ୍ୟୁଟରର ରେକର୍ଡରୁ ଆସେ। ଭାରତରେ IST ଅର୍ଥାତ୍ UTC+5:30। ସେପ୍ଟେମ୍ବର 1942ରୁ ଅକ୍ଟୋବର 1945 ଯାଏ ଭାରତର ଘଣ୍ଟା ଏକ ଘଣ୍ଟା ଆଗରେ ଥିଲା; ସେହି ଘଣ୍ଟା କମାନ୍ତୁ। ଭଲ, ମିଶ୍ରିତ, ଦୁର୍ବଳ, ପରାମର୍ଶ ଓ ଭଲ ସମୟ ଏହି ଆପର ନିଜ ସାରାଂଶ। ପୂରା ଷଡ଼୍‌ବଳ କେବଳ ସୂର୍ଯ୍ୟ ଓ ଚନ୍ଦ୍ରଙ୍କର, ପୂର୍ବଜନ୍ମ ଅଂଶ ପାଇଁ ଗଣନା ହୋଇଛି।
tech3 || Matching: ashtakoota tables as commonly published; vashya and yoni points differ slightly between books. Wedding dates use the 11 marriage stars of Brihat Samhita ch. 100 and avoid Chaturmas, Kharmas, extra months, rikta tithis, Amavasya, Vishti, Vyatipata, Vaidhriti, and hidden Jupiter or Venus. || मिलान: अष्टकूट की प्रचलित सारणियाँ; वश्य और योनि के अंक ग्रंथों में थोड़े अलग हैं। तारीख़ों में बृहत् संहिता अध्याय 100 के 11 विवाह नक्षत्र लिए गए हैं और चातुर्मास, खरमास, अधिक मास, रिक्ता तिथि, अमावस्या, विष्टि, व्यतीपात, वैधृति तथा गुरु-शुक्र अस्त छोड़े गए हैं। || ମେଳ: ଅଷ୍ଟକୂଟର ପ୍ରଚଳିତ ସାରଣୀ; ବଶ୍ୟ ଓ ଯୋନିର ଅଙ୍କ ଗ୍ରନ୍ଥରେ ଟିକେ ଅଲଗା। ତାରିଖ ପାଇଁ ବୃହତ୍ ସଂହିତା ଅଧ୍ୟାୟ 100ର 11ଟି ବିବାହ ନକ୍ଷତ୍ର ନିଆଯାଇଛି ଓ ଚାତୁର୍ମାସ୍ୟ, ଖରମାସ, ଅଧିକ ମାସ, ରିକ୍ତା ତିଥି, ଅମାବାସ୍ୟା, ବିଷ୍ଟି, ବ୍ୟତୀପାତ, ବୈଧୃତି ଓ ଗୁରୁ-ଶୁକ୍ର ଅସ୍ତ ଛାଡ଼ି ଦିଆଯାଇଛି।
tech4 || Left out: only words that say your own life will be short, or that your life is in danger. "Wife" is written as "spouse" and "son" mostly as "child", so the reading fits everyone, "king" is often written as "ruler" or "government", and caste words are not used. Everything else is given as the book has it: disease, poverty, theft, affairs, childlessness, and loss of spouse, parents or children. These are the books' views, not proven facts. Lines marked "In plain words" are this app's own explanation, not part of the verse. || छोड़ा गया: केवल वे शब्द जो आपकी अपनी आयु कम या आपके जीवन को ख़तरा बताते हैं। "पत्नी" को "जीवनसाथी" और "पुत्र" को अधिकतर "संतान" लिखा गया है, ताकि फल सबके लिए हो, "राजा" को अक्सर "शासक" या "सरकार", और जाति के शब्द नहीं लिए गए। बाकी सब ग्रंथ जैसा है: रोग, ग़रीबी, चोरी, पराए संबंध, संतानहीनता, और जीवनसाथी, माता-पिता या संतान की हानि। ये ग्रंथों के विचार हैं, सिद्ध तथ्य नहीं। "सीधे शब्दों में" वाली पंक्तियाँ इस ऐप की अपनी व्याख्या हैं, श्लोक का भाग नहीं। || ଛାଡ଼ି ଦିଆଯାଇଛି: କେବଳ ସେହି ଶବ୍ଦ ଯାହା ଆପଣଙ୍କ ନିଜ ଆୟୁ କମ୍ ବା ଜୀବନ ବିପଦରେ ବୋଲି କହେ। "ପତ୍ନୀ"କୁ "ଜୀବନସାଥୀ" ଓ "ପୁଅ"କୁ ଅଧିକାଂଶ "ସନ୍ତାନ" ଲେଖାଯାଇଛି, ଯାହା ସମସ୍ତଙ୍କ ପାଇଁ ଖାପ ଖାଏ, "ରାଜା"କୁ ଅନେକ ସମୟରେ "ଶାସକ" ବା "ସରକାର", ଓ ଜାତିର ଶବ୍ଦ ନିଆଯାଇ ନାହିଁ। ବାକି ସବୁ ଗ୍ରନ୍ଥ ଭଳି: ରୋଗ, ଦାରିଦ୍ର୍ୟ, ଚୋରି, ପର ସମ୍ପର୍କ, ସନ୍ତାନହୀନତା, ଓ ଜୀବନସାଥୀ, ମାତା-ପିତା ବା ସନ୍ତାନ ହାନି। ଏହା ଗ୍ରନ୍ଥର ମତ, ପ୍ରମାଣିତ ତଥ୍ୟ ନୁହେଁ। "ସିଧା କଥାରେ" ଥିବା ଧାଡ଼ିଗୁଡ଼ିକ ଏହି ଆପର ନିଜ ବ୍ୟାଖ୍ୟା, ଶ୍ଲୋକର ଅଂଶ ନୁହେଁ।
tech5 || Credits: Astronomy Engine by Don Cross (MIT). Places from GeoNames (CC BY 4.0). Star positions from the Hipparcos catalogue through d3-celestial by Olaf Frohn (BSD-3). Milky Way: NASA's Scientific Visualization Studio / Ernie Wright, from ESA Gaia data. Source Serif 4, Noto Serif Devanagari and Noto Serif Oriya fonts (SIL OFL). || श्रेय: Astronomy Engine, Don Cross (MIT)। स्थान GeoNames से (CC BY 4.0)। फ़ॉन्ट Source Serif 4, Noto Serif Devanagari और Noto Serif Oriya (SIL OFL)। तारों की जगहें: Hipparcos सूची, d3-celestial, Olaf Frohn (BSD-3)। आकाशगंगा: NASA's Scientific Visualization Studio / Ernie Wright, ESA Gaia। || ଶ୍ରେୟ: Astronomy Engine, Don Cross (MIT)। ସ୍ଥାନ GeoNamesରୁ (CC BY 4.0)। ଫଣ୍ଟ Source Serif 4, Noto Serif Devanagari ଓ Noto Serif Oriya (SIL OFL)। ତାରାଙ୍କ ସ୍ଥାନ: Hipparcos ସୂଚୀ, d3-celestial, Olaf Frohn (BSD-3)। ଆକାଶଗଙ୍ଗା: NASA's Scientific Visualization Studio / Ernie Wright, ESA Gaia।
h1 || health || सेहत || ସ୍ୱାସ୍ଥ୍ୟ
h2 || money || पैसा || ଟଙ୍କା
h3 || effort || मेहनत || ପରିଶ୍ରମ
h4 || home || घर || ଘର
h5 || study || पढ़ाई || ପଢ଼ା
h6 || competition || मुक़ाबला || ପ୍ରତିଯୋଗିତା
h7 || partnership || साझेदारी || ସାଥୀ
h8 || sudden change || अचानक बदलाव || ହଠାତ୍ ପରିବର୍ତ୍ତନ
h9 || fortune || भाग्य || ଭାଗ୍ୟ
h10 || career || करियर || କ୍ୟାରିୟର
h11 || income || आय || ଆୟ
h12 || distant places || दूर के स्थान || ଦୂର ସ୍ଥାନ
nPast || Past life || पूर्वजन्म || ପୂର୍ବଜନ୍ମ
pSub || Four old books on the life before this one. Under every answer is the book, chapter and verse it comes from. || इस जीवन से पहले के जीवन पर चार पुराने ग्रंथ। हर उत्तर के नीचे लिखा है कि वह किस ग्रंथ, अध्याय और श्लोक से है। || ଏହି ଜୀବନ ପୂର୍ବର ଜୀବନ ବିଷୟରେ ଚାରୋଟି ପୁରୁଣା ଗ୍ରନ୍ଥ। ପ୍ରତି ଉତ୍ତର ତଳେ ଲେଖାଅଛି ତାହା କେଉଁ ଗ୍ରନ୍ଥ, ଅଧ୍ୟାୟ ଓ ଶ୍ଳୋକରୁ।
pSrc || Source || स्रोत || ଉତ୍ସ
pWhy || Why || क्यों || କାହିଁକି
pSrcK || Karma Vipaka Samhita, chapter {0} || कर्मविपाक संहिता, अध्याय {0} || କର୍ମବିପାକ ସଂହିତା, ଅଧ୍ୟାୟ {0}
pSrcB || Brihat Jataka, chapter 25, verse 14 || बृहत् जातक, अध्याय 25, श्लोक 14 || ବୃହତ୍ ଜାତକ, ଅଧ୍ୟାୟ 25, ଶ୍ଳୋକ 14
pSrcP || Phaladeepika, {0} || फलदीपिका, {0} || ଫଳଦୀପିକା, {0}
pV1 || chapter {0}, verse {1} || अध्याय {0}, श्लोक {1} || ଅଧ୍ୟାୟ {0}, ଶ୍ଳୋକ {1}
pV2 || chapter {0}, verses {1} || अध्याय {0}, श्लोक {1} || ଅଧ୍ୟାୟ {0}, ଶ୍ଳୋକ {1}
pStory || The story of your last life || आपके पिछले जीवन की कथा || ଆପଣଙ୍କ ପୂର୍ବ ଜୀବନର କଥା
pLead || When you were born, the Moon was in the star {0}, pada {1}. The Karma Vipaka Samhita tells one past life for everyone born then. This is who you were: || आपके जन्म के समय चंद्र {0} नक्षत्र के चरण {1} में था। कर्मविपाक संहिता इस समय जन्मे सभी लोगों का एक ही पूर्वजन्म बताती है। आप यह थे: || ଆପଣଙ୍କ ଜନ୍ମ ବେଳେ ଚନ୍ଦ୍ର {0} ନକ୍ଷତ୍ରର ପାଦ {1}ରେ ଥିଲେ। କର୍ମବିପାକ ସଂହିତା ଏହି ସମୟରେ ଜନ୍ମିତ ସମସ୍ତଙ୍କର ଗୋଟିଏ ପୂର୍ବଜନ୍ମ କହେ। ଆପଣ ଏହି ଲୋକ ଥିଲେ:
pThen || What happened after that death || उस मृत्यु के बाद क्या हुआ || ସେହି ମୃତ୍ୟୁ ପରେ କ'ଣ ହେଲା
pThenI || The book says the soul went through these, one after another: || ग्रंथ कहता है कि आत्मा एक के बाद एक इनसे गुज़री: || ଗ୍ରନ୍ଥ କହେ, ଆତ୍ମା ଗୋଟିଏ ପରେ ଗୋଟିଏ ଏସବୁ ଦେଇ ଗଲା:
pNow || Now, born human again || अब फिर मनुष्य जन्म || ଏବେ ପୁଣି ମଣିଷ ଜନ୍ମ
pGift || The book gives this life: {0} || ग्रंथ इस जीवन को देता है: {0} || ଗ୍ରନ୍ଥ ଏହି ଜୀବନକୁ ଦିଏ: {0}
pHard || What the book says you suffer for it || ग्रंथ के अनुसार इसका दुख || ଗ୍ରନ୍ଥ ଅନୁସାରେ ଏହାର ଦୁଃଖ
pHardN || The book speaks to a man, so a woman should read "husband" for "wife". It treats having no son as the main punishment. || ग्रंथ पुरुष से बात करता है, इसलिए स्त्री "पत्नी" की जगह "पति" पढ़े। वह पुत्र न होने को मुख्य दंड मानता है। || ଗ୍ରନ୍ଥ ପୁରୁଷଙ୍କୁ କହେ, ତେଣୁ ମହିଳାମାନେ "ପତ୍ନୀ" ବଦଳରେ "ପତି" ପଢ଼ନ୍ତୁ। ପୁଅ ନ ହେବାକୁ ସେ ମୁଖ୍ୟ ଦଣ୍ଡ ମାନେ।
pMake_g || Have this made from {1} palas of gold and give it to a Brahmin: {0}. || {1} पल सोने से यह बनवाकर ब्राह्मण को दें: {0}। || {1} ପଳ ସୁନାରେ ଏହା ତିଆରି କରାଇ ବ୍ରାହ୍ମଣଙ୍କୁ ଦିଅନ୍ତୁ: {0}।
pMake_s || Have this made from {1} palas of silver and give it to a Brahmin: {0}. || {1} पल चाँदी से यह बनवाकर ब्राह्मण को दें: {0}। || {1} ପଳ ରୂପାରେ ଏହା ତିଆରି କରାଇ ବ୍ରାହ୍ମଣଙ୍କୁ ଦିଅନ୍ତୁ: {0}।
pMake_m || Have this made from {1} palas of metal and give it to a Brahmin: {0}. || {1} पल धातु से यह बनवाकर ब्राह्मण को दें: {0}। || {1} ପଳ ଧାତୁରେ ଏହା ତିଆରି କରାଇ ବ୍ରାହ୍ମଣଙ୍କୁ ଦିଅନ୍ତୁ: {0}।
pMake_n || Have this made from {1} nishkas of gold and give it to a Brahmin: {0}. || {1} निष्क सोने से यह बनवाकर ब्राह्मण को दें: {0}। || {1} ନିଷ୍କ ସୁନାରେ ଏହା ତିଆରି କରାଇ ବ୍ରାହ୍ମଣଙ୍କୁ ଦିଅନ୍ତୁ: {0}।
pMake_g0 || Have this made in gold and give it to a Brahmin: {0}. || सोने से यह बनवाकर ब्राह्मण को दें: {0}। || ସୁନାରେ ଏହା ତିଆରି କରାଇ ବ୍ରାହ୍ମଣଙ୍କୁ ଦିଅନ୍ତୁ: {0}।
pMake_s0 || Have this made in silver and give it to a Brahmin: {0}. || चाँदी से यह बनवाकर ब्राह्मण को दें: {0}। || ରୂପାରେ ଏହା ତିଆରି କରାଇ ବ୍ରାହ୍ମଣଙ୍କୁ ଦିଅନ୍ତୁ: {0}।
pProm || If this is done, the book promises sons who live and an end to illness. || यह करने पर ग्रंथ जीवित रहने वाले पुत्र और रोग से मुक्ति का वचन देता है। || ଏହା କଲେ ଗ୍ରନ୍ଥ ବଞ୍ଚି ରହୁଥିବା ପୁଅ ଓ ରୋଗରୁ ମୁକ୍ତିର କଥା ଦିଏ।
pSeven || If it is not done, it says there will be no son for seven births. || न करने पर वह कहता है कि सात जन्मों तक पुत्र नहीं होगा। || ନ କଲେ ସେ କହେ ଯେ ସାତ ଜନ୍ମ ଯାଏ ପୁଅ ହେବ ନାହିଁ।
pPala || A pala is about 40 grams. A nishka is a gold weight or coin. || एक पल लगभग 40 ग्राम होता है। निष्क सोने की तौल या सिक्का है। || ଏକ ପଳ ପ୍ରାୟ 40 ଗ୍ରାମ। ନିଷ୍କ ସୁନାର ଓଜନ ବା ମୁଦ୍ରା।
pSati || Burning a widow is a crime. It is told here only because the book tells it. || विधवा को जलाना अपराध है। यह यहाँ केवल इसलिए लिखा है क्योंकि ग्रंथ में है। || ବିଧବାଙ୍କୁ ଜଳାଇବା ଅପରାଧ। ଏହା କେବଳ ଗ୍ରନ୍ଥରେ ଅଛି ବୋଲି ଏଠାରେ ଲେଖାଯାଇଛି।
pMend || What the book tells you to do about it || ग्रंथ इसके लिए क्या करने को कहता है || ଗ୍ରନ୍ଥ ଏଥିପାଇଁ କ'ଣ କରିବାକୁ କହେ
pUnk || The story depends on the time of day. Open the one that fits the birth. || यह कथा जन्म के समय पर निर्भर है। जो समय सही हो उसे खोलें। || ଏହି କଥା ଜନ୍ମ ସମୟ ଉପରେ ନିର୍ଭର କରେ। ଯେଉଁ ସମୟ ଠିକ୍, ତାହା ଖୋଲନ୍ତୁ।
pEdge || This birth is within minutes of the next pada. If the time is a little off, the story is this one instead. || यह जन्म अगले चरण से कुछ ही मिनट दूर है। समय थोड़ा भी ग़लत हो तो कथा यह होगी। || ଏହି ଜନ୍ମ ପାଖ ପାଦରୁ ମାତ୍ର କିଛି ମିନିଟ ଦୂରରେ। ସମୟ ଟିକେ ଭୁଲ ହେଲେ କଥା ଏହା ହେବ।
pWorld || Where you were just before this birth || इस जन्म से ठीक पहले आप कहाँ थे || ଏହି ଜନ୍ମର ଠିକ୍ ପୂର୍ବରୁ ଆପଣ କେଉଁଠି ଥିଲେ
pw_deva || You came from heaven, the world of the gods. || आप स्वर्ग से, देवताओं के लोक से आए। || ଆପଣ ସ୍ୱର୍ଗରୁ, ଦେବତାଙ୍କ ଲୋକରୁ ଆସିଛନ୍ତି।
pw_pitri || You came from the world of the ancestors, where the family's dead live until they are born again. || आप पितृलोक से आए, जहाँ परिवार के दिवंगत लोग फिर जन्म लेने तक रहते हैं। || ଆପଣ ପିତୃଲୋକରୁ ଆସିଛନ୍ତି, ଯେଉଁଠାରେ ପରିବାରର ମୃତ ଲୋକମାନେ ପୁଣି ଜନ୍ମ ନେବା ପର୍ଯ୍ୟନ୍ତ ରହନ୍ତି।
pw_tiryak || You came from the animal world: a life as an animal, a bird or another creature. || आप पशु-लोक से आए: पशु, पक्षी या किसी और जीव का जीवन। || ଆପଣ ପଶୁଲୋକରୁ ଆସିଛନ୍ତି: ପଶୁ, ପକ୍ଷୀ ବା ଅନ୍ୟ କୌଣସି ଜୀବର ଜୀବନ।
pw_naraka || You came from naraka (hell), where wrongs are paid for. || आप नरक से आए, जहाँ बुरे कर्मों का फल भोगा जाता है। || ଆପଣ ନର୍କରୁ ଆସିଛନ୍ତି, ଯେଉଁଠାରେ ଖରାପ କର୍ମର ଫଳ ଭୋଗିବାକୁ ପଡ଼େ।
pr_high || You ranked high there, because {0} is exalted (at its strongest). || वहाँ आपका पद ऊँचा था, क्योंकि {0} उच्च राशि में (सबसे बलवान) है। || ସେଠାରେ ଆପଣଙ୍କ ପଦ ଉଚ୍ଚ ଥିଲା, କାରଣ {0} ଉଚ୍ଚ ରାଶିରେ (ସବୁଠାରୁ ବଳବାନ) ଅଛନ୍ତି।
pr_mid || You were neither high nor low there, because {0} is neither at its strongest nor at its weakest. || वहाँ आप न ऊँचे थे न नीचे, क्योंकि {0} न सबसे बलवान है, न सबसे कमज़ोर। || ସେଠାରେ ଆପଣ ଉଚ୍ଚ ନଥିଲେ କି ନୀଚ ନଥିଲେ, କାରଣ {0} ସବୁଠାରୁ ବଳବାନ ନୁହଁନ୍ତି କି ସବୁଠାରୁ ଦୁର୍ବଳ ନୁହଁନ୍ତି।
pr_low || You ranked low there, because {0} is in its fall (at its weakest). || वहाँ आपका पद नीचा था, क्योंकि {0} नीच राशि में (सबसे कमज़ोर) है। || ସେଠାରେ ଆପଣଙ୍କ ପଦ ନୀଚ ଥିଲା, କାରଣ {0} ନୀଚ ରାଶିରେ (ସବୁଠାରୁ ଦୁର୍ବଳ) ଅଛନ୍ତି।
pWb || {0} is stronger than {1} in your chart, so the book reads this from {0}. That part of the sky belongs to {2}, and {2} stands for this world. || आपकी कुंडली में {0} {1} से अधिक बलवान है, इसलिए ग्रंथ {0} से देखता है। आकाश का वह हिस्सा (द्रेष्काण) {2} का है, और {2} इसी लोक का सूचक है। || ଆପଣଙ୍କ କୁଣ୍ଡଳୀରେ {0} {1}ଙ୍କଠାରୁ ଅଧିକ ବଳବାନ, ତେଣୁ ଗ୍ରନ୍ଥ {0}ରୁ ଦେଖେ। ଆକାଶର ସେହି ଅଂଶ (ଦ୍ରେଷ୍କାଣ) {2}ଙ୍କର, ଓ {2} ଏହି ଲୋକର ସୂଚକ।
pWb1 || Read from {0}. That part of the sky belongs to {1}, and {1} stands for this world. || {0} से देखा गया। आकाश का वह हिस्सा (द्रेष्काण) {1} का है, और {1} इसी लोक का सूचक है। || {0}ରୁ ଦେଖାଯାଇଛି। ଆକାଶର ସେହି ଅଂଶ (ଦ୍ରେଷ୍କାଣ) {1}ଙ୍କର, ଓ {1} ଏହି ଲୋକର ସୂଚକ।
pTwo || The Sun and Moon are about equally strong in this chart, so both answers are shown. || इस कुंडली में सूर्य और चंद्र लगभग बराबर बलवान हैं, इसलिए दोनों उत्तर दिए गए हैं। || ଏହି କୁଣ୍ଡଳୀରେ ସୂର୍ଯ୍ୟ ଓ ଚନ୍ଦ୍ର ପ୍ରାୟ ସମାନ ବଳବାନ, ତେଣୁ ଦୁଇଟି ଉତ୍ତର ଦିଆଯାଇଛି।
pSome || Without a birth time, it is one of these. || जन्म समय के बिना, इनमें से कोई एक। || ଜନ୍ମ ସମୟ ବିନା, ଏଥିରୁ ଗୋଟିଏ।
pKar || Your karma, from the Phaladeepika || आपका कर्म, फलदीपिका से || ଆପଣଙ୍କ କର୍ମ, ଫଳଦୀପିକାରୁ
pK1 || What karma means in this book || इस ग्रंथ में कर्म का अर्थ || ଏହି ଗ୍ରନ୍ଥରେ କର୍ମର ଅର୍ଥ
pK2 || What you did in many past births has results, good and bad, and they show in your birth chart. || आपने कई पूर्वजन्मों में जो किया, उसका अच्छा और बुरा फल होता है, और वह जन्म कुंडली में दिखता है। || ଆପଣ ଅନେକ ପୂର୍ବଜନ୍ମରେ ଯାହା କରିଛନ୍ତି, ତାହାର ଭଲ ଓ ଖରାପ ଫଳ ଥାଏ, ଓ ତାହା ଜନ୍ମ କୁଣ୍ଡଳୀରେ ଦେଖାଯାଏ।
pK3 || <b>9th house:</b> named good deeds and past fortune. The planet that rules it tells your last birth. || <b>भाव 9:</b> इसके नाम हैं सुकृत (अच्छे कर्म) और पूर्वभाग्य। इसका स्वामी ग्रह पिछला जन्म बताता है। || <b>ଭାବ 9:</b> ଏହାର ନାମ ସୁକୃତ (ଭଲ କର୍ମ) ଓ ପୂର୍ବଭାଗ୍ୟ। ଏହାର ସ୍ୱାମୀ ଗ୍ରହ ପୂର୍ବ ଜନ୍ମ କହନ୍ତି।
pK4 || <b>5th house:</b> shows wrongs of past births that still stand. The planet that rules it tells your next birth. || <b>भाव 5:</b> पूर्वजन्मों के बचे हुए पाप दिखाता है। इसका स्वामी ग्रह अगला जन्म बताता है। || <b>ଭାବ 5:</b> ପୂର୍ବଜନ୍ମର ବାକି ଥିବା ପାପ ଦେଖାଏ। ଏହାର ସ୍ୱାମୀ ଗ୍ରହ ପରବର୍ତ୍ତୀ ଜନ୍ମ କହନ୍ତି।
pK5 || <b>12th house:</b> named sin, loss and bondage. It shows when old wrongs come due, and where you go after death. || <b>भाव 12:</b> इसके नाम हैं पाप, क्षय और बंधन। यह बताता है कि पुराने पापों का समय कब आता है और मृत्यु के बाद आप कहाँ जाते हैं। || <b>ଭାବ 12:</b> ଏହାର ନାମ ପାପ, କ୍ଷୟ ଓ ବନ୍ଧନ। ପୁରୁଣା ପାପର ସମୟ କେବେ ଆସେ ଓ ମୃତ୍ୟୁ ପରେ ଆପଣ କେଉଁଠାକୁ ଯାଆନ୍ତି, ଏହା କହେ।
pQf || What were you in your last life? || पिछले जन्म में आप क्या थे? || ପୂର୍ବ ଜନ୍ମରେ ଆପଣ କ'ଣ ଥିଲେ?
pf_human || A human being || मनुष्य || ମଣିଷ
pf_animal || An animal || पशु || ପଶୁ
pf_bird || A bird || पक्षी || ପକ୍ଷୀ
pf_plant || A tree or plant || पेड़ या पौधा || ଗଛ ବା ଲତା
pKind || What kind, by the book's list for {0}: {1}. || किस तरह का, {0} के लिए ग्रंथ की सूची में: {1}। || କେଉଁ ପ୍ରକାର, {0}ଙ୍କ ପାଇଁ ଗ୍ରନ୍ଥର ତାଲିକାରେ: {1}।
pk_human_Su || a worshipper of Shiva, a doctor, a king, a priest who performs sacrifices, a minister || शिव का उपासक, वैद्य, राजा, यज्ञ करने वाला, मंत्री || ଶିବଙ୍କ ଉପାସକ, ବୈଦ୍ୟ, ରାଜା, ଯଜ୍ଞ କରୁଥିବା ଲୋକ, ମନ୍ତ୍ରୀ
pk_human_Mo || a woman, a washerman, a farmer, a worshipper of the god Shasta || स्त्री, धोबी, किसान, शास्ता देव का उपासक || ସ୍ତ୍ରୀ, ଧୋବା, ଚାଷୀ, ଶାସ୍ତା ଦେବଙ୍କ ଉପାସକ
pk_human_Ma || a cook, a soldier, a goldsmith, a thief || रसोइया, सैनिक, सुनार, चोर || ରୋଷେଇଆ, ସୈନିକ, ସୁନାରୀ, ଚୋର
pk_human_Me || a cowherd, a scholar, an artisan, an accountant, a devotee of Vishnu || ग्वाला, विद्वान, कारीगर, हिसाब रखने वाला, विष्णु का भक्त || ଗଉଡ଼, ପଣ୍ଡିତ, କାରିଗର, ହିସାବ ରଖୁଥିବା ଲୋକ, ବିଷ୍ଣୁଙ୍କ ଭକ୍ତ
pk_human_Ju || an astrologer, a minister, a teacher, a Brahmin, a head of monks || ज्योतिषी, मंत्री, गुरु, ब्राह्मण, संन्यासियों का प्रमुख || ଜ୍ୟୋତିଷୀ, ମନ୍ତ୍ରୀ, ଗୁରୁ, ବ୍ରାହ୍ମଣ, ସନ୍ନ୍ୟାସୀଙ୍କ ମୁଖ୍ୟ
pk_human_Ve || a musician, a rich man, a lover of pleasure, a merchant, a dancer, a weaver, a courtesan || गायक, धनी, भोगी, व्यापारी, नर्तक, बुनकर, वेश्या || ଗାୟକ, ଧନୀ, ଭୋଗୀ, ବ୍ୟବସାୟୀ, ନର୍ତ୍ତକ, ବୁଣାକାର, ବେଶ୍ୟା
pk_human_Sa || an oil seller, a servant, a low person, a hunter, a blacksmith || तेली, नौकर, नीच व्यक्ति, शिकारी, लोहार || ତେଲି, ଚାକର, ନୀଚ ଲୋକ, ଶିକାରୀ, କମାର
pk_animal_Su || a tiger, a deer || बाघ, मृग || ବାଘ, ମୃଗ
pk_animal_Mo || a hare, an antelope, a water animal || ख़रगोश, हिरण, जल का जीव || ଠେକୁଆ, ହରିଣ, ଜଳଜୀବ
pk_animal_Ma || a ram, a jackal, a monkey || मेढ़ा, सियार, बंदर || ମେଣ୍ଢା, ବିଲୁଆ, ମାଙ୍କଡ଼
pk_animal_Me || a cat || बिल्ली || ବିଲେଇ
pk_animal_Ju || a horse || घोड़ा || ଘୋଡ଼ା
pk_animal_Ve || a cow, a buffalo || गाय, भैंस || ଗାଈ, ମଇଁଷି
pk_animal_Sa || an elephant || हाथी || ହାତୀ
pk_bird_Su || a ruddy shelduck (chakravaka) || चकवा || ଚକୁଆ
pk_bird_Mo || a crane, a chakora partridge || बगुला, चकोर || ବଗ, ଚକୋର
pk_bird_Ma || a rooster, a vulture || मुर्ग़ा, गिद्ध || କୁକୁଡ଼ା, ଶାଗୁଣା
pk_bird_Me || a garuda, a blue jay, a parrot || गरुड़, नीलकंठ, तोता || ଗରୁଡ଼, ଭଦଭଦଳିଆ, ଶୁଆ
pk_bird_Ju || a pigeon, a swan || कबूतर, हंस || ପାରା, ହଂସ
pk_bird_Ve || a peacock, a parrot || मोर, तोता || ମୟୂର, ଶୁଆ
pk_bird_Sa || a crow, a cuckoo || कौआ, कोयल || କାଉ, କୋଇଲି
pk_plant_Su || a tall tree with strong wood || मज़बूत लकड़ी वाला ऊँचा पेड़ || ମଜବୁତ କାଠର ଉଚ୍ଚ ଗଛ
pk_plant_Mo || a climbing plant, a herb || लता, जड़ी-बूटी || ଲତା, ଔଷଧୀୟ ଗଛ
pk_plant_Ma || a thorny tree || काँटेदार पेड़ || କଣ୍ଟା ଗଛ
pk_plant_Me || a tree without fruit || बिना फल का पेड़ || ଫଳ ନଥିବା ଗଛ
pk_plant_Ju || a fruit tree || फलदार पेड़ || ଫଳ ଗଛ
pk_plant_Ve || a flowering climber || फूलों वाली लता || ଫୁଲ ଲତା
pk_plant_Sa || a thorny, dry and weak tree || काँटेदार, सूखा और कमज़ोर पेड़ || କଣ୍ଟା, ଶୁଖିଲା ଓ ଦୁର୍ବଳ ଗଛ
pRul || {0} rules your {2o} house and sits in {1}. || {0} आपके भाव {2} का स्वामी है और {1} राशि में है। || {0} ଆପଣଙ୍କ ଭାବ {2}ର ସ୍ୱାମୀ ଓ {1} ରାଶିରେ ଅଛନ୍ତି।
pWf_high || {1} is where {0}, the ruler of your rising sign, is at its strongest. That gives a human birth. || {1} में आपके लग्न का स्वामी {0} सबसे बलवान होता है। इससे मनुष्य जन्म मिलता है। || {1}ରେ ଆପଣଙ୍କ ଲଗ୍ନର ସ୍ୱାମୀ {0} ସବୁଠାରୁ ବଳବାନ ହୁଅନ୍ତି। ଏଥିରୁ ମଣିଷ ଜନ୍ମ ମିଳେ।
pWf_own || {1} belongs to {0}, the ruler of your rising sign. Its own sign gives a human birth. || {1} आपके लग्न के स्वामी {0} की अपनी राशि है। अपनी राशि से मनुष्य जन्म मिलता है। || {1} ଆପଣଙ୍କ ଲଗ୍ନର ସ୍ୱାମୀ {0}ଙ୍କ ନିଜ ରାଶି। ନିଜ ରାଶିରୁ ମଣିଷ ଜନ୍ମ ମିଳେ।
pWf_friend || {1} is a friend's sign for {0}, the ruler of your rising sign. A friend's sign gives a human birth. || {1} आपके लग्न के स्वामी {0} के लिए मित्र की राशि है। मित्र की राशि से मनुष्य जन्म मिलता है। || {1} ଆପଣଙ୍କ ଲଗ୍ନର ସ୍ୱାମୀ {0}ଙ୍କ ପାଇଁ ମିତ୍ରର ରାଶି। ମିତ୍ରର ରାଶିରୁ ମଣିଷ ଜନ୍ମ ମିଳେ।
pWf_neutral || {1} is a neutral sign for {0}, the ruler of your rising sign: neither a friend's nor an enemy's. That gives an animal birth. || {1} आपके लग्न के स्वामी {0} के लिए सम राशि है: न मित्र की, न शत्रु की। इससे पशु जन्म मिलता है। || {1} ଆପଣଙ୍କ ଲଗ୍ନର ସ୍ୱାମୀ {0}ଙ୍କ ପାଇଁ ସମ ରାଶି: ମିତ୍ରର ନୁହେଁ କି ଶତ୍ରୁର ନୁହେଁ। ଏଥିରୁ ପଶୁ ଜନ୍ମ ମିଳେ।
pWf_enemy || {1} is an enemy's sign for {0}, the ruler of your rising sign. An enemy's sign gives a bird's birth. || {1} आपके लग्न के स्वामी {0} के लिए शत्रु की राशि है। शत्रु की राशि से पक्षी जन्म मिलता है। || {1} ଆପଣଙ୍କ ଲଗ୍ନର ସ୍ୱାମୀ {0}ଙ୍କ ପାଇଁ ଶତ୍ରୁର ରାଶି। ଶତ୍ରୁର ରାଶିରୁ ପକ୍ଷୀ ଜନ୍ମ ମିଳେ।
pWf_low || {1} is where {0}, the ruler of your rising sign, is at its weakest. That gives a bird's birth. || {1} में आपके लग्न का स्वामी {0} सबसे कमज़ोर होता है। इससे पक्षी जन्म मिलता है। || {1}ରେ ଆପଣଙ୍କ ଲଗ୍ନର ସ୍ୱାମୀ {0} ସବୁଠାରୁ ଦୁର୍ବଳ ହୁଅନ୍ତି। ଏଥିରୁ ପକ୍ଷୀ ଜନ୍ମ ମିଳେ।
pWf_plant || All the signs of a plant birth are there: a fixed place, a sign that rises back first and faces down, and a harmful planet beside it. || पौधे के जन्म के सारे संकेत वहाँ हैं: स्थिर स्थान, पीठ से उगने वाली और नीचे मुख वाली राशि, और साथ में पाप ग्रह। || ଗଛ ଜନ୍ମର ସବୁ ସଙ୍କେତ ସେଠାରେ ଅଛି: ସ୍ଥିର ସ୍ଥାନ, ପିଠି ପଟୁ ଉଠୁଥିବା ଓ ତଳକୁ ମୁହଁ ଥିବା ରାଶି, ଓ ସାଙ୍ଗରେ ପାପ ଗ୍ରହ।
pQp || Where did you live? || आप कहाँ रहते थे? || ଆପଣ କେଉଁଠି ରହୁଥିଲେ?
pp_gods || In the land of the gods || देवताओं की भूमि में || ଦେବତାଙ୍କ ଭୂମିରେ
pp_far || Far from India, in a foreign land or island || भारत से दूर, किसी विदेशी भूमि या द्वीप में || ଭାରତଠାରୁ ଦୂରରେ, କୌଣସି ବିଦେଶୀ ଭୂମି ବା ଦ୍ୱୀପରେ
pp_arya || In India, in Aryavarta: the north, between the Himalaya and the Vindhya hills || भारत में, आर्यावर्त में: हिमालय और विंध्य के बीच का उत्तर भाग || ଭାରତରେ, ଆର୍ଯ୍ୟାବର୍ତ୍ତରେ: ହିମାଳୟ ଓ ବିନ୍ଧ୍ୟ ମଝିର ଉତ୍ତର ଭାଗ
pp_river || In India, beside a holy river || भारत में, किसी पवित्र नदी के किनारे || ଭାରତରେ, କୌଣସି ପବିତ୍ର ନଦୀ କୂଳରେ
pp_holy || In India, in a place of pilgrimage || भारत में, किसी तीर्थ में || ଭାରତରେ, କୌଣସି ତୀର୍ଥରେ
pp_foreign || In a part of India held by foreigners (the book's word is mleccha) || भारत के उस भाग में जहाँ विदेशी रहते हैं (ग्रंथ का शब्द म्लेच्छ है) || ଭାରତର ସେହି ଭାଗରେ ଯେଉଁଠାରେ ବିଦେଶୀ ରହନ୍ତି (ଗ୍ରନ୍ଥର ଶବ୍ଦ ମ୍ଲେଚ୍ଛ)
pp_hills || In India, in mountains and forests || भारत में, पहाड़ों और जंगलों में || ଭାରତରେ, ପାହାଡ଼ ଓ ଜଙ୍ଗଲରେ
pp_kikata || In India, in Kikata (today's Bihar) || भारत में, कीकट में (आज का बिहार) || ଭାରତରେ, କୀକଟରେ (ଆଜିର ବିହାର)
pDir || Direction: {0}. || दिशा: {0}। || ଦିଗ: {0}।
pHome || The rulers of your 9th and 5th houses sit together, so you were born in your own land. || आपके भाव 9 और 5 के स्वामी एक साथ हैं, इसलिए जन्म अपनी ही भूमि में हुआ। || ଆପଣଙ୍କ ଭାବ 9 ଓ 5ର ସ୍ୱାମୀ ଏକାଠି ଅଛନ୍ତି, ତେଣୁ ଜନ୍ମ ନିଜ ଭୂମିରେ ହୋଇଥିଲା।
pHomeN || The rulers of your 9th and 5th houses sit together, so you will be born in your own land. || आपके भाव 9 और 5 के स्वामी एक साथ हैं, इसलिए जन्म अपनी ही भूमि में होगा। || ଆପଣଙ୍କ ଭାବ 9 ଓ 5ର ସ୍ୱାମୀ ଏକାଠି ଅଛନ୍ତି, ତେଣୁ ଜନ୍ମ ନିଜ ଭୂମିରେ ହେବ।
pWp_high || {0} is at its strongest there (exalted), and the book gives that the land of the gods. || {0} वहाँ सबसे बलवान (उच्च) है, और ग्रंथ इसके लिए देवभूमि बताता है। || {0} ସେଠାରେ ସବୁଠାରୁ ବଳବାନ (ଉଚ୍ଚ), ଓ ଗ୍ରନ୍ଥ ଏଥିପାଇଁ ଦେବଭୂମି କହେ।
pWp_low || {0} is at its weakest there (in its fall), and the book gives that a far land or island. || {0} वहाँ सबसे कमज़ोर (नीच) है, और ग्रंथ इसके लिए दूर की भूमि या द्वीप बताता है। || {0} ସେଠାରେ ସବୁଠାରୁ ଦୁର୍ବଳ (ନୀଚ), ଓ ଗ୍ରନ୍ଥ ଏଥିପାଇଁ ଦୂର ଭୂମି ବା ଦ୍ୱୀପ କହେ।
pWp_enemy || {0} is in an enemy's sign, and the book gives that a far land or island. || {0} शत्रु की राशि में है, और ग्रंथ इसके लिए दूर की भूमि या द्वीप बताता है। || {0} ଶତ୍ରୁର ରାଶିରେ ଅଛନ୍ତି, ଓ ଗ୍ରନ୍ଥ ଏଥିପାଇଁ ଦୂର ଭୂମି ବା ଦ୍ୱୀପ କହେ।
pWp_own || {0} is in its own sign, which means India. This is the region the book gives {0}. || {0} अपनी ही राशि में है, जिसका अर्थ है भारत। ग्रंथ में {0} का यही प्रदेश है। || {0} ନିଜ ରାଶିରେ ଅଛନ୍ତି, ଯାହାର ଅର୍ଥ ଭାରତ। ଗ୍ରନ୍ଥରେ {0}ଙ୍କ ପ୍ରଦେଶ ଏହା।
pWp_friend || {0} is in a friend's sign, which means India. This is the region the book gives {0}. || {0} मित्र की राशि में है, जिसका अर्थ है भारत। ग्रंथ में {0} का यही प्रदेश है। || {0} ମିତ୍ରର ରାଶିରେ ଅଛନ୍ତି, ଯାହାର ଅର୍ଥ ଭାରତ। ଗ୍ରନ୍ଥରେ {0}ଙ୍କ ପ୍ରଦେଶ ଏହା।
pWp_neutral || {0} is in a neutral sign, neither friend nor enemy, which means India. This is the region the book gives {0}. || {0} सम राशि में है, जो न मित्र की है न शत्रु की। इसका अर्थ है भारत। ग्रंथ में {0} का यही प्रदेश है। || {0} ସମ ରାଶିରେ ଅଛନ୍ତି, ଯାହା ମିତ୍ରର ନୁହେଁ କି ଶତ୍ରୁର ନୁହେଁ। ଏହାର ଅର୍ଥ ଭାରତ। ଗ୍ରନ୍ଥରେ {0}ଙ୍କ ପ୍ରଦେଶ ଏହା।
pWd || The direction is that of {0}. || दिशा {0} राशि की है। || ଦିଗ {0} ରାଶିର।
pQv || What caste and nature did you have? || आपकी जाति और स्वभाव क्या था? || ଆପଣଙ୍କ ଜାତି ଓ ସ୍ୱଭାବ କ'ଣ ଥିଲା?
pv_Su || Kshatriya, the caste of rulers and warriors || क्षत्रिय, राजाओं और योद्धाओं की जाति || କ୍ଷତ୍ରିୟ, ରାଜା ଓ ଯୋଦ୍ଧାଙ୍କ ଜାତି
pv_Mo || Vaishya, the caste of traders and farmers || वैश्य, व्यापारियों और किसानों की जाति || ବୈଶ୍ୟ, ବ୍ୟବସାୟୀ ଓ ଚାଷୀଙ୍କ ଜାତି
pv_Me || Shudra, the caste of workers || शूद्र, श्रमिकों की जाति || ଶୂଦ୍ର, ଶ୍ରମିକଙ୍କ ଜାତି
pv_Ju || Brahmin, the caste of priests and teachers || ब्राह्मण, पुरोहितों और गुरुओं की जाति || ବ୍ରାହ୍ମଣ, ପୁରୋହିତ ଓ ଗୁରୁଙ୍କ ଜାତି
pv_Sa || Outcaste, placed below the four castes || अंत्यज, चारों जातियों से नीचे रखे गए || ଅନ୍ତ୍ୟଜ, ଚାରି ଜାତିର ତଳେ ରଖାଯାଇଥିବା
pg_sattva || Nature: sattva, which means clear, calm and good. || स्वभाव: सत्त्व, यानी निर्मल, शांत और अच्छा। || ସ୍ୱଭାବ: ସତ୍ତ୍ୱ, ଅର୍ଥାତ୍ ନିର୍ମଳ, ଶାନ୍ତ ଓ ଭଲ।
pg_rajas || Nature: rajas, which means driven by passion and desire. || स्वभाव: रजस्, यानी राग और इच्छा से चलने वाला। || ସ୍ୱଭାବ: ରଜସ୍, ଅର୍ଥାତ୍ ଆସକ୍ତି ଓ ଇଚ୍ଛା ଦ୍ୱାରା ଚାଳିତ।
pg_tamas || Nature: tamas, which means darkness, ignorance and anger. || स्वभाव: तमस्, यानी अंधकार, अज्ञान और क्रोध। || ସ୍ୱଭାବ: ତମସ୍, ଅର୍ଥାତ୍ ଅନ୍ଧକାର, ଅଜ୍ଞାନ ଓ କ୍ରୋଧ।
pWv || The book takes both from {0}, ruler of your 9th house. Caste here is the social order of that time, not a measure of anyone's worth. || ग्रंथ दोनों को आपके भाव 9 के स्वामी {0} से लेता है। यहाँ जाति उस समय की सामाजिक व्यवस्था है, किसी के मूल्य का माप नहीं। || ଗ୍ରନ୍ଥ ଦୁଇଟିକୁ ଆପଣଙ୍କ ଭାବ 9ର ସ୍ୱାମୀ {0}ଙ୍କଠାରୁ ନିଏ। ଏଠାରେ ଜାତି ସେହି ସମୟର ସାମାଜିକ ବ୍ୟବସ୍ଥା, କାହାର ମୂଲ୍ୟର ମାପ ନୁହେଁ।
pQm || What good karma did you bring? || आप कौन-सा अच्छा कर्म साथ लाए? || ଆପଣ କେଉଁ ଭଲ କର୍ମ ସାଙ୍ଗରେ ଆଣିଛନ୍ତି?
pm_whole || All of it. Your store of good deeds is whole. || पूरा। आपके अच्छे कर्मों का भंडार पूरा है। || ପୂରା। ଆପଣଙ୍କ ଭଲ କର୍ମର ଭଣ୍ଡାର ପୂରା ଅଛି।
pm_part || Part of it. Some of your good deeds reach you, but not all. || कुछ हिस्सा। आपके कुछ अच्छे कर्मों का फल मिलता है, सबका नहीं। || କିଛି ଅଂଶ। ଆପଣଙ୍କ କିଛି ଭଲ କର୍ମର ଫଳ ମିଳେ, ସବୁର ନୁହେଁ।
pm_lost || None that lasts. The book calls this store of good deeds destroyed. || टिकने वाला कुछ नहीं। ग्रंथ अच्छे कर्मों के इस भंडार को नष्ट कहता है। || ରହିବା ଭଳି କିଛି ନାହିଁ। ଗ୍ରନ୍ଥ ଭଲ କର୍ମର ଏହି ଭଣ୍ଡାରକୁ ନଷ୍ଟ କହେ।
pmN || In this life it decides your good fortune, father, teachers, prayer and faith. || इस जीवन में सौभाग्य, पिता, गुरु, पूजा और श्रद्धा इसी भंडार से आते हैं। || ଏହି ଜୀବନରେ ସୌଭାଗ୍ୟ, ପିତା, ଗୁରୁ, ପୂଜା ଓ ଶ୍ରଦ୍ଧା ଏହି ଭଣ୍ଡାରରୁ ଆସେ।
pWm_whole || Good planets or the ruler itself support your 9th house, no harmful planet touches it, and its ruler {0} is well placed. || शुभ ग्रह या स्वयं स्वामी आपके भाव 9 को सहारा देते हैं, कोई पाप ग्रह उसे नहीं छूता, और उसका स्वामी {0} अच्छी जगह है। || ଶୁଭ ଗ୍ରହ ବା ନିଜେ ସ୍ୱାମୀ ଆପଣଙ୍କ ଭାବ 9କୁ ସାହାଯ୍ୟ କରନ୍ତି, କୌଣସି ପାପ ଗ୍ରହ ତାକୁ ଛୁଅନ୍ତି ନାହିଁ, ଓ ତାର ସ୍ୱାମୀ {0} ଭଲ ସ୍ଥାନରେ ଅଛନ୍ତି।
pWm_part || The full result needs help from good planets, no harm, and a well-placed ruler. Your 9th house, ruled by {0}, does not have all three. || पूरे फल के लिए शुभ ग्रहों का सहारा, कोई हानि नहीं, और अच्छी जगह बैठा स्वामी चाहिए। आपके भाव 9 में, जिसका स्वामी {0} है, ये तीनों एक साथ नहीं हैं। || ପୂରା ଫଳ ପାଇଁ ଶୁଭ ଗ୍ରହଙ୍କ ସାହାଯ୍ୟ, କୌଣସି କ୍ଷତି ନଥିବା, ଓ ଭଲ ସ୍ଥାନରେ ଥିବା ସ୍ୱାମୀ ଦରକାର। ଆପଣଙ୍କ ଭାବ 9ରେ, ଯାହାର ସ୍ୱାମୀ {0}, ଏହି ତିନୋଟି ଏକାଠି ନାହିଁ।
pmHelp || Helped by: {0}. || सहारा: {0}। || ସାହାଯ୍ୟ: {0}।
pmHarm || Harmed by: {0}. || हानि: {0}। || କ୍ଷତି: {0}।
pmNone || nothing || कुछ नहीं || କିଛି ନାହିଁ
pWm_lord || The ruler of your 9th house is badly placed, and no good planet helps it: {0}. || आपके भाव 9 का स्वामी बुरी स्थिति में है, और कोई शुभ ग्रह उसकी मदद नहीं करता: {0}। || ଆପଣଙ୍କ ଭାବ 9ର ସ୍ୱାମୀ ଖରାପ ସ୍ଥିତିରେ ଅଛନ୍ତି, ଓ କୌଣସି ଶୁଭ ଗ୍ରହ ତାଙ୍କୁ ସାହାଯ୍ୟ କରନ୍ତି ନାହିଁ: {0}।
pWm_house || Your 9th house is tied to a house of evil (the 6th, 8th or 12th), and no good planet helps it: {0}. || आपका भाव 9 दुष्ट भाव (6, 8 या 12) से जुड़ा है, और कोई शुभ ग्रह उसकी मदद नहीं करता: {0}। || ଆପଣଙ୍କ ଭାବ 9 ଦୁଷ୍ଟ ଭାବ (6, 8 ବା 12) ସହ ଯୋଡ଼ା, ଓ କୌଣସି ଶୁଭ ଗ୍ରହ ତାକୁ ସାହାଯ୍ୟ କରନ୍ତି ନାହିଁ: {0}।
pb_in || in the {0o} house || भाव {0} में || ଭାବ {0}ରେ
pb_ru || ruler of the {0o} house || भाव {0} का स्वामी || ଭାବ {0}ର ସ୍ୱାମୀ
pb_see || looks at it || उस पर दृष्टि || ତା ଉପରେ ଦୃଷ୍ଟି
pb_with || with the ruler of the {0o} house || भाव {0} के स्वामी के साथ || ଭାବ {0}ର ସ୍ୱାମୀଙ୍କ ସାଙ୍ଗରେ
pb_sun || hidden by the Sun || सूर्य से अस्त || ସୂର୍ଯ୍ୟଙ୍କ ଦ୍ୱାରା ଅସ୍ତ
pb_low || in its fall || नीच राशि में || ନୀଚ ରାଶିରେ
pb_enemy || in an enemy's sign || शत्रु की राशि में || ଶତ୍ରୁର ରାଶିରେ
pSit || {0} sits in your 9th house. Such a person, the book says, {1} || {0} आपके भाव 9 में है। ऐसे जन्म के लिए ग्रंथ कहता है: {1} || {0} ଆପଣଙ୍କ ଭାବ 9ରେ ଅଛନ୍ତି। ଏପରି ଜନ୍ମ ପାଇଁ ଗ୍ରନ୍ଥ କହେ: {1}
pn_Su || loses the father, has children and relatives, and honours the gods and Brahmins. || पिता को खोता है, संतान और संबंधी होते हैं, देवताओं और ब्राह्मणों का आदर करता है। || ପିତାଙ୍କୁ ହରାଏ, ସନ୍ତାନ ଓ ସମ୍ପର୍କୀୟ ଥାଆନ୍ତି, ଦେବତା ଓ ବ୍ରାହ୍ମଣଙ୍କୁ ସମ୍ମାନ କରେ।
pn_Mo || is prosperous, virtuous and blessed with children; wins, and succeeds from the very start. || समृद्ध, धर्मात्मा और संतान वाला; विजयी, और शुरू से ही सफल। || ସମୃଦ୍ଧ, ଧାର୍ମିକ ଓ ସନ୍ତାନବାନ; ବିଜୟୀ, ଓ ଆରମ୍ଭରୁ ହିଁ ସଫଳ।
pn_Ma || is a friend of rulers, yet hated by people; loses the father, and causes the death of others. || राजा का मित्र, पर लोग उससे द्वेष करते हैं; पिता को खोता है, और दूसरों की मृत्यु का कारण बनता है। || ରାଜାଙ୍କ ମିତ୍ର, କିନ୍ତୁ ଲୋକେ ଘୃଣା କରନ୍ତି; ପିତାଙ୍କୁ ହରାଏ, ଓ ଅନ୍ୟର ମୃତ୍ୟୁର କାରଣ ହୁଏ।
pn_Me || is learned, wealthy, well behaved and religious, and a very good speaker. || विद्वान, धनी, अच्छे आचरण वाला और धार्मिक, और बोलने में बहुत कुशल। || ବିଦ୍ୱାନ, ଧନୀ, ଭଲ ଆଚରଣର ଓ ଧାର୍ମିକ, ଓ କହିବାରେ ବହୁତ ଦକ୍ଷ।
pn_Ju || becomes a famous minister with wealth and children, eager to do good deeds. || धन और संतान वाला प्रसिद्ध मंत्री, जो अच्छे कर्म करने को उत्सुक रहता है। || ଧନ ଓ ସନ୍ତାନ ଥିବା ପ୍ରସିଦ୍ଧ ମନ୍ତ୍ରୀ, ଯିଏ ଭଲ କର୍ମ କରିବାକୁ ଆଗ୍ରହୀ।
pn_Ve || has a spouse, friends and children, and prospers through the favour of rulers. || जीवनसाथी, मित्र और संतान वाला, राजा की कृपा से भाग्यवान। || ଜୀବନସାଥୀ, ମିତ୍ର ଓ ସନ୍ତାନ ଥାଆନ୍ତି, ରାଜାଙ୍କ କୃପାରୁ ଭାଗ୍ୟବାନ।
pn_Sa || is left without fortune, wealth, children, father or merit, and is wicked. || भाग्य, धन, संतान, पिता और धर्म से रहित; दुर्जन। || ଭାଗ୍ୟ, ଧନ, ସନ୍ତାନ, ପିତା ଓ ଧର୍ମରହିତ; ଦୁର୍ଜନ।
pn_Ra || speaks against others, heads a clan, village or town, and has no merit. || दूसरों के विरुद्ध बोलने वाला, कुल, गाँव या नगर का मुखिया, और पुण्यहीन। || ଅନ୍ୟଙ୍କ ବିରୁଦ୍ଧରେ କହେ, କୁଳ, ଗାଁ ବା ସହରର ମୁଖିଆ, ଓ ପୁଣ୍ୟହୀନ।
pn_Ke || follows a sinful path, has no luck or father, is poor, and speaks ill of good people. || पाप के मार्ग पर चलने वाला, भाग्य और पिता से रहित, निर्धन, और सज्जनों की निंदा करने वाला। || ପାପ ପଥରେ ଚାଲେ, ଭାଗ୍ୟ ଓ ପିତାରହିତ, ଗରିବ, ଓ ସଜ୍ଜନଙ୍କ ନିନ୍ଦା କରେ।
pQd || What wrongs of past births still stand? || पूर्वजन्मों के कौन-से पाप बाकी हैं? || ପୂର୍ବଜନ୍ମର କେଉଁ ପାପ ବାକି ଅଛି?
pd0 || None. The book's test finds no old wrong. || कोई नहीं। ग्रंथ की जाँच में कोई पुराना पाप नहीं मिलता। || କିଛି ନାହିଁ। ଗ୍ରନ୍ଥର ପରୀକ୍ଷାରେ କୌଣସି ପୁରୁଣା ପାପ ମିଳେ ନାହିଁ।
pd0W || {0}, ruler of your 5th house, is well placed, and no badly placed planet sits in that house. || आपके भाव 5 का स्वामी {0} अच्छी जगह है, और उस भाव में कोई बुरी स्थिति वाला ग्रह नहीं है। || ଆପଣଙ୍କ ଭାବ 5ର ସ୍ୱାମୀ {0} ଭଲ ସ୍ଥାନରେ ଅଛନ୍ତି, ଓ ସେହି ଭାବରେ ଖରାପ ସ୍ଥିତିର କୌଣସି ଗ୍ରହ ନାହାଁନ୍ତି।
pd_Su || Wrong done to Shiva and to Garuda, and the curse of the ancestors that followed. || शिव और गरुड़ के प्रति अपराध, और उससे मिला पितरों का शाप। || ଶିବ ଓ ଗରୁଡ଼ଙ୍କ ପ୍ରତି ଅପରାଧ, ଓ ସେଥିରୁ ମିଳିଥିବା ପିତୃପୁରୁଷଙ୍କ ଅଭିଶାପ।
pd_Mo || Hurting a mother, a married woman or a goddess, and earning her anger. || माता, सुहागिन स्त्री या देवी का मन दुखाना, और उनका क्रोध। || ମାଆ, ସଧବା ସ୍ତ୍ରୀ ବା ଦେବୀଙ୍କ ମନରେ ଆଘାତ ଦେବା, ଓ ତାଙ୍କ କ୍ରୋଧ।
pd_Ma || Wrong done to the village deity, to Kartikeya, to an enemy or to your own kin. || ग्राम देवता, कार्तिकेय, शत्रु या अपने ही कुटुंबियों के प्रति अपराध। || ଗ୍ରାମ ଦେବତା, କାର୍ତ୍ତିକେୟ, ଶତ୍ରୁ ବା ନିଜ ଜ୍ଞାତିଙ୍କ ପ୍ରତି ଅପରାଧ।
pd_Me || The curse of a child, the killing of a cat, or the anger of Vishnu. || किसी बालक का शाप, बिल्ली की हत्या, या विष्णु का क्रोध। || କୌଣସି ପିଲାର ଅଭିଶାପ, ବିଲେଇ ହତ୍ୟା, ବା ବିଷ୍ଣୁଙ୍କ କ୍ରୋଧ।
pd_Ju || Betraying the family's priest, teacher or god, or cutting down a tree full of fruit. || कुल के पुरोहित, गुरु या देवता से द्रोह, या फलों से भरा पेड़ काटना। || କୁଳର ପୁରୋହିତ, ଗୁରୁ ବା ଦେବତାଙ୍କ ପ୍ରତି ଦ୍ରୋହ, ବା ଫଳଭରା ଗଛ କାଟିବା।
pd_Ve || Cutting down a tree in flower, harming a cow or a good woman, or wronging someone who should be honoured. || फूलों वाला पेड़ काटना, गाय या साध्वी स्त्री को कष्ट देना, या पूज्य व्यक्ति के प्रति अपराध। || ଫୁଲଭରା ଗଛ କାଟିବା, ଗାଈ ବା ସାଧ୍ୱୀ ସ୍ତ୍ରୀଙ୍କୁ କଷ୍ଟ ଦେବା, ବା ପୂଜ୍ୟ ଲୋକଙ୍କ ପ୍ରତି ଅପରାଧ।
pd_Sa || Cutting down a peepal tree, and the anger of Yama (the god of death), the dead and evil spirits. || पीपल का पेड़ काटना, और यम, प्रेतों और पिशाचों का क्रोध। || ଅଶ୍ୱତ୍ଥ ଗଛ କାଟିବା, ଓ ଯମ, ପ୍ରେତ ଓ ପିଶାଚଙ୍କ କ୍ରୋଧ।
pd_Ra || The curse of a snake. || सर्प का शाप। || ସାପର ଅଭିଶାପ।
pd_Ke || The curse of a Brahmin. || ब्राह्मण का शाप। || ବ୍ରାହ୍ମଣଙ୍କ ଅଭିଶାପ।
pdW || The book looks at the ruler of your 5th house and at the planets sitting in it. Here they are badly placed, or rule a house of evil (the 6th, 8th or 12th), or are Rahu or Ketu. || ग्रंथ आपके भाव 5 के स्वामी और उसमें बैठे ग्रहों को देखता है। यहाँ वे बुरी स्थिति में हैं, या दुष्ट भाव (6, 8 या 12) के स्वामी हैं, या राहु-केतु हैं। || ଗ୍ରନ୍ଥ ଆପଣଙ୍କ ଭାବ 5ର ସ୍ୱାମୀ ଓ ସେଥିରେ ଥିବା ଗ୍ରହଙ୍କୁ ଦେଖେ। ଏଠାରେ ସେମାନେ ଖରାପ ସ୍ଥିତିରେ ଅଛନ୍ତି, ବା ଦୁଷ୍ଟ ଭାବ (6, 8 ବା 12)ର ସ୍ୱାମୀ, ବା ରାହୁ-କେତୁ।
pdE || Their result: the book says these wrongs leave a person without children. It gives them as the cause of childlessness, so if you have children, it does not say they are yours. || इनका फल: ग्रंथ कहता है कि ये पाप व्यक्ति को संतानहीन रखते हैं। ग्रंथ इन्हें संतानहीनता का कारण बताता है, इसलिए यदि आपकी संतान है तो वह इन्हें आपका नहीं कहता। || ଏହାର ଫଳ: ଗ୍ରନ୍ଥ କହେ ଏହି ପାପ ଲୋକଙ୍କୁ ସନ୍ତାନହୀନ ରଖେ। ଗ୍ରନ୍ଥ ଏହାକୁ ସନ୍ତାନହୀନତାର କାରଣ କହେ, ତେଣୁ ଯଦି ଆପଣଙ୍କ ସନ୍ତାନ ଅଛନ୍ତି, ତେବେ ଗ୍ରନ୍ଥ ଏହାକୁ ଆପଣଙ୍କର କହେ ନାହିଁ।
pdC || To clear them: chanting, fire offerings, gifts and good deeds. The book names a bath at Rameswaram, telling holy stories, worship of Shiva and Vishnu, rites for the ancestors, and setting up a serpent stone. || इन्हें मिटाने के लिए: जप, हवन, दान और अच्छे कर्म। ग्रंथ रामेश्वरम में स्नान, पवित्र कथाएँ, शिव और विष्णु की पूजा, श्राद्ध और नाग की स्थापना बताता है। || ଏହାକୁ ଦୂର କରିବା ପାଇଁ: ଜପ, ହୋମ, ଦାନ ଓ ଭଲ କର୍ମ। ଗ୍ରନ୍ଥ ରାମେଶ୍ୱରରେ ସ୍ନାନ, ପବିତ୍ର କଥା, ଶିବ ଓ ବିଷ୍ଣୁଙ୍କ ପୂଜା, ଶ୍ରାଦ୍ଧ ଓ ନାଗ ସ୍ଥାପନା କହେ।
pQt || When does old karma come due? || पुराने कर्म का समय कब आता है? || ପୁରୁଣା କର୍ମର ସମୟ କେବେ ଆସେ?
pt_past || These years are behind you. || ये वर्ष बीत चुके हैं। || ଏହି ବର୍ଷଗୁଡ଼ିକ ବିତିଯାଇଛି।
pt_now || You are in these years now. || आप अभी इन्हीं वर्षों में हैं। || ଆପଣ ଏବେ ଏହି ବର୍ଷଗୁଡ଼ିକରେ ଅଛନ୍ତି।
pt_next || These years are still to come. || ये वर्ष अभी आने वाले हैं। || ଏହି ବର୍ଷଗୁଡ଼ିକ ଆସିବାକୁ ବାକି ଅଛି।
pt_ok || In them you spend much on good causes, do good deeds, and so destroy a heap of old sins. Rulers honour you. || इनमें आप अच्छे कामों पर बहुत ख़र्च करते हैं, शुभ कर्म करते हैं, और इससे पापों का ढेर नष्ट होता है। राजा से सम्मान मिलता है। || ଏଥିରେ ଆପଣ ଭଲ କାମରେ ବହୁତ ଖର୍ଚ୍ଚ କରନ୍ତି, ଶୁଭ କର୍ମ କରନ୍ତି, ଓ ଏଥିରୁ ପାପର ଗଦା ନଷ୍ଟ ହୁଏ। ରାଜାଙ୍କଠାରୁ ସମ୍ମାନ ମିଳେ।
pt_bad || They bring many illnesses, dishonour and bondage, and all wealth fades like the waning moon. || ये अनेक रोग, अपमान और बंधन लाते हैं, और सारा धन कृष्ण पक्ष के चंद्रमा की तरह घटता है। || ଏହା ଅନେକ ରୋଗ, ଅପମାନ ଓ ବନ୍ଧନ ଆଣେ, ଓ ସବୁ ଧନ କୃଷ୍ଣ ପକ୍ଷର ଚନ୍ଦ୍ର ପରି କମିଯାଏ।
pt_far || Not in this life || इस जीवन में नहीं || ଏହି ଜୀବନରେ ନୁହେଁ
pt_farN || The years for it would be {0}, after the age of 100. The book counts a full life as 100 years. || इसके वर्ष {0} होते, 100 वर्ष की आयु के बाद। ग्रंथ पूरी आयु 100 वर्ष मानता है। || ଏହାର ବର୍ଷ {0} ହୁଅନ୍ତା, 100 ବର୍ଷ ବୟସ ପରେ। ଗ୍ରନ୍ଥ ପୂର୍ଣ୍ଣ ଆୟୁ 100 ବର୍ଷ ଧରେ।
pWt_ok || These are the years ruled by {0}, ruler of your 12th house, the house named sin. It is well placed. || ये {0} की दशा के वर्ष हैं, जो आपके भाव 12 का स्वामी है। उस भाव का एक नाम पाप है। {0} अच्छी स्थिति में है। || ଏହା {0}ଙ୍କ ଦଶାର ବର୍ଷ, ଯିଏ ଆପଣଙ୍କ ଭାବ 12ର ସ୍ୱାମୀ। ସେହି ଭାବର ଗୋଟିଏ ନାମ ପାପ। {0} ଭଲ ସ୍ଥିତିରେ ଅଛନ୍ତି।
pWt_bad || These are the years ruled by {0}, ruler of your 12th house, the house named sin. It is badly placed. || ये {0} की दशा के वर्ष हैं, जो आपके भाव 12 का स्वामी है। उस भाव का एक नाम पाप है। {0} बुरी स्थिति में है। || ଏହା {0}ଙ୍କ ଦଶାର ବର୍ଷ, ଯିଏ ଆପଣଙ୍କ ଭାବ 12ର ସ୍ୱାମୀ। ସେହି ଭାବର ଗୋଟିଏ ନାମ ପାପ। {0} ଖରାପ ସ୍ଥିତିରେ ଅଛନ୍ତି।
pQa || Where do you go after this life? || इस जीवन के बाद आप कहाँ जाते हैं? || ଏହି ଜୀବନ ପରେ ଆପଣ କେଉଁଠାକୁ ଯାଆନ୍ତି?
pa_up || Upward, to heaven || ऊपर, स्वर्ग की ओर || ଉପରକୁ, ସ୍ୱର୍ଗ ଆଡ଼କୁ
pa_down || Downward, to hell || नीचे, नरक की ओर || ତଳକୁ, ନର୍କ ଆଡ଼କୁ
pWa_up || {0} rules your 12th house, and {1}. || {0} आपके भाव 12 का स्वामी है, और {1}। || {0} ଆପଣଙ୍କ ଭାବ 12ର ସ୍ୱାମୀ, ଓ {1}।
pWa_down || {0} rules your 12th house. It is not in its own, highest or a friend's sign, its ninth part (navamsa) does not belong to a good planet, and no good planet is with it. || {0} आपके भाव 12 का स्वामी है। वह न अपनी, उच्च या मित्र राशि में है, न उसका नवांश शुभ ग्रह का है, न कोई शुभ ग्रह उसके साथ है। || {0} ଆପଣଙ୍କ ଭାବ 12ର ସ୍ୱାମୀ। ସେ ନିଜ, ଉଚ୍ଚ ବା ମିତ୍ର ରାଶିରେ ନାହାଁନ୍ତି, ତାଙ୍କ ନବାଂଶ ଶୁଭ ଗ୍ରହର ନୁହେଁ, ଓ କୌଣସି ଶୁଭ ଗ୍ରହ ତାଙ୍କ ସାଙ୍ଗରେ ନାହାଁନ୍ତି।
pu_high || it is at its strongest there (exalted) || वह वहाँ सबसे बलवान (उच्च) है || ସେ ସେଠାରେ ସବୁଠାରୁ ବଳବାନ (ଉଚ୍ଚ)
pu_own || it is in its own sign || वह अपनी ही राशि में है || ସେ ନିଜ ରାଶିରେ ଅଛନ୍ତି
pu_friend || it is in a friend's sign || वह मित्र की राशि में है || ସେ ମିତ୍ରର ରାଶିରେ ଅଛନ୍ତି
pu_varga || its ninth part (navamsa) belongs to a good planet || उसका नवांश शुभ ग्रह का है || ତାଙ୍କ ନବାଂଶ ଶୁଭ ଗ୍ରହର
pu_mate || a good planet is with it || शुभ ग्रह उसके साथ है || ଶୁଭ ଗ୍ରହ ତାଙ୍କ ସାଙ୍ଗରେ ଅଛନ୍ତି
pAw || The next verse names the place from the planets there: || अगला श्लोक वहाँ के ग्रहों से स्थान बताता है: || ପରବର୍ତ୍ତୀ ଶ୍ଳୋକ ସେଠାର ଗ୍ରହରୁ ସ୍ଥାନ କହେ:
pAx || The verses are read separately and do not fully agree here. || श्लोक अलग-अलग देखे जाते हैं और यहाँ पूरी तरह मेल नहीं खाते। || ଶ୍ଳୋକ ଅଲଗା ଅଲଗା ଦେଖାଯାଏ ଓ ଏଠାରେ ପୂରା ମେଳ ଖାଏ ନାହିଁ।
pl_kailasa || Kailasa, the home of Shiva || कैलास, शिव का धाम || କୈଳାସ, ଶିବଙ୍କ ଧାମ
pl_svarga || Svarga, the heaven of Indra || स्वर्ग, इंद्र का लोक || ସ୍ୱର୍ଗ, ଇନ୍ଦ୍ରଙ୍କ ଲୋକ
pl_earth || back to the earth || फिर पृथ्वी || ପୁଣି ପୃଥିବୀ
pl_vaikuntha || Vaikuntha, the home of Vishnu || वैकुंठ, विष्णु का धाम || ବୈକୁଣ୍ଠ, ବିଷ୍ଣୁଙ୍କ ଧାମ
pl_yama || the city of Yama, god of death || यमपुरी || ଯମପୁରୀ
pl_brahma || Brahmaloka, the world of Brahma || ब्रह्मलोक || ବ୍ରହ୍ମଲୋକ
pl_isles || other islands || दूसरे द्वीप || ଅନ୍ୟ ଦ୍ୱୀପ
pl_hell || hell (naraka) || नरक || ନର୍କ
pQn || What will you be in your next life? || अगले जन्म में आप क्या होंगे? || ପରବର୍ତ୍ତୀ ଜନ୍ମରେ ଆପଣ କ'ଣ ହେବେ?
pTime || This part needs a birth time, because it is read from the houses. || यह भाग भावों से देखा जाता है, इसलिए इसके लिए जन्म समय चाहिए। || ଏହି ଅଂଶ ଭାବରୁ ଦେଖାଯାଏ, ତେଣୁ ଏଥିପାଇଁ ଜନ୍ମ ସମୟ ଦରକାର।
pDiff || The three books use different methods, so their answers need not match. Each is shown as it stands. || तीनों ग्रंथों की विधियाँ अलग हैं, इसलिए उत्तर एक जैसे होना ज़रूरी नहीं। हर उत्तर वैसा ही दिखाया गया है। || ତିନୋଟି ଗ୍ରନ୍ଥର ପଦ୍ଧତି ଅଲଗା, ତେଣୁ ଉତ୍ତର ସମାନ ହେବା ଜରୁରୀ ନୁହେଁ। ପ୍ରତ୍ୟେକ ଉତ୍ତର ଯେପରି ଅଛି ସେପରି ଦେଖାଯାଇଛି।
pQ1 || Is this really true? || क्या यह सच है? || ଏହା କ'ଣ ସତ?
bT || Your life, from the Bhrigu Samhita || आपका जीवन, भृगु संहिता से || ଆପଣଙ୍କ ଜୀବନ, ଭୃଗୁ ସଂହିତାରୁ
bI || This book names patterns of planets. For each it tells the past life, this life, and what to do. {0} fit your chart, the rarest first. Nothing is softened. It speaks to a man, so a woman should read "husband" for "wife". || यह ग्रंथ ग्रहों के योग बताता है। हर योग के लिए पिछला जन्म, यह जीवन और उपाय लिखा है। आपकी कुंडली में {0} योग मिलते हैं, सबसे दुर्लभ पहले। कुछ भी नरम नहीं किया गया। ग्रंथ पुरुष से बात करता है, इसलिए स्त्री "पत्नी" की जगह "पति" पढ़ें। || ଏହି ଗ୍ରନ୍ଥ ଗ୍ରହମାନଙ୍କ ଯୋଗ କହେ। ପ୍ରତି ଯୋଗ ପାଇଁ ପୂର୍ବଜନ୍ମ, ଏହି ଜୀବନ ଓ ଉପାୟ ଲେଖା ଅଛି। ଆପଣଙ୍କ କୁଣ୍ଡଳୀରେ {0}ଟି ଯୋଗ ମିଳେ, ସବୁଠୁ ବିରଳ ଆଗ। କିଛି ନରମ କରାଯାଇ ନାହିଁ। ଗ୍ରନ୍ଥ ପୁରୁଷଙ୍କୁ କହେ, ତେଣୁ ସ୍ତ୍ରୀ "ପତ୍ନୀ" ଜାଗାରେ "ସ୍ୱାମୀ" ପଢ଼ନ୍ତୁ।
bC || When two readings disagree, the book does not say which one wins. Both are shown. || दो योगों के फल अलग हों, तो ग्रंथ नहीं बताता कि कौन सा माना जाए। दोनों दिखाए गए हैं। || ଦୁଇଟି ଯୋଗର ଫଳ ଅଲଗା ହେଲେ, କେଉଁଟି ମାନିବେ ଗ୍ରନ୍ଥ କହେ ନାହିଁ। ଦୁଇଟି ଯାକ ଦେଖାଯାଇଛି।
bNear || None of the patterns fits your chart in full. This is the nearest: {0} of its {1} conditions are met. || कोई योग आपकी कुंडली में पूरा नहीं मिलता। यह सबसे पास का है: इसकी {1} में से {0} शर्तें मिलती हैं। || କୌଣସି ଯୋଗ ଆପଣଙ୍କ କୁଣ୍ଡଳୀରେ ପୂରା ମିଳେ ନାହିଁ। ଏହା ସବୁଠୁ ପାଖର: ଏହାର {1}ଟି ସର୍ତ୍ତରୁ {0}ଟି ମିଳେ।
bY || {0} pattern || {0} योग || {0} ଯୋଗ
bPast || In your last life || पिछले जन्म में || ଗତ ଜନ୍ମରେ
bNow || In this life || इस जन्म में || ଏହି ଜନ୍ମରେ
bAge || By age || आयु के अनुसार || ବୟସ ଅନୁସାରେ
bDo || What the book tells you to do || ग्रंथ क्या करने को कहता है || ଗ୍ରନ୍ଥ କ'ଣ କରିବାକୁ କହେ
bSay || Repeat the mantra of {0}, {1} times. || {0} का मंत्र {1} बार जपें। || {0}ଙ୍କ ମନ୍ତ୍ର {1} ଥର ଜପ କରନ୍ତୁ।
bSay0 || Repeat the mantra of {0}. || {0} का मंत्र जपें। || {0}ଙ୍କ ମନ୍ତ୍ର ଜପ କରନ୍ତୁ।
bGive || Give a Brahmin {0}. || ब्राह्मण को दान दें: {0}। || ବ୍ରାହ୍ମଣଙ୍କୁ ଦାନ ଦିଅନ୍ତୁ: {0}।
bElse || If this is not done, the book warns of {0}. || यह न करने पर ग्रंथ की चेतावनी: {0}। || ଏହା ନ କଲେ ଗ୍ରନ୍ଥର ଚେତାବନୀ: {0}।
bElseN || If this is not done, the book warns of {0} for {1} births. || यह न करने पर ग्रंथ की चेतावनी: {1} जन्मों तक {0}। || ଏହା ନ କଲେ ଗ୍ରନ୍ଥର ଚେତାବନୀ: {1} ଜନ୍ମ ଯାଏ {0}।
bPay || No one should ask you to pay for this. For illness or trouble having children, see a doctor. || इसके लिए किसी को आपसे पैसे नहीं माँगने चाहिए। रोग या संतान की समस्या के लिए डॉक्टर से मिलें। || ଏଥିପାଇଁ କେହି ଆପଣଙ୍କୁ ଟଙ୍କା ମାଗିବା ଉଚିତ ନୁହେଁ। ରୋଗ ବା ସନ୍ତାନ ସମସ୍ୟା ପାଇଁ ଡାକ୍ତରଙ୍କୁ ଦେଖାନ୍ତୁ।
bSrc || Bhrigu Samhita Yogavali (Bombay, 1910), chapter {0}, verses {1} || भृगु संहिता योगावली (बंबई, 1910), अध्याय {0}, श्लोक {1} || ଭୃଗୁ ସଂହିତା ଯୋଗାବଳୀ (ବମ୍ବେ, 1910), ଅଧ୍ୟାୟ {0}, ଶ୍ଳୋକ {1}
bFrom || From {0} || {0} के बाद || {0} ପରେ
bTo || Up to {0} || {0} तक || {0} ଯାଏ
bAt || Age {0} || आयु {0} || ବୟସ {0}
bLord || the ruler of house {0} ({1}) || भाव {0} का स्वामी ({1}) || ଭାବ {0}ର ସ୍ୱାମୀ ({1})
bk_in || {0} is in house {1}. || {0} भाव {1} में है। || {0} ଭାବ {1} ରେ ଅଛନ୍ତି।
bk_mal || {0} is in {1}, a hard planet's sign. || {0} {1} राशि में है, जो क्रूर ग्रह की राशि है। || {0} {1} ରାଶିରେ ଅଛନ୍ତି, ଯାହା କ୍ରୂର ଗ୍ରହର ରାଶି।
bk_ben || {0} is in {1}, a gentle planet's sign. || {0} {1} राशि में है, जो शुभ ग्रह की राशि है। || {0} {1} ରାଶିରେ ଅଛନ୍ତି, ଯାହା ଶୁଭ ଗ୍ରହର ରାଶି।
bk_enemy || {0} is in {1}, an enemy's sign. || {0} {1} राशि में है, जो शत्रु की राशि है। || {0} {1} ରାଶିରେ ଅଛନ୍ତି, ଯାହା ଶତ୍ରୁର ରାଶି।
bk_friend || {0} is in {1}, a friend's sign. || {0} {1} राशि में है, जो मित्र की राशि है। || {0} {1} ରାଶିରେ ଅଛନ୍ତି, ଯାହା ମିତ୍ରର ରାଶି।
bk_high || {0} is in {1}, where it is exalted (strongest). || {0} {1} राशि में है, जहाँ वह उच्च (सबसे बलवान) है। || {0} {1} ରାଶିରେ ଅଛନ୍ତି, ଯେଉଁଠାରେ ସେ ଉଚ୍ଚ (ସବୁଠୁ ବଳବାନ)।
bk_low || {0} is in {1}, where it is fallen (weakest). || {0} {1} राशि में है, जहाँ वह नीच (सबसे कमज़ोर) है। || {0} {1} ରାଶିରେ ଅଛନ୍ତି, ଯେଉଁଠାରେ ସେ ନୀଚ (ସବୁଠୁ ଦୁର୍ବଳ)।
bk_own || {0} is in its own sign, {1}. || {0} अपनी राशि {1} में है। || {0} ନିଜ ରାଶି {1} ରେ ଅଛନ୍ତି।
bk_virgo || {0} is in {1}. || {0} {1} राशि में है। || {0} {1} ରାଶିରେ ଅଛନ୍ତି।
bk_OWN3 || In their own signs: {0}. || अपनी राशि में: {0}। || ନିଜ ରାଶିରେ: {0}।
bk_sg || {0} is in {1}, the sign of {2}. || {0} {1} राशि में है, जिसका स्वामी {2} है। || {0} {1} ରାଶିରେ ଅଛନ୍ତି, ଯାହାର ସ୍ୱାମୀ {2}।
bk_with || {0} shares a sign with {1}. || {0} और {1} एक ही राशि में हैं। || {0} ଓ {1} ଏକା ରାଶିରେ ଅଛନ୍ତି।
bk_seen || {0} is looked at by {1}. || {0} पर {1} की दृष्टि है। || {0}ଙ୍କ ଉପରେ {1}ଙ୍କ ଦୃଷ୍ଟି ଅଛି।
bk_hard || {0} is a hard planet. || {0} क्रूर ग्रह है। || {0} କ୍ରୂର ଗ୍ରହ।
bk_home || {0} holds or looks at its own house. || {0} अपने ही भाव में है या उसे देखता है। || {0} ନିଜ ଭାବରେ ଅଛନ୍ତି ବା ତାକୁ ଦେଖନ୍ତି।
bk_hards || Hard planets in the houses named: {0}. || बताए गए भावों में क्रूर ग्रह: {0}। || କୁହାଯାଇଥିବା ଭାବରେ କ୍ରୂର ଗ୍ରହ: {0}।
bk_gentles || Gentle planets in the houses named: {0}. || बताए गए भावों में शुभ ग्रह: {0}। || କୁହାଯାଇଥିବା ଭାବରେ ଶୁଭ ଗ୍ରହ: {0}।
bk_planets || Planets in the houses named: {0}. || बताए गए भावों में ग्रह: {0}। || କୁହାଯାଇଥିବା ଭାବରେ ଗ୍ରହ: {0}।
bk_h || {0} (house {1}) || {0} (भाव {1}) || {0} (ଭାବ {1})
bk_eyes || House {0} is looked at by {1}. || भाव {0} पर {1} की दृष्टि है। || ଭାବ {0} ଉପରେ {1}ଙ୍କ ଦୃଷ୍ଟି ଅଛି।
bk_Ehigh || Exalted: {0}. || उच्च ग्रह: {0}। || ଉଚ୍ଚ ଗ୍ରହ: {0}।
bk_Elow || Fallen: {0}. || नीच ग्रह: {0}। || ନୀଚ ଗ୍ରହ: {0}।
bk_BS2 || Gentle planets in the signs of hard planets: {0}. || क्रूर ग्रहों की राशि में शुभ ग्रह: {0}। || କ୍ରୂର ଗ୍ରହଙ୍କ ରାଶିରେ ଶୁଭ ଗ୍ରହ: {0}।
bk_MS2 || Hard planets in the signs of gentle planets: {0}. || शुभ ग्रहों की राशि में क्रूर ग्रह: {0}। || ଶୁଭ ଗ୍ରହଙ୍କ ରାଶିରେ କ୍ରୂର ଗ୍ରହ: {0}।
bk_MS2m || Hard planets in the signs of hard planets: {0}. || क्रूर ग्रहों की राशि में क्रूर ग्रह: {0}। || କ୍ରୂର ଗ୍ରହଙ୍କ ରାଶିରେ କ୍ରୂର ଗ୍ରହ: {0}।
bk_EN2 || Planets in enemy signs: {0}. || शत्रु राशि में ग्रह: {0}। || ଶତ୍ରୁ ରାଶିରେ ଗ୍ରହ: {0}।
bQ || Which Bhrigu Samhita is this? || यह कौन सी भृगु संहिता है? || ଏହା କେଉଁ ଭୃଗୁ ସଂହିତା?
bA1 || No complete original is known, and printed versions differ. This one is the Bhrigu Samhita Yogavali, edited by Nandalal Shastri and printed in Sanskrit by Khemraj Shrikrishnadas (Venkateshwar Press), Bombay, 1910. It was read from page scans on the Internet Archive and retold in short sentences. || कोई पूरा मूल ग्रंथ ज्ञात नहीं है, और छपे हुए संस्करण अलग-अलग हैं। यह भृगु संहिता योगावली है, संपादक नंदलाल शास्त्री, खेमराज श्रीकृष्णदास (वेंकटेश्वर प्रेस), बंबई, 1910, संस्कृत में। इसे इंटरनेट आर्काइव पर पन्नों की तस्वीरों से पढ़कर छोटे वाक्यों में कहा गया है। || କୌଣସି ସମ୍ପୂର୍ଣ୍ଣ ମୂଳ ଗ୍ରନ୍ଥ ଜଣା ନାହିଁ, ଓ ଛପା ସଂସ୍କରଣ ଗୁଡ଼ିକ ଅଲଗା ଅଲଗା। ଏହା ଭୃଗୁ ସଂହିତା ଯୋଗାବଳୀ, ସମ୍ପାଦକ ନନ୍ଦଲାଲ ଶାସ୍ତ୍ରୀ, ଖେମରାଜ ଶ୍ରୀକୃଷ୍ଣଦାସ (ବେଙ୍କଟେଶ୍ୱର ପ୍ରେସ), ବମ୍ବେ, 1910, ସଂସ୍କୃତରେ। ଇଣ୍ଟରନେଟ ଆର୍କାଇଭରେ ପୃଷ୍ଠାର ଛବିରୁ ପଢ଼ି ଛୋଟ ବାକ୍ୟରେ କୁହାଯାଇଛି।
bA2 || The first two chapters name 107 patterns. 100 are used here. Seven were left out because the verse is unclear, cannot occur in the sky, or gives no reading. The later chapters hold several hundred more lives, but their rule for matching a chart was not clear enough to use. || पहले दो अध्यायों में 107 योग हैं। यहाँ 100 लिए गए हैं। सात छोड़े गए, क्योंकि श्लोक अस्पष्ट है, वैसी ग्रह-स्थिति बन नहीं सकती, या फल नहीं लिखा है। आगे के अध्यायों में कई सौ और जीवन हैं, पर कुंडली से मिलाने का उनका नियम इतना साफ़ नहीं था कि उपयोग हो सके। || ପ୍ରଥମ ଦୁଇ ଅଧ୍ୟାୟରେ 107ଟି ଯୋଗ ଅଛି। ଏଠାରେ 100ଟି ନିଆଯାଇଛି। ସାତଟି ଛଡ଼ାଯାଇଛି, କାରଣ ଶ୍ଳୋକ ଅସ୍ପଷ୍ଟ, ସେମିତି ଗ୍ରହ ସ୍ଥିତି ହୋଇପାରେ ନାହିଁ, କିମ୍ବା ଫଳ ଲେଖା ନାହିଁ। ପର ଅଧ୍ୟାୟରେ ଆଉ କେତେ ଶହ ଜୀବନ ଅଛି, କିନ୍ତୁ କୁଣ୍ଡଳୀ ସହ ମିଳାଇବାର ନିୟମ ବ୍ୟବହାର ପାଇଁ ଯଥେଷ୍ଟ ସ୍ପଷ୍ଟ ନଥିଲା।
bA3 || Bhrigu Samhita: hard planets are the Sun, Mars, Saturn, Rahu, Ketu, the waning Moon and Mercury when it sits with one of them. "Hard planets" in the plural over several houses is read as at least two. "The Lord of dhi" and "sutapa" are read as the ruler of the 5th. Friend and enemy signs use natural and temporary friendship together. The verses are terse, so another reader may split a condition differently. || भृगु संहिता: क्रूर ग्रह हैं सूर्य, मंगल, शनि, राहु, केतु, घटता चंद्र, और इनके साथ बैठा बुध। कई भावों के लिए बहुवचन "क्रूराः" का अर्थ कम से कम दो ग्रह लिया गया है। "धीश" और "सुतप" को पंचमेश पढ़ा गया है। मित्र और शत्रु राशि में नैसर्गिक और तात्कालिक मैत्री मिलाकर ली गई है। श्लोक बहुत संक्षिप्त हैं, इसलिए दूसरा पाठक शर्तों को अलग तरह से बाँट सकता है। || ଭୃଗୁ ସଂହିତା: କ୍ରୂର ଗ୍ରହ ହେଲେ ସୂର୍ଯ୍ୟ, ମଙ୍ଗଳ, ଶନି, ରାହୁ, କେତୁ, କ୍ଷୀଣ ଚନ୍ଦ୍ର, ଓ ଏମାନଙ୍କ ସହ ବସିଥିବା ବୁଧ। ଅନେକ ଭାବ ପାଇଁ ବହୁବଚନ "କ୍ରୂରାଃ"ର ଅର୍ଥ ଅତି କମରେ ଦୁଇଟି ଗ୍ରହ ନିଆଯାଇଛି। "ଧୀଶ" ଓ "ସୁତପ"କୁ ପଞ୍ଚମେଶ ପଢ଼ାଯାଇଛି। ମିତ୍ର ଓ ଶତ୍ରୁ ରାଶିରେ ନୈସର୍ଗିକ ଓ ତାତ୍କାଳିକ ମୈତ୍ରୀ ମିଶାଇ ନିଆଯାଇଛି। ଶ୍ଳୋକ ଗୁଡ଼ିକ ବହୁତ ସଂକ୍ଷିପ୍ତ, ତେଣୁ ଅନ୍ୟ ପାଠକ ସର୍ତ୍ତକୁ ଅଲଗା ଭାବେ ଭାଗ କରିପାରନ୍ତି।
pA1 || No one can check it, and there is no scientific evidence for past lives. The story is shared by about 1 person in 108. The old book is strict: 72 of its 108 lives pass through naraka. A harsh story is a lesson about greed, anger or broken trust. It is not a judgement on you or your family. || इसे कोई जाँच नहीं सकता, और पूर्वजन्म का कोई वैज्ञानिक प्रमाण नहीं है। यह कथा लगभग हर 108 में से 1 व्यक्ति की है। पुराना ग्रंथ कठोर है: उसके 108 में से 72 जीवन नरक से गुज़रते हैं। कठोर कथा लालच, क्रोध या टूटे भरोसे की सीख है। यह आप पर या आपके परिवार पर कोई फ़ैसला नहीं है। || ଏହାକୁ କେହି ଯାଞ୍ଚ କରିପାରିବେ ନାହିଁ, ଓ ପୂର୍ବଜନ୍ମର କୌଣସି ବୈଜ୍ଞାନିକ ପ୍ରମାଣ ନାହିଁ। ଏହି କଥା ପ୍ରାୟ 108 ଜଣରୁ 1 ଜଣଙ୍କର। ପୁରୁଣା ଗ୍ରନ୍ଥ କଠୋର: ତାର 108ରୁ 72ଟି ଜୀବନ ନର୍କ ଦେଇ ଯାଏ। କଠୋର କଥା ଲୋଭ, କ୍ରୋଧ ବା ଭଙ୍ଗା ବିଶ୍ୱାସର ଶିକ୍ଷା। ଏହା ଆପଣଙ୍କ ବା ଆପଣଙ୍କ ପରିବାର ଉପରେ କୌଣସି ବିଚାର ନୁହେଁ।
pQ2 || What was left out || क्या छोड़ा गया है || କ'ଣ ଛାଡ଼ି ଦିଆଯାଇଛି
pA2 || Nothing is softened. The Karma Vipaka Samhita stories are shortened, but the childlessness, the deaths, the illness, the gifts to priests and the harsh words about women and foreigners are given as the book has them. They are the book's views, not ours. Each person's trade is named, not the caste. A few verses are damaged or unclear, and those points are left out. The Phaladeepika is given as it stands, except its verses on illness, the manner of death and the deaths of children, because they do not tell your own past birth. || कुछ भी नरम नहीं किया गया। कर्मविपाक संहिता की कथाएँ छोटी की गई हैं, पर संतान न होना, मृत्यु, रोग, पुरोहितों को दान और स्त्रियों तथा विदेशियों पर कठोर शब्द वैसे ही दिए हैं जैसे ग्रंथ में हैं। ये ग्रंथ के विचार हैं, हमारे नहीं। हर व्यक्ति का काम बताया गया है, जाति नहीं। कुछ श्लोक टूटे या अस्पष्ट हैं, वे बातें छोड़ी गई हैं। फलदीपिका जैसी है वैसी ही है, केवल रोग, मृत्यु के ढंग और बच्चों की मृत्यु के श्लोक नहीं हैं, क्योंकि वे आपका अपना पूर्वजन्म नहीं बताते। || କିଛି ନରମ କରାଯାଇ ନାହିଁ। କର୍ମବିପାକ ସଂହିତାର କଥାଗୁଡ଼ିକ ଛୋଟ କରାଯାଇଛି, କିନ୍ତୁ ସନ୍ତାନ ନ ହେବା, ମୃତ୍ୟୁ, ରୋଗ, ପୁରୋହିତଙ୍କୁ ଦାନ ଓ ମହିଳା ଏବଂ ବିଦେଶୀଙ୍କ ବିଷୟରେ କଠୋର କଥା ଗ୍ରନ୍ଥରେ ଯେପରି ଅଛି ସେପରି ଦିଆଯାଇଛି। ଏହା ଗ୍ରନ୍ଥର ମତ, ଆମର ନୁହେଁ। ପ୍ରତି ଲୋକଙ୍କ କାମ କୁହାଯାଇଛି, ଜାତି ନୁହେଁ। କିଛି ଶ୍ଳୋକ ଭଙ୍ଗା ବା ଅସ୍ପଷ୍ଟ, ସେ କଥା ଛାଡ଼ି ଦିଆଯାଇଛି। ଫଳଦୀପିକା ଯେପରି ଅଛି ସେପରି ଅଛି, କେବଳ ରୋଗ, ମୃତ୍ୟୁର ପ୍ରକାର ଓ ପିଲାଙ୍କ ମୃତ୍ୟୁର ଶ୍ଳୋକ ନାହିଁ, କାରଣ ସେଗୁଡ଼ିକ ଆପଣଙ୍କ ନିଜ ପୂର୍ବଜନ୍ମ କହନ୍ତି ନାହିଁ।
pA3 || Stories: Karma Vipaka Samhita, read in Sanskrit on TransLiteral Foundations and retold briefly; the chapter is given under each story. World: the lord of the drekkana held by the stronger of the Sun and Moon. Strength is Shadbala, and both are shown when they are within 5 percent. Standing comes from that lord being exalted, fallen or in between. || कथाएँ: कर्मविपाक संहिता, TransLiteral Foundations पर संस्कृत में पढ़कर संक्षेप में कही गई; हर कथा के नीचे उसका अध्याय दिया है। लोक: सूर्य और चंद्र में जो बलवान हो उसके द्रेष्काण का स्वामी। बल षड्बल से है, और 5 प्रतिशत से कम अंतर हो तो दोनों दिखाए जाते हैं। स्थान उस स्वामी के उच्च, नीच या बीच में होने से है। || କଥା: କର୍ମବିପାକ ସଂହିତା, TransLiteral Foundationsରେ ସଂସ୍କୃତରେ ପଢ଼ି ସଂକ୍ଷେପରେ କୁହାଯାଇଛି; ପ୍ରତି କଥା ତଳେ ତାର ଅଧ୍ୟାୟ ଦିଆଯାଇଛି। ଲୋକ: ସୂର୍ଯ୍ୟ ଓ ଚନ୍ଦ୍ର ମଧ୍ୟରୁ ଯାହା ବଳବାନ ତାର ଦ୍ରେଷ୍କାଣର ସ୍ୱାମୀ। ବଳ ଷଡ଼୍‌ବଳରୁ, ଓ 5 ପ୍ରତିଶତରୁ କମ୍ ଅନ୍ତର ଥିଲେ ଦୁଇଟି ଦେଖାଯାଏ। ସ୍ଥାନ ସେହି ସ୍ୱାମୀ ଉଚ୍ଚ, ନୀଚ ବା ମଝିରେ ଥିବାରୁ।
pA4 || Phaladeepika: natural and temporary friendship are taken together (2.21 to 2.23). Direction is that of the sign the planet sits in, as the Sanskrit of 14.24 reads; the English translation takes the planet's own direction. In 12.20 the Sanskrit has a cat where the translation has eggs. "Good varga" in 14.22 is read from the navamsa. Mandi (Gulika) is not used, nor is the drekkana's appearance (14.28). Ketu and the D60 chart are popular for past lives today, but no verse for that was found in these books. The curses in Brihat Parashara ch. 83 were left out. || फलदीपिका: नैसर्गिक और तात्कालिक मैत्री मिलाकर ली गई है (2.21 से 2.23)। दिशा उस राशि की है जिसमें ग्रह बैठा है, जैसा 14.24 के संस्कृत पाठ में है; अंग्रेज़ी अनुवाद ग्रह की अपनी दिशा लेता है। 12.20 के संस्कृत पाठ में बिल्ली है, अनुवाद में अंडे। 14.22 का शुभ वर्ग नवांश से देखा गया है। मांदि (गुलिक) और द्रेष्काण का रूप (14.28) नहीं लिए गए। आजकल पूर्वजन्म के लिए केतु और D60 प्रचलित हैं, पर इन ग्रंथों में ऐसा श्लोक नहीं मिला। बृहत् पाराशर अध्याय 83 के शाप छोड़े गए हैं। || ଫଳଦୀପିକା: ନୈସର୍ଗିକ ଓ ତାତ୍କାଳିକ ମୈତ୍ରୀ ମିଶାଇ ନିଆଯାଇଛି (2.21ରୁ 2.23)। ଦିଗ ସେହି ରାଶିର ଯେଉଁଠାରେ ଗ୍ରହ ଅଛନ୍ତି, ଯେପରି 14.24ର ସଂସ୍କୃତ ପାଠରେ ଅଛି; ଇଂରାଜୀ ଅନୁବାଦ ଗ୍ରହର ନିଜ ଦିଗ ନିଏ। 12.20ର ସଂସ୍କୃତ ପାଠରେ ବିଲେଇ ଅଛି, ଅନୁବାଦରେ ଅଣ୍ଡା। 14.22ର ଶୁଭ ବର୍ଗ ନବାଂଶରୁ ଦେଖାଯାଇଛି। ମାନ୍ଦି (ଗୁଳିକ) ଓ ଦ୍ରେଷ୍କାଣର ରୂପ (14.28) ନିଆଯାଇନାହିଁ। ଆଜିକାଲି ପୂର୍ବଜନ୍ମ ପାଇଁ କେତୁ ଓ D60 ପ୍ରଚଳିତ, କିନ୍ତୁ ଏହି ଗ୍ରନ୍ଥରେ ସେପରି ଶ୍ଳୋକ ମିଳିଲା ନାହିଁ। ବୃହତ୍ ପାରାଶର ଅଧ୍ୟାୟ 83ର ଅଭିଶାପ ଛାଡ଼ି ଦିଆଯାଇଛି।
u6 || Past life: read the old story for the birth star. || पूर्वजन्म: जन्म नक्षत्र की पुरानी कथा पढ़ें। || ପୂର୍ବଜନ୍ମ: ଜନ୍ମ ନକ୍ଷତ୍ରର ପୁରୁଣା କଥା ପଢ଼ନ୍ତୁ।
`;
const U = { en: {}, hi: {}, or: {} };
T.trim().split('\n').forEach(l => { const a = l.split(' || '); if (a.length !== 4) throw new Error('ui line: ' + l.slice(0, 60)); U.en[a[0]] = a[1]; U.hi[a[0]] = a[2]; U.or[a[0]] = a[3]; });
root.UI = U; if (typeof module === 'object' && module.exports) module.exports = U;
})(typeof self !== 'undefined' ? self : this);
