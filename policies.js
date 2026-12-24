/* Policy text in English, Hindi and Marathi. Edit the three versions together.
   Each part is [heading, HTML]. The date shown is "updated" in i18n.js. */
const POLICIES = (() => {
  const mail = '<a href="mailto:info@kalyancommunication.com">info@kalyancommunication.com</a>';
  const tel = '<a href="tel:+919326170084">+91 93261 70084</a>';
  const p = s => `<p>${s}</p>`;
  const ul = (...items) => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

  const en = {
    terms: { title: 'Terms & Conditions', parts: [
      ['1. About these terms', p('These terms apply when you use this website or buy from Kalyan Communication (“we”, “us”). If you order for a business, you confirm that you are allowed to do so.')],
      ['2. Prices and orders', ul('This website gives general information. It is not a price list or an offer to sell.', 'We confirm price, quantity, taxes, delivery and payment terms for each order. An order is final only when we accept it.', 'If the terms written on a quotation, order confirmation or invoice differ from these terms, the terms on that document apply.')],
      ['3. Services from other companies', p('Internet, SMS, WhatsApp, payment and fintech services are provided through telecom operators, Meta, banks and other companies. Their terms, charges, identity checks (KYC) and approvals also apply, and they decide on activation and service quality.')],
      ['4. Goods and warranty', p('Please check goods when you receive them and tell us quickly about any shortage, damage or wrong item. Warranty on handsets, accessories, gadgets and solar equipment is the manufacturer’s warranty, unless we give you another warranty in writing.')],
      ['5. Software, digital and solar projects', p('The scope, timeline, payment stages and support for software, websites, marketing and solar projects are set out in a written quotation. Timelines can change because of approvals, site conditions or information we are waiting for from you.')],
      ['6. Your responsibilities', ul('Give correct contact and identity details.', 'Follow the law when you use our goods and services, including KYC rules.', 'If you use our SMS, WhatsApp or AI voice services, contact only people who have agreed to hear from you, and follow the TRAI and Meta rules that apply. You are responsible for the messages you send.', 'Do not misuse this website or try to disrupt it.')],
      ['7. Website content', p('The text and design of this website belong to Kalyan Communication or are used with permission. Brand names of other companies belong to their owners.')],
      ['8. Limits on our liability', p('As far as the law allows, we are not responsible for indirect loss, such as lost profit, or for faults and delays caused by operators, banks, manufacturers or government bodies. Our total liability for an order is limited to the amount you paid us for it. Nothing here removes a right that the law does not allow us to limit.')],
      ['9. Events outside our control', p('We are not in breach if an order is delayed by events we cannot reasonably control, such as natural disasters, strikes, network failure, supply shortage or government orders.')],
      ['10. Law', p('Indian law applies to these terms. Disputes go to the courts in India that have jurisdiction.')],
      ['11. Changes and contact', p(`We may update these terms. The version on this page when you order applies to that order. Questions: ${mail} or ${tel}. Address: 242, NH753, Tirora Road, Kudwa, Gondia, Maharashtra 441614.`)]
    ]},
    privacy: { title: 'Privacy Policy', parts: [
      ['1. What this covers', p('This policy explains how Kalyan Communication handles personal data when you visit this website, contact us or buy from us.')],
      ['2. Data we collect', ul('<b>When you contact us:</b> your name, phone number, email and what you write or tell us.', '<b>When you send the enquiry form:</b> your name, mobile number, the service you need, your language and your consent, and your email, city and message if you give them.', '<b>When you order:</b> billing and delivery details, and payment records.', '<b>When a service requires it:</b> identity or other documents, for example for internet, messaging, payment, fintech or solar paperwork.', '<b>When you visit this website:</b> our hosting provider, GitHub Pages, may log technical data such as your IP address for security.')],
      ['3. The login window', p('Customer login has not started yet. Anything typed in the login window is not stored or sent.')],
      ['4. How we use data', ul('To reply to you and prepare quotations. If you send the enquiry form, we may contact you about it by call, WhatsApp, SMS, RCS message or email.', 'To supply orders, issue invoices and give support.', 'To meet legal, tax and KYC duties.', 'To send offers, only if you have agreed. You can stop them at any time.')],
      ['5. Who we share it with', p('We do not sell personal data. Enquiries from the form are saved in our Google Sheets account and sent to our email, so Google and our email provider store them for us. We share only what is needed with telecom operators, banks, manufacturers, delivery and service partners who help complete your request, and with authorities when the law requires it. If we handle your customers’ data for a software, messaging, AI voice, IoT or payment service, we use it only to provide that service to you. If you contact us on WhatsApp, WhatsApp’s own privacy policy also applies.')],
      ['6. How long we keep it', p('We keep data for as long as we need it for your enquiry, order, warranty or support, and for any longer period that tax or other laws require. After that we delete it.')],
      ['7. Security', p('We limit access to personal data and take reasonable steps to protect it. If a data breach affects you, we will inform you and the authorities as the law requires.')],
      ['8. Your rights', p(`Under applicable Indian law, including the Digital Personal Data Protection Act, 2023 as it comes into force, you can ask to see, correct or delete your data, withdraw your consent, or raise a complaint. Write to ${mail}. We may need to confirm your identity first.`)],
      ['9. Children', p('Our services are for adults. We do not knowingly collect data from anyone under 18.')],
      ['10. Changes and contact', p(`We may update this policy and will change the date at the top. For privacy questions or complaints, contact ${mail} or ${tel}. Address: 242, NH753, Tirora Road, Kudwa, Gondia, Maharashtra 441614.`)]
    ]},
    cookies: { title: 'Cookie Policy', parts: [
      ['1. We do not use cookies', p('This website does not set cookies. It has no analytics, advertising or tracking tools, so we do not show a cookie banner.')],
      ['2. What is saved in your browser', p('If you choose a language, your browser remembers that choice in its local storage under the name “lang”. It stays on your device and is not sent to us. You can remove it by clearing this site’s data in your browser.')],
      ['3. Links to other services', p('When you open WhatsApp from this website, you leave our site. WhatsApp may use its own cookies under its own policy.')],
      ['4. If this changes', p('If we add analytics or advertising cookies later, we will update this page first and ask for your consent where it is needed.')],
      ['5. Contact', p(`Questions: ${mail} or ${tel}.`)]
    ]},
    cancellation: { title: 'Cancellation Policy', parts: [
      ['1. How to cancel', p(`Call or WhatsApp ${tel}, or write to ${mail}, with your name, order details and reason. A cancellation counts from when we confirm it.`)],
      ['2. Goods', ul('You can ask to cancel before the goods are dispatched.', 'After dispatch, or for goods specially ordered for you, we will tell you whether cancellation is possible and what it will cost.')],
      ['3. Internet, messaging, payments and fintech', p('A message already sent or a completed transaction usually cannot be cancelled. Activated connections and services follow the cancellation rules of the operator, bank or provider.')],
      ['4. Software, website, marketing and solar projects', p('The cancellation terms in your quotation apply. If you cancel after work has started, you pay for the work done and the material already ordered.')],
      ['5. If we cancel', p('We may cancel an order if stock is not available, a price was clearly wrong, or required documents or approvals are missing. We will tell you, and return any amount you paid for the part we could not supply.')],
      ['6. Refunds', p('See our <a href="#refund">Refund Policy</a> for how money is returned.')]
    ]},
    refund: { title: 'Refund Policy', parts: [
      ['1. When you can ask for a refund', ul('An order you paid for was cancelled under our <a href="#cancellation">Cancellation Policy</a>.', 'Goods arrived damaged, wrong or short.', 'You were charged twice, or money was deducted but the service was not delivered.')],
      ['2. What is usually not refundable', ul('Messages already sent and completed transactions.', 'Activated connections and digital services.', 'Work already done on a software, website, marketing or solar project.', 'Goods that were used, damaged after delivery, or returned without their original box and accessories.')],
      ['3. How to ask', p(`Contact ${tel} or ${mail} as soon as you notice the problem. Send your invoice or transaction number, and photos if goods are damaged.`)],
      ['4. What happens next', p('We check the request and tell you whether it is approved, the amount, and the expected date. Where an operator, bank or manufacturer must approve it, the timing depends on them. Depending on the case, we may offer a replacement or a credit instead, if you agree.')],
      ['5. How money is returned', p('We return approved refunds to the original payment method where possible. Charges that a bank or provider does not return to us may be deducted, and we will tell you before we do so.')],
      ['6. Your legal rights', p('This policy does not reduce any right you have under Indian law. If your quotation or invoice has specific refund terms, those apply to that order.')]
    ]},
    grievance: { title: 'Customer Grievance Redressal Policy', parts: [
      ['1. How to raise a complaint', p(`Call or WhatsApp ${tel}, or write to ${mail} with “Grievance” in the subject. Include your name, phone number, order or invoice number, what went wrong, and any photos or documents. You can also write to or visit us at 242, NH753, Tirora Road, Kudwa, Gondia, Maharashtra 441614.`)],
      ['2. What we do', ul('We confirm that we received your complaint within 2 working days.', 'We look into it and may ask you for more details.', 'We aim to resolve it within 30 days. If we need more time, we tell you why.')],
      ['3. If you are not satisfied', p(`Reply to our answer and ask for the Grievance Officer to review it. Write to ${mail} with “Attention: Grievance Officer” in the subject.`)],
      ['4. Complaints about an operator or bank', p('For a network, connection or banking problem, the operator or bank also has its own complaint process. We will tell you how to reach it.')],
      ['5. Your rights', p('You can still approach any authority or court that the law allows. We treat complaints as confidential, and complaining will not affect how we treat you.')]
    ]}
  };

  const hi = {
    terms: { title: 'नियम और शर्तें', parts: [
      ['1. इन शर्तों के बारे में', p('जब आप यह वेबसाइट इस्तेमाल करते हैं या कल्याण कम्युनिकेशन (“हम”) से खरीदते हैं, तो ये शर्तें लागू होती हैं। यदि आप किसी व्यवसाय के लिए ऑर्डर देते हैं, तो आप पुष्टि करते हैं कि आपको इसका अधिकार है।')],
      ['2. दाम और ऑर्डर', ul('इस वेबसाइट पर सामान्य जानकारी है। यह रेट लिस्ट या बिक्री का प्रस्ताव नहीं है।', 'हर ऑर्डर के लिए दाम, मात्रा, टैक्स, डिलीवरी और भुगतान की शर्तें हम बताते हैं। हमारे स्वीकार करने पर ही ऑर्डर पक्का होता है।', 'यदि कोटेशन, ऑर्डर की पुष्टि या बिल पर लिखी शर्तें इनसे अलग हों, तो उस दस्तावेज़ की शर्तें लागू होंगी।')],
      ['3. दूसरी कंपनियों की सेवाएँ', p('इंटरनेट, SMS, WhatsApp, पेमेंट और फिनटेक सेवाएँ टेलीकॉम ऑपरेटरों, Meta, बैंकों और अन्य कंपनियों के माध्यम से दी जाती हैं। उनकी शर्तें, शुल्क, पहचान की जाँच (KYC) और मंज़ूरी भी लागू होती है। एक्टिवेशन और सेवा की गुणवत्ता वही तय करते हैं।')],
      ['4. सामान और वारंटी', p('सामान मिलते ही जाँच लें और कमी, टूट-फूट या गलत सामान की सूचना जल्दी दें। हैंडसेट, एक्सेसरीज़, गैजेट और सोलर उपकरण पर निर्माता की वारंटी होती है, जब तक हम लिखित में कोई और वारंटी न दें।')],
      ['5. सॉफ्टवेयर, डिजिटल और सोलर प्रोजेक्ट', p('सॉफ्टवेयर, वेबसाइट, मार्केटिंग और सोलर प्रोजेक्ट का काम, समय, भुगतान के चरण और सपोर्ट लिखित कोटेशन में तय होते हैं। मंज़ूरी, साइट की स्थिति या आपसे मिलने वाली जानकारी के कारण समय बदल सकता है।')],
      ['6. आपकी ज़िम्मेदारियाँ', ul('संपर्क और पहचान की सही जानकारी दें।', 'हमारे सामान और सेवाओं का इस्तेमाल कानून के अनुसार करें, KYC नियम भी मानें।', 'हमारी SMS, WhatsApp या AI वॉइस सेवा से केवल उन्हीं लोगों से संपर्क करें जिन्होंने सहमति दी है, और लागू TRAI और Meta के नियम मानें। भेजे गए संदेशों की ज़िम्मेदारी आपकी है।', 'वेबसाइट का गलत इस्तेमाल न करें और उसे बाधित करने की कोशिश न करें।')],
      ['7. वेबसाइट की सामग्री', p('इस वेबसाइट का लेखन और डिज़ाइन कल्याण कम्युनिकेशन का है या अनुमति से इस्तेमाल किया गया है। दूसरी कंपनियों के ब्रांड नाम उनके मालिकों के हैं।')],
      ['8. हमारी ज़िम्मेदारी की सीमा', p('कानून जहाँ तक अनुमति देता है, हम मुनाफे के नुकसान जैसी अप्रत्यक्ष हानि के लिए, या ऑपरेटर, बैंक, निर्माता या सरकारी विभाग के कारण हुई खराबी और देरी के लिए ज़िम्मेदार नहीं हैं। किसी ऑर्डर पर हमारी कुल ज़िम्मेदारी उस ऑर्डर के लिए आपके द्वारा दी गई रकम तक सीमित है। जिस अधिकार को कानून सीमित नहीं करने देता, वह बना रहता है।')],
      ['9. हमारे नियंत्रण से बाहर की घटनाएँ', p('प्राकृतिक आपदा, हड़ताल, नेटवर्क बंद होने, सप्लाई की कमी या सरकारी आदेश जैसी घटनाओं से देरी हो, तो इसे शर्तों का उल्लंघन नहीं माना जाएगा।')],
      ['10. कानून', p('इन शर्तों पर भारतीय कानून लागू है। विवाद भारत के अधिकार-क्षेत्र वाले न्यायालय में जाएँगे।')],
      ['11. बदलाव और संपर्क', p(`हम ये शर्तें बदल सकते हैं। ऑर्डर के समय इस पेज पर जो शर्तें हों, वही उस ऑर्डर पर लागू होंगी। सवाल हो तो संपर्क करें: ${mail} या ${tel}। पता: 242, NH753, तिरोड़ा रोड, कुड़वा, गोंदिया, महाराष्ट्र 441614।`)]
    ]},
    privacy: { title: 'प्राइवेसी पॉलिसी', parts: [
      ['1. यह पॉलिसी किस बारे में है', p('जब आप यह वेबसाइट देखते हैं, हमसे संपर्क करते हैं या हमसे खरीदते हैं, तब कल्याण कम्युनिकेशन आपकी निजी जानकारी को कैसे संभालता है, यह यहाँ बताया गया है।')],
      ['2. हम कौन-सी जानकारी लेते हैं', ul('<b>संपर्क करने पर:</b> आपका नाम, फोन नंबर, ईमेल और आपकी बताई बातें।', '<b>पूछताछ फॉर्म भेजने पर:</b> आपका नाम, मोबाइल नंबर, चुनी हुई सेवा, भाषा और सहमति। ईमेल, शहर और संदेश केवल तब, जब आप लिखें।', '<b>ऑर्डर देने पर:</b> बिल और डिलीवरी की जानकारी, और भुगतान का रिकॉर्ड।', '<b>जब सेवा के लिए ज़रूरी हो:</b> पहचान या अन्य दस्तावेज़, जैसे इंटरनेट, मैसेजिंग, पेमेंट, फिनटेक या सोलर के कागज़ात के लिए।', '<b>वेबसाइट देखने पर:</b> हमारी होस्टिंग सेवा GitHub Pages सुरक्षा के लिए IP एड्रेस जैसी तकनीकी जानकारी दर्ज कर सकती है।')],
      ['3. लॉगिन विंडो', p('ग्राहक लॉगिन अभी शुरू नहीं हुआ है। लॉगिन विंडो में लिखी कोई भी चीज़ न सेव होती है, न भेजी जाती है।')],
      ['4. जानकारी का उपयोग', ul('आपको जवाब देने और कोटेशन बनाने के लिए। पूछताछ फॉर्म भेजने पर हम उसके बारे में कॉल, WhatsApp, SMS, RCS मैसेज या ईमेल से संपर्क कर सकते हैं।', 'ऑर्डर पूरा करने, बिल देने और सपोर्ट के लिए।', 'कानून, टैक्स और KYC के नियम पूरे करने के लिए।', 'ऑफर भेजने के लिए, केवल आपकी सहमति होने पर। आप इन्हें कभी भी बंद करवा सकते हैं।')],
      ['5. जानकारी किसे दी जाती है', p('हम निजी जानकारी नहीं बेचते। फॉर्म से आई पूछताछ हमारे Google Sheets खाते में सेव होती है और हमारे ईमेल पर आती है, इसलिए Google और हमारी ईमेल सेवा इसे हमारे लिए रखती हैं। आपका काम पूरा करने के लिए टेलीकॉम ऑपरेटर, बैंक, निर्माता, डिलीवरी और सर्विस पार्टनर को केवल ज़रूरी जानकारी दी जाती है, और कानून माँगे तो सरकारी विभागों को। सॉफ्टवेयर, मैसेजिंग, AI वॉइस, IoT या पेमेंट सेवा के लिए यदि हम आपके ग्राहकों की जानकारी संभालते हैं, तो उसका उपयोग केवल आपको वह सेवा देने के लिए करते हैं। WhatsApp पर संपर्क करने पर WhatsApp की अपनी प्राइवेसी पॉलिसी भी लागू होती है।')],
      ['6. जानकारी कब तक रखी जाती है', p('पूछताछ, ऑर्डर, वारंटी या सपोर्ट के लिए जब तक ज़रूरत हो, और टैक्स या अन्य कानून जितना समय माँगे, तब तक हम जानकारी रखते हैं। उसके बाद उसे हटा देते हैं।')],
      ['7. सुरक्षा', p('निजी जानकारी तक पहुँच सीमित रखी जाती है और उसकी सुरक्षा के लिए उचित कदम उठाए जाते हैं। यदि डेटा लीक का असर आप पर पड़ता है, तो कानून के अनुसार आपको और संबंधित विभाग को सूचना दी जाएगी।')],
      ['8. आपके अधिकार', p(`लागू भारतीय कानून के तहत, जिसमें लागू होने पर डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023 भी शामिल है, आप अपनी जानकारी देखने, सुधारने या हटाने, सहमति वापस लेने या शिकायत करने को कह सकते हैं। ${mail} पर लिखें। पहले आपकी पहचान की पुष्टि ज़रूरी हो सकती है।`)],
      ['9. बच्चे', p('हमारी सेवाएँ वयस्कों के लिए हैं। हम जानबूझकर 18 साल से कम उम्र वालों की जानकारी नहीं लेते।')],
      ['10. बदलाव और संपर्क', p(`हम यह पॉलिसी बदल सकते हैं और तब ऊपर की तारीख भी बदलेगी। प्राइवेसी से जुड़े सवाल या शिकायत के लिए संपर्क करें: ${mail} या ${tel}। पता: 242, NH753, तिरोड़ा रोड, कुड़वा, गोंदिया, महाराष्ट्र 441614।`)]
    ]},
    cookies: { title: 'कुकी पॉलिसी', parts: [
      ['1. हम कुकी का इस्तेमाल नहीं करते', p('यह वेबसाइट कोई कुकी नहीं लगाती। इसमें एनालिटिक्स, विज्ञापन या ट्रैकिंग का कोई टूल नहीं है, इसलिए कुकी बैनर भी नहीं दिखता।')],
      ['2. आपके ब्राउज़र में क्या सेव होता है', p('आप भाषा चुनते हैं, तो ब्राउज़र उस पसंद को लोकल स्टोरेज में “lang” नाम से याद रखता है। यह आपके डिवाइस पर ही रहता है और हमें नहीं भेजा जाता। ब्राउज़र में इस साइट का डेटा हटाकर आप इसे मिटा सकते हैं।')],
      ['3. दूसरी सेवाओं के लिंक', p('इस वेबसाइट से WhatsApp खोलने पर आप हमारी साइट से बाहर जाते हैं। WhatsApp अपनी पॉलिसी के अनुसार अपनी कुकी इस्तेमाल कर सकता है।')],
      ['4. आगे बदलाव हुआ तो', p('यदि हम बाद में एनालिटिक्स या विज्ञापन की कुकी जोड़ते हैं, तो पहले यह पेज बदलेंगे और जहाँ ज़रूरी हो, आपकी सहमति लेंगे।')],
      ['5. संपर्क', p(`सवाल हो तो: ${mail} या ${tel}।`)]
    ]},
    cancellation: { title: 'कैंसिलेशन पॉलिसी', parts: [
      ['1. कैंसिल कैसे करें', p(`${tel} पर कॉल या WhatsApp करें, या ${mail} पर लिखें। अपना नाम, ऑर्डर की जानकारी और कारण बताएँ। हमारी पुष्टि के बाद ही कैंसिलेशन माना जाएगा।`)],
      ['2. सामान', ul('सामान भेजे जाने से पहले आप ऑर्डर कैंसिल करने को कह सकते हैं।', 'सामान भेजे जाने के बाद, या खास आपके लिए मँगाए गए सामान पर, हम बताएँगे कि कैंसिलेशन संभव है या नहीं और उसका खर्च कितना होगा।')],
      ['3. इंटरनेट, मैसेजिंग, पेमेंट और फिनटेक', p('भेजा जा चुका मैसेज या पूरा हो चुका लेनदेन आमतौर पर कैंसिल नहीं होता। चालू हो चुके कनेक्शन और सेवाओं पर ऑपरेटर, बैंक या सेवा देने वाली कंपनी के नियम लागू होते हैं।')],
      ['4. सॉफ्टवेयर, वेबसाइट, मार्केटिंग और सोलर प्रोजेक्ट', p('आपके कोटेशन की कैंसिलेशन शर्तें लागू होंगी। काम शुरू होने के बाद कैंसिल करने पर, हो चुके काम और मँगाए जा चुके सामान का भुगतान करना होगा।')],
      ['5. यदि हम कैंसिल करें', p('स्टॉक न होने, दाम में साफ गलती होने, या ज़रूरी दस्तावेज़ या मंज़ूरी न मिलने पर हम ऑर्डर कैंसिल कर सकते हैं। हम आपको बताएँगे और जो हिस्सा नहीं दे पाए, उसकी चुकाई गई रकम लौटाएँगे।')],
      ['6. रिफंड', p('पैसा कैसे लौटाया जाता है, यह <a href="#refund">रिफंड पॉलिसी</a> में देखें।')]
    ]},
    refund: { title: 'रिफंड पॉलिसी', parts: [
      ['1. रिफंड कब माँग सकते हैं', ul('भुगतान किया हुआ ऑर्डर <a href="#cancellation">कैंसिलेशन पॉलिसी</a> के अनुसार कैंसिल हुआ हो।', 'सामान टूटा हुआ, गलत या कम मिला हो।', 'दो बार पैसे कटे हों, या पैसे कटे पर सेवा न मिली हो।')],
      ['2. आमतौर पर किसका रिफंड नहीं होता', ul('भेजे जा चुके मैसेज और पूरे हो चुके लेनदेन।', 'चालू हो चुके कनेक्शन और डिजिटल सेवाएँ।', 'सॉफ्टवेयर, वेबसाइट, मार्केटिंग या सोलर प्रोजेक्ट में हो चुका काम।', 'इस्तेमाल किया हुआ, डिलीवरी के बाद खराब हुआ, या मूल बॉक्स और एक्सेसरीज़ के बिना लौटाया गया सामान।')],
      ['3. रिफंड कैसे माँगें', p(`दिक्कत दिखते ही ${tel} या ${mail} पर संपर्क करें। बिल या ट्रांज़ैक्शन नंबर भेजें, और सामान खराब हो तो फोटो भी।`)],
      ['4. आगे क्या होगा', p('हम जाँच करके बताएँगे कि रिफंड मंज़ूर है या नहीं, रकम कितनी है और कब तक मिलेगी। जहाँ ऑपरेटर, बैंक या निर्माता की मंज़ूरी चाहिए, वहाँ समय उन पर निर्भर है। आप सहमत हों, तो बदले में दूसरा सामान या क्रेडिट भी दिया जा सकता है।')],
      ['5. पैसा कैसे लौटता है', p('मंज़ूर रिफंड जहाँ संभव हो, उसी तरीके से लौटाया जाता है जिससे भुगतान हुआ था। जो शुल्क बैंक या कंपनी हमें वापस नहीं करती, वह काटा जा सकता है, और यह हम पहले बताएँगे।')],
      ['6. आपके कानूनी अधिकार', p('यह पॉलिसी भारतीय कानून से मिले आपके किसी अधिकार को कम नहीं करती। यदि कोटेशन या बिल पर रिफंड की खास शर्तें लिखी हों, तो उस ऑर्डर पर वही लागू होंगी।')]
    ]},
    grievance: { title: 'ग्राहक शिकायत निवारण पॉलिसी', parts: [
      ['1. शिकायत कैसे करें', p(`${tel} पर कॉल या WhatsApp करें, या ${mail} पर विषय में “Grievance” लिखकर ईमेल करें। अपना नाम, फोन नंबर, ऑर्डर या बिल नंबर, क्या दिक्कत हुई, और फोटो या दस्तावेज़ भेजें। आप इस पते पर लिख या आ भी सकते हैं: 242, NH753, तिरोड़ा रोड, कुड़वा, गोंदिया, महाराष्ट्र 441614।`)],
      ['2. हम क्या करते हैं', ul('2 कार्य दिवस में बताते हैं कि आपकी शिकायत मिल गई है।', 'मामले की जाँच करते हैं और ज़रूरत हो तो आपसे और जानकारी लेते हैं।', '30 दिन में समाधान करने का प्रयास करते हैं। ज़्यादा समय लगे, तो कारण बताते हैं।')],
      ['3. यदि आप संतुष्ट न हों', p(`हमारे जवाब पर लिखें कि शिकायत अधिकारी इसकी दोबारा जाँच करें। ${mail} पर विषय में “Attention: Grievance Officer” लिखें।`)],
      ['4. ऑपरेटर या बैंक से जुड़ी शिकायत', p('नेटवर्क, कनेक्शन या बैंकिंग की दिक्कत के लिए ऑपरेटर या बैंक की अपनी शिकायत प्रक्रिया भी होती है। वहाँ कैसे संपर्क करें, यह हम बताएँगे।')],
      ['5. आपके अधिकार', p('कानून जिस विभाग या न्यायालय में जाने की अनुमति देता है, आप वहाँ जा सकते हैं। शिकायत गोपनीय रखी जाती है और शिकायत करने से आपके साथ हमारे व्यवहार पर कोई असर नहीं पड़ेगा।')]
    ]}
  };

  const mr = {
    terms: { title: 'नियम आणि अटी', parts: [
      ['1. या अटींबद्दल', p('तुम्ही ही वेबसाइट वापरता किंवा कल्याण कम्युनिकेशनकडून (“आम्ही”) खरेदी करता, तेव्हा या अटी लागू होतात. तुम्ही एखाद्या व्यवसायासाठी ऑर्डर देत असाल, तर तुम्हाला तसा अधिकार असल्याची पुष्टी तुम्ही करता.')],
      ['2. दर आणि ऑर्डर', ul('या वेबसाइटवर सर्वसाधारण माहिती आहे. ही दरसूची किंवा विक्रीचा प्रस्ताव नाही.', 'प्रत्येक ऑर्डरसाठी दर, प्रमाण, कर, डिलिव्हरी आणि पेमेंटच्या अटी आम्ही सांगतो. आम्ही स्वीकारल्यावरच ऑर्डर पक्की होते.', 'कोटेशन, ऑर्डरची पुष्टी किंवा बिलावरील अटी यांपेक्षा वेगळ्या असतील, तर त्या कागदपत्रावरील अटी लागू होतील.')],
      ['3. इतर कंपन्यांच्या सेवा', p('इंटरनेट, SMS, WhatsApp, पेमेंट आणि फिनटेक सेवा टेलिकॉम ऑपरेटर, Meta, बँका आणि इतर कंपन्यांमार्फत दिल्या जातात. त्यांच्या अटी, शुल्क, ओळख तपासणी (KYC) आणि मंजुरीही लागू होते. अ‍ॅक्टिव्हेशन आणि सेवेची गुणवत्ता तेच ठरवतात.')],
      ['4. माल आणि वॉरंटी', p('माल मिळाल्यावर लगेच तपासा आणि कमी, खराब किंवा चुकीचा माल असेल तर लवकर कळवा. हँडसेट, अ‍ॅक्सेसरीज, गॅझेट आणि सोलर उपकरणांवर उत्पादकाची वॉरंटी असते, आम्ही लेखी वेगळी वॉरंटी दिली नसेल तर.')],
      ['5. सॉफ्टवेअर, डिजिटल आणि सोलर प्रोजेक्ट', p('सॉफ्टवेअर, वेबसाइट, मार्केटिंग आणि सोलर प्रोजेक्टचं काम, वेळ, पेमेंटचे टप्पे आणि सपोर्ट लेखी कोटेशनमध्ये ठरतात. मंजुरी, साइटची स्थिती किंवा तुमच्याकडून येणाऱ्या माहितीमुळे वेळ बदलू शकते.')],
      ['6. तुमच्या जबाबदाऱ्या', ul('संपर्क आणि ओळखीची बरोबर माहिती द्या.', 'आमचा माल आणि सेवा कायद्यानुसार वापरा, KYC नियमांसह.', 'आमच्या SMS, WhatsApp किंवा AI व्हॉइस सेवेतून फक्त संमती दिलेल्या लोकांशीच संपर्क करा, आणि लागू TRAI आणि Meta चे नियम पाळा. पाठवलेल्या संदेशांची जबाबदारी तुमची आहे.', 'वेबसाइटचा गैरवापर करू नका किंवा ती बंद पाडण्याचा प्रयत्न करू नका.')],
      ['7. वेबसाइटवरील मजकूर', p('या वेबसाइटचा मजकूर आणि डिझाइन कल्याण कम्युनिकेशनचं आहे किंवा परवानगीने वापरलं आहे. इतर कंपन्यांची ब्रँड नावं त्यांच्या मालकांची आहेत.')],
      ['8. आमच्या जबाबदारीची मर्यादा', p('कायदा परवानगी देतो तिथपर्यंत, नफ्याच्या नुकसानीसारख्या अप्रत्यक्ष हानीसाठी, किंवा ऑपरेटर, बँक, उत्पादक किंवा सरकारी विभागामुळे झालेल्या बिघाड आणि उशिरासाठी आम्ही जबाबदार नाही. एखाद्या ऑर्डरसाठी आमची एकूण जबाबदारी तुम्ही त्या ऑर्डरसाठी दिलेल्या रकमेपुरती मर्यादित आहे. कायद्याने मर्यादित करता न येणारे तुमचे हक्क कायम राहतात.')],
      ['9. आमच्या नियंत्रणाबाहेरील घटना', p('नैसर्गिक आपत्ती, संप, नेटवर्क बंद पडणं, मालाचा तुटवडा किंवा सरकारी आदेश अशा घटनांमुळे उशीर झाला, तर तो अटींचा भंग मानला जाणार नाही.')],
      ['10. कायदा', p('या अटींना भारतीय कायदा लागू आहे. वाद भारतातील अधिकारक्षेत्र असलेल्या न्यायालयात जातील.')],
      ['11. बदल आणि संपर्क', p(`आम्ही या अटी बदलू शकतो. ऑर्डरच्या वेळी या पेजवर असलेल्या अटी त्या ऑर्डरला लागू होतील. प्रश्न असल्यास संपर्क करा: ${mail} किंवा ${tel}. पत्ता: 242, NH753, तिरोडा रोड, कुडवा, गोंदिया, महाराष्ट्र 441614.`)]
    ]},
    privacy: { title: 'प्रायव्हसी पॉलिसी', parts: [
      ['1. ही पॉलिसी कशाबद्दल आहे', p('तुम्ही ही वेबसाइट पाहता, आमच्याशी संपर्क करता किंवा आमच्याकडून खरेदी करता, तेव्हा कल्याण कम्युनिकेशन तुमची वैयक्तिक माहिती कशी हाताळतं, हे इथे सांगितलं आहे.')],
      ['2. आम्ही कोणती माहिती घेतो', ul('<b>संपर्क केल्यावर:</b> तुमचं नाव, फोन नंबर, ईमेल आणि तुम्ही सांगितलेली माहिती.', '<b>चौकशी फॉर्म पाठवल्यावर:</b> तुमचं नाव, मोबाइल नंबर, निवडलेली सेवा, भाषा आणि संमती. ईमेल, शहर आणि संदेश तुम्ही लिहिल्यासच.', '<b>ऑर्डर दिल्यावर:</b> बिल आणि डिलिव्हरीची माहिती, आणि पेमेंटची नोंद.', '<b>सेवेसाठी गरज असल्यास:</b> ओळखीची किंवा इतर कागदपत्रं, जसं इंटरनेट, मेसेजिंग, पेमेंट, फिनटेक किंवा सोलरच्या कामासाठी.', '<b>वेबसाइट पाहिल्यावर:</b> आमची होस्टिंग सेवा GitHub Pages सुरक्षेसाठी IP अ‍ॅड्रेससारखी तांत्रिक माहिती नोंदवू शकते.')],
      ['3. लॉगिन विंडो', p('ग्राहक लॉगिन अजून सुरू झालेलं नाही. लॉगिन विंडोमध्ये लिहिलेलं काहीही सेव्ह होत नाही किंवा पाठवलं जात नाही.')],
      ['4. माहितीचा वापर', ul('तुम्हाला उत्तर देण्यासाठी आणि कोटेशन बनवण्यासाठी. चौकशी फॉर्म पाठवल्यास आम्ही त्याबद्दल कॉल, WhatsApp, SMS, RCS मेसेज किंवा ईमेलने संपर्क करू शकतो.', 'ऑर्डर पूर्ण करण्यासाठी, बिल देण्यासाठी आणि सपोर्टसाठी.', 'कायदा, कर आणि KYC चे नियम पाळण्यासाठी.', 'ऑफर पाठवण्यासाठी, फक्त तुमची संमती असल्यास. तुम्ही त्या कधीही बंद करू शकता.')],
      ['5. माहिती कोणाला दिली जाते', p('आम्ही वैयक्तिक माहिती विकत नाही. फॉर्ममधून आलेली चौकशी आमच्या Google Sheets खात्यात सेव्ह होते आणि आमच्या ईमेलवर येते, त्यामुळे Google आणि आमची ईमेल सेवा ती आमच्यासाठी साठवतात. तुमचं काम पूर्ण करण्यासाठी टेलिकॉम ऑपरेटर, बँक, उत्पादक, डिलिव्हरी आणि सर्व्हिस पार्टनर यांना फक्त गरजेची माहिती दिली जाते, आणि कायद्याने मागितल्यास सरकारी विभागांना. सॉफ्टवेअर, मेसेजिंग, AI व्हॉइस, IoT किंवा पेमेंट सेवेसाठी आम्ही तुमच्या ग्राहकांची माहिती हाताळत असू, तर ती फक्त तुम्हाला ती सेवा देण्यासाठी वापरतो. WhatsApp वर संपर्क केल्यास WhatsApp ची स्वतःची प्रायव्हसी पॉलिसीही लागू होते.')],
      ['6. माहिती किती काळ ठेवली जाते', p('चौकशी, ऑर्डर, वॉरंटी किंवा सपोर्टसाठी गरज असेपर्यंत, आणि कर किंवा इतर कायद्यांनुसार आवश्यक असेल तितका काळ आम्ही माहिती ठेवतो. त्यानंतर ती काढून टाकतो.')],
      ['7. सुरक्षा', p('वैयक्तिक माहिती मोजक्याच लोकांना पाहता येते आणि तिच्या सुरक्षेसाठी योग्य काळजी घेतली जाते. डेटा लीकचा तुमच्यावर परिणाम झाला, तर कायद्यानुसार तुम्हाला आणि संबंधित विभागाला कळवलं जाईल.')],
      ['8. तुमचे हक्क', p(`लागू भारतीय कायद्यानुसार, अंमलात आल्यावर डिजिटल वैयक्तिक डेटा संरक्षण अधिनियम, 2023 सह, तुम्ही तुमची माहिती पाहण्याची, दुरुस्त करण्याची किंवा काढून टाकण्याची मागणी करू शकता, संमती मागे घेऊ शकता किंवा तक्रार करू शकता. ${mail} वर लिहा. आधी तुमची ओळख तपासावी लागू शकते.`)],
      ['9. मुलं', p('आमच्या सेवा प्रौढांसाठी आहेत. आम्ही जाणूनबुजून 18 वर्षांखालील व्यक्तींची माहिती घेत नाही.')],
      ['10. बदल आणि संपर्क', p(`आम्ही ही पॉलिसी बदलू शकतो आणि तेव्हा वरची तारीखही बदलेल. प्रायव्हसीबद्दल प्रश्न किंवा तक्रार असल्यास संपर्क करा: ${mail} किंवा ${tel}. पत्ता: 242, NH753, तिरोडा रोड, कुडवा, गोंदिया, महाराष्ट्र 441614.`)]
    ]},
    cookies: { title: 'कुकी पॉलिसी', parts: [
      ['1. आम्ही कुकी वापरत नाही', p('ही वेबसाइट कोणतीही कुकी वापरत नाही. इथे अ‍ॅनालिटिक्स, जाहिरात किंवा ट्रॅकिंगचं कोणतंही टूल नाही, त्यामुळे कुकी बॅनरही दिसत नाही.')],
      ['2. तुमच्या ब्राउझरमध्ये काय सेव्ह होतं', p('तुम्ही भाषा निवडली, तर ब्राउझर ती निवड लोकल स्टोरेजमध्ये “lang” या नावाने लक्षात ठेवतो. ती तुमच्या डिव्हाइसवरच राहते आणि आम्हाला पाठवली जात नाही. ब्राउझरमधून या साइटचा डेटा काढून तुम्ही ती पुसू शकता.')],
      ['3. इतर सेवांच्या लिंक', p('या वेबसाइटवरून WhatsApp उघडल्यावर तुम्ही आमच्या साइटबाहेर जाता. WhatsApp त्यांच्या पॉलिसीनुसार स्वतःच्या कुकी वापरू शकतं.')],
      ['4. पुढे बदल झाल्यास', p('आम्ही नंतर अ‍ॅनालिटिक्स किंवा जाहिरातीच्या कुकी वापरल्या, तर आधी हे पेज बदलू आणि गरज असेल तिथे तुमची संमती घेऊ.')],
      ['5. संपर्क', p(`प्रश्न असल्यास: ${mail} किंवा ${tel}.`)]
    ]},
    cancellation: { title: 'कॅन्सलेशन पॉलिसी', parts: [
      ['1. कॅन्सल कसं करायचं', p(`${tel} वर कॉल किंवा WhatsApp करा, किंवा ${mail} वर लिहा. तुमचं नाव, ऑर्डरची माहिती आणि कारण सांगा. आम्ही पुष्टी केल्यावरच कॅन्सलेशन मानलं जाईल.`)],
      ['2. माल', ul('माल पाठवण्यापूर्वी तुम्ही ऑर्डर कॅन्सल करायला सांगू शकता.', 'माल पाठवल्यानंतर, किंवा खास तुमच्यासाठी मागवलेल्या मालासाठी, कॅन्सलेशन शक्य आहे का आणि त्याचा खर्च किती, हे आम्ही सांगू.')],
      ['3. इंटरनेट, मेसेजिंग, पेमेंट आणि फिनटेक', p('पाठवलेला मेसेज किंवा पूर्ण झालेला व्यवहार सहसा कॅन्सल होत नाही. सुरू झालेल्या कनेक्शन आणि सेवांना ऑपरेटर, बँक किंवा सेवा देणाऱ्या कंपनीचे नियम लागू होतात.')],
      ['4. सॉफ्टवेअर, वेबसाइट, मार्केटिंग आणि सोलर प्रोजेक्ट', p('तुमच्या कोटेशनमधील कॅन्सलेशनच्या अटी लागू होतील. काम सुरू झाल्यावर कॅन्सल केल्यास, झालेल्या कामाचे आणि मागवलेल्या मालाचे पैसे द्यावे लागतील.')],
      ['5. आम्ही कॅन्सल केल्यास', p('स्टॉक नसेल, दरात स्पष्ट चूक असेल, किंवा गरजेची कागदपत्रं किंवा मंजुरी नसेल, तर आम्ही ऑर्डर कॅन्सल करू शकतो. आम्ही तुम्हाला कळवू आणि जो भाग देता आला नाही, त्याचे भरलेले पैसे परत करू.')],
      ['6. रिफंड', p('पैसे कसे परत मिळतात, हे <a href="#refund">रिफंड पॉलिसी</a>मध्ये पाहा.')]
    ]},
    refund: { title: 'रिफंड पॉलिसी', parts: [
      ['1. रिफंड कधी मागता येतो', ul('पैसे भरलेली ऑर्डर <a href="#cancellation">कॅन्सलेशन पॉलिसी</a>नुसार कॅन्सल झाली असेल.', 'माल खराब, चुकीचा किंवा कमी मिळाला असेल.', 'दोनदा पैसे कापले गेले असतील, किंवा पैसे कापले पण सेवा मिळाली नसेल.')],
      ['2. सहसा कशाचा रिफंड मिळत नाही', ul('पाठवलेले मेसेज आणि पूर्ण झालेले व्यवहार.', 'सुरू झालेली कनेक्शन आणि डिजिटल सेवा.', 'सॉफ्टवेअर, वेबसाइट, मार्केटिंग किंवा सोलर प्रोजेक्टमध्ये झालेलं काम.', 'वापरलेला, डिलिव्हरीनंतर खराब झालेला, किंवा मूळ बॉक्स आणि अ‍ॅक्सेसरीजशिवाय परत केलेला माल.')],
      ['3. रिफंड कसा मागायचा', p(`अडचण लक्षात येताच ${tel} किंवा ${mail} वर संपर्क करा. बिल किंवा ट्रान्झॅक्शन नंबर पाठवा, आणि माल खराब असेल तर फोटोही.`)],
      ['4. पुढे काय होईल', p('आम्ही तपासून रिफंड मंजूर आहे का, रक्कम किती आणि कधीपर्यंत मिळेल हे सांगू. जिथे ऑपरेटर, बँक किंवा उत्पादकाची मंजुरी लागते, तिथे वेळ त्यांच्यावर अवलंबून असते. तुमची संमती असेल, तर बदली माल किंवा क्रेडिटही देता येईल.')],
      ['5. पैसे कसे परत मिळतात', p('मंजूर रिफंड शक्य असेल तिथे ज्या पद्धतीने पैसे भरले, त्याच पद्धतीने परत केला जातो. बँक किंवा कंपनी आम्हाला परत करत नाही ते शुल्क कापलं जाऊ शकतं, आणि ते आम्ही आधी सांगू.')],
      ['6. तुमचे कायदेशीर हक्क', p('ही पॉलिसी भारतीय कायद्याने दिलेला तुमचा कोणताही हक्क कमी करत नाही. कोटेशन किंवा बिलावर रिफंडच्या खास अटी असतील, तर त्या ऑर्डरला त्याच लागू होतील.')]
    ]},
    grievance: { title: 'ग्राहक तक्रार निवारण पॉलिसी', parts: [
      ['1. तक्रार कशी करायची', p(`${tel} वर कॉल किंवा WhatsApp करा, किंवा ${mail} वर विषयात “Grievance” लिहून ईमेल करा. तुमचं नाव, फोन नंबर, ऑर्डर किंवा बिल नंबर, काय अडचण आली, आणि फोटो किंवा कागदपत्रं पाठवा. तुम्ही या पत्त्यावर लिहू किंवा येऊ शकता: 242, NH753, तिरोडा रोड, कुडवा, गोंदिया, महाराष्ट्र 441614.`)],
      ['2. आम्ही काय करतो', ul('तक्रार मिळाल्याचं 2 कामकाजाच्या दिवसांत कळवतो.', 'प्रकरण तपासतो आणि गरज असल्यास तुमच्याकडून आणखी माहिती घेतो.', '30 दिवसांत तोडगा काढण्याचा प्रयत्न करतो. जास्त वेळ लागणार असेल, तर कारण सांगतो.')],
      ['3. तुमचं समाधान झालं नाही तर', p(`आमच्या उत्तराला प्रतिसाद देऊन तक्रार अधिकाऱ्यांनी पुन्हा तपासावं असं सांगा. ${mail} वर विषयात “Attention: Grievance Officer” लिहा.`)],
      ['4. ऑपरेटर किंवा बँकेबद्दल तक्रार', p('नेटवर्क, कनेक्शन किंवा बँकिंगच्या अडचणीसाठी ऑपरेटर किंवा बँकेची स्वतःची तक्रार प्रक्रियाही असते. तिथे कसा संपर्क करायचा, हे आम्ही सांगू.')],
      ['5. तुमचे हक्क', p('कायदा परवानगी देतो त्या कोणत्याही विभागात किंवा न्यायालयात तुम्ही जाऊ शकता. तक्रार गोपनीय ठेवली जाते आणि तक्रार केल्यामुळे तुमच्याशी आमच्या वागण्यात फरक पडणार नाही.')]
    ]}
  };

  return { en, hi, mr };
})();
