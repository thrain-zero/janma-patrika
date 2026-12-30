(function (root) {
const REG = {}; 'Andaman & Nicobar|अंडमान और निकोबार|ଆଣ୍ଡାମାନ ଓ ନିକୋବର;Andhra Pradesh|आंध्र प्रदेश|ଆନ୍ଧ୍ର ପ୍ରଦେଶ;Assam|असम|ଆସାମ;Chandigarh|चंडीगढ़|ଚଣ୍ଡୀଗଡ଼;Delhi|दिल्ली|ଦିଲ୍ଲୀ;Gujarat|गुजरात|ଗୁଜୁରାଟ;Haryana|हरियाणा|ହରିୟାଣା;Himachal Pradesh|हिमाचल प्रदेश|ହିମାଚଳ ପ୍ରଦେଶ;Jammu & Kashmir|जम्मू और कश्मीर|ଜମ୍ମୁ ଓ କାଶ୍ମୀର;Kerala|केरल|କେରଳ;Lakshadweep|लक्षद्वीप|ଲକ୍ଷଦ୍ୱୀପ;Maharashtra|महाराष्ट्र|ମହାରାଷ୍ଟ୍ର;Manipur|मणिपुर|ମଣିପୁର;Meghalaya|मेघालय|ମେଘାଳୟ;Karnataka|कर्नाटक|କର୍ଣ୍ଣାଟକ;Nagaland|नागालैंड|ନାଗାଲାଣ୍ଡ;Odisha|ओडिशा|ଓଡ଼ିଶା;Puducherry|पुडुचेरी|ପୁଡୁଚେରୀ;Punjab|पंजाब|ପଞ୍ଜାବ;Rajasthan|राजस्थान|ରାଜସ୍ଥାନ;Tamil Nadu|तमिलनाडु|ତାମିଲନାଡୁ;Tripura|त्रिपुरा|ତ୍ରିପୁରା;West Bengal|पश्चिम बंगाल|ପଶ୍ଚିମ ବଙ୍ଗ;Sikkim|सिक्किम|ସିକିମ;Arunachal Pradesh|अरुणाचल प्रदेश|ଅରୁଣାଚଳ ପ୍ରଦେଶ;Mizoram|मिज़ोरम|ମିଜୋରାମ;Goa|गोवा|ଗୋଆ;Bihar|बिहार|ବିହାର;Madhya Pradesh|मध्य प्रदेश|ମଧ୍ୟ ପ୍ରଦେଶ;Uttar Pradesh|उत्तर प्रदेश|ଉତ୍ତର ପ୍ରଦେଶ;Chhattisgarh|छत्तीसगढ़|ଛତିଶଗଡ଼;Jharkhand|झारखंड|ଝାଡ଼ଖଣ୍ଡ;Uttarakhand|उत्तराखंड|ଉତ୍ତରାଖଣ୍ଡ;Telangana|तेलंगाना|ତେଲେଙ୍ଗାନା;Ladakh|लद्दाख|ଲଦାଖ;Dadra, Daman & Diu|दादरा, दमन और दीव|ଦାଦ୍ରା, ଦାମନ ଓ ଦିଉ;Nepal|नेपाल|ନେପାଳ;Bangladesh|बांग्लादेश|ବାଂଲାଦେଶ;Pakistan|पाकिस्तान|ପାକିସ୍ତାନ;Sri Lanka|श्रीलंका|ଶ୍ରୀଲଙ୍କା;Bhutan|भूटान|ଭୁଟାନ'.split(';').forEach(l => { const a = l.split('|'); REG[a[0]] = { hi: a[1], or: a[2] }; }); root.REGION = REG;
const T = `
good || Good || अच्छा || ଭଲ
mixed || Mixed || मिला-जुला || ମିଶ୍ରିତ
care || Take care || ध्यान दें || ଯତ୍ନ ନିଅନ୍ତୁ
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
lookB || {0} looks at this house and adds pressure. || {0} की दृष्टि इस भाव पर दबाव डालती है। || {0}ଙ୍କ ଦୃଷ୍ଟି ଏହି ଭାବ ଉପରେ ଚାପ ଦିଏ।
saOwn || Like a ruler: respected and placed in charge of people and places. || शासक की तरह: सम्मानित, लोगों और स्थानों की ज़िम्मेदारी। || ଶାସକ ଭଳି: ସମ୍ମାନିତ, ଲୋକ ଓ ସ୍ଥାନର ଦାୟିତ୍ୱ।
moWane || Sensitive and changeable; strength and confidence grow with support and rest. || संवेदनशील और बदलता मन; साथ और आराम से ताक़त बढ़ती है। || ସମ୍ବେଦନଶୀଳ ଓ ବଦଳୁଥିବା ମନ; ସାଥ ଓ ବିଶ୍ରାମରେ ବଳ ବଢ଼େ।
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
careful || Be careful about || इन बातों का ध्यान रखें || ଏସବୁକୁ ଧ୍ୟାନ ଦିଅନ୍ତୁ
when || When? || कब? || କେବେ?
unkDates || The birth time is not known, so these dates can be wrong by a year or more. || जन्म समय पता नहीं है, इसलिए ये तारीख़ें एक साल या ज़्यादा आगे-पीछे हो सकती हैं। || ଜନ୍ମ ସମୟ ଜଣା ନାହିଁ, ତେଣୁ ଏହି ତାରିଖ ବର୍ଷେ ବା ଅଧିକ ଆଗପଛ ହୋଇପାରେ।
better || Better times || बेहतर समय || ଭଲ ସମୟ
slow || Go slowly || धीरे चलें || ଧୀରେ ଚାଲନ୍ତୁ
noBetter || No strongly favourable period stands out in the next 15 years. Steady effort matters more than timing here. || अगले 15 सालों में कोई ख़ास शुभ समय नहीं दिखता। यहाँ समय से ज़्यादा लगातार मेहनत ज़रूरी है। || ଆଗାମୀ 15 ବର୍ଷରେ କୌଣସି ବିଶେଷ ଶୁଭ ସମୟ ଦେଖାଯାଉ ନାହିଁ। ଏଠାରେ ସମୟଠାରୁ ନିରନ୍ତର ପରିଶ୍ରମ ଅଧିକ ଜରୁରୀ।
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
md1 || A mild form. Mars is in a place that causes it, but it is softened. || हल्का दोष। मंगल ऐसे स्थान में है, पर उसका असर कम हो जाता है। || ହାଲୁକା ଦୋଷ। ମଙ୍ଗଳ ସେପରି ସ୍ଥାନରେ ଅଛି, କିନ୍ତୁ ଏହାର ପ୍ରଭାବ କମିଯାଏ।
md2 || Yes, by the usual rule. Mars is in one of the places that cause it. || हाँ, सामान्य नियम से। मंगल ऐसे स्थान में है। || ହଁ, ସାଧାରଣ ନିୟମ ଅନୁସାରେ। ମଙ୍ଗଳ ସେପରି ସ୍ଥାନରେ ଅଛି।
mdNote || This is very common; more than half of all charts have it. It does not mean a marriage will fail. || यह बहुत आम है; आधे से ज़्यादा कुंडलियों में होता है। इसका अर्थ यह नहीं कि विवाह असफल होगा। || ଏହା ବହୁତ ସାଧାରଣ; ଅଧାରୁ ଅଧିକ କୁଣ୍ଡଳୀରେ ଥାଏ। ଏହାର ଅର୍ଥ ନୁହେଁ ଯେ ବିବାହ ବିଫଳ ହେବ।
canDo || What you can do || आप क्या कर सकते हैं || ଆପଣ କ'ଣ କରିପାରିବେ
why || Why does it say this? || ऐसा क्यों कहा गया? || ଏପରି କାହିଁକି କୁହାଗଲା?
forAst || For those who know astrology || ज्योतिष जानने वालों के लिए || ଜ୍ୟୋତିଷ ଜାଣିଥିବା ଲୋକଙ୍କ ପାଇଁ
karaka || The planets that stand for this topic: {0}. || इस विषय के कारक ग्रह: {0}। || ଏହି ବିଷୟର କାରକ ଗ୍ରହ: {0}।
seen || How others see you || लोग आपको कैसे देखते हैं || ଲୋକେ ଆପଣଙ୍କୁ କିପରି ଦେଖନ୍ତି
inside || How you feel inside || आप भीतर से कैसे हैं || ଆପଣ ଭିତରୁ କିପରି
star || Your birth star || आपका जन्म नक्षत्र || ଆପଣଙ୍କ ଜନ୍ମ ନକ୍ଷତ୍ର
fLag || From your rising sign (Lagna), {0} || आपके लग्न {0} से || ଆପଣଙ୍କ ଲଗ୍ନ {0}ରୁ
fMoon || From your Moon sign (rashi), {0} || आपकी चंद्र राशि {0} से || ଆପଣଙ୍କ ଚନ୍ଦ୍ର ରାଶି {0}ରୁ
fNak || From your nakshatra, {0} || आपके नक्षत्र {0} से || ଆପଣଙ୍କ ନକ୍ଷତ୍ର {0}ରୁ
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
wNb || A helper planet lifts it, so early weakness can turn into later strength. || एक सहायक ग्रह इसे उठाता है, इसलिए शुरू की कमज़ोरी बाद में ताक़त बन सकती है। || ଗୋଟିଏ ସାହାଯ୍ୟକାରୀ ଗ୍ରହ ଏହାକୁ ଉଠାଏ, ତେଣୁ ଆରମ୍ଭର ଦୁର୍ବଳତା ପରେ ବଳ ହୋଇପାରେ।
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
phm || A phase to go slowly || धीरे चलने का दौर || ଧୀରେ ଚାଲିବାର ସମୟ
focus || Until {0}. The focus is on: {1}. || {0} तक। ध्यान इन पर है: {1}। || {0} ପର୍ଯ୍ୟନ୍ତ। ଧ୍ୟାନ ଏସବୁ ଉପରେ: {1}।
bigger || The bigger picture || बड़ी तस्वीर || ବଡ଼ ଚିତ୍ର
bigT || You are in a long period led by {0}: {1}. It is about: {2}. || आप {0} के लंबे समय में हैं: {1}। यह इनसे जुड़ा है: {2}। || ଆପଣ {0}ଙ୍କ ଦୀର୍ଘ ସମୟରେ ଅଛନ୍ତି: {1}। ଏହା ଏସବୁ ବିଷୟରେ: {2}।
bookS || What the old books say about {0} placed like yours: || ऐसे स्थित {0} के बारे में पुराने ग्रंथ कहते हैं: || ଏପରି ସ୍ଥିତ {0}ଙ୍କ ବିଷୟରେ ପୁରୁଣା ଗ୍ରନ୍ଥ କହେ:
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
ssT || It is a stretch of about seven and a half years when Saturn passes near your birth Moon. Tradition calls it a time of more duty and slower reward. Many people build something lasting in it. || लगभग साढ़े सात साल, जब शनि आपके जन्म चंद्र के पास से गुज़रता है। परंपरा इसे ज़्यादा ज़िम्मेदारी और धीमे फल का समय कहती है। बहुत से लोग इसी में कुछ टिकाऊ बनाते हैं। || ପ୍ରାୟ ସାଢ଼େ ସାତ ବର୍ଷ, ଯେତେବେଳେ ଶନି ଆପଣଙ୍କ ଜନ୍ମ ଚନ୍ଦ୍ର ପାଖ ଦେଇ ଯାଏ। ପରମ୍ପରା ଏହାକୁ ଅଧିକ ଦାୟିତ୍ୱ ଓ ଧୀର ଫଳର ସମୟ କହେ। ଅନେକ ଲୋକ ଏହି ସମୟରେ ସ୍ଥାୟୀ କିଛି ଗଢ଼ନ୍ତି।
ssAll || All Sade Sati dates || साढ़े साती की सभी तारीख़ें || ସାଢ଼େସାତିର ସବୁ ତାରିଖ
sp1 || Beginning || शुरुआत || ଆରମ୍ଭ
sp2 || Middle || मध्य || ମଧ୍ୟ
sp3 || End || अंत || ଶେଷ
allP || All long periods (mahadasha) || सभी लंबे समय (महादशा) || ସବୁ ଦୀର୍ଘ ସମୟ (ମହାଦଶା)
dw2 || A good day || अच्छा दिन || ଭଲ ଦିନ
dw1 || A fairly good day || ठीक-ठाक अच्छा दिन || ମୋଟାମୋଟି ଭଲ ଦିନ
dw0 || A mixed day || मिला-जुला दिन || ମିଶ୍ରିତ ଦିନ
dwm1 || A quiet day || शांत दिन || ଶାନ୍ତ ଦିନ
dwm2 || A day to go slowly || धीरे चलने का दिन || ଧୀରେ ଚାଲିବାର ଦିନ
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
nLater || * From later tradition, not from the oldest books. || * यह बाद की परंपरा से है, सबसे पुराने ग्रंथों से नहीं। || * ଏହା ପରବର୍ତ୍ତୀ ପରମ୍ପରାରୁ, ସବୁଠାରୁ ପୁରୁଣା ଗ୍ରନ୍ଥରୁ ନୁହେଁ।
nModern || * A modern idea, not found in the old books. || * यह आधुनिक धारणा है, पुराने ग्रंथों में नहीं मिलती। || * ଏହା ଆଧୁନିକ ଧାରଣା, ପୁରୁଣା ଗ୍ରନ୍ଥରେ ନାହିଁ।
nKoota || * Books give slightly different points for this part, so another app or priest may get a slightly different total. || * इस भाग के अंक अलग-अलग ग्रंथों में थोड़े अलग हैं, इसलिए दूसरे ऐप या पंडित का कुल अंक थोड़ा अलग हो सकता है। || * ଏହି ଭାଗର ଅଙ୍କ ଭିନ୍ନ ଭିନ୍ନ ଗ୍ରନ୍ଥରେ ଟିକେ ଅଲଗା, ତେଣୁ ଅନ୍ୟ ଆପ୍ ବା ପଣ୍ଡିତଙ୍କ ମୋଟ ଅଙ୍କ ଟିକେ ଅଲଗା ହୋଇପାରେ।
nDate || * Not on the published 2027 list we compared. Other almanacs may skip this day. || * यह दिन 2027 की उस प्रकाशित सूची में नहीं है जिससे मिलान किया गया। दूसरे पंचांग इसे छोड़ सकते हैं। || * ଯେଉଁ ପ୍ରକାଶିତ 2027 ତାଲିକା ସହ ମିଳାଯାଇଛି, ସେଥିରେ ଏହି ଦିନ ନାହିଁ। ଅନ୍ୟ ପଞ୍ଜିକା ଏହାକୁ ଛାଡ଼ିପାରେ।
nDateC || Only 2027 dates, except March, were compared with a published list. || केवल 2027 की तारीख़ें (मार्च छोड़कर) प्रकाशित सूची से मिलाई गई हैं। || କେବଳ 2027ର ତାରିଖ (ମାର୍ଚ୍ଚ ଛାଡ଼ି) ପ୍ରକାଶିତ ତାଲିକା ସହ ମିଳାଯାଇଛି।
nOwn || * Good, Mixed and Take care are this app's own summary, not words from the old books. || * "अच्छा", "मिला-जुला" और "ध्यान दें" इस ऐप का अपना सार है, पुराने ग्रंथों के शब्द नहीं। || * "ଭଲ", "ମିଶ୍ରିତ" ଓ "ଯତ୍ନ ନିଅନ୍ତୁ" ଏହି ଆପର ନିଜ ସାରାଂଶ, ପୁରୁଣା ଗ୍ରନ୍ଥର ଶବ୍ଦ ନୁହେଁ।
nTimes || * Better and slower times are this app's own reading of the periods. || * बेहतर और धीमे समय इस ऐप ने दशाओं से स्वयं निकाले हैं। || * ଭଲ ଓ ଧୀର ସମୟ ଏହି ଆପ୍ ଦଶାରୁ ନିଜେ ବାହାର କରିଛି।
nEdgeL || * Your Lagna is very close to the edge of a sign. If the birth time is off by a few minutes, the Lagna and houses may change. || * आपका लग्न राशि के किनारे के बहुत पास है। जन्म समय कुछ मिनट ग़लत हो तो लग्न और भाव बदल सकते हैं। || * ଆପଣଙ୍କ ଲଗ୍ନ ରାଶିର ଧାରର ବହୁତ ପାଖରେ। ଜନ୍ମ ସମୟ କିଛି ମିନିଟ୍ ଭୁଲ ଥିଲେ ଲଗ୍ନ ଓ ଭାବ ବଦଳିପାରେ।
nEdgeM || * Your birth Moon is very close to the edge of a star. Another app may show the next star, and the period dates would change. || * आपका जन्म चंद्र नक्षत्र के किनारे के बहुत पास है। दूसरा ऐप अगला नक्षत्र दिखा सकता है, और दशा की तारीख़ें बदल जाएँगी। || * ଆପଣଙ୍କ ଜନ୍ମ ଚନ୍ଦ୍ର ନକ୍ଷତ୍ରର ଧାରର ବହୁତ ପାଖରେ। ଅନ୍ୟ ଆପ୍ ପାଖ ନକ୍ଷତ୍ର ଦେଖାଇପାରେ, ଓ ଦଶାର ତାରିଖ ବଦଳିଯିବ।
starQ || What does * mean? || * का क्या अर्थ है? || * ର ଅର୍ଥ କ'ଣ?
starA || The sources differ, or the old book could not be read, or it is this app's own summary. A short note beside it says which. || स्रोतों में अंतर है, या पुराना ग्रंथ पढ़ा नहीं जा सका, या यह इस ऐप का अपना सार है। पास का छोटा नोट बताता है कि कौन सी बात है। || ଉତ୍ସରେ ଭିନ୍ନତା ଅଛି, ବା ପୁରୁଣା ଗ୍ରନ୍ଥ ପଢ଼ିହେଲା ନାହିଁ, ବା ଏହା ଏହି ଆପର ନିଜ ସାରାଂଶ। ପାଖର ଛୋଟ ଟିପ୍ପଣୀ କେଉଁଟି ତାହା କହେ।
words || What the words mean || शब्दों का अर्थ || ଶବ୍ଦର ଅର୍ଥ
wordsT || Good means better than most charts. Mixed means about average. Take care means it needs more attention. In lists, + helps, − asks for care and ± is a bit of both. || "अच्छा" यानी ज़्यादातर कुंडलियों से बेहतर। "मिला-जुला" यानी सामान्य। "ध्यान दें" यानी ज़्यादा ध्यान चाहिए। सूची में + शुभ है, − में सावधानी चाहिए और ± में दोनों हैं। || "ଭଲ" ଅର୍ଥ ଅଧିକାଂଶ କୁଣ୍ଡଳୀଠାରୁ ଭଲ। "ମିଶ୍ରିତ" ଅର୍ଥ ସାଧାରଣ। "ଯତ୍ନ ନିଅନ୍ତୁ" ଅର୍ଥ ଅଧିକ ଧ୍ୟାନ ଦରକାର। ତାଲିକାରେ + ଶୁଭ, − ରେ ସାବଧାନତା ଓ ± ରେ ଦୁଇଟିଯାକ।
believe || How much should I believe? || कितना मानें? || କେତେ ବିଶ୍ୱାସ କରିବେ?
bel1 || The planet positions and period dates are calculated by standard astronomy and were checked on 1,500 random births against the Swiss Ephemeris. || ग्रहों की स्थिति और तारीख़ें मानक खगोल गणना से हैं और 1,500 जन्मों पर स्विस एफ़ेमेरिस से जाँची गई हैं। || ଗ୍ରହ ସ୍ଥିତି ଓ ତାରିଖ ମାନକ ଜ୍ୟୋତିର୍ବିଜ୍ଞାନ ଗଣନାରୁ ଆସିଛି ଓ 1,500 ଜନ୍ମ ଉପରେ ସ୍ୱିସ୍ ଏଫିମେରିସ୍ ସହ ଯାଞ୍ଚ ହୋଇଛି।
bel2 || The readings are tradition. Scientific studies have not found that astrology can predict events. Rely on doctors, facts and people you trust. || यहाँ लिखे फल परंपरा से आते हैं। वैज्ञानिक अध्ययनों में यह नहीं पाया गया कि ज्योतिष घटनाएँ बता सकता है। डॉक्टर, तथ्यों और भरोसेमंद लोगों पर निर्भर रहें। || ଫଳ ପରମ୍ପରାରୁ ଆସିଛି। ବୈଜ୍ଞାନିକ ଅଧ୍ୟୟନରେ ଜ୍ୟୋତିଷ ଘଟଣା କହିପାରେ ବୋଲି ମିଳିନାହିଁ। ଡାକ୍ତର, ତଥ୍ୟ ଓ ଭରସାଯୋଗ୍ୟ ଲୋକଙ୍କ ଉପରେ ନିର୍ଭର କରନ୍ତୁ।
notice || Read the first notice again || पहली सूचना फिर पढ़ें || ପ୍ରଥମ ସୂଚନା ପୁଣି ପଢ଼ନ୍ତୁ
mName || Marriage matching || विवाह मिलान || ବିବାହ ମେଳ
mSub || Compare two charts and find good dates || दो कुंडलियाँ मिलाएँ, शुभ तारीख़ें देखें || ଦୁଇଟି କୁଣ୍ଡଳୀ ମିଳାନ୍ତୁ, ଶୁଭ ତାରିଖ ଦେଖନ୍ତୁ
mIntro || Enter the birth details of both people. The app compares their birth Moons by the traditional 36-point method. || दोनों का जन्म विवरण भरें। ऐप पारंपरिक 36 गुण विधि से दोनों के जन्म चंद्र का मिलान करता है। || ଦୁହିଁଙ୍କ ଜନ୍ମ ବିବରଣୀ ଦିଅନ୍ତୁ। ଆପ୍ ପାରମ୍ପରିକ 36 ଗୁଣ ପଦ୍ଧତିରେ ଦୁହିଁଙ୍କ ଜନ୍ମ ଚନ୍ଦ୍ର ମିଳାଏ।
mSame || Both entries are the same. Enter two different people. || दोनों विवरण एक जैसे हैं। दो अलग लोगों का विवरण भरें। || ଦୁଇଟି ବିବରଣୀ ସମାନ। ଦୁଇ ଜଣ ଅଲଗା ଲୋକଙ୍କ ବିବରଣୀ ଦିଅନ୍ତୁ।
srcB || (BPHS ch. 24) || (बृहत् पाराशर, अध्याय 24) || (ବୃହତ୍ ପାରାଶର, ଅଧ୍ୟାୟ 24)
srcP || (Phaladeepika ch. 8) || (फलदीपिका, अध्याय 8) || (ଫଳଦୀପିକା, ଅଧ୍ୟାୟ 8)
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
mg2 || Mangal dosha: both have it, which tradition treats as balanced. || मंगल दोष: दोनों में है, जिसे परंपरा संतुलित मानती है। || ମଙ୍ଗଳ ଦୋଷ: ଦୁହିଁଙ୍କର ଅଛି, ଯାହାକୁ ପରମ୍ପରା ସନ୍ତୁଳିତ ମାନେ।
mg1 || Mangal dosha: only the {0} has it. Families often ask a priest about this. || मंगल दोष: केवल {0} में है। परिवार अक्सर इस पर पंडित से पूछते हैं। || ମଙ୍ଗଳ ଦୋଷ: କେବଳ {0}ଙ୍କର ଅଛି। ପରିବାର ପ୍ରାୟ ଏ ବିଷୟରେ ପଣ୍ଡିତଙ୍କୁ ପଚାରନ୍ତି।
mg1x || Mangal dosha: only the {0} has it, in a mild form. || मंगल दोष: केवल {0} में है, और हल्का है। || ମଙ୍ଗଳ ଦୋଷ: କେବଳ {0}ଙ୍କର ଅଛି, ଓ ହାଲୁକା।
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
tech1 || Books: Brihat Parashara Hora Shastra (houses, periods, ashtakavarga), Phaladeepika (yogas, planets in houses, signs, transits), Brihat Samhita and Brihat Jataka (birth stars, wedding stars). The wording is condensed and rewritten, not quoted. For the Sun in houses 1 to 7, fields of work, Neecha bhanga and some vedha pairs, the scanned text was not readable, so the commonly taught version is used. || ग्रंथ: बृहत् पाराशर होरा शास्त्र (भाव, दशा, अष्टकवर्ग), फलदीपिका (योग, भावों में ग्रह, राशि, गोचर), बृहत् संहिता और बृहत् जातक (जन्म नक्षत्र, विवाह नक्षत्र)। शब्द संक्षेप में नए सिरे से लिखे गए हैं। भाव 1 से 7 में सूर्य, काम के क्षेत्र, नीच भंग और कुछ वेध के लिए स्कैन पढ़ा नहीं जा सका, इसलिए प्रचलित रूप लिया गया है। || ଗ୍ରନ୍ଥ: ବୃହତ୍ ପାରାଶର ହୋରା ଶାସ୍ତ୍ର (ଭାବ, ଦଶା, ଅଷ୍ଟକବର୍ଗ), ଫଳଦୀପିକା (ଯୋଗ, ଭାବରେ ଗ୍ରହ, ରାଶି, ଗୋଚର), ବୃହତ୍ ସଂହିତା ଓ ବୃହତ୍ ଜାତକ (ଜନ୍ମ ନକ୍ଷତ୍ର, ବିବାହ ନକ୍ଷତ୍ର)। ଶବ୍ଦ ସଂକ୍ଷେପରେ ନୂଆ କରି ଲେଖାଯାଇଛି। ଭାବ 1ରୁ 7ରେ ସୂର୍ଯ୍ୟ, କାମର କ୍ଷେତ୍ର, ନୀଚ ଭଙ୍ଗ ଓ କିଛି ବେଧ ପାଇଁ ସ୍କାନ୍ ପଢ଼ିହେଲା ନାହିଁ, ତେଣୁ ପ୍ରଚଳିତ ରୂପ ନିଆଯାଇଛି।
tech2 || Method: Lahiri ayanamsa, whole-sign houses, mean Rahu and Ketu, Vimshottari years of 365.25 days. Births outside India use the birthplace's own clock, with past clock changes taken from this device's time zone records. In India IST is UTC+5:30. For Indian births from September 1942 to October 1945, Indian clocks ran one hour ahead; subtract that hour. Good, Mixed and Take care, the advice and the better times are this app's own summary. Full Shadbala is calculated only for the Sun and Moon, on the Past life tab. || विधि: लाहिरी अयनांश, पूर्ण राशि भाव, मध्यम राहु-केतु, 365.25 दिन का विंशोत्तरी वर्ष। भारत के बाहर के जन्म में वहीं की घड़ी ली जाती है और घड़ी के पुराने बदलाव इस फ़ोन या कंप्यूटर के रिकॉर्ड से आते हैं। भारत में IST यानी UTC+5:30। सितंबर 1942 से अक्टूबर 1945 तक भारत की घड़ियाँ एक घंटा आगे थीं; वह घंटा घटाएँ। अच्छा, मिला-जुला, ध्यान दें, सलाह और बेहतर समय इस ऐप का अपना सार है। पूरा षड्बल केवल सूर्य और चंद्र का, पूर्वजन्म वाले भाग के लिए निकाला गया है। || ପଦ୍ଧତି: ଲାହିରୀ ଅୟନାଂଶ, ପୂର୍ଣ୍ଣ ରାଶି ଭାବ, ମଧ୍ୟମ ରାହୁ-କେତୁ, 365.25 ଦିନର ବିଂଶୋତ୍ତରୀ ବର୍ଷ। ଭାରତ ବାହାରର ଜନ୍ମରେ ସେଠାକାର ଘଣ୍ଟା ନିଆଯାଏ ଓ ଘଣ୍ଟାର ପୁରୁଣା ପରିବର୍ତ୍ତନ ଏହି ଫୋନ ବା କମ୍ପ୍ୟୁଟରର ରେକର୍ଡରୁ ଆସେ। ଭାରତରେ IST ଅର୍ଥାତ୍ UTC+5:30। ସେପ୍ଟେମ୍ବର 1942ରୁ ଅକ୍ଟୋବର 1945 ଯାଏ ଭାରତର ଘଣ୍ଟା ଏକ ଘଣ୍ଟା ଆଗରେ ଥିଲା; ସେହି ଘଣ୍ଟା କମାନ୍ତୁ। ଭଲ, ମିଶ୍ରିତ, ଯତ୍ନ ନିଅନ୍ତୁ, ପରାମର୍ଶ ଓ ଭଲ ସମୟ ଏହି ଆପର ନିଜ ସାରାଂଶ। ପୂରା ଷଡ଼୍‌ବଳ କେବଳ ସୂର୍ଯ୍ୟ ଓ ଚନ୍ଦ୍ରଙ୍କର, ପୂର୍ବଜନ୍ମ ଅଂଶ ପାଇଁ ଗଣନା ହୋଇଛି।
tech3 || Matching: ashtakoota tables as commonly published; vashya and yoni points differ slightly between books. Wedding dates use the 11 marriage stars of Brihat Samhita ch. 100 and avoid Chaturmas, Kharmas, extra months, rikta tithis, Amavasya, Vishti, Vyatipata, Vaidhriti, and hidden Jupiter or Venus. || मिलान: अष्टकूट की प्रचलित सारणियाँ; वश्य और योनि के अंक ग्रंथों में थोड़े अलग हैं। तारीख़ों में बृहत् संहिता अध्याय 100 के 11 विवाह नक्षत्र लिए गए हैं और चातुर्मास, खरमास, अधिक मास, रिक्ता तिथि, अमावस्या, विष्टि, व्यतीपात, वैधृति तथा गुरु-शुक्र अस्त छोड़े गए हैं। || ମେଳ: ଅଷ୍ଟକୂଟର ପ୍ରଚଳିତ ସାରଣୀ; ବଶ୍ୟ ଓ ଯୋନିର ଅଙ୍କ ଗ୍ରନ୍ଥରେ ଟିକେ ଅଲଗା। ତାରିଖ ପାଇଁ ବୃହତ୍ ସଂହିତା ଅଧ୍ୟାୟ 100ର 11ଟି ବିବାହ ନକ୍ଷତ୍ର ନିଆଯାଇଛି ଓ ଚାତୁର୍ମାସ୍ୟ, ଖରମାସ, ଅଧିକ ମାସ, ରିକ୍ତା ତିଥି, ଅମାବାସ୍ୟା, ବିଷ୍ଟି, ବ୍ୟତୀପାତ, ବୈଧୃତି ଓ ଗୁରୁ-ଶୁକ୍ର ଅସ୍ତ ଛାଡ଼ି ଦିଆଯାଇଛି।
tech4 || Left out on purpose: length of life, death, loss of children, and the character of women and castes. || जानबूझकर छोड़ा गया: आयु, मृत्यु, संतान की हानि, और स्त्रियों या जातियों के चरित्र की बातें। || ଜାଣିଶୁଣି ଛାଡ଼ି ଦିଆଯାଇଛି: ଆୟୁ, ମୃତ୍ୟୁ, ସନ୍ତାନ ହାନି, ଓ ମହିଳା ବା ଜାତିର ଚରିତ୍ର କଥା।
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
pSub || What three old books say about the life before this one. || इस जीवन से पहले के जीवन के बारे में तीन पुराने ग्रंथ क्या कहते हैं। || ଏହି ଜୀବନ ପୂର୍ବର ଜୀବନ ବିଷୟରେ ତିନୋଟି ପୁରୁଣା ଗ୍ରନ୍ଥ କ'ଣ କହନ୍ତି।
pStory || The life the book tells || ग्रंथ में बताया गया जीवन || ଗ୍ରନ୍ଥ କହୁଥିବା ଜୀବନ
pFor || Told for everyone born with the Moon in {0}, pada {1}. || {0} नक्षत्र के चरण {1} में जन्मे सभी लोगों के लिए। || {0} ନକ୍ଷତ୍ରର ପାଦ {1}ରେ ଜନ୍ମିତ ସମସ୍ତଙ୍କ ପାଇଁ।
pThen || What came after || उसके बाद क्या हुआ || ତା ପରେ କ'ଣ ହେଲା
pNow || Now, born human again || अब फिर मनुष्य जन्म || ଏବେ ପୁଣି ମଣିଷ ଜନ୍ମ
pGift || With {0} || साथ में: {0} || ସାଙ୍ଗରେ: {0}
pMend || What the book asks, to set it right || इसे सुधारने के लिए ग्रंथ क्या कहता है || ଏହାକୁ ସୁଧାରିବା ପାଇଁ ଗ୍ରନ୍ଥ କ'ଣ କହେ
pMendN || Do only what feels right to you. No one should ask you to pay for this. || वही करें जो आपको ठीक लगे। इसके लिए किसी को आपसे पैसे नहीं माँगने चाहिए। || ଆପଣଙ୍କୁ ଯାହା ଠିକ୍ ଲାଗେ କେବଳ ତାହା କରନ୍ତୁ। ଏଥିପାଇଁ କେହି ଆପଣଙ୍କଠାରୁ ଟଙ୍କା ମାଗିବା ଉଚିତ ନୁହେଁ।
pSrcK || Karma Vipaka Samhita, chapter {0} || कर्मविपाक संहिता, अध्याय {0} || କର୍ମବିପାକ ସଂହିତା, ଅଧ୍ୟାୟ {0}
pUnk || The story depends on the time of day. Open the one that fits the birth. || यह कथा जन्म के समय पर निर्भर है। जो समय सही हो उसे खोलें। || ଏହି କଥା ଜନ୍ମ ସମୟ ଉପରେ ନିର୍ଭର କରେ। ଯେଉଁ ସମୟ ଠିକ୍, ତାହା ଖୋଲନ୍ତୁ।
pEdge || This birth is within minutes of the next pada. If the time is a little off, the story is this one instead. || यह जन्म अगले चरण से कुछ ही मिनट दूर है। समय थोड़ा भी ग़लत हो तो कथा यह होगी। || ଏହି ଜନ୍ମ ପାଖ ପାଦରୁ ମାତ୍ର କିଛି ମିନିଟ ଦୂରରେ। ସମୟ ଟିକେ ଭୁଲ ହେଲେ କଥା ଏହା ହେବ।
pWorld || The world you came from || आप किस लोक से आए || ଆପଣ କେଉଁ ଲୋକରୁ ଆସିଛନ୍ତି
pw_deva || The world of the gods || देवलोक || ଦେବଲୋକ
pw_pitri || The world of the ancestors || पितृलोक || ପିତୃଲୋକ
pw_tiryak || The world of animals and birds || पशु-पक्षियों का लोक || ପଶୁପକ୍ଷୀଙ୍କ ଲୋକ
pw_naraka || Naraka, where old debts are paid || नरक, जहाँ पुराने ऋण चुकाए जाते हैं || ନର୍କ, ଯେଉଁଠାରେ ପୁରୁଣା ଋଣ ଶୁଝାଯାଏ
pr_high || Your standing in that life was high. || उस जीवन में आपका स्थान ऊँचा था। || ସେହି ଜୀବନରେ ଆପଣଙ୍କ ସ୍ଥାନ ଉଚ୍ଚ ଥିଲା।
pr_mid || Your standing in that life was in the middle. || उस जीवन में आपका स्थान मध्यम था। || ସେହି ଜୀବନରେ ଆପଣଙ୍କ ସ୍ଥାନ ମଧ୍ୟମ ଥିଲା।
pr_low || Your standing in that life was humble. || उस जीवन में आपका स्थान साधारण था। || ସେହି ଜୀବନରେ ଆପଣଙ୍କ ସ୍ଥାନ ସାଧାରଣ ଥିଲା।
pSrcB || Brihat Jataka 25.14, read from {0}, the stronger of the Sun and Moon in this chart || बृहत् जातक 25.14, {0} से, जो इस कुंडली में सूर्य और चंद्र में अधिक बलवान है || ବୃହତ୍ ଜାତକ 25.14, {0}ରୁ, ଯାହା ଏହି କୁଣ୍ଡଳୀରେ ସୂର୍ଯ୍ୟ ଓ ଚନ୍ଦ୍ର ମଧ୍ୟରେ ଅଧିକ ବଳବାନ
pSrcB1 || Brihat Jataka 25.14, read from {0} || बृहत् जातक 25.14, {0} से || ବୃହତ୍ ଜାତକ 25.14, {0}ରୁ
pTwo || The Sun and Moon are about equally strong in this chart, so both answers are shown. || इस कुंडली में सूर्य और चंद्र लगभग बराबर बलवान हैं, इसलिए दोनों उत्तर दिए गए हैं। || ଏହି କୁଣ୍ଡଳୀରେ ସୂର୍ଯ୍ୟ ଓ ଚନ୍ଦ୍ର ପ୍ରାୟ ସମାନ ବଳବାନ, ତେଣୁ ଦୁଇଟି ଉତ୍ତର ଦିଆଯାଇଛି।
pSome || Without a birth time, it is one of these. || जन्म समय के बिना, इनमें से कोई एक। || ଜନ୍ମ ସମୟ ବିନା, ଏଥିରୁ ଗୋଟିଏ।
pHow || How and where you lived || आप कैसे और कहाँ रहे || ଆପଣ କିପରି ଓ କେଉଁଠାରେ ରହିଲେ
pkForm || Born as || जन्म || ଜନ୍ମ
pf_human || A human being || मनुष्य || ମଣିଷ
pf_animal || An animal || पशु || ପଶୁ
pf_bird || A bird || पक्षी || ପକ୍ଷୀ
pf_plant || A tree or plant || पेड़ या पौधा || ଗଛ ବା ଲତା
pkPlace || Lived in || स्थान || ସ୍ଥାନ
pp_gods || The land of the gods || देवभूमि || ଦେବଭୂମି
pp_far || A far country or an island || दूर का देश या द्वीप || ଦୂର ଦେଶ ବା ଦ୍ୱୀପ
pp_arya || India, in the northern plains || भारत, उत्तर का मैदान (आर्यावर्त) || ଭାରତ, ଉତ୍ତର ସମତଳ (ଆର୍ଯ୍ୟାବର୍ତ୍ତ)
pp_river || India, beside the holy rivers || भारत, पवित्र नदियों के किनारे || ଭାରତ, ପବିତ୍ର ନଦୀ କୂଳରେ
pp_holy || India, in a holy place || भारत, किसी तीर्थ में || ଭାରତ, କୌଣସି ତୀର୍ଥରେ
pp_foreign || Among foreign peoples || विदेशी लोगों के बीच || ବିଦେଶୀ ଲୋକଙ୍କ ମଧ୍ୟରେ
pp_hills || India, in mountains and forests || भारत, पहाड़ों और जंगलों में || ଭାରତ, ପାହାଡ଼ ଓ ଜଙ୍ଗଲରେ
pp_kikata || India, in Kikata (today's Bihar) || भारत, कीकट में (आज का बिहार) || ଭାରତ, କୀକଟରେ (ଆଜିର ବିହାର)
pkHome || This birth || यह जन्म || ଏହି ଜନ୍ମ
pHome || In the same land as the last one || पिछले जन्म वाली ही भूमि में || ପୂର୍ବ ଜନ୍ମର ସେହି ଭୂମିରେ
pkMerit || Good deeds carried over || साथ आया पुण्य || ସାଙ୍ଗରେ ଆସିଥିବା ପୁଣ୍ୟ
pSrcP || Phaladeepika 14.24 to 14.29, read from {0}, lord of the 9th house. * The last line is this app's own reading of that house. || फलदीपिका 14.24 से 14.29, नौवें भाव के स्वामी {0} से। * आख़िरी पंक्ति उस भाव का इस ऐप का अपना सार है। || ଫଳଦୀପିକା 14.24ରୁ 14.29, ନବମ ଭାବର ସ୍ୱାମୀ {0}ରୁ। * ଶେଷ ଧାଡ଼ି ସେହି ଭାବର ଏହି ଆପର ନିଜ ସାରାଂଶ।
pTime || This part needs a birth time, because it is read from the houses. || यह भाग भावों से देखा जाता है, इसलिए इसके लिए जन्म समय चाहिए। || ଏହି ଅଂଶ ଭାବରୁ ଦେଖାଯାଏ, ତେଣୁ ଏଥିପାଇଁ ଜନ୍ମ ସମୟ ଦରକାର।
pDiff || The books use different methods, so their answers need not match. Each is shown as it stands. || ग्रंथों की विधियाँ अलग हैं, इसलिए उत्तर एक जैसे होना ज़रूरी नहीं। हर उत्तर वैसा ही दिखाया गया है। || ଗ୍ରନ୍ଥଗୁଡ଼ିକର ପଦ୍ଧତି ଅଲଗା, ତେଣୁ ଉତ୍ତର ସମାନ ହେବା ଜରୁରୀ ନୁହେଁ। ପ୍ରତ୍ୟେକ ଉତ୍ତର ଯେପରି ଅଛି ସେପରି ଦେଖାଯାଇଛି।
pQ1 || Is this really true? || क्या यह सच है? || ଏହା କ'ଣ ସତ?
pA1 || No one can check it, and there is no scientific evidence for past lives. The story is shared by about 1 person in 108. The old book is strict: 72 of its 108 lives pass through naraka. A harsh story is a lesson about greed, anger or broken trust. It is not a judgement on you or your family. || इसे कोई जाँच नहीं सकता, और पूर्वजन्म का कोई वैज्ञानिक प्रमाण नहीं है। यह कथा लगभग हर 108 में से 1 व्यक्ति की है। पुराना ग्रंथ कठोर है: उसके 108 में से 72 जीवन नरक से गुज़रते हैं। कठोर कथा लालच, क्रोध या टूटे भरोसे की सीख है। यह आप पर या आपके परिवार पर कोई फ़ैसला नहीं है। || ଏହାକୁ କେହି ଯାଞ୍ଚ କରିପାରିବେ ନାହିଁ, ଓ ପୂର୍ବଜନ୍ମର କୌଣସି ବୈଜ୍ଞାନିକ ପ୍ରମାଣ ନାହିଁ। ଏହି କଥା ପ୍ରାୟ 108 ଜଣରୁ 1 ଜଣଙ୍କର। ପୁରୁଣା ଗ୍ରନ୍ଥ କଠୋର: ତାର 108ରୁ 72ଟି ଜୀବନ ନର୍କ ଦେଇ ଯାଏ। କଠୋର କଥା ଲୋଭ, କ୍ରୋଧ ବା ଭଙ୍ଗା ବିଶ୍ୱାସର ଶିକ୍ଷା। ଏହା ଆପଣଙ୍କ ବା ଆପଣଙ୍କ ପରିବାର ଉପରେ କୌଣସି ବିଚାର ନୁହେଁ।
pQ2 || What was left out || क्या छोड़ा गया है || କ'ଣ ଛାଡ଼ି ଦିଆଯାଇଛି
pA2 || The old book ties almost every story to childlessness, the death of children or illness, and asks for gold, cows and land for priests. That is left out here. So are its harsh words about caste, women and people of other faiths. Where a wife burns on her husband's pyre, this app says only that her goodness saved him. || पुराना ग्रंथ लगभग हर कथा को संतान न होने, संतान की मृत्यु या रोग से जोड़ता है, और पुरोहितों के लिए सोना, गाय और भूमि माँगता है। वह यहाँ छोड़ दिया गया है। जाति, स्त्रियों और दूसरे धर्मों के लोगों पर उसके कठोर शब्द भी छोड़े गए हैं। जहाँ पत्नी पति की चिता पर जलती है, वहाँ यह ऐप केवल इतना कहता है कि उसके पुण्य ने पति को बचाया। || ପୁରୁଣା ଗ୍ରନ୍ଥ ପ୍ରାୟ ପ୍ରତି କଥାକୁ ସନ୍ତାନହୀନତା, ସନ୍ତାନର ମୃତ୍ୟୁ ବା ରୋଗ ସହ ଯୋଡ଼େ, ଓ ପୁରୋହିତଙ୍କ ପାଇଁ ସୁନା, ଗାଈ ଓ ଜମି ମାଗେ। ତାହା ଏଠାରେ ଛାଡ଼ି ଦିଆଯାଇଛି। ଜାତି, ମହିଳା ଓ ଅନ୍ୟ ଧର୍ମର ଲୋକଙ୍କ ବିଷୟରେ ତାର କଠୋର କଥା ମଧ୍ୟ ଛାଡ଼ି ଦିଆଯାଇଛି। ଯେଉଁଠି ପତ୍ନୀ ସ୍ୱାମୀଙ୍କ ଚିତାରେ ଜଳନ୍ତି, ସେଠାରେ ଏହି ଆପ୍ କେବଳ କହେ ଯେ ତାଙ୍କ ପୁଣ୍ୟ ସ୍ୱାମୀଙ୍କୁ ରକ୍ଷା କଲା।
pA3 || Stories: Karma Vipaka Samhita, read in Sanskrit on TransLiteral Foundations and retold briefly; the chapter is given under each story. World: the lord of the drekkana held by the stronger of the Sun and Moon. Strength is Shadbala, and both are shown when they are within 5 percent. Standing comes from that lord being exalted, fallen or in between. || कथाएँ: कर्मविपाक संहिता, TransLiteral Foundations पर संस्कृत में पढ़कर संक्षेप में कही गई; हर कथा के नीचे उसका अध्याय दिया है। लोक: सूर्य और चंद्र में जो बलवान हो उसके द्रेष्काण का स्वामी। बल षड्बल से है, और 5 प्रतिशत से कम अंतर हो तो दोनों दिखाए जाते हैं। स्थान उस स्वामी के उच्च, नीच या बीच में होने से है। || କଥା: କର୍ମବିପାକ ସଂହିତା, TransLiteral Foundationsରେ ସଂସ୍କୃତରେ ପଢ଼ି ସଂକ୍ଷେପରେ କୁହାଯାଇଛି; ପ୍ରତି କଥା ତଳେ ତାର ଅଧ୍ୟାୟ ଦିଆଯାଇଛି। ଲୋକ: ସୂର୍ଯ୍ୟ ଓ ଚନ୍ଦ୍ର ମଧ୍ୟରୁ ଯାହା ବଳବାନ ତାର ଦ୍ରେଷ୍କାଣର ସ୍ୱାମୀ। ବଳ ଷଡ଼୍‌ବଳରୁ, ଓ 5 ପ୍ରତିଶତରୁ କମ୍ ଅନ୍ତର ଥିଲେ ଦୁଇଟି ଦେଖାଯାଏ। ସ୍ଥାନ ସେହି ସ୍ୱାମୀ ଉଚ୍ଚ, ନୀଚ ବା ମଝିରେ ଥିବାରୁ।
pA4 || How and where: Phaladeepika ch. 14 from the lord of the 9th house, with natural and temporary friendship together. Its verses on caste are left out, and so is the one on direction, which can be read two ways. Ketu and the D60 chart are popular for past lives today, but no verse for that was found in these books. The curses in Brihat Parashara ch. 83 were also left out. || कैसे और कहाँ: फलदीपिका अध्याय 14, नौवें भाव के स्वामी से, नैसर्गिक और तात्कालिक मैत्री मिलाकर। जाति के श्लोक छोड़े गए हैं, और दिशा का श्लोक भी, जिसके दो अर्थ हो सकते हैं। आजकल पूर्वजन्म के लिए केतु और D60 प्रचलित हैं, पर इन ग्रंथों में ऐसा श्लोक नहीं मिला। बृहत् पाराशर अध्याय 83 के शाप भी छोड़े गए हैं। || କିପରି ଓ କେଉଁଠାରେ: ଫଳଦୀପିକା ଅଧ୍ୟାୟ 14, ନବମ ଭାବର ସ୍ୱାମୀରୁ, ନୈସର୍ଗିକ ଓ ତାତ୍କାଳିକ ମୈତ୍ରୀ ମିଶାଇ। ଜାତିର ଶ୍ଳୋକ ଛାଡ଼ି ଦିଆଯାଇଛି, ଓ ଦିଗର ଶ୍ଳୋକ ମଧ୍ୟ, ଯାହାର ଦୁଇଟି ଅର୍ଥ ହୋଇପାରେ। ଆଜିକାଲି ପୂର୍ବଜନ୍ମ ପାଇଁ କେତୁ ଓ D60 ପ୍ରଚଳିତ, କିନ୍ତୁ ଏହି ଗ୍ରନ୍ଥରେ ସେପରି ଶ୍ଳୋକ ମିଳିଲା ନାହିଁ। ବୃହତ୍ ପାରାଶର ଅଧ୍ୟାୟ 83ର ଶାପ ମଧ୍ୟ ଛାଡ଼ି ଦିଆଯାଇଛି।
u6 || Past life: read the old story for the birth star. || पूर्वजन्म: जन्म नक्षत्र की पुरानी कथा पढ़ें। || ପୂର୍ବଜନ୍ମ: ଜନ୍ମ ନକ୍ଷତ୍ରର ପୁରୁଣା କଥା ପଢ଼ନ୍ତୁ।
`;
const U = { en: {}, hi: {}, or: {} };
T.trim().split('\n').forEach(l => { const a = l.split(' || '); if (a.length !== 4) throw new Error('ui line: ' + l.slice(0, 60)); U.en[a[0]] = a[1]; U.hi[a[0]] = a[2]; U.or[a[0]] = a[3]; });
root.UI = U; if (typeof module === 'object' && module.exports) module.exports = U;
})(typeof self !== 'undefined' ? self : this);
