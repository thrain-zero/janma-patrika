/* Past-life stories: one line for each quarter of the 27 birth stars, Ashwini 1 to Revati 4.
   Retold briefly from the Sanskrit of the Karma Vipaka Samhita, not quoted, and not softened. See the note in the app. */
(function (root) {
const L = s => s.trim().split('\n'), W = s => { const o = { en: {}, hi: {}, or: {} }; L(s).forEach(l => { const a = l.split('|'); o.en[a[0]] = a[1]; o.hi[a[0]] = a[2]; o.or[a[0]] = a[3]; }); return o; };
root.PastText = {
// what followed | good said of this life | what the book asks | hardships | gifts (metal, weight, shape) | more
codes: L(`
naraka jackal worm|wealth family|feed gayatri tryambaka ekadashi|noson|colours bull g10:priestson|
naraka donkey lizard||feed gayatri harivamsha magha|line cough wifeill|ten bed g15:image|
svarga|wealth|water harivamsha|noson die|ten|
naraka bull||gayatri coconut|soncut one|cow|
naraka snake donkey|wealth|feed water tryambaka surya shiva|nokid goldgirl after||
satya||feed gayatri|nokid leprosy|kapila|self pros
svarga|wealth|shiva|noson misc girls fever|bull g5:bull|
naraka pig cat vulture||feed water gopala|die ill fever|g5:deer s0:birds|bad
satya|family|gayatri jataveda shiva chandi harivamsha|noson die|g0:deer|sati
naraka elephant tiger worm||feed gayatri tryambaka|noson girls die ill|colours|
naraka ghost crow jackal|great|jataveda harivamsha|wifedies die ill enemy|land bed|
naraka bull pig|wealth|feed water garden gayatri|lender after|colours gold5|
naraka rooster||water garden shiva|noson soncut courtesan pale||
svarga|wealth dharma|feed tryambaka shiva ekadashi magha|die ill|g5:shiva|seven
yaksha||feed lamp elders gopala sunfast magha|barren ill|kapila g2:tree s10:altar|
naraka bull donkey||feed surya magha|noson girls ill|bed|
surya|wealth|gayatri durga gaya magha|soncut after|colours land|
naraka crow deer ram|dance|feed gayatri jataveda|nokid ill|blue|
svarga|wealth|gayatri tryambaka|lender after|g17:basketman s60:basket|
naraka donkey wolf||sixth feed gayatri tryambaka jataveda surya|noson girls misc brother ill|g5:sun s10:moon|
satya|wealth fame|sixth feed gayatri|die lame|red|
svarga|wealth|eighth|nokid lender after|g5:lotus|
naraka cat crow||tulsi gayatri tryambaka jataveda|line pain|land|
naraka crow buffalo heron|family|gayatri shiva harivamsha|soncut half|sesame g0:rich|
naraka ghost owl|wealth land service|eighth feed water peepal gayatri shiva chandi harivamsha|soncut|kapila land g17:priestson s10:altar|
svarga|skill fame victory|eighth feed gayatri shiva vishnu harivamsha|soncut skin|kapila blue land g18:vishnu s18:shiva|
naraka tiger buffalo|royal wealth|feed gayatri shiva chandi harivamsha|barren die wifeill grave|black g25:merchant|
naraka jackal crow|skill devotion speech learning|gayatri surya harivamsha sunfast|misc|kapila bed servants g10:sun|pros
naraka demon jackal|wealth|sixth feed gayatri jataveda|barren girls ill tremble|cow buffalo g12:merchant|
naraka cat lizard||gayatri coconut|noson girls widow wifeill|five bull g5:tree|
satya|wealth family|feed water garden gayatri|noson girldies||sati
svarga bull|wealth beauty|tryambaka shiva|noson misc|s100:cat|
naraka snake vulture||gayatri surya durga coconut|noson ill|g6:durga|
naraka elephant|wealth|tenth gayatri|noson grave||
gandharva|wealth virtue devotion|sixth water jataveda|noson girls|g10:merchant|
naraka frog bear||sixth vishnu|die widows pale ill||
vishnu|wealth devotion|sixth gayatri harivamsha|soncut one phlegm|kapila sesame|
naraka dog pig|wealth|eighth feed water gayatri jataveda bharata|misc girls soncut nowife foot||
naraka|wealth|feed garden gayatri shiva harivamsha|nokid die ill|colours land coins4|
naraka buffalo tiger mouse crow elephant|wealth|gayatri jataveda magha|nokid one die ill|land|
naraka lizard bull||sixth gayatri|ill||
naraka rooster chakra|family|eighth garden gayatri|soncut misc one girls hip|cow|bad
naraka deer|wealth stories|feed gayatri harivamsha|pox misc one ill fever|colours coins3|
satya|family wealth wise|sixth feed water gayatri jataveda|die girls belly||sati
svarga|family wealth devotion|sixth gayatri harivamsha sunfast coconut|nokid|colours land bed gold|
naraka tiger jackal crow||sixth gayatri shiva harivamsha|noson misc one|cow gold100|
naraka snake vulture rooster|wealth skill wise|eighth gayatri tryambaka magha|noson ill wifeill|sesame|
naraka ghost cat||saints vishnu harivamsha|girls fever|calf|pros
naraka dog bull|wealth|eighth feed jataveda|noson soncut|cow bed g11:vishnu|
satya|wealth|eighth water tulsi gayatri harivamsha ekadashi|noson girls ill||sati
naraka cat rooster||tulsi gayatri surya magha|nokid piles|land pair g10:garland|
satya|wealth family|sixth water vishnu harivamsha|tbsons misc|kapila g15:priest|pros sati
naraka donkey||eighth feed garden gayatri jataveda|noson widow ill|black bed n3:image|
satya|family wealth|sixth gayatri govinda harivamsha ekadashi magha|nokid young|colours land|sati
svarga|wealth beauty guests skill wise|sixth water shiva|soncut misc girls wind|red coins1|
svarga|great|sixth gayatri sunfast magha|noson unfaith ill|land|
naraka pig jackal|wealth learning virtue|eighth water vishnu|noson fever|calf n3:lotus|
naraka tiger wolf||tulsi lamp gayatri vishnu govinda|die grave nohappy|land|
naraka buffalo|wealth|sixth feed gayatri|nokid ill legs|kapila bed|
svarga||gayatri vishnu|line ill|milkcow g15:tree|bad
naraka buffalo bull horse||shiva shivaratri|onegirl ill fever|kapila g15:tree s15:altar|
naraka snake|wealth|eighth gayatri jataveda coconut|die one|n3:lotus|
naraka donkey||tenth water surya|barren skin piles nohappy|kapila house coins1|
svarga|wealth|sixth feed gayatri surya|misc grave nohappy|g10:tree|
naraka tiger crow rooster||gayatri surya durga harivamsha|nokid die one wifeill||bad
yaksha monkey bear|wealth skill beauty|eighth surya sunfast|lender die one|kapila g5:sun|
naraka elephant tortoise crow|great|quarter feed gayatri tryambaka jataveda harivamsha magha|girls ill wifeill|gold land|
satya|wealth marriage|jataveda sunfast pitr|die wifeill|m15:kittens|sati
naraka crow||eighth feed water gayatri magha|nokid grave|milkcow land g15:brother|
naraka snake mongoose|courage learning rulers wealth|sixth shiva chandi harivamsha ekadashi pitr|soncut after girls ill noland|sesame|
naraka dog bull|wealth|water gayatri shiva purnima|noson ill fever pain|black bull g15:son|
svarga|wealth|eighth feed gayatri jataveda surya gopala harivamsha|nokid misc wifeill|kapila land m25:sparrow|
brahma||sixth gayatri tryambaka jataveda|nokid|kapila bull colours g10:priest|
naraka donkey wolf|healing|shiva harivamsha pitr|nokid ill beg|g10:brother|
naraka tiger|family wealth|sixth water gayatri|die oldfever|colours bull|pros
naraka tiger goat cat|wealth learning|eighth gayatri lakshmi|noson girls ill|kapila g5:lakshmi s10:bulls|
naraka heron frog crow|wealth learning beauty|sixth water garden gayatri jataveda sunfast magha|line girls pain|smoky bed gold|
svarga crow chakra swan|wealth|feed lakshmi|barren girls phlegm|black g100:altar s0:priest|
naraka pig bear parrot|wealth|feed gayatri tryambaka jataveda magha|noson girls die grave|land g5:priest|
svarga||sixth shiva chandi|nokid wifeill|kapila sesame horse buffalo g10:tree|bad
naraka monkey donkey horse|wealth|sixth feed gayatri govinda|soncut girls ill|colours land bed s7:brother|pros
naraka elephant tortoise monitor|fortune wise rulers wealth|sixth feed gayatri sunfast coconut|girls ill|colours bull g10:nephew|mlec
satya|wealth learning|sixth feed water garden gayatri jataveda|noson die one|cow gold5|self sati seven
naraka rooster crow dove|family learning|eighth gayatri coconut|nokid ill||mlec
gandharva swan deer|fortune courage dharma|sixth feed watergift water gayatri chandi purana|die barren one ill fever||mlec
naraka wolf donkey bear||watergift gayatri|line ill|five bull|mlec
naraka wolf donkey ram|wealth|sixth feed gayatri shiva magha coconut|nokid die wind||
satya|wealth|eighth feed watergift peepal gayatri vishnu ekadashi|nokid ill|colours bed|sati
naraka cat tiger rooster|wealth skill speech|sixth feed gayatri tryambaka pitr|noson ill|colours sesame g10:nephew|seven
naraka crocodile tortoise||gayatri jataveda sunfast|nokid ill nohappy|kapila|mlec
naraka buffalo pig|wealth learning virtue speech royal|eighth feed water garden gayatri|die ill fever|g5:deer|
naraka tiger vulture crow|wealth|sixth feed gayatri surya coconut|noson ill||
naraka frog lizard|wealth|feed watergift surya ekadashi|noson girls misc ill|colours bed|
naraka hawk camel jackal|wealth|sixth feed gayatri jataveda harivamsha ekadashi|die one girls ill|ten gold|
naraka wolf pig donkey||sixth feed shiva vishnu|line ill|black g10:vishnu s0:shiva|
svarga|wealth|sixth feed surya shiva chandi harivamsha|noson||
svarga|wealth learning family|eighth gayatri tryambaka jataveda harivamsha sunfast|barren|colours bull g15:priest|
satya|wealth royal wise|sixth feed gayatri tryambaka lakshmi coconut|noson girls fever|cow bull bed|self sati
naraka monitor lizard sparrow|wealth|eighth feed ganesha|die one ill|kapila g5:ganesha|pros mlec
naraka donkey buffalo|wealth service virtue|feed gopala|noson girls fever|land cow sesame|bad
naraka snake rooster worm|family devotion|feed elders shiva|die grave|kapila bed g10:priest|bad
naraka bull bear goat|wealth|sixth feed water gayatri|noson widow misc die fever|cow land|
naraka tiger monkey|wealth virtue|feed shiva|die|calf g10:shiva|
naraka pig bear buffalo|wealth|feed watergift gayatri magha|nokid|kapila g100:priest|
naraka deer jackal goat|wealth|sixth feed gayatri jataveda shiva|die ill fever|colours bull bed g5:garland|
naraka tiger cat|wise beauty devotion|feed tulsi gayatri vishnu gopala harivamsha|die after one|colours bed g10:vishnu|seven
naraka pig crow cat|wealth|eighth feed gayatri tryambaka jataveda|die ill|calf|bad
naraka ghost pig|wealth service|sixth feed gayatri vishnu|die one ill fever|cow g5:priest|
`).map(l => l.split('|').map(x => x.split(' ').filter(Boolean))),
after: W(`
naraka|A long time in naraka (hell), paying for the wrong done|लंबे समय तक नरक में, किए हुए पाप का फल भोगते हुए|ଦୀର୍ଘ ସମୟ ନର୍କରେ, କରିଥିବା ପାପର ଫଳ ଭୋଗି
svarga|A long time in heaven (svarga)|लंबे समय तक स्वर्ग में|ଦୀର୍ଘ ସମୟ ସ୍ୱର୍ଗରେ
satya|The high heaven of Satyaloka|सत्यलोक का ऊँचा स्वर्ग|ସତ୍ୟଲୋକର ଉଚ୍ଚ ସ୍ୱର୍ଗ
surya|The world of the Sun|सूर्यलोक|ସୂର୍ଯ୍ୟଲୋକ
yaksha|The world of the yakshas, keepers of treasure|यक्षलोक, जहाँ धन के रक्षक रहते हैं|ଯକ୍ଷଲୋକ, ଯେଉଁଠାରେ ଧନର ରକ୍ଷକ ରହନ୍ତି
gandharva|The world of the gandharvas, heaven's musicians|गंधर्वलोक, जहाँ स्वर्ग के गायक रहते हैं|ଗନ୍ଧର୍ବଲୋକ, ଯେଉଁଠାରେ ସ୍ୱର୍ଗର ଗାୟକ ରହନ୍ତି
vishnu|The world of Vishnu|विष्णुलोक|ବିଷ୍ଣୁଲୋକ
brahma|The world of Brahma|ब्रह्मलोक|ବ୍ରହ୍ମଲୋକ
jackal|A jackal|सियार|ବିଲୁଆ
worm|A worm|कीड़ा|ପୋକ
donkey|A donkey|गधा|ଗଧ
lizard|A lizard|गिरगिट|ଏଣ୍ଡୁଅ
bull|A bull|बैल|ଷଣ୍ଢ
snake|A snake|साँप|ସାପ
pig|A pig|सूअर|ଘୁଷୁରି
cat|A cat|बिल्ली|ବିଲେଇ
vulture|A vulture|गिद्ध|ଶାଗୁଣା
elephant|An elephant|हाथी|ହାତୀ
tiger|A tiger|बाघ|ବାଘ
ghost|A wandering spirit|भटकता प्रेत|ବୁଲୁଥିବା ପ୍ରେତ
crow|A crow|कौआ|କାଉ
rooster|A rooster|मुर्ग़ा|କୁକୁଡ଼ା
deer|A deer|हिरण|ହରିଣ
ram|A ram|मेढ़ा|ମେଣ୍ଢା
wolf|A wolf|भेड़िया|ଗଧିଆ
buffalo|A buffalo|भैंसा|ମଇଁଷି
heron|A heron|बगुला|ବଗ
owl|An owl|उल्लू|ପେଚା
demon|A demon|राक्षस|ରାକ୍ଷସ
frog|A frog|मेंढक|ବେଙ୍ଗ
bear|A bear|भालू|ଭାଲୁ
dog|A dog|कुत्ता|କୁକୁର
mouse|A mouse|चूहा|ମୂଷା
chakra|A chakravaka, the ruddy shelduck|चकवा पक्षी|ଚକୁଆ ପକ୍ଷୀ
horse|A horse|घोड़ा|ଘୋଡ଼ା
monkey|A monkey|बंदर|ମାଙ୍କଡ଼
tortoise|A tortoise|कछुआ|କଇଁଛ
mongoose|A mongoose|नेवला|ନେଉଳ
goat|A goat|बकरा|ଛେଳି
swan|A swan|हंस|ହଂସ
parrot|A parrot|तोता|ଶୁଆ
monitor|A monitor lizard|गोह|ଗୋଧି
dove|A dove|कबूतर|ପାରା
crocodile|A crocodile|मगरमच्छ|କୁମ୍ଭୀର
hawk|A hawk|बाज़|ଛଞ୍ଚାଣ
camel|A camel|ऊँट|ଓଟ
sparrow|A sparrow|गौरैया|ଘରଚଟିଆ
`),
now: W(`
wealth|wealth|धन|ଧନ
family|a respected family|सम्मानित परिवार|ସମ୍ମାନିତ ପରିବାର
great|great prosperity|बड़ी समृद्धि|ବଡ଼ ସମୃଦ୍ଧି
fortune|good fortune|अच्छा भाग्य|ଭଲ ଭାଗ୍ୟ
dance|a gift for dance|नृत्य की कला|ନୃତ୍ୟ କଳା
fame|a good name|यश|ଯଶ
skill|skill|कुशलता|ଦକ୍ଷତା
victory|victory over rivals|विरोधियों पर विजय|ବିରୋଧୀଙ୍କ ଉପରେ ବିଜୟ
land|land|भूमि|ଜମି
service|a helpful nature|सेवा का स्वभाव|ସେବାର ସ୍ୱଭାବ
royal|work close to those in power|शासन के पास का काम|ଶାସନ ପାଖର କାମ
rulers|respect from those in power|शासकों से सम्मान|ଶାସକଙ୍କଠାରୁ ସମ୍ମାନ
devotion|devotion|भक्ति|ଭକ୍ତି
speech|a gift for speaking|बोलने की कला|କହିବାର କଳା
learning|learning|विद्या|ବିଦ୍ୟା
beauty|good looks|सुंदर रूप|ସୁନ୍ଦର ରୂପ
virtue|good character|अच्छा चरित्र|ଭଲ ଚରିତ୍ର
dharma|a sense of right|धर्म की समझ|ଧର୍ମର ବୋଧ
stories|a love of sacred stories|पवित्र कथाओं से प्रेम|ପବିତ୍ର କଥା ପ୍ରତି ପ୍ରେମ
wise|wisdom|समझदारी|ବୁଦ୍ଧି
guests|a home open to guests|अतिथियों के लिए खुला घर|ଅତିଥିଙ୍କ ପାଇଁ ଖୋଲା ଘର
marriage|a good marriage|अच्छा विवाह|ଭଲ ବିବାହ
courage|courage|साहस|ସାହସ
healing|skill in healing|उपचार का ज्ञान|ଚିକିତ୍ସାର ଜ୍ଞାନ
`),
mend: W(`
quarter|Give a quarter of all you own to a Brahmin or to good works|अपनी सारी संपत्ति का चौथाई भाग ब्राह्मण को या पुण्य कार्य में दें|ନିଜ ସବୁ ସମ୍ପତ୍ତିର ଚାରି ଭାଗରୁ ଭାଗେ ବ୍ରାହ୍ମଣଙ୍କୁ ବା ପୁଣ୍ୟ କାମରେ ଦିଅନ୍ତୁ
sixth|Give a sixth of all you own to a Brahmin or to good works|अपनी सारी संपत्ति का छठा भाग ब्राह्मण को या पुण्य कार्य में दें|ନିଜ ସବୁ ସମ୍ପତ୍ତିର ଛଅ ଭାଗରୁ ଭାଗେ ବ୍ରାହ୍ମଣଙ୍କୁ ବା ପୁଣ୍ୟ କାମରେ ଦିଅନ୍ତୁ
eighth|Give an eighth of all you own to a Brahmin or to good works|अपनी सारी संपत्ति का आठवाँ भाग ब्राह्मण को या पुण्य कार्य में दें|ନିଜ ସବୁ ସମ୍ପତ୍ତିର ଆଠ ଭାଗରୁ ଭାଗେ ବ୍ରାହ୍ମଣଙ୍କୁ ବା ପୁଣ୍ୟ କାମରେ ଦିଅନ୍ତୁ
tenth|Give a tenth of all you own to a Brahmin or to good works|अपनी सारी संपत्ति का दसवाँ भाग ब्राह्मण को या पुण्य कार्य में दें|ନିଜ ସବୁ ସମ୍ପତ୍ତିର ଦଶ ଭାଗରୁ ଭାଗେ ବ୍ରାହ୍ମଣଙ୍କୁ ବା ପୁଣ୍ୟ କାମରେ ଦିଅନ୍ତୁ
feed|Feed Brahmins|ब्राह्मणों को भोजन कराएँ|ବ୍ରାହ୍ମଣଙ୍କୁ ଭୋଜନ କରାନ୍ତୁ
watergift|Give water to the thirsty|प्यासों को पानी पिलाएँ|ତୃଷାର୍ତ୍ତଙ୍କୁ ପାଣି ଦିଅନ୍ତୁ
water|Make or repair a well or pond|कुआँ या तालाब बनवाएँ या सुधारें|କୂଅ ବା ପୋଖରୀ ତିଆରି କରନ୍ତୁ ବା ସଜାଡ଼ନ୍ତୁ
garden|Plant trees|पेड़ लगाएँ|ଗଛ ଲଗାନ୍ତୁ
peepal|Care for a peepal tree|पीपल की सेवा करें|ଅଶ୍ୱତ୍ଥ ଗଛର ଯତ୍ନ ନିଅନ୍ତୁ
tulsi|Grow tulsi|तुलसी लगाएँ|ତୁଳସୀ ଲଗାନ୍ତୁ
lamp|Light a lamp|दीप जलाएँ|ଦୀପ ଜଳାନ୍ତୁ
elders|Serve your parents and teachers|माता-पिता और गुरु की सेवा करें|ବାପା-ମାଆ ଓ ଗୁରୁଙ୍କ ସେବା କରନ୍ତୁ
saints|Keep good company|अच्छी संगत रखें|ଭଲ ସଙ୍ଗ ରଖନ୍ତୁ
gayatri|Repeat the Gayatri mantra|गायत्री मंत्र जपें|ଗାୟତ୍ରୀ ମନ୍ତ୍ର ଜପ କରନ୍ତୁ
tryambaka|Repeat the Mahamrityunjaya mantra|महामृत्युंजय मंत्र जपें|ମହାମୃତ୍ୟୁଞ୍ଜୟ ମନ୍ତ୍ର ଜପ କରନ୍ତୁ
jataveda|Repeat the Jatavedase prayer to Agni|अग्नि की जातवेदसे प्रार्थना जपें|ଅଗ୍ନିଙ୍କ ଜାତବେଦସେ ପ୍ରାର୍ଥନା ଜପ କରନ୍ତୁ
surya|Pray to the Sun|सूर्य की उपासना करें|ସୂର୍ଯ୍ୟଙ୍କ ଉପାସନା କରନ୍ତୁ
shiva|Pray to Shiva|शिव की उपासना करें|ଶିବଙ୍କ ଉପାସନା କରନ୍ତୁ
vishnu|Pray to Vishnu|विष्णु की उपासना करें|ବିଷ୍ଣୁଙ୍କ ଉପାସନା କରନ୍ତୁ
gopala|Pray to Krishna as Gopala|गोपाल कृष्ण की उपासना करें|ଗୋପାଳ କୃଷ୍ଣଙ୍କ ଉପାସନା କରନ୍ତୁ
govinda|Repeat the name of Govinda|गोविंद का नाम जपें|ଗୋବିନ୍ଦଙ୍କ ନାମ ଜପ କରନ୍ତୁ
ganesha|Pray to Ganesha|गणेश की उपासना करें|ଗଣେଶଙ୍କ ଉପାସନା କରନ୍ତୁ
durga|Pray to Durga|दुर्गा की उपासना करें|ଦୁର୍ଗାଙ୍କ ଉପାସନା କରନ୍ତୁ
lakshmi|Pray to Lakshmi|लक्ष्मी की उपासना करें|ଲକ୍ଷ୍ମୀଙ୍କ ଉପାସନା କରନ୍ତୁ
chandi|Hear or read the Chandi (Devi Mahatmya)|चंडी पाठ (देवी माहात्म्य) सुनें या पढ़ें|ଚଣ୍ଡୀ ପାଠ (ଦେବୀ ମାହାତ୍ମ୍ୟ) ଶୁଣନ୍ତୁ ବା ପଢ଼ନ୍ତୁ
harivamsha|Hear or read the Harivamsha|हरिवंश सुनें या पढ़ें|ହରିବଂଶ ଶୁଣନ୍ତୁ ବା ପଢ଼ନ୍ତୁ
bharata|Hear or read the Mahabharata|महाभारत सुनें या पढ़ें|ମହାଭାରତ ଶୁଣନ୍ତୁ ବା ପଢ଼ନ୍ତୁ
purana|Hear or read a Purana|कोई पुराण सुनें या पढ़ें|କୌଣସି ପୁରାଣ ଶୁଣନ୍ତୁ ବା ପଢ଼ନ୍ତୁ
ekadashi|Keep the Ekadashi fast|एकादशी का व्रत रखें|ଏକାଦଶୀ ବ୍ରତ ରଖନ୍ତୁ
sunfast|Fast when the seventh lunar day falls on a Sunday|रविवार को पड़ने वाली सप्तमी का व्रत रखें|ରବିବାରରେ ପଡ଼ୁଥିବା ସପ୍ତମୀ ବ୍ରତ ରଖନ୍ତୁ
shivaratri|Keep the Shivaratri fast|शिवरात्रि का व्रत रखें|ଶିବରାତ୍ରି ବ୍ରତ ରଖନ୍ତୁ
purnima|Keep the full-moon fast|पूर्णिमा का व्रत रखें|ପୂର୍ଣ୍ଣିମା ବ୍ରତ ରଖନ୍ତୁ
pitr|Remember your ancestors with the yearly rites|पितरों का श्राद्ध करें|ପିତୃପୁରୁଷଙ୍କ ଶ୍ରାଦ୍ଧ କରନ୍ତୁ
gaya|Remember your ancestors at Gaya|गया में पितरों का स्मरण करें|ଗୟାରେ ପିତୃପୁରୁଷଙ୍କୁ ସ୍ମରଣ କରନ୍ତୁ
magha|Bathe at Prayag in the month of Magha|माघ में प्रयाग में स्नान करें|ମାଘରେ ପ୍ରୟାଗରେ ସ୍ନାନ କରନ୍ତୁ
coconut|Offer a coconut in the Ganga|गंगा में नारियल अर्पित करें|ଗଙ୍ଗାରେ ନଡ଼ିଆ ଅର୍ପଣ କରନ୍ତୁ
`),
hard: W(`
noson|No son is born.|पुत्र नहीं होता।|ପୁଅ ହୁଏ ନାହିଁ।
nokid|No child is born, neither son nor daughter.|न पुत्र होता है, न पुत्री।|ପୁଅ କି ଝିଅ କେହି ହୁଅନ୍ତି ନାହିଁ।
line|The family line ends.|वंश समाप्त हो जाता है।|ବଂଶ ଶେଷ ହୋଇଯାଏ।
barren|The wife cannot have a child.|पत्नी को संतान नहीं हो पाती।|ପତ୍ନୀଙ୍କର ସନ୍ତାନ ହୋଇପାରେ ନାହିଁ।
misc|Pregnancies are lost, again and again.|गर्भ बार-बार नष्ट होता है।|ଗର୍ଭ ବାରମ୍ବାର ନଷ୍ଟ ହୁଏ।
soncut|A son is born and dies.|पुत्र होता है और मर जाता है।|ପୁଅ ହୁଏ ଓ ମରିଯାଏ।
die|Children are born and die, one after another.|संतानें होती हैं और एक के बाद एक मर जाती हैं।|ସନ୍ତାନ ଜନ୍ମ ହୁଅନ୍ତି ଓ ଗୋଟିକ ପରେ ଗୋଟିଏ ମରିଯାଆନ୍ତି।
lender|The one who was owed comes back as your son, uses up what was owed, and dies young.|जिसका ऋण था वही पुत्र बनकर आता है, अपना धन वसूलता है और जवानी में मर जाता है।|ଯାହାର ଋଣ ଥିଲା ସେ ପୁଅ ହୋଇ ଆସେ, ନିଜ ଧନ ଅସୁଲ କରେ ଓ ଯୁବା ବୟସରେ ମରିଯାଏ।
pox|Sons die of smallpox and other plagues.|चेचक और दूसरी महामारियों से पुत्र मर जाते हैं।|ବସନ୍ତ ଓ ଅନ୍ୟ ମହାମାରୀରେ ପୁଅମାନେ ମରିଯାଆନ୍ତି।
after|After that no son is born.|उसके बाद फिर पुत्र नहीं होता।|ତା'ପରେ ଆଉ ପୁଅ ହୁଏ ନାହିଁ।
one|One child is born, and never another.|एक संतान होती है, फिर दूसरी नहीं।|ଗୋଟିଏ ସନ୍ତାନ ହୁଏ, ଆଉ ଦ୍ୱିତୀୟ ହୁଏ ନାହିଁ।
onegirl|One daughter is born, and no child after her.|एक पुत्री होती है, उसके बाद कोई संतान नहीं।|ଗୋଟିଏ ଝିଅ ହୁଏ, ତା'ପରେ ଆଉ ସନ୍ତାନ ହୁଏ ନାହିଁ।
goldgirl|A daughter is born late. She is the stolen gold come back, and she is widowed young.|देर से एक पुत्री होती है। वह चुराया हुआ सोना है जो लौटा है, और वह जवानी में विधवा हो जाती है।|ଡେରିରେ ଗୋଟିଏ ଝିଅ ହୁଏ। ସେ ଫେରିଆସିଥିବା ସେହି ଧନ, ଓ ଯୁବା ବୟସରେ ବିଧବା ହୁଏ।
girls|Daughters are born, again and again.|बार-बार पुत्रियाँ होती हैं।|ବାରମ୍ବାର ଝିଅ ହୁଅନ୍ତି।
girldies|A daughter is born and dies.|पुत्री होती है और मर जाती है।|ଝିଅ ହୁଏ ଓ ମରିଯାଏ।
widow|A daughter is widowed.|पुत्री विधवा हो जाती है।|ଝିଅ ବିଧବା ହୁଏ।
widows|Many daughters are born. They are widowed and unfaithful.|बहुत सी पुत्रियाँ होती हैं। वे विधवा और व्यभिचारिणी होती हैं।|ଅନେକ ଝିଅ ହୁଅନ୍ତି। ସେମାନେ ବିଧବା ଓ ବ୍ୟଭିଚାରିଣୀ ହୁଅନ୍ତି।
courtesan|Daughters are born who become prostitutes.|ऐसी पुत्रियाँ होती हैं जो वेश्या बनती हैं।|ଏମିତି ଝିଅ ହୁଅନ୍ତି ଯେଉଁମାନେ ବେଶ୍ୟା ହୁଅନ୍ତି।
enemy|In old age your son becomes your enemy.|बुढ़ापे में पुत्र शत्रु बन जाता है।|ବୃଦ୍ଧ ବୟସରେ ପୁଅ ଶତ୍ରୁ ହୋଇଯାଏ।
brother|Younger brothers die, in birth after birth.|हर जन्म में छोटा भाई मर जाता है।|ପ୍ରତି ଜନ୍ମରେ ସାନ ଭାଇ ମରିଯାଏ।
wifedies|The first wife dies, and there is a second marriage.|पहली पत्नी मर जाती है, और दूसरा विवाह होता है।|ପ୍ରଥମ ପତ୍ନୀ ମରିଯାଆନ୍ତି, ଓ ଦ୍ୱିତୀୟ ବିବାହ ହୁଏ।
unfaith|The wife is unfaithful.|पत्नी व्यभिचारिणी होती है।|ପତ୍ନୀ ବ୍ୟଭିଚାରିଣୀ ହୁଅନ୍ତି।
nowife|There is no happiness with the wife.|पत्नी से सुख नहीं मिलता।|ପତ୍ନୀଙ୍କଠାରୁ ସୁଖ ମିଳେ ନାହିଁ।
wifeill|The wife is ill, with fevers.|पत्नी बीमार रहती है, उसे ज्वर होता है।|ପତ୍ନୀ ଅସୁସ୍ଥ ରହନ୍ତି, ତାଙ୍କୁ ଜ୍ୱର ହୁଏ।
tbsons|Two good sons fall ill with the king's disease (tuberculosis), and die.|दो अच्छे पुत्र राजरोग (क्षय रोग) से बीमार होकर मर जाते हैं।|ଦୁଇଟି ଭଲ ପୁଅ ରାଜରୋଗ (ଯକ୍ଷ୍ମା)ରେ ପଡ଼ି ମରିଯାଆନ୍ତି।
young|You are ill from childhood.|बचपन से ही रोग रहता है।|ପିଲାଦିନରୁ ରୋଗ ରହେ।
ill|Illness keeps coming.|रोग बार-बार होते हैं।|ରୋଗ ବାରମ୍ବାର ହୁଏ।
grave|A grave illness comes.|कोई भारी रोग होता है।|କୌଣସି ବଡ଼ ରୋଗ ହୁଏ।
fever|Fever comes, again and again.|ज्वर बार-बार आता है।|ଜ୍ୱର ବାରମ୍ବାର ଆସେ।
oldfever|A long fever settles in the body.|शरीर में पुराना ज्वर बैठ जाता है।|ଶରୀରରେ ପୁରୁଣା ଜ୍ୱର ରହିଯାଏ।
cough|Cough, breathlessness and irregular fevers.|खाँसी, साँस की तकलीफ़ और विषम ज्वर।|କାଶ, ଶ୍ୱାସକଷ୍ଟ ଓ ବିଷମ ଜ୍ୱର।
leprosy|Leprosy, for the drinking.|शराब पीने के कारण कुष्ठ रोग।|ମଦ ପିଇବା ଯୋଗୁଁ କୁଷ୍ଠ ରୋଗ।
pale|The pale disease (pandu: jaundice or anaemia).|पांडु रोग (पीलिया या रक्त की कमी)।|ପାଣ୍ଡୁ ରୋଗ (କାମଳ ବା ରକ୍ତହୀନତା)।
skin|Skin disease, with itching and ringworm.|खुजली और दाद जैसे चर्म रोग।|କୁଣ୍ଡିଆ ଓ ଯାଦୁ ପରି ଚର୍ମ ରୋଗ।
piles|Piles.|बवासीर।|ଅର୍ଶ ରୋଗ।
tremble|Trembling of the body.|शरीर का काँपना।|ଶରୀର ଥରିବା।
phlegm|Illness of phlegm and wind.|कफ और वात के रोग।|କଫ ଓ ବାତ ରୋଗ।
wind|Illness of wind (vata).|वात के रोग।|ବାତ ରୋଗ।
half|A wind disease takes half the body.|वात रोग आधे शरीर को पकड़ लेता है।|ବାତ ରୋଗ ଅଧା ଶରୀରକୁ ଧରେ।
lame|Illness, and lameness in the foot.|रोग, और पैर में लँगड़ापन।|ରୋଗ, ଓ ଗୋଡ଼ ଛୋଟା ହେବା।
foot|Pain in the feet.|पैरों में पीड़ा।|ପାଦରେ ଯନ୍ତ୍ରଣା।
legs|Pain in the legs.|जाँघों और पैरों में पीड़ा।|ଗୋଡ଼ରେ ଯନ୍ତ୍ରଣା।
hip|Constant pain at the waist.|कमर में लगातार दर्द।|ଅଣ୍ଟାରେ ସବୁବେଳେ ଯନ୍ତ୍ରଣା।
belly|Pain in the belly, day after day.|पेट में रोज़ दर्द।|ପେଟରେ ପ୍ରତିଦିନ ଯନ୍ତ୍ରଣା।
pain|Great pain in the body.|शरीर में बड़ी पीड़ा।|ଶରୀରରେ ବହୁତ ଯନ୍ତ୍ରଣା।
nohappy|There is no happiness anywhere.|कहीं सुख नहीं मिलता।|କେଉଁଠି ସୁଖ ମିଳେ ନାହିଁ।
noland|You get no share of the family land.|परिवार की भूमि में हिस्सा नहीं मिलता।|ପରିବାରର ଜମିରେ ଭାଗ ମିଳେ ନାହିଁ।
beg|You live by begging.|भीख माँगकर जीना पड़ता है।|ଭିକ ମାଗି ବଞ୍ଚିବାକୁ ପଡ଼େ।
`),
gift: W(`
cow|a cow|एक गाय|ଗୋଟିଏ ଗାଈ
calf|a cow with her calf|बछड़े के साथ गाय|ବାଛୁରୀ ସହ ଗାଈ
milkcow|a cow in milk|दूध देने वाली गाय|ଦୁଧ ଦେଉଥିବା ଗାଈ
kapila|a tawny cow with gilded horns|सोने से मढ़े सींगों वाली कपिला गाय|ସୁନା ମଡ଼ା ଶିଙ୍ଗ ଥିବା କପିଳା ଗାଈ
black|a black cow|काली गाय|କଳା ଗାଈ
red|a copper-red cow|ताँबे के रंग की गाय|ତମ୍ବା ରଙ୍ଗର ଗାଈ
smoky|a smoke-grey cow|धुएँ के रंग की गाय|ଧୂଆଁ ରଙ୍ଗର ଗାଈ
colours|cows of ten colours|दस रंगों की गायें|ଦଶ ରଙ୍ଗର ଗାଈ
ten|ten cows|दस गायें|ଦଶଟି ଗାଈ
five|five cows|पाँच गायें|ପାଞ୍ଚଟି ଗାଈ
sesame|a cow shaped from sesame|तिल से बनी गाय|ରାଶିରେ ତିଆରି ଗାଈ
bull|a bull|एक बैल|ଗୋଟିଏ ଷଣ୍ଢ
blue|a dark blue bull|नीले रंग का बैल|ନୀଳ ରଙ୍ଗର ଷଣ୍ଢ
pair|a cow and a bull|गाय और बैल की जोड़ी|ଗାଈ ଓ ଷଣ୍ଢ
buffalo|a buffalo|एक भैंस|ଗୋଟିଏ ମଇଁଷି
horse|a horse|एक घोड़ा|ଗୋଟିଏ ଘୋଡ଼ା
land|land|भूमि|ଜମି
house|a furnished house|सामान से भरा घर|ଆସବାବ ସହ ଘର
bed|a bed|शय्या|ଶଯ୍ୟା
servants|servants, money and grain|दास-दासी, धन और अनाज|ଦାସ-ଦାସୀ, ଧନ ଓ ଶସ୍ୟ
gold|gold|सोना|ସୁନା
coins1|one nishka of gold|एक निष्क सोना|ଏକ ନିଷ୍କ ସୁନା
coins3|three nishkas of gold|तीन निष्क सोना|ତିନି ନିଷ୍କ ସୁନା
coins4|four nishkas of gold|चार निष्क सोना|ଚାରି ନିଷ୍କ ସୁନା
gold5|five palas of gold|पाँच पल सोना|ପାଞ୍ଚ ପଳ ସୁନା
gold100|a hundred palas of gold|सौ पल सोना|ଶହେ ପଳ ସୁନା
`),
shape: W(`
image|an image|एक प्रतिमा|ଗୋଟିଏ ପ୍ରତିମା
rich|an image worth a thousand gold coins|हज़ार स्वर्ण मुद्राओं की प्रतिमा|ହଜାରେ ସ୍ୱର୍ଣ୍ଣ ମୁଦ୍ରାର ପ୍ରତିମା
priestson|an image of the priest and his son|ब्राह्मण और उसके पुत्र की प्रतिमा|ବ୍ରାହ୍ମଣ ଓ ତାଙ୍କ ପୁଅଙ୍କ ପ୍ରତିମା
priest|an image of the priest|ब्राह्मण की प्रतिमा|ବ୍ରାହ୍ମଣଙ୍କ ପ୍ରତିମା
merchant|an image of the merchant|व्यापारी की प्रतिमा|ବ୍ୟବସାୟୀଙ୍କ ପ୍ରତିମା
basketman|an image of the basket maker|सूप बनाने वाले की प्रतिमा|କୁଲା ତିଆରି କରିବା ଲୋକର ପ୍ରତିମା
brother|an image of the brother|भाई की प्रतिमा|ଭାଇଙ୍କ ପ୍ରତିମା
son|an image of the son|पुत्र की प्रतिमा|ପୁଅର ପ୍ରତିମା
nephew|an image of the nephew|भतीजे या भांजे की प्रतिमा|ଭଣଜା ବା ପୁତୁରାର ପ୍ରତିମା
basket|a winnowing basket|एक सूप|ଗୋଟିଏ କୁଲା
bull|a bull|एक बैल|ଗୋଟିଏ ଷଣ୍ଢ
bulls|two bulls|दो बैल|ଦୁଇଟି ଷଣ୍ଢ
deer|a deer with her young|बच्चों के साथ हिरणी|ଛୁଆ ସହ ହରିଣୀ
birds|birds|पक्षी|ପକ୍ଷୀ
cat|a cat carrying kittens|गर्भवती बिल्ली|ଗର୍ଭବତୀ ବିଲେଇ
kittens|a cat with five kittens, in gold or silver|पाँच बच्चों के साथ बिल्ली, सोने या चाँदी की|ପାଞ୍ଚଟି ଛୁଆ ସହ ବିଲେଇ, ସୁନା ବା ରୂପାର
sparrow|a sparrow with her chicks, in silver, gold and copper|बच्चों के साथ गौरैया, चाँदी, सोने और ताँबे की|ଛୁଆ ସହ ଘରଚଟିଆ, ରୂପା, ସୁନା ଓ ତମ୍ବାର
tree|a tree with fruit and flowers|फल-फूल वाला वृक्ष|ଫଳ ଫୁଲ ଥିବା ଗଛ
altar|an altar|एक वेदी|ଗୋଟିଏ ବେଦୀ
lotus|a lotus|एक कमल|ଗୋଟିଏ ପଦ୍ମ
garland|a garland|एक माला|ଗୋଟିଏ ମାଳା
sun|an image of the Sun|सूर्य की प्रतिमा|ସୂର୍ଯ୍ୟଙ୍କ ପ୍ରତିମା
moon|an image of the Moon|चंद्र की प्रतिमा|ଚନ୍ଦ୍ରଙ୍କ ପ୍ରତିମା
shiva|an image of Shiva|शिव की प्रतिमा|ଶିବଙ୍କ ପ୍ରତିମା
vishnu|an image of Vishnu|विष्णु की प्रतिमा|ବିଷ୍ଣୁଙ୍କ ପ୍ରତିମା
durga|an image of Durga|दुर्गा की प्रतिमा|ଦୁର୍ଗାଙ୍କ ପ୍ରତିମା
lakshmi|an image of Lakshmi|लक्ष्मी की प्रतिमा|ଲକ୍ଷ୍ମୀଙ୍କ ପ୍ରତିମା
ganesha|an image of Ganesha|गणेश की प्रतिमा|ଗଣେଶଙ୍କ ପ୍ରତିମା
`),
extra: W(`
self|The death was by the person's own hand, and the book holds him to blame for it.|वह मृत्यु अपने ही हाथों हुई थी, और ग्रंथ इसका दोष इसी व्यक्ति को देता है।|ସେହି ମୃତ୍ୟୁ ନିଜ ହାତରେ ହୋଇଥିଲା, ଓ ଗ୍ରନ୍ଥ ଏହାର ଦୋଷ ଏହି ବ୍ୟକ୍ତିଙ୍କୁ ଦିଏ।
pros|He also went to prostitutes.|वह वेश्याओं के पास भी जाता था।|ସେ ବେଶ୍ୟାଙ୍କ ପାଖକୁ ମଧ୍ୟ ଯାଉଥିଲା।
bad|The book calls his wife wicked and unfaithful.|ग्रंथ उसकी पत्नी को दुष्टा और व्यभिचारिणी कहता है।|ଗ୍ରନ୍ଥ ତାଙ୍କ ପତ୍ନୀଙ୍କୁ ଦୁଷ୍ଟା ଓ ବ୍ୟଭିଚାରିଣୀ କହେ।
mlec|The book counts serving foreigners, or eating their food, as his sin. Its harsh word for them is mlechchha.|ग्रंथ विदेशियों की सेवा या उनका अन्न खाना उसका पाप मानता है। उनके लिए उसका कठोर शब्द म्लेच्छ है।|ବିଦେଶୀଙ୍କ ସେବା ବା ସେମାନଙ୍କ ଅନ୍ନ ଖାଇବାକୁ ଗ୍ରନ୍ଥ ତାଙ୍କ ପାପ ମାନେ। ସେମାନଙ୍କ ପାଇଁ ଗ୍ରନ୍ଥର କଠୋର ଶବ୍ଦ ମ୍ଳେଚ୍ଛ।
sati|When he died his wife became a sati, burning with him on his pyre. The book says this is what took him to heaven.|उसके मरने पर पत्नी सती हो गई, यानी उसकी चिता पर जल गई। ग्रंथ कहता है कि इसी से उसे स्वर्ग मिला।|ସେ ମରିବା ପରେ ପତ୍ନୀ ସତୀ ହେଲେ, ଅର୍ଥାତ୍ ତାଙ୍କ ଚିତାରେ ଜଳିଗଲେ। ଗ୍ରନ୍ଥ କହେ ଯେ ଏହାଦ୍ୱାରା ତାଙ୍କୁ ସ୍ୱର୍ଗ ମିଳିଲା।
`),
en: L(`
A learned man who drifted from his duties. A wealthy friend, Lagnasharma, came to stay with his son. Greed for their gold took hold, and he killed them both. He spent the gold day by day, but quietly gave a sixth of it away where the Ganga and Yamuna meet.
Shvetavarma, a warrior living by the Sarayu near Ayodhya. His mother's brother came with his son and a great store of gold. After a month of warm hospitality he killed both by night, hid them, and lived on the gold.
Cholasimha, a prince of Narayanapura near Ayodhya, steady in his duties and caring towards his people. On a hunt, a quarrel over meat ended in the death of the friend beside him. He went home heavy-hearted, carried out the last rites with care, and died years later at Prayag with his wife Prabhavati.
Lakshmana, a warrior on the north bank of the Sarayu, who traded in cloth and gold and paid little heed to dharma. He stole from a partner in trade, and the man died of grief.
Nilakantha, who left a priest's life to trade with a merchant friend. An old widow with no family trusted him with her savings. Many days passed, and he never gave them back.
A man of Janakinagara near Ayodhya, given to theft, drink and pleasure, whose wife was devout and faithful. When a starving man begged at his door he answered with cruel words, and the man lost his life over it. His wife's goodness carried him to a high heaven all the same.
A rich merchant of Shivapura who sold jaggery, grain and juices. Once he overloaded his bull on the road and never noticed how it suffered. He and his wife died by the holy Sarayu, and the merit of that place gave them a long heaven.
Lokasharma, who lived north of Ayodhya and gave up his calling to hunt. He killed deer with their young, and birds of every kind, and he and his wife Lila enjoyed it into old age. A snake ended his life.
Ahisharma, a rich and handsome prince north-east of Ayodhya. He hunted every day, and once killed a doe that was carrying young. Even old age did not soften him, yet the goodness of his wife Kala lifted him to a high heaven.
Indrasharma of Kannauj, always reciting the Vedas and their six branches. He ate at a ruler's funeral, took home the bed, the elephant and the other gifts given there, and lived on them for a long time.
Udyotasharma, a poor reciter of the Vedas with a harsh-tongued wife. At a solar eclipse an oil merchant standing in the Ganga gave him a fortune in gold. He lived in comfort, stopped his recitation, and gave none of it away. The book adds that because he once taught the Vedas freely, great prosperity comes.
Yodhasharma, a devout worshipper of Vishnu at Mahishmati on the Narmada, who lived by trade. He borrowed a great deal of gold from a merchant and died without repaying it. The book says a lender like this returns as one's own child, to collect.
Gopa, who lived between the Ganga and the Yamuna. He made his money by stealing alongside a thief, and left his wife's side for other women.
Vasudeva, learned in the Vedas, of a fine town on the Ganga's north bank. His wife Lilavati brought home money from other men, and he lived on it without a word. Both died in the Ganga, and that gave them a long heaven.
Vishnudasa, a farmer north of the Gomati, devoted to Shiva, gentle in speech and a true servant to his parents. While he was away, his wife turned a holy man from the door with insults. His devotion took him to the world of the yakshas; hers was a harder road.
Buddhisharma, a family priest between the Ganga and the Yamuna, who neglected his duties, always ate from other people's kitchens and stored up the gifts he was given.
Vedasharma, a scholar who taught the four Vedas every day and worshipped the Sun. His friend, a blacksmith, left gold in his house for safe keeping and then died. He never gave it to the family, and lived on it with his wife. The book says the blacksmith returned as his own loving child.
Bodhasharma, a poor man of Nandana near Kannauj. From birth to death he ate at other people's tables and ran their errands, and he never offered the yearly rites for his forefathers.
Karmachandra, a potter on the Narmada's south bank, who made pots every day and grew rich by honest work. In old age he became poor, borrowed gold from a basket maker and spent it all. He died by the Narmada with the debt unpaid, but the holy river gave him heaven. The lender came back as his child.
Kishorasharma, a learned man south of Ujjain who hoarded a great fortune, grudged every coin and did no good works with it. He refused his younger brother a share, and the brother died over it.
Kubera, a dyer of cloth at Ujjain, honest in his craft. He left his faithful wife Lila for another woman and buried his savings in the earth, though he gave a little where the Ganga and Yamuna meet. Lila's goodness carried him to a high heaven.
A merchant by the gate of Ujjain, fortunate and true to his duties until middle age, when he fell into poverty. He borrowed a priest's gold to trade with, and it was all spent. He and his wife died by the Narmada and reached heaven. The lender returned as their child, to collect.
A man of Mangala, near Ujjain, who spent his days on dice and drink, his nights on theft and other men's wives, and gave nothing away.
A wealthy farmer and trader of Ujjain who dealt in goats, sheep, horses, gems and cloth. At a solar eclipse he and his wife gave a thousand cows by the Narmada. But he kept a goldsmith's money and never repaid it.
Nandana, a miserly cowherd of Vasantapura near Ujjain. An old friend, a scholar, came to live with him, and he took the friend's gold. The friend went away to Kashi and died of grief. Yet he had once given a hundred cows, and for that the book promises land and wealth.
Damodara, a goldsmith near Ujjain, a gentle devotee of Vishnu who served good people. He took in a herdswoman and her two sons. When a fever killed all three he kept their gold and cattle, and his family lived on them.
Dardura, a barber of Ujjain who turned to farming. A merchant carrying a fortune in gold came to him, and he killed the man at midnight and fled. Later he and his wife bathed at Prayag every dawn for the whole month of Magha, and gave away a cow and a bull.
Manohara, a rich fisherman west of Ujjain. He seldom gave anything, but once, at a lunar eclipse, he and his devoted wife gave a bull and a hundred gold coins to a learned man.
Hamsaketu, a rich and dutiful herdsman who sold cattle and ghee. He and a wealthy merchant were dear friends for many years. One night, greedy for the merchant's jewels, he killed him in his sleep and buried the treasure.
Hemadasa, a craftsman who lived west of Kashi with his two wives and worked at his craft every day. For his wood he went on cutting down trees, even the sacred peepal.
Hemakara, a prosperous blacksmith who kept every fast of Vishnu but could not let go of money. A cow he had raised from a calf sank in deep mud. He heard of it and did not go, and she died in the night. His wife Prabha's goodness carried them both to a high heaven.
Vaidambara, who sold vegetables east of Ayodhya, a truly good man devoted to Vishnu and to his teacher. He had raised a white cat, and killed her when she was carrying kittens. For his devotion, and his death at a holy place on the Tamasa river, he reached heaven.
Dindibha, a salt maker west of Kashi who saved much and never gave. One day he did feed the priests, and gave a fine cow to one of them. Another man, jealous of the gift, quarrelled with him. He answered in rage, and the man died because of it.
Durlabha, a cattle trader who owned great herds. When a terrible storm came, his cows stood in the forest without shelter; he did nothing, and many died. But he had given gifts at every festival, and for that the book promises wealth.
Delachandra, a wise and gentle garland maker on the Ganga's north bank. A merchant friend left a great sum of gold with him, and they bathed together at Prayag in Magha. The friend went on to Kashi and died there, and he kept the gold and lived on it.
Dala, a rich fisherman west of Ayodhya, who had no pity for any living thing, and least of all for tortoises.
Mangala, a calm and upright merchant, devoted to Vishnu. He gave a priest, his friend, a large gift of gold. The friend left it in his house, went on pilgrimage to Kashi and died there. Years later, when he had grown poor, he spent the gold he had already given away.
Mitrasharma of Nandigrama near Ayodhya, who spent every day on drink, dice and women. The holiness of Nandigrama itself is why the book still promises him wealth.
A potter near Ayodhya, always busy with his clay. A learned man was his friend, and for many years he carried on in secret with that friend's wife. His own wife's loyalty is what brought him out of his suffering.
Makaranda, a merchant of Kanchi who traded in horses, elephants and birds. He honoured neither the gods nor his forefathers, and when his parents died he was too miserly to perform their last rites.
Mohana, a warrior of Saurashtra who lived by trade and kept many bulls. One night two of them, still yoked together, fell into a well. Proud of his money, he neither went to them nor felt any regret.
A woodcutter of Karnataka who felled trees of every kind, day after day. He also slept with a girl of his own clan.
Tikarama, a scribe and devotee of Vishnu in the island of Simhala, whose wife welcomed guests and lit lamps in the holy months. A goldsmith came on pilgrimage. He married the man's daughter, took all his gold, and left his own wife and children. The goldsmith died of the loss.
A teacher on the Narmada's south bank who taught the Vedas to children every day. He had two wives, and turned away the elder because he loved the younger. Even so, a wife's devotion carried him to a high heaven.
A merchant of Ayodhya, calm, dutiful and devoted to Vishnu. A learned friend left his gold with him, went on pilgrimage to Kashi and died there, and the merchant slowly spent it. He and his wife died on the holy ground of Ayodhya and had a very long heaven.
A goldsmith of Purushottamapura, a master of his craft. A rich friend gave him gold to make a necklace. The necklace was never delivered; the friend died, and the goldsmith and his family lived on the gold.
A hugely rich oil presser of Pattana with two wives, who poisoned the elder. A later death in the Ganga is why the book still speaks of wealth and wisdom.
A man of Gaya who left his studies for drink, theft and bad company, and still accepted sacred gifts. As a cat he died at the holy Phalgu river, and so rose to human birth again.
A goldsmith of Bhojakata. A wealthy merchant came to live in his house, and the two became close friends. He took the merchant's gold to trade with, while his wife turned to the merchant. Both men went the same hard road.
Khanga, a wealthy and fortunate barber of Bengal who worshipped the gods. One of his two sons was a gambler and the other a thief. He himself fell into a secret affair with his son's wife. His own wife Lila's goodness carried him to a high heaven.
A craftsman and farmer south of the Kaushiki river, devoted to Vishnu but so careful with money that he did no good works. One night a tiger killed him in his field.
Kevala, a rich scribe of Hastinapura, fond of drink and of mocking holy men. A traveller carrying Ganga water asked him for food and got only abuse. By dusk the man was dead because of it. His wife Kamala's goodness carried him to a high heaven.
A warrior of Gaya, rich, miserly and dishonest, who had a buffalo calf killed every year. A snake's bite ended his life.
A man of Kalikapura on the Sarayu who could not sleep without drink and ran after other women. His wife Sumana cared for him every single day. A tiger killed him, and her goodness carried him to a high heaven.
Ratidasa, a hard-working and handsome merchant south of Ayodhya who sold buffaloes and goats, many of them for slaughter. A herdsman, his friend from childhood, lived and died in his house, and he spent the gold the man left. He died in the Ganga and reached heaven.
A man of Pratishthana who gave up his studies for drink and dice. He and his wife both died in the Ganga at a holy place, and the book gives him a long heaven for that alone.
Rudradharma, a just and gentle king of Kannauj who cared for his people. A frightened man came to him for refuge with his wife. The king's son slept with her, and the king, bound by love for his son, protected him.
Dhaneshvara, a trader in cattle, gold and elephants south of the Ganga. He gathered a vast fortune, gave away nothing, and left his wife for another man's.
A herdsman and farmer of Kurukshetra who kept great herds and bore his wife's daily scolding. He never gave to anyone, except once: on a full-moon day he made a generous gift at that holy place.
Vishnudasa of Hastinapura, a wise and upright man who lived by honest work. His two sons fell into drink and dice, and he could not hold them back. He went to Prayag, stayed a month and died there, and rose to heaven.
Tilavarma, a warrior of Kampilya who left his calling to live by trade. He gathered great wealth out of greed, and never once turned his mind to dharma. His own family grew hard towards him, and a snake ended his life.
A calm and learned devotee of Vishnu at Kanchi who wore the god's mark on his body. But he looked down on worshippers of other paths, would not teach them or touch them, and refused to greet anyone who loved Shiva.
Tejasharma, a ruler in Vidarbha who took away the livelihood of the learned and mocked the Vedas. The people feared him so much that they fled their villages.
A brave and proud warrior of Mayapuri who honoured the gods and every guest, as did his wife. A goldsmith friend left gold in his care, then died of a snake's bite with no child to inherit. He spent it all, and gave none away in his friend's name.
A merchant near Mayapuri, proud of his riches, who bought and sold every day, dealt in goats for slaughter, and never gave anything away.
A woodworker of Magadha, prosperous and good, with sons and grandsons around him. In middle age he became poor, borrowed gold from an ascetic and never repaid it. A gift at the end of his life, and the rites his son performed at Gaya, took him to the world of the yakshas. The ascetic returned as his child.
A trader in elephants, horses and chariots in Saurashtra. In the disorder after a king's death he set villages on fire, and many people and cattle died in the flames.
A court poet of Saurashtra, fortunate and dutiful, with a lovely and devoted wife. A young student came to the door as a guest and he could not feed him; the student fasted there all night and left at dawn in anger. Later a cat had five kittens in the house, and he killed them. His wife's goodness carried them both to a high heaven.
A reciter of the Vedas in Maharashtra. While digging a pond he found buried treasure, and quarrelled with his brother over it. He would not share, and the brother died because of it.
Govardhana, a rich and dutiful blacksmith of Pattana. He drove his elder son from the house with nothing, then left his own wife for a herdsman's daughter. He had once made a great gift on the full moon of Kartika, and the book promises wealth for it.
A betel seller of Bijapur who drank, and grew proud as his money grew. He wanted his elder son's wife, and killed his son for her. Generous gifts he had once made are why wealth still comes.
Lakshmana, a silk weaver who lived west of Prayag. A sparrow nested in his house and carried fruit to her young every noon. One day their droppings fell as he ate, and in anger he destroyed the nest and the chicks. He and his wife died in the Ganga and reached heaven.
Ramadasa, a scribe of Ayodhya, devoted to Vishnu and happily married. A scholar friend stayed for the four months of rain, left his gold there, went to Kashi and died. Years later, fallen into poverty, he spent it. He and his wife died in Ayodhya and reached the world of Brahma.
Yogasharma, a wise and wealthy priest west of Ayodhya, but a miser. He and his younger brother, a trader, loved each other dearly until they fought over dividing their money. The brother died of it, and he gave all the gold to his own son.
Bhavasena, a warrior on the Sarayu's north bank, given to drink and dice, who lived by robbery. A snake ended his life. Yet he had once offered lamps, and for that alone the book promises wealth and a respected family.
Bhima, a clever and hard-working salt maker. One evening his wife and two bulls fell into the salt pit. He heard of it, but did not go to them that night, and the bulls died. His death in the Ganga is why the book promises wealth.
Dhaneshvara, a wealthy and respected scholar at Vasishtha's hermitage in Ayodhya. His nephew came on pilgrimage with his wife and died there of a snake's bite. He performed the rites, but within a year he had fallen in love with the widow, and gave her all the family's gold and silver.
Dharanikara, a merchant of Shivapura in Karnataka who prospered by trade. A friend left gold, diamonds and pearls in his house, and he died without ever giving them back.
A generous and fortunate lord of lands beside the Yamuna, honoured by many servants. Perhaps without knowing it, he took a priest's field, and the loss cost the man his life.
A garland maker of Ayodhya, honest in his ways and helpful to all, who fed his whole family by his garlands. A friend left a great sum with him. When the friend asked for it, he could return only half; the rest had been spent.
A man of Kannauj who dealt in horses and hides, given to dice, drink and women, and who honoured neither teacher nor god. One night he killed his younger brother with a sword.
A man of Shankeshvara, skilled in foreign tongues, who served foreign masters and buried what he earned. His brother's son, a clever dealer in gems, came to stay. He and his wife killed the young man in his sleep for the jewels. He had once given an elephant and a bed in charity, and wealth is promised for that.
Jayadeva, gifted and gentle, learned in the Vedas like his three sons. After the eldest son's wedding his sister asked for a pair of jewelled earrings. His wife answered with jealous anger, and the sister went home hurt and died that same night. His wife's faithfulness carried him to a high heaven.
Balabhadra, a scholar of Gujarat who taught all four Vedas. Once he ate at the house of a dead man whose last rites had not been done, and accepted money he should have refused.
Gautama, a learned man who grew rich in the service of foreigners. His friend, a truthful ascetic, stayed with him for a year of prayer, then left gold and jewels in his care and went to Kashi, where he died. He buried his own money and lived for years by selling his friend's jewels.
A rich man of Gandhara who sold wool, spent his whole life among foreign companions and let go of the ways he was born to.
Khandasharma of Kashmir, whose wife never listened to a word he said. He gave up his calling to sell ghee, oil, curd, jaggery, horses and bulls, and spent as he earned, day after day.
Siddhalala, who lived west of the Indus at Attock and was a great thief. He fed his wife, children and servants on what he stole. His wife Devi, faithful and sweet of speech, carried him to a high heaven.
A farmer of the Punjab. One night, when food had been cooked in the field, his nephew stole a quarter of it. At dawn he beat the boy with a stick, and the boy died.
A clever and learned man in a great city of the west who gave up his daily prayers, spoke ill of others and dealt dishonestly, while piling up gold, jewels and elephants. A snake ended his life.
A warrior of Saurashtra, true to a warrior's duties and a hunter of deer and birds. One day in the forest he killed a doe that was carrying two young.
Balabhadra, a prosperous cloth printer, devoted to Vishnu and a lover of wisdom. He favoured the youngest of his three sons. When they fought over the money, a friend who came to make peace was killed, and still he gave everything to the youngest.
Gopala, a cowherd of Mathura with many thousands of cattle in his care and a beautiful wife. One winter the rains came. A cow and her calf, left outside with no shelter and no food, died of the cold.
Mrigari, a hunter of the middle country. He went out every day after deer and birds, and kept his family by selling the meat until he was old.
A priest's son in a town of good people beside the Gomati. He dropped his duties for dice, drink and women, and mocked the sacred books.
Sukarma, a merchant of a town north of Mathura, who had built up a good fortune with his wife Parvati and then lost it. Poor and pressed, he borrowed five hundred coins from a priest to begin again, spent them all, and never paid them back. Because he died in Mathura, he and his wife went to heaven.
Sevadas, a gentle vegetable grower of Mathura, devoted to Vishnu and loved by good people. A priest whose money he traded with came to stay. His wife secretly put poison in the guest's food, and the man died. When Sevadas learned of it he left for Prayag in grief, and died there.
A rich and hard-working scholar of Kampilya. His daughter came to stay with her son, and some gold went missing. Everyone blamed the boy, and so did he. The hurt cost his grandson his life. His wife's goodness carried him to a high heaven.
Dayasharma of Gandhara, who lived by theft, drink and pleasure. He did nothing in memory of his ancestors, spoke ill of his parents, and left them when they were old.
A man of Balabhadrapura near the Gomati, born to a priest's life, who took up arms instead. He deserted his elder wife, the mother of his sons, for a second one. He hunted, and once set a forest on fire with its deer and birds inside.
A warrior of Ujjain who lived by trade and grew rich in buffaloes, chariots and elephants. Once, at a rite for the ancestors, harsh words passed between him and the family priest, and the priest died because of them.
A scribe of Pratishthana, calm and steady, a worshipper of the Goddess. He stayed a month with a merchant friend and fell in love with the friend's wife. She followed him home, and the two men became enemies.
Damodara, a prince who lived at Naimisha forest, rich and proud of it. He left his wife for other women, and hunted every day, killing even the fawns.
Danadas, a merchant of Agrapura. A wealthy traveller left a great fortune in his house, went on to Nepal and died there. The merchant spent it all. In his old age an epidemic took him, his wife and his son.
Sevaka, a hunter with a harsh wife, who killed birds and deer without pity and sold the meat every day until he was old. He had once given water to the thirsty, and wealth is promised for that.
A rich man of Shripura with sons and grandsons, who traded in buffaloes, bulls, cloth and horses. His teacher stayed a month, left two sacred images of gold and jewels with him, and went to Haridwar, where he died. The man sold the images and spent the money.
A salt maker of Manikyanagara. A rich friend came to stay and was welcomed with honour, but the salt maker's wife secretly poisoned him. The salt maker gave the body to the river, kept the jewels, and lived on them. He had once gone on pilgrimage to Kurukshetra, and wealth is promised for that.
Chandrasharma, a brave and wealthy warrior of Alarka's city. He gave land to his priest Krishnadas, then quarrelled with him over it, demanded a fine and spoke cruelly. The priest died over that land.
`),
hi: L(`
एक विद्वान जो अपने कर्तव्यों से भटक गया था। उसका धनी मित्र लग्नशर्मा अपने बेटे के साथ उसके घर ठहरने आया। सोने के लालच में उसने दोनों को मार डाला। वह सोना रोज़ खर्च करता रहा, पर उसका छठा हिस्सा उसने गंगा-यमुना के संगम पर चुपचाप दान कर दिया।
अयोध्या के पास सरयू किनारे रहने वाला योद्धा श्वेतवर्मा। उसके मामा अपने बेटे और बहुत सारे सोने के साथ आए। एक महीने की आवभगत के बाद उसने रात में दोनों को मार डाला, उन्हें छिपा दिया और उसी सोने पर जीता रहा।
अयोध्या के पास नारायणपुर का राजकुमार चोलसिंह, अपने कर्तव्यों में दृढ़ और प्रजा का ध्यान रखने वाला। एक शिकार में मांस को लेकर हुए झगड़े में उसके साथी मित्र की मृत्यु हो गई। वह भारी मन से घर लौटा, श्रद्धा से उसके अंतिम संस्कार किए, और बरसों बाद पत्नी प्रभावती के साथ प्रयाग में देह छोड़ी।
सरयू के उत्तरी तट का योद्धा लक्ष्मण, जो कपड़े और सोने का व्यापार करता था और धर्म की परवाह कम करता था। उसने व्यापार के साझेदार का धन चुरा लिया, और वह आदमी दुख से मर गया।
नीलकंठ, जिसने पुरोहित का जीवन छोड़कर एक व्यापारी मित्र के साथ व्यापार शुरू किया। एक बेसहारा बूढ़ी विधवा ने अपनी जमा पूँजी उसे सौंपी। बहुत दिन बीत गए, पर उसने वह कभी नहीं लौटाई।
अयोध्या के पास जानकीनगर का एक आदमी, जो चोरी, शराब और भोग में डूबा था, जबकि उसकी पत्नी धर्मपरायण और निष्ठावान थी। एक भूखे ने दरवाज़े पर भीख माँगी तो उसने कड़वे शब्द कहे, और उस आदमी के प्राण चले गए। फिर भी पत्नी के पुण्य ने उसे ऊँचे स्वर्ग तक पहुँचाया।
शिवपुर का धनी व्यापारी, जो गुड़, अनाज और रस बेचता था। एक बार उसने रास्ते में बैल पर बहुत ज़्यादा बोझ लादा और उसकी पीड़ा पर ध्यान ही नहीं दिया। वह और उसकी पत्नी पवित्र सरयू के पास मरे, और उस स्थान के पुण्य से उन्हें लंबा स्वर्ग मिला।
अयोध्या के उत्तर में रहने वाला लोकशर्मा, जिसने अपना काम छोड़कर शिकार अपना लिया। वह हिरणों को उनके बच्चों समेत और हर तरह के पक्षियों को मारता था, और पत्नी लीला के साथ बुढ़ापे तक यही जीवन जीता रहा। अंत में साँप ने उसके प्राण लिए।
अयोध्या के उत्तर-पूर्व का धनी और सुंदर राजकुमार अहिशर्मा। वह रोज़ शिकार करता था, और एक बार उसने गर्भवती हिरणी को मार डाला। बुढ़ापे में भी उसका मन नहीं पिघला, फिर भी पत्नी कला के पुण्य ने उसे ऊँचे स्वर्ग तक पहुँचाया।
कन्नौज का इंद्रशर्मा, जो सदा वेद और उनके छह अंगों का पाठ करता था। उसने एक शासक के मृत्यु-भोज में खाया, वहाँ दान में मिला पलंग, हाथी और दूसरी चीज़ें घर ले आया, और लंबे समय तक उन्हीं पर जीता रहा।
उद्योतशर्मा, वेद का पाठ करने वाला एक ग़रीब, जिसकी पत्नी की ज़बान कड़वी थी। सूर्य ग्रहण पर गंगा में खड़े एक तेल व्यापारी ने उसे बहुत सारा सोना दान किया। वह आराम से रहने लगा, पाठ छोड़ दिया और उसमें से कुछ भी दान नहीं किया। ग्रंथ यह भी कहता है कि उसने कभी निःशुल्क वेद पढ़ाए थे, इसलिए बड़ी समृद्धि मिलती है।
नर्मदा किनारे माहिष्मती का योधशर्मा, विष्णु का भक्त, जो व्यापार से जीता था। उसने एक व्यापारी से बहुत सोना उधार लिया और बिना चुकाए मर गया। ग्रंथ कहता है कि ऐसा ऋण देने वाला अपना धन वसूलने अपनी ही संतान बनकर लौटता है।
गंगा और यमुना के बीच रहने वाला गोप। वह एक चोर के साथ मिलकर चोरी से धन कमाता था, और पत्नी को छोड़कर दूसरी स्त्रियों के पास जाता था।
गंगा के उत्तरी तट के एक सुंदर नगर का वासुदेव, वेदों का ज्ञाता। उसकी पत्नी लीलावती दूसरे पुरुषों से धन लाती थी, और वह चुपचाप उसी पर जीता रहा। दोनों की मृत्यु गंगा में हुई, और उसी से उन्हें लंबा स्वर्ग मिला।
गोमती के उत्तर का किसान विष्णुदास, शिव का भक्त, मीठा बोलने वाला और माता-पिता का सच्चा सेवक। जब वह घर पर नहीं था, उसकी पत्नी ने एक साधु को अपमानित करके दरवाज़े से लौटा दिया। अपनी भक्ति से वह यक्षलोक गया; पत्नी की राह कठिन रही।
गंगा और यमुना के बीच रहने वाला कुल-पुरोहित बुद्धिशर्मा, जो अपने कर्तव्य टालता था, सदा दूसरों के घर खाता था और मिले हुए दान जमा करता जाता था।
वेदशर्मा, एक विद्वान जो रोज़ चारों वेद पढ़ाता और सूर्य की पूजा करता था। उसका मित्र, एक लोहार, अपना सोना उसके घर सुरक्षित रखवाकर मर गया। उसने वह सोना परिवार को नहीं लौटाया और पत्नी के साथ उसी पर जीता रहा। ग्रंथ कहता है कि वही लोहार उसकी प्यारी संतान बनकर लौटा।
कन्नौज के पास नंदन का ग़रीब बोधशर्मा। जन्म से मृत्यु तक वह दूसरों के यहाँ खाता रहा और उनके काम करता रहा, और अपने पितरों का वार्षिक श्राद्ध उसने कभी नहीं किया।
नर्मदा के दक्षिणी तट का कुम्हार कर्मचंद्र, जो रोज़ घड़े बनाता था और ईमानदार मेहनत से धनी हुआ। बुढ़ापे में वह ग़रीब हो गया, एक टोकरी बनाने वाले से सोना उधार लिया और सब खर्च कर दिया। कर्ज़ चुकाए बिना वह नर्मदा के पास मरा, पर पवित्र नदी ने उसे स्वर्ग दिया। ऋण देने वाला उसकी संतान बनकर लौटा।
उज्जैन के दक्षिण का विद्वान किशोरशर्मा, जिसने बहुत धन जोड़ा, एक-एक सिक्के पर कंजूसी की और उससे कोई भला काम नहीं किया। उसने छोटे भाई को हिस्सा देने से मना कर दिया, और भाई इसी दुख में मर गया।
उज्जैन का कुबेर, कपड़े रंगने वाला, अपने काम में ईमानदार। उसने अपनी निष्ठावान पत्नी लीला को दूसरी स्त्री के लिए छोड़ दिया और अपनी बचत ज़मीन में गाड़ दी, हालाँकि थोड़ा दान उसने गंगा-यमुना के संगम पर दिया। लीला के पुण्य ने उसे ऊँचे स्वर्ग तक पहुँचाया।
उज्जैन के द्वार के पास का एक व्यापारी, भाग्यवान और कर्तव्यनिष्ठ, जो अधेड़ उम्र में ग़रीब हो गया। उसने व्यापार के लिए एक पुरोहित से सोना उधार लिया, और वह सब खर्च हो गया। वह और उसकी पत्नी नर्मदा के पास मरे और स्वर्ग गए। ऋण देने वाला वसूली के लिए उनकी संतान बनकर लौटा।
उज्जैन के पास मंगल का एक आदमी, जिसके दिन जुए और शराब में बीतते थे और रातें चोरी और दूसरों की पत्नियों के साथ। उसने कभी कुछ दान नहीं किया।
उज्जैन का धनी किसान और व्यापारी, जो बकरी, भेड़, घोड़े, रत्न और कपड़े का काम करता था। सूर्य ग्रहण पर उसने और उसकी पत्नी ने नर्मदा किनारे हज़ार गायें दान कीं। पर एक सुनार का धन उसने रख लिया और कभी नहीं लौटाया।
उज्जैन के पास वसंतपुर का कंजूस ग्वाला नंदन। उसका पुराना मित्र, एक विद्वान, उसके साथ रहने आया और उसने मित्र का सोना ले लिया। मित्र काशी चला गया और दुख से मर गया। पर उसने कभी सौ गायें दान की थीं, और उसके लिए ग्रंथ भूमि और धन का वचन देता है।
उज्जैन के पास का सुनार दामोदर, विष्णु का सौम्य भक्त जो भले लोगों की सेवा करता था। उसने एक ग्वालिन और उसके दो बेटों को आश्रय दिया। बुख़ार से तीनों की मृत्यु हो गई तो उसने उनका सोना और पशु रख लिए, और उसका परिवार उन्हीं पर जीता रहा।
उज्जैन का नाई दर्दुर, जो खेती करने लगा था। बहुत सारा सोना लिए एक व्यापारी उसके यहाँ आया, और वह आधी रात को उसे मारकर भाग गया। बाद में उसने और उसकी पत्नी ने पूरे माघ महीने हर सुबह प्रयाग में स्नान किया और एक गाय और एक बैल दान किए।
उज्जैन के पश्चिम का धनी मछुआरा मनोहर। वह शायद ही कभी दान देता था, पर एक बार चंद्र ग्रहण पर उसने और उसकी निष्ठावान पत्नी ने एक विद्वान को एक बैल और सौ स्वर्ण मुद्राएँ दीं।
धनी और कर्तव्यनिष्ठ पशुपालक हंसकेतु, जो पशु और घी बेचता था। एक धनी व्यापारी बरसों से उसका प्यारा मित्र था। एक रात रत्नों के लालच में उसने सोते हुए मित्र को मार डाला और ख़ज़ाना गाड़ दिया।
काशी के पश्चिम में अपनी दो पत्नियों के साथ रहने वाला कारीगर हेमदास, जो रोज़ अपना काम करता था। लकड़ी के लिए वह पेड़ काटता ही गया, पवित्र पीपल तक।
समृद्ध लोहार हेमकार, जो विष्णु का हर व्रत रखता था पर धन का मोह नहीं छोड़ पाता था। जिस गाय को उसने बछिया से पाला था वह गहरे कीचड़ में धँस गई। उसने सुना पर गया नहीं, और रात में वह मर गई। पत्नी प्रभा के पुण्य ने दोनों को ऊँचे स्वर्ग तक पहुँचाया।
अयोध्या के पूर्व में सब्ज़ी बेचने वाला वैदंबर, सचमुच भला आदमी, विष्णु और अपने गुरु का भक्त। उसने एक सफ़ेद बिल्ली पाली थी, और जब उसके पेट में बच्चे थे तब उसे मार डाला। अपनी भक्ति से, और तमसा नदी के तीर्थ पर मृत्यु से, उसे स्वर्ग मिला।
काशी के पश्चिम का नमक बनाने वाला दिंडिभ, जो बहुत बचाता था और कभी देता नहीं था। एक दिन उसने पुरोहितों को भोजन कराया और उनमें से एक को सुंदर गाय दी। दूसरा आदमी जलन से उससे झगड़ा। उसने क्रोध में उत्तर दिया, और इसी कारण वह आदमी मर गया।
पशु व्यापारी दुर्लभ, जिसके पास बड़े-बड़े झुंड थे। भयंकर तूफ़ान आया तो उसकी गायें जंगल में बिना आसरे खड़ी रहीं; उसने कुछ नहीं किया, और बहुत सी मर गईं। पर उसने हर पर्व पर दान दिया था, और उसके लिए ग्रंथ धन का वचन देता है।
गंगा के उत्तरी तट का समझदार और सौम्य माली देलचंद्र। एक व्यापारी मित्र ने उसके पास बहुत सोना रखा, और माघ में दोनों ने साथ प्रयाग में स्नान किया। मित्र काशी गया और वहीं मर गया, और उसने सोना रख लिया और उसी पर जीता रहा।
अयोध्या के पश्चिम का धनी मछुआरा दल, जिसे किसी जीव पर दया नहीं आती थी, कछुओं पर सबसे कम।
शांत और सच्चा व्यापारी मंगल, विष्णु का भक्त। उसने अपने पुरोहित मित्र को बहुत सोना दान में दिया। मित्र उसे उसी के घर रखकर काशी की तीर्थयात्रा पर गया और वहीं मर गया। बरसों बाद ग़रीब हो जाने पर उसने वही सोना खर्च कर दिया जो वह दान कर चुका था।
अयोध्या के पास नंदिग्राम का मित्रशर्मा, जो हर दिन शराब, जुए और स्त्रियों में बिताता था। नंदिग्राम की पवित्रता ही वह कारण है कि ग्रंथ फिर भी उसे धन का वचन देता है।
अयोध्या के पास का कुम्हार, सदा मिट्टी के काम में लगा हुआ। एक विद्वान उसका मित्र था, और बहुत बरसों तक उस मित्र की पत्नी से उसका छिपा संबंध रहा। उसकी अपनी पत्नी की निष्ठा ने ही उसे कष्ट से निकाला।
कांची का व्यापारी मकरंद, जो घोड़े, हाथी और पक्षी बेचता था। वह न देवताओं को मानता था न पितरों को, और माता-पिता मरे तो कंजूसी के कारण उनके अंतिम संस्कार भी नहीं किए।
सौराष्ट्र का योद्धा मोहन, जो व्यापार से जीता था और बहुत से बैल रखता था। एक रात जुए में बँधे दो बैल कुएँ में गिर गए। धन के घमंड में वह न उनके पास गया, न उसे पछतावा हुआ।
कर्नाटक का लकड़हारा, जो दिन पर दिन हर तरह के पेड़ काटता था। उसने अपने ही गोत्र की एक लड़की से संबंध भी बनाया।
सिंहल द्वीप का लेखक टीकाराम, विष्णु का भक्त, जिसकी पत्नी अतिथियों का स्वागत करती थी और पवित्र महीनों में दीप जलाती थी। एक सुनार तीर्थयात्रा पर आया। उसने उसकी बेटी से विवाह किया, उसका सारा सोना ले लिया और अपनी पत्नी-बच्चों को छोड़ दिया। सुनार इस नुक़सान से मर गया।
नर्मदा के दक्षिणी तट का शिक्षक, जो रोज़ बच्चों को वेद पढ़ाता था। उसकी दो पत्नियाँ थीं, और छोटी से प्रेम के कारण उसने बड़ी को ठुकरा दिया। फिर भी एक पत्नी की निष्ठा उसे ऊँचे स्वर्ग तक ले गई।
अयोध्या का व्यापारी, शांत, कर्तव्यनिष्ठ और विष्णु का भक्त। एक विद्वान मित्र अपना सोना उसके पास रखकर काशी की तीर्थयात्रा पर गया और वहीं मर गया, और व्यापारी ने धीरे-धीरे वह खर्च कर दिया। वह और उसकी पत्नी अयोध्या की पवित्र भूमि पर मरे और उन्हें बहुत लंबा स्वर्ग मिला।
पुरुषोत्तमपुर का सुनार, अपनी कला में निपुण। एक धनी मित्र ने हार बनाने के लिए उसे सोना दिया। हार कभी नहीं मिला; मित्र मर गया, और सुनार का परिवार उसी सोने पर जीता रहा।
पट्टन का बहुत धनी तेली, जिसकी दो पत्नियाँ थीं और जिसने बड़ी को ज़हर दे दिया। बाद में गंगा में हुई मृत्यु के कारण ही ग्रंथ फिर भी धन और बुद्धि की बात करता है।
गया का एक आदमी, जिसने पढ़ाई छोड़कर शराब, चोरी और बुरी संगत अपना ली, और फिर भी पवित्र दान लेता रहा। बिल्ली के रूप में वह पवित्र फल्गु नदी पर मरा, और इसी से फिर मनुष्य जन्म पाया।
भोजकट का सुनार। एक धनी व्यापारी उसके घर रहने आया और दोनों गहरे मित्र बन गए। उसने व्यापार के लिए मित्र का सोना ले लिया, जबकि उसकी पत्नी मित्र की ओर झुक गई। दोनों पुरुष एक ही कठिन राह पर गए।
बंगाल का धनी और भाग्यवान नाई खंग, जो देवताओं की पूजा करता था। उसके दो बेटों में एक जुआरी था और एक चोर। वह ख़ुद अपने बेटे की पत्नी से छिपे संबंध में पड़ गया। उसकी पत्नी लीला के पुण्य ने उसे ऊँचे स्वर्ग तक पहुँचाया।
कौशिकी नदी के दक्षिण का कारीगर और किसान, विष्णु का भक्त, पर धन के मामले में इतना सावधान कि कोई भला काम नहीं किया। एक रात खेत में बाघ ने उसे मार डाला।
हस्तिनापुर का धनी लेखक केवल, जिसे शराब और साधुओं का मज़ाक़ उड़ाना पसंद था। गंगाजल ले जा रहे एक यात्री ने उससे भोजन माँगा और केवल गालियाँ पाईं। शाम तक इसी कारण वह यात्री मर गया। उसकी पत्नी कमला के पुण्य ने उसे ऊँचे स्वर्ग तक पहुँचाया।
गया का योद्धा, धनी, कंजूस और बेईमान, जो हर साल एक भैंसे के बछड़े को मरवाता था। साँप के काटने से उसका जीवन समाप्त हुआ।
सरयू किनारे कालिकापुर का एक आदमी, जो शराब के बिना सो नहीं पाता था और दूसरी स्त्रियों के पीछे भागता था। उसकी पत्नी सुमना हर दिन उसकी सेवा करती रही। बाघ ने उसे मारा, और पत्नी के पुण्य ने उसे ऊँचे स्वर्ग तक पहुँचाया।
अयोध्या के दक्षिण का मेहनती और सुंदर व्यापारी रतिदास, जो भैंस और बकरियाँ बेचता था, बहुत सी वध के लिए। बचपन का मित्र, एक ग्वाला, उसी के घर रहा और वहीं मरा, और उसका छोड़ा सोना उसने खर्च कर दिया। वह गंगा में मरा और स्वर्ग गया।
प्रतिष्ठान का एक आदमी, जिसने शराब और जुए के लिए पढ़ाई छोड़ दी। वह और उसकी पत्नी दोनों एक तीर्थ पर गंगा में मरे, और केवल इसी के लिए ग्रंथ उसे लंबा स्वर्ग देता है।
कन्नौज का न्यायप्रिय और दयालु राजा रुद्रधर्म, जो प्रजा का ध्यान रखता था। एक डरा हुआ आदमी अपनी पत्नी के साथ उसकी शरण में आया। राजा के बेटे ने उस स्त्री से संबंध बनाया, और पुत्र-मोह में बँधे राजा ने बेटे को बचाया।
गंगा के दक्षिण का धनेश्वर, जो पशु, सोने और हाथियों का व्यापार करता था। उसने अपार धन जोड़ा, कुछ भी दान नहीं किया, और दूसरे की पत्नी के लिए अपनी पत्नी को छोड़ दिया।
कुरुक्षेत्र का पशुपालक और किसान, जिसके पास बड़े झुंड थे और जो पत्नी की रोज़ की डाँट सहता था। उसने कभी किसी को कुछ नहीं दिया, बस एक बार: पूर्णिमा के दिन उस तीर्थ पर उसने खुले हाथ से दान दिया।
हस्तिनापुर का विष्णुदास, समझदार और सच्चा, जो ईमानदारी के काम से जीता था। उसके दो बेटे शराब और जुए में पड़ गए, और वह उन्हें रोक नहीं पाया। वह प्रयाग गया, एक महीना रहा और वहीं मरकर स्वर्ग गया।
कांपिल्य का योद्धा तिलवर्मा, जिसने अपना धर्म छोड़कर व्यापार अपनाया। लालच में उसने बहुत धन जोड़ा और एक बार भी धर्म की ओर मन नहीं लगाया। उसका अपना परिवार उससे कठोर हो गया, और साँप ने उसके प्राण लिए।
कांची का शांत और विद्वान विष्णु भक्त, जो अपने शरीर पर भगवान का चिह्न धारण करता था। पर वह दूसरे मार्गों के उपासकों को नीचा समझता था, उन्हें न पढ़ाता था न छूता था, और शिव से प्रेम करने वाले को प्रणाम तक नहीं करता था।
विदर्भ का शासक तेजशर्मा, जिसने विद्वानों की जीविका छीनी और वेदों का मज़ाक़ उड़ाया। लोग उससे इतना डरते थे कि अपने गाँव छोड़कर भाग गए।
मायापुरी का वीर और स्वाभिमानी योद्धा, जो पत्नी समेत देवताओं और हर अतिथि का आदर करता था। एक सुनार मित्र उसके पास सोना रखकर साँप के काटने से मर गया, और उसका कोई वारिस नहीं था। उसने सब खर्च कर दिया और मित्र के नाम पर कुछ भी दान नहीं किया।
मायापुरी के पास का व्यापारी, अपने धन पर घमंडी, जो रोज़ ख़रीद-बिक्री करता था, वध के लिए बकरियाँ बेचता था, और कभी कुछ दान नहीं करता था।
मगध का बढ़ई, समृद्ध और भला, बेटे-पोतों से घिरा हुआ। अधेड़ उम्र में वह ग़रीब हो गया, एक तपस्वी से सोना उधार लिया और कभी नहीं लौटाया। जीवन के अंत में दिया एक दान, और गया में बेटे के किए संस्कार, उसे यक्षलोक ले गए। तपस्वी उसकी संतान बनकर लौटा।
सौराष्ट्र में हाथी, घोड़े और रथ बेचने वाला व्यापारी। एक राजा की मृत्यु के बाद की अराजकता में उसने गाँवों में आग लगा दी, और बहुत से लोग और पशु लपटों में मर गए।
सौराष्ट्र का राजकवि, भाग्यवान और कर्तव्यनिष्ठ, जिसकी पत्नी सुंदर और निष्ठावान थी। एक युवा विद्यार्थी अतिथि बनकर द्वार पर आया और वह उसे भोजन नहीं दे पाया; विद्यार्थी रात भर भूखा रहा और सुबह क्रोध में चला गया। बाद में घर में एक बिल्ली के पाँच बच्चे हुए, और उसने उन्हें मार डाला। पत्नी के पुण्य ने दोनों को ऊँचे स्वर्ग तक पहुँचाया।
महाराष्ट्र में वेद का पाठ करने वाला। तालाब खोदते समय उसे गड़ा हुआ ख़ज़ाना मिला, और उस पर भाई से झगड़ा हुआ। उसने हिस्सा नहीं दिया, और इसी कारण भाई मर गया।
पट्टन का धनी और कर्तव्यनिष्ठ लोहार गोवर्धन। उसने बड़े बेटे को ख़ाली हाथ घर से निकाल दिया, फिर एक ग्वाले की बेटी के लिए अपनी पत्नी को छोड़ दिया। उसने कभी कार्तिक पूर्णिमा पर बड़ा दान दिया था, और उसके लिए ग्रंथ धन का वचन देता है।
बीजापुर का पान बेचने वाला, जो शराब पीता था और धन बढ़ने के साथ घमंडी होता गया। उसे अपने बड़े बेटे की पत्नी चाहिए थी, और उसके लिए उसने बेटे को मार डाला। कभी दिए हुए उदार दानों के कारण ही उसे फिर भी धन मिलता है।
प्रयाग के पश्चिम में रहने वाला रेशम बुनकर लक्ष्मण। एक गौरैया ने उसके घर में घोंसला बनाया और हर दोपहर अपने बच्चों के लिए फल लाती थी। एक दिन भोजन करते समय उनकी बीट गिरी, और क्रोध में उसने घोंसला और बच्चे नष्ट कर दिए। वह और उसकी पत्नी गंगा में मरे और स्वर्ग गए।
अयोध्या का लेखक रामदास, विष्णु का भक्त, जिसका विवाहित जीवन सुखी था। एक विद्वान मित्र बरसात के चार महीने ठहरा, अपना सोना वहीं छोड़ा, काशी गया और मर गया। बरसों बाद ग़रीबी में उसने वह खर्च कर दिया। वह और उसकी पत्नी अयोध्या में मरे और ब्रह्मलोक पहुँचे।
अयोध्या के पश्चिम का समझदार और धनी पुरोहित योगशर्मा, पर कंजूस। उसका छोटा भाई व्यापारी था, और दोनों में बहुत प्रेम था, जब तक धन के बँटवारे पर झगड़ा नहीं हुआ। भाई इसी से मर गया, और उसने सारा सोना अपने बेटे को दे दिया।
सरयू के उत्तरी तट का योद्धा भवसेन, शराब और जुए में डूबा, जो लूट से जीता था। साँप ने उसके प्राण लिए। पर उसने कभी दीपदान किया था, और केवल उसी के लिए ग्रंथ धन और सम्मानित परिवार का वचन देता है।
चतुर और मेहनती नमक बनाने वाला भीम। एक शाम उसकी पत्नी और दो बैल नमक के गड्ढे में गिर गए। उसने सुना, पर उस रात उनके पास नहीं गया, और बैल मर गए। गंगा में हुई मृत्यु के कारण ही ग्रंथ धन का वचन देता है।
अयोध्या में वसिष्ठ के आश्रम का धनी और सम्मानित विद्वान धनेश्वर। उसका भानजा पत्नी के साथ तीर्थयात्रा पर आया और वहीं साँप के काटने से मर गया। उसने संस्कार किए, पर एक साल में ही उस विधवा से प्रेम करने लगा, और घर का सारा सोना-चाँदी उसे दे दिया।
कर्नाटक के शिवपुर का व्यापारी धरणीकर, जो व्यापार से समृद्ध हुआ। एक मित्र ने उसके घर सोना, हीरे और मोती रखे, और वह उन्हें लौटाए बिना ही मर गया।
यमुना किनारे की भूमि का उदार और भाग्यवान स्वामी, जिसका बहुत से सेवक आदर करते थे। शायद अनजाने में ही उसने एक पुरोहित का खेत ले लिया, और उस नुक़सान ने उस आदमी के प्राण ले लिए।
अयोध्या का माली, सच्चे आचरण वाला और सेवा करने वाला, जो अपनी मालाओं से पूरे परिवार को पालता था। एक मित्र ने उसके पास बहुत धन रखा। मित्र ने वापस माँगा तो वह आधा ही लौटा पाया; बाक़ी खर्च हो चुका था।
कन्नौज का एक आदमी, जो घोड़ों और खालों का व्यापार करता था, जुए, शराब और स्त्रियों में डूबा था, और न गुरु को मानता था न देवता को। एक रात उसने तलवार से अपने छोटे भाई को मार डाला।
शंकेश्वर का एक आदमी, विदेशी भाषाओं में निपुण, जो विदेशी मालिकों की सेवा करता था और कमाई गाड़ता जाता था। उसका भतीजा, रत्नों का चतुर व्यापारी, उसके यहाँ ठहरने आया। रत्नों के लिए उसने और उसकी पत्नी ने सोते हुए युवक को मार डाला। उसने कभी एक हाथी और एक शय्या दान की थी, और उसके लिए धन का वचन है।
गुणी और सौम्य जयदेव, अपने तीनों बेटों की तरह वेदों का ज्ञाता। बड़े बेटे के विवाह के बाद उसकी बहन ने रत्नजड़ी बालियाँ माँगीं। उसकी पत्नी ने जलन और क्रोध में उत्तर दिया, और बहन दुखी होकर घर लौटी और उसी रात मर गई। पत्नी की निष्ठा उसे ऊँचे स्वर्ग तक ले गई।
गुजरात का विद्वान बलभद्र, जो चारों वेद पढ़ाता था। एक बार उसने ऐसे मृत व्यक्ति के घर भोजन किया जिसके अंतिम संस्कार नहीं हुए थे, और वह धन भी लिया जो उसे लौटा देना चाहिए था।
विद्वान गौतम, जो विदेशियों की सेवा में धनी हुआ। उसका मित्र, एक सत्यवादी तपस्वी, साल भर उसके पास रहकर तप करता रहा, फिर सोना और रत्न उसे सौंपकर काशी गया और वहीं मर गया। गौतम ने अपना धन गाड़ दिया और बरसों मित्र के रत्न बेचकर जीता रहा।
गांधार का एक धनी आदमी जो ऊन बेचता था, सारा जीवन विदेशी संगत में रहा और जिन रीतियों में जन्मा था उन्हें छोड़ बैठा।
कश्मीर का खंडशर्मा, जिसकी पत्नी उसकी एक बात नहीं सुनती थी। उसने अपना धर्म छोड़कर घी, तेल, दही, गुड़, घोड़े और बैल बेचे, और दिन पर दिन जो कमाता वही खर्च करता रहा।
सिंधु के पार अटक के पश्चिम का सिद्धलाल, जो बड़ा चोर था। वह पत्नी, बच्चों और सेवकों को चोरी से पालता था। उसकी पत्नी देवी, निष्ठावान और मीठा बोलने वाली, उसे ऊँचे स्वर्ग तक ले गई।
पंजाब का एक किसान। एक रात खेत में भोजन बना था, और उसके भानजे ने उसका चौथा हिस्सा चुरा लिया। सुबह उसने लड़के को लाठी से मारा, और लड़का मर गया।
पश्चिम के एक बड़े नगर का चतुर और विद्वान आदमी, जिसने रोज़ की प्रार्थना छोड़ दी, दूसरों की बुराई और बेईमानी की, और सोना, रत्न और हाथी जोड़ता रहा। साँप ने उसके प्राण लिए।
सौराष्ट्र का योद्धा, अपने क्षत्रिय धर्म का पक्का और हिरण-पक्षियों का शिकारी। एक दिन जंगल में उसने एक हिरणी को मार डाला जिसके पेट में दो बच्चे थे।
कपड़े छापने वाला समृद्ध बलभद्र, विष्णु का भक्त और ज्ञान का प्रेमी। तीन बेटों में वह सबसे छोटे को ज़्यादा चाहता था। धन पर झगड़ा हुआ तो सुलह कराने आया एक मित्र मारा गया, और फिर भी उसने सब कुछ छोटे को ही दे दिया।
मथुरा का ग्वाला गोपाल, जिसकी देखरेख में हज़ारों पशु थे और जिसकी पत्नी सुंदर थी। एक जाड़े में बारिश आई। एक गाय और उसका बछड़ा, बाहर बिना आसरे और बिना चारे के, ठंड से मर गए।
मध्यदेश का शिकारी मृगारि। वह रोज़ हिरणों और पक्षियों के पीछे जाता था, और बुढ़ापे तक मांस बेचकर परिवार पालता रहा।
गोमती किनारे भले लोगों के नगर में एक पुरोहित का बेटा। उसने जुए, शराब और स्त्रियों के लिए अपने कर्तव्य छोड़ दिए, और पवित्र ग्रंथों का मज़ाक़ उड़ाया।
मथुरा के उत्तर के एक नगर का व्यापारी सुकर्मा, जिसने पत्नी पार्वती के साथ अच्छा धन जोड़ा और फिर सब खो दिया। ग़रीबी में दबे हुए उसने फिर से शुरू करने के लिए एक पुरोहित से पाँच सौ सिक्के उधार लिए, सब खर्च कर दिए और कभी नहीं लौटाए। मथुरा में मृत्यु होने के कारण वह और उसकी पत्नी स्वर्ग गए।
मथुरा का सौम्य सब्ज़ी उगाने वाला सेवादास, विष्णु का भक्त और भले लोगों का प्यारा। जिस पुरोहित के धन से वह व्यापार करता था, वह उसके घर ठहरने आया। उसकी पत्नी ने चुपके से अतिथि के भोजन में ज़हर मिला दिया, और वह मर गया। सेवादास को पता चला तो वह शोक में प्रयाग चला गया और वहीं मरा।
कांपिल्य का धनी और मेहनती विद्वान। उसकी बेटी अपने पुत्र के साथ रहने आई, और कुछ सोना गुम हो गया। सबने लड़के को दोष दिया, और उसने भी। इस चोट ने नाती के प्राण ले लिए। पत्नी के पुण्य ने उसे ऊँचे स्वर्ग तक पहुँचाया।
गांधार का दयाशर्मा, जो चोरी, शराब और भोग में जीता था। उसने पितरों की याद में कुछ नहीं किया, माता-पिता की बुराई की, और बुढ़ापे में उन्हें छोड़ दिया।
गोमती के पास बलभद्रपुर का एक आदमी, जो पुरोहित के घर जन्मा पर हथियार उठा बैठा। उसने बड़ी पत्नी को, जो उसके बेटों की माँ थी, दूसरी के लिए छोड़ दिया। वह शिकार करता था, और एक बार उसने हिरणों और पक्षियों समेत जंगल में आग लगा दी।
उज्जैन का योद्धा, जो व्यापार से जीता था और भैंसों, रथों और हाथियों से धनी हुआ। एक बार पितरों के श्राद्ध में उसकी कुल-पुरोहित से कड़वी बातें हो गईं, और उन्हीं के कारण पुरोहित मर गया।
प्रतिष्ठान का लेखक, शांत और धीर, देवी का उपासक। वह एक महीना अपने व्यापारी मित्र के घर रहा और मित्र की पत्नी से प्रेम करने लगा। वह उसके पीछे उसके घर आ गई, और दोनों पुरुष शत्रु बन गए।
नैमिषारण्य में रहने वाला राजकुमार दामोदर, धनी और धन पर घमंडी। उसने दूसरी स्त्रियों के लिए पत्नी को छोड़ दिया, और रोज़ शिकार करता था, हिरण के बच्चों तक को मारता था।
अग्रपुर का व्यापारी दानदास। एक धनी यात्री उसके घर बहुत बड़ा धन रखकर नेपाल गया और वहीं मर गया। व्यापारी ने सब खर्च कर दिया। बुढ़ापे में एक महामारी उसे, उसकी पत्नी और बेटे को ले गई।
शिकारी सेवक, जिसकी पत्नी कठोर थी, जो बिना दया के पक्षियों और हिरणों को मारता और बुढ़ापे तक रोज़ मांस बेचता रहा। उसने कभी प्यासों को पानी पिलाया था, और उसके लिए धन का वचन है।
श्रीपुर का धनी आदमी, बेटे-पोतों वाला, जो भैंस, बैल, कपड़े और घोड़े बेचता था। उसके गुरु एक महीना ठहरे, सोने और रत्नों की दो पवित्र मूर्तियाँ उसके पास छोड़ीं, और हरिद्वार गए, जहाँ उनकी मृत्यु हो गई। उसने मूर्तियाँ बेचकर धन खर्च कर दिया।
माणिक्यनगर का नमक बनाने वाला। एक धनी मित्र ठहरने आया और उसका आदर से स्वागत हुआ, पर नमक वाले की पत्नी ने चुपके से उसे ज़हर दे दिया। उसने शव नदी में बहा दिया, रत्न रख लिए और उन्हीं पर जीता रहा। वह कभी कुरुक्षेत्र की तीर्थयात्रा पर गया था, और उसके लिए धन का वचन है।
अलर्क के नगर का वीर और धनी योद्धा चंद्रशर्मा। उसने अपने पुरोहित कृष्णदास को भूमि दी, फिर उसी पर झगड़ा किया, दंड माँगा और कठोर बातें कहीं। उसी भूमि के कारण पुरोहित मर गया।
`),
or: L(`
ଜଣେ ପଣ୍ଡିତ, ଯିଏ ନିଜ କର୍ତ୍ତବ୍ୟରୁ ଦୂରେଇ ଯାଇଥିଲେ। ତାଙ୍କ ଧନୀ ବନ୍ଧୁ ଲଗ୍ନଶର୍ମା ପୁଅକୁ ନେଇ ତାଙ୍କ ଘରେ ରହିବାକୁ ଆସିଲେ। ସୁନା ଲୋଭରେ ସେ ଦୁହିଁଙ୍କୁ ମାରିଦେଲେ। ସେହି ସୁନା ସେ ପ୍ରତିଦିନ ଖର୍ଚ୍ଚ କଲେ, କିନ୍ତୁ ତାର ଛଅ ଭାଗରୁ ଭାଗେ ଗଙ୍ଗା-ଯମୁନା ସଙ୍ଗମରେ ଚୁପଚାପ୍ ଦାନ କରିଦେଲେ।
ଅଯୋଧ୍ୟା ପାଖରେ ସରଯୂ କୂଳର ଯୋଦ୍ଧା ଶ୍ୱେତବର୍ମା। ତାଙ୍କ ମାମୁଁ ପୁଅ ଓ ବହୁତ ସୁନା ନେଇ ଆସିଲେ। ଏକ ମାସ ଆଦର ସତ୍କାର ପରେ ସେ ରାତିରେ ଦୁହିଁଙ୍କୁ ମାରିଦେଲେ, ଲୁଚାଇ ଦେଲେ ଓ ସେହି ସୁନାରେ ଚଳିଲେ।
ଅଯୋଧ୍ୟା ପାଖ ନାରାୟଣପୁରର ରାଜକୁମାର ଚୋଳସିଂହ, କର୍ତ୍ତବ୍ୟରେ ଦୃଢ଼ ଓ ପ୍ରଜାଙ୍କ ଯତ୍ନ ନେଉଥିବା ଲୋକ। ଥରେ ଶିକାରରେ ମାଂସକୁ ନେଇ ଝଗଡ଼ା ହେଲା ଓ ସାଙ୍ଗରେ ଥିବା ବନ୍ଧୁଙ୍କ ମୃତ୍ୟୁ ହେଲା। ସେ ଭାରି ମନରେ ଘରକୁ ଫେରିଲେ, ଶ୍ରଦ୍ଧାରେ ଶେଷକୃତ୍ୟ କଲେ, ଓ ବହୁ ବର୍ଷ ପରେ ପତ୍ନୀ ପ୍ରଭାବତୀଙ୍କ ସହ ପ୍ରୟାଗରେ ଦେହ ଛାଡ଼ିଲେ।
ସରଯୂର ଉତ୍ତର କୂଳର ଯୋଦ୍ଧା ଲକ୍ଷ୍ମଣ, ଯିଏ ଲୁଗା ଓ ସୁନାର ବେପାର କରୁଥିଲେ ଓ ଧର୍ମକୁ କମ୍ ଗୁରୁତ୍ୱ ଦେଉଥିଲେ। ସେ ବେପାରର ଭାଗୀଦାରଙ୍କ ଧନ ଚୋରି କଲେ, ଓ ସେ ଲୋକ ଦୁଃଖରେ ମରିଗଲେ।
ନୀଳକଣ୍ଠ, ଯିଏ ପୁରୋହିତ ଜୀବନ ଛାଡ଼ି ଜଣେ ବେପାରୀ ବନ୍ଧୁଙ୍କ ସହ ବେପାର କଲେ। ଜଣେ ନିରାଶ୍ରୟ ବୁଢ଼ୀ ବିଧବା ନିଜ ସଞ୍ଚୟ ତାଙ୍କୁ ବିଶ୍ୱାସ କରି ଦେଲେ। ବହୁତ ଦିନ ବିତିଗଲା, କିନ୍ତୁ ସେ ତାହା କେବେ ଫେରାଇଲେ ନାହିଁ।
ଅଯୋଧ୍ୟା ପାଖ ଜାନକୀନଗରର ଜଣେ ଲୋକ, ଯିଏ ଚୋରି, ମଦ ଓ ଭୋଗରେ ବୁଡ଼ିଥିଲେ, ଅଥଚ ତାଙ୍କ ପତ୍ନୀ ଧାର୍ମିକ ଓ ବିଶ୍ୱସ୍ତ ଥିଲେ। ଜଣେ ଭୋକିଲା ଲୋକ ଦୁଆରେ ମାଗିବାରୁ ସେ କଟୁ କଥା କହିଲେ, ଓ ସେ ଲୋକର ପ୍ରାଣ ଚାଲିଗଲା। ତଥାପି ପତ୍ନୀଙ୍କ ପୁଣ୍ୟ ତାଙ୍କୁ ଉଚ୍ଚ ସ୍ୱର୍ଗକୁ ନେଇଗଲା।
ଶିବପୁରର ଧନୀ ବେପାରୀ, ଯିଏ ଗୁଡ଼, ଶସ୍ୟ ଓ ରସ ବିକୁଥିଲେ। ଥରେ ବାଟରେ ସେ ବଳଦ ଉପରେ ଅତି ବେଶି ବୋଝ ଲଦିଲେ ଓ ତାର କଷ୍ଟ ଲକ୍ଷ୍ୟ ବି କଲେ ନାହିଁ। ସେ ଓ ତାଙ୍କ ପତ୍ନୀ ପବିତ୍ର ସରଯୂ କୂଳରେ ମଲେ, ଓ ସେହି ସ୍ଥାନର ପୁଣ୍ୟରୁ ଦୀର୍ଘ ସ୍ୱର୍ଗ ପାଇଲେ।
ଅଯୋଧ୍ୟାର ଉତ୍ତରରେ ରହୁଥିବା ଲୋକଶର୍ମା, ଯିଏ ନିଜ ବୃତ୍ତି ଛାଡ଼ି ଶିକାରୀ ହେଲେ। ସେ ଛୁଆ ସହ ହରିଣ ଓ ସବୁ ପ୍ରକାର ପକ୍ଷୀ ମାରୁଥିଲେ, ଓ ପତ୍ନୀ ଲୀଳାଙ୍କ ସହ ବୁଢ଼ା ବୟସ ଯାଏ ଏହିପରି ଚଳିଲେ। ଶେଷରେ ସାପ ତାଙ୍କ ପ୍ରାଣ ନେଲା।
ଅଯୋଧ୍ୟାର ଉତ୍ତର-ପୂର୍ବର ଧନୀ ଓ ସୁନ୍ଦର ରାଜକୁମାର ଅହିଶର୍ମା। ସେ ପ୍ରତିଦିନ ଶିକାର କରୁଥିଲେ, ଓ ଥରେ ଗର୍ଭବତୀ ହରିଣୀକୁ ମାରିଦେଲେ। ବୁଢ଼ା ବୟସରେ ବି ତାଙ୍କ ମନ ତରଳିଲା ନାହିଁ, ତଥାପି ପତ୍ନୀ କଳାଙ୍କ ପୁଣ୍ୟ ତାଙ୍କୁ ଉଚ୍ଚ ସ୍ୱର୍ଗକୁ ନେଇଗଲା।
କନୌଜର ଇନ୍ଦ୍ରଶର୍ମା, ଯିଏ ସବୁବେଳେ ବେଦ ଓ ତାର ଛଅ ଅଙ୍ଗ ପାଠ କରୁଥିଲେ। ସେ ଜଣେ ଶାସକଙ୍କ ମୃତ୍ୟୁଭୋଜିରେ ଖାଇଲେ, ସେଠାରେ ଦାନ ମିଳିଥିବା ଖଟ, ହାତୀ ଓ ଅନ୍ୟ ଜିନିଷ ଘରକୁ ଆଣିଲେ, ଓ ବହୁ ଦିନ ସେଥିରେ ଚଳିଲେ।
ବେଦ ପାଠ କରୁଥିବା ଗରିବ ଉଦ୍ୟୋତଶର୍ମା, ଯାହାଙ୍କ ପତ୍ନୀଙ୍କ କଥା କଟୁ ଥିଲା। ସୂର୍ଯ୍ୟ ପରାଗରେ ଗଙ୍ଗାରେ ଠିଆ ହୋଇ ଜଣେ ତେଲ ବେପାରୀ ତାଙ୍କୁ ବହୁତ ସୁନା ଦାନ କଲେ। ସେ ଆରାମରେ ରହିଲେ, ପାଠ ଛାଡ଼ିଦେଲେ, ଓ ସେଥିରୁ କିଛି ଦାନ କଲେ ନାହିଁ। ଗ୍ରନ୍ଥ ଏହା ମଧ୍ୟ କହେ ଯେ ସେ କେବେ ବିନା ମୂଲ୍ୟରେ ବେଦ ପଢ଼ାଇଥିଲେ, ତେଣୁ ବଡ଼ ସମୃଦ୍ଧି ମିଳେ।
ନର୍ମଦା କୂଳ ମାହିଷ୍ମତୀର ଯୋଧଶର୍ମା, ବିଷ୍ଣୁଙ୍କ ଭକ୍ତ, ଯିଏ ବେପାରରେ ଚଳୁଥିଲେ। ସେ ଜଣେ ବେପାରୀଙ୍କଠାରୁ ବହୁତ ସୁନା ଧାର ନେଲେ ଓ ନ ଶୁଝି ମରିଗଲେ। ଗ୍ରନ୍ଥ କହେ, ଏପରି ଋଣଦାତା ନିଜ ଧନ ଆଦାୟ କରିବାକୁ ନିଜ ସନ୍ତାନ ହୋଇ ଫେରନ୍ତି।
ଗଙ୍ଗା ଓ ଯମୁନା ମଝିରେ ରହୁଥିବା ଗୋପ। ସେ ଜଣେ ଚୋର ସହ ମିଶି ଚୋରି କରି ଧନ କମାଉଥିଲେ, ଓ ପତ୍ନୀଙ୍କୁ ଛାଡ଼ି ଅନ୍ୟ ସ୍ତ୍ରୀଙ୍କ ପାଖକୁ ଯାଉଥିଲେ।
ଗଙ୍ଗାର ଉତ୍ତର କୂଳର ଏକ ସୁନ୍ଦର ନଗରର ବାସୁଦେବ, ବେଦର ଜ୍ଞାତା। ତାଙ୍କ ପତ୍ନୀ ଲୀଳାବତୀ ଅନ୍ୟ ପୁରୁଷଙ୍କଠାରୁ ଧନ ଆଣୁଥିଲେ, ଓ ସେ ଚୁପଚାପ୍ ସେଥିରେ ଚଳୁଥିଲେ। ଦୁହେଁ ଗଙ୍ଗାରେ ମଲେ, ଓ ସେଥିପାଇଁ ଦୀର୍ଘ ସ୍ୱର୍ଗ ପାଇଲେ।
ଗୋମତୀର ଉତ୍ତରର ଚାଷୀ ବିଷ୍ଣୁଦାସ, ଶିବଙ୍କ ଭକ୍ତ, ମଧୁରଭାଷୀ ଓ ବାପା-ମାଆଙ୍କ ପ୍ରକୃତ ସେବକ। ସେ ଘରେ ନଥିବା ବେଳେ ତାଙ୍କ ପତ୍ନୀ ଜଣେ ସାଧୁଙ୍କୁ ଅପମାନ ଦେଇ ଦୁଆରୁ ଫେରାଇ ଦେଲେ। ନିଜ ଭକ୍ତିରେ ସେ ଯକ୍ଷଲୋକ ଗଲେ; ପତ୍ନୀଙ୍କ ବାଟ କଷ୍ଟକର ଥିଲା।
ଗଙ୍ଗା ଓ ଯମୁନା ମଝିରେ ରହୁଥିବା କୁଳପୁରୋହିତ ବୁଦ୍ଧିଶର୍ମା, ଯିଏ କର୍ତ୍ତବ୍ୟ ଅବହେଳା କରୁଥିଲେ, ସବୁବେଳେ ଅନ୍ୟଙ୍କ ଘରେ ଖାଉଥିଲେ ଓ ପାଇଥିବା ଦାନ ଜମା କରି ରଖୁଥିଲେ।
ପଣ୍ଡିତ ବେଦଶର୍ମା, ଯିଏ ପ୍ରତିଦିନ ଚାରି ବେଦ ପଢ଼ାଉଥିଲେ ଓ ସୂର୍ଯ୍ୟଙ୍କ ପୂଜା କରୁଥିଲେ। ତାଙ୍କ ବନ୍ଧୁ ଜଣେ କମାର, ନିଜ ସୁନା ତାଙ୍କ ଘରେ ରଖି ମରିଗଲେ। ସେ ତାହା ପରିବାରକୁ ଦେଲେ ନାହିଁ, ଓ ପତ୍ନୀଙ୍କ ସହ ସେଥିରେ ଚଳିଲେ। ଗ୍ରନ୍ଥ କହେ, ସେହି କମାର ତାଙ୍କର ସ୍ନେହୀ ସନ୍ତାନ ହୋଇ ଫେରିଲେ।
କନୌଜ ପାଖ ନନ୍ଦନର ଗରିବ ବୋଧଶର୍ମା। ଜନ୍ମରୁ ମୃତ୍ୟୁ ଯାଏ ସେ ଅନ୍ୟଙ୍କ ଘରେ ଖାଇଲେ ଓ ସେମାନଙ୍କ କାମ କଲେ, ଓ ପିତୃପୁରୁଷଙ୍କ ବାର୍ଷିକ ଶ୍ରାଦ୍ଧ କେବେ କଲେ ନାହିଁ।
ନର୍ମଦାର ଦକ୍ଷିଣ କୂଳର କୁମ୍ଭାର କର୍ମଚନ୍ଦ୍ର, ଯିଏ ପ୍ରତିଦିନ ହାଣ୍ଡି ଗଢ଼ୁଥିଲେ ଓ ସଚ୍ଚୋଟ ପରିଶ୍ରମରେ ଧନୀ ହେଲେ। ବୁଢ଼ା ବୟସରେ ଗରିବ ହୋଇ ସେ ଜଣେ ଝୁଡ଼ି ତିଆରି କରୁଥିବା ଲୋକଙ୍କଠାରୁ ସୁନା ଧାର ନେଲେ ଓ ସବୁ ଖର୍ଚ୍ଚ କଲେ। ଋଣ ନ ଶୁଝି ସେ ନର୍ମଦା କୂଳରେ ମଲେ, କିନ୍ତୁ ପବିତ୍ର ନଦୀ ତାଙ୍କୁ ସ୍ୱର୍ଗ ଦେଲା। ଋଣଦାତା ତାଙ୍କ ସନ୍ତାନ ହୋଇ ଫେରିଲେ।
ଉଜ୍ଜୟିନୀର ଦକ୍ଷିଣର ପଣ୍ଡିତ କିଶୋରଶର୍ମା, ଯିଏ ବହୁତ ଧନ ଜମା କଲେ, ପ୍ରତି ପଇସାରେ କୃପଣ ଥିଲେ ଓ ସେଥିରେ କୌଣସି ଭଲ କାମ କଲେ ନାହିଁ। ସେ ସାନ ଭାଇଙ୍କୁ ଭାଗ ଦେବାକୁ ମନା କଲେ, ଓ ଭାଇ ସେହି ଦୁଃଖରେ ମରିଗଲେ।
ଉଜ୍ଜୟିନୀର କୁବେର, ଲୁଗା ରଙ୍ଗାଳି, ନିଜ କାମରେ ସଚ୍ଚୋଟ। ସେ ବିଶ୍ୱସ୍ତ ପତ୍ନୀ ଲୀଳାଙ୍କୁ ଅନ୍ୟ ସ୍ତ୍ରୀ ପାଇଁ ଛାଡ଼ିଦେଲେ ଓ ସଞ୍ଚୟ ମାଟିରେ ପୋତି ରଖିଲେ, ଯଦିଓ ଗଙ୍ଗା-ଯମୁନା ସଙ୍ଗମରେ ଅଳ୍ପ ଦାନ କରିଥିଲେ। ଲୀଳାଙ୍କ ପୁଣ୍ୟ ତାଙ୍କୁ ଉଚ୍ଚ ସ୍ୱର୍ଗକୁ ନେଇଗଲା।
ଉଜ୍ଜୟିନୀର ଦ୍ୱାର ପାଖର ଜଣେ ବେପାରୀ, ଭାଗ୍ୟବାନ ଓ କର୍ତ୍ତବ୍ୟନିଷ୍ଠ, ଯିଏ ମଧ୍ୟ ବୟସରେ ଗରିବ ହୋଇଗଲେ। ସେ ବେପାର ପାଇଁ ଜଣେ ପୁରୋହିତଙ୍କଠାରୁ ସୁନା ଧାର ନେଲେ, ଓ ସବୁ ଖର୍ଚ୍ଚ ହୋଇଗଲା। ସେ ଓ ତାଙ୍କ ପତ୍ନୀ ନର୍ମଦା କୂଳରେ ମରି ସ୍ୱର୍ଗ ଗଲେ। ଋଣଦାତା ଆଦାୟ ପାଇଁ ସେମାନଙ୍କ ସନ୍ତାନ ହୋଇ ଫେରିଲେ।
ଉଜ୍ଜୟିନୀ ପାଖ ମଙ୍ଗଳର ଜଣେ ଲୋକ, ଯାହାଙ୍କ ଦିନ ଜୁଆ ଓ ମଦରେ କଟୁଥିଲା, ଆଉ ରାତି ଚୋରି ଓ ଅନ୍ୟଙ୍କ ପତ୍ନୀଙ୍କ ସହ। ସେ କେବେ କିଛି ଦାନ କଲେ ନାହିଁ।
ଉଜ୍ଜୟିନୀର ଧନୀ ଚାଷୀ ଓ ବେପାରୀ, ଯିଏ ଛେଳି, ମେଣ୍ଢା, ଘୋଡ଼ା, ରତ୍ନ ଓ ଲୁଗାର କାରବାର କରୁଥିଲେ। ସୂର୍ଯ୍ୟ ପରାଗରେ ସେ ଓ ତାଙ୍କ ପତ୍ନୀ ନର୍ମଦା କୂଳରେ ହଜାରେ ଗାଈ ଦାନ କଲେ। କିନ୍ତୁ ଜଣେ ବଣିଆଙ୍କ ଧନ ସେ ରଖିନେଲେ ଓ କେବେ ଶୁଝିଲେ ନାହିଁ।
ଉଜ୍ଜୟିନୀ ପାଖ ବସନ୍ତପୁରର କୃପଣ ଗୋପାଳ ନନ୍ଦନ। ତାଙ୍କ ପୁରୁଣା ବନ୍ଧୁ ଜଣେ ପଣ୍ଡିତ ତାଙ୍କ ସହ ରହିବାକୁ ଆସିଲେ, ଓ ସେ ବନ୍ଧୁଙ୍କ ସୁନା ନେଇଗଲେ। ବନ୍ଧୁ କାଶୀ ଯାଇ ଦୁଃଖରେ ମରିଗଲେ। କିନ୍ତୁ ସେ କେବେ ଶହେ ଗାଈ ଦାନ କରିଥିଲେ, ଓ ସେଥିପାଇଁ ଗ୍ରନ୍ଥ ଜମି ଓ ଧନର କଥା କହେ।
ଉଜ୍ଜୟିନୀ ପାଖର ବଣିଆ ଦାମୋଦର, ବିଷ୍ଣୁଙ୍କ ଶାନ୍ତ ଭକ୍ତ, ଯିଏ ଭଲ ଲୋକଙ୍କ ସେବା କରୁଥିଲେ। ସେ ଜଣେ ଗୋପାଳୁଣୀ ଓ ତାଙ୍କ ଦୁଇ ପୁଅଙ୍କୁ ଆଶ୍ରୟ ଦେଲେ। ଜ୍ୱରରେ ତିନିହେଁ ମରିଯିବାରୁ ସେ ସେମାନଙ୍କ ସୁନା ଓ ଗାଈ ରଖିନେଲେ, ଓ ତାଙ୍କ ପରିବାର ସେଥିରେ ଚଳିଲା।
ଉଜ୍ଜୟିନୀର ବାରିକ ଦର୍ଦୁର, ଯିଏ ଚାଷ କରିବାକୁ ଲାଗିଲେ। ବହୁତ ସୁନା ନେଇ ଜଣେ ବେପାରୀ ତାଙ୍କ ପାଖକୁ ଆସିଲେ, ଓ ସେ ଅଧରାତିରେ ତାଙ୍କୁ ମାରି ପଳାଇଲେ। ପରେ ସେ ଓ ତାଙ୍କ ପତ୍ନୀ ପୂରା ମାଘ ମାସ ପ୍ରତି ସକାଳେ ପ୍ରୟାଗରେ ସ୍ନାନ କଲେ ଓ ଗୋଟିଏ ଗାଈ ଓ ଗୋଟିଏ ଷଣ୍ଢ ଦାନ କଲେ।
ଉଜ୍ଜୟିନୀର ପଶ୍ଚିମର ଧନୀ କେଉଟ ମନୋହର। ସେ କ୍ୱଚିତ୍ ଦାନ କରୁଥିଲେ, କିନ୍ତୁ ଥରେ ଚନ୍ଦ୍ର ଗ୍ରହଣରେ ସେ ଓ ତାଙ୍କ ବିଶ୍ୱସ୍ତ ପତ୍ନୀ ଜଣେ ପଣ୍ଡିତଙ୍କୁ ଗୋଟିଏ ଷଣ୍ଢ ଓ ଶହେ ସୁନା ମୁଦ୍ରା ଦେଲେ।
ଧନୀ ଓ କର୍ତ୍ତବ୍ୟନିଷ୍ଠ ପଶୁପାଳକ ହଂସକେତୁ, ଯିଏ ଗାଈ ଓ ଘିଅ ବିକୁଥିଲେ। ଜଣେ ଧନୀ ବେପାରୀ ବହୁ ବର୍ଷ ଧରି ତାଙ୍କ ପ୍ରିୟ ବନ୍ଧୁ ଥିଲେ। ଦିନେ ରାତିରେ ରତ୍ନ ଲୋଭରେ ସେ ଶୋଇଥିବା ବନ୍ଧୁଙ୍କୁ ମାରିଦେଲେ ଓ ଧନ ପୋତି ରଖିଲେ।
କାଶୀର ପଶ୍ଚିମରେ ଦୁଇ ପତ୍ନୀଙ୍କ ସହ ରହୁଥିବା କାରିଗର ହେମଦାସ, ଯିଏ ପ୍ରତିଦିନ ନିଜ କାମ କରୁଥିଲେ। କାଠ ପାଇଁ ସେ ଗଛ କାଟି ଚାଲିଲେ, ପବିତ୍ର ଅଶ୍ୱତ୍ଥ ବି ଛାଡ଼ିଲେ ନାହିଁ।
ସମୃଦ୍ଧ କମାର ହେମକାର, ଯିଏ ବିଷ୍ଣୁଙ୍କ ସବୁ ବ୍ରତ ରଖୁଥିଲେ କିନ୍ତୁ ଧନ ମୋହ ଛାଡ଼ିପାରୁନଥିଲେ। ବାଛୁରୀ ବେଳରୁ ପାଳିଥିବା ଗାଈଟି ଗଭୀର କାଦୁଅରେ ପଶିଗଲା। ସେ ଶୁଣିଲେ କିନ୍ତୁ ଗଲେ ନାହିଁ, ଓ ରାତିରେ ସେ ମରିଗଲା। ପତ୍ନୀ ପ୍ରଭାଙ୍କ ପୁଣ୍ୟ ଦୁହିଁଙ୍କୁ ଉଚ୍ଚ ସ୍ୱର୍ଗକୁ ନେଇଗଲା।
ଅଯୋଧ୍ୟାର ପୂର୍ବରେ ପରିବା ବିକୁଥିବା ବୈଦମ୍ବର, ପ୍ରକୃତରେ ଭଲ ଲୋକ, ବିଷ୍ଣୁ ଓ ଗୁରୁଙ୍କ ଭକ୍ତ। ସେ ଗୋଟିଏ ଧଳା ବିଲେଇ ପାଳିଥିଲେ, ଓ ତା ପେଟରେ ଛୁଆ ଥିବା ବେଳେ ତାକୁ ମାରିଦେଲେ। ନିଜ ଭକ୍ତିରୁ, ଓ ତମସା ନଦୀର ତୀର୍ଥରେ ମୃତ୍ୟୁରୁ, ସେ ସ୍ୱର୍ଗ ପାଇଲେ।
କାଶୀର ପଶ୍ଚିମର ଲୁଣ କାରିଗର ଦିଣ୍ଡିଭ, ଯିଏ ବହୁତ ସଞ୍ଚୁଥିଲେ ଓ କେବେ ଦେଉନଥିଲେ। ଦିନେ ସେ ପୁରୋହିତମାନଙ୍କୁ ଖୁଆଇଲେ ଓ ଜଣଙ୍କୁ ସୁନ୍ଦର ଗାଈଟିଏ ଦେଲେ। ଆଉ ଜଣେ ଈର୍ଷାରେ ତାଙ୍କ ସହ ଝଗଡ଼ା କଲେ। ସେ ରାଗରେ ଉତ୍ତର ଦେଲେ, ଓ ସେହି କାରଣରୁ ସେ ଲୋକ ମରିଗଲେ।
ଗାଈଗୋରୁ ବେପାରୀ ଦୁର୍ଲଭ, ଯାହାଙ୍କର ବଡ଼ ବଡ଼ ଗୋଠ ଥିଲା। ଭୟଙ୍କର ଝଡ଼ ଆସିବା ବେଳେ ତାଙ୍କ ଗାଈମାନେ ଜଙ୍ଗଲରେ ବିନା ଆଶ୍ରୟରେ ଠିଆ ହୋଇଥିଲେ; ସେ କିଛି କଲେ ନାହିଁ, ଓ ବହୁତ ମରିଗଲେ। କିନ୍ତୁ ସେ ପ୍ରତି ପର୍ବରେ ଦାନ କରିଥିଲେ, ଓ ସେଥିପାଇଁ ଗ୍ରନ୍ଥ ଧନର କଥା କହେ।
ଗଙ୍ଗାର ଉତ୍ତର କୂଳର ବୁଦ୍ଧିମାନ ଓ ଶାନ୍ତ ମାଳୀ ଦେଲଚନ୍ଦ୍ର। ଜଣେ ବେପାରୀ ବନ୍ଧୁ ତାଙ୍କ ପାଖରେ ବହୁତ ସୁନା ରଖିଲେ, ଓ ମାଘରେ ଦୁହେଁ ପ୍ରୟାଗରେ ଏକାଠି ସ୍ନାନ କଲେ। ବନ୍ଧୁ କାଶୀ ଯାଇ ସେଠାରେ ମରିଗଲେ, ଓ ସେ ସୁନା ରଖିନେଇ ସେଥିରେ ଚଳିଲେ।
ଅଯୋଧ୍ୟାର ପଶ୍ଚିମର ଧନୀ କେଉଟ ଦଳ, ଯାହାଙ୍କର କୌଣସି ଜୀବ ପ୍ରତି ଦୟା ନଥିଲା, କଇଁଛ ପ୍ରତି ସବୁଠାରୁ କମ୍।
ଶାନ୍ତ ଓ ସଚ୍ଚୋଟ ବେପାରୀ ମଙ୍ଗଳ, ବିଷ୍ଣୁଙ୍କ ଭକ୍ତ। ସେ ନିଜ ପୁରୋହିତ ବନ୍ଧୁଙ୍କୁ ବହୁତ ସୁନା ଦାନ କଲେ। ବନ୍ଧୁ ତାହା ତାଙ୍କ ଘରେ ରଖି କାଶୀ ତୀର୍ଥଯାତ୍ରାରେ ଗଲେ ଓ ସେଠାରେ ମରିଗଲେ। ବହୁ ବର୍ଷ ପରେ ଗରିବ ହୋଇ ସେ ସେହି ଦାନ କରିସାରିଥିବା ସୁନା ଖର୍ଚ୍ଚ କଲେ।
ଅଯୋଧ୍ୟା ପାଖ ନନ୍ଦିଗ୍ରାମର ମିତ୍ରଶର୍ମା, ଯିଏ ପ୍ରତିଦିନ ମଦ, ଜୁଆ ଓ ସ୍ତ୍ରୀଙ୍କ ପଛରେ କଟାଉଥିଲେ। ନନ୍ଦିଗ୍ରାମର ପବିତ୍ରତା ଯୋଗୁଁ ହିଁ ଗ୍ରନ୍ଥ ତଥାପି ତାଙ୍କୁ ଧନର କଥା କହେ।
ଅଯୋଧ୍ୟା ପାଖର କୁମ୍ଭାର, ସବୁବେଳେ ମାଟି କାମରେ ବ୍ୟସ୍ତ। ଜଣେ ପଣ୍ଡିତ ତାଙ୍କ ବନ୍ଧୁ ଥିଲେ, ଓ ବହୁ ବର୍ଷ ଧରି ସେହି ବନ୍ଧୁଙ୍କ ପତ୍ନୀଙ୍କ ସହ ତାଙ୍କର ଗୁପ୍ତ ସମ୍ପର୍କ ରହିଲା। ନିଜ ପତ୍ନୀଙ୍କ ନିଷ୍ଠା ହିଁ ତାଙ୍କୁ କଷ୍ଟରୁ ବାହାର କଲା।
କାଞ୍ଚୀର ବେପାରୀ ମକରନ୍ଦ, ଯିଏ ଘୋଡ଼ା, ହାତୀ ଓ ପକ୍ଷୀ ବିକୁଥିଲେ। ସେ ଦେବତା କି ପିତୃପୁରୁଷ କାହାକୁ ମାନୁନଥିଲେ, ଓ ବାପା-ମାଆ ମରିବା ପରେ କୃପଣତା ଯୋଗୁଁ ଶେଷକୃତ୍ୟ ବି କଲେ ନାହିଁ।
ସୌରାଷ୍ଟ୍ରର ଯୋଦ୍ଧା ମୋହନ, ଯିଏ ବେପାରରେ ଚଳୁଥିଲେ ଓ ବହୁତ ବଳଦ ରଖିଥିଲେ। ଦିନେ ରାତିରେ ଯୁଆଳିରେ ବନ୍ଧା ଦୁଇଟି ବଳଦ କୂଅରେ ପଡ଼ିଗଲେ। ଧନ ଗର୍ବରେ ସେ ସେମାନଙ୍କ ପାଖକୁ ଗଲେ ନାହିଁ କି ଅନୁତାପ କଲେ ନାହିଁ।
କର୍ଣ୍ଣାଟକର କାଠୁରିଆ, ଯିଏ ଦିନ ପରେ ଦିନ ସବୁ ପ୍ରକାର ଗଛ କାଟୁଥିଲେ। ସେ ନିଜ ଗୋତ୍ରର ଜଣେ ଝିଅ ସହ ମଧ୍ୟ ସମ୍ପର୍କ ରଖିଲେ।
ସିଂହଳ ଦ୍ୱୀପର ଲେଖକ ଟୀକାରାମ, ବିଷ୍ଣୁଙ୍କ ଭକ୍ତ, ଯାହାଙ୍କ ପତ୍ନୀ ଅତିଥିଙ୍କୁ ସ୍ୱାଗତ କରୁଥିଲେ ଓ ପବିତ୍ର ମାସରେ ଦୀପ ଜଳାଉଥିଲେ। ଜଣେ ବଣିଆ ତୀର୍ଥଯାତ୍ରାରେ ଆସିଲେ। ସେ ତାଙ୍କ ଝିଅଙ୍କୁ ବିବାହ କଲେ, ସବୁ ସୁନା ନେଇଗଲେ ଓ ନିଜ ପତ୍ନୀ-ପିଲାଙ୍କୁ ଛାଡ଼ିଦେଲେ। ବଣିଆ ସେହି କ୍ଷତିରେ ମରିଗଲେ।
ନର୍ମଦାର ଦକ୍ଷିଣ କୂଳର ଶିକ୍ଷକ, ଯିଏ ପ୍ରତିଦିନ ପିଲାମାନଙ୍କୁ ବେଦ ପଢ଼ାଉଥିଲେ। ତାଙ୍କର ଦୁଇ ପତ୍ନୀ ଥିଲେ, ଓ ସାନଙ୍କୁ ଭଲ ପାଇ ସେ ବଡ଼ଙ୍କୁ ଦୂରେଇ ଦେଲେ। ତଥାପି ଜଣେ ପତ୍ନୀଙ୍କ ନିଷ୍ଠା ତାଙ୍କୁ ଉଚ୍ଚ ସ୍ୱର୍ଗକୁ ନେଇଗଲା।
ଅଯୋଧ୍ୟାର ବେପାରୀ, ଶାନ୍ତ, କର୍ତ୍ତବ୍ୟନିଷ୍ଠ ଓ ବିଷ୍ଣୁଙ୍କ ଭକ୍ତ। ଜଣେ ପଣ୍ଡିତ ବନ୍ଧୁ ତାଙ୍କ ପାଖରେ ସୁନା ରଖି କାଶୀ ତୀର୍ଥଯାତ୍ରାରେ ଗଲେ ଓ ସେଠାରେ ମରିଗଲେ, ଓ ବେପାରୀ ଧୀରେ ଧୀରେ ତାହା ଖର୍ଚ୍ଚ କଲେ। ସେ ଓ ତାଙ୍କ ପତ୍ନୀ ଅଯୋଧ୍ୟାର ପବିତ୍ର ଭୂମିରେ ମରି ଅତି ଦୀର୍ଘ ସ୍ୱର୍ଗ ପାଇଲେ।
ପୁରୁଷୋତ୍ତମପୁରର ବଣିଆ, ନିଜ କଳାରେ ନିପୁଣ। ଜଣେ ଧନୀ ବନ୍ଧୁ ହାର ଗଢ଼ିବାକୁ ତାଙ୍କୁ ସୁନା ଦେଲେ। ହାର କେବେ ମିଳିଲା ନାହିଁ; ବନ୍ଧୁ ମରିଗଲେ, ଓ ବଣିଆଙ୍କ ପରିବାର ସେହି ସୁନାରେ ଚଳିଲା।
ପଟ୍ଟନର ଅତି ଧନୀ ତେଲୀ, ଯାହାଙ୍କର ଦୁଇ ପତ୍ନୀ ଥିଲେ ଓ ଯିଏ ବଡ଼ଙ୍କୁ ବିଷ ଦେଇଦେଲେ। ପରେ ଗଙ୍ଗାରେ ମୃତ୍ୟୁ ହେବାରୁ ହିଁ ଗ୍ରନ୍ଥ ତଥାପି ଧନ ଓ ବୁଦ୍ଧିର କଥା କହେ।
ଗୟାର ଜଣେ ଲୋକ, ଯିଏ ପାଠ ଛାଡ଼ି ମଦ, ଚୋରି ଓ ଖରାପ ସଙ୍ଗ ଧରିଲେ, ଓ ତଥାପି ପବିତ୍ର ଦାନ ନେଉଥିଲେ। ବିଲେଇ ରୂପରେ ସେ ପବିତ୍ର ଫଲ୍‌ଗୁ ନଦୀରେ ମଲେ, ଓ ସେଥିରୁ ପୁଣି ମଣିଷ ଜନ୍ମ ପାଇଲେ।
ଭୋଜକଟର ବଣିଆ। ଜଣେ ଧନୀ ବେପାରୀ ତାଙ୍କ ଘରେ ରହିବାକୁ ଆସିଲେ ଓ ଦୁହେଁ ଘନିଷ୍ଠ ବନ୍ଧୁ ହେଲେ। ସେ ବେପାର ପାଇଁ ବନ୍ଧୁଙ୍କ ସୁନା ନେଲେ, ଆଉ ତାଙ୍କ ପତ୍ନୀ ବନ୍ଧୁଙ୍କ ଆଡ଼େ ଢଳିଲେ। ଦୁଇ ପୁରୁଷ ଏକା କଷ୍ଟର ବାଟରେ ଗଲେ।
ବଙ୍ଗର ଧନୀ ଓ ଭାଗ୍ୟବାନ ବାରିକ ଖଙ୍ଗ, ଯିଏ ଦେବତାଙ୍କ ପୂଜା କରୁଥିଲେ। ତାଙ୍କ ଦୁଇ ପୁଅଙ୍କ ମଧ୍ୟରୁ ଜଣେ ଜୁଆଡ଼ି ଓ ଜଣେ ଚୋର ଥିଲେ। ସେ ନିଜେ ପୁଅର ପତ୍ନୀଙ୍କ ସହ ଗୁପ୍ତ ସମ୍ପର୍କରେ ପଡ଼ିଲେ। ନିଜ ପତ୍ନୀ ଲୀଳାଙ୍କ ପୁଣ୍ୟ ତାଙ୍କୁ ଉଚ୍ଚ ସ୍ୱର୍ଗକୁ ନେଇଗଲା।
କୌଶିକୀ ନଦୀର ଦକ୍ଷିଣର କାରିଗର ଓ ଚାଷୀ, ବିଷ୍ଣୁଙ୍କ ଭକ୍ତ, କିନ୍ତୁ ଧନ ବିଷୟରେ ଏତେ ସାବଧାନ ଯେ କୌଣସି ଭଲ କାମ କଲେ ନାହିଁ। ଦିନେ ରାତିରେ ଖେତରେ ବାଘ ତାଙ୍କୁ ମାରିଦେଲା।
ହସ୍ତିନାପୁରର ଧନୀ ଲେଖକ କେବଳ, ଯିଏ ମଦ ଓ ସାଧୁଙ୍କୁ ଉପହାସ କରିବାକୁ ଭଲ ପାଉଥିଲେ। ଗଙ୍ଗାଜଳ ନେଇ ଯାଉଥିବା ଜଣେ ଯାତ୍ରୀ ତାଙ୍କୁ ଖାଇବାକୁ ମାଗିଲେ ଓ କେବଳ ଗାଳି ପାଇଲେ। ସନ୍ଧ୍ୟା ସୁଦ୍ଧା ସେହି କାରଣରୁ ସେ ଯାତ୍ରୀ ମରିଗଲେ। ପତ୍ନୀ କମଳାଙ୍କ ପୁଣ୍ୟ ତାଙ୍କୁ ଉଚ୍ଚ ସ୍ୱର୍ଗକୁ ନେଇଗଲା।
ଗୟାର ଯୋଦ୍ଧା, ଧନୀ, କୃପଣ ଓ ଅସାଧୁ, ଯିଏ ପ୍ରତିବର୍ଷ ଗୋଟିଏ ମଇଁଷି ଛୁଆ ମରାଉଥିଲେ। ସାପ କାମୁଡ଼ାରେ ତାଙ୍କ ଜୀବନ ଶେଷ ହେଲା।
ସରଯୂ କୂଳ କାଳିକାପୁରର ଜଣେ ଲୋକ, ଯିଏ ମଦ ବିନା ଶୋଇପାରୁନଥିଲେ ଓ ଅନ୍ୟ ସ୍ତ୍ରୀଙ୍କ ପଛରେ ଗୋଡ଼ାଉଥିଲେ। ତାଙ୍କ ପତ୍ନୀ ସୁମନା ପ୍ରତିଦିନ ତାଙ୍କ ସେବା କଲେ। ବାଘ ତାଙ୍କୁ ମାରିଲା, ଓ ପତ୍ନୀଙ୍କ ପୁଣ୍ୟ ତାଙ୍କୁ ଉଚ୍ଚ ସ୍ୱର୍ଗକୁ ନେଇଗଲା।
ଅଯୋଧ୍ୟାର ଦକ୍ଷିଣର ପରିଶ୍ରମୀ ଓ ସୁନ୍ଦର ବେପାରୀ ରତିଦାସ, ଯିଏ ମଇଁଷି ଓ ଛେଳି ବିକୁଥିଲେ, ଅନେକ ବଧ ପାଇଁ। ପିଲାଦିନର ବନ୍ଧୁ ଜଣେ ଗୋପାଳ ତାଙ୍କ ଘରେ ରହି ସେଠାରେ ମଲେ, ଓ ସେ ଛାଡ଼ିଯାଇଥିବା ସୁନା ସେ ଖର୍ଚ୍ଚ କଲେ। ସେ ଗଙ୍ଗାରେ ମରି ସ୍ୱର୍ଗ ଗଲେ।
ପ୍ରତିଷ୍ଠାନର ଜଣେ ଲୋକ, ଯିଏ ମଦ ଓ ଜୁଆ ପାଇଁ ପାଠ ଛାଡ଼ିଦେଲେ। ସେ ଓ ତାଙ୍କ ପତ୍ନୀ ଦୁହେଁ ଏକ ତୀର୍ଥରେ ଗଙ୍ଗାରେ ମଲେ, ଓ କେବଳ ସେଥିପାଇଁ ଗ୍ରନ୍ଥ ତାଙ୍କୁ ଦୀର୍ଘ ସ୍ୱର୍ଗ ଦିଏ।
କନୌଜର ନ୍ୟାୟବାନ ଓ ଦୟାଳୁ ରାଜା ରୁଦ୍ରଧର୍ମ, ଯିଏ ପ୍ରଜାଙ୍କ ଯତ୍ନ ନେଉଥିଲେ। ଜଣେ ଡରିଥିବା ଲୋକ ପତ୍ନୀଙ୍କ ସହ ତାଙ୍କ ଶରଣକୁ ଆସିଲେ। ରାଜାଙ୍କ ପୁଅ ସେହି ସ୍ତ୍ରୀଙ୍କ ସହ ସମ୍ପର୍କ ରଖିଲେ, ଓ ପୁଅ ସ୍ନେହରେ ବନ୍ଧା ରାଜା ତାଙ୍କୁ ରକ୍ଷା କଲେ।
ଗଙ୍ଗାର ଦକ୍ଷିଣର ଧନେଶ୍ୱର, ଯିଏ ଗାଈଗୋରୁ, ସୁନା ଓ ହାତୀର ବେପାର କରୁଥିଲେ। ସେ ଅପାର ଧନ ଜମା କଲେ, କିଛି ଦାନ କଲେ ନାହିଁ, ଓ ଅନ୍ୟଙ୍କ ପତ୍ନୀ ପାଇଁ ନିଜ ପତ୍ନୀଙ୍କୁ ଛାଡ଼ିଦେଲେ।
କୁରୁକ୍ଷେତ୍ରର ପଶୁପାଳକ ଓ ଚାଷୀ, ଯାହାଙ୍କର ବଡ଼ ଗୋଠ ଥିଲା ଓ ଯିଏ ପତ୍ନୀଙ୍କ ପ୍ରତିଦିନର ଗାଳି ସହୁଥିଲେ। ସେ କେବେ କାହାକୁ କିଛି ଦେଲେ ନାହିଁ, କେବଳ ଥରେ: ପୂର୍ଣ୍ଣିମା ଦିନ ସେହି ତୀର୍ଥରେ ସେ ଖୋଲା ହାତରେ ଦାନ କଲେ।
ହସ୍ତିନାପୁରର ବିଷ୍ଣୁଦାସ, ବୁଦ୍ଧିମାନ ଓ ସଚ୍ଚୋଟ, ଯିଏ ସତ୍ କାମରେ ଚଳୁଥିଲେ। ତାଙ୍କ ଦୁଇ ପୁଅ ମଦ ଓ ଜୁଆରେ ପଡ଼ିଗଲେ, ଓ ସେ ସେମାନଙ୍କୁ ଅଟକାଇ ପାରିଲେ ନାହିଁ। ସେ ପ୍ରୟାଗ ଗଲେ, ମାସେ ରହିଲେ ଓ ସେଠାରେ ମରି ସ୍ୱର୍ଗ ଗଲେ।
କାମ୍ପିଲ୍ୟର ଯୋଦ୍ଧା ତିଳବର୍ମା, ଯିଏ ନିଜ ବୃତ୍ତି ଛାଡ଼ି ବେପାର କଲେ। ଲୋଭରେ ସେ ବହୁତ ଧନ ଜମା କଲେ ଓ ଥରେ ବି ଧର୍ମ ଆଡ଼େ ମନ ଦେଲେ ନାହିଁ। ନିଜ ପରିବାର ତାଙ୍କ ପ୍ରତି କଠୋର ହେଲା, ଓ ସାପ ତାଙ୍କ ପ୍ରାଣ ନେଲା।
କାଞ୍ଚୀର ଶାନ୍ତ ଓ ବିଦ୍ୱାନ ବିଷ୍ଣୁଭକ୍ତ, ଯିଏ ଦେହରେ ଭଗବାନଙ୍କ ଚିହ୍ନ ଧାରଣ କରୁଥିଲେ। କିନ୍ତୁ ସେ ଅନ୍ୟ ମାର୍ଗର ଉପାସକଙ୍କୁ ହୀନ ମନେ କରୁଥିଲେ, ସେମାନଙ୍କୁ ପଢ଼ାଉନଥିଲେ କି ଛୁଉଁନଥିଲେ, ଓ ଶିବଙ୍କୁ ଭଲ ପାଉଥିବା ଲୋକଙ୍କୁ ନମସ୍କାର ବି କରୁନଥିଲେ।
ବିଦର୍ଭର ଶାସକ ତେଜଶର୍ମା, ଯିଏ ପଣ୍ଡିତମାନଙ୍କ ଜୀବିକା ଛଡ଼ାଇ ନେଲେ ଓ ବେଦକୁ ଉପହାସ କଲେ। ଲୋକେ ତାଙ୍କୁ ଏତେ ଡରୁଥିଲେ ଯେ ଗାଁ ଛାଡ଼ି ପଳାଇଲେ।
ମାୟାପୁରୀର ବୀର ଓ ସ୍ୱାଭିମାନୀ ଯୋଦ୍ଧା, ଯିଏ ପତ୍ନୀଙ୍କ ସହ ଦେବତା ଓ ପ୍ରତି ଅତିଥିଙ୍କୁ ଆଦର କରୁଥିଲେ। ଜଣେ ବଣିଆ ବନ୍ଧୁ ତାଙ୍କ ପାଖରେ ସୁନା ରଖି ସାପ କାମୁଡ଼ାରେ ମରିଗଲେ, ଓ ତାଙ୍କର କେହି ଉତ୍ତରାଧିକାରୀ ନଥିଲେ। ସେ ସବୁ ଖର୍ଚ୍ଚ କଲେ ଓ ବନ୍ଧୁଙ୍କ ନାଁରେ କିଛି ଦାନ କଲେ ନାହିଁ।
ମାୟାପୁରୀ ପାଖର ବେପାରୀ, ନିଜ ଧନରେ ଗର୍ବୀ, ଯିଏ ପ୍ରତିଦିନ କିଣାବିକା କରୁଥିଲେ, ବଧ ପାଇଁ ଛେଳି ବିକୁଥିଲେ, ଓ କେବେ କିଛି ଦାନ କରୁନଥିଲେ।
ମଗଧର ବଢ଼େଇ, ସମୃଦ୍ଧ ଓ ଭଲ ଲୋକ, ପୁଅ-ନାତିଙ୍କ ମେଳରେ। ମଧ୍ୟ ବୟସରେ ସେ ଗରିବ ହୋଇଗଲେ, ଜଣେ ତପସ୍ୱୀଙ୍କଠାରୁ ସୁନା ଧାର ନେଲେ ଓ କେବେ ଶୁଝିଲେ ନାହିଁ। ଜୀବନ ଶେଷର ଏକ ଦାନ, ଓ ଗୟାରେ ପୁଅ କରିଥିବା କୃତ୍ୟ, ତାଙ୍କୁ ଯକ୍ଷଲୋକକୁ ନେଇଗଲା। ତପସ୍ୱୀ ତାଙ୍କ ସନ୍ତାନ ହୋଇ ଫେରିଲେ।
ସୌରାଷ୍ଟ୍ରରେ ହାତୀ, ଘୋଡ଼ା ଓ ରଥ ବିକୁଥିବା ବେପାରୀ। ଜଣେ ରାଜାଙ୍କ ମୃତ୍ୟୁ ପରର ଅରାଜକତାରେ ସେ ଗାଁମାନଙ୍କରେ ନିଆଁ ଲଗାଇଲେ, ଓ ବହୁତ ଲୋକ ଓ ଗାଈଗୋରୁ ନିଆଁରେ ମରିଗଲେ।
ସୌରାଷ୍ଟ୍ରର ରାଜକବି, ଭାଗ୍ୟବାନ ଓ କର୍ତ୍ତବ୍ୟନିଷ୍ଠ, ଯାହାଙ୍କ ପତ୍ନୀ ସୁନ୍ଦରୀ ଓ ବିଶ୍ୱସ୍ତ ଥିଲେ। ଜଣେ ଯୁବ ବିଦ୍ୟାର୍ଥୀ ଅତିଥି ହୋଇ ଦୁଆରକୁ ଆସିଲେ ଓ ସେ ତାଙ୍କୁ ଖାଇବାକୁ ଦେଇପାରିଲେ ନାହିଁ; ବିଦ୍ୟାର୍ଥୀ ରାତିସାରା ଉପବାସ ରହି ସକାଳେ ରାଗରେ ଚାଲିଗଲେ। ପରେ ଘରେ ଗୋଟିଏ ବିଲେଇର ପାଞ୍ଚଟି ଛୁଆ ହେଲେ, ଓ ସେ ସେମାନଙ୍କୁ ମାରିଦେଲେ। ପତ୍ନୀଙ୍କ ପୁଣ୍ୟ ଦୁହିଁଙ୍କୁ ଉଚ୍ଚ ସ୍ୱର୍ଗକୁ ନେଇଗଲା।
ମହାରାଷ୍ଟ୍ରରେ ବେଦ ପାଠ କରୁଥିବା ଜଣେ ଲୋକ। ପୋଖରୀ ଖୋଳିବା ବେଳେ ସେ ପୋତା ଧନ ପାଇଲେ, ଓ ତାକୁ ନେଇ ଭାଇଙ୍କ ସହ ଝଗଡ଼ା ହେଲା। ସେ ଭାଗ ଦେଲେ ନାହିଁ, ଓ ସେହି କାରଣରୁ ଭାଇ ମରିଗଲେ।
ପଟ୍ଟନର ଧନୀ ଓ କର୍ତ୍ତବ୍ୟନିଷ୍ଠ କମାର ଗୋବର୍ଦ୍ଧନ। ସେ ବଡ଼ ପୁଅକୁ ଖାଲି ହାତରେ ଘରୁ ବାହାର କରିଦେଲେ, ତାପରେ ଜଣେ ଗୋପାଳଙ୍କ ଝିଅ ପାଇଁ ନିଜ ପତ୍ନୀଙ୍କୁ ଛାଡ଼ିଦେଲେ। ସେ କେବେ କାର୍ତ୍ତିକ ପୂର୍ଣ୍ଣିମାରେ ବଡ଼ ଦାନ କରିଥିଲେ, ଓ ସେଥିପାଇଁ ଗ୍ରନ୍ଥ ଧନର କଥା କହେ।
ବିଜାପୁରର ପାନ ବିକାଳି, ଯିଏ ମଦ ପିଉଥିଲେ ଓ ଧନ ବଢ଼ିବା ସହ ଗର୍ବୀ ହେଲେ। ସେ ବଡ଼ ପୁଅର ପତ୍ନୀଙ୍କୁ ଚାହିଁଲେ, ଓ ତାଙ୍କ ପାଇଁ ପୁଅକୁ ମାରିଦେଲେ। କେବେ କରିଥିବା ଉଦାର ଦାନ ଯୋଗୁଁ ହିଁ ତଥାପି ଧନ ମିଳେ।
ପ୍ରୟାଗର ପଶ୍ଚିମରେ ରହୁଥିବା ପାଟବୁଣାକାର ଲକ୍ଷ୍ମଣ। ଗୋଟିଏ ଘରଚଟିଆ ତାଙ୍କ ଘରେ ବସା କରିଥିଲା ଓ ପ୍ରତି ମଧ୍ୟାହ୍ନରେ ଛୁଆଙ୍କ ପାଇଁ ଫଳ ଆଣୁଥିଲା। ଦିନେ ଖାଇବା ବେଳେ ସେମାନଙ୍କ ମଳ ପଡ଼ିଲା, ଓ ରାଗରେ ସେ ବସା ଓ ଛୁଆମାନଙ୍କୁ ନଷ୍ଟ କଲେ। ସେ ଓ ତାଙ୍କ ପତ୍ନୀ ଗଙ୍ଗାରେ ମରି ସ୍ୱର୍ଗ ଗଲେ।
ଅଯୋଧ୍ୟାର ଲେଖକ ରାମଦାସ, ବିଷ୍ଣୁଙ୍କ ଭକ୍ତ, ଯାହାଙ୍କ ବିବାହିତ ଜୀବନ ସୁଖୀ ଥିଲା। ଜଣେ ପଣ୍ଡିତ ବନ୍ଧୁ ବର୍ଷାର ଚାରି ମାସ ରହିଲେ, ସୁନା ସେଠାରେ ଛାଡ଼ି କାଶୀ ଗଲେ ଓ ମରିଗଲେ। ବହୁ ବର୍ଷ ପରେ ଗରିବୀରେ ସେ ତାହା ଖର୍ଚ୍ଚ କଲେ। ସେ ଓ ତାଙ୍କ ପତ୍ନୀ ଅଯୋଧ୍ୟାରେ ମରି ବ୍ରହ୍ମଲୋକରେ ପହଞ୍ଚିଲେ।
ଅଯୋଧ୍ୟାର ପଶ୍ଚିମର ବୁଦ୍ଧିମାନ ଓ ଧନୀ ପୁରୋହିତ ଯୋଗଶର୍ମା, କିନ୍ତୁ କୃପଣ। ତାଙ୍କ ସାନ ଭାଇ ବେପାରୀ ଥିଲେ, ଓ ଧନ ବାଣ୍ଟିବାରେ ଝଗଡ଼ା ହେବା ଯାଏ ଦୁହେଁ ପରସ୍ପରକୁ ବହୁତ ଭଲ ପାଉଥିଲେ। ଭାଇ ସେଥିରେ ମରିଗଲେ, ଓ ସେ ସବୁ ସୁନା ନିଜ ପୁଅକୁ ଦେଇଦେଲେ।
ସରଯୂର ଉତ୍ତର କୂଳର ଯୋଦ୍ଧା ଭବସେନ, ମଦ ଓ ଜୁଆରେ ବୁଡ଼ିଥିବା, ଯିଏ ଲୁଟ୍ କରି ଚଳୁଥିଲେ। ସାପ ତାଙ୍କ ପ୍ରାଣ ନେଲା। କିନ୍ତୁ ସେ କେବେ ଦୀପ ଦାନ କରିଥିଲେ, ଓ କେବଳ ସେଥିପାଇଁ ଗ୍ରନ୍ଥ ଧନ ଓ ସମ୍ମାନିତ ପରିବାରର କଥା କହେ।
ଚତୁର ଓ ପରିଶ୍ରମୀ ଲୁଣ କାରିଗର ଭୀମ। ଦିନେ ସନ୍ଧ୍ୟାରେ ତାଙ୍କ ପତ୍ନୀ ଓ ଦୁଇଟି ବଳଦ ଲୁଣ ଗାତରେ ପଡ଼ିଗଲେ। ସେ ଶୁଣିଲେ, କିନ୍ତୁ ସେ ରାତିରେ ସେମାନଙ୍କ ପାଖକୁ ଗଲେ ନାହିଁ, ଓ ବଳଦ ମରିଗଲେ। ଗଙ୍ଗାରେ ମୃତ୍ୟୁ ହେବାରୁ ହିଁ ଗ୍ରନ୍ଥ ଧନର କଥା କହେ।
ଅଯୋଧ୍ୟାରେ ବଶିଷ୍ଠଙ୍କ ଆଶ୍ରମର ଧନୀ ଓ ସମ୍ମାନିତ ପଣ୍ଡିତ ଧନେଶ୍ୱର। ତାଙ୍କ ଭଣଜା ପତ୍ନୀଙ୍କ ସହ ତୀର୍ଥଯାତ୍ରାରେ ଆସି ସେଠାରେ ସାପ କାମୁଡ଼ାରେ ମରିଗଲେ। ସେ କୃତ୍ୟ କଲେ, କିନ୍ତୁ ବର୍ଷକ ମଧ୍ୟରେ ସେହି ବିଧବାଙ୍କୁ ଭଲ ପାଇ ବସିଲେ, ଓ ଘରର ସବୁ ସୁନା-ରୂପା ତାଙ୍କୁ ଦେଇଦେଲେ।
କର୍ଣ୍ଣାଟକ ଶିବପୁରର ବେପାରୀ ଧରଣୀକର, ଯିଏ ବେପାରରେ ସମୃଦ୍ଧ ହେଲେ। ଜଣେ ବନ୍ଧୁ ତାଙ୍କ ଘରେ ସୁନା, ହୀରା ଓ ମୋତି ରଖିଲେ, ଓ ସେ ତାହା ନ ଫେରାଇ ମରିଗଲେ।
ଯମୁନା କୂଳର ଜମିର ଉଦାର ଓ ଭାଗ୍ୟବାନ ମାଲିକ, ଯାହାଙ୍କୁ ବହୁତ ସେବକ ଆଦର କରୁଥିଲେ। ବୋଧହୁଏ ଅଜାଣତରେ ସେ ଜଣେ ପୁରୋହିତଙ୍କ ଖେତ ନେଇଗଲେ, ଓ ସେହି କ୍ଷତି ସେ ଲୋକଙ୍କ ପ୍ରାଣ ନେଲା।
ଅଯୋଧ୍ୟାର ମାଳୀ, ସଚ୍ଚୋଟ ଓ ସେବାଭାବୀ, ଯିଏ ଫୁଲମାଳରେ ପୂରା ପରିବାର ପୋଷୁଥିଲେ। ଜଣେ ବନ୍ଧୁ ତାଙ୍କ ପାଖରେ ବହୁତ ଧନ ରଖିଲେ। ବନ୍ଧୁ ଫେରାଇ ମାଗିବାରୁ ସେ କେବଳ ଅଧା ଦେଇପାରିଲେ; ବାକି ଖର୍ଚ୍ଚ ହୋଇସାରିଥିଲା।
କନୌଜର ଜଣେ ଲୋକ, ଯିଏ ଘୋଡ଼ା ଓ ଚମଡ଼ାର ବେପାର କରୁଥିଲେ, ଜୁଆ, ମଦ ଓ ସ୍ତ୍ରୀଙ୍କ ପଛରେ ଥିଲେ, ଓ ଗୁରୁ କି ଦେବତା କାହାକୁ ମାନୁନଥିଲେ। ଦିନେ ରାତିରେ ସେ ଖଣ୍ଡାରେ ସାନ ଭାଇଙ୍କୁ ମାରିଦେଲେ।
ଶଙ୍କେଶ୍ୱରର ଜଣେ ଲୋକ, ବିଦେଶୀ ଭାଷାରେ ନିପୁଣ, ଯିଏ ବିଦେଶୀ ମାଲିକଙ୍କ ସେବା କରୁଥିଲେ ଓ ରୋଜଗାର ପୋତି ରଖୁଥିଲେ। ତାଙ୍କ ପୁତୁରା, ରତ୍ନର ଚତୁର ବେପାରୀ, ରହିବାକୁ ଆସିଲେ। ରତ୍ନ ପାଇଁ ସେ ଓ ତାଙ୍କ ପତ୍ନୀ ଶୋଇଥିବା ଯୁବକଙ୍କୁ ମାରିଦେଲେ। ସେ କେବେ ଗୋଟିଏ ହାତୀ ଓ ଗୋଟିଏ ଶଯ୍ୟା ଦାନ କରିଥିଲେ, ଓ ସେଥିପାଇଁ ଧନର କଥା କୁହାଯାଇଛି।
ଗୁଣୀ ଓ ଶାନ୍ତ ଜୟଦେବ, ନିଜ ତିନି ପୁଅଙ୍କ ପରି ବେଦର ଜ୍ଞାତା। ବଡ଼ ପୁଅର ବିବାହ ପରେ ତାଙ୍କ ଭଉଣୀ ରତ୍ନଖଚିତ କାନଫୁଲ ମାଗିଲେ। ତାଙ୍କ ପତ୍ନୀ ଈର୍ଷା ଓ ରାଗରେ ଉତ୍ତର ଦେଲେ, ଓ ଭଉଣୀ ମନ ଦୁଃଖରେ ଘରକୁ ଫେରି ସେହି ରାତିରେ ମରିଗଲେ। ପତ୍ନୀଙ୍କ ନିଷ୍ଠା ତାଙ୍କୁ ଉଚ୍ଚ ସ୍ୱର୍ଗକୁ ନେଇଗଲା।
ଗୁଜୁରାଟର ପଣ୍ଡିତ ବଳଭଦ୍ର, ଯିଏ ଚାରି ବେଦ ପଢ଼ାଉଥିଲେ। ଥରେ ସେ ଏପରି ମୃତ ଲୋକଙ୍କ ଘରେ ଖାଇଲେ ଯାହାଙ୍କ ଶେଷକୃତ୍ୟ ହୋଇନଥିଲା, ଓ ମନା କରିବା ଉଚିତ ଥିବା ଧନ ମଧ୍ୟ ନେଲେ।
ବିଦ୍ୱାନ ଗୌତମ, ଯିଏ ବିଦେଶୀଙ୍କ ସେବାରେ ଧନୀ ହେଲେ। ତାଙ୍କ ବନ୍ଧୁ ଜଣେ ସତ୍ୟବାଦୀ ତପସ୍ୱୀ ବର୍ଷେ ତାଙ୍କ ପାଖରେ ରହି ତପ କଲେ, ତାପରେ ସୁନା ଓ ରତ୍ନ ତାଙ୍କୁ ଦେଇ କାଶୀ ଗଲେ ଓ ସେଠାରେ ମରିଗଲେ। ଗୌତମ ନିଜ ଧନ ପୋତି ରଖିଲେ ଓ ବହୁ ବର୍ଷ ବନ୍ଧୁଙ୍କ ରତ୍ନ ବିକି ଚଳିଲେ।
ଗାନ୍ଧାରର ଜଣେ ଧନୀ ଲୋକ ଯିଏ ପଶମ ବିକୁଥିଲେ, ସାରା ଜୀବନ ବିଦେଶୀ ସଙ୍ଗରେ ରହିଲେ ଓ ଯେଉଁ ରୀତିରେ ଜନ୍ମ ହୋଇଥିଲେ ତାହା ଛାଡ଼ିଦେଲେ।
କାଶ୍ମୀରର ଖଣ୍ଡଶର୍ମା, ଯାହାଙ୍କ ପତ୍ନୀ ତାଙ୍କର ଗୋଟିଏ କଥା ବି ଶୁଣୁନଥିଲେ। ସେ ନିଜ ବୃତ୍ତି ଛାଡ଼ି ଘିଅ, ତେଲ, ଦହି, ଗୁଡ଼, ଘୋଡ଼ା ଓ ଷଣ୍ଢ ବିକିଲେ, ଓ ଦିନ ପରେ ଦିନ ଯାହା କମାଇଲେ ତାହା ଖର୍ଚ୍ଚ କଲେ।
ସିନ୍ଧୁ ନଦୀ କୂଳ ଅଟକର ପଶ୍ଚିମର ସିଦ୍ଧଲାଲ, ଯିଏ ବଡ଼ ଚୋର ଥିଲେ। ସେ ପତ୍ନୀ, ପିଲା ଓ ସେବକଙ୍କୁ ଚୋରି କରି ପୋଷୁଥିଲେ। ତାଙ୍କ ବିଶ୍ୱସ୍ତ ଓ ମଧୁରଭାଷୀ ପତ୍ନୀ ଦେବୀ ତାଙ୍କୁ ଉଚ୍ଚ ସ୍ୱର୍ଗକୁ ନେଇଗଲେ।
ପଞ୍ଜାବର ଜଣେ ଚାଷୀ। ଦିନେ ରାତିରେ ଖେତରେ ଖାଦ୍ୟ ରନ୍ଧା ହୋଇଥିଲା, ଓ ତାଙ୍କ ଭଣଜା ତାର ଚାରି ଭାଗରୁ ଭାଗେ ଚୋରି କଲା। ସକାଳେ ସେ ବାଡ଼ିରେ ପିଲାଟିକୁ ପିଟିଲେ, ଓ ସେ ମରିଗଲା।
ପଶ୍ଚିମର ଏକ ବଡ଼ ନଗରର ଚତୁର ଓ ବିଦ୍ୱାନ ଲୋକ, ଯିଏ ପ୍ରତିଦିନର ପ୍ରାର୍ଥନା ଛାଡ଼ିଦେଲେ, ଅନ୍ୟଙ୍କ ନିନ୍ଦା ଓ ଅସାଧୁ କାରବାର କଲେ, ଓ ସୁନା, ରତ୍ନ ଓ ହାତୀ ଜମା କରି ଚାଲିଲେ। ସାପ ତାଙ୍କ ପ୍ରାଣ ନେଲା।
ସୌରାଷ୍ଟ୍ରର ଯୋଦ୍ଧା, ନିଜ କ୍ଷତ୍ରିୟ ଧର୍ମରେ ଦୃଢ଼ ଓ ହରିଣ-ପକ୍ଷୀର ଶିକାରୀ। ଦିନେ ଜଙ୍ଗଲରେ ସେ ଏପରି ହରିଣୀକୁ ମାରିଦେଲେ ଯାହାର ପେଟରେ ଦୁଇଟି ଛୁଆ ଥିଲେ।
ଲୁଗା ଛପାଉଥିବା ସମୃଦ୍ଧ ବଳଭଦ୍ର, ବିଷ୍ଣୁଙ୍କ ଭକ୍ତ ଓ ଜ୍ଞାନପ୍ରେମୀ। ତିନି ପୁଅଙ୍କ ମଧ୍ୟରୁ ସେ ସବୁଠାରୁ ସାନକୁ ବେଶି ଭଲ ପାଉଥିଲେ। ଧନ ପାଇଁ ଝଗଡ଼ା ହେବାରୁ ମିଟମାଟ କରିବାକୁ ଆସିଥିବା ବନ୍ଧୁ ମରାଗଲେ, ଓ ତଥାପି ସେ ସବୁ ସାନ ପୁଅକୁ ଦେଇଦେଲେ।
ମଥୁରାର ଗୋପାଳକ ଗୋପାଳ, ଯାହାଙ୍କ ଯତ୍ନରେ ହଜାର ହଜାର ଗାଈଗୋରୁ ଥିଲେ ଓ ଯାହାଙ୍କ ପତ୍ନୀ ସୁନ୍ଦରୀ ଥିଲେ। ଏକ ଶୀତରେ ବର୍ଷା ଆସିଲା। ଗୋଟିଏ ଗାଈ ଓ ତାର ବାଛୁରୀ ବାହାରେ ବିନା ଆଶ୍ରୟ ଓ ବିନା ଖାଦ୍ୟରେ ଥଣ୍ଡାରେ ମରିଗଲେ।
ମଧ୍ୟଦେଶର ଶିକାରୀ ମୃଗାରି। ସେ ପ୍ରତିଦିନ ହରିଣ ଓ ପକ୍ଷୀ ପଛରେ ଯାଉଥିଲେ, ଓ ବୁଢ଼ା ବୟସ ଯାଏ ମାଂସ ବିକି ପରିବାର ପୋଷିଲେ।
ଗୋମତୀ କୂଳରେ ଭଲ ଲୋକଙ୍କ ନଗରର ଜଣେ ପୁରୋହିତଙ୍କ ପୁଅ। ସେ ଜୁଆ, ମଦ ଓ ସ୍ତ୍ରୀଙ୍କ ପାଇଁ କର୍ତ୍ତବ୍ୟ ଛାଡ଼ିଦେଲେ, ଓ ପବିତ୍ର ଗ୍ରନ୍ଥକୁ ଉପହାସ କଲେ।
ମଥୁରାର ଉତ୍ତରର ଏକ ନଗରର ବେପାରୀ ସୁକର୍ମା, ଯିଏ ପତ୍ନୀ ପାର୍ବତୀଙ୍କ ସହ ଭଲ ଧନ ଜମା କଲେ ଓ ପରେ ସବୁ ହରାଇଲେ। ଗରିବୀରେ ପଡ଼ି ସେ ପୁଣି ଆରମ୍ଭ କରିବାକୁ ଜଣେ ପୁରୋହିତଙ୍କଠାରୁ ପାଞ୍ଚ ଶହ ମୁଦ୍ରା ଧାର ନେଲେ, ସବୁ ଖର୍ଚ୍ଚ କଲେ ଓ କେବେ ଶୁଝିଲେ ନାହିଁ। ମଥୁରାରେ ମରିଥିବାରୁ ସେ ଓ ତାଙ୍କ ପତ୍ନୀ ସ୍ୱର୍ଗ ଗଲେ।
ମଥୁରାର ଶାନ୍ତ ପରିବା ଚାଷୀ ସେବାଦାସ, ବିଷ୍ଣୁଙ୍କ ଭକ୍ତ ଓ ଭଲ ଲୋକଙ୍କ ପ୍ରିୟ। ଯେଉଁ ପୁରୋହିତଙ୍କ ଧନରେ ସେ ବେପାର କରୁଥିଲେ, ସେ ରହିବାକୁ ଆସିଲେ। ତାଙ୍କ ପତ୍ନୀ ଲୁଚାଇ ଅତିଥିଙ୍କ ଖାଦ୍ୟରେ ବିଷ ମିଶାଇଦେଲେ, ଓ ସେ ମରିଗଲେ। ସେବାଦାସ ଜାଣିବା ପରେ ଶୋକରେ ପ୍ରୟାଗ ଚାଲିଗଲେ ଓ ସେଠାରେ ମଲେ।
କାମ୍ପିଲ୍ୟର ଧନୀ ଓ ପରିଶ୍ରମୀ ପଣ୍ଡିତ। ତାଙ୍କ ଝିଅ ପୁଅକୁ ନେଇ ରହିବାକୁ ଆସିଲେ, ଓ କିଛି ସୁନା ହଜିଗଲା। ସମସ୍ତେ ପିଲାଟିକୁ ଦୋଷ ଦେଲେ, ସେ ବି। ସେହି ଆଘାତ ନାତିର ପ୍ରାଣ ନେଲା। ପତ୍ନୀଙ୍କ ପୁଣ୍ୟ ତାଙ୍କୁ ଉଚ୍ଚ ସ୍ୱର୍ଗକୁ ନେଇଗଲା।
ଗାନ୍ଧାରର ଦୟାଶର୍ମା, ଯିଏ ଚୋରି, ମଦ ଓ ଭୋଗରେ ଚଳୁଥିଲେ। ସେ ପିତୃପୁରୁଷଙ୍କ ସ୍ମୃତିରେ କିଛି କଲେ ନାହିଁ, ବାପା-ମାଆଙ୍କ ନିନ୍ଦା କଲେ, ଓ ବୁଢ଼ା ବୟସରେ ସେମାନଙ୍କୁ ଛାଡ଼ିଦେଲେ।
ଗୋମତୀ ପାଖ ବଳଭଦ୍ରପୁରର ଜଣେ ଲୋକ, ଯିଏ ପୁରୋହିତ ଘରେ ଜନ୍ମ ହୋଇ ଅସ୍ତ୍ର ଧରିଲେ। ସେ ପୁଅମାନଙ୍କ ମାଆ ବଡ଼ ପତ୍ନୀଙ୍କୁ ଦ୍ୱିତୀୟ ପାଇଁ ଛାଡ଼ିଦେଲେ। ସେ ଶିକାର କରୁଥିଲେ, ଓ ଥରେ ହରିଣ ଓ ପକ୍ଷୀ ସହ ଜଙ୍ଗଲରେ ନିଆଁ ଲଗାଇଦେଲେ।
ଉଜ୍ଜୟିନୀର ଯୋଦ୍ଧା, ଯିଏ ବେପାରରେ ଚଳୁଥିଲେ ଓ ମଇଁଷି, ରଥ ଓ ହାତୀରେ ଧନୀ ହେଲେ। ଥରେ ପିତୃଶ୍ରାଦ୍ଧ ବେଳେ କୁଳପୁରୋହିତଙ୍କ ସହ କଟୁ କଥା ହେଲା, ଓ ସେହି କାରଣରୁ ପୁରୋହିତ ମରିଗଲେ।
ପ୍ରତିଷ୍ଠାନର ଲେଖକ, ଶାନ୍ତ ଓ ଧୀର, ଦେବୀଙ୍କ ଉପାସକ। ସେ ମାସେ ବେପାରୀ ବନ୍ଧୁଙ୍କ ଘରେ ରହି ବନ୍ଧୁଙ୍କ ପତ୍ନୀଙ୍କୁ ଭଲ ପାଇ ବସିଲେ। ସେ ତାଙ୍କ ପଛେ ପଛେ ଘରକୁ ଆସିଲେ, ଓ ଦୁଇ ପୁରୁଷ ଶତ୍ରୁ ହୋଇଗଲେ।
ନୈମିଷାରଣ୍ୟରେ ରହୁଥିବା ରାଜକୁମାର ଦାମୋଦର, ଧନୀ ଓ ଧନ ଗର୍ବୀ। ସେ ଅନ୍ୟ ସ୍ତ୍ରୀଙ୍କ ପାଇଁ ପତ୍ନୀଙ୍କୁ ଛାଡ଼ିଦେଲେ, ଓ ପ୍ରତିଦିନ ଶିକାର କରି ହରିଣ ଛୁଆକୁ ବି ମାରୁଥିଲେ।
ଅଗ୍ରପୁରର ବେପାରୀ ଦାନଦାସ। ଜଣେ ଧନୀ ଯାତ୍ରୀ ତାଙ୍କ ଘରେ ବହୁତ ବଡ଼ ଧନ ରଖି ନେପାଳ ଗଲେ ଓ ସେଠାରେ ମରିଗଲେ। ବେପାରୀ ସବୁ ଖର୍ଚ୍ଚ କଲେ। ବୁଢ଼ା ବୟସରେ ଏକ ମହାମାରୀ ତାଙ୍କୁ, ତାଙ୍କ ପତ୍ନୀ ଓ ପୁଅଙ୍କୁ ନେଇଗଲା।
ଶିକାରୀ ସେବକ, ଯାହାଙ୍କ ପତ୍ନୀ କଠୋର ଥିଲେ, ଯିଏ ବିନା ଦୟାରେ ପକ୍ଷୀ ଓ ହରିଣ ମାରି ବୁଢ଼ା ବୟସ ଯାଏ ପ୍ରତିଦିନ ମାଂସ ବିକୁଥିଲେ। ସେ କେବେ ତୃଷାର୍ତ୍ତଙ୍କୁ ପାଣି ଦେଇଥିଲେ, ଓ ସେଥିପାଇଁ ଧନର କଥା କୁହାଯାଇଛି।
ଶ୍ରୀପୁରର ଧନୀ ଲୋକ, ପୁଅ-ନାତିଙ୍କ ମେଳରେ, ଯିଏ ମଇଁଷି, ଷଣ୍ଢ, ଲୁଗା ଓ ଘୋଡ଼ା ବିକୁଥିଲେ। ତାଙ୍କ ଗୁରୁ ମାସେ ରହିଲେ, ସୁନା ଓ ରତ୍ନର ଦୁଇଟି ପବିତ୍ର ମୂର୍ତ୍ତି ତାଙ୍କ ପାଖରେ ଛାଡ଼ି ହରିଦ୍ୱାର ଗଲେ, ଯେଉଁଠାରେ ତାଙ୍କ ମୃତ୍ୟୁ ହେଲା। ସେ ମୂର୍ତ୍ତି ବିକି ଧନ ଖର୍ଚ୍ଚ କଲେ।
ମାଣିକ୍ୟନଗରର ଲୁଣ କାରିଗର। ଜଣେ ଧନୀ ବନ୍ଧୁ ରହିବାକୁ ଆସିଲେ ଓ ଆଦର ପାଇଲେ, କିନ୍ତୁ ଲୁଣ କାରିଗରଙ୍କ ପତ୍ନୀ ଲୁଚାଇ ତାଙ୍କୁ ବିଷ ଦେଲେ। ସେ ଶବ ନଦୀରେ ଭସାଇଦେଲେ, ରତ୍ନ ରଖିନେଲେ ଓ ସେଥିରେ ଚଳିଲେ। ସେ କେବେ କୁରୁକ୍ଷେତ୍ର ତୀର୍ଥଯାତ୍ରାରେ ଯାଇଥିଲେ, ଓ ସେଥିପାଇଁ ଧନର କଥା କୁହାଯାଇଛି।
ଅଲର୍କଙ୍କ ନଗରର ବୀର ଓ ଧନୀ ଯୋଦ୍ଧା ଚନ୍ଦ୍ରଶର୍ମା। ସେ ନିଜ ପୁରୋହିତ କୃଷ୍ଣଦାସଙ୍କୁ ଜମି ଦେଲେ, ତାପରେ ସେଥିପାଇଁ ଝଗଡ଼ା କଲେ, ଦଣ୍ଡ ମାଗିଲେ ଓ କଠୋର କଥା କହିଲେ। ସେହି ଜମି ଯୋଗୁଁ ପୁରୋହିତ ମରିଗଲେ।
`)
};
if (typeof module === 'object' && module.exports) module.exports = root.PastText;
})(typeof self !== 'undefined' ? self : this);
