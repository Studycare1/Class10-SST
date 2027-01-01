let clickTrace = {};
let questions = [
  { id: 1, set: "Set 1", question: "निम्नलिखित में से किस दर्पण द्वारा किसी वस्तु का आभासी प्रतिबिंब मिल सकता है?", options: ["समतल दर्पण से", "उत्तल दर्पण से", "अवतल दर्पण से", "इनमें से सभी"], answer: 3, explanation: "" },
  { id: 2, set: "Set 1", question: "आकाश का नीला रंग होना किस परिघटना का परिणाम है?", options: ["परावर्तन", "अपवर्तन", "प्रकीर्णन", "इनमें से कोई नहीं"], answer: 2, explanation: "" },
  { id: 3, set: "Set 1", question: "विरल माध्यम से सघन माध्यम में जाती हुई किरण मुड़ जाती है:", options: ["अभिलंब की ओर", "अभिलंब से दूर", "अभिलंब के साथ संपाती", "इनमें से कोई नहीं"], answer: 0, explanation: "" },
  { id: 4, set: "Set 1", question: "निम्नलिखित में से किस लेंस की फोकस दूरी धनात्मक होती है?", options: ["उत्तल लेंस", "समतल-अवतल लेंस", "अवतल लेंस", "इनमें से कोई नहीं"], answer: 0, explanation: "" },
  { id: 5, set: "Set 1", question: "एक उत्तल लेंस की क्षमता 1 डाइऑप्टर है, तो उस लेंस की फोकस दूरी है:", options: ["1 m", "10 cm", "100 cm", "25 cm"], answer: 2, explanation: "" },
  { id: 6, set: "Set 1", question: "विद्युत आवेश का SI मात्रक क्या है?", options: ["वोल्ट", "ओम", "एम्पियर", "कूलॉम"], answer: 3, explanation: "" },
  { id: 7, set: "Set 1", question: "किस उपकरण में धन (+) और ऋण (-) की चिह्न नहीं होता है:", options: ["आमीटर में", "वोल्टमीटर में", "कुंडली में", "विद्युत सेल में"], answer: 2, explanation: "" },
  { id: 8, set: "Set 1", question: "100W - 220V के विद्युत बल्ब के तंतु का प्रतिरोध क्या होगा?", options: ["900 Ω", "484 Ω", "220 Ω", "100 Ω"], answer: 1, explanation: "" },
  { id: 9, set: "Set 1", question: "निम्न में से कौन-सा संबंध सत्य है?", options: ["V = I/R", "V = R/F", "V = IR", "V = IR²"], answer: 2, explanation: "" },
  { id: 10, set: "Set 1", question: "विद्युत प्रतिरोध के कारण चालक में उत्पन्न होता है:", options: ["प्रत्यास्थता", "चुम्बकत्व", "ऊष्मीय प्रभाव", "इनमें से कोई नहीं"], answer: 2, explanation: "" },
  { id: 11, set: "Set 1", question: "जब कैल्सियम ऑक्साइड जल में डाला जाता है तो किस प्रकार की अभिक्रिया होती है?", options: ["उपचयन", "ऊष्माक्षेपी", "विस्थापन", "इनमें से कोई नहीं"], answer: 1, explanation: "" },
  { id: 12, set: "Set 1", question: "उपचयन में निम्नलिखित में से क्या होता है?", options: ["हाइड्रोजन का विरोग", "इलेक्ट्रॉन का त्याग", "ऑक्सीजन का योग", "इनमें से कोई नहीं"], answer: 1, explanation: "" },
  { id: 13, set: "Set 1", question: "जल में विद्युत अपघटन से कैथोड पर कौन-सी गैस मुक्त होती है?", options: ["ओजोन", "हाइड्रोजन", "ऑक्सीजन", "इनमें से कोई नहीं"], answer: 1, explanation: "" },
  { id: 14, set: "Set 1", question: "जल के एक अणु में हाइड्रोजन एवं ऑक्सीजन के परमाणुओं की संख्या का अनुपात क्या है?", options: ["1:1", "2:1", "3:1", "1:2"], answer: 1, explanation: "" },
  { id: 15, set: "Set 1", question: "चूना जल का रासायनिक नाम है:", options: ["बुझा चूना", "कैल्सियम हाइड्रॉक्साइड", "क्विक चूना", "कैल्सियम ऑक्साइड"], answer: 1, explanation: "" },
  { id: 16, set: "Set 1", question: "निम्नांकित में संक्षारित सूचक कौन है?", options: ["हल्दी", "लाल पत्तागोभी", "मेथिल ऑरेंज", "लिटमस पत्र"], answer: 0, explanation: "" },
  { id: 17, set: "Set 1", question: "शुद्ध सोना क्या कहलाता है?", options: ["22 कैरेट", "24 कैरेट", "20 कैरेट", "12 कैरेट"], answer: 1, explanation: "" },
  { id: 18, set: "Set 1", question: "बॉक्साइड निम्नांकित में से किस धातु का अयस्क है?", options: ["Hg", "Fe", "Al", "Zn"], answer: 2, explanation: "" },
  { id: 19, set: "Set 1", question: "निम्नांकित में किस धातु को केरोसिन में डुबाकर रखते हैं?", options: ["सोडियम", "मैग्नीशियम", "टंगस्टन", "पारा"], answer: 0, explanation: "" },
  { id: 20, set: "Set 1", question: "निम्नलिखित कार्बनिक यौगिकों में कौन-सा यौगिक एल्काइन है?", options: ["एथीन", "मेथेन", "एसिटिलीन", "क्लोरोफॉर्म"], answer: 2, explanation: "" },
  { id: 21, set: "Set 1", question: "ऑक्सीजन के परिवहन के लिए जिम्मेदार रक्त का घटक है?", options: ["RBC", "WBC", "रक्त प्लेटलेट्स", "इनमें से सभी"], answer: 0, explanation: "" },
  { id: 22, set: "Set 1", question: "कवक में पोषण की कौन-सी विधि है?", options: ["स्वपोषी", "समभोजी", "मृतजीवी", "इनमें से कोई नहीं"], answer: 2, explanation: "" },
  { id: 23, set: "Set 1", question: "निम्नलिखित में कौन एक अपघटक है?", options: ["गोल कृमि", "शैवाल", "अमरबेल", "जीवाणु"], answer: 3, explanation: "" },
  { id: 24, set: "Set 1", question: "पौधों के उत्सर्जी पदार्थ हैं:", options: ["टैनिन", "गोंद", "रेजिन", "इनमें से सभी"], answer: 3, explanation: "" },
  { id: 25, set: "Set 1", question: "मस्तिष्क का कौन-सा भाग गंध पहचानने का केंद्र है?", options: ["मध्य-मस्तिष्क", "अग्र-मस्तिष्क", "पश्च-मस्तिष्क", "इनमें से कोई नहीं"], answer: 1, explanation: "" },
  { id: 26, set: "Set 1", question: "मनुष्य के कपाल तंत्रिकाओं की संख्या होती है:", options: ["12 जोड़ी", "31 जोड़ी", "24 जोड़ी", "10 जोड़ी"], answer: 0, explanation: "" },
  { id: 27, set: "Set 1", question: "फल पकाने वाला हॉर्मोन है:", options: ["शिथिलीन", "ऑक्सीन", "जिबरेलिन", "साइटोकाइनिन"], answer: 1, explanation: "" },
  { id: 28, set: "Set 1", question: "मधुमेह रोग पनपता है:", options: ["मोटापा में", "चीनी की कमी से", "इंसुलिन की कमी से", "जीवाणु से"], answer: 2, explanation: "" },
  { id: 29, set: "Set 1", question: "निम्न में से कौन-सा जीवाणु जनित रोग नहीं है?", options: ["मलेरिया", "सिफिलिस", "गोनोरिया", "इनमें से कोई नहीं"], answer: 0, explanation: "" },
  { id: 30, set: "Set 1", question: "मानव युग्मक में लिंग गुणसूत्रों की संख्या होती है:", options: ["1", "2", "3", "4"], answer: 0, explanation: "" },
  { id: 31, set: "Set 1", question: "निम्नांकित में कौन-सा पदार्थ बिना ज्वाला के जलता है?", options: ["मोमबत्ती", "मेथेन गैस", "कैरीसिन", "कोयला"], answer: 1, explanation: "" },
  { id: 32, set: "Set 1", question: "निम्नलिखित में से किस धातु से सोलर सेल बना होता है?", options: ["सोना", "सिलिकन", "जस्ता", "प्लेटिनम"], answer: 1, explanation: "" },
  { id: 33, set: "Set 1", question: "चुम्बकीय फ्लक्स का S.I. मात्रक है:", options: ["वाट", "जूल", "वेबर", "न्यूटन"], answer: 2, explanation: "" },
  { id: 34, set: "Set 1", question: "विद्युत चुम्बक बनाने के लिए किस पदार्थ के छड़ का उपयोग होता है?", options: ["इस्पात", "पीतल", "नरम लोहा", "इनमें से कोई नहीं"], answer: 2, explanation: "" },
  { id: 35, set: "Set 1", question: "विद्युत बल्ब में कौन-सी गैस भरी जाती है?", options: ["निष्क्रिय गैस", "ऑक्सीजन गैस", "नाइट्रोजन गैस", "कोई गैस नहीं"], answer: 0, explanation: "" },
  { id: 36, set: "Set 1", question: "प्रकाश का न्यूनतम तरंगदैर्घ्य है:", options: ["550 nm", "380 nm", "100 nm", "760 nm"], answer: 1, explanation: "" },
  { id: 37, set: "Set 1", question: "हीरे का अपवर्तनांक कितना है?", options: ["1.42", "1.32", "2.24", "2.42"], answer: 3, explanation: "" },
  { id: 38, set: "Set 1", question: "नेत्र का रंगीन भाग होता है:", options: ["कॉर्निया", "रेटिना", "परितारिका", "पुतली"], answer: 2, explanation: "" },
  { id: 39, set: "Set 1", question: "प्रकाश के किस वर्ण के लिए तरंग-दैर्घ्य अधिकतम होता है?", options: ["लाल", "पीला", "बैंगनी", "नीला"], answer: 0, explanation: "" },
  { id: 40, set: "Set 1", question: "निम्नलिखित में से किसका अपवर्तनांक सबसे अधिक होता है?", options: ["वायु", "बर्फ", "काँच", "हीरा"], answer: 3, explanation: "" },
  { id: 41, set: "Set 1", question: "दर्पण का सूत्र है:", options: ["1/v + 1/u = 1/f", "1/u - 1/v = 1/f", "1/v - 1/u = 1/f", "1/f = 1/u + 1/v"], answer: 0, explanation: "" },
  { id: 42, set: "Set 1", question: "आवर्धन का सूत्र है:", options: ["m = v/u", "m = u/v", "m = h/u", "m = f/u"], answer: 0, explanation: "" },
  { id: 43, set: "Set 1", question: "निम्नलिखित में से किस लेंस को अपसारी लेंस कहते हैं?", options: ["अवतल लेंस", "उत्तल लेंस", "उत्तल एवं अवतल", "बाइफोकल"], answer: 0, explanation: "" },
  { id: 44, set: "Set 1", question: "एक गोलीय दर्पण की फोकस दूरी +20 cm है, तो यह कैसा दर्पण है?", options: ["उत्तल", "अवतल", "समतलोत्तल", "इनमें से कोई नहीं"], answer: 0, explanation: "" },
  { id: 45, set: "Set 1", question: "निम्नलिखित में कौन विद्युत का सुचालक है?", options: ["सल्फर", "क्लोरीन", "ग्रेफाइट", "आयोडिन"], answer: 2, explanation: "" },
  { id: 46, set: "Set 1", question: "प्रेरित धारा की दिशा प्राप्त होती है:", options: ["वाम-हस्त नियम से", "दक्षिण-हस्त नियम से", "लेंज के नियम से", "ओम के नियम से"], answer: 2, explanation: "" },
  { id: 47, set: "Set 1", question: "जो दहन कर ऊष्मा उत्पन्न करते हैं, उन्हें कहा जाता है:", options: ["इंजन", "ईंधन", "तापक", "इनमें से कोई नहीं"], answer: 1, explanation: "" },
  { id: 48, set: "Set 1", question: "मेंडलीफ की आवर्त सारणी में वर्गों की संख्या कितनी है?", options: ["10", "9", "8", "7"], answer: 2, explanation: "" },
  { id: 49, set: "Set 1", question: "एल्केन का सामान्य सूत्र क्या है?", options: ["CnH2n", "CnH2n+2", "CnH2n-2", "इनमें से कोई नहीं"], answer: 1, explanation: "" },
  { id: 50, set: "Set 1", question: "कार्बोनिल समूह का संकेत कौन है?", options: ["-CHO", "-COOH", ">CO", "-O-"], answer: 2, explanation: "" },
  { id: 51, set: "Set 1", question: "कैल्सियम की परमाणु संख्या क्या है?", options: ["12", "18", "20", "25"], answer: 2, explanation: "" },
  { id: 52, set: "Set 1", question: "कैलामाइन निम्नांकित में से किस धातु का अयस्क है?", options: ["Zn", "Al", "Fe", "Hg"], answer: 0, explanation: "" },
  { id: 53, set: "Set 1", question: "निम्नांकित में कौन-सी अधातु विद्युत का सुचालक है?", options: ["क्लोरीन", "ग्रेफाइट", "फास्फोरस", "सल्फर"], answer: 1, explanation: "" },
  { id: 54, set: "Set 1", question: "निम्नलिखित में से कौन-सा पदार्थ का जलीय विलयन नीले लिटमस पत्र को लाल कर देता है?", options: ["अम्ल", "क्षार", "लवण", "इनमें से कोई नहीं"], answer: 0, explanation: "" },
  { id: 55, set: "Set 1", question: "शुष्क बर्फ का रासायनिक सूत्र क्या है?", options: ["CO", "CO2", "H2O", "H2O2"], answer: 1, explanation: "" },
  { id: 56, set: "Set 1", question: "कार्बन क्या है?", options: ["धातु", "अधातु", "उपधातु", "कोई नहीं"], answer: 1, explanation: "" },
  { id: 57, set: "Set 1", question: "धातु के ऑक्साइड सामान्यतः होते हैं:", options: ["अम्लीय", "क्षारकीय", "उभयधर्मी", "उदासीन"], answer: 1, explanation: "" },
  { id: 58, set: "Set 1", question: "सबसे कठोर प्राकृतिक पदार्थ कौन है?", options: ["लोथियम", "हीरा", "सोडियम", "पोटैशियम"], answer: 1, explanation: "" },
  { id: 59, set: "Set 1", question: "घरेलू गैस (LPG) का प्रमुख अवयव है:", options: ["मेथेन", "ब्यूटेन", "एथेन", "प्रोपेन"], answer: 1, explanation: "" },
  { id: 60, set: "Set 1", question: "पेंटेन (C5H12) के कितने संरचना-समावयवी संभव हैं?", options: ["2", "3", "4", "5"], answer: 1, explanation: "" },
  { id: 61, set: "Set 1", question: "सोने का परमाणु संख्या है:", options: ["79", "76", "80", "22"], answer: 0, explanation: "" },
  { id: 62, set: "Set 1", question: "अभिक्रिया ZnO + CO → Zn + CO2 में कौन अपचयित होता है?", options: ["CO2", "CO", "Zn", "ZnO"], answer: 3, explanation: "" },
  { id: 63, set: "Set 1", question: "लोहे से जिंक को लेपित करने की क्रिया को कहते हैं:", options: ["संक्षारण", "गैल्वनीकरण", "पानी चढ़ाना", "विद्युत अपघटन"], answer: 1, explanation: "" },
  { id: 64, set: "Set 1", question: "सिल्वर ब्रोमाइड का रंग कैसा होता है?", options: ["सफेद", "पीला", "लाल", "हरा"], answer: 1, explanation: "" },
  { id: 65, set: "Set 1", question: "BS-IV का संबंध है:", options: ["मृदा प्रदूषण से", "ध्वनि प्रदूषण से", "वायु प्रदूषण से", "जल प्रदूषण से"], answer: 2, explanation: "" },
  { id: 66, set: "Set 1", question: "उभयचरों जन्तु कौन नहीं हैं?", options: ["केंचुआ", "कुमिर", "हाइड्रा", "मछली"], answer: 3, explanation: "" },
  { id: 67, set: "Set 1", question: "पारितंत्र में ऊर्जा का प्रवाह होता है:", options: ["एकदिशीय", "बहुदिशीय", "द्विदिशीय", "चक्रीय"], answer: 0, explanation: "" },
  { id: 68, set: "Set 1", question: "निम्नलिखित में कौन पर्यावरण के अंतर्गत आते हैं?", options: ["स्थलमंडल", "जलमंडल", "वायुमंडल", "इनमें से सभी"], answer: 3, explanation: "" },
  { id: 69, set: "Set 1", question: "चिपको आंदोलन किससे संबंधित है?", options: ["वन संरक्षण", "मृदा संरक्षण", "जल संरक्षण", "वृक्षारोपण"], answer: 0, explanation: "" },
  { id: 70, set: "Set 1", question: "मेंडल ने अपने प्रयोगों के लिए किस पौधे को चुना?", options: ["मटर", "चना", "गेहूं", "इनमें से कोई नहीं"], answer: 0, explanation: "" },
  { id: 71, set: "Set 1", question: "कौन-सा अभिलक्षण वंशागत नहीं है?", options: ["आँख का रंग", "चमड़ी का रंग", "शरीर का आकार", "बालों की प्रकृति"], answer: 0, explanation: "" },
  { id: 72, set: "Set 1", question: "डेंगू उत्पन्न कराने वाले मच्छर किस तरह के जल में उत्पन्न होते हैं?", options: ["साफ जल", "गंदा जल", "मीठा जल", "इनमें से सभी"], answer: 0, explanation: "" },
  { id: 73, set: "Set 1", question: "परागकणों में पाए जाते हैं:", options: ["दो पुंज", "चार पुंज", "प्रकुंज", "स्ट्रीक्स"], answer: 0, explanation: "" },
  { id: 74, set: "Set 1", question: "दाँतों की सबसे ऊपरी परत है:", options: ["एनामेल", "इनेमल", "एसिड", "क्राउन"], answer: 0, explanation: "" },
  { id: 75, set: "Set 1", question: "लिटमस का रंग होता है:", options: ["हरा", "लाल", "हल्का नीला", "हल्का पीला"], answer: 0, explanation: "" },
  { id: 76, set: "Set 1", question: "ग्लूकोज के पूर्ण ऑक्सीकरण से क्या मुक्त होता है?", options: ["सिर्फ CO2", "सिर्फ ऊर्जा", "सिर्फ H2O", "इनमें से सभी"], answer: 3, explanation: "" },
  { id: 77, set: "Set 1", question: "पौधों में टैनिन नामक पदार्थ कहाँ संचित रहता है?", options: ["पत्ती में", "छाल में", "जड़ में", "फूल में"], answer: 1, explanation: "" },
  { id: 78, set: "Set 1", question: "तिलचट्टा का श्वसन अंग है:", options: ["ट्रैकिया", "गिलफंड", "त्वचा", "फेफड़ा"], answer: 0, explanation: "" },
  { id: 79, set: "Set 1", question: "R.B.C. की जीवन-अवधि होती है:", options: ["120 दिन", "180 दिन", "80 दिन", "220 दिन"], answer: 0, explanation: "" },
  { id: 80, set: "Set 1", question: "जीन शब्द किसने प्रस्तुत किया?", options: ["जॉनसन", "लैमार्क", "मेंडल", "मॉर्गन"], answer: 0, explanation: "" }
];

const NAME_KEY = 'studycare_name_class10_science';
const VISIT_KEY = 'studycare_visited_class10_science';
let studentName = localStorage.getItem(NAME_KEY) || '';
let currentSet = '', currentQuestions = [], currentAnswers = {}, quizStartTime = 0;

const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const setList = document.getElementById('setList');
const questionsArea = document.getElementById('questionsArea');
const quizTitle = document.getElementById('quizTitle');
const quizProgress = document.getElementById('quizProgress');
const scorePanel = document.getElementById('scorePanel');
const totalQEl = document.getElementById('totalQ');
const welcomeMsg = document.getElementById('welcomeMsg');
const visitorCountEl = document.getElementById('visitorCount');

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

async function getDeviceInfo() {
  const ua = navigator.userAgent;
  let ip = 'unknown';
  try { const res = await fetch('https://api.ipify.org?format=json'); const d = await res.json(); ip = d.ip || 'unknown'; } catch (e) {}
  return { ip, model: ua.substring(0, 60), os: /Android/i.test(ua) ? 'Android' : (/iPhone|iPad/i.test(ua) ? 'iOS' : 'Other'), browser: /Chrome/i.test(ua) ? 'Chrome' : 'Other', screen: screen.width+'x'+screen.height, lang: navigator.language, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, ua };
}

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
  clickTrace = {};
  quizStartTime = Date.now();
  homeScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  quizScreen.classList.remove('hidden');
  quizTitle.textContent = '📝 ' + setName + ' — ' + studentName;
  quizProgress.textContent = 'कुल प्रश्न: ' + currentQuestions.length + ' (कोई भी 40 करें)';
  renderQuestions();
  window.scrollTo(0, 0);
}

function renderQuestions() {
  questionsArea.innerHTML = currentQuestions.map((q, idx) => {
    const opts = q.options.map((opt, oi) => {
      const letter = String.fromCharCode(65 + oi);
      return '<label class="opt" data-qid="' + q.id + '" data-oi="' + oi + '" onclick="selectOption(' + q.id + ',' + oi + ')">' +
        '<input type="radio" name="q-' + q.id + '" value="' + oi + '"> ' + letter + '. ' + escapeHtml(opt) + '</label>';
    }).join('');
    return '<div class="q-box" id="qbox-' + q.id + '"><div class="q-text">' + (idx + 1) + '. ' + escapeHtml(q.question) + '</div>' + opts + '</div>';
  }).join('');
}

function selectOption(qid, oi) {
  clickTrace[qid] = clickTrace[qid] || [];
  clickTrace[qid].push(String.fromCharCode(65 + oi));
  currentAnswers[qid] = oi;
  const box = document.getElementById('qbox-' + qid);
  if (!box) return;
  box.querySelectorAll('.opt').forEach(el => {
    el.classList.remove('selected');
    const r = el.querySelector('input'); if (r) r.checked = false;
  });
  const chosen = box.querySelector('.opt[data-oi="' + oi + '"]');
  if (chosen) { chosen.classList.add('selected'); const r = chosen.querySelector('input'); if (r) r.checked = true; }
  if (Object.keys(currentAnswers).length >= 40) {
    alert('40 प्रश्न पूरे हो गए! Auto Submit ✅');
    submitQuiz();
  }
}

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
      el.style.borderColor = '#cbd5e1'; el.style.color = '#1e293b'; el.style.boxShadow = '0 4px 0 #cbd5e1';
    });
    const correctOpt = box.querySelector('.opt[data-oi="' + correctIndex + '"]');
    if (correctOpt) {
      correctOpt.classList.add('correct');
      correctOpt.style.background = 'linear-gradient(180deg,#86efac,#22c55e)';
      correctOpt.style.borderColor = '#15803d'; correctOpt.style.color = '#052e16'; correctOpt.style.boxShadow = '0 5px 0 #15803d';
    }
    if (ans === undefined || ans === null) unattempted++;
    else if (Number(ans) === correctIndex) correct++;
    else {
      wrong++;
      const wrongOpt = box.querySelector('.opt[data-oi="' + ans + '"]');
      if (wrongOpt) {
        wrongOpt.classList.add('wrong');
        wrongOpt.style.background = 'linear-gradient(180deg,#fca5a5,#ef4444)';
        wrongOpt.style.borderColor = '#b91c1c'; wrongOpt.style.color = '#450a0a'; wrongOpt.style.boxShadow = '0 5px 0 #b91c1c';
      }
    }
    box.querySelectorAll('input').forEach(inp => inp.disabled = true);
  });
  const total = currentQuestions.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const timeTaken = Math.round((Date.now() - quizStartTime) / 1000) + ' sec';
  window.SC_QUEUE_PUSH('logTest', {
    name: studentName, chapter: currentSet, score: correct, total: total, pct: pct,
    wrong: wrong, unattempted: unattempted, timeTaken: timeTaken, clickTrace: JSON.parse(JSON.stringify(clickTrace || {}))
  });
  const sb = document.getElementById('submitBtn'); if (sb) sb.style.display = 'none';
  scorePanel.innerHTML = '✅ सही: ' + correct + ' / ' + total + '<br>❌ गलत: ' + wrong + ' | ⏭ छोड़े: ' + unattempted + '<br>📊 प्रतिशत: ' + pct + '% | ⏱ समय: ' + timeTaken;
  resultScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  homeScreen.classList.remove('hidden');
  quizScreen.classList.add('hidden');
  resultScreen.classList.add('hidden');
  questionsArea.innerHTML = '';
  scorePanel.innerHTML = '';
  const sb = document.getElementById('submitBtn'); if (sb) sb.style.display = '';
  renderSets();
}

async function initApp() {
  totalQEl.textContent = questions.length;
  if (studentName) welcomeMsg.textContent = '👤 ' + studentName;
  renderSets();
  if (!localStorage.getItem(VISIT_KEY)) {
    const info = await getDeviceInfo();
    localStorage.setItem(VISIT_KEY, '1');
    window.SC_QUEUE_PUSH('logVisit', { page: location.pathname, device: info, time: new Date().toLocaleString('hi-IN') });
  }
  visitorCountEl.textContent = Math.floor(Math.random() * 20) + 12;
}

let _adminClicks = 0, _adminTimer = null;
function handleAdminClick() {
  _adminClicks++; clearTimeout(_adminTimer);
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
  const el = document.getElementById('detail-' + type + '-' + id);
  if (el) el.classList.toggle('hidden');
}

async function loadAdminPanel() {
  const m = document.getElementById('adminModal');
  m.style.display = 'flex';
  const box = document.getElementById('adminContent');
  box.innerHTML = 'लोड हो रहा है...';
  if (!window.SC) { box.innerHTML = '<span style="color:red">❌ Firebase load नहीं हुआ</span>'; return; }
  try {
    const [visits, users, tests] = await Promise.all([window.SC.getVisitors(), window.SC.getUsers(), window.SC.getTests()]);
    let html = '<div style="margin-bottom:10px;font-size:13px;font-weight:800;">👣 Visitors: ' + visits.length + ' | 👥 Users: ' + users.length + ' | 📝 Tests: ' + tests.length + '</div>';
    html += '<h4 style="color:#0c4a6e;">👣 Visitors (click)</h4>';
    if (!visits.length) html += '<div style="color:#888;font-size:13px;">कोई visitor नहीं</div>';
    visits.slice(0, 50).forEach(v => {
      const d = v.device || {};
      const t = v.created_at?.toDate ? v.created_at.toDate().toLocaleString('hi-IN') : (v.time || '-');
      html += '<div class="visitor-card" onclick="showDetail(\'v\',\'' + v.id + '\')">👤 <b>' + escapeHtml(v.user_name || 'Anonymous') + '</b> <span class="pill">' + escapeHtml(v.site || '') + '</span><br>🌐 IP: ' + escapeHtml(v.ip || '-') + ' | 🕒 ' + escapeHtml(t) +
        '<div id="detail-v-' + v.id + '" class="detail-box hidden">📱 <b>Model:</b> ' + escapeHtml(d.model || '-') + '<br>🖥 <b>OS:</b> ' + escapeHtml(d.os || '-') + ' | <b>Browser:</b> ' + escapeHtml(d.browser || '-') + '<br>📐 <b>Screen:</b> ' + escapeHtml(d.screen || '-') + ' | 🌍 <b>TZ:</b> ' + escapeHtml(d.tz || '-') + '<br>🗣 <b>Lang:</b> ' + escapeHtml(d.lang || '-') + '<br>📄 <b>Page:</b> ' + escapeHtml(v.page || '-') + '<br>🧬 <b>Visitor ID:</b> ' + escapeHtml(v.visitor_id || '-') + '</div></div>';
    });
    html += '<h4 style="color:#0c4a6e;">👥 Users</h4>';
    if (!users.length) html += '<div style="color:#888;font-size:13px;">कोई user नहीं</div>';
    users.slice(0, 30).forEach(u => {
      html += '<div class="visitor-card" onclick="showDetail(\'u\',\'' + u.id + '\')">👤 <b>' + escapeHtml(u.name || '-') + '</b> — ' + escapeHtml(u.time || '-') + '<div id="detail-u-' + u.id + '" class="detail-box hidden">🕒 ' + escapeHtml(u.time || '-') + '<br>🌐 ' + escapeHtml(u.site || '-') + '<br>🆔 ' + escapeHtml(u.id || '-') + '</div></div>';
    });
    html += '<h4 style="color:#0c4a6e;">📝 Recent Tests</h4>';
    if (!tests.length) html += '<div style="color:#888;font-size:13px;">कोई test नहीं</div>';
    tests.slice(0, 30).forEach(t => {
      const trace = t.clickTrace || {};
      const traceHtml = Object.keys(trace).length ? Object.entries(trace).map(([qid, arr]) => '<div>Q' + qid + ': ' + arr.join(' → ') + '</div>').join('') : '<div>कोई trace नहीं</div>';
      html += '<div class="visitor-card" onclick="showDetail(\'t\',\'' + t.id + '\')">👤 <b>' + escapeHtml(t.name || '-') + '</b> — ' + escapeHtml(t.chapter || '-') + '<br>स्कोर: <b>' + (t.score ?? '-') + '/' + (t.total ?? '-') + '</b> (' + (t.pct ?? 0) + '%) | ❌ ' + (t.wrong ?? 0) + ' | ⏭ ' + (t.unattempted ?? 0) + ' | ⏱ ' + escapeHtml(t.timeTaken || '-') +
        '<div id="detail-t-' + t.id + '" class="detail-box hidden">📊 <b>Score:</b> ' + (t.score ?? '-') + '/' + (t.total ?? '-') + ' (' + (t.pct ?? 0) + '%)<br>❌ ' + (t.wrong ?? 0) + ' | ⏭ ' + (t.unattempted ?? 0) + '<br>⏱ ' + escapeHtml(t.timeTaken || '-') + '<br>🕒 ' + escapeHtml(t.time || '-') + '<br><b>👆 Click Trace:</b><br>' + traceHtml + '</div></div>';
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

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
else initApp();
