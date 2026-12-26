(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[974],{8440:(e,s,t)=>{"use strict";t.r(s),t.d(s,{default:()=>Y});var i=t(5155),a=t(2115);function l({api:e,lang:s,t}){let[r,n]=(0,a.useState)([]),[o,c]=(0,a.useState)(!1);return(0,i.jsxs)("section",{children:[(0,i.jsx)("h2",{children:"EcoBot"}),(0,i.jsx)("p",{children:t("Ask about sorting or scheduling. Local AI needs Ollama. Avoid personal details.")}),r.map((e,s)=>(0,i.jsxs)("div",{className:"item",children:[(0,i.jsx)("b",{children:e.question}),(0,i.jsx)("p",{children:e.text}),(0,i.jsx)("span",{className:"pill",children:t(e.generated?"Generated with Ollama":"Offline guide")}),e.generated&&(0,i.jsxs)("p",{children:[t("Guide")," \xb7 ",e.reference]})]},s)),(0,i.jsxs)("form",{onSubmit:async i=>{if(i.preventDefault(),o)return;let a=i.currentTarget,l=String(new FormData(a).get("question")).trim();if(l){c(!0);try{let t=await e("chat",{lang:s,text:l});n(e=>[...e,{question:l,...t}]),a.reset()}catch{n(e=>[...e,{question:l,text:t("Connection failed")}])}finally{c(!1)}}},children:[(0,i.jsx)("textarea",{name:"question",required:!0,maxLength:600,placeholder:t("Where do I put a bottle?")}),(0,i.jsx)("button",{disabled:o,children:t(o?"Thinking…":"Ask EcoBot")})]}),(0,i.jsx)("button",{className:"link",onClick:()=>n([]),children:t("Clear conversation")})]})}function r({demo:e,api:s,t,role:l}){let[n,o]=(0,a.useState)(!1),[c,d]=(0,a.useState)([]),[h,u]=(0,a.useState)("");return(0,a.useEffect)(()=>{let e=!0,t=async()=>{try{let t=await s("gps");e&&d(t)}catch{e&&(d([]),u("Connection failed"))}};t();let i=setInterval(t,5e3);return()=>{e=!1,clearInterval(i)}},[]),(0,a.useEffect)(()=>{if(!n)return;let e=0,t=!1,i=Promise.resolve();function a(){t=!0,o(!1),d([]),fetch("/api/v1/gps/stop",{method:"POST",headers:{"X-WasteWise":"1"},keepalive:!0}).catch(()=>{})}if(!navigator.geolocation){u("Location unavailable"),o(!1);return}let l=navigator.geolocation.watchPosition(({coords:l})=>{t||Date.now()-e<4500||(e=Date.now(),i=i.then(async()=>{if(t)return;let{latitude:e,longitude:i,accuracy:r}=l;try{await s("gps",{lat:e,lon:i,accuracy:r}),t?a():d(await s("gps"))}catch{u("Connection failed"),a()}}))},()=>{u("Location unavailable"),a()},{enableHighAccuracy:!0,maximumAge:3e3,timeout:25e3});return window.addEventListener("pagehide",a),()=>{navigator.geolocation.clearWatch(l),window.removeEventListener("pagehide",a),a()}},[n]),(0,i.jsxs)("section",{children:[(0,i.jsx)("h2",{children:t("Live locations")}),e&&(0,i.jsx)("p",{children:t("Demo roles are shared. Use test coordinates only.")}),(0,i.jsx)("p",{children:t("Only collectors and administrators can view shared positions. Updates expire after 90 seconds. Leaving this page stops sharing.")}),"Collector"===l&&(0,i.jsx)("button",{onClick:()=>{u(""),o(!n)},children:t(n?"Stop sharing":"Share my location")}),(0,i.jsx)("p",{children:t(h)}),!c.length&&(0,i.jsx)("p",{children:t("No current positions")}),c.map(e=>(0,i.jsxs)("div",{className:"item",children:[(0,i.jsx)("b",{children:e.collector}),(0,i.jsxs)("p",{children:[e.lat.toFixed(5),", ",e.lon.toFixed(5)," \xb7 \xb1",Math.round(e.accuracy)," m \xb7 ",new Date(1e3*e.at).toLocaleTimeString()]}),(0,i.jsxs)("a",{className:"link",target:"_blank",rel:"noopener noreferrer",href:"https://www.openstreetmap.org/?mlat="+e.lat+"&mlon="+e.lon+"#map=17/"+e.lat+"/"+e.lon,children:[t("Open in OpenStreetMap")," ↗"]})]},e.collector))]})}function n({url:e,result:s,t}){return(0,i.jsx)(i.Fragment,{children:(0,i.jsxs)("div",{className:"photo",children:[(0,i.jsx)("img",{src:e,alt:t("Selected waste")}),s?.items?.map(({box:e},s)=>(0,i.jsx)("span",{style:{left:100*e[0]+"%",top:100*e[1]+"%",width:(e[2]-e[0])*100+"%",height:(e[3]-e[1])*100+"%"},children:(0,i.jsx)("b",{children:s+1})},s))]})})}let o=new Map(`Language|भाषा|भाषा
01 / PUNE CAMPUS PILOT|०१ / पुणे परिसर प्रकल्प|०१ / पुणे परिसर परियोजना
Sort smarter.|योग्य वर्गीकरण करा.|सही छँटाई करें।
Keep campus|परिसर ठेवा|परिसर रखें
cleaner.|स्वच्छ.|स्वच्छ।
Identify materials, plan collections and follow every handover in one place.|कचरा ओळखा, संकलनाचे नियोजन करा आणि हस्तांतरणाचा मागोवा घ्या.|कचरा पहचानें, संग्रह की योजना बनाएं और हस्तांतरण की जानकारी पाएं।
Campus operations • WasteWise AI|परिसर व्यवस्थापन • WasteWise AI|परिसर प्रबंधन • WasteWise AI
Email|ईमेल|ईमेल
Password|पासवर्ड|पासवर्ड
10 or more characters|किमान १० अक्षरे|कम से कम १० अक्षर
Explore the local demo|स्थानिक प्रात्यक्षिक पहा|स्थानीय डेमो देखें
Choose a role to try the shared simulation.|सामायिक सिम्युलेशनसाठी भूमिका निवडा.|साझा सिमुलेशन के लिए भूमिका चुनें।
Create an account|खाते तयार करा|खाता बनाएं
Welcome back|पुन्हा स्वागत आहे|फिर से स्वागत है
Register as a campus citizen.|नागरिक म्हणून नोंदणी करा.|नागरिक के रूप में पंजीकरण करें।
Sign in to your campus workspace.|परिसर व्यवस्थापनासाठी प्रवेश करा.|परिसर प्रबंधन में प्रवेश करें।
Already registered? Sign in|नोंदणी झाली आहे? प्रवेश करा|पहले से पंजीकृत हैं? प्रवेश करें
Create a citizen account|नागरिक खाते तयार करा|नागरिक खाता बनाएं
Register|नोंदणी करा|पंजीकरण करें
Sign in|प्रवेश करा|प्रवेश करें
Admin|प्रशासक|प्रशासक
Super Admin|मुख्य प्रशासक|मुख्य प्रशासक
Collector|संकलक|संग्रहकर्ता
Recycler|पुनर्चक्रण संस्था|पुनर्चक्रण संस्था
Citizen|नागरिक|नागरिक
WORKSPACE|कार्यस्थळ|कार्यक्षेत्र
Source code|स्रोत कोड|स्रोत कोड
Sign out|बाहेर पडा|लॉग आउट
Pune campus|पुणे परिसर|पुणे परिसर
Mixed sources|मिश्र स्रोत|मिश्रित स्रोत
Simulation|सिम्युलेशन|सिमुलेशन
Refresh|पुन्हा लोड करा|ताज़ा करें
Toggle theme|रंगसंगती बदला|थीम बदलें
Overview|आढावा|अवलोकन
Waste scanner|कचरा स्कॅनर|कचरा स्कैनर
Bin monitor|डब्यांची स्थिती|डिब्बों की स्थिति
Collection routes|संकलन मार्ग|संग्रह मार्ग
Service desk|सेवा केंद्र|सेवा केंद्र
Marketplace|बाजारपेठ|बाज़ार
Food records|अन्न नोंदी|भोजन रिकॉर्ड
Model results|मॉडेलचे निकाल|मॉडल परिणाम
Sorting guide|वर्गीकरण मार्गदर्शक|छँटाई मार्गदर्शिका
Activity log|कृती नोंद|गतिविधि लॉग
Live GPS|थेट जीपीएस|लाइव जीपीएस
Campus overview|परिसराचा आढावा|परिसर का अवलोकन
Monitor bin capacity and coordinate collections.|डब्यांतील जागा तपासा आणि संकलनाचे नियोजन करा.|डिब्बों की क्षमता देखें और संग्रह का समन्वय करें।
Single item or YOLO multi-object scan|एक वस्तू किंवा YOLO ने अनेक वस्तू स्कॅन करा|एक वस्तु या YOLO से कई वस्तुएँ स्कैन करें
Select a bin to inspect its forecast.|अंदाज पाहण्यासाठी डबा निवडा.|अनुमान देखने के लिए डिब्बा चुनें।
Compare priority order with optimized trips.|प्राधान्यक्रम व सुधारित फेऱ्या यांची तुलना करा.|प्राथमिकता क्रम और अनुकूलित फेरों की तुलना करें।
Follow complaints and pickups from submission to handover.|तक्रारी व संकलन विनंत्यांचा मागोवा घ्या.|शिकायतों और संग्रह अनुरोधों की स्थिति देखें।
Local listings • No real payments|स्थानिक नोंदी • प्रत्यक्ष व्यवहार नाहीत|स्थानीय सूची • वास्तविक भुगतान नहीं
Record canteen demand in kilograms.|उपाहारगृहाची मागणी किलोमध्ये नोंदवा.|कैंटीन की माँग किलो में दर्ज करें।
Measured evaluation on a held-out dataset.|स्वतंत्र चाचणी संचावरील निकाल.|अलग परीक्षण डेटा पर मूल्यांकन।
Local reference • Confirm campus rules before disposal.|स्थानिक मार्गदर्शन • आधी नियम तपासा.|स्थानीय संदर्भ • पहले परिसर के नियम जाँचें।
Recent campus operations|अलीकडील कृती|हाल की गतिविधियाँ
Campus sorting assistant|वर्गीकरण सहाय्यक|छँटाई सहायक
Location sharing is optional.|स्थान शेअर करणे ऐच्छिक आहे.|स्थान साझा करना वैकल्पिक है।
Export CSV|CSV मिळवा|CSV डाउनलोड करें
Advance 1h|१ तास पुढे|१ घंटा आगे
New request|नवीन विनंती|नया अनुरोध
Total bins|एकूण डबे|कुल डिब्बे
10 collection points|१० संकलन केंद्रे|१० संग्रह केंद्र
Average fill|सरासरी भराव|औसत भराव
Across all bins|सर्व डब्यांची सरासरी|सभी डिब्बों में
Near capacity|जवळपास भरलेले|लगभग भरे
Over 80% full|८०% पेक्षा अधिक|८०% से अधिक
Eco points|हरित गुण|हरित अंक
Open requests|प्रलंबित विनंत्या|लंबित अनुरोध
Verified activities|सत्यापित कृती|सत्यापित गतिविधियाँ
In your workspace|तुमच्या कार्यस्थळी|आपके कार्यक्षेत्र में
Campus map|परिसर नकाशा|परिसर का नक्शा
Campus schematic|परिसराची रूपरेषा|परिसर का रेखाचित्र
Plan route|मार्ग ठरवा|मार्ग बनाएं
● Up to 80%|● ८०% पर्यंत|● ८०% तक
● High|● जास्त|● अधिक
● Critical|● तातडीचे|● गंभीर
Schematic \xb7 Fill %|रूपरेषा \xb7 भराव %|रेखाचित्र \xb7 भराव %
Collection priority|संकलन प्राधान्य|संग्रह प्राथमिकता
View all|सर्व पहा|सभी देखें
Average fill forecast|सरासरी भरावाचा अंदाज|औसत भराव का अनुमान
Linear model \xb7 Simulated campus|रेषीय मॉडेल \xb7 काल्पनिक परिसर|रैखिक मॉडल \xb7 काल्पनिक परिसर
Now|आता|अभी
+1 hour|+१ तास|+१ घंटा
+3 hours|+३ तास|+३ घंटे
+6 hours|+६ तास|+६ घंटे
Canteen|उपाहारगृह|कैंटीन
AIML block|एआयएमएल विभाग|एआईएमएल विभाग
Library|ग्रंथालय|पुस्तकालय
Hostel|वसतिगृह|छात्रावास
Main gate|मुख्य प्रवेशद्वार|मुख्य द्वार
Auditorium|सभागृह|सभागार
Computer lab|संगणक प्रयोगशाळा|कंप्यूटर लैब
Sports ground|क्रीडांगण|खेल मैदान
Parking|वाहनतळ|पार्किंग
Admin block|प्रशासन विभाग|प्रशासन भवन
Dry|सुका|सूखा
Wet|ओला|गीला
Manual|हाताने नोंद|मैनुअल
Collection|संकलन|संग्रह
Single item|एक वस्तू|एक वस्तु
Multiple objects|अनेक वस्तू|कई वस्तुएँ
Identify an item|वस्तू ओळखा|वस्तु पहचानें
Photograph one clean item on a plain surface. Avoid private details.|सपाट पृष्ठभागावर एका वस्तूचा फोटो घ्या. खाजगी माहिती टाळा.|सादी सतह पर एक वस्तु का फोटो लें। निजी जानकारी से बचें।
Find supported everyday objects. Object labels do not confirm material.|दैनंदिन वस्तू शोधा. नावावरून पदार्थ ठरत नाही.|रोज़मर्रा की वस्तुएँ पहचानें। नाम से सामग्री तय नहीं होती।
Choose photo or open camera|फोटो निवडा किंवा कॅमेरा उघडा|फोटो चुनें या कैमरा खोलें
No supported objects detected|ओळखीची वस्तू आढळली नाही|समर्थित वस्तु नहीं मिली
Selected waste|निवडलेला कचरा|चुना गया कचरा
Analyzing…|विश्लेषण सुरू आहे…|विश्लेषण जारी है…
Uncertain •|अनिश्चित •|अनिश्चित •
Check manually with campus staff.|कर्मचाऱ्यांकडून तपासून घ्या.|कर्मचारियों से जाँच करवाएँ।
Possible dry material. Check cleanliness and local acceptance.|सुका कचरा असू शकतो. स्वच्छता व स्थानिक नियम तपासा.|सूखा कचरा हो सकता है। सफाई और स्थानीय नियम जाँचें।
Correct the label|योग्य वर्ग लिहा|सही वर्ग लिखें
Save correction|दुरुस्ती साठवा|सुधार सहेजें
Single item history|एकेरी स्कॅन नोंदी|एकल स्कैन इतिहास
Model scores are uncalibrated. Food, batteries and other unseen items can be misclassified even at high scores. Images are discarded after analysis.|गुण अचूकतेची हमी देत नाहीत. अन्न, बॅटरी व अपरिचित वस्तूंची ओळख चुकू शकते. विश्लेषणानंतर फोटो काढले जातात.|अंक सटीकता की गारंटी नहीं हैं। भोजन, बैटरी और अनजान वस्तुओं की पहचान गलत हो सकती है। विश्लेषण के बाद फोटो हट जाते हैं।
View model results →|मॉडेलचे निकाल →|मॉडल परिणाम →
• 100 L bin|• १०० लिटरचा डबा|• १०० लीटर का डिब्बा
% full|% भरलेला|% भरा
Estimated full in|संकलन न केल्यास अंदाजे|संग्रह न होने पर लगभग
over 24|२४ पेक्षा जास्त|२४ से अधिक
hours without collection.|तासांत भरेल.|घंटों में भरेगा।
Report this bin|तक्रार नोंदवा|शिकायत दर्ज करें
Manual fill %|भराव नोंदवा %|भराव दर्ज करें %
Update reading|नोंद बदला|रीडिंग बदलें
Advance all simulated readings|सिम्युलेशन पुढे न्या|सिमुलेशन आगे बढ़ाएं
Filter by site, stream or ID|ठिकाण, प्रकार किंवा क्रमांक|स्थान, प्रकार या क्रमांक
West depot • Numbered stops • Straight-line schematic units. Each 100 L bin contributes its current volume. Wet and dry trips are separate.|पश्चिम केंद्र • क्रमांकित थांबे • सरळ रेषेतील अंतर. प्रत्येक १०० लिटर डब्यातील भराव मोजला जातो. ओल्या व सुक्या कचऱ्याच्या फेऱ्या स्वतंत्र आहेत.|पश्चिम केंद्र • क्रमांकित पड़ाव • सीधी दूरी। हर १०० लीटर डिब्बे का मौजूदा भराव गिना जाता है। गीले और सूखे कचरे के फेरे अलग हैं।
Plan a collection|संकलनाचे नियोजन|संग्रह की योजना
Vehicle capacity (L)|वाहन क्षमता (लि.)|वाहन क्षमता (ली.)
Minimum fill (%)|किमान भराव (%)|न्यूनतम भराव (%)
Optimize trips|फेऱ्या सुधारा|फेरे अनुकूलित करें
Trip|फेरी|फेरा
Priority order → shortest order|प्राधान्यक्रम → सर्वात कमी अंतर|प्राथमिकता → सबसे छोटी दूरी
Trips grouped by fill priority and capacity. Each trip is optimized separately.|भराव व क्षमतेनुसार गट करून प्रत्येक फेरीचा मार्ग ठरवला आहे.|भराव और क्षमता के आधार पर हर फेरे का मार्ग अलग तय होता है।
Requests (|विनंत्या (|अनुरोध (
No requests for your role yet.|सध्या विनंत्या नाहीत.|अभी कोई अनुरोध नहीं है।
Complaint|तक्रार|शिकायत
Pickup|संकलन|संग्रह
Preferred time|अपेक्षित वेळ|पसंदीदा समय
Submit request|विनंती पाठवा|अनुरोध भेजें
Assignment goes to the shared collector queue. Admins close collected complaints. Recyclers confirm pickups.|विनंती संकलकांकडे जाते. प्रशासक तक्रार बंद करतात. पुनर्चक्रण संस्था संकलनाची पुष्टी करते.|अनुरोध संग्रहकर्ताओं को मिलते हैं। प्रशासक शिकायत बंद करते हैं। पुनर्चक्रण संस्था संग्रह की पुष्टि करती है।
Submitted|सादर|दर्ज
Assigned|सोपवले|सौंपा गया
Collected|संकलित|एकत्रित
Resolved|निराकरण झाले|समाधान हुआ
Accepted|स्वीकृत|स्वीकृत
Reopened|पुन्हा सुरू|फिर से खुला
Assign to collector|संकलकाला सोपवा|संग्रहकर्ता को सौंपें
Confirm collection|संकलन नोंदवा|संग्रह की पुष्टि करें
Confirm acceptance|स्वीकृती नोंदवा|स्वीकृति की पुष्टि करें
Resolve|निकाली काढा|समाधान करें
Reopen|पुन्हा उघडा|फिर खोलें
Describe the bin issue|समस्या लिहा|समस्या लिखें
Describe material and quantity|साहित्य व प्रमाण लिहा|सामग्री और मात्रा लिखें
Collected kg|संकलित किलो|एकत्रित किलो
Recyclable materials|पुनर्चक्रण साहित्य|पुनर्चक्रण सामग्री
No listings yet. Add the first material.|अजून नोंदी नाहीत. साहित्य जोडा.|अभी कोई सूची नहीं है। सामग्री जोड़ें।
Reserve|आरक्षित करा|आरक्षित करें
Available|उपलब्ध|उपलब्ध
Reserved|आरक्षित|आरक्षित
List a material|साहित्य नोंदवा|सामग्री दर्ज करें
Material and quantity|साहित्य व प्रमाण|सामग्री और मात्रा
Asking price (₹)|अपेक्षित किंमत (₹)|माँगी गई कीमत (₹)
List for recycling|पुनर्चक्रणासाठी नोंदवा|पुनर्चक्रण के लिए जोड़ें
Next meal estimate|पुढील जेवणाचा अंदाज|अगले भोजन का अनुमान
No records|नोंदी नाहीत|कोई रिकॉर्ड नहीं
Average consumption over up to seven recent entries.|मागील सात नोंदींपर्यंतचा सरासरी वापर.|पिछली अधिकतम सात प्रविष्टियों की औसत खपत।
kg prepared \xb7|किलो तयार \xb7|किलो तैयार \xb7
kg left|किलो शिल्लक|किलो शेष
Add meal|जेवणाची नोंद|भोजन जोड़ें
Save meal|नोंद साठवा|भोजन सहेजें
Kilograms prepared|तयार केलेले किलो|तैयार किलो
Kilograms used|वापरलेले किलो|खपत किलो
Waste classification|कचरा वर्गीकरण|कचरा वर्गीकरण
TrashNet test accuracy \xb7|TrashNet चाचणी अचूकता \xb7|TrashNet परीक्षण सटीकता \xb7
photos. Frozen MobileNetV2 encoder with a trained logistic regression head. Exact duplicates removed. Similar backgrounds may inflate results.|फोटो. MobileNetV2 व लॉजिस्टिक रिग्रेशन वापरले. हुबेहूब प्रती वगळल्या. समान पार्श्वभूमीमुळे गुण वाढू शकतात.|चित्र। MobileNetV2 और लॉजिस्टिक रिग्रेशन का उपयोग किया। हूबहू प्रतियाँ हटाईं। समान पृष्ठभूमि से अंक बढ़ सकते हैं।
F1 by category|वर्गानुसार F1|वर्ग के अनुसार F1
training \xb7|प्रशिक्षण \xb7|प्रशिक्षण \xb7
validation \xb7|पडताळणी \xb7|सत्यापन \xb7
test|चाचणी|परीक्षण
Hourly fill prediction|तासानुसार भराव अंदाज|प्रति घंटा भराव अनुमान
Mean absolute error in percentage points for hourly growth. Linear regression trained on 75 simulated days and evaluated on the next 15. Longer horizon forecasts add hourly predictions until full.|तासाच्या वाढीतील सरासरी निरपेक्ष त्रुटी टक्केवारी बिंदूंमध्ये. ७५ काल्पनिक दिवसांच्या प्रशिक्षणानंतर पुढील १५ दिवसांवर चाचणी केली. पुढील अंदाजासाठी तासांची वाढ जोडली जाते.|प्रति घंटा वृद्धि की औसत निरपेक्ष त्रुटि प्रतिशत अंकों में। ७५ काल्पनिक दिनों पर प्रशिक्षण और अगले १५ दिनों पर परीक्षण। आगे के अनुमान में प्रति घंटे की वृद्धि जोड़ी जाती है।
These results do not establish performance on real bins. Test with dated campus readings before relying on forecasts.|प्रत्यक्ष वापरापूर्वी स्थानिक नोंदींवर चाचणी करा.|भरोसा करने से पहले वास्तविक स्थानीय रीडिंग पर जाँचें।
Search materials|साहित्य शोधा|सामग्री खोजें
No changes yet.|अद्याप बदल नाहीत.|अभी बदलाव नहीं हुए।
Food & fruit peels|अन्न व फळांच्या साली|खाना और फलों के छिलके
Clean paper & cardboard|स्वच्छ कागद व पुठ्ठा|साफ कागज़ और गत्ता
Plastic, metal & glass|प्लास्टिक, धातू व काच|प्लास्टिक, धातु और काँच
Sanitary items|स्वच्छता साहित्य|सैनिटरी सामग्री
Batteries, bulbs & paint|बॅटरी, बल्ब व रंग|बैटरी, बल्ब और पेंट
Electronics & cables|इलेक्ट्रॉनिक्स व तारा|इलेक्ट्रॉनिक्स और केबल
Ask about sorting or scheduling. Local AI needs Ollama. Avoid personal details.|वर्गीकरण व संकलनाबद्दल विचारा. स्थानिक AI साठी Ollama आवश्यक आहे. खाजगी माहिती टाळा.|छँटाई और संग्रह के बारे में पूछें। स्थानीय AI के लिए Ollama आवश्यक है। निजी जानकारी न दें।
Offline guide|ऑफलाइन मार्गदर्शक|ऑफलाइन मार्गदर्शिका
Generated with Ollama|Ollama निर्मित|Ollama द्वारा निर्मित
Guide|मार्गदर्शक|मार्गदर्शिका
Where do I put a bottle?|बाटली कुठे टाकू?|बोतल कहाँ डालूँ?
Ask EcoBot|EcoBot ला विचारा|EcoBot से पूछें
Thinking…|विचार सुरू…|सोच रहा हूँ…
Clear conversation|संवाद हटवा|बातचीत हटाएं
Live locations|सध्याची स्थाने|वर्तमान स्थान
Only collectors and administrators can view shared positions. Updates expire after 90 seconds. Leaving this page stops sharing.|स्थान फक्त संबंधित संकलक व प्रशासक पाहू शकतात. नोंद ९० सेकंदांनी कालबाह्य होते. हे पान सोडल्यावर स्थान पाठवणे थांबते.|स्थान केवल संबंधित संग्रहकर्ता और प्रशासक देख सकते हैं। जानकारी ९० सेकंड बाद हटती है। पेज छोड़ने पर साझाकरण रुक जाता है।
Share my location|माझे स्थान पाठवा|मेरा स्थान साझा करें
Stop sharing|पाठवणे थांबवा|साझा करना रोकें
Location unavailable|स्थान उपलब्ध नाही|स्थान उपलब्ध नहीं
No current positions|सध्या स्थाने नाहीत|अभी कोई स्थान नहीं
Open in OpenStreetMap|OpenStreetMap मध्ये पहा|OpenStreetMap में खोलें
Online|सक्रिय|सक्रिय
Stale|जुनी नोंद|पुरानी रीडिंग
Connection failed|जोडणी अयशस्वी|कनेक्शन विफल
Updated|अद्ययावत|अपडेट हुआ
Saved|साठवले|सहेजा गया
Request submitted|विनंती पाठवली|अनुरोध भेजा गया
Advanced one simulated hour|एक तास पुढे|एक घंटा आगे
No bins at that threshold|या मर्यादेत डबे नाहीत|इस सीमा में डिब्बे नहीं हैं
Invalid credentials|चुकीची प्रवेश माहिती|गलत लॉगिन विवरण
Email already registered|ईमेल आधीच नोंदवला आहे|ईमेल पहले से दर्ज है
Check the submitted values|नोंदी तपासा|विवरण जाँचें
Use a readable image under 18 megapixels|१८ मेगापिक्सेलखालील फोटो वापरा|१८ मेगापिक्सेल से कम का चित्र चुनें
Permission denied|परवानगी नाही|अनुमति नहीं
Maximum 6 MB|कमाल ६ एमबी|अधिकतम ६ एमबी
cardboard|पुठ्ठा|गत्ता
paper|कागद|कागज़
plastic|प्लास्टिक|प्लास्टिक
glass|काच|काँच
metal|धातू|धातु
trash|इतर कचरा|अन्य कचरा
bottle|बाटली|बोतल
book|पुस्तक|किताब
cup|कप|कप
phone|फोन|फोन
banana|केळे|केला
apple|सफरचंद|सेब
bag|पिशवी|थैला
backpack|पाठीची बॅग|बैग
wine glass|काचेचा पेला|काँच का गिलास
fork|काटा|काँटा
knife|सुरी|चाकू
spoon|चमचा|चम्मच
bowl|वाटी|कटोरी
sandwich|सँडविच|सैंडविच
orange|संत्रे|संतरा
broccoli|ब्रोकोली|ब्रोकली
carrot|गाजर|गाजर
hot dog|हॉट डॉग|हॉट डॉग
pizza|पिझ्झा|पिज़्ज़ा
donut|डोनट|डोनट
cake|केक|केक
TV|टीव्ही|टीवी
laptop|लॅपटॉप|लैपटॉप
mouse|माऊस|माउस
remote|रिमोट|रिमोट
keyboard|कीबोर्ड|कीबोर्ड
vase|फुलदाणी|फूलदान
scissors|कात्री|कैंची
Demo roles are shared. Use test coordinates only.|प्रात्यक्षिकातील भूमिका सामायिक आहेत. फक्त चाचणी स्थान वापरा.|डेमो भूमिकाएँ साझा हैं। केवल परीक्षण स्थान प्रयोग करें।
Scan|स्कॅन|स्कैन
reading|नोंद|रीडिंग
advance|वेळ पुढे|समय आगे
feedback|अभिप्राय|प्रतिक्रिया
food|अन्न|भोजन
offer|प्रस्ताव|प्रस्ताव
reserve|आरक्षित|आरक्षित
Enter email and 10+ character password|ईमेल व किमान १० अक्षरांचा पासवर्ड द्या|ईमेल व कम से कम १० अक्षर का पासवर्ड दें
Consumption cannot exceed preparation|वापर तयार प्रमाणापेक्षा जास्त आहे|खपत तैयार मात्रा से अधिक है
Enter material and requested price|साहित्य व किंमत द्या|सामग्री और कीमत दर्ज करें
Choose a location and enter details|ठिकाण निवडा व तपशील द्या|स्थान चुनें और विवरण भरें
Another update occurred. Refresh and retry.|बदल झाला. पुन्हा लोड करून पहा.|बदलाव हुआ। ताज़ा करके फिर प्रयास करें।
Unknown job|अज्ञात काम|अज्ञात कार्य
toothbrush|दातांचा ब्रश|टूथब्रश`.split("\n").map(e=>{let[s,...t]=e.split("|");return[s,t]}));var c=t(710),d=t(9354),h=t(9960),u=t(8011),m=t(5879),p=t(4910),x=t(2750),j=t(5974),g=t(3708),f=t(5687),b=t(557),v=t(1663),y=t(7465),C=t(7973),S=t(4186),w=t(467),k=t(6721),N=t(7428),A=t(7033),L=t(6923),O=t(2749),E=t(7603),M=t(8890),R=t(825),F=t(2125),P=t(6338),D=t(8808),q=t(9572),T=t(3488);let W=["Overview","Waste scanner","Bin monitor","Collection routes","Service desk","Marketplace","Food records","Model results","Sorting guide","Activity log","EcoBot","Live GPS","Registered citizens"],z=[h.A,u.A,m.A,p.A,x.A,j.A,g.A,f.A,b.A,v.A,c.A,d.A,y.A],I=["Admin","Admin 2","Citizen","Collector","Recycler","Super Admin"],U=e=>(100*e).toFixed(1)+"%",V=e=>e.fill>95?"#d94c3b":e.fill>80?"#df8c19":"#148362",B=e=>"B"+(101+e),_=e=>"Day "+(1+Math.floor(e/24))+" \xb7 "+String(e%24).padStart(2,"0")+":00",H=[["Food & fruit peels","Wet • Organics collection","ओला • अन्न व फळांच्या साली","गीला • खाना और फलों के छिलके"],["Clean paper & cardboard","Dry • Keep clean and dry","सुका • स्वच्छ कागद व पुठ्ठा","सूखा • साफ कागज़ और गत्ता"],["Plastic, metal & glass","Dry • Check local acceptance","सुका • स्थानिक नियम तपासा","सूखा • स्थानीय नियम देखें"],["Sanitary items","Separate sanitary collection","स्वतंत्र सॅनिटरी कचरा संकलन","अलग सैनिटरी कचरा संग्रह"],["Batteries, bulbs & paint","Special care • Designated collection only","विशेष कचरा संकलन केंद्र","विशेष कचरा संग्रह केंद्र"],["Electronics & cables","Authorized e-waste collection","अधिकृत ई-कचरा केंद्र","अधिकृत ई-कचरा केंद्र"]];function K(){return(0,i.jsxs)("h2",{className:"brand",children:[(0,i.jsx)("i",{children:(0,i.jsx)(C.A,{})}),"WasteWise ",(0,i.jsx)("small",{children:"AI"})]})}function G({t:e,bins:s,select:t,trip:a=[]}){return(0,i.jsxs)("svg",{viewBox:"0 0 640 380",className:"map","aria-label":e("Campus schematic"),children:[(0,i.jsx)("defs",{children:(0,i.jsx)("pattern",{id:"grid",width:"16",height:"16",patternUnits:"userSpaceOnUse",children:(0,i.jsx)("circle",{cx:"1",cy:"1",r:".85",fill:"#cbdccc"})})}),(0,i.jsx)("rect",{width:"640",height:"380",fill:"url(#grid)"}),(0,i.jsx)("path",{d:"M-40 305 Q95 285 65 410 M320 -10Q360 60 300 132 M460 390Q600 360 680 275",stroke:"#c5dfb4",fill:"none",strokeWidth:"62"}),(0,i.jsx)("path",{d:"M0 130H640M0 265H640M156 0V266M318 0V380M480 0V266M100 260V380M580 260V380",stroke:"white",strokeWidth:"17",fill:"none"}),s.filter(e=>e.id%2==0).map(s=>(0,i.jsxs)("g",{transform:"translate("+s.x+" "+s.y+")",children:[(0,i.jsx)("rect",{x:"-38",y:"-29",width:"108",height:"59",rx:"10",fill:"#d1dcd4",stroke:"#bccfc2"}),(0,i.jsx)("path",{d:"M-26 -21H55V18H-26Z",fill:"#e1e9e1"}),(0,i.jsx)("text",{x:"16",y:"45",fontSize:"14",fontWeight:"600",textAnchor:"middle",fill:"#345949",children:e(s.site)})]},s.id)),a.length>0&&(0,i.jsx)("polyline",{points:["18,190",...a.map(e=>s[e].x+","+s[e].y),"18,190"].join(" "),fill:"none",stroke:"#1264ae",strokeWidth:"4",strokeDasharray:"8 4"}),s.map(s=>(0,i.jsxs)("g",{tabIndex:0,role:"button","aria-label":e(B(s.id)+" "+s.site),onKeyDown:e=>"Enter"===e.key&&t(s.id),onClick:()=>t(s.id),style:{cursor:"pointer"},opacity:!a.length||a.includes(s.id)?1:.27,children:[(0,i.jsxs)("title",{children:[e(s.site)," • ",e(s.stream)," • ",e(s.fill),"%"]}),(0,i.jsx)("circle",{cx:s.x,cy:s.y,r:"16",fill:V(s),stroke:"white",strokeWidth:"2"}),(0,i.jsx)("text",{x:s.x,y:s.y+4,textAnchor:"middle",fontSize:"12",fontWeight:"bold",fill:"white",children:e(a.includes(s.id)?a.indexOf(s.id)+1:Math.round(s.fill))})]},s.id))]})}function Y(){let[e,s]=(0,a.useState)(),[t,c]=(0,a.useState)(!1),[d,h]=(0,a.useState)(0),[u,p]=(0,a.useState)(1),[j,g]=(0,a.useState)(""),[f,b]=(0,a.useState)(!1),[v,y]=(0,a.useState)([]),[C,Y]=(0,a.useState)(0),[Q,X]=(0,a.useState)(1),[J,Z]=(0,a.useState)(""),[$,ee]=(0,a.useState)(""),[es,et]=(0,a.useState)(),[ei,ea]=(0,a.useState)(!1),[el,er]=(0,a.useState)(!1),[en,eo]=(0,a.useState)("Complaint"),[ec,ed]=(0,a.useState)(!1),eh=e=>(function e(s,t){if(1===t||"string"!=typeof s)return s;if(s.startsWith("Day "))return(2===t?"दिवस ":"दिन ")+s.slice(4);if(s.includes(" #")){let[i,a]=s.split(" #");return e(i,t)+" #"+a}return o.get(s.trim())?.[t-2]??s})(e,Q);(0,a.useEffect)(()=>{X(Number(localStorage.getItem("lang"))||1)},[]),(0,a.useEffect)(()=>{document.documentElement.lang=["","en","mr","hi"][Q]},[Q]);let eu=(0,i.jsxs)("select",{"aria-label":eh("Language"),className:"language",value:Q,onChange:e=>{localStorage.setItem("lang",e.target.value),X(+e.target.value)},children:[(0,i.jsx)("option",{value:1,children:eh("English")}),(0,i.jsx)("option",{value:2,children:"मराठी"}),(0,i.jsx)("option",{value:3,children:"हिन्दी"})]});async function em(e,t){let i=t instanceof FormData,a=await fetch("/api/v1/"+e,{method:t?"POST":"GET",headers:{"X-WasteWise":"1",...i?{}:{"Content-Type":"application/json"}},body:i?t:t?JSON.stringify(t):void 0});if(!a.ok){401===a.status&&s(null);let e=await a.json().catch(()=>({}));throw Error("string"==typeof e.detail?e.detail:"Check the submitted values")}return a.json()}async function ep(e,s=""){if(!ei){ea(!0),g("");try{await e(),g(s)}catch(e){g(e.message)}finally{ea(!1)}}}async function ex(){s(await em("state"))}function ej(e){h(e),Z(""),window.scrollTo(0,0)}function eg(e,s){ep(async()=>{await em("auth/"+e,s),await ex(),ej(0)})}(0,a.useEffect)(()=>{if(!e||2!==d)return;let t=!0,i=setInterval(async()=>{try{let e=await em("state");t&&s(e)}catch{}},1e4);return()=>{t=!1,clearInterval(i)}},[!!e,d]),(0,a.useEffect)(()=>{em("health").then(e=>c(e.demo)),ex().catch(()=>s(null))},[]),(0,a.useEffect)(()=>{if(j){let e=setTimeout(()=>g(""),4200);return()=>clearTimeout(e)}},[j]);let ef=j?(0,i.jsx)("div",{role:"status",className:"toast",onClick:()=>g(""),children:eh(j)}):null;if(!e)return(0,i.jsxs)("div",{className:"login",children:[ef,(0,i.jsxs)("div",{className:"pitch",children:[(0,i.jsx)(K,{}),(0,i.jsxs)("div",{children:[(0,i.jsx)("small",{children:eh("01 / PUNE CAMPUS PILOT")}),(0,i.jsxs)("h1",{children:[eh("Sort smarter.")," ",(0,i.jsx)("br",{}),eh("Keep campus")," ",(0,i.jsx)("br",{}),(0,i.jsx)("em",{children:eh("cleaner.")})]}),(0,i.jsxs)("p",{children:[eh("Identify materials, plan collections and follow every handover in one place.")," "]})]}),(0,i.jsxs)("div",{className:"row",children:[(0,i.jsx)(S.A,{})," ",eh("Campus operations • WasteWise AI")," "]})]}),(0,i.jsxs)("section",{children:[eu,(0,i.jsx)("h1",{children:eh(el?"Create an account":"Welcome back")}),(0,i.jsx)("p",{children:eh(el?"Register as a campus citizen.":"Sign in to your campus workspace.")}),(0,i.jsxs)("form",{onSubmit:e=>{e.preventDefault(),eg(el?"register":"login",Object.fromEntries(new FormData(e.currentTarget)))},children:[(0,i.jsxs)("label",{children:[eh("Email")," ",(0,i.jsx)("input",{type:"email",name:"email",required:!0,placeholder:eh("you@college.edu")})]}),(0,i.jsxs)("label",{children:[eh("Password")," ",(0,i.jsx)("input",{type:"password",name:"password",required:!0,minLength:10,placeholder:eh("10 or more characters")})]}),(0,i.jsxs)("button",{disabled:ei,children:[eh(el?"Register":"Sign in")," ",(0,i.jsx)(w.A,{})]})]}),(0,i.jsx)("button",{className:"link",onClick:()=>er(!el),children:eh(el?"Already registered? Sign in":"Create a citizen account")}),t&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("hr",{}),(0,i.jsx)("h3",{children:eh("Explore the local demo")}),(0,i.jsx)("p",{children:eh("Choose a role to try the shared simulation.")}),(0,i.jsx)("div",{className:"row",children:I.map(e=>(0,i.jsx)("button",{className:"outline",onClick:()=>eg("demo",{role:e}),children:eh(e)},e))})]})]})]});let eb=e.role.includes("Admin"),ev=e.bins,ey=ev[u],eC=e.jobs,eS=[...ev].sort((e,s)=>s.fill-e.fill),ew=e=>e.reduce((e,s)=>e+s,0)/(e.length||1);function ek(e,s={},t="Saved"){ep(async()=>{await em("actions/"+e,s),y([]),await ex()},t)}function eN(e){p(e),ej(2)}function eA(e){p(e),eo("Complaint"),ej(4)}let eL=e=>(0,i.jsxs)("button",{className:"bin "+(2===d&&u===e.id?"selected":""),onClick:()=>eN(e.id),children:[(0,i.jsx)("i",{style:{color:V(e)},children:(0,i.jsx)(m.A,{})}),(0,i.jsxs)("span",{children:[(0,i.jsx)("b",{children:eh(e.site)}),(0,i.jsxs)("small",{children:[eh(B(e.id))," \xb7 ",eh(e.stream)]})]}),(0,i.jsxs)("strong",{style:{color:V(e)},children:[eh(e.fill),"%"]}),(0,i.jsx)(k.A,{})]},e.id),eO=e.metrics;return(0,i.jsxs)("div",{className:"shell "+(f?"dark":""),children:[ef,(0,i.jsxs)("aside",{children:[(0,i.jsx)(K,{}),(0,i.jsx)("small",{children:eh("WORKSPACE")}),(0,i.jsx)("nav",{children:W.map((s,t)=>{let a=z[t];return!eb&&[6,9,12].includes(t)||11===t&&!eb&&"Collector"!==e.role?null:(0,i.jsxs)("button",{className:d===t?"on":"",onClick:()=>ej(t),children:[(0,i.jsx)(a,{}),eh(s)]},t)})}),(0,i.jsxs)("div",{className:"account",children:[(0,i.jsx)("b",{children:eh(e.role)}),(0,i.jsx)("a",{href:"/source.zip",children:eh("Source code")}),(0,i.jsx)("small",{children:e.user}),(0,i.jsxs)("button",{onClick:()=>ep(async()=>{await em("logout",{}),et(null),ee(""),y([]),s(null)}),children:[(0,i.jsx)(N.A,{})," ",eh("Sign out")," "]})]})]}),(0,i.jsxs)("main",{children:[(0,i.jsxs)("header",{children:[(0,i.jsxs)("div",{className:"row",children:[(0,i.jsx)(A.A,{})," ",eh("Pune campus")," ",(0,i.jsx)("span",{className:"pill",children:eh(ev.some(e=>"ESP32"===e.source)?"Mixed sources":"Simulation")})]}),(0,i.jsxs)("div",{className:"row",children:[eu,(0,i.jsx)(L.A,{}),eh(_(e.hour)),(0,i.jsx)("button",{title:eh("Refresh"),onClick:()=>ep(ex,"Updated"),children:(0,i.jsx)(O.A,{})}),(0,i.jsx)("button",{title:eh("Toggle theme"),onClick:()=>b(!f),children:f?(0,i.jsx)(E.A,{}):(0,i.jsx)(M.A,{})})]})]}),(0,i.jsxs)("article",{children:[(0,i.jsxs)("div",{className:"split",children:[(0,i.jsxs)("div",{children:[(0,i.jsx)("h1",{children:eh(0===d?"Campus overview":W[d])}),(0,i.jsx)("p",{children:eh(["Monitor bin capacity and coordinate collections.","Single item or YOLO multi-object scan","Select a bin to inspect its forecast.","Compare priority order with optimized trips.","Follow complaints and pickups from submission to handover.","Local listings • No real payments","Record canteen demand in kilograms.","Measured evaluation on a held-out dataset.","Local reference • Confirm campus rules before disposal.","Recent campus operations","Campus sorting assistant","Location sharing is optional."][d])})]}),(0,i.jsxs)("div",{className:"row",children:[0===d&&(0,i.jsxs)("button",{className:"outline",onClick:function(){let e=["bin,site,stream,source,fill_percent,forecast_1h,forecast_3h,forecast_6h",...ev.map(e=>[B(e.id),e.site,e.stream,e.source,e.fill,...e.future].join(","))].join("\n"),s=document.createElement("a");s.href=URL.createObjectURL(new Blob([e],{type:"text/csv"})),s.download="campus-bins.csv",s.click(),URL.revokeObjectURL(s.href)},children:[(0,i.jsx)(R.A,{})," ",eh("Export CSV")," "]}),(0===d||2===d)&&eb?(0,i.jsxs)("button",{onClick:()=>ek("advance",{id:1},"Advanced one simulated hour"),children:[(0,i.jsx)(L.A,{})," ",eh("Advance 1h")," "]}):4!==d&&(0,i.jsxs)("button",{onClick:()=>eA(u),children:[(0,i.jsx)(F.A,{})," ",eh("New request")," "]})]})]}),0===d&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("div",{className:"stats",children:[["Total bins",20,m.A,"10 collection points"],["Average fill",Math.round(ew(ev.map(e=>e.fill)))+"%",P.A,"Across all bins"],["Near capacity",ev.filter(e=>e.fill>80).length,D.A,"Over 80% full"],["Citizen"===e.role?"Eco points":"Open requests","Citizen"===e.role?e.points:eC.filter(e=>!["Resolved","Accepted"].includes(e.status)).length,x.A,"Citizen"===e.role?"Verified activities":"In your workspace"]].map(([e,s,t,a],l)=>(0,i.jsxs)("section",{children:[(0,i.jsxs)("div",{className:"split",children:[eh(e),(0,i.jsx)("i",{children:(0,i.jsx)(t,{})})]}),(0,i.jsx)("strong",{children:eh(s)}),(0,i.jsx)("small",{children:eh(a)})]},e))}),(0,i.jsxs)("div",{className:"cols",children:[(0,i.jsxs)("section",{children:[(0,i.jsxs)("div",{className:"split",children:[(0,i.jsx)("h2",{children:eh("Campus map")}),(0,i.jsxs)("button",{className:"link",onClick:()=>ej(3),children:[eh("Plan route")," ",(0,i.jsx)(w.A,{})]})]}),(0,i.jsx)(G,{t:eh,bins:ev,select:eN}),(0,i.jsxs)("div",{className:"row legend",children:[(0,i.jsx)("span",{children:eh("● Up to 80%")}),(0,i.jsx)("span",{children:eh("● High")}),(0,i.jsx)("span",{children:eh("● Critical")})," ",eh("Schematic \xb7 Fill %")," "]})]}),(0,i.jsxs)("section",{children:[(0,i.jsxs)("div",{className:"split",children:[(0,i.jsx)("h2",{children:eh("Collection priority")}),(0,i.jsxs)("button",{className:"link",onClick:()=>ej(2),children:[eh("View all")," "]})]}),eh(eS.slice(0,5).map(eL))]})]}),(0,i.jsxs)("section",{children:[(0,i.jsxs)("div",{className:"split",children:[(0,i.jsx)("h2",{children:eh("Average fill forecast")}),(0,i.jsx)("small",{children:eh("Linear model \xb7 Simulated campus")})]}),["Now","+1 hour","+3 hours","+6 hours"].map((e,s)=>{let t=ew(ev.map(e=>s?e.future[s-1]:e.fill));return(0,i.jsxs)("div",{className:"bar",children:[eh(e),(0,i.jsx)("progress",{value:t,max:"100"}),(0,i.jsxs)("b",{children:[eh(t.toFixed(1)),"%"]})]},e)})]})]}),1===d&&(0,i.jsxs)("div",{className:"cols",children:[(0,i.jsxs)("section",{children:[(0,i.jsx)("div",{className:"row",children:["Single item","Multiple objects"].map((e,s)=>(0,i.jsx)("button",{className:!!s===ec?"":"outline",disabled:ei,onClick:()=>{ed(!!s),ee(""),et(null)},children:eh(e)},e))}),(0,i.jsx)("h2",{children:eh(ec?"YOLOv10":"Identify an item")}),(0,i.jsx)("p",{children:eh(ec?"Find supported everyday objects. Object labels do not confirm material.":"Photograph one clean item on a plain surface. Avoid private details.")}),(0,i.jsxs)("label",{className:"upload",children:[$?(0,i.jsx)(n,{url:$,result:es,t:eh}):(0,i.jsx)(q.A,{}),eh("Choose photo or open camera")," ",(0,i.jsx)("input",{hidden:!0,type:"file",accept:"image/*",onChange:e=>{let s=e.target.files?.[0];if(!s)return;let t=new FormData;t.append("image",s),ee(URL.createObjectURL(s)),et(null),ep(async()=>{et(await em(ec?"detect":"scan",t)),await ex()}),e.target.value=""}})]}),ei?eh("Analyzing…"):es?.items?(0,i.jsxs)(i.Fragment,{children:[!es.items.length&&(0,i.jsx)("p",{children:eh("No supported objects detected")}),es.items.map((e,s)=>(0,i.jsxs)("div",{className:"item",children:[(0,i.jsxs)("b",{children:[eh(s+1),". ",eh(e.label)," \xb7 ",eh(U(e.score))]}),(0,i.jsx)("p",{children:eh(e.guide)})]},s))]}):es&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("h2",{children:[es.score<.7?eh("Uncertain • "):"",eh(es.label)," \xb7 ",eh(U(es.score))]}),(0,i.jsx)("p",{children:eh(es.score<.7||"trash"===es.label?"Check manually with campus staff.":"Possible dry material. Check cleanliness and local acceptance.")}),(0,i.jsxs)("form",{onSubmit:e=>{e.preventDefault(),ek("feedback",{id:es.id,text:new FormData(e.currentTarget).get("label")})},children:[(0,i.jsx)("input",{required:!0,name:"label",placeholder:eh("Correct the label")}),(0,i.jsx)("button",{children:eh("Save correction")})]})]})]}),(0,i.jsxs)("section",{children:[(0,i.jsx)("h2",{children:eh("Single item history")}),(0,i.jsxs)("p",{children:[eh("Model scores are uncalibrated. Food, batteries and other unseen items can be misclassified even at high scores. Images are discarded after analysis.")," "]}),e.scans.map(e=>(0,i.jsxs)("div",{className:"item",children:[eh(e.label)," \xb7 ",eh(U(e.score))," ",eh(e.feedback&&"→ "+e.feedback)]},e.id)),(0,i.jsxs)("button",{className:"link",onClick:()=>ej(7),children:[eh("View model results →")," "]})]})]}),2===d&&(0,i.jsxs)("div",{className:"cols",children:[(0,i.jsxs)("section",{children:[(0,i.jsxs)("h2",{children:[eh(B(u))," \xb7 ",eh(ey.site)," / ",eh(ey.stream)]}),(0,i.jsxs)("p",{children:[eh(ey.source)," ",eh("• 100 L bin")]}),"ESP32"===ey.source&&(0,i.jsxs)("div",{children:[(0,i.jsxs)("b",{children:[eh(ey.cm)," ",eh("cm \xb7")," ",eh(Date.now()/1e3-ey.received>120?"Stale":"Online")]}),(0,i.jsx)("p",{children:eh(new Date(1e3*ey.received).toLocaleString())})]}),(0,i.jsxs)("h1",{style:{color:V(ey)},children:[eh(ey.fill),eh("% full")]}),(0,i.jsx)("progress",{value:ey.fill,max:100}),(0,i.jsxs)("p",{children:[eh("Estimated full in")," ",eh(ey.eta??"over 24")," ",eh("hours without collection.")," "]}),[1,3,6].map((e,s)=>(0,i.jsxs)("div",{className:"bar",children:["+",eh(e),eh("h"),(0,i.jsx)("progress",{max:100,value:ey.future[s]}),eh(ey.future[s]),"%"]},e)),(0,i.jsx)("button",{onClick:()=>eA(u),children:eh("Report this bin")}),eb&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("hr",{}),(0,i.jsxs)("form",{onSubmit:e=>{e.preventDefault(),ek("reading",{id:u,value:Number(new FormData(e.currentTarget).get("value"))})},children:[(0,i.jsxs)("label",{children:[eh("Manual fill %")," ",(0,i.jsx)("input",{name:"value",type:"number",step:".1",min:"0",max:"100",defaultValue:ey.fill,required:!0})]}),(0,i.jsx)("button",{children:eh("Update reading")})]},u),(0,i.jsx)("p",{children:eh("Advance all simulated readings")}),(0,i.jsx)("div",{className:"row",children:[3,6,24].map(e=>(0,i.jsxs)("button",{className:"outline",onClick:()=>ek("advance",{id:e}),children:["+",eh(e),eh("h")," "]},e))})]})]}),(0,i.jsxs)("section",{children:[(0,i.jsx)("input",{value:J,placeholder:eh("Filter by site, stream or ID"),onChange:e=>Z(e.target.value)}),(0,i.jsx)("div",{className:"scroll",children:eh(eS.filter(e=>(eh(e.site)+eh(e.stream)+B(e.id)).toLowerCase().includes(J.toLowerCase())).map(eL))})]})]}),3===d&&(0,i.jsxs)("div",{className:"cols",children:[(0,i.jsxs)("section",{children:[(0,i.jsx)(G,{t:eh,bins:ev,select:eN,trip:v[C]?.ids}),(0,i.jsxs)("p",{children:[eh("West depot • Numbered stops • Straight-line schematic units. Each 100 L bin contributes its current volume. Wet and dry trips are separate.")," "]}),v.map((e,s)=>(0,i.jsxs)("button",{className:"bin "+(C===s?"selected":""),onClick:()=>Y(s),children:[(0,i.jsx)(T.A,{}),eh(e.stream)," \xb7 ",eh(e.load)," ",eh("L \xb7")," ",eh(e.ids.map(B).join(" → "))]},s))]}),(0,i.jsxs)("section",{children:[(0,i.jsx)("h2",{children:eh("Plan a collection")}),(0,i.jsxs)("form",{onSubmit:e=>{e.preventDefault();let s=new FormData(e.currentTarget);ep(async()=>{let e=await em("routes?capacity="+s.get("capacity")+"&limit="+s.get("limit"));if(y(e),Y(0),!e.length)throw Error("No bins at that threshold")})},children:[(0,i.jsxs)("label",{children:[eh("Vehicle capacity (L)")," ",(0,i.jsx)("input",{type:"number",min:"100",max:"1000",defaultValue:"250",name:"capacity",required:!0})]}),(0,i.jsxs)("label",{children:[eh("Minimum fill (%)")," ",(0,i.jsx)("input",{type:"number",min:"1",max:"100",defaultValue:"75",name:"limit",required:!0})]}),(0,i.jsx)("button",{children:eh("Optimize trips")})]}),v.length>0&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)("h2",{children:[eh("Trip")," ",eh(C+1)]}),(0,i.jsx)("p",{children:eh("Priority order → shortest order")}),(0,i.jsxs)("h1",{children:[eh(v[C].before)," → ",eh(v[C].after)]}),(0,i.jsxs)("p",{children:[eh("Trips grouped by fill priority and capacity. Each trip is optimized separately.")," "]})]})]})]}),4===d&&(0,i.jsxs)("div",{className:"cols",children:[(0,i.jsxs)("section",{children:[(0,i.jsxs)("h2",{children:[eh("Requests ("),eh(eC.length),")"]}),!eC.length&&(0,i.jsx)("p",{children:eh("No requests for your role yet.")}),eC.map(s=>{let t=eb&&["Submitted","Reopened"].includes(s.status)?"Assigned":"Collector"===e.role&&"Assigned"===s.status?"Collected":"Recycler"===e.role&&"Pickup"===s.kind&&"Collected"===s.status?"Accepted":eb&&"Complaint"===s.kind&&"Collected"===s.status?"Resolved":e.user===s.owner&&"Resolved"===s.status?"Reopened":"";return(0,i.jsxs)("div",{className:"item",children:[(0,i.jsxs)("div",{className:"split",children:[(0,i.jsxs)("b",{children:["#",eh(s.id)," \xb7 ",eh(s.kind)]}),(0,i.jsx)("span",{className:"pill",children:eh(s.status)})]}),(0,i.jsx)("p",{children:s.text}),(0,i.jsxs)("small",{children:[eh(ev[s.bin].site)," \xb7 ",eh(B(s.bin))," \xb7"," ",eh(_(s.hour))," \xb7",eh(" "),eh(s.kg)," ",eh("kg")," "]}),t&&(0,i.jsxs)("form",{onSubmit:e=>{e.preventDefault(),ek(t,{id:s.id,value:Number(new FormData(e.currentTarget).get("weight"))})},children:["Collected"===t&&(0,i.jsx)("input",{name:"weight",placeholder:eh("Collected kg"),required:!0,type:"number",step:".01",min:"0"}),(0,i.jsx)("button",{children:eh({Assigned:"Assign to collector",Collected:"Confirm collection",Accepted:"Confirm acceptance",Resolved:"Resolve",Reopened:"Reopen"}[t])})]})]},s.id)})]}),(0,i.jsxs)("section",{children:[(0,i.jsx)("h2",{children:eh("New request")}),(0,i.jsxs)("form",{onSubmit:e=>{e.preventDefault();let s=new FormData(e.currentTarget);ek(en,{id:u,text:[s.get("details"),s.get("date")].filter(Boolean).join(" • ")},"Request submitted")},children:[(0,i.jsxs)("select",{value:en,onChange:e=>eo(e.target.value),children:[(0,i.jsx)("option",{value:"Complaint",children:eh("Complaint")}),(0,i.jsx)("option",{value:"Pickup",children:eh("Pickup")})]}),(0,i.jsx)("select",{value:u,onChange:e=>p(+e.target.value),children:ev.map(e=>(0,i.jsxs)("option",{value:e.id,children:[eh(e.site)," \xb7 ",eh(e.stream)," \xb7 ",eh(B(e.id))]},e.id))}),(0,i.jsx)("textarea",{name:"details",required:!0,maxLength:280,placeholder:eh("Complaint"===en?"Describe the bin issue":"Describe material and quantity")}),"Pickup"===en&&(0,i.jsxs)("label",{children:[eh("Preferred time")," ",(0,i.jsx)("input",{name:"date",type:"datetime-local",required:!0})]}),(0,i.jsx)("button",{children:eh("Submit request")})]}),(0,i.jsxs)("p",{children:[eh("Assignment goes to the shared collector queue. Admins close collected complaints. Recyclers confirm pickups.")," "]})]})]}),5===d&&(0,i.jsxs)("div",{className:"cols",children:[(0,i.jsxs)("section",{children:[(0,i.jsx)("h2",{children:eh("Recyclable materials")}),!e.offers.length&&(0,i.jsx)("p",{children:eh("No listings yet. Add the first material.")}),e.offers.map(s=>(0,i.jsxs)("div",{className:"item",children:[s.material," \xb7 ₹",eh(s.price)," \xb7 ",eh(s.status),"Available"===s.status&&"Recycler"===e.role&&(0,i.jsxs)("button",{onClick:()=>ek("reserve",{id:s.id}),children:[eh("Reserve")," "]})]},s.id))]}),(0,i.jsxs)("section",{children:[(0,i.jsx)("h2",{children:eh("List a material")}),(0,i.jsxs)("form",{onSubmit:e=>{e.preventDefault();let s=new FormData(e.currentTarget);ek("offer",{text:s.get("material"),value:+String(s.get("price"))})},children:[(0,i.jsx)("input",{required:!0,name:"material",placeholder:eh("Material and quantity")}),(0,i.jsx)("input",{required:!0,type:"number",min:"1",name:"price",placeholder:eh("Asking price (₹)")}),(0,i.jsx)("button",{children:eh("List for recycling")})]})]})]}),6===d&&eb&&(0,i.jsxs)("div",{className:"cols",children:[(0,i.jsxs)("section",{children:[(0,i.jsx)("h2",{children:eh("Next meal estimate")}),(0,i.jsx)("h1",{children:eh(e.food.length?ew(e.food.slice(0,7).map(e=>e.used)).toFixed(1)+" kg":"No records")}),(0,i.jsx)("p",{children:eh("Average consumption over up to seven recent entries.")}),e.food.map((e,s)=>(0,i.jsxs)("div",{className:"item",children:[eh(_(e.hour))," \xb7 ",eh(e.prepared)," ",eh("kg prepared \xb7"),eh(" "),eh((e.prepared-e.used).toFixed(1))," ",eh("kg left")," "]},s))]}),(0,i.jsxs)("section",{children:[(0,i.jsx)("h2",{children:eh("Add meal")}),(0,i.jsxs)("form",{onSubmit:e=>{e.preventDefault();let s=new FormData(e.currentTarget);ek("food",{value:Number(s.get("prepared")),amount:Number(s.get("used"))})},children:[["prepared","used"].map(e=>(0,i.jsx)("input",{name:e,type:"number",step:".1",min:"0",required:!0,placeholder:eh("Kilograms "+e)},e)),(0,i.jsx)("button",{children:eh("Save meal")})]})]})]}),7===d&&(0,i.jsxs)("div",{className:"cols",children:[(0,i.jsxs)("section",{children:[(0,i.jsx)("h2",{children:eh("Waste classification")}),(0,i.jsx)("h1",{children:eh(U(eO.report.accuracy))}),(0,i.jsxs)("p",{children:[eh("TrashNet test accuracy \xb7")," ",eh(eO.test)," ",eh("photos. Frozen MobileNetV2 encoder with a trained logistic regression head. Exact duplicates removed. Similar backgrounds may inflate results.")," "]}),(0,i.jsx)("h3",{children:eh("F1 by category")}),eO.labels.map(e=>(0,i.jsxs)("div",{className:"bar",children:[eh(e),(0,i.jsx)("progress",{value:eO.report[e]["f1-score"],max:"1"}),eh(U(eO.report[e]["f1-score"]))]},e)),(0,i.jsxs)("p",{children:[eh(eO.training)," ",eh("training \xb7")," ",eh(eO.validation)," ",eh("validation \xb7")," ",eh(eO.test)," ",eh("test")," "]})]}),(0,i.jsxs)("section",{children:[(0,i.jsx)("h2",{children:eh("Hourly fill prediction")}),(0,i.jsxs)("h1",{children:[eh(e.mae)," ",eh("pp")]}),(0,i.jsxs)("p",{children:[eh("Mean absolute error in percentage points for hourly growth. Linear regression trained on 75 simulated days and evaluated on the next 15. Longer horizon forecasts add hourly predictions until full.")," "]}),(0,i.jsxs)("p",{children:[eh("These results do not establish performance on real bins. Test with dated campus readings before relying on forecasts.")," "]})]})]}),8===d&&(0,i.jsxs)("section",{children:[(0,i.jsx)("div",{className:"row",children:["English","मराठी","हिन्दी"].map((e,s)=>(0,i.jsx)("button",{className:Q===s+1?"":"outline",onClick:()=>{X(s+1),localStorage.setItem("lang",String(s+1))},children:eh(e)},e))}),(0,i.jsx)("input",{value:J,placeholder:eh("Search materials"),onChange:e=>Z(e.target.value)}),H.filter(e=>e.join(" ").toLowerCase().includes(J.toLowerCase())).map(e=>(0,i.jsxs)("div",{className:"item",children:[(0,i.jsx)("b",{children:eh(e[0])}),(0,i.jsx)("p",{children:eh(e[Q])})]},e[0]))]}),9===d&&eb&&(0,i.jsxs)("section",{children:[eh(!e.log.length&&"No changes yet."),e.log.map((e,s)=>(0,i.jsxs)("div",{className:"item",children:[eh(_(e.hour))," \xb7 ",e.user," \xb7 ",eh(e.action)]},s))]}),10===d&&(0,i.jsx)(l,{api:em,t:eh,lang:Q}),11===d&&(eb||"Collector"===e.role)&&(0,i.jsx)(r,{demo:t,api:em,role:e.role,t:eh}),12===d&&eb&&(0,i.jsxs)("section",{children:[(0,i.jsxs)("div",{className:"split",children:[(0,i.jsx)("h2",{children:eh("Registered citizens")}),(0,i.jsxs)("small",{children:[eh(e.citizens?.length||0)," ",eh("accounts")]})]}),!e.citizens?.length&&(0,i.jsx)("p",{children:eh("No citizen accounts have been registered.")}),e.citizens?.map(e=>(0,i.jsxs)("div",{className:"item",children:[(0,i.jsxs)("div",{className:"split",children:[(0,i.jsx)("b",{children:e.email}),(0,i.jsx)("small",{children:eh(e.account)})]}),(0,i.jsxs)("p",{children:[eh("Eco points"),": ",e.points," \xb7"," ",eh("Open requests"),": ",e.open_requests]})]},e.email))]})]})]})]})}},8683:(e,s,t)=>{Promise.resolve().then(t.bind(t,8440))}},e=>{e.O(0,[69,441,794,358],()=>e(e.s=8683)),_N_E=e.O()}]);