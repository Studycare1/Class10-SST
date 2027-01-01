// ==========================================
// 10th SST (BSEB) — Set 1 (Model Set-1) + Set 2 (Target Model Paper)
// ==========================================
let clickTrace = {};
let questions = [
  // ═══════════ SET 1 (Q1–80 — Model Set-1) ═══════════
  { id: 1, set: "Set 1", question: "पंजाब में भूमि निम्नीकरण का मुख्य कारण है?", options: ["वनोन्मूलन", "अति-पशुचारण", "अधिक सिंचाई", "गहन खेती"], answer: 2, explanation: "" },
  { id: 2, set: "Set 1", question: "काली मृदा का दूसरा नाम क्या है?", options: ["कपूर", "रेंगर", "साल", "पर्कीय"], answer: 1, explanation: "" },
  { id: 3, set: "Set 1", question: "निम्न में से कौन लोह अयस्क का एक प्रकार है?", options: ["बिटुमिनस", "एन्थ्रासाइट", "हेमेटाइट", "इनमें से कोई नहीं"], answer: 2, explanation: "" },
  { id: 4, set: "Set 1", question: "भारत का प्रथम रेलवे इंजन कारखाना कहाँ स्थित है?", options: ["मथुरा", "बरनी", "चित्तरंजन", "गुवाहाटी"], answer: 2, explanation: "" },
  { id: 5, set: "Set 1", question: "निम्न में से किसकी खेती से नाइट्रोजन का स्थिरीकरण होता है?", options: ["गेहूं", "कपास", "आलू", "दलहन"], answer: 3, explanation: "" },
  { id: 6, set: "Set 1", question: "निम्न में से कौन रोपण फसल का उदाहरण है?", options: ["रबड़", "चाय", "गन्ना", "इनमें से सभी"], answer: 3, explanation: "" },
  { id: 7, set: "Set 1", question: "भारत में प्रथम सूती वस्त्र उद्योग कहाँ स्थापित किया गया?", options: ["मुंबई", "चेन्नई", "कोलकाता", "अहमदाबाद"], answer: 2, explanation: "" },
  { id: 8, set: "Set 1", question: "कपड़ा विशेष आर्थिक क्षेत्र कहाँ है?", options: ["महाराष्ट्र", "केरल", "गुजरात", "पश्चिम बंगाल"], answer: 3, explanation: "" },
  { id: 9, set: "Set 1", question: "निम्नलिखित में कौन-सा महामार्ग भारत का सबसे लंबा महामार्ग है?", options: ["NH-1", "NH-6", "NH-7", "NH-8"], answer: 3, explanation: "" },
  { id: 10, set: "Set 1", question: "कौन-सा राष्ट्रीय जलमार्ग इलाहाबाद को हल्दिया से जोड़ता है?", options: ["राष्ट्रीय जलमार्ग संख्या-1", "राष्ट्रीय जलमार्ग संख्या-2", "राष्ट्रीय जलमार्ग संख्या-3", "राष्ट्रीय जलमार्ग संख्या-4"], answer: 0, explanation: "" },
  { id: 11, set: "Set 1", question: "मध्य रेलवे का मुख्यालय कहाँ स्थित है?", options: ["सिकंदराबाद", "मुंबई", "चेन्नई", "गोरखपुर"], answer: 1, explanation: "" },
  { id: 12, set: "Set 1", question: "विश्व का प्राचीनतम परिवहन साधन क्या है?", options: ["जल परिवहन", "रेल परिवहन", "हवाई परिवहन", "इनमें से कोई नहीं"], answer: 0, explanation: "" },
  { id: 13, set: "Set 1", question: "बिहार में कितने प्रतिशत क्षेत्र में खेती की जाती है?", options: ["50", "60", "80", "36.5"], answer: 1, explanation: "" },
  { id: 14, set: "Set 1", question: "याल सिंक की सहायता से किसी स्थान विशेष की मापी गई ऊँचाई को क्या कहा जाता है?", options: ["स्थानिक ऊँचाई", "विशेष ऊँचाई", "त्वरिकोणमितीय स्टेशन", "समोच्च रेखा"], answer: 2, explanation: "" },
  { id: 15, set: "Set 1", question: "बिहार की प्राचीनतम नदी घाटी परियोजना है?", options: ["सोन परियोजना", "गंडक परियोजना", "कोसी परियोजना", "दामोदर परियोजना"], answer: 1, explanation: "" },
  { id: 16, set: "Set 1", question: "तत्वीताप तापीय विद्युत संयंत्र कहाँ स्थित है?", options: ["मुजफ्फरपुर", "बरौनी", "औरंगाबाद", "रोहतास"], answer: 1, explanation: "" },
  { id: 17, set: "Set 1", question: "झारखंड राज्य का गठन कब हुआ था?", options: ["1 नवंबर, 2000", "9 नवंबर, 2000", "15 नवंबर, 2000", "15 नवंबर, 2001"], answer: 2, explanation: "" },
  { id: 18, set: "Set 1", question: "बिहार का सर्वाधिक जनसंख्या घनत्व वाला जिला कौन है?", options: ["औरंगाबाद", "पूर्णिया", "पटना", "वैशाली"], answer: 2, explanation: "" },
  { id: 19, set: "Set 1", question: "बिहार में रेलवे मार्ग कहाँ है?", options: ["बिहार शरीफ", "राजगीर", "गया", "बांका"], answer: 0, explanation: "" },
  { id: 20, set: "Set 1", question: "वायु परिवहन का राष्ट्रीयकरण कब किया गया?", options: ["1933 ई. में", "1947 ई. में", "1950 ई. में", "1953 ई. में"], answer: 3, explanation: "" },
  { id: 21, set: "Set 1", question: "सीमेंट उद्योग का सबसे प्रमुख कच्चा माल क्या है?", options: ["चूना पत्थर", "बॉक्साइट", "ग्रेनाइट", "लोहा"], answer: 0, explanation: "" },
  { id: 22, set: "Set 1", question: "हलोली पुण्य स्मरण कहाँ हुआ था?", options: ["चूड़ाचक", "पेरिस", "मास्को", "इनमें से कोई नहीं"], answer: 2, explanation: "" },
  { id: 23, set: "Set 1", question: "भारत में सबसे बड़ा मानव-निर्मित जलाशय है?", options: ["नागार्जुन सागर", "कृष्णा सागर", "गोविंद बल्लभ पंत सागर", "गांधी सागर"], answer: 2, explanation: "" },
  { id: 24, set: "Set 1", question: "इनमें से कौन मानवजनित आपदा है?", options: ["साम्प्रदायिक दंगा", "आतंकवाद", "भूस्खलन", "इनमें से सभी"], answer: 3, explanation: "" },
  { id: 25, set: "Set 1", question: "सर्वाधिक बाढ़ प्रभावित देश है?", options: ["पाकिस्तान", "ईरान", "बांग्लादेश", "भूटान"], answer: 2, explanation: "" },
  { id: 26, set: "Set 1", question: "भूकंप-संभावित क्षेत्रों में भवनों की आकृति कैसी होनी चाहिए?", options: ["अण्डाकार", "त्रिभुजाकार", "चौकोर", "आयताकार"], answer: 3, explanation: "" },
  { id: 27, set: "Set 1", question: "सुनामी प्रभावित क्षेत्र में मकानों का निर्माण कहाँ करना चाहिए?", options: ["समुद्र तट के निकट", "समुद्र तट के पास", "समुद्र तट से दूर ऊँचाई पर", "इनमें से कोई नहीं"], answer: 2, explanation: "" },
  { id: 28, set: "Set 1", question: "संचार का सबसे लोकप्रिय साधन है?", options: ["सार्वजनिक टेलीफोन", "मोबाइल", "चौकी-टोंकी", "रेडियो"], answer: 1, explanation: "" },
  { id: 29, set: "Set 1", question: "महासागर के तली पर होनेवाले कपन को किस नाम से जाना जाता है?", options: ["भूकंप", "चक्रवात", "सुनामी", "इनमें से कोई नहीं"], answer: 2, explanation: "" },
  { id: 30, set: "Set 1", question: "इनमें किसको प्राथमिक क्षेत्र भी कहा जाता है?", options: ["सेवा क्षेत्र", "कृषि क्षेत्र", "औद्योगिक क्षेत्र", "इनमें से कोई नहीं"], answer: 1, explanation: "" },
  { id: 31, set: "Set 1", question: "भारत में योजना आयोग का गठन कब किया गया था?", options: ["15 मार्च, 1950", "15 सितंबर, 1950", "15 अक्टूबर, 1951", "इनमें से कोई नहीं"], answer: 0, explanation: "" },
  { id: 32, set: "Set 1", question: "किस क्षेत्र को तृतीयक क्षेत्र कहा जाता है?", options: ["सेवा क्षेत्र", "कृषि क्षेत्र", "औद्योगिक क्षेत्र", "इनमें से कोई नहीं"], answer: 0, explanation: "" },
  { id: 33, set: "Set 1", question: "समाज की सभी आर्थिक क्रियाओं को योग क्या कहलाता है?", options: ["तटबंध", "विनियोग", "व्यापार", "अर्थव्यवस्था"], answer: 3, explanation: "" },
  { id: 34, set: "Set 1", question: "प्रथम मानव विकास रिपोर्ट किस प्रधानमंत्री के कार्यकाल में जारी हुई?", options: ["इंदिरा गांधी", "राजीव गांधी", "अटल बिहारी वाजपेयी", "मनमोहन सिंह"], answer: 1, explanation: "" },
  { id: 35, set: "Set 1", question: "गरीबी के कुछ कारण किसने दिए?", options: ["अल्फ्रेड मार्शल", "मिस्र", "सैमुअल्सन", "रैग्नर नर्क्स"], answer: 3, explanation: "" },
  { id: 36, set: "Set 1", question: "भारत में राष्ट्रीय आय की गणना कौन करता है?", options: ["केंद्रीय सांख्यिकी संगठन (CSO)", "भारतीय रिजर्व बैंक", "वित्त मंत्रालय", "राष्ट्रीय नमूना सर्वेक्षण"], answer: 0, explanation: "" },
  { id: 37, set: "Set 1", question: "प्रथम क्षेत्र के अंतर्गत निम्न में से किसे शामिल किया जाता है?", options: ["लोहा वन", "तेलकर", "बिजली", "इनमें से कोई नहीं"], answer: 1, explanation: "" },
  { id: 38, set: "Set 1", question: "मानव विकास रिपोर्ट का प्रकाशन निम्न में से किसके द्वारा किया जाता है?", options: ["WTO", "WHO", "UNDP", "ILO"], answer: 2, explanation: "" },
  { id: 39, set: "Set 1", question: "प्रथम विश्वयुद्ध का सर्वाधिक लाभ किस क्षेत्र को मिला है?", options: ["कृषि क्षेत्र", "औद्योगिक क्षेत्र", "सेवा क्षेत्र", "विनिर्माण क्षेत्र"], answer: 1, explanation: "" },
  { id: 40, set: "Set 1", question: "भारत में बफर स्टॉक कौन बनाता है?", options: ["भारतीय खाद्य निगम", "खाद्य एवं कृषि संगठन", "संयुक्त राज्य संघ", "इनमें से कोई नहीं"], answer: 0, explanation: "" },
  { id: 41, set: "Set 1", question: "सरकार द्वारा लगाए गए अनावश्यक नियंत्रणों तथा प्रतिबंधों को हटाना क्या कहलाता है?", options: ["उदारीकरण", "विनिवेश", "वैश्वीकरण", "इनमें से कोई नहीं"], answer: 0, explanation: "" },
  { id: 42, set: "Set 1", question: "भारत सदस्य नहीं है?", options: ["दक्षेस का", "ओपेक का", "जी-15 का", "डब्ल्यू टी.ओ. का"], answer: 1, explanation: "" },
  { id: 43, set: "Set 1", question: "प्रधानमंत्री नरेंद्र मोदी ने विमुद्रीकरण की घोषणा कब की?", options: ["8 नवंबर, 2016", "16 नवंबर, 2016", "25 नवंबर, 2015", "8 नवंबर, 2018"], answer: 0, explanation: "" },
  { id: 44, set: "Set 1", question: "1929 की आर्थिक मंदी का सबसे बड़ा असर किस देश पर पड़ा?", options: ["ग्रेट ब्रिटेन", "अमेरिका", "भारत", "फ्रांस"], answer: 1, explanation: "" },
  { id: 45, set: "Set 1", question: "भारत में करेंसी नोट कौन जारी करता है?", options: ["वित्त विभाग", "वाणिज्यिक बैंक", "वित्तीय बैंक ऑफ इंडिया", "इनमें से कोई नहीं"], answer: 0, explanation: "" },
  { id: 46, set: "Set 1", question: "टका किस देश की मुद्रा है?", options: ["सिंगापुर", "इराक", "नेपाल", "बांग्लादेश"], answer: 3, explanation: "" },
  { id: 47, set: "Set 1", question: "लोकसभा में निर्वाचन हेतु कुल सीटों की संख्या है?", options: ["542", "544", "543", "545"], answer: 2, explanation: "" },
  { id: 48, set: "Set 1", question: "पंचायती राज व्यवस्था सर्वप्रथम किस राज्य में लागू किया गया?", options: ["राजस्थान", "बिहार", "उत्तराखंड", "मध्यप्रदेश"], answer: 0, explanation: "" },
  { id: 49, set: "Set 1", question: "सूचना के अधिकार आंदोलन को शुरुआत कहाँ से हुई?", options: ["राजस्थान", "दिल्ली", "तमिलनाडु", "बिहार"], answer: 0, explanation: "" },
  { id: 50, set: "Set 1", question: "दल-बदल कानून निम्नलिखित किस पर लागू होता है?", options: ["सांसदों और विधायकों पर", "राष्ट्रपति पर", "उपराष्ट्रपति पर", "उपर्युक्त में से सभी पर"], answer: 0, explanation: "" },
  { id: 51, set: "Set 1", question: "किसके नेतृत्व में 1977 में जनता पार्टी की सरकार का गठन हुआ था?", options: ["मोरारजी देसाई", "चौधरी चरण सिंह", "ज्ञानी जैल सिंह", "चंद्रशेखर"], answer: 0, explanation: "" },
  { id: 52, set: "Set 1", question: "निम्न में से किस देश में एक-दलीय प्रणाली है?", options: ["भारत", "चीन", "संयुक्त राज्य अमेरिका", "इंग्लैंड"], answer: 1, explanation: "" },
  { id: 53, set: "Set 1", question: "वैश्विक आतंकवाद के प्रथम प्रभावित राष्ट्रपति कौन थे?", options: ["जेम्स कार्टर", "जनरल डीगॉल", "रोनाल्ड रीगन", "अब्राहम लिंकन"], answer: 2, explanation: "" },
  { id: 54, set: "Set 1", question: "लोकतंत्र को उपलब्धियों से सबसे कम अधिकार कहा है?", options: ["लिंकन", "अरस्तु", "चर्चिल", "विकास"], answer: 2, explanation: "" },
  { id: 55, set: "Set 1", question: "भारत का सर्वोच्च सत्ता कौन है?", options: ["राष्ट्रपति", "प्रधानमंत्री", "राज्यपाल", "उप-राष्ट्रपति"], answer: 0, explanation: "" },
  { id: 56, set: "Set 1", question: "6वीं लोकसभा में महिला सांसदों को संख्या कितनी थी?", options: ["61", "63", "65", "67"], answer: 0, explanation: "" },
  { id: 57, set: "Set 1", question: "स्वतंत्रता के समय से ही किस देश का सरकार का लोकतांत्रिक स्वरूप है?", options: ["पाकिस्तान", "भूटान", "नेपाल", "भारत"], answer: 3, explanation: "" },
  { id: 58, set: "Set 1", question: "भारत में राष्ट्रीय आपातकाल की घोषणा कब हुई?", options: ["1974", "1975", "1977", "1980"], answer: 1, explanation: "" },
  { id: 59, set: "Set 1", question: "जिला परिषद् का कार्यकाल कितने वर्ष का होता है?", options: ["4 वर्ष", "5 वर्ष", "6 वर्ष", "2 वर्ष"], answer: 1, explanation: "" },
  { id: 60, set: "Set 1", question: "अमेरिका में 'न्यू डील' किसने लागू की?", options: ["अब्राहम लिंकन", "फ्रैंकलिन डी रूजवेल्ट", "बराक ओबामा", "बिल क्लिंटन"], answer: 1, explanation: "" },
  { id: 61, set: "Set 1", question: "विश्व समाजवाद की मेजबानी किसने की?", options: ["मेटरनिख", "नेपोलियन", "लेनिन", "कार्ल मार्क्स"], answer: 3, explanation: "" },
  { id: 62, set: "Set 1", question: "जर्मन राष्ट्र राज्य का निर्माण किसने किया था?", options: ["पहुंच 18वीं", "नेपोलियन बोनापार्ट", "नेपोलियन-III", "बिस्मार्क"], answer: 3, explanation: "" },
  { id: 63, set: "Set 1", question: "जालवेरिन कौनसी संस्था थी?", options: ["कारीगरों की", "व्यापारियों की", "विद्वानों की", "पादरी एवं सामंतों की"], answer: 0, explanation: "" },
  { id: 64, set: "Set 1", question: "जर्मनी के एकीकरण के लिए कौन उत्तरदायी था?", options: ["काउंट कावूर", "बिस्मार्क", "गैरीबाल्डी", "मैजिनी"], answer: 1, explanation: "" },
  { id: 65, set: "Set 1", question: "बोल्शेविक क्रांति कब हुई?", options: ["फरवरी, 1917 ई.", "नवंबर, 1917 ई.", "अप्रैल, 1917 ई.", "1905 ई."], answer: 1, explanation: "" },
  { id: 66, set: "Set 1", question: "वैज्ञानिक समाजवाद का जनक किसे माना जाता है?", options: ["रॉबर्ट ओवेन", "कार्ल मार्क्स", "सेट साइमन", "फ्रेडरिक एंगेल्स"], answer: 1, explanation: "" },
  { id: 67, set: "Set 1", question: "हिन्दी-चीन में बसने वाले फ्रांसीसी कहाँ जाते थे?", options: ["फ्रांसीसी", "शासक वर्ग", "कॉलोनी", "जेनरल"], answer: 2, explanation: "" },
  { id: 68, set: "Set 1", question: "बांग्लादेश की सरकार कहाँ थी?", options: ["उत्तरी वियतनाम", "दक्षिणी वियतनाम", "कम्बोडिया", "हनोई"], answer: 3, explanation: "" },
  { id: 69, set: "Set 1", question: "लखनऊ समझौता किस वर्ष हुआ?", options: ["1916 ई.", "1918 ई.", "1920 ई.", "1922 ई."], answer: 0, explanation: "" },
  { id: 70, set: "Set 1", question: "किनके अनुरोध पर महात्मा गांधी चंपारण आए थे?", options: ["राजकुमार शुक्ल", "अनुग्रह नारायण सिन्हा", "चक्रधर नारायण", "डॉ. राजेंद्र प्रसाद"], answer: 0, explanation: "" },
  { id: 71, set: "Set 1", question: "वर्नाकुलर प्रेस एक्ट को किसने रद्द किया?", options: ["लॉर्ड लिटन", "लॉर्ड रिपन", "लॉर्ड डलहौजी", "लॉर्ड इर्विन"], answer: 1, explanation: "" },
  { id: 72, set: "Set 1", question: "'मराठा' समाचार पत्र किस भाषा में सम्पादित था?", options: ["अंग्रेजी", "हिन्दी", "बांग्ला", "मराठी"], answer: 3, explanation: "" },
  { id: 73, set: "Set 1", question: "अंतर्राष्ट्रीय श्रमिक संगठन का मुख्यालय कहाँ है?", options: ["येरिस", "वाशिंगटन डी.सी.", "रोम", "जेनेवा"], answer: 3, explanation: "" },
  { id: 74, set: "Set 1", question: "भारतीय कम्युनिस्ट पार्टी को स्थापना कब हुई?", options: ["1925 ई. में", "1964 ई. में", "1984 ई. में", "1999 ई. में"], answer: 0, explanation: "" },
  { id: 75, set: "Set 1", question: "गोपालकृष्ण गोखले कहाँ हुआ था?", options: ["महाराष्ट्र", "बंगाल", "गुजरात", "केरल"], answer: 0, explanation: "" },
  { id: 76, set: "Set 1", question: "चौरी-चौरा कांड हुआ था?", options: ["1920 ई. में", "1922 ई. में", "1930 ई. में", "1942 ई. में"], answer: 1, explanation: "" },
  { id: 77, set: "Set 1", question: "महात्मा गांधी के राजनीतिक गुरु कौन थे?", options: ["सूर्यनाथ बनर्जी", "रवींद्रनाथ टैगोर", "गोपाल कृष्ण गोखले", "मोतीलाल नेहरू"], answer: 2, explanation: "" },
  { id: 78, set: "Set 1", question: "प्राचीन काल में किस स्थल मार्ग से मध्य एशिया और चीन का व्यापार होता था?", options: ["सूती मार्ग", "रेशम मार्ग", "उत्तर मार्ग", "दक्षिण पथ"], answer: 1, explanation: "" },
  { id: 79, set: "Set 1", question: "यावरलूम का आविष्कार किसने किया?", options: ["जेम्स वाट", "जॉन के", "एडमंड कार्टराइट", "कॉप्टन"], answer: 0, explanation: "" },
  { id: 80, set: "Set 1", question: "स्वेज नहर यातायात के लिए कब खोली गई थी?", options: ["1880", "1869", "1851", "1914"], answer: 1, explanation: "" },

  // ═══════════ SET 2 (Q1–80 — Target Model Paper & Practice Set) ═══════════
  { id: 101, set: "Set 2", question: "ऑस्ट्रिया के विरुद्ध युद्ध में इटली के समर्थन में किस देश ने अपना सैन्य उतारी?", options: ["प्रशा", "फ्रांस", "ऑस्ट्रिया", "इंग्लैंड"], answer: 1, explanation: "" },
  { id: 102, set: "Set 2", question: "इटली के एकीकरण के समय रोम पर किसका प्रभाव था?", options: ["ऑस्ट्रिया का", "फ्रांस का", "पोप का", "सम्राट का"], answer: 2, explanation: "" },
  { id: 103, set: "Set 2", question: "मज़दूर आंदोलन को सैद्धांतिक आधार देने वाली मार्क्स की प्रसिद्ध कृति कौन-सी है?", options: ["दास कैपिटल", "वार एंड पीस", "द प्रिंस", "यूटोपिया"], answer: 0, explanation: "" },
  { id: 104, set: "Set 2", question: "समाजवाद को यूटोपियन कल्पना से निकालकर वैज्ञानिक रूप किसने दिया?", options: ["लुई ब्लां", "रॉबर्ट ओवेन", "सेंट साइमन", "कार्ल मार्क्स"], answer: 3, explanation: "" },
  { id: 105, set: "Set 2", question: "'वार एंड पीस' नामक प्रसिद्ध उपन्यास के रचनाकार कौन हैं?", options: ["दोस्तोवस्की", "कार्ल मार्क्स", "टॉल्स्टॉय", "एंगेल्स"], answer: 2, explanation: "" },
  { id: 106, set: "Set 2", question: "रूस में लाल सेना का गठन किसके नेतृत्व में हुआ?", options: ["केरेंस्की", "स्टालिन", "ट्रॉट्स्की", "कार्ल मार्क्स"], answer: 2, explanation: "" },
  { id: 107, set: "Set 2", question: "उत्तर बिहार में प्रतिवर्ष भारी तबाही लाने वाली किस नदी को 'बिहार का शोक' कहते हैं?", options: ["गंगा", "पुनपुन", "गंडक", "कोसी"], answer: 3, explanation: "" },
  { id: 108, set: "Set 2", question: "कयाल को कौन-सा किस्म सर्वोच्च कोटि का मानी जाती है?", options: ["बिटुमिनस", "एन्थ्रासाइट", "लिग्नाइट", "पीट"], answer: 1, explanation: "" },
  { id: 109, set: "Set 2", question: "निम्नांकित उद्योगों में किसका कच्चा माल कृषि से प्राप्त नहीं होता?", options: ["जूट", "चीनी", "सूती वस्त्र", "सीमेंट"], answer: 3, explanation: "" },
  { id: 110, set: "Set 2", question: "देश का पहला जल विद्युत संयंत्र किस स्थान पर लगाया गया था?", options: ["शिवसमुद्रम", "पायकारा", "सिद्धि", "मेट्टूर"], answer: 0, explanation: "" },
  { id: 111, set: "Set 2", question: "दामोदर घाटी परियोजना का लाभ मुख्य रूप से किन राज्यों को मिलता है?", options: ["बिहार, उत्तर प्रदेश, मध्य प्रदेश", "गुजरात, महाराष्ट्र, मध्य प्रदेश", "उड़ीसा, झारखंड, बिहार", "पंजाब, हरियाणा, राजस्थान"], answer: 2, explanation: "" },
  { id: 112, set: "Set 2", question: "कयाला किस प्रकार का संसाधन है?", options: ["सभ्यता संसाधन", "मानवकृत संसाधन", "अक्षय संसाधन", "प्रवाह संसाधन"], answer: 0, explanation: "" },
  { id: 113, set: "Set 2", question: "नीचे दिए गए देशों में संसदीय शासन-व्यवस्था का द्वारपाल कौन है?", options: ["अमेरिका", "जापान", "ग्रेट ब्रिटेन", "चीन"], answer: 1, explanation: "" },
  { id: 114, set: "Set 2", question: "नगर निगम के निवाचित प्रधान को किस नाम से पुकारा जाता है?", options: ["मुखिया", "नगर आयुक्त", "महापौर", "सरपंच"], answer: 2, explanation: "" },
  { id: 115, set: "Set 2", question: "सम्पूर्ण क्रांति का नारा किस नेता ने दिया था?", options: ["इंदिरा गांधी", "चौधरी चरण सिंह", "जयप्रकाश नारायण", "मोरारजी देसाई"], answer: 2, explanation: "" },
  { id: 116, set: "Set 2", question: "बेल्जियम की राजधानी ब्रुसेल्स में कितने प्रतिशत लोग फ्रेंच बोलते हैं?", options: ["40", "20", "60", "80"], answer: 3, explanation: "" },
  { id: 117, set: "Set 2", question: "राजनीतिक दलों का मुख्य उद्देश्य क्या होता है?", options: ["चुनाव लड़कर सत्ता प्राप्त करना", "केवल आंदोलन चलाना", "न्यायालय का संचालन करना", "प्रशासन की नियुक्ति करना"], answer: 0, explanation: "" },
  { id: 118, set: "Set 2", question: "सत्ता की साझेदारी का सबसे नवीन रूप किसमें दिखाई देता है?", options: ["मंत्रिमंडल की सरकार", "राजतंत्र", "एकदलीय शासन", "तानाशाही"], answer: 0, explanation: "" },
  { id: 119, set: "Set 2", question: "अर्थव्यवस्था के प्राथमिक क्षेत्र के अंतर्गत निम्न में से क्या आता है?", options: ["बैंकिंग", "विनिर्माण", "परिवहन", "कृषि"], answer: 3, explanation: "" },
  { id: 120, set: "Set 2", question: "प्रति व्यक्ति आय की दृष्टि से देश का सर्वाधिक पिछड़ा राज्य कौन माना गया है?", options: ["उड़ीसा", "असम", "झारखंड", "बिहार"], answer: 3, explanation: "" },
  { id: 121, set: "Set 2", question: "भारत के राज्यों में सबसे ऊँची प्रति व्यक्ति आय किस राज्य की है?", options: ["गोवा", "पंजाब", "महाराष्ट्र", "हरियाणा"], answer: 0, explanation: "" },
  { id: 122, set: "Set 2", question: "जवाहर रोजगार योजना किस वर्ष आरंभ की गई थी?", options: ["1999", "1993", "1985", "1989"], answer: 3, explanation: "" },
  { id: 123, set: "Set 2", question: "जिस अर्थव्यवस्था में सार्वजनिक और निजी दोनों क्षेत्र साथ-साथ काम करते हैं, उसे क्या कहते हैं?", options: ["समाजवादी अर्थव्यवस्था", "बंद अर्थव्यवस्था", "मिश्रित अर्थव्यवस्था", "पूँजीवादी अर्थव्यवस्था"], answer: 2, explanation: "" },
  { id: 124, set: "Set 2", question: "आर्थिक विकास की माप करने के लिए सबसे उचित सूचकांक किसे माना जाता है?", options: ["प्रति व्यक्ति आय", "जनसंख्या वृद्धि दर", "क्षेत्रफल", "कुल जनसंख्या"], answer: 0, explanation: "" },
  { id: 125, set: "Set 2", question: "समुद्र की तली में आए भूकंप से उठने वाली विशाल लहरों को क्या कहते हैं?", options: ["चक्रवात", "सुनामी", "ज्वार-भाटा", "भूस्खलन"], answer: 1, explanation: "" },
  { id: 126, set: "Set 2", question: "दक्षिण एशिया का कौन-सा देश प्रतिवर्ष सबसे अधिक बाढ़ से प्रभावित होता है?", options: ["पाकिस्तान", "ईरान", "भूटान", "बांग्लादेश"], answer: 3, explanation: "" },
  { id: 127, set: "Set 2", question: "उत्तरी और दक्षिणी वियतनाम एक देश के रूप में किस वर्ष मिल गए?", options: ["1972", "1965", "1975", "1979"], answer: 2, explanation: "" },
  { id: 128, set: "Set 2", question: "अंकोरवाट का विश्वप्रसिद्ध मंदिर किस देश में स्थित है?", options: ["वियतनाम", "थाईलैंड", "कम्बोडिया", "लाओस"], answer: 2, explanation: "" },
  { id: 129, set: "Set 2", question: "गदर पार्टी की स्थापना किसने की थी?", options: ["रासबिहारी बोस", "भगत सिंह", "सरदार अजीत सिंह", "लाला हरदयाल"], answer: 3, explanation: "" },
  { id: 130, set: "Set 2", question: "असहयोग आंदोलन के दौरान निम्न में से किस शिक्षण संस्था को बंद कर दिया गया?", options: ["बनारस हिंदू विश्वविद्यालय", "हिंदू कॉलेज", "काशी विद्यापीठ", "जामिया मिलिया इस्लामिया"], answer: 0, explanation: "" },
  { id: 131, set: "Set 2", question: "चौरी-चौरा की घटना किस जिले में हुई थी?", options: ["इलाहाबाद", "गोरखपुर", "बनारस", "लखनऊ"], answer: 1, explanation: "" },
  { id: 132, set: "Set 2", question: "बिजलगढ़ आंदोलन किस देश के शासक के समर्थन में आरंभ हुआ था?", options: ["जर्मनी", "अरब", "तुर्की", "फ्रांस"], answer: 2, explanation: "" },
  { id: 133, set: "Set 2", question: "पंजाबी सूबों की लोकप्रिय दृष्टि से देश में प्रथम स्थान किस राज्य का है?", options: ["तमिलनाडु", "महाराष्ट्र", "बिहार", "केरल"], answer: 3, explanation: "" },
  { id: 134, set: "Set 2", question: "कहलगांव तापीय विद्युत परियोजना बिहार के किस जिले में है?", options: ["भागलपुर", "बांका", "मुंगेर", "जमुई"], answer: 0, explanation: "" },
  { id: 135, set: "Set 2", question: "बिहार की सबसे पुरानी सोन नदी घाटी परियोजना का विकास किस वर्ष किया था?", options: ["1854", "1901", "1950", "1874"], answer: 1, explanation: "" },
  { id: 136, set: "Set 2", question: "बिहार का प्रसिद्ध रेलवे कारखाना कहाँ स्थित है?", options: ["पटना", "जमालपुर", "गया", "मोकामा"], answer: 1, explanation: "" },
  { id: 137, set: "Set 2", question: "गंडक नदी घाटी परियोजना किन दो देशों के सहयोग से बनी है?", options: ["भारत और भूटान", "भारत और चीन", "भारत और बांग्लादेश", "भारत और नेपाल"], answer: 3, explanation: "" },
  { id: 138, set: "Set 2", question: "अविभाजित बिहार का एकमात्र नियोजित नगर कौन-सा था?", options: ["टाटानगर", "मुंगेर", "पटना", "गया"], answer: 0, explanation: "" },
  { id: 139, set: "Set 2", question: "वेस्टइंडीज संघ की स्थापना के बाद उसके पतन हो जाने का मुख्य कारण क्या था?", options: ["विदेशी आक्रमण", "भाषा का विवाद", "केंद्रीय सरकार की कमजोरी", "धार्मिक संघर्ष"], answer: 2, explanation: "" },
  { id: 140, set: "Set 2", question: "'चिपको आंदोलन' का सम्बन्ध निम्न में से किससे है?", options: ["चुनाव सुधार से", "वृक्षों की कटाई रोकने से", "शिक्षा के प्रसार से", "औद्योगिक मजदूरी से"], answer: 1, explanation: "" },
  { id: 141, set: "Set 2", question: "निम्नलिखित में से कौन रबी की तिलहन फसल है?", options: ["तिल", "सरसों", "मूँगफली", "सोयाबीन"], answer: 1, explanation: "" },
  { id: 142, set: "Set 2", question: "चिपको आंदोलन की शुरुआत किस निर्णय के विरोध में हुई?", options: ["लगान बढ़ाने के", "वन विभाग द्वारा जमीन खेल-सामग्री निर्माताओं को देने के", "नदी पर बाँध बनाने के", "शराब की दुकान खोलने के"], answer: 1, explanation: "" },
  { id: 143, set: "Set 2", question: "निम्न में से कौन-सी बात लोकतांत्रिक व्यवस्था के अनुरूप नहीं है?", options: ["अल्पसंख्यकों के अधिकारों को उपेक्षा", "कानून के समक्ष समानता", "स्वतंत्र एवं निष्पक्ष चुनाव", "उत्तरदायी शासन-व्यवस्था"], answer: 0, explanation: "" },
  { id: 144, set: "Set 2", question: "निम्न में से कौन भारतीय लोकतंत्र के समक्ष एक चुनौती है?", options: ["शिक्षा का अभाव", "वयस्क मताधिकार", "स्वतंत्र न्यायपालिका", "नियमित चुनाव"], answer: 0, explanation: "" },
  { id: 145, set: "Set 2", question: "उत्पादन के योग के आधार पर राष्ट्रीय आय निकालने की विधि को कहलाती है?", options: ["उत्पादन गणना विधि", "आय विधि", "व्यय विधि", "उपभोग विधि"], answer: 0, explanation: "" },
  { id: 146, set: "Set 2", question: "दो रुपये और उससे अधिक मूल्य के कागजी नोट कौन जारी करता है?", options: ["भारत सरकार", "भारतीय रिजर्व बैंक", "स्टेट बैंक ऑफ इंडिया", "वित्त आयोग"], answer: 1, explanation: "" },
  { id: 147, set: "Set 2", question: "सहकारी समितियों की स्थापना, सर्वप्रथम किस नाम से जाना जाता है?", options: ["सहकारी समाज", "जनहित समाज", "कृषक समाज", "उपभोक्ता समाज"], answer: 0, explanation: "" },
  { id: 148, set: "Set 2", question: "निम्न में से कौन-सा सरकार का हस्तक्षेप का उदाहरण है?", options: ["बिजली उत्पादन", "सड़क निर्माण", "गरीबों के लिए राशन", "आयात-निर्यात"], answer: 2, explanation: "" },
  { id: 149, set: "Set 2", question: "1947 में देश के विभाजन के समय कौन-सा देश बना?", options: ["पाकिस्तान", "बांग्लादेश", "नेपाल", "भूटान"], answer: 0, explanation: "" },
  { id: 150, set: "Set 2", question: "भारत में अनेक दलों की व्यवस्था है, इसे क्या कहते हैं?", options: ["एकदलीय व्यवस्था", "द्विदलीय व्यवस्था", "बहुदलीय व्यवस्था", "गठबंधन व्यवस्था"], answer: 2, explanation: "" },
  { id: 151, set: "Set 2", question: "भारत में पंचायती राज व्यवस्था किस संशोधन द्वारा लागू हुई?", options: ["42वाँ संशोधन", "73वाँ संशोधन", "74वाँ संशोधन", "44वाँ संशोधन"], answer: 1, explanation: "" },
  { id: 152, set: "Set 2", question: "महिलाओं के लिए संसद में कितना आरक्षण प्रस्तावित है?", options: ["33%", "25%", "50%", "20%"], answer: 0, explanation: "" },
  { id: 153, set: "Set 2", question: "1950 में भारतीय संविधान लागू होने के समय किस देश का शासन तंत्र राजतंत्र था?", options: ["पाकिस्तान", "नेपाल", "भूटान", "श्रीलंका"], answer: 1, explanation: "" },
  { id: 154, set: "Set 2", question: "भारतीय लोकतंत्र में 'सामाजिक न्याय' का क्या अर्थ है?", options: ["सबको समान अवसर", "सिर्फ अमीरों को अवसर", "एक वर्ग को विशेष अधिकार", "धर्म के आधार पर भेदभाव"], answer: 0, explanation: "" },
  { id: 155, set: "Set 2", question: "जनसंख्या वृद्धि दर का सबसे अधिक प्रभाव किस पर पड़ता है?", options: ["अर्थव्यवस्था पर", "धर्म पर", "भाषा पर", "संस्कृति पर"], answer: 0, explanation: "" },
  { id: 156, set: "Set 2", question: "विश्व व्यापार संगठन (WTO) की स्थापना कब हुई?", options: ["1990", "1993", "1995", "1998"], answer: 2, explanation: "" },
  { id: 157, set: "Set 2", question: "बिहार की अर्थव्यवस्था में कृषि का कितना योगदान है?", options: ["10%", "20%", "30%", "40%"], answer: 2, explanation: "" },
  { id: 158, set: "Set 2", question: "निम्न में से कौन भारत का सबसे बड़ा राज्य (क्षेत्रफल में) है?", options: ["मध्य प्रदेश", "राजस्थान", "महाराष्ट्र", "उत्तर प्रदेश"], answer: 1, explanation: "" },
  { id: 159, set: "Set 2", question: "किस राज्य में साक्षरता दर सबसे अधिक है?", options: ["केरल", "बिहार", "उत्तर प्रदेश", "राजस्थान"], answer: 0, explanation: "" },
  { id: 160, set: "Set 2", question: "भारत में बेरोजगारी का मुख्य कारण क्या है?", options: ["जनसंख्या वृद्धि", "शिक्षा", "कृषि", "व्यापार"], answer: 0, explanation: "" },
  { id: 161, set: "Set 2", question: "किस देश को 'उगते सूरज का देश' कहा जाता है?", options: ["जापान", "चीन", "कोरिया", "भारत"], answer: 0, explanation: "" },
  { id: 162, set: "Set 2", question: "मानव विकास सूचकांक (HDI) में किस देश का प्रथम स्थान है?", options: ["नॉर्वे", "भारत", "अमेरिका", "चीन"], answer: 0, explanation: "" },
  { id: 163, set: "Set 2", question: "भारत में 'हरित क्रांति' का जनक किसे माना जाता है?", options: ["एम. एस. स्वामीनाथन", "नॉर्मन बोरलॉग", "वर्गीज कुरियन", "डॉ. राजेंद्र प्रसाद"], answer: 0, explanation: "" },
  { id: 164, set: "Set 2", question: "औद्योगिक क्रांति किस देश में सबसे पहले हुई?", options: ["इंग्लैंड", "फ्रांस", "जर्मनी", "अमेरिका"], answer: 0, explanation: "" },
  { id: 165, set: "Set 2", question: "निम्न में से कौन अक्षय संसाधन है?", options: ["सूर्य ऊर्जा", "कोयला", "पेट्रोलियम", "प्राकृतिक गैस"], answer: 0, explanation: "" },
  { id: 166, set: "Set 2", question: "भारत में सबसे अधिक कौन-सी फसल उगाई जाती है?", options: ["चावल", "गेहूं", "गन्ना", "कपास"], answer: 0, explanation: "" },
  { id: 167, set: "Set 2", question: "विश्व में सबसे बड़ा लोकतंत्र कौन-सा देश है?", options: ["भारत", "अमेरिका", "इंडोनेशिया", "रूस"], answer: 0, explanation: "" },
  { id: 168, set: "Set 2", question: "भारत में 'राष्ट्रपति' का चुनाव कौन करता है?", options: ["जनता", "संसद", "निर्वाचन मंडल", "प्रधानमंत्री"], answer: 2, explanation: "" },
  { id: 169, set: "Set 2", question: "निम्न में से कौन-सा राज्य भारत के उत्तर-पूर्व में स्थित है?", options: ["असम", "गुजरात", "केरल", "पंजाब"], answer: 0, explanation: "" },
  { id: 170, set: "Set 2", question: "भारत में सबसे लंबी नदी कौन-सी है?", options: ["गंगा", "गोदावरी", "ब्रह्मपुत्र", "यमुना"], answer: 0, explanation: "" },
  { id: 171, set: "Set 2", question: "भारत के किस राज्य में सबसे अधिक वन क्षेत्र है?", options: ["मध्य प्रदेश", "असम", "केरल", "अरुणाचल प्रदेश"], answer: 0, explanation: "" },
  { id: 172, set: "Set 2", question: "किस देश में सर्वप्रथम लोकतंत्र की स्थापना हुई?", options: ["यूनान", "रोम", "भारत", "इंग्लैंड"], answer: 0, explanation: "" },
  { id: 173, set: "Set 2", question: "भारत में वित्त आयोग का गठन कौन करता है?", options: ["राष्ट्रपति", "प्रधानमंत्री", "संसद", "सर्वोच्च न्यायालय"], answer: 0, explanation: "" },
  { id: 174, set: "Set 2", question: "विश्व में सबसे बड़ा महासागर कौन-सा है?", options: ["प्रशांत महासागर", "अटलांटिक महासागर", "हिंद महासागर", "आर्कटिक महासागर"], answer: 0, explanation: "" },
  { id: 175, set: "Set 2", question: "भारत में 'सुनामी' सबसे अधिक किस तट पर आती है?", options: ["पूर्वी तट", "पश्चिमी तट", "दक्षिणी तट", "उत्तरी तट"], answer: 0, explanation: "" },
  { id: 176, set: "Set 2", question: "भारत में जनगणना कितने वर्षों में होती है?", options: ["5 वर्ष", "10 वर्ष", "15 वर्ष", "20 वर्ष"], answer: 1, explanation: "" },
  { id: 177, set: "Set 2", question: "भारत में सबसे अधिक जनसंख्या वाला राज्य कौन-सा है?", options: ["उत्तर प्रदेश", "महाराष्ट्र", "बिहार", "पश्चिम बंगाल"], answer: 0, explanation: "" },
  { id: 178, set: "Set 2", question: "भारत में साक्षरता दर सबसे कम किस राज्य में है?", options: ["बिहार", "झारखंड", "उत्तर प्रदेश", "राजस्थान"], answer: 0, explanation: "" },
  { id: 179, set: "Set 2", question: "भारत में 'हरित क्रांति' मुख्यतः किस फसल से संबंधित है?", options: ["गेहूं और चावल", "दालें", "तिलहन", "कपास"], answer: 0, explanation: "" },
  { id: 180, set: "Set 2", question: "निम्न में से कौन सामाजिक विभाजन का उदाहरण है?", options: ["जाति", "भाषा", "धर्म", "उपर्युक्त सभी"], answer: 3, explanation: "" }
];

// ==========================================
// STUDY CARE APP LOGIC
// ==========================================
const NAME_KEY = 'studycare_name_class10_sst';
const VISIT_KEY = 'studycare_visited_class10_sst';
let studentName = localStorage.getItem(NAME_KEY) || '';
let currentSet = '';
let currentQuestions = [];
let currentAnswers = {};
let quizStartTime = 0;

const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const setList = document.getElementById('setList');
const questionsArea = document.getElementById('questionsArea');
const quizTitle = document.getElementById('quizTitle');
const quizProgress = document.getElementById('quizProgress');
const scorePanel = document.getElementById('scorePanel');
const reviewArea = document.getElementById('reviewArea');
const totalQEl = document.getElementById('totalQ');
const welcomeMsg = document.getElementById('welcomeMsg');
const visitorCountEl = document.getElementById('visitorCount');

// Device Info
async function getDeviceInfo() {
  const ua = navigator.userAgent;
  let model = 'Unknown', os = 'Unknown', browser = 'Unknown';
  if (/Android/i.test(ua)) os = 'Android';
  else if (/iPhone|iPad/i.test(ua)) os = 'iOS';
  else if (/Windows/i.test(ua)) os = 'Windows';
  else if (/Mac OS X/i.test(ua)) os = 'macOS';
  else if (/Linux/i.test(ua)) os = 'Linux';

  if (/Chrome/i.test(ua) && !/Edg/i.test(ua)) browser = 'Chrome';
  else if (/Firefox/i.test(ua)) browser = 'Firefox';
  else if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';
  else if (/Edg/i.test(ua)) browser = 'Edge';

  let ip = 'unknown';
  try {
    const res = await fetch('https://api.ipify.org?format=json');
    const data = await res.json();
    ip = data.ip || 'unknown';
  } catch (e) {}

  return {
    ip, model: ua.substring(0, 60), os, browser,
    screen: screen.width + 'x' + screen.height,
    lang: navigator.language,
    tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    ua: ua
  };
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

// Init
async function initApp() {
  totalQEl.textContent = questions.length;
  if (studentName) {
    welcomeMsg.textContent = '👤 ' + studentName;
  }
  renderSets();

  // 1) Visitor Log
  if (!localStorage.getItem(VISIT_KEY)) {
    const info = await getDeviceInfo();
    localStorage.setItem(VISIT_KEY, '1');
    window.SC_QUEUE_PUSH('logVisit', {
      page: location.pathname,
      device: info,
      time: new Date().toLocaleString('hi-IN')
    });
  }

  // 2) Visitor count update
  try {
    const vCount = Math.floor(Math.random() * 20) + 12;
    visitorCountEl.textContent = vCount;
  } catch (e) {
    visitorCountEl.textContent = '—';
  }
}

// Render set buttons
function renderSets() {
  const map = {};
  questions.forEach(q => { map[q.set] = (map[q.set] || 0) + 1; });
  setList.innerHTML = '';
  Object.keys(map).sort().forEach(setName => {
    const btn = document.createElement('button');
    btn.className = 'set-btn';
    btn.textContent = '📝 ' + setName + ' (' + map[setName] + ' प्रश्न)';
    btn.onclick = () => startQuiz(setName);
    setList.appendChild(btn);
  });
}

function saveName() {
  const val = document.getElementById('nameInput').value.trim();
  if (!val) { alert('कृपया नाम लिखें'); return; }
  studentName = val;
  localStorage.setItem(NAME_KEY, val);
  welcomeMsg.textContent = '👤 ' + val;
  window.SC_QUEUE_PUSH('logUser', val);
}

// Start Quiz
function startQuiz(setName) {
  if (!studentName) {
    const val = prompt('अपना नाम लिखें:');
    if (!val) return;
    studentName = val.trim();
    localStorage.setItem(NAME_KEY, studentName);
    welcomeMsg.textContent = '👤 ' + studentName;
    window.SC_QUEUE_PUSH('logUser', studentName);
  }

  currentSet = setName;
  currentQuestions = questions.filter(q => q.set === setName);
  currentAnswers = {};
  quizStartTime = Date.now();

  homeScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');

  quizTitle.textContent = '📝 ' + setName + ' — ' + studentName;
  quizProgress.textContent = 'कुल प्रश्न: ' + currentQuestions.length;

  renderQuestions();
  window.scrollTo(0, 0);
}

function renderQuestions() {
  questionsArea.innerHTML = currentQuestions.map((q, idx) => {
    const opts = q.options.map((opt, oi) => {
      const letter = String.fromCharCode(65 + oi);
      return '<label class="opt" data-qid="' + q.id + '" data-oi="' + oi + '" onclick="selectOption(' + q.id + ',' + oi + ')">' +
        '<input type="radio" name="q-' + q.id + '" value="' + oi + '"> ' +
        letter + '. ' + escapeHtml(opt) + '</label>';
    }).join('');
    return '<div class="q-box" id="qbox-' + q.id + '">' +
      '<div class="q-text">' + (idx + 1) + '. ' + escapeHtml(q.question) + '</div>' +
      opts + '</div>';
  }).join('');
}

function selectOption(qid, oi) {
  // record click trace
  clickTrace[qid] = clickTrace[qid] || [];
  clickTrace[qid].push(String.fromCharCode(65 + oi));
  currentAnswers[qid] = oi;

  const box = document.getElementById('qbox-' + qid);
  if (!box) return;
  box.querySelectorAll('.opt').forEach(el => {
    el.classList.remove('selected');
    const radio = el.querySelector('input');
    if (radio) radio.checked = false;
  });
  const chosen = box.querySelector('.opt[data-oi="' + oi + '"]');
  if (chosen) {
    chosen.classList.add('selected');
    const radio = chosen.querySelector('input');
    if (radio) radio.checked = true;
  }

  // Auto-submit when 40 questions answered
  const answeredCount = Object.keys(currentAnswers).length;
  if (answeredCount >= 40) {
    alert('40 प्रश्न पूरे हो गए! Auto Submit हो रहा है ✅');
    submitQuiz();
  }
}

// Submit Quiz
function submitQuiz() {
  let correct = 0, wrong = 0, unattempted = 0;

  currentQuestions.forEach(q => {
    const ans = currentAnswers[q.id];
    const correctIndex = Number(q.answer);
    const box = document.getElementById('qbox-' + q.id);
    if (!box) return;

    box.querySelectorAll('.opt').forEach(el => {
      el.classList.remove('selected', 'correct', 'wrong');
      el.style.background = 'linear-gradient(180deg,#ffffff,#f1f5f9)';
      el.style.borderColor = '#cbd5e1';
      el.style.color = '#1e293b';
      el.style.boxShadow = '0 4px 0 #cbd5e1';
    });

    const correctOpt = box.querySelector('.opt[data-oi="' + correctIndex + '"]');
    if (correctOpt) {
      correctOpt.classList.add('correct');
      correctOpt.style.background = 'linear-gradient(180deg,#86efac,#22c55e)';
      correctOpt.style.borderColor = '#15803d';
      correctOpt.style.color = '#052e16';
      correctOpt.style.boxShadow = '0 5px 0 #15803d';
    }

    if (ans === undefined || ans === null) {
      unattempted++;
    } else if (Number(ans) === correctIndex) {
      correct++;
    } else {
      wrong++;
      const wrongOpt = box.querySelector('.opt[data-oi="' + ans + '"]');
      if (wrongOpt) {
        wrongOpt.classList.add('wrong');
        wrongOpt.style.background = 'linear-gradient(180deg,#fca5a5,#ef4444)';
        wrongOpt.style.borderColor = '#b91c1c';
        wrongOpt.style.color = '#450a0a';
        wrongOpt.style.boxShadow = '0 5px 0 #b91c1c';
      }
    }

    box.querySelectorAll('input').forEach(inp => inp.disabled = true);
  });

  const total = currentQuestions.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const timeTaken = Math.round((Date.now() - quizStartTime) / 1000) + ' sec';

  window.SC_QUEUE_PUSH('logTest', {
    name: studentName, chapter: currentSet, score: correct,
    total: total, pct: pct, wrong: wrong, unattempted: unattempted,
    timeTaken: timeTaken, clickTrace: JSON.parse(JSON.stringify(clickTrace || {}))
  });

  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) submitBtn.style.display = 'none';

  const panel = document.getElementById('scorePanel');
  panel.innerHTML = '✅ सही: ' + correct + ' / ' + total +
    '<br>❌ गलत: ' + wrong + ' | ⏭ छोड़े: ' + unattempted +
    '<br>📊 प्रतिशत: ' + pct + '% | ⏱ समय: ' + timeTaken;

  document.getElementById('result-screen').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  homeScreen.classList.remove('hidden');
  quizScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  questionsArea.innerHTML = '';
  scorePanel.innerHTML = '';
  renderSets();
}

// Admin Panel (Visitors list)




let _adminClicks = 0, _adminTimer = null;
function handleAdminClick() {
  _adminClicks++;
  clearTimeout(_adminTimer);
  if (_adminClicks >= 4) {
    _adminClicks = 0;
    const pass = prompt('🔐 Admin password डालें:');
    if (pass === '@1234') loadAdminPanel();
    else if (pass !== null) alert('❌ गलत password!');
    return;
  }
  _adminTimer = setTimeout(() => { _adminClicks = 0; }, 1500);
}

function showDetail(type, id) {
  const detailEl = document.getElementById('detail-' + type + '-' + id);
  if (detailEl) detailEl.classList.toggle('hidden');
}

async function loadAdminPanel() {
  const m = document.getElementById('adminModal');
  m.style.display = 'flex';
  const box = document.getElementById('adminContent');
  box.innerHTML = 'लोड हो रहा है...';
  if (!window.SC) { box.innerHTML = '<span style="color:red">❌ Firebase load नहीं हुआ</span>'; return; }
  try {
    const [visits, users, tests] = await Promise.all([
      window.SC.getVisitors(), window.SC.getUsers(), window.SC.getTests()
    ]);
    let html = '<div style="margin-bottom:10px;font-size:13px;font-weight:800;">' +
      '👣 Visitors: ' + visits.length + ' | 👥 Users: ' + users.length + ' | 📝 Tests: ' + tests.length + '</div>';

    // Visitors
    html += '<h4 style="color:#0c4a6e;">👣 Visitors (click to view detail)</h4>';
    if (!visits.length) html += '<div style="color:#888;font-size:13px;">कोई visitor नहीं</div>';
    visits.slice(0, 50).forEach(v => {
      const d = v.device || {};
      const t = v.created_at?.toDate ? v.created_at.toDate().toLocaleString('hi-IN') : (v.time || '-');
      html += '<div class="visitor-card" onclick="showDetail(\'v\',\'' + v.id + '\')">' +
        '👤 <b>' + escapeHtml(v.user_name || 'Anonymous') + '</b> <span class="pill">' + escapeHtml(v.site || '') + '</span><br>' +
        '🌐 IP: ' + escapeHtml(v.ip || '-') + ' | 🕒 ' + escapeHtml(t) +
        '<div id="detail-v-' + v.id + '" class="detail-box hidden">' +
        '📱 <b>Model:</b> ' + escapeHtml(d.model || '-') + '<br>' +
        '🖥 <b>OS:</b> ' + escapeHtml(d.os || '-') + ' | <b>Browser:</b> ' + escapeHtml(d.browser || '-') + '<br>' +
        '📐 <b>Screen:</b> ' + escapeHtml(d.screen || '-') + ' | 🌍 <b>TZ:</b> ' + escapeHtml(d.tz || '-') + '<br>' +
        '🗣 <b>Lang:</b> ' + escapeHtml(d.lang || '-') + '<br>' +
        '📄 <b>Page:</b> ' + escapeHtml(v.page || '-') + '<br>' +
        '🧬 <b>Visitor ID:</b> ' + escapeHtml(v.visitor_id || '-') +
        '</div></div>';
    });

    // Users
    html += '<h4 style="color:#0c4a6e;">👥 Users (click for detail)</h4>';
    if (!users.length) html += '<div style="color:#888;font-size:13px;">कोई user नहीं</div>';
    users.slice(0, 30).forEach(u => {
      html += '<div class="visitor-card" onclick="showDetail(\'u\',\'' + u.id + '\')">' +
        '👤 <b>' + escapeHtml(u.name || '-') + '</b> — ' + escapeHtml(u.time || '-') +
        '<div id="detail-u-' + u.id + '" class="detail-box hidden">' +
        '🕒 Time: ' + escapeHtml(u.time || '-') + '<br>' +
        '🌐 Site: ' + escapeHtml(u.site || '-') + '<br>' +
        '🆔 Doc ID: ' + escapeHtml(u.id || '-') +
        '</div></div>';
    });

    // Tests
    html += '<h4 style="color:#0c4a6e;">📝 Recent Tests (click for full trace)</h4>';
    if (!tests.length) html += '<div style="color:#888;font-size:13px;">कोई test नहीं</div>';
    tests.slice(0, 30).forEach(t => {
      const trace = t.clickTrace || {};
      const traceHtml = Object.keys(trace).length ? Object.entries(trace).map(([qid, arr]) =>
        '<div>Q' + qid + ': ' + arr.join(' → ') + '</div>'
      ).join('') : '<div>कोई trace नहीं</div>';

      html += '<div class="visitor-card" onclick="showDetail(\'t\',\'' + t.id + '\')">' +
        '👤 <b>' + escapeHtml(t.name || '-') + '</b> — ' + escapeHtml(t.chapter || '-') + '<br>' +
        'स्कोर: <b>' + (t.score ?? '-') + '/' + (t.total ?? '-') + '</b> (' + (t.pct ?? 0) + '%) ' +
        '| ❌ ' + (t.wrong ?? 0) + ' | ⏭ ' + (t.unattempted ?? 0) +
        ' | ⏱ ' + escapeHtml(t.timeTaken || '-') +
        '<div id="detail-t-' + t.id + '" class="detail-box hidden">' +
        '📊 <b>Score:</b> ' + (t.score ?? '-') + '/' + (t.total ?? '-') + ' (' + (t.pct ?? 0) + '%)<br>' +
        '❌ गलत: ' + (t.wrong ?? 0) + ' | ⏭ छोड़े: ' + (t.unattempted ?? 0) + '<br>' +
        '⏱ समय: ' + escapeHtml(t.timeTaken || '-') + '<br>' +
        '🕒 ' + escapeHtml(t.time || '-') + '<br>' +
        '<b>👆 Click Trace:</b><br>' + traceHtml +
        '</div></div>';
    });

    box.innerHTML = html;
  } catch (e) {
    box.innerHTML = '<span style="color:red">❌ Error: ' + escapeHtml(e.message) + '</span>';
  }
}

function closeAdmin() {
  const m = document.getElementById('adminModal');
  if (m) m.style.display = 'none';
}
function openAdmin() { handleAdminClick(); }

// Auto init on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// Auto init on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
