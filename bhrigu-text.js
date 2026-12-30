/* Bhrigu Samhita Yogavali, ed. Nandalal Shastri, Khemraj Shrikrishnadas (Venkateshwar Press), Bombay, 1910: chapters 1 and 2.
   Read from the page scans of the Sanskrit and retold in short sentences, not quoted. Conditions are explained in bhrigu.js. */
(function (root) {
const L = s => s.trim().split('\n'), w = s => s.split(' ').filter(Boolean), W = s => { const o = { en: {}, hi: {}, or: {} }; L(s).forEach(l => { const a = l.split('|'); o.en[a[0]] = a[1]; o.hi[a[0]] = a[2]; o.or[a[0]] = a[3]; }); return o; };
root.BhriguText = {
// name | Hindi | Odia | chapter | verses | conditions | past life | this life | by age | mantra | gifts | if not done | share of charts, percent
yogas: L(`
Manojna|मनोज्ञ|ମନୋଜ୍ଞ|1|11–18|P.Sa:4 & S.Sa:high & P.Su:7,10 & S.Su:Ma & PW.Su:Ma|notemple|honour rich stout giver gems sons servants longlife charming oldsons||Sa+Ma 2000|silver gold ghee bull cloth wheat land|7 poor|0.01
Vibhava|विभव|ବିଭବ|1|19–31|S.Ju:mal & LW5:mal & LV5:Ma/LV5:Sa & LM1/LM10|servedsages slander curse|happy rich honour fair virtue soft clever feeds even nochild||Vi 10000|gold silver cloth calfcow||5.47
Saumya|सौम्य|ସୌମ୍ୟ|1|32–45|P.Mo:1,6,8 & PX.Mo:mal & S.Ju:mal & B2:kt|aunt|whitelep nightblind ill smallgiver angry hurtkin||Ru 5000|gold silver sesame oil calfcow bull blackblanket ironoil||3.01
Yatudhanya|यातुधान्य|ଯାତୁଧାନ୍ୟ|1|46–61|ME:9 & M1:8,10,12 & H5:mal|killkin killbrahmin wine raurava cowdead|noson leper tb miser evil hardconceive miscarry childdie someeven||Ag 1000|gold silver cow horse ghee|tb worry|2.17
Bhishmaka|भीष्मक|ଭୀଷ୍ମକ|1|62–79|LM1/LM4/LM8 & M2:4,6,8,12 & MS2:mal & P.Ju:kt & S.Ju:high/S.Ju:own|servedsages worship killkin slander|happy good sons women clever calm giver|30+greatjoy 30+kubera 40+blood 40+tb 40+cough|Vi 10000|gold silver cloth ghee food||3.96
Vijaya|विजय|ବିଜୟ|1|94–106|L5:6,8,12 & LS5:enemy & LX5:mal|doestag fawnspared|sonsdie daughters restmiscarry||Vi 2000|gold horse silver blanket grain|sonworry|4.22
Ananda|आनन्द|ଆନନ୍ଦ|1|107–121|L10:3,6,8 & LS10:mal & LW10:mal|hundredfields slander killchild|likeking clever bigeyes grain fair giver trick quickanger tb sonsorrow|18,20=fame|Vi 2000|silver gold ghee cloth calfcow grain|sonworry|5.66
Pingala|पिङ्गल|ପିଙ୍ଗଲ|1|122–132|B1:1,2 & B1:10 & M1:5,7 & Elow:1,2/Ehigh:1,2|hermit slander gaveregret|riches updown childhoodsad bile sonwife nojoy||Sa+Ke 5000|gold silver bed grain cloth gems|3 sorrow|0.65
Viphala|विफल|ବିଫଲ|1|133–144|LS5:enemy & LX5:mal & S.Ju:enemy|deposit|childdie nochildjoy||Vi 2000|gold silver pearls grain cloth cow|poor|6.79
Paishacha|पैशाच|ପୈଶାଚ|1|146–156|S.Ju:Su & S.Su:Ju & S.Me:Ju & P.Ra:5 & P.Mo:5|nephew|childless||Ra+Su+Ju+Ke 500|gold silver grain chariot horse nephewfeet|7 poor|0
Damini|दामिनी|ଦାମିନୀ|1|157–167|L4:4,6,8,12 & LS4:enemy & LW4:mal & B2:kt|betray|poor ill sadjoy sonworry||Na 0|gold silver cloth calfcow|sorrow|0.72
Chakradamini|चक्रदामिनी|ଚକ୍ରଦାମିନୀ|1|168–169|S.Ju:Me & S.Ve:Ju||clever virtue lust crookeyes speaker longlife smallgiver happy|||||3.37
Shrimukha|श्रीमुख|ଶ୍ରୀମୁଖ|1|171–172|P.Ve:1 & S.Ve:Ju & PW.Ve:Sa||youthjoy vehicles|20+honour||||0.08
Krura|क्रूर|କ୍ରୂର|1|173–174|P.Ra:4,5 & LW5:mal & P.Me:1,5,9 & S.Me:mal||angry stout proud modest rich pilgrim crooked|||||0.73
Gaja|गज|ଗଜ|1|175–176|P.Ju:1/P.Ve:1 & B2:kt & M1:6,12||honour strong proud angry longlife sons|||||6.09
Adbhuta Sagara|अद्भुतसागर|ଅଦ୍ଭୁତସାଗର|1|177|B3:k & M1:6,11||emperor happy|||||2.31
Urdhvodbhuta|ऊर्ध्वोद्भूत|ଊର୍ଧ୍ବୋଦ୍ଭୂତ|1|178–180|P.Mo:1 & M1:1 & B1:4,7 & M1:4,7||honour joyworry smallwealth respect prosper|||||1.3
Nipata|निपात|ନିପାତ|1|181–184|P.Sa:1,6,8 & P.Ra:1,6,8 & P.Ma:1,6,8||wander miser evil poor sonworry||Sa 2000|horse oxen gold silver||1.93
Vilasa|विलास|ବିଲାସ|1|185|L1:4 & LS1:ben||shiva pleasure boast giver virtue|||||4.75
Shakra|शक्र|ଶକ୍ର|1|186|P.Su:11 & S.Su:high & P.Ju:2 & S.Ju:high & P.Ve:10||emperor|||||0.02
Mahisha|महिष|ମହିଷ|1|187–190|P.Mo:1 & P.Ra:4,6,8,12 & P.Ma:4,6,8,12 & P.Su:4,6,8,12 & P.Sa:4,6,8,12|abortion|mothersuffer threedie||Mo+Ma 0|gifts||0.13
Raja|राज|ରାଜ|1|192–193|B1:1,2 & M1:1,2 & S.Ju:low/S.Ju:enemy||father happy endsad|||||6.97
Shula|शूल|ଶୂଲ|1|194–201|P.Mo:1,8,12 & M2:1,8,12 & PW.Mo:mal|killbull|wicked illpoor sonworry||Tr 5000|gold cow bull|5 sonworry|6.96
Bhaskarasta|भास्करास्त|ଭାସ୍କରାସ୍ତ|1|202–210|P.Mo:9 & P.Ve:4 & P.Ju:3,11 & M1:5||happy nochild|40-60=kubera 60+ruinlate||gold horse silver cloth gems|sorrow|0.08
Bhaskarasta (second form)|भास्करास्त (दूसरा रूप)|ଭାସ୍କରାସ୍ତ (ଅନ୍ୟ ରୂପ)|1|211–215|B1:1 & B1:4 & B1:2,8,9 & M1:2,8,9||happy updown||Su 1000|gold redcloth ghee silver|losesons|0.47
Daruna|दारुण|ଦାରୁଣ|1|223–234|LM5+LV5:Ma/LM5+LV5:Mo/LM9+LV9:Ma/LM9+LV9:Mo|tigress|childdie stillborn daughters||Sa+Ma 2000|silver gold cloth calfcow redblanket grain|sonworry|27.95
Chandraraja|चन्द्रराज|ଚନ୍ଦ୍ରରାଜ|1|235|P.Mo:4 & LS4:Mo||minister happy rich|||||1.45
Chatuh Sagara|चतुःसागर|ଚତୁଃସାଗର|1|236–244|B3:k & Ehigh:k|secretgift hermit|king rich sonworry||Ru 5000|gold silver horse bull grain cloth||0.99
Bhratriha|भ्रातृह|ଭ୍ରାତୃହ|1|259–266|M1:9 & M1:3 & P.Ma:3,9/P.Sa:3,9|killchild|nobrother||Sa+Ma 2000|silver gold cloth redblanket cow grain||8.67
Trishu|त्रिषु|ତ୍ରିଷୁ|1|267–273|S.Ra:Ma & S.Sa:Su/S.Su:Sa|killkin burnvillage|ruin||Ru 2000|silver gold blanket cloth cow grain||3.32
Chhatra|छत्र|ଛତ୍ର|1|274–292|M2:1,4,10 & B1:5,12 & L8:3|servedsages worship killkin slander|happy good sons women clever chief vehicles calm giver|16+own 30+greatjoy 30+kubera 34+blood 34+tb 34+cough|Na 0|gold silver cloth ghee calfcow food|ill sonworry|1.07
Krura (second form)|क्रूर (दूसरा रूप)|କ୍ରୂର (ଅନ୍ୟ ରୂପ)|1|293–300|M1:5 & H5:mal & S.Mo:mal|nurse|ill diarrhoea childless angry fear||Ma+Sa 50000|goldmother shivayear||7.08
Vajra|वज्र|ବଜ୍ର|1|301–311|L5:6,8 & LX5:mal & H5:Su/H5:Sa|sickwoman|sonworry diesix twodaughters longing ill||Sa 5000|gold silver cloth grain calfcow|5 childlessill|3.06
Vinasha|विनाश|ବିନାଶ|1|316–326|LX5:mal & S.Ju:mal & LS5:ben|wifedeposit|childdie||Ag 3300|gold silver redcloth wheat calfcow||12.97
Kalapa|कलाप|କଲାପ|1|327–337|L5:4 & L4:6 & M1:5,6,11,12|doestag fawnspared|sonworry childdie twodaughters tb7||Sa+Ra+Ma+Ju 10000|gold silver cloth ghee calfcow||0.63
Manasa|मानस|ମାନସ|1|338–347|L10:12 & LX10:Mo & N3:1,5,9||restless halfhonour rich famous evenmid oldjoy sonorill windblood||Su+Sa 9000|gold silver redcloth calfcow grain||0.23
Anubhava|अनुभव|ଅନୁଭବ|1|348–360|B1:2 & B1:3 & B1:6,12|killanimals|weak windbile oldworry|-16=pain 9,10,12=danger 18+own 26+greatjoy|L8+L5 10000|gold silver cloth coconut gems cow buffalo||0.81
Shubha|शुभ|ଶୁଭ|1|361–362|L1:kt & LW1:ben & PV.Ju:Su||father ruler minister happy|||||0.56
Vaijita|वैजित|ବୈଜିତ|1|363–373|L5:4,5,8,12 & LS5:enemy & P.Ra:5/P.Su:5/P.Sa:5|pilgrimdeposit|childless||Sa+Ma 5000|silver gold cloth cow grain tree|3 sonsdietb|1.38
Udbhuta|उद्भूत|ଉଦ୍ଭୂତ|1|374–381|B1:9/S.Ma:high & M2:3,6,10,11|prayedfed|rich happy proud bigeyes famous deeds|8=orphan|Ru 0|gold silver cloth calfcow grain||17.11
Shunya|शून्य|ଶୂନ୍ୟ|1|382–392|P.Sa:8/S.Sa:virgo & L1:8/LS1:virgo & P.Ma:3 & P.Me:3 & P.Ra:3|holyman soldlearning|empty forget wander2 servant crippled fever|26,30,40=losswealth|Ma+Ra+Sa+Me 3000|bull wheat oil salt ghee silver gold food||0
Nanda|नन्द|ନନ୍ଦ|1|393–396|S.Sa:Mo/S.Sa:own+PW.Sa:mal & B2:kt|somemerit|honoursome|26+happy 50+greatwealth||||5.9
Jiva|जीव|ଜୀବ|1|397–398|B1:2,5 & M1:6,12 & B1:k & M1:1||happy deeds longlife sons honour kubera|||||4.46
Shripushta|श्रीपुष्ट|ଶ୍ରୀପୁଷ୍ଟ|2|9–11|P.Ve:1 & PW.Ve:Ju||oldjoy|-10=evenjoy 10-14=honourjoy 32+plenty||||0.86
Karmuka|कार्मुक|କାର୍ମୁକ|2|13–20|S.Ma:Sa & S.Sa:Ma/S.Ra:Ma & M1:2,4|brahmindaughter|nojoy childhoodill endsad sonworry ill nochildjoy||Sa+Ma+Ra+Ke 10000|calfcow gold feedb buffalo|5 poorchildless|2.75
Unnata|उन्नत|ଉନ୍ନତ|2|21–29|L1:1,6,8,12 & LS1:enemy & H5:Ma & B2:kt|temples templeregret|happy yogi rich childless||Ru 5000|horse gold silver redcloth grain||0.3
Urdhva|ऊर्ध्व|ଊର୍ଧ୍ବ|2|31–38|B1:1 & M1:4,10 & S.Ju:friend|servedsages vishnu|happy rich speaker pious famous builds sonworry|18+own 22+manyjoys 32-36=evenjoy 36-60=growjoy 60-62=hidden 62+plenty||horse gold||2.93
Akritya|आकृत्य|ଆକୃତ୍ୟ|2|39–49|L5:7 & LM5/LX5:mal & B1:2,k & S.Ju:mal|gavepoor soldson|riches honour grain servants nochild||Fi 5000|gold silver cloth calfcow ghee house|7 childlessill|2.56
Vigata|विगत|ବିଗତ|2|50–65|L10:10 & N2:10 & M2:5,6,7,8,9|hermitlife deliberate oldprayer|bodypain grief|-32=nojoy 32-40=farm 40+vehicles 60+greatking|Su+Ra 10000|chariot horse gold silver cloth ghee grain|sorrow|3.5
Kavya|काव्य|କାବ୍ୟ|2|66–78|M2:1,5,11 & L5:6|insultsage denydeposit otherswife|noson nobrother sonorill|22+happy||gold silver cloth calfcow grain ironoil buffalo|7 sonlessill|3.42
Karbura|कर्बुर|କର୍ବୁର|2|79–89|L10:6,8 & L4:6,8 & LW10:mal/LW4:mal & P.Ju:2 & P.Sa:2|slander gavenothing|strugglemoney smallgain karna selfwill obstacles|20+happy 22+own 28=plenty|Su+Sa 2000|horse gold cloth mung|sorrow|0
Chakra|चक्र|ଚକ୍ର|2|90–103|M1:8,12 & L8:12 & B1:10 & M1:2|rudraganga beatkin|happy giver honour virtue helpful pious famous manychildren vehicles king smallwealth sudden|16,25=own 26,42=belly|Ru 2000|horse gold silver calfcow grain|3 poorpain|0.35
Modita|मोदित|ମୋଦିତ|2|104–110|S.Su:Ju/S.Ju:Ma & B2:1,2,4,5,7,10 & M2:1,2,4,5,7,10|gavehorses tookhouse|happy vehicles king rich servants fruitless|||goldveda horse||11.06
Sadharana|साधारण|ସାଧାରଣ|2|111–121|S.Mo:Sa & P.Ma:6,8+P.Ve:6,8/P.Sa:8|blackmagic|riches honour updown eyes hunch tb sorrows|22,26=eyepain|Ve+Ra+Sa 9000|gold silver ghee calfcow||2.14
Vinasha (second form)|विनाश (दूसरा रूप)|ବିନାଶ (ଅନ୍ୟ ରୂପ)|2|122–129|LS5:Ve & LW5:mal & S.Ju:mal & PV.Ju:Ma|kindeposit|fair merry fierce selfwill nochild onetwo||Vi 5000|gold silver cloth calfcow||0.8
Shrivatsa|श्रीवत्स|ଶ୍ରୀବତ୍ସ|2|130–144|LM1/LM4/LM8 & M2:4,6,8,12 & MS2:mal & S.Ju:mal/S.Ju:enemy|servedsages worship|happy good sons women clever chief vehicles calm giver dark|30+greatjoy 30+kubera 40+ill 40+cough|Vi 10000|gold silver cloth ghee||20.45
Rakshasa|राक्षस|ରାକ୍ଷସ|2|145–149|P.Ra:1 & P.Sa:4,8,12 & P.Ju:6,8,12 & M1:5,9||shortlife merit||Ma 5000|gold||0.25
Udbhava|उद्भव|ଉଦ୍ଭବ|2|150–155|P.Ra:3 & P.Sa:6 & P.Ju:12 & M1:1,5,9||noson ill modestjoy||Na 2000|gold silver ghee cow||0
Bhishana|भीषण|ଭୀଷଣ|2|156–162|M2:1,2,9,10 & M1:5,7 & Elow:1,2|hermit slander gavehusband|riches updown||Sa+Ke 3000|gold silver redcloth||4.33
Saura|सौर|ସୌର|2|163–169|P.Sa:9 & M1:5/P.Mo:5 & P.Su:9,11,12|peahen|sonsdie||Vi 1000|gold silver gems calfcow|3 sorrow|0.6
Nahusha|नहुष|ନହୁଷ|2|170–171|M1:1 & Ehigh:1 & P.Ju:1,5,9 & M1:11||king learned happy|||||0.48
Kendra|केन्द्र|କେନ୍ଦ୍ର|2|172–184|M1:5 & LW5:mal & M2:2,12,k|servedsages oldsins|rich honour pious happy enjoy bile feeds round noson||Na 5000|gold silver ghee horse calfcow grain cloth||13.74
Kula|कुल|କୁଲ|2|185–191|L10:1,6,8,12 & L4:1,6,8,12 & M1:8 & N1:7|insultholy|agitation smallgain earlyjoy endwealth nobrotherdark||Vi 0|calfcow gold silver cloth ghee||2.79
Matanga|मातङ्ग|ମାତଙ୍ଗ|2|192–205|LS5:enemy & B2:1,9,11 & H5:mal|rudra hermit|fatherjoy kinfriends famous manychildren vehicles king sondeath|16+own|Vi 2000|gold silver cloth redblanket wheat calfcow|sorrow|1.83
Pankaja|पङ्कज|ପଙ୍କଜ|2|207–216|S.Ma:Ve/S.Sa:Ve & P.Ma:1,5,6,8,9,12 & P.Sa:1,5,6,8,9,12|servedholy|fair handsome softeyes thinhair speaker rich happy honour servants|1,2,5,6,8,11=suddenpain|Ma+Sa 2000|bath gold redblanket||7.9
Pavaka|पावक|ପାବକ|2|217–223|M2:2,9,12 & LW1:mal||fatherwomb prison bigpain||L6+L8+L2 2000|gold silver cloth calfcow|sorrow|24.07
Shiva|शिव|ଶିବ|2|224–230|BS2:mal & MS2:ben & EN2|grace|happy riches kingservant ill||Ru 3000|gold silver redcloth cows||12.03
Dhumra|धूम्र|ଧୂମ୍ର|2|231–236|S.Ra:Sa & P.Ra:1,5,9 & P.Su:5/P.Ma:5/H5:Su/H5:Ma|killchild|ill childless||Ra 3700|gold silver cloth wheat calfcow ghee||1.69
Krama|क्रम|କ୍ରମ|2|237–240|P.Sa:3,10,12||nosibling||Su+Sa+Ma 3000|gold redcloth grain ghee||24.91
Chatura|चतुर|ଚତୁର|2|241–250|S.Ve:Ma & S.Ma:Ve & P.Ju:6,8/L1:6|killhermit|rich honour happy enjoy lust feeds sonworry ill|38=ill 40=illcost|Ru 10000|gold silver calfcow redcloth grain||0.53
Vardhamana|वर्धमान|ବର୍ଧମାନ|2|251–264|LW10:mal & LS10:Ve & LW10:Ve & M1:1,12 & B1:1,12|thousandcows gaveregret|king rich lowborn oldjoy bodyregret updown nochild|10,16=honour 21,30=ill|Ru 10000|gold silver cloth horse calfcow oxen||0.35
Vira|वीर|ବୀର|2|265–274|S.Ju:Sa & S.Ma:Ju & LS5:ben & L5:4,6,8/LV5:Ma|widow|childless illifchild fairthin speaker famous virtue bile againill smallgiver hipmark||Sh 0|gold||0.8
Pramada|प्रमाद|ପ୍ରମାଦ|2|275–279|LS5:ben & LV5:Ma & L9:4,6,8,12/LS9:high|bathed gavecow|handsome virtue speaker rich honour calm proud smallgiver fatherjoy poison sicklychild|||biggift||3.54
Hamsa|हंस|ହଂସ|2|280|B1:4 & B1:9 & M2:3,6,11||indra|||||1.21
Barbara|बर्बर|ବର୍ବର|2|281–285|M1:4 & M1:10 & M1:1,6,8 & LI1:mal||losspain|1=parents||feedb108 fee||7.61
Gola|गोल|ଗୋଲ|2|286–292|L5:1,6,8,12 & LV5:mal & H5:mal|killbrahmin insultguru|childless ill fair thin angry sweettongue trick proud selfish waistmark||Vi 0|cow buffalo horse gold coconut||6.25
Dhvaja|ध्वज|ଧ୍ବଜ|2|293–298|M2:5,9,12 & H5:Ma/H9:Ma/H12:Ma & LSEE5 & B2:kt|servedsages cat|lucky happy likeking illorsonless||Sh 3000|gold hundredcows||4.2
Mani|मणि|ମଣି|2|299–301|L11:1,4,10/L5:1,4,10 & B1:1||virtue pious giver enjoy worships merry grain oldjoy|40+freejoy||||12.88
Kubera|कुबेर|କୁବେର|2|302–309|L11:2,4,9,12/L4:2,4,9,12 & M1:2 & M1:9|gaveworthy panchagavya diedholy|happy good vehicles marks skilled endless||Vi 5000|gold silver coconut cloth|ill|7.68
Simha|सिंह|ସିଂହ|2|310–317|P.Sa:1,5 & S.Sa:enemy & M2:6,8,11,12||rich proud angry ill sonsorrow childdielater||Su+Ma 2000|silver gold redcloth cows ornaments||2.73
Kedara|केदार|କେଦାର|2|318–333|LW1:mal/LW1:enemy & L1:6,8,12 & M2:4,5,12 & B3:2,12|hospitality|fair clever rich chief giver enjoy woundmark nochild paralysis tb throat|20-25=greatjoy 30+greatjoy 40+realmfoes|Ru 2000|gold silver cloth ghee ornaments|sorrow|0.04
Karaka|कारक|କାରକ|2|334–343|LW10:mal & LS10:friend & P.Ju:1,5,9/P.Ve:1,5,9+P.Ma:1,5,9|nephewholy|shortlife ifsurvive fair farsight strong dearkin brotherworry||Ma 0|gold silver redcloth grain oil||5.37
Gandharva|गान्धर्व|ଗାନ୍ଧର୍ବ|2|344–356|M1:8,12 & L8:12 & M1:10 & M1:2|rudraganga hermit|fatherjoy manychildren vehicles king smallwealth sudden|16,20=own 26,40=belly|Ru 4000|gold silver cloth grain|pain|0.77
Bhringiriti|भृङ्गिरीटि|ଭୃଙ୍ଗିରୀଟି|2|357–363|M1:2 & B1:12 & P.Ju:k & P.Ve:k & P.Ma:k & P.Sa:3,5||handsome restless speaker spend oldjoy||Sh+Du 2000|grain gold cloth|sorrow|0
Padma|पद्म|ପଦ୍ମ|2|364–369|S.Ju:Su & S.Ve:Ju & S.Sa:Ve||greatman liberation suddensorrow||Vi 0|gold horse calfcow redblanket||0.09
Brahma|ब्रह्म|ବ୍ରହ୍ମ|2|370–381|B1:1 & B1:4 & M1:6,9 & OWN3/LS10:high|insultsage|abovefather fatherjoy laterpain speaker learned truthful midtrouble||Vi 0|gold silver|sorrow|0.1
Ishvara|ईश्वर|ଈଶ୍ବର|2|382–392|LS7:enemy & LX7:mal & M1:7|refusedhusband servedholy|king vehicles hatesfamily daughtersonly richwife nochild||L7 7000|gold silver redcloth ghee bed|sorrow|6.29
Vajra (second form)|वज्र (दूसरा रूप)|ବଜ୍ର (ଅନ୍ୟ ରୂପ)|2|393–399|B2:1,4,12 & M2:1,5,9,12 & S.Ju:mal||victory servants chief prosper sonworry|10+own 30=bondage 32=littlewealth 40+greatjoy||gifts|sorrow|3.94
Shukra|शुक्र|ଶୁକ୍ର|2|400–408|M1:10 & B1:5 & LW5:mal|robbrahmin|happy rich evenmid oldjoy sonortb||Na 0|gold silver redcloth horse cow|sorrow|2.94
Lohita|लोहित|ଲୋହିତ|2|409–417|LW1:any & LW2:any & LW4:any & M1:7,10|theft diedholy|lostplace poor beggar onetwochildren sonworry|-32=greatsorrow 36+rajayoga|Vi 2000|gold silver cloth calfcow ironoil buffalo|sorrow|16.64
Anala|अनल|ଅନଲ|2|418–428|S.Mo:mal & S.Ma:ben/S.Su:ben & LM1 & LS1:enemy & B1:k|rudracurse|famous pious likeking enjoy manychildren mole joynowealth||Ru 30|gold silver chariot|sorrow|4.17
Vishvananda|विश्वानन्द|ବିଶ୍ବାନନ୍ଦ|2|429–433|P.Ra:3/P.Sa:3,6,8 & P.Ju:12 & M2:k||joytoall sonworry ill||Sa+Ra 5000|gold silver calfcow grain|sorrow|1.2
Mahananda|महानन्द|ମହାନନ୍ଦ|2|434–436|Ehigh:11,kt & M1:5 & B1:1,5,9||proud rich happy victory grandchildren|||||7
Gola (second form)|गोल (दूसरा रूप)|ଗୋଲ (ଅନ୍ୟ ରୂପ)|2|437–443|B2:2,3 & M2:2,3|killchild|foolish butrich brotherson ill||Ru 1000|gold silver cloth calfcow shivayear||3.21
Pasha|पाश|ପାଶ|2|444–449|M3:k & B2:6,8,12|killbrahmin|prison ill sonworry||Sa+Ma 5000|gold silver cloth calfcow grain|sorrow|5.13
Prajapati|प्रजापति|ପ୍ରଜାପତି|2|450–452|B1:1,5 & LW10:mal & S.Ju:Ma|servedholy|happy rich honour kinworry|||somegift||3.21
Vinashahani|विनाशहानि|ବିନାଶହାନି|2|453–458|L8:1,5,9 & LM8 & LS8:mal|hermit killwoman|shortlife ill childless||Ru 7000|gold silver cloth calfcow grain|sorrow|7.21
Khetaksha|खेटाक्ष|ଖେଟାକ୍ଷ|2|459–472|M2:10,11,12 & N1:9 & L10:10/L4:k+LS4:friend|shiva2 insultson deposit|diesganga rich honour cruel owndoing feeds virtue minister abovefather brotherworry foes|18,20=own 24=elsewhere|Vi 2000|gold silver cloth horse blanket calfcow||4.45
Mala|माला|ମାଲା|2|473–479|B1:k & B1:12 & M2:4,8,11 & LW8:mal||happy enjoy virtue manychildren handsome good sonworry ifwoman||Ru 5000|gold silver redcloth|sorrow|2.63
Pramoda|प्रमोद|ପ୍ରମୋଦ|2|480–490|L1:1,4,5,9,10 & L10:1,4,9 & M1:2,3|bathed lamesage|happy honour rich grandchildren vehicles chief abovefather skilled sometimes|22+own 56+greatking2|Ru 5000|gold silver cloth|sorrow|7.22
`).map(l => { const a = l.split('|'); return { name: a[0], en: a[0], hi: a[1], or: a[2], ch: +a[3], v: a[4], rule: a[5], past: w(a[6]), now: w(a[7]), ages: w(a[8]), say: w(a[9]), gifts: w(a[10]), loss: w(a[11]), rate: +a[12] }; }),
past: W(`
notemple|You left a temple for Vishnu unbuilt, and that brings sorrow too.|विष्णु का मंदिर नहीं बनवाया, इसका दुख भी मिलता है।|ବିଷ୍ଣୁଙ୍କ ମନ୍ଦିର ତିଆରି କଲେ ନାହିଁ, ସେଥିରୁ ମଧ୍ୟ ଦୁଃଖ ଆସେ।
servedsages|You served holy men at places of pilgrimage, again and again. This is where your good comes from.|तीर्थों में बार-बार ऋषियों की सेवा की। आपका सुख यहीं से आता है।|ତୀର୍ଥରେ ବାରମ୍ବାର ଋଷିମାନଙ୍କ ସେବା କଲେ। ଆପଣଙ୍କ ସୁଖ ସେଇଠୁ ଆସେ।
worship|You worshipped the gods and honoured Brahmins.|देवताओं की पूजा की और ब्राह्मणों का आदर किया।|ଦେବତାଙ୍କ ପୂଜା କଲେ ଓ ବ୍ରାହ୍ମଣମାନଙ୍କୁ ସମ୍ମାନ ଦେଲେ।
slander|You falsely blamed a faithful wife.|एक पतिव्रता स्त्री पर झूठा कलंक लगाया।|ଜଣେ ପତିବ୍ରତା ସ୍ତ୍ରୀଙ୍କ ଉପରେ ମିଛ କଳଙ୍କ ଲଗାଇଲେ।
curse|A Brahmin's curse struck you.|आपको एक ब्राह्मण का शाप लगा।|ଆପଣଙ୍କୁ ଜଣେ ବ୍ରାହ୍ମଣଙ୍କ ଅଭିଶାପ ଲାଗିଲା।
aunt|You slept with the wife of your mother's brother.|अपनी मामी से संबंध बनाया।|ନିଜ ମାଇଁଙ୍କ ସହ ସମ୍ପର୍କ ରଖିଲେ।
killkin|You killed someone of your own clan.|अपने ही कुल के व्यक्ति की हत्या की।|ନିଜ କୁଳର ଲୋକଙ୍କୁ ହତ୍ୟା କଲେ।
killbrahmin|You killed a Brahmin.|एक ब्राह्मण की हत्या की।|ଜଣେ ବ୍ରାହ୍ମଣଙ୍କୁ ହତ୍ୟା କଲେ।
wine|You lived on wine and meat, and in hatred.|मदिरा, मांस और द्वेष में जीवन बिताया।|ମଦ, ମାଂସ ଓ ହିଂସାରେ ଜୀବନ କାଟିଲେ।
raurava|You went to the hell called Raurava.|उसके बाद रौरव नरक मिला।|ତା'ପରେ ରୌରବ ନରକ ମିଳିଲା।
cowdead|You also gave cows for the dead at a holy place.|तीर्थ में मृतकों के लिए गोदान भी किया।|ତୀର୍ଥରେ ମୃତକଙ୍କ ପାଇଁ ଗୋଦାନ ମଧ୍ୟ କଲେ।
doestag|You killed a pregnant doe along with her stag.|गर्भवती हिरनी को उसके हिरन के साथ मारा।|ଗର୍ଭବତୀ ହରିଣୀକୁ ତା'ର ହରିଣ ସହ ମାରିଲେ।
fawnspared|You spared her female fawn, and that is why daughters live.|उसकी मादा बच्ची को बचाया, इसलिए बेटियाँ जीती हैं।|ତା'ର ମାଈ ଛୁଆକୁ ବଞ୍ଚାଇଲେ, ସେଥିପାଇଁ ଝିଅମାନେ ବଞ୍ଚନ୍ତି।
hundredfields|You gave away a hundred fields and a hundred cows.|सौ खेत और सौ गायें दान कीं।|ଶହେ କ୍ଷେତ ଓ ଶହେ ଗାଈ ଦାନ କଲେ।
killchild|You killed a child.|एक बालक की हत्या की।|ଗୋଟିଏ ଶିଶୁକୁ ହତ୍ୟା କଲେ।
hermit|You insulted an ascetic.|एक तपस्वी का अपमान किया।|ଜଣେ ତପସ୍ୱୀଙ୍କୁ ଅପମାନ କଲେ।
gaveregret|You gave to worthy people, then regretted giving.|योग्य लोगों को दान दिया, फिर देने पर पछताए।|ଯୋଗ୍ୟ ଲୋକଙ୍କୁ ଦାନ ଦେଲେ, ପରେ ଦେଇଥିବାରୁ ପସ୍ତାଇଲେ।
deposit|You kept for yourself what a Brahmin had left in your care.|ब्राह्मण ने जो धरोहर सौंपी थी, वह हड़प ली।|ଜଣେ ବ୍ରାହ୍ମଣ ଯାହା ଜିମା ରଖିଥିଲେ, ତାହା ହଡ଼ପ କଲେ।
nephew|You killed your sister's son.|अपनी बहन के बेटे की हत्या की।|ନିଜ ଭଉଣୀର ପୁଅକୁ ହତ୍ୟା କଲେ।
betray|You betrayed a friend.|एक मित्र से विश्वासघात किया।|ଜଣେ ବନ୍ଧୁଙ୍କୁ ବିଶ୍ୱାସଘାତ କଲେ।
abortion|You caused a pregnancy to be ended.|किसी का गर्भ गिरवाया।|କାହାର ଗର୍ଭ ନଷ୍ଟ କରାଇଲେ।
killbull|You killed a bull with a spear.|एक बैल को भाले से मारा।|ଗୋଟିଏ ଷଣ୍ଢକୁ ବର୍ଚ୍ଛାରେ ମାରିଲେ।
tigress|You killed a pregnant tigress and her cub.|गर्भवती बाघिन को उसके बच्चे के साथ मारा।|ଗର୍ଭବତୀ ବାଘୁଣୀକୁ ତା'ର ଛୁଆ ସହ ମାରିଲେ।
secretgift|You made a great gift in secret before Shiva, at a holy place and to a worthy person.|पवित्र स्थान पर शिव के सामने, योग्य व्यक्ति को बड़ा गुप्त दान दिया।|ପବିତ୍ର ସ୍ଥାନରେ ଶିବଙ୍କ ସାମ୍ନାରେ ଯୋଗ୍ୟ ଲୋକଙ୍କୁ ବଡ଼ ଗୁପ୍ତ ଦାନ ଦେଲେ।
burnvillage|You burned a village.|एक गाँव जला दिया।|ଗୋଟିଏ ଗାଁ ପୋଡ଼ିଦେଲେ।
nurse|You made a Brahmin woman nurse your son, and her own child was left without milk.|अपने बेटे को दूध पिलाने के लिए एक ब्राह्मणी को लगाया, और उसके अपने बच्चे को दूध नहीं मिला।|ନିଜ ପୁଅକୁ କ୍ଷୀର ଦେବାକୁ ଜଣେ ବ୍ରାହ୍ମଣୀଙ୍କୁ ଲଗାଇଲେ, ତାଙ୍କ ନିଜ ଛୁଆକୁ କ୍ଷୀର ମିଳିଲା ନାହିଁ।
sickwoman|A sick, pregnant woman was in your care, and you did not protect her child.|एक बीमार गर्भवती स्त्री आपके भरोसे थी, और आपने उसके बच्चे की रक्षा नहीं की।|ଜଣେ ରୋଗୀ ଗର୍ଭବତୀ ସ୍ତ୍ରୀ ଆପଣଙ୍କ ଭରସାରେ ଥିଲେ, ଆପଣ ତାଙ୍କ ଛୁଆକୁ ରକ୍ଷା କଲେ ନାହିଁ।
wifedeposit|Out of greed you kept what a faithful wife had left in your care.|लालच में एक पतिव्रता स्त्री की धरोहर हड़प ली।|ଲୋଭରେ ଜଣେ ପତିବ୍ରତା ସ୍ତ୍ରୀଙ୍କ ଜିମା ଧନ ହଡ଼ପ କଲେ।
killanimals|You killed animals for money, the females too.|धन के लिए पशुओं को मारा, मादा पशुओं को भी।|ଧନ ପାଇଁ ପଶୁଙ୍କୁ ମାରିଲେ, ମାଈ ପଶୁଙ୍କୁ ମଧ୍ୟ।
pilgrimdeposit|You stole what a Brahmin living at a holy place had left in your care.|तीर्थ में रहने वाले एक ब्राह्मण की धरोहर चुरा ली।|ତୀର୍ଥରେ ରହୁଥିବା ଜଣେ ବ୍ରାହ୍ମଣଙ୍କ ଜିମା ଧନ ଚୋରି କଲେ।
prayedfed|You prayed at a holy place and gave food again and again.|पवित्र स्थान पर जप किया और बार-बार अन्न दान किया।|ପବିତ୍ର ସ୍ଥାନରେ ଜପ କଲେ ଓ ବାରମ୍ବାର ଅନ୍ନଦାନ କଲେ।
holyman|You insulted a holy man.|एक साधु का अपमान किया।|ଜଣେ ସାଧୁଙ୍କୁ ଅପମାନ କଲେ।
soldlearning|You bought and sold sacred knowledge.|ज्ञान को खरीदा और बेचा।|ଜ୍ଞାନକୁ କିଣାବିକା କଲେ।
somemerit|You did some good, and its fruit is measured.|कुछ पुण्य किया, और उसका फल भी उतना ही है।|କିଛି ପୁଣ୍ୟ କଲେ, ତା'ର ଫଳ ମଧ୍ୟ ସେତିକି।
brahmindaughter|You sinned with a Brahmin's daughter.|एक ब्राह्मण की कन्या के साथ पाप किया।|ଜଣେ ବ୍ରାହ୍ମଣଙ୍କ ଝିଅ ସହ ପାପ କଲେ।
temples|You built a temple of Shiva and a temple of Vishnu.|शिव का मंदिर और विष्णु का मंदिर बनवाया।|ଶିବଙ୍କ ମନ୍ଦିର ଓ ବିଷ୍ଣୁଙ୍କ ମନ୍ଦିର ତିଆରି କଲେ।
templeregret|Then you regretted it, and that regret costs you a son.|फिर इस पर पछताए, और उस पछतावे से संतान का सुख गया।|ପରେ ସେଥିପାଇଁ ପସ୍ତାଇଲେ, ସେଇ ପସ୍ତାଇବାରୁ ସନ୍ତାନ ସୁଖ ଗଲା।
vishnu|You were devoted to Vishnu.|विष्णु की भक्ति की।|ବିଷ୍ଣୁଙ୍କ ଭକ୍ତି କଲେ।
gavepoor|You did much good, gave to the poor and knew what was right.|बहुत पुण्य किया, गरीबों को दान दिया और धर्म को समझा।|ବହୁତ ପୁଣ୍ୟ କଲେ, ଗରିବଙ୍କୁ ଦାନ ଦେଲେ ଓ ଧର୍ମ ବୁଝିଲେ।
soldson|But you sold the son of a good woman.|पर एक भली स्त्री के बेटे को बेच दिया।|କିନ୍ତୁ ଜଣେ ଭଲ ସ୍ତ୍ରୀଙ୍କ ପୁଅକୁ ବିକିଦେଲେ।
hermitlife|You lived as an ascetic at a holy place.|तीर्थ में तपस्वी का जीवन जिया।|ତୀର୍ଥରେ ତପସ୍ୱୀ ଜୀବନ କାଟିଲେ।
deliberate|But you brought blame on yourself knowingly.|पर जान-बूझकर निंदा के काम किए।|କିନ୍ତୁ ଜାଣିଶୁଣି ନିନ୍ଦାର କାମ କଲେ।
oldprayer|Only in old age did you keep your daily prayers.|संध्या-पूजा केवल बुढ़ापे में की।|ସନ୍ଧ୍ୟା ପୂଜା କେବଳ ବୁଢ଼ା ବୟସରେ କଲେ।
insultsage|You insulted a sage.|एक ऋषि का अपमान किया।|ଜଣେ ଋଷିଙ୍କୁ ଅପମାନ କଲେ।
denydeposit|A Brahmin asked for what he had left with you, and you said you knew nothing of it.|ब्राह्मण ने अपनी धरोहर माँगी, तो कह दिया कि कुछ पता नहीं।|ଜଣେ ବ୍ରାହ୍ମଣ ନିଜ ଜିମା ଧନ ମାଗିଲେ, ଆପଣ କହିଲେ କିଛି ଜଣା ନାହିଁ।
otherswife|You slept with another man's wife at a holy place.|तीर्थ में पराई स्त्री से संबंध बनाया।|ତୀର୍ଥରେ ପର ସ୍ତ୍ରୀ ସହ ସମ୍ପର୍କ ରଖିଲେ।
gavenothing|You gave nothing to anyone.|किसी को कुछ दान नहीं दिया।|କାହାକୁ କିଛି ଦାନ ଦେଲେ ନାହିଁ।
rudraganga|You served Shiva for long on the bank of the Ganga. This is where your good comes from.|गंगा के तट पर बहुत समय शिव की सेवा की। आपका सुख यहीं से आता है।|ଗଙ୍ଗା କୂଳରେ ବହୁତ ଦିନ ଶିବଙ୍କ ସେବା କଲେ। ଆପଣଙ୍କ ସୁଖ ସେଇଠୁ ଆସେ।
beatkin|You struck a man of your own clan in the belly.|अपने कुल के एक व्यक्ति के पेट पर मारा।|ନିଜ କୁଳର ଜଣଙ୍କ ପେଟରେ ମାରିଲେ।
gavehorses|You gave away much gold, with horses and elephants.|बहुत सोना, घोड़े और हाथी दान किए।|ବହୁତ ସୁନା, ଘୋଡ଼ା ଓ ହାତୀ ଦାନ କଲେ।
tookhouse|You took away a Brahmin's house and land. That can hold back all of this good.|एक ब्राह्मण का घर और ज़मीन छीन ली। इससे यह सारा सुख रुक सकता है।|ଜଣେ ବ୍ରାହ୍ମଣଙ୍କ ଘର ଓ ଜମି ଛଡ଼ାଇ ନେଲେ। ଏଥିରୁ ଏ ସବୁ ସୁଖ ଅଟକି ଯାଇପାରେ।
blackmagic|You lived at Prayag and knew mantras, and used black magic to hurt your enemies' eyes.|प्रयाग में रहते हुए मंत्र जानते थे, और अभिचार से शत्रुओं की आँखों को पीड़ा दी।|ପ୍ରୟାଗରେ ରହି ମନ୍ତ୍ର ଜାଣିଥିଲେ, ଆଉ ଅଭିଚାର କରି ଶତ୍ରୁଙ୍କ ଆଖିକୁ ପୀଡ଼ା ଦେଲେ।
kindeposit|You kept what a woman of your own clan had left in your care.|अपने कुल की एक स्त्री की धरोहर हड़प ली।|ନିଜ କୁଳର ଜଣେ ସ୍ତ୍ରୀଙ୍କ ଜିମା ଧନ ହଡ଼ପ କଲେ।
gavehusband|Then you made gifts to her husband, and repented.|फिर उसके पति को दान दिया और पछताए।|ପରେ ତାଙ୍କ ସ୍ୱାମୀଙ୍କୁ ଦାନ ଦେଲେ ଓ ଅନୁତାପ କଲେ।
peahen|You killed a pregnant peahen in the forest.|वन में गर्भवती मोरनी को मारा।|ବଣରେ ଗର୍ଭବତୀ ମୟୂରୀକୁ ମାରିଲେ।
oldsins|But old sins also remain.|पर पुराने पाप भी शेष हैं।|କିନ୍ତୁ ପୁରୁଣା ପାପ ମଧ୍ୟ ବାକି ଅଛି।
insultholy|You spoke ill of a holy place.|तीर्थ की निंदा की।|ତୀର୍ଥର ନିନ୍ଦା କଲେ।
rudra|You served Shiva. This is where your good comes from.|शिव की सेवा की। आपका सुख यहीं से आता है।|ଶିବଙ୍କ ସେବା କଲେ। ଆପଣଙ୍କ ସୁଖ ସେଇଠୁ ଆସେ।
servedholy|You served at places of pilgrimage. This is where your good comes from.|तीर्थों की सेवा की। आपका सुख यहीं से आता है।|ତୀର୍ଥର ସେବା କଲେ। ଆପଣଙ୍କ ସୁଖ ସେଇଠୁ ଆସେ।
grace|The goodness of your last birth supports this one.|पिछले जन्म का पुण्य इस जन्म को सहारा देता है।|ଗତ ଜନ୍ମର ପୁଣ୍ୟ ଏ ଜନ୍ମକୁ ସାହାରା ଦିଏ।
killhermit|You killed an ascetic.|एक तपस्वी की हत्या की।|ଜଣେ ତପସ୍ୱୀଙ୍କୁ ହତ୍ୟା କଲେ।
thousandcows|You gave a thousand cows, horses, gold and grain, and fed Brahmins.|हज़ार गायें, घोड़े, सोना और अन्न दान किए, और ब्राह्मणों को भोजन कराया।|ହଜାରେ ଗାଈ, ଘୋଡ଼ା, ସୁନା ଓ ଶସ୍ୟ ଦାନ କଲେ, ଆଉ ବ୍ରାହ୍ମଣମାନଙ୍କୁ ଖୁଆଇଲେ।
widow|You made a widow pregnant.|एक विधवा को गर्भवती किया।|ଜଣେ ବିଧବାଙ୍କୁ ଗର୍ଭବତୀ କଲେ।
bathed|You served at holy places and bathed in their waters.|तीर्थों की सेवा की और वहाँ स्नान किया।|ତୀର୍ଥର ସେବା କଲେ ଓ ସେଠାରେ ସ୍ନାନ କଲେ।
gavecow|You gave a cow with devotion.|भक्ति से गाय दान की।|ଭକ୍ତିରେ ଗାଈ ଦାନ କଲେ।
insultguru|You insulted your teacher.|अपने गुरु की निंदा की।|ନିଜ ଗୁରୁଙ୍କ ନିନ୍ଦା କଲେ।
cat|Then you killed a cat and her kitten.|फिर एक बिल्ली को उसके बच्चे के साथ मारा।|ପରେ ଗୋଟିଏ ବିରାଡ଼ିକୁ ତା'ର ଛୁଆ ସହ ମାରିଲେ।
gaveworthy|You gave to worthy people.|योग्य लोगों को दान दिया।|ଯୋଗ୍ୟ ଲୋକଙ୍କୁ ଦାନ ଦେଲେ।
panchagavya|You purified yourself with panchagavya, the five products of the cow.|पंचगव्य लेकर अपने को शुद्ध किया।|ପଞ୍ଚଗବ୍ୟ ଖାଇ ନିଜକୁ ଶୁଦ୍ଧ କଲେ।
diedholy|You died at a holy place, and that gave you this good birth.|तीर्थ में देह छोड़ी, और उसी से यह अच्छा जन्म मिला।|ତୀର୍ଥରେ ଦେହ ଛାଡ଼ିଲେ, ସେଥିରୁ ଏ ଭଲ ଜନ୍ମ ମିଳିଲା।
hospitality|You honoured guests, and visited holy places again and again.|अतिथियों का आदर किया और बार-बार तीर्थ गए।|ଅତିଥିଙ୍କୁ ଆଦର କଲେ ଓ ବାରମ୍ବାର ତୀର୍ଥକୁ ଗଲେ।
nephewholy|You killed your sister's son at a holy place.|तीर्थ में अपनी बहन के बेटे की हत्या की।|ତୀର୍ଥରେ ନିଜ ଭଉଣୀର ପୁଅକୁ ହତ୍ୟା କଲେ।
refusedhusband|You were a wife, and did wrong at the time of union with your husband.|आप पत्नी थे, और पति के साथ मिलन के समय अनुचित व्यवहार किया।|ଆପଣ ପତ୍ନୀ ଥିଲେ, ଆଉ ସ୍ୱାମୀଙ୍କ ସହ ମିଳନ ସମୟରେ ଅନୁଚିତ ବ୍ୟବହାର କଲେ।
robbrahmin|You robbed a Brahmin.|एक ब्राह्मण का धन छीन लिया।|ଜଣେ ବ୍ରାହ୍ମଣଙ୍କ ଧନ ଛଡ଼ାଇ ନେଲେ।
theft|Out of greed you stole, from a Brahmin or a Shudra.|लालच में ब्राह्मण या शूद्र का धन चुराया।|ଲୋଭରେ ବ୍ରାହ୍ମଣ ବା ଶୂଦ୍ରଙ୍କ ଧନ ଚୋରି କଲେ।
rudracurse|You were cursed by Rudra on the Ganga, and that brought this birth.|गंगा पर रुद्र का शाप लगा, और उसी से यह जन्म मिला।|ଗଙ୍ଗାରେ ରୁଦ୍ରଙ୍କ ଅଭିଶାପ ଲାଗିଲା, ସେଥିରୁ ଏ ଜନ୍ମ ମିଳିଲା।
killwoman|You killed a woman, and did other such sins.|एक स्त्री की हत्या की और ऐसे ही दूसरे पाप किए।|ଜଣେ ସ୍ତ୍ରୀଙ୍କୁ ହତ୍ୟା କଲେ ଓ ଏମିତି ଅନ୍ୟ ପାପ କଲେ।
shiva2|You were devoted to Shiva.|शिव की भक्ति की।|ଶିବଙ୍କ ଭକ୍ତି କଲେ।
insultson|You insulted the son of a faithful wife.|एक पतिव्रता स्त्री के बेटे का अपमान किया।|ଜଣେ ପତିବ୍ରତା ସ୍ତ୍ରୀଙ୍କ ପୁଅକୁ ଅପମାନ କଲେ।
lamesage|You rode to Kurukshetra on a horse found in a great forest. At a Shiva temple there you met a lame sage, and served him for long.|बड़े वन में मिले एक घोड़े पर कुरुक्षेत्र गए। वहाँ शिव मंदिर में एक लँगड़े मुनि मिले, और उनकी बहुत सेवा की।|ବଡ଼ ବଣରେ ମିଳିଥିବା ଘୋଡ଼ାରେ କୁରୁକ୍ଷେତ୍ର ଗଲେ। ସେଠାରେ ଶିବ ମନ୍ଦିରରେ ଜଣେ ଛୋଟା ମୁନି ମିଳିଲେ, ତାଙ୍କର ବହୁତ ସେବା କଲେ।
`),
now: W(`
happy|You live in great happiness.|बहुत सुख मिलता है।|ବହୁତ ସୁଖ ମିଳେ।
rich|You are wealthy.|धन भरपूर रहता है।|ପ୍ରଚୁର ଧନ ରହେ।
ill|A long illness follows you.|लंबा रोग पीछा करता है।|ଲମ୍ବା ରୋଗ ପିଛା ଧରେ।
honour|Kings honour you.|राजा आपका सम्मान करते हैं।|ରାଜାମାନେ ଆପଣଙ୍କୁ ସମ୍ମାନ ଦିଅନ୍ତି।
sonworry|Worry over children stays with you.|संतान की चिंता बनी रहती है।|ସନ୍ତାନ ଚିନ୍ତା ଲାଗି ରହେ।
vehicles|Elephants, horses and riches are yours.|हाथी, घोड़े और संपत्ति मिलती है।|ହାତୀ, ଘୋଡ଼ା ଓ ସମ୍ପତ୍ତି ମିଳେ।
virtue|You have many good qualities.|आप में बहुत गुण हैं।|ଆପଣଙ୍କର ବହୁତ ଗୁଣ ଅଛି।
giver|You give freely.|आप खुलकर दान देते हैं।|ଆପଣ ଖୋଲା ହାତରେ ଦାନ ଦିଅନ୍ତି।
king|You become a king, or a king's minister.|राजा या राजा के मंत्री का पद मिलता है।|ରାଜା ବା ରାଜାଙ୍କ ମନ୍ତ୍ରୀ ପଦ ମିଳେ।
childless|You have no children.|संतान नहीं होती।|ସନ୍ତାନ ହୁଏ ନାହିଁ।
speaker|You speak well.|वाणी अच्छी है।|କଥା କହିବା ଭଲ।
proud|You are proud.|स्वभाव में अभिमान है।|ସ୍ୱଭାବରେ ଅହଙ୍କାର ଅଛି।
nochild|You have no child, or the child that is born does not live.|संतान नहीं होती, या होकर जीवित नहीं रहती।|ସନ୍ତାନ ହୁଏ ନାହିଁ, କିମ୍ବା ହୋଇ ବଞ୍ଚେ ନାହିଁ।
famous|Your name is known.|यश मिलता है।|ଯଶ ମିଳେ।
fair|You are fair, restless and a talker.|रंग गोरा, स्वभाव चंचल और बोलने में तेज़।|ରଙ୍ଗ ଗୋରା, ସ୍ୱଭାବ ଚଞ୍ଚଳ ଓ କଥାରେ ଧୁରନ୍ଧର।
clever|You are clever and see things clearly.|बुद्धि तेज़ और समझ साफ़ है।|ବୁଦ୍ଧି ତୀକ୍ଷ୍ଣ ଓ ବୁଝିବା ସ୍ପଷ୍ଟ।
sons|You have many sons.|बहुत से पुत्र होते हैं।|ଅନେକ ପୁଅ ହୁଅନ୍ତି।
oldjoy|Old age brings great happiness.|बुढ़ापे में बहुत सुख मिलता है।|ବୁଢ଼ା ବୟସରେ ବହୁତ ସୁଖ ମିଳେ।
enjoy|You enjoy the pleasures of life.|जीवन के सुख भोगने को मिलते हैं।|ଜୀବନର ସୁଖ ଭୋଗ କରିବାକୁ ମିଳେ।
angry|You are quick to anger.|क्रोध जल्दी आता है।|ଶୀଘ୍ର ରାଗ ଆସେ।
updown|You gain one moment and lose the next.|एक पल लाभ, दूसरे पल हानि।|କ୍ଷଣକେ ଲାଭ, କ୍ଷଣକେ କ୍ଷତି।
servants|You have many servants and look after them.|बहुत से सेवक हैं, और आप उनका पालन करते हैं।|ଅନେକ ସେବକ ଅଛନ୍ତି, ଆପଣ ସେମାନଙ୍କୁ ପାଳନ୍ତି।
riches|Money and grain come to you.|धन और अन्न मिलता है।|ଧନ ଓ ଶସ୍ୟ ମିଳେ।
pious|You live by dharma.|जीवन धर्म के अनुसार चलता है।|ଜୀବନ ଧର୍ମ ଅନୁସାରେ ଚାଲେ।
manychildren|You have many children.|बहुत संतान होती है।|ଅନେକ ସନ୍ତାନ ହୁଅନ୍ତି।
good|You do good deeds.|आप अच्छे कर्म करते हैं।|ଆପଣ ଭଲ କାମ କରନ୍ତି।
childdie|Children are born to you and die.|संतान होती है और मर जाती है।|ସନ୍ତାନ ହୁଅନ୍ତି ଓ ମରିଯାଆନ୍ତି।
chief|You are the head of your family.|आप कुल के मुखिया हैं।|ଆପଣ କୁଳର ମୁଖିଆ।
tb|You suffer the "king's disease", consumption (TB).|राजरोग, यानी क्षय (टीबी), होता है।|ରାଜରୋଗ, ଅର୍ଥାତ୍ ଯକ୍ଷ୍ମା (ଟିବି), ହୁଏ।
smallgiver|You give little.|दान कम करते हैं।|ଦାନ କମ୍ କରନ୍ତି।
noson|You have no son.|पुत्र नहीं होता।|ପୁଅ ହୁଏ ନାହିଁ।
longlife|You live long.|आयु लंबी है।|ଆୟୁ ଲମ୍ବା।
handsome|You are good-looking.|रूप सुंदर है।|ରୂପ ସୁନ୍ଦର।
feeds|You feed people in many places.|बहुत जगह लोगों को भोजन कराते हैं।|ଅନେକ ଜାଗାରେ ଲୋକଙ୍କୁ ଖୁଆନ୍ତି।
fatherjoy|Your father is a source of joy.|पिता से बहुत सुख मिलता है।|ବାପାଙ୍କଠାରୁ ବହୁତ ସୁଖ ମିଳେ।
calm|Your mind is at ease.|मन शांत रहता है।|ମନ ଶାନ୍ତ ରହେ।
women|You enjoy the company of many women.|बहुत स्त्रियों का भोग मिलता है।|ବହୁ ସ୍ତ୍ରୀଙ୍କ ଭୋଗ ମିଳେ।
smallwealth|Your own wealth is small.|अपना धन थोड़ा रहता है।|ନିଜ ଧନ ଅଳ୍ପ ରହେ।
shortlife|The life is short.|आयु कम है।|ଆୟୁ କମ୍।
poor|You have no wealth.|धन नहीं रहता।|ଧନ ରହେ ନାହିଁ।
minister|You are a king's minister.|राजा के मंत्री का पद मिलता है।|ରାଜାଙ୍କ ମନ୍ତ୍ରୀ ପଦ ମିଳେ।
likeking|You live like a king.|राजा जैसा जीवन मिलता है।|ରାଜା ଭଳି ଜୀବନ ମିଳେ।
grain|Your stores are full of grain.|अन्न के भंडार भरे रहते हैं।|ଶସ୍ୟର ଭଣ୍ଡାର ଭରି ରହେ।
bile|Your body runs to too much bile.|शरीर में पित्त अधिक रहता है।|ଶରୀରରେ ପିତ୍ତ ଅଧିକ ରହେ।
abovefather|You rise above your father.|पिता से भी ऊँचा स्थान मिलता है।|ବାପାଙ୍କଠାରୁ ମଧ୍ୟ ଉଚ୍ଚ ସ୍ଥାନ ମିଳେ।
victory|You win everywhere.|हर जगह जीत मिलती है।|ସବୁଠି ଜିତ ମିଳେ।
twodaughters|If any live, they are two daughters.|जीवित रहें तो दो बेटियाँ।|ବଞ୍ଚିଲେ ଦୁଇ ଝିଅ।
trick|There is deceit in you.|स्वभाव में छल है।|ସ୍ୱଭାବରେ ଛଳ ଅଛି।
sudden|Worry strikes suddenly in the middle of happiness.|सुख के बीच अचानक चिंता आ जाती है।|ସୁଖ ଭିତରେ ହଠାତ୍ ଚିନ୍ତା ଆସେ।
strong|You are very strong.|बल बहुत है।|ବଳ ବହୁତ।
stout|You are heavily built.|शरीर भारी है।|ଶରୀର ଭାରୀ।
sonsorrow|Children bring you sorrow.|संतान से दुख मिलता है।|ସନ୍ତାନଠାରୁ ଦୁଃଖ ମିଳେ।
sonsdie|Sons are not born, or do not live.|पुत्र नहीं होते, या जीवित नहीं रहते।|ପୁଅ ହୁଅନ୍ତି ନାହିଁ, କିମ୍ବା ବଞ୍ଚନ୍ତି ନାହିଁ।
daughters|Daughters are born to you, one, two or three.|बेटियाँ होती हैं, एक, दो या तीन।|ଝିଅ ହୁଅନ୍ତି, ଜଣେ, ଦୁଇ ବା ତିନି।
sonorill|You worry over children, or fall ill.|संतान की चिंता रहती है, या रोग होता है।|ସନ୍ତାନ ଚିନ୍ତା ରହେ, କିମ୍ବା ରୋଗ ହୁଏ।
smallgain|Your gains are small.|लाभ थोड़ा होता है।|ଲାଭ ଅଳ୍ପ ହୁଏ।
skilled|You are skilled in many things.|बहुत से कामों में निपुणता है।|ଅନେକ କାମରେ ଦକ୍ଷତା ଅଛି।
selfwill|You do as you please.|आप अपनी मर्ज़ी से चलते हैं।|ଆପଣ ନିଜ ଇଚ୍ଛାରେ ଚାଲନ୍ତି।
restless|You are always restless and playful.|मन सदा चंचल और खेल-कूद में रहता है।|ମନ ସବୁବେଳେ ଚଞ୍ଚଳ ଓ ଖେଳରେ ଥାଏ।
prosper|You prosper all your life.|जीवन भर समृद्धि रहती है।|ଜୀବନସାରା ସମୃଦ୍ଧି ରହେ।
prison|Punishment, prison and great suffering come.|दंड, कैद और बड़ा दुख मिलता है।|ଦଣ୍ଡ, ଜେଲ୍ ଓ ବଡ଼ ଦୁଃଖ ମିଳେ।
nojoy|Happiness never comes.|सुख कभी नहीं मिलता।|ସୁଖ କେବେ ମିଳେ ନାହିଁ।
nochildjoy|Neither sons nor daughters bring you joy.|न पुत्र से सुख, न पुत्री से।|ପୁଅଠାରୁ ସୁଖ ନାହିଁ, ଝିଅଠାରୁ ମଧ୍ୟ ନାହିଁ।
nobrother|You lose your brothers.|भाई नहीं रहते।|ଭାଇ ରହନ୍ତି ନାହିଁ।
miser|You are a miser.|स्वभाव में कंजूसी है।|ସ୍ୱଭାବରେ କୃପଣତା ଅଛି।
merry|You love laughter and fun.|हँसी-मज़ाक प्रिय है।|ହସଖୁସି ପ୍ରିୟ।
lust|Desire is strong in you.|काम-वासना प्रबल है।|କାମନା ପ୍ରବଳ।
learned|You are learned.|विद्या मिलती है।|ବିଦ୍ୟା ମିଳେ।
grandchildren|You see sons and grandsons.|पुत्र और पौत्र का सुख मिलता है।|ପୁଅ ଓ ନାତିଙ୍କ ସୁଖ ମିଳେ।
father|Your father suffers.|पिता को कष्ट होता है।|ବାପାଙ୍କୁ କଷ୍ଟ ହୁଏ।
evil|Your mind turns to evil: ungrateful, wicked, without virtue.|मन पाप की ओर जाता है: कृतघ्न, दुष्ट और गुणहीन।|ମନ ପାପ ଆଡ଼କୁ ଯାଏ: କୃତଘ୍ନ, ଦୁଷ୍ଟ ଓ ଗୁଣହୀନ।
evenmid|Middle life is even, neither good nor bad.|जीवन का मध्य भाग सम रहता है, न अच्छा न बुरा।|ଜୀବନର ମଝି ଭାଗ ସମାନ ରହେ, ନା ଭଲ ନା ଖରାପ।
endsad|The end of life is unhappy.|जीवन के अंत में दुख है।|ଜୀବନର ଶେଷରେ ଦୁଃଖ ଅଛି।
emperor|You are an emperor, equal to Vishnu.|विष्णु के समान चक्रवर्ती राजा।|ବିଷ୍ଣୁଙ୍କ ସମାନ ଚକ୍ରବର୍ତ୍ତୀ ରାଜା।
deeds|You get much done.|आप बहुत काम करते हैं।|ଆପଣ ବହୁତ କାମ କରନ୍ତି।
brotherworry|You worry over your brothers.|भाइयों की चिंता रहती है।|ଭାଇମାନଙ୍କ ଚିନ୍ତା ରହେ।
bigeyes|You have large eyes.|आँखें बड़ी हैं।|ଆଖି ବଡ଼।
youthjoy|Youth is happy.|जवानी सुख में बीतती है।|ଯୌବନ ସୁଖରେ କଟେ।
yogi|You are a great yogi, or enjoy royal fortune.|महायोगी बनते हैं, या राजयोग भोगते हैं।|ମହାଯୋଗୀ ହୁଅନ୍ତି, କିମ୍ବା ରାଜଯୋଗ ଭୋଗ କରନ୍ତି।
woundmark|There is the mark of a wound on your body.|शरीर पर घाव का निशान है।|ଶରୀରରେ ଘାଆର ଦାଗ ଅଛି।
windblood|Disorders of wind and blood give you pain.|वात और रक्त के रोग से पीड़ा होती है।|ବାତ ଓ ରକ୍ତ ରୋଗରୁ ପୀଡ଼ା ହୁଏ।
windbile|Wind and bile trouble you, with some phlegm.|वात और पित्त सताते हैं, थोड़ा कफ भी।|ବାତ ଓ ପିତ୍ତ କଷ୍ଟ ଦିଏ, କିଛି କଫ ମଧ୍ୟ।
wicked|Your mind is wicked.|मन दुष्ट है।|ମନ ଦୁଷ୍ଟ।
whitelep|You suffer white leprosy (white patches on the skin).|सफ़ेद कोढ़ (त्वचा पर सफ़ेद दाग) होता है।|ଧଳା କୁଷ୍ଠ (ଚମଡ଼ାରେ ଧଳା ଦାଗ) ହୁଏ।
weak|You are weak and your mind wavers.|शरीर दुर्बल और मन डगमग रहता है।|ଶରୀର ଦୁର୍ବଳ ଓ ମନ ଅସ୍ଥିର ରହେ।
wander2|You wander without aim.|बिना लक्ष्य भटकना पड़ता है।|ବିନା ଲକ୍ଷ୍ୟରେ ବୁଲିବାକୁ ପଡ଼େ।
wander|You are always travelling in foreign lands.|सदा परदेस में भटकना पड़ता है।|ସବୁବେଳେ ବିଦେଶରେ ବୁଲିବାକୁ ପଡ଼େ।
waistmark|There is a mark at your waist.|कमर पर एक निशान है।|ଅଣ୍ଟାରେ ଗୋଟିଏ ଚିହ୍ନ ଅଛି।
truthful|You are truthful and in control of yourself.|सत्य बोलते हैं और इंद्रियाँ वश में हैं।|ସତ୍ୟ କହନ୍ତି ଓ ଇନ୍ଦ୍ରିୟ ବଶରେ ଅଛି।
throat|You suffer disease of the throat.|गले का रोग होता है।|ଗଳା ରୋଗ ହୁଏ।
threedie|Three of your children die.|तीन संतानें मर जाती हैं।|ତିନି ସନ୍ତାନ ମରିଯାଆନ୍ତି।
thinhair|Your hair is thin.|बाल कम हैं।|ବାଳ କମ୍।
thin|You are thin.|शरीर दुबला है।|ଶରୀର ପତଳା।
tb7|You suffer the "king's disease", consumption (TB), for seven births.|सात जन्मों तक राजरोग, यानी क्षय (टीबी), होता है।|ସାତ ଜନ୍ମ ଯାଏ ରାଜରୋଗ, ଅର୍ଥାତ୍ ଯକ୍ଷ୍ମା (ଟିବି), ହୁଏ।
sweettongue|You speak sweetly.|बोली मीठी है।|କଥା ମିଠା।
suddensorrow|Sorrow comes suddenly, from the last birth.|पिछले जन्म के कारण अचानक दुख आता है।|ଗତ ଜନ୍ମ ଯୋଗୁଁ ହଠାତ୍ ଦୁଃଖ ଆସେ।
strugglemoney|Money and grain are always a struggle.|धन और अन्न का कष्ट रहता है।|ଧନ ଓ ଶସ୍ୟର କଷ୍ଟ ରହେ।
stillborn|Some children are stillborn.|कोई संतान मरी हुई जन्म लेती है।|କେହି କେହି ସନ୍ତାନ ମୃତ ଜନ୍ମ ହୁଅନ୍ତି।
spend|Spending keeps you worried.|खर्च की चिंता रहती है।|ଖର୍ଚ୍ଚର ଚିନ୍ତା ରହେ।
sorrows|Many kinds of sorrow come.|कई तरह के दुख आते हैं।|ନାନା ପ୍ରକାର ଦୁଃଖ ଆସେ।
sonwife|Your son and your wife bring you sorrow.|पुत्र और पत्नी से दुख मिलता है।|ପୁଅ ଓ ପତ୍ନୀଙ୍କଠାରୁ ଦୁଃଖ ମିଳେ।
sonortb|You worry over children, or suffer consumption (TB).|संतान की बड़ी चिंता रहती है, या क्षय (टीबी) होता है।|ସନ୍ତାନର ବଡ଼ ଚିନ୍ତା ରହେ, କିମ୍ବା ଯକ୍ଷ୍ମା (ଟିବି) ହୁଏ।
sondeath|The death of a son brings great grief.|पुत्र की मृत्यु से भारी शोक होता है।|ପୁଅର ମୃତ୍ୟୁରୁ ଭାରୀ ଶୋକ ହୁଏ।
sometimes|Sometimes sons and money bring sorrow.|कभी-कभी पुत्र और धन से दुख होता है।|ବେଳେବେଳେ ପୁଅ ଓ ଧନରୁ ଦୁଃଖ ହୁଏ।
someeven|Because of the cows you gave, some happiness and an even mind remain.|उस गोदान के कारण कुछ सुख और मन की समता बनी रहती है।|ସେଇ ଗୋଦାନ ଯୋଗୁଁ କିଛି ସୁଖ ଓ ମନର ସମତା ରହେ।
softeyes|Your eyes are gentle.|आँखें कोमल हैं।|ଆଖି କୋମଳ।
soft|Your words are gentle.|बोली कोमल है।|କଥା କୋମଳ।
sicklychild|You have no child, or a child who is always ill.|संतान नहीं होती, या सदा रोगी रहती है।|ସନ୍ତାନ ହୁଏ ନାହିଁ, କିମ୍ବା ସବୁବେଳେ ରୋଗୀ ରହେ।
shiva|You worship Shiva.|आप शिव की पूजा करते हैं।|ଆପଣ ଶିବଙ୍କ ପୂଜା କରନ୍ତି।
servant|You are always someone's servant.|सदा दूसरों की नौकरी करनी पड़ती है।|ସବୁବେଳେ ପରର ଚାକିରି କରିବାକୁ ପଡ଼େ।
selfish|You look after your own interests first.|पहले अपना काम देखते हैं।|ଆଗେ ନିଜ କାମ ଦେଖନ୍ତି।
sadjoy|Even in happiness you feel low.|सुख में भी मन उदास रहता है।|ସୁଖରେ ମଧ୍ୟ ମନ ଉଦାସ ରହେ।
ruler|You rule land and lead armies.|देश पर राज और सेना का नेतृत्व मिलता है।|ଦେଶ ଉପରେ ଶାସନ ଓ ସେନାର ନେତୃତ୍ୱ ମିଳେ।
ruin|It destroys your father, your mother, yourself and your family line.|यह पिता, माता, स्वयं और पूरे वंश का नाश करता है।|ଏହା ବାପା, ମାଆ, ନିଜର ଓ ପୂରା ବଂଶର ନାଶ କରେ।
round|You are round in build.|शरीर गोल-मटोल है।|ଶରୀର ଗୋଲଗାଲ।
richwife|Your wife is wealthy, and you are still unhappy.|पत्नी धनी होती है, फिर भी दुख रहता है।|ପତ୍ନୀ ଧନୀ ହୁଅନ୍ତି, ତଥାପି ଦୁଃଖ ରହେ।
restmiscarry|Two or three daughters live. The other pregnancies end in miscarriage.|दो या तीन बेटियाँ रहती हैं। बाकी गर्भ गिर जाते हैं।|ଦୁଇ ବା ତିନି ଝିଅ ରହନ୍ତି। ବାକି ଗର୍ଭ ନଷ୍ଟ ହୁଏ।
respect|You have greatness and respect.|बड़ाई और मान मिलता है।|ବଡ଼ପଣ ଓ ମାନ ମିଳେ।
quickanger|Anger comes suddenly and cools quickly.|क्रोध अचानक आता है और जल्दी शांत होता है।|ରାଗ ହଠାତ୍ ଆସେ ଓ ଶୀଘ୍ର ଶାନ୍ତ ହୁଏ।
poison|Sweet words are on your lips and poison is in your heart.|मुँह में मीठे बोल, हृदय में विष।|ମୁହଁରେ ମିଠା କଥା, ହୃଦୟରେ ବିଷ।
pleasure|You love luxury.|भोग-विलास प्रिय है।|ଭୋଗବିଳାସ ପ୍ରିୟ।
pilgrim|You always long to visit holy places.|सदा तीर्थ जाने की इच्छा रहती है।|ସବୁବେଳେ ତୀର୍ଥ ଯିବାର ଇଚ୍ଛା ରହେ।
paralysis|You suffer paralysis on one side.|शरीर के एक तरफ़ लकवा होता है।|ଶରୀରର ଗୋଟିଏ ପଟେ ପକ୍ଷାଘାତ ହୁଏ।
owndoing|You do your work yourself.|अपना काम खुद करते हैं।|ନିଜ କାମ ନିଜେ କରନ୍ତି।
onetwochildren|You have one or two children.|एक या दो संतान होती हैं।|ଗୋଟିଏ ବା ଦୁଇଟି ସନ୍ତାନ ହୁଅନ୍ତି।
onetwo|By luck one or two remain. The rest surely die.|भाग्य से एक या दो रहते हैं, बाकी मर जाते हैं।|ଭାଗ୍ୟରୁ ଗୋଟିଏ ବା ଦୁଇଟି ରହନ୍ତି, ବାକି ମରିଯାଆନ୍ତି।
oldworry|Old age brings many worries over illness and money.|बुढ़ापे में रोग और धन की बहुत चिंता रहती है।|ବୁଢ଼ା ବୟସରେ ରୋଗ ଓ ଧନର ବହୁତ ଚିନ୍ତା ରହେ।
oldsons|In old age, sons and grandsons bring great sorrow.|बुढ़ापे में पुत्र और पौत्र से बड़ा दुख मिलता है।|ବୁଢ଼ା ବୟସରେ ପୁଅ ଓ ନାତିଙ୍କଠାରୁ ବଡ଼ ଦୁଃଖ ମିଳେ।
obstacles|Something always blocks your gains.|लाभ में बाधा आती रहती है।|ଲାଭରେ ବାଧା ଆସୁଥାଏ।
nosibling|You have no brother, or he dies early.|भाई नहीं होता, या जल्दी मर जाता है।|ଭାଇ ହୁଅନ୍ତି ନାହିଁ, କିମ୍ବା ଶୀଘ୍ର ମରିଯାଆନ୍ତି।
nobrotherdark|Or you lose your brothers, and your mind turns dark.|या भाई नहीं रहते और मन तामसी हो जाता है।|କିମ୍ବା ଭାଇ ରହନ୍ତି ନାହିଁ ଓ ମନ ତାମସିକ ହୋଇଯାଏ।
nightblind|You cannot see at night.|रात में दिखाई नहीं देता।|ରାତିରେ ଦେଖାଯାଏ ନାହିଁ।
mothersuffer|Your mother suffers.|माता को कष्ट होता है।|ମାଆଙ୍କୁ କଷ୍ଟ ହୁଏ।
mole|You have a mole on the arm, belly, thigh, back or private parts.|बाँह, पेट, जाँघ, पीठ या गुप्त अंग पर तिल है।|ବାହୁ, ପେଟ, ଜଙ୍ଘ, ପିଠି ବା ଗୁପ୍ତ ଅଙ୍ଗରେ ତିଳ ଅଛି।
modestjoy|You are happy on limited means.|थोड़े धन में सुख मिलता है।|ଅଳ୍ପ ଧନରେ ସୁଖ ମିଳେ।
modest|You feel shame easily.|स्वभाव में लज्जा है।|ସ୍ୱଭାବରେ ଲଜ୍ଜା ଅଛି।
miscarry|Pregnancies end in miscarriage.|गर्भ गिर जाते हैं।|ଗର୍ଭ ନଷ୍ଟ ହୁଏ।
midtrouble|Middle life brings misfortune.|जीवन के मध्य में विपत्ति आती है।|ଜୀବନର ମଝିରେ ବିପଦ ଆସେ।
merit|Only merit keeps the child alive.|बालक केवल पुण्य से जीवित रहता है।|ପିଲା କେବଳ ପୁଣ୍ୟ ବଳରେ ବଞ୍ଚେ।
marks|Your body has every good sign.|शरीर पर सभी शुभ लक्षण हैं।|ଶରୀରରେ ସବୁ ଶୁଭ ଲକ୍ଷଣ ଅଛି।
lucky|You are fortunate.|भाग्य अच्छा है।|ଭାଗ୍ୟ ଭଲ।
lowborn|Even born in a poor family, you rise to be a king.|छोटे कुल में जन्म लेकर भी राजा जैसा पद मिलता है।|ଛୋଟ କୁଳରେ ଜନ୍ମ ହୋଇ ମଧ୍ୟ ରାଜା ଭଳି ପଦ ମିଳେ।
lostplace|You lose your position, and lose in conflict, again and again.|पद छिनता है और लड़ाई में बार-बार हार होती है।|ପଦ ଚାଲିଯାଏ ଓ ଲଢ଼େଇରେ ବାରମ୍ବାର ହାରନ୍ତି।
losspain|Money is lost and great pain comes.|धन नष्ट होता है और बड़ा कष्ट आता है।|ଧନ ନଷ୍ଟ ହୁଏ ଓ ବଡ଼ କଷ୍ଟ ଆସେ।
longing|Your wife always longs for a son.|पत्नी सदा पुत्र के लिए तरसती है।|ପତ୍ନୀ ସବୁବେଳେ ପୁଅ ପାଇଁ ଝୁରନ୍ତି।
liberation|You reach final freedom in the seventh birth.|सातवें जन्म में मोक्ष मिलता है।|ସପ୍ତମ ଜନ୍ମରେ ମୋକ୍ଷ ମିଳେ।
leper|Or you suffer leprosy.|या कोढ़ होता है।|କିମ୍ବା କୁଷ୍ଠ ହୁଏ।
laterpain|Later comes sorrow.|आगे चलकर दुख आता है।|ପରେ ଦୁଃଖ ଆସେ।
kinworry|Some worry or illness comes, from brothers and relatives.|भाई-बंधुओं के कारण कुछ चिंता या रोग आता है।|ଭାଇବନ୍ଧୁଙ୍କ ଯୋଗୁଁ କିଛି ଚିନ୍ତା ବା ରୋଗ ଆସେ।
kingservant|You serve a great king.|बड़े राजा की सेवा में रहते हैं।|ବଡ଼ ରାଜାଙ୍କ ସେବାରେ ରହନ୍ତି।
kinfriends|Relatives and friends surround you.|बंधु और मित्र साथ रहते हैं।|ବନ୍ଧୁବାନ୍ଧବ ସାଥିରେ ରହନ୍ତି।
karna|You are as generous as Karna, and welcome everywhere.|कर्ण जैसे दानी, और हर जगह स्वागत होता है।|କର୍ଣ୍ଣଙ୍କ ଭଳି ଦାନୀ, ଆଉ ସବୁଠି ସ୍ୱାଗତ ହୁଏ।
joyworry|Happy one moment, worried the next.|एक पल सुख, दूसरे पल चिंता।|କ୍ଷଣକେ ସୁଖ, କ୍ଷଣକେ ଚିନ୍ତା।
joytoall|You bring joy to everyone.|आप सबको आनंद देते हैं।|ଆପଣ ସମସ୍ତଙ୍କୁ ଆନନ୍ଦ ଦିଅନ୍ତି।
joynowealth|You have happiness but no wealth.|सुख मिलता है, पर धन नहीं।|ସୁଖ ମିଳେ, କିନ୍ତୁ ଧନ ନୁହେଁ।
indra|You are a king equal to Indra.|इंद्र के समान राजा।|ଇନ୍ଦ୍ରଙ୍କ ସମାନ ରାଜା।
illpoor|You are ill, or without wealth.|रोग रहता है, या धन नहीं रहता।|ରୋଗ ରହେ, କିମ୍ବା ଧନ ରହେ ନାହିଁ।
illorsonless|You are ill, or have no son.|रोग रहता है, या पुत्र नहीं होता।|ରୋଗ ରହେ, କିମ୍ବା ପୁଅ ହୁଏ ନାହିଁ।
illifchild|If you do get a child, great illness comes to you.|संतान हो भी जाए तो बड़ा रोग लगता है।|ସନ୍ତାନ ହେଲେ ମଧ୍ୟ ବଡ଼ ରୋଗ ହୁଏ।
ifwoman|A woman with this pattern is weak, ill and unhappy over her son.|स्त्री के लिए: शरीर दुर्बल, रोग, और पुत्र के कारण दुख।|ସ୍ତ୍ରୀଙ୍କ ପାଇଁ: ଶରୀର ଦୁର୍ବଳ, ରୋଗ, ଓ ପୁଅ ଯୋଗୁଁ ଦୁଃଖ।
ifsurvive|If the child survives, it lives happily, like a king.|बच जाए तो राजा जैसा सुखी जीवन मिलता है।|ବଞ୍ଚିଗଲେ ରାଜା ଭଳି ସୁଖୀ ଜୀବନ ମିଳେ।
hurtkin|You hurt your sons, your wife and your friends.|पुत्र, पत्नी और मित्रों को दुख देते हैं।|ପୁଅ, ପତ୍ନୀ ଓ ବନ୍ଧୁଙ୍କୁ ଦୁଃଖ ଦିଅନ୍ତି।
hunch|Or the back is bent.|या पीठ कुबड़ी होती है।|କିମ୍ବା ପିଠି କୁବ୍ଜ ହୁଏ।
honoursome|Kings give you some honour.|राजा से कुछ सम्मान मिलता है।|ରାଜାଙ୍କଠାରୁ କିଛି ସମ୍ମାନ ମିଳେ।
hipmark|There is some mark at your hip.|कूल्हे पर कोई निशान है।|କଟିରେ କିଛି ଚିହ୍ନ ଅଛି।
helpful|You help others.|आप दूसरों की मदद करते हैं।|ଆପଣ ଅନ୍ୟମାନଙ୍କୁ ସାହାଯ୍ୟ କରନ୍ତି।
hatesfamily|You turn against your wife and sons, again and again.|पत्नी और पुत्रों से बार-बार द्वेष होता है।|ପତ୍ନୀ ଓ ପୁଅଙ୍କ ସହ ବାରମ୍ବାର ଶତ୍ରୁତା ହୁଏ।
hardconceive|Conceiving a child is hard for both husband and wife.|गर्भ ठहरने में पति-पत्नी दोनों को कष्ट होता है।|ଗର୍ଭ ଧାରଣରେ ସ୍ୱାମୀ-ସ୍ତ୍ରୀ ଦୁହିଁଙ୍କୁ କଷ୍ଟ ହୁଏ।
halfhonour|Kings give you half the honour you deserve.|राजा से आधा सम्मान मिलता है।|ରାଜାଙ୍କଠାରୁ ଅଧା ସମ୍ମାନ ମିଳେ।
grief|Grief follows you.|शोक साथ रहता है।|ଶୋକ ସାଥିରେ ରହେ।
greatman|You are a great person.|आप महान व्यक्ति हैं।|ଆପଣ ମହାନ ବ୍ୟକ୍ତି।
gems|Your house is full of gold and jewels.|घर सोने और रत्नों से भरा रहता है।|ଘର ସୁନା ଓ ରତ୍ନରେ ଭରି ରହେ।
fruitless|If none of this comes, the Brahmin's house is the reason.|यह फल न मिले, तो कारण वह ब्राह्मण का घर है।|ଏ ଫଳ ନ ମିଳିଲେ, କାରଣ ସେଇ ବ୍ରାହ୍ମଣଙ୍କ ଘର।
forget|You remember a thing and forget it the next moment.|बात याद आती है और अगले पल भूल जाती है।|କଥା ମନେ ପଡ଼େ ଓ ପରକ୍ଷଣରେ ଭୁଲି ଯାଏ।
foolish|You are poor and foolish.|निर्धनता और मूर्खता मिलती है।|ଦାରିଦ୍ର୍ୟ ଓ ମୂର୍ଖତା ମିଳେ।
butrich|If good planets also hold houses 1, 4, 5, 7, 9 or 10, you are happy and rich.|शुभ ग्रह भाव 1, 4, 5, 7, 9 या 10 में भी हों, तो सुख और धन मिलता है।|ଶୁଭ ଗ୍ରହ ଭାବ 1, 4, 5, 7, 9 ବା 10 ରେ ମଧ୍ୟ ଥିଲେ, ସୁଖ ଓ ଧନ ମିଳେ।
foes|Your enemies still frighten you.|शत्रुओं का भय फिर भी रहता है।|ତଥାପି ଶତ୍ରୁଙ୍କ ଭୟ ରହେ।
fierce|You are fierce.|स्वभाव उग्र है।|ସ୍ୱଭାବ ଉଗ୍ର।
fever|You die of a severe mixed fever (sannipata).|मृत्यु सन्निपात ज्वर से होती है।|ସନ୍ନିପାତ ଜ୍ୱରରେ ମୃତ୍ୟୁ ହୁଏ।
fear|You live in fear.|भय बना रहता है।|ଭୟ ଲାଗି ରହେ।
fatherwomb|Your father suffered while you were in the womb.|जब आप गर्भ में थे, पिता को पीड़ा हुई।|ଆପଣ ଗର୍ଭରେ ଥିବାବେଳେ ବାପାଙ୍କୁ ପୀଡ଼ା ହେଲା।
farsight|You think far ahead.|आप दूर की सोचते हैं।|ଆପଣ ଦୂରକୁ ଭାବନ୍ତି।
fairthin|You are fair and thin.|रंग गोरा और शरीर दुबला है।|ରଙ୍ଗ ଗୋରା ଓ ଶରୀର ପତଳା।
eyes|Your eyes give you pain, and your sight weakens day by day.|आँखों में पीड़ा रहती है और नज़र दिन-दिन घटती है।|ଆଖିରେ ପୀଡ଼ା ରହେ ଓ ଦୃଷ୍ଟି ଦିନକୁ ଦିନ କମେ।
even|You treat friend and enemy alike.|मित्र और शत्रु आपके लिए समान हैं।|ବନ୍ଧୁ ଓ ଶତ୍ରୁ ଆପଣଙ୍କ ପାଇଁ ସମାନ।
endwealth|Wealth comes at the end.|अंत में धन मिलता है।|ଶେଷରେ ଧନ ମିଳେ।
endless|Then some trouble comes, and at the end the fruit is less.|फिर कुछ कष्ट आता है, और अंत में फल कम होता है।|ପରେ କିଛି କଷ୍ଟ ଆସେ, ଶେଷରେ ଫଳ କମ୍ ହୁଏ।
empty|Your mind goes blank.|मन शून्य हो जाता है।|ମନ ଶୂନ୍ୟ ହୋଇଯାଏ।
earlyjoy|Early and middle life are happy.|जीवन का पहला और मध्य भाग सुखी है।|ଜୀବନର ପ୍ରଥମ ଓ ମଝି ଭାଗ ସୁଖର।
diesix|A son who is born dies at 6 or 8.|पुत्र होकर 6 या 8 वर्ष की आयु में मर जाता है।|ପୁଅ ହୋଇ 6 ବା 8 ବର୍ଷରେ ମରିଯାଏ।
diesganga|You die by the Ganga.|मृत्यु गंगा तट पर होती है।|ଗଙ୍ଗା କୂଳରେ ମୃତ୍ୟୁ ହୁଏ।
diarrhoea|The bowels are always loose.|दस्त का रोग रहता है।|ଝାଡ଼ା ରୋଗ ରହେ।
dearkin|Your parents' families love you most.|माता और पिता के कुल में सबसे प्रिय।|ମାଆ ଓ ବାପାଙ୍କ କୁଳରେ ସବୁଠୁ ପ୍ରିୟ।
daughtersonly|If children come, they are daughters.|संतान हो तो बेटियाँ ही होती हैं।|ସନ୍ତାନ ହେଲେ ଝିଅ ହିଁ ହୁଅନ୍ତି।
dark|Your mind has a dark side.|मन तामसी है।|ମନ ତାମସିକ।
cruel|You are hard, and crush your enemies.|स्वभाव कठोर है, और शत्रु कुचले जाते हैं।|ସ୍ୱଭାବ କଠୋର, ଶତ୍ରୁ ଦଳି ହୋଇଯାଆନ୍ତି।
crookeyes|Your eyes are crooked.|आँखें टेढ़ी हैं।|ଆଖି ବଙ୍କା।
crooked|You are crooked in your dealings.|व्यवहार में कुटिलता है।|ବ୍ୟବହାରରେ କୁଟିଳତା ଅଛି।
crippled|Old age leaves you helpless.|बुढ़ापे में अंग काम नहीं करते।|ବୁଢ଼ା ବୟସରେ ଅଙ୍ଗ କାମ କରେ ନାହିଁ।
childhoodsad|Childhood is unhappy.|बचपन में दुख मिलता है।|ପିଲାଦିନେ ଦୁଃଖ ମିଳେ।
childhoodill|You are ill in childhood.|बचपन में रोग रहता है।|ପିଲାଦିନେ ରୋଗ ରହେ।
childdielater|A child that is born is lost in time.|संतान होकर समय के साथ नष्ट हो जाती है।|ସନ୍ତାନ ହୋଇ ସମୟ ସହ ନଷ୍ଟ ହୁଏ।
charming|You are charming.|स्वभाव मनमोहक है।|ସ୍ୱଭାବ ମନମୋହକ।
builds|You build houses, wells, monasteries and ponds, and plant trees.|भवन, कुएँ, मठ और तालाब बनवाते हैं, और पेड़ लगाते हैं।|ଘର, କୂଅ, ମଠ ଓ ପୋଖରୀ ତିଆରି କରନ୍ତି, ଆଉ ଗଛ ଲଗାନ୍ତି।
brotherson|You worry over a brother and a son.|भाई और पुत्र की चिंता रहती है।|ଭାଇ ଓ ପୁଅର ଚିନ୍ତା ରହେ।
bodyregret|Your body suffers for the regret you felt.|उस पछतावे के कारण शरीर को कष्ट होता है।|ସେଇ ପସ୍ତାଇବା ଯୋଗୁଁ ଶରୀରକୁ କଷ୍ଟ ହୁଏ।
bodypain|Your body is in great pain.|शरीर में बहुत पीड़ा रहती है।|ଶରୀରରେ ବହୁତ ପୀଡ଼ା ରହେ।
boast|You boast.|स्वभाव में दिखावा है।|ସ୍ୱଭାବରେ ଦେଖେଇ ହେବା ଅଛି।
bigpain|It brings great suffering.|यह बड़ा कष्ट देता है।|ଏହା ବଡ଼ କଷ୍ଟ ଦିଏ।
beggar|You eat other people's bread.|दूसरों का दिया खाना पड़ता है।|ପରର ଦିଆ ଖାଇବାକୁ ପଡ଼େ।
agitation|Your mind is troubled.|मन बेचैन रहता है।|ମନ ବ୍ୟାକୁଳ ରହେ।
againill|Illness returns again and again.|रोग बार-बार लौटता है।|ରୋଗ ବାରମ୍ବାର ଫେରେ।
worships|You worship the gods.|आप देवताओं की पूजा करते हैं।|ଆପଣ ଦେବତାଙ୍କ ପୂଜା କରନ୍ତି।
kubera|You are as rich as Kubera.|कुबेर जैसा धन मिलता है।|କୁବେରଙ୍କ ଭଳି ଧନ ମିଳେ।
`),
age: W(`
greatjoy|great happiness|बहुत सुख|ବହୁତ ସୁଖ
kubera|a king, or honoured by kings, as rich as Kubera|राजा या राजा से सम्मानित, कुबेर जैसा धन|ରାଜା ବା ରାଜାଙ୍କଠାରୁ ସମ୍ମାନ, କୁବେରଙ୍କ ଭଳି ଧନ
blood|pain from blood and wind disorders|रक्त और वात के रोग से पीड़ा|ରକ୍ତ ଓ ବାତ ରୋଗରୁ ପୀଡ଼ା
tb|the "king's disease", consumption (TB)|राजरोग, यानी क्षय (टीबी)|ରାଜରୋଗ, ଅର୍ଥାତ୍ ଯକ୍ଷ୍ମା (ଟିବି)
cough|cough and breathlessness again and again, and a wasting body|बार-बार खाँसी और साँस का रोग, और शरीर का क्षीण होना|ବାରମ୍ବାର କାଶ ଓ ଶ୍ୱାସ ରୋଗ, ଶରୀର କ୍ଷୀଣ ହେବା
fame|great fame and wealth|बड़ा यश और धन|ବଡ଼ ଯଶ ଓ ଧନ
honour|honoured by kings|राजा से सम्मान|ରାଜାଙ୍କଠାରୁ ସମ୍ମାନ
ruinlate|worry, beatings, bondage and loss of wealth; grief over son, wife and friends|चिंता, मार, बंधन और धन की हानि; पुत्र, पत्नी और मित्रों का दुख|ଚିନ୍ତା, ମାଡ଼, ବନ୍ଧନ ଓ ଧନ କ୍ଷତି; ପୁଅ, ପତ୍ନୀ ଓ ବନ୍ଧୁଙ୍କ ଦୁଃଖ
own|happiness by your own effort|अपने बल से सुख|ନିଜ ବଳରେ ସୁଖ
pain|great suffering and illness|बड़ा कष्ट और रोग|ବଡ଼ କଷ୍ଟ ଓ ରୋଗ
danger|danger to life|जीवन को खतरा|ଜୀବନ ପ୍ରତି ବିପଦ
orphan|separation from father and mother|माता-पिता से वियोग|ବାପା-ମାଆଙ୍କଠାରୁ ବିଚ୍ଛେଦ
losswealth|all wealth is lost|सारा धन नष्ट|ସବୁ ଧନ ନଷ୍ଟ
happy|happiness|सुख|ସୁଖ
greatwealth|great happiness and wealth|बहुत सुख और धन|ବହୁତ ସୁଖ ଓ ଧନ
evenjoy|joy and sorrow in equal measure|सुख और दुख बराबर|ସୁଖ ଓ ଦୁଃଖ ସମାନ
honourjoy|honoured by kings, and very happy|राजा से सम्मान और बहुत सुख|ରାଜାଙ୍କଠାରୁ ସମ୍ମାନ ଓ ବହୁତ ସୁଖ
plenty|happiness and plenty|सुख और समृद्धि|ସୁଖ ଓ ସମୃଦ୍ଧି
manyjoys|many joys, and money comes|कई सुख, और धन आता है|ଅନେକ ସୁଖ, ଧନ ମଧ୍ୟ ଆସେ
growjoy|happiness grows step by step|सुख धीरे-धीरे बढ़ता है|ସୁଖ ଧୀରେ ଧୀରେ ବଢ଼େ
hidden|a hidden worry troubles the mind|छिपी चिंता मन को सताती है|ଲୁଚା ଚିନ୍ତା ମନକୁ କଷ୍ଟ ଦିଏ
nojoy|no happiness and no money|न सुख, न धन|ସୁଖ ନାହିଁ, ଧନ ନାହିଁ
farm|a little happiness from farming|खेती से थोड़ा सुख|ଚାଷରୁ ଅଳ୍ପ ସୁଖ
vehicles|elephants, horses and wealth|हाथी, घोड़े और धन|ହାତୀ, ଘୋଡ଼ା ଓ ଧନ
greatking|a great king, very happy; other rulers wait at your door|महाराजा जैसा पद और बहुत सुख; दूसरे राजा द्वार पर खड़े रहते हैं|ମହାରାଜାଙ୍କ ଭଳି ପଦ ଓ ବହୁତ ସୁଖ; ଅନ୍ୟ ରାଜାମାନେ ଦ୍ୱାରରେ ଠିଆ ହୁଅନ୍ତି
greatking2|you live like a great king|महाराजा जैसा जीवन|ମହାରାଜାଙ୍କ ଭଳି ଜୀବନ
belly|long pain in the belly, a hand or a foot|पेट, हाथ या पैर में लंबी पीड़ा|ପେଟ, ହାତ ବା ଗୋଡ଼ରେ ଲମ୍ବା ପୀଡ଼ା
eyepain|pain in the eyes|आँखों में पीड़ा|ଆଖିରେ ପୀଡ଼ା
ill|illness|रोग|ରୋଗ
illcost|illness, worry and expense|रोग, चिंता और खर्च|ରୋଗ, ଚିନ୍ତା ଓ ଖର୍ଚ୍ଚ
suddenpain|sudden suffering|अचानक कष्ट|ହଠାତ୍ କଷ୍ଟ
parents|worry for your father or mother|पिता या माता की चिंता|ବାପା ବା ମାଆଙ୍କ ଚିନ୍ତା
freejoy|happiness, and freedom to do as you wish|सुख और अपनी मर्ज़ी की आज़ादी|ସୁଖ ଓ ନିଜ ଇଚ୍ଛାର ସ୍ୱାଧୀନତା
realmfoes|power, but with enemies|राज्य मिलता है, पर शत्रुओं के साथ|ରାଜ୍ୟ ମିଳେ, କିନ୍ତୁ ଶତ୍ରୁଙ୍କ ସହ
bondage|bondage, expense and great worry|बंधन, खर्च और बड़ी चिंता|ବନ୍ଧନ, ଖର୍ଚ୍ଚ ଓ ବଡ଼ ଚିନ୍ତା
littlewealth|a little money comes|थोड़ा धन आता है|ଅଳ୍ପ ଧନ ଆସେ
greatsorrow|great sorrow|बड़ा दुख|ବଡ଼ ଦୁଃଖ
rajayoga|royal fortune begins|राजयोग शुरू होता है|ରାଜଯୋଗ ଆରମ୍ଭ ହୁଏ
elsewhere|happiness from another place|दूसरे स्थान से सुख|ଅନ୍ୟ ସ୍ଥାନରୁ ସୁଖ
`),
gift: W(`
gold|gold|सोना|ସୁନା
silver|silver|चाँदी|ରୂପା
ghee|copper vessels of ghee|घी से भरे ताँबे के पात्र|ଘିଅ ଭରା ତମ୍ବା ପାତ୍ର
cloth|cloth|वस्त्र|ବସ୍ତ୍ର
redcloth|red cloth|लाल वस्त्र|ଲାଲ ବସ୍ତ୍ର
wheat|wheat|गेहूँ|ଗହମ
grain|seven kinds of grain|सात अनाज|ସାତ ପ୍ରକାର ଶସ୍ୟ
land|land|भूमि|ଜମି
bull|a bull|एक बैल|ଗୋଟିଏ ଷଣ୍ଢ
oxen|a pair of oxen|बैलों की जोड़ी|ହଳେ ବଳଦ
cow|a cow|एक गाय|ଗୋଟିଏ ଗାଈ
calfcow|a cow with her calf|बछड़े के साथ गाय|ବାଛୁରୀ ସହ ଗାଈ
cows|many cows|बहुत सी गायें|ଅନେକ ଗାଈ
hundredcows|a hundred cows|सौ गायें|ଶହେ ଗାଈ
buffalo|a buffalo|एक भैंस|ଗୋଟିଏ ମଇଁଷି
horse|a horse|एक घोड़ा|ଗୋଟିଏ ଘୋଡ଼ା
chariot|a chariot|एक रथ|ଗୋଟିଏ ରଥ
sesame|sesame|तिल|ରାଶି
oil|oil|तेल|ତେଲ
salt|salt|नमक|ଲୁଣ
mung|mung beans|मूँग|ମୁଗ
food|food|भोजन|ଖାଦ୍ୟ
ironoil|an iron vessel of oil|तेल से भरा लोहे का पात्र|ତେଲ ଭରା ଲୁହା ପାତ୍ର
blackblanket|a black blanket|काला कंबल|କଳା କମ୍ବଳ
redblanket|a red blanket|लाल कंबल|ଲାଲ କମ୍ବଳ
blanket|a blanket|कंबल|କମ୍ବଳ
bed|a fine bed|सुंदर शय्या|ସୁନ୍ଦର ଶଯ୍ୟା
gems|five gems|पंचरत्न|ପଞ୍ଚରତ୍ନ
pearls|fourteen pearls|चौदह मोती|ଚଉଦ ମୁକ୍ତା
coconut|a coconut with gold|सोने के साथ नारियल|ସୁନା ସହ ନଡ଼ିଆ
house|a house|एक घर|ଗୋଟିଏ ଘର
ornaments|ornaments|आभूषण|ଅଳଙ୍କାର
gifts|gifts|दान|ଦାନ
fee|a gift that leaves them satisfied|ऐसी दक्षिणा जिससे वे संतुष्ट हों|ଏମିତି ଦକ୍ଷିଣା ଯେଉଁଥିରେ ସେମାନେ ସନ୍ତୁଷ୍ଟ ହୁଅନ୍ତି
`),
act: W(`
nephewfeet|Honour your sister's son for a month, and drink the water that washed his feet.|एक महीने अपने भांजे का पूजन करें और उसके चरणों का जल पिएँ।|ମାସେ ନିଜ ଭଣଜାଙ୍କ ପୂଜା କରନ୍ତୁ ଓ ତାଙ୍କ ପାଦଧୁଆ ପାଣି ପିଅନ୍ତୁ।
goldmother|Give a Brahmin a gold image of the Brahmin woman and her child.|ब्राह्मणी और उसके बच्चे की सोने की मूर्ति ब्राह्मण को दें।|ବ୍ରାହ୍ମଣୀ ଓ ତାଙ୍କ ଛୁଆଙ୍କ ସୁନା ମୂର୍ତ୍ତି ବ୍ରାହ୍ମଣଙ୍କୁ ଦିଅନ୍ତୁ।
shivayear|Worship Shiva daily for a year.|एक वर्ष रोज़ शिव की पूजा करें।|ବର୍ଷେ ଯାଏ ପ୍ରତିଦିନ ଶିବଙ୍କ ପୂଜା କରନ୍ତୁ।
tree|Plant and give away a tree.|एक वृक्ष लगाकर दान करें।|ଗୋଟିଏ ଗଛ ଲଗାଇ ଦାନ କରନ୍ତୁ।
feedb|Feed Brahmins.|ब्राह्मणों को भोजन कराएँ।|ବ୍ରାହ୍ମଣମାନଙ୍କୁ ଖୁଆନ୍ତୁ।
feedb108|Feed 108 Brahmins.|108 ब्राह्मणों को भोजन कराएँ।|108 ବ୍ରାହ୍ମଣଙ୍କୁ ଖୁଆନ୍ତୁ।
goldveda|Give gold, horses and wealth to someone who knows the Vedas.|वेद जानने वाले को सोना, घोड़े और धन दें।|ବେଦ ଜାଣିଥିବା ବ୍ୟକ୍ତିଙ୍କୁ ସୁନା, ଘୋଡ଼ା ଓ ଧନ ଦିଅନ୍ତୁ।
bath|Bathe with scented water over which the mantra was said.|मंत्र पढ़े हुए सुगंधित जल से स्नान करें।|ମନ୍ତ୍ର ପଢ଼ା ସୁଗନ୍ଧିତ ପାଣିରେ ସ୍ନାନ କରନ୍ତୁ।
biggift|Make one great gift, and peace will surely come.|एक बड़ा दान करें, उससे शांति अवश्य मिलेगी।|ଗୋଟିଏ ବଡ଼ ଦାନ କରନ୍ତୁ, ଶାନ୍ତି ନିଶ୍ଚୟ ମିଳିବ।
somegift|Give a little, and happiness comes.|थोड़ा दान करें, सुख मिलेगा।|କିଛି ଦାନ କରନ୍ତୁ, ସୁଖ ମିଳିବ।
`),
loss: W(`
poor|poverty|निर्धनता|ଦାରିଦ୍ର୍ୟ
sorrow|great sorrow|बड़ा दुख|ବଡ଼ ଦୁଃଖ
sonworry|great worry over children|संतान की बड़ी चिंता|ସନ୍ତାନର ବଡ଼ ଚିନ୍ତା
worry|great worry|बड़ी चिंता|ବଡ଼ ଚିନ୍ତା
tb|consumption (TB)|क्षय (टीबी)|ଯକ୍ଷ୍ମା (ଟିବି)
ill|a long illness|लंबा रोग|ଲମ୍ବା ରୋଗ
pain|great suffering|बड़ा कष्ट|ବଡ଼ କଷ୍ଟ
losesons|loss of wealth and sons|धन और पुत्र की हानि|ଧନ ଓ ପୁଅଙ୍କ କ୍ଷତି
childlessill|childlessness and illness|संतानहीनता और रोग|ସନ୍ତାନହୀନତା ଓ ରୋଗ
poorchildless|poverty and childlessness|निर्धनता और संतानहीनता|ଦାରିଦ୍ର୍ୟ ଓ ସନ୍ତାନହୀନତା
sonlessill|no son, and constant illness|पुत्र का अभाव और लगातार रोग|ପୁଅର ଅଭାବ ଓ ଲଗାତାର ରୋଗ
poorpain|pain, poverty and childlessness|पीड़ा, निर्धनता और संतानहीनता|ପୀଡ଼ା, ଦାରିଦ୍ର୍ୟ ଓ ସନ୍ତାନହୀନତା
sonsdietb|the death of sons, and consumption (TB)|पुत्रों की मृत्यु और क्षय (टीबी)|ପୁଅଙ୍କ ମୃତ୍ୟୁ ଓ ଯକ୍ଷ୍ମା (ଟିବି)
`),
god: W(`
Vi|Vishnu (Padmanabha)|विष्णु (पद्मनाभ)|ବିଷ୍ଣୁ (ପଦ୍ମନାଭ)
Ru|Rudra|रुद्र|ରୁଦ୍ର
Tr|Shiva (Tryambaka)|शिव (त्र्यंबक)|ଶିବ (ତ୍ର୍ୟମ୍ବକ)
Sh|Shiva|शिव|ଶିବ
Ag|Shiva (Aghora)|शिव (अघोर)|ଶିବ (ଅଘୋର)
Na|Narasimha|नृसिंह|ନୃସିଂହ
Du|Durga|दुर्गा|ଦୁର୍ଗା
Fi|Fire (Agni)|अग्नि|ଅଗ୍ନି
`),
};
if (typeof module === 'object' && module.exports) module.exports = root.BhriguText;
})(typeof self !== 'undefined' ? self : this);
