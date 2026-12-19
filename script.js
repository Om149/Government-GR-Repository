
// Sample data that will be populated in the table
const tableData = [ 
    { id: 1, department: 'अल्पसंख्याक विकास विभाग', title: 'सहाय्यक अनुदानाच्या जलद संवितरण िनयंत्रणासाठी महाराष्ट्र राज्य हज सवमती कायाालयाच्या आहरण ि संवितरण अविकारी यांना आभासी िैयक्तिक लेखा प्रशासक (Virtual Personal Deposit Account Administrator) (VPDAA) म्हणून घोवित करणेबाबत', number: '202409231457234514', date: '23-09-2024', size: 384, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202409231457234514.pdf' }, 
    { id: 2, department: 'अल्पसंख्याक विकास विभाग', title: 'मौलाना आझाद अल्पसंख्यांक आवथाक विकास महामंडळ मयाावदत, मुंबईच्या अध्यक्षपदी वनयुिीबाबत.', number: '202409231503165714', date: '23-092024', size: 140, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202409231503165714.pdf' }, 
    { id: 3, department: 'अल्पसंख्याक विकास विभाग', title: 'अल्पसंख्याक विकास विभागामार्ा त राबविण्यात येणाऱ्या योजनाना प्रवसध्दी देण्याकरीता जावहरात ि प्रवसध्दी माध्यम आराखडयास प्रशासकीय मान्यता देण्याबाबत.', number: '202409201518345014', date: '20-09-2024', size: 758, file: 
'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202409201518345014.pdf' }, 
    { id: 4, department: 'अल्पसंख्याक विकास विभाग', title: 'महाराष्ट्र राज्य अल्पसंख्याक आयोगास िेतन ि िेतन बाबीकररता सन 2024-25 या आवथाक ििाात माहे सप्टेंबर, 2024 ते नोव्हेंबर, 2024 कररता अनुदान वितरीत करणेबाबत.', number: '202409201742505614', date: '20-09-2024', size: 151, file: 
'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202409201742505614.pdf' }, 
    { id: 5, department: 'अल्पसंख्याक विकास विभाग', title: 'राज्यातील अल्पसंख्याक समुदायातील विद्यार्थ्ाांकररता परदेशात पदव्युत्तर पदिी ि पी.एच.डी. अभ्यासक्रमासाठी वशष्यिृत्ती योजना.', number: '202409201752396314', date: '20-09-2024', size: 146, file: 
'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202409201752396314.pdf' }, 
    { id: 6, department: 'अल्पसंख्याक विकास विभाग', title: 'सहायक अनुदानाच्या जलद संवितरण ि संवनयंत्रणासाठी महाराष्ट्र राज्य अल्पसंख्याक आयोग या कायाालयातील अिर सवचि यांना आभासी िैयक्तिक ठेि लेखा प्रशासक (Virtual Personal Deposit Account Administrator) म्हणून घोवित करणेबाबत.', number: 
'202409131145371014', date: '13-09-2024', size: 393, file: 
'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202409131145371014.pdf' }, 
    { id: 7, department: 'अल्पसंख्याक विकास विभाग', title: 'श्री. अब्दुस सलाम आझमी उर्ा शाहीद नदीम, उप संपादक (उदूा) (सेिावनिृत्त), महाराष्ट्र राज्य उदूा सावहत्य अकादमी, मुंबई यांची सेिा वनयवमत करणेबाबत.', number: 
'202409121132081114', date: '12-09-2024', size: 314, file: 
'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202409121132081114.pdf' }, 
    { id: 8, department: 'अल्पसंख्याक विकास विभाग', title: 'महाराष्ट्र राज्य िक्फ मंडळ, छत्रपती संभाजीनगर िर रु.1 लाख वकं िा त्यापेक्षा जास्त उत्पन्न असलेल्या िक्फ संसथांचे मुतिल्ली या संिगाातून सदस्य वनयुिीच्या वनिडणूकीसाठी अनुदान वितररत करणेबाबत.', number: '202409091526057514', date: '09-09-2024', size: 
219, file: 
'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202409091526057514.pdf' }, 
    { id: 9, department: 'अल्पसंख्याक विकास विभाग', title: 'महाराष्ट्र राज्य अल्पसंख्याक आयुिालयातील पदे प्रवतवनयुिीने भरण्याबाबतचे िोरण वनवित करणेबाबत.', number: '202409091700564114', date: '09-09-2024', size: 825, file: 
'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202409091700564114.pdf' }, 
    { id: 10, department: 'अल्पसंख्याक विकास विभाग', title: 'मौलाना आझाद अल्पसंख्यांक आवथाक विकास महामंडळ मयाावदत, मुंबईच्या आसथापनेिरील कं त्राटी स्वरुपात कायारत असलेल्या 24 कमाचाऱ्यांच्या सेिा वनयवमत करण्याबाबत.', number: '202409061545541714', date: '06-09-2024', size: 141, file: 
'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202409061545541714.pdf' }, 
    



    {         id: 1, 
        department: "सामान्य प्रशासन विभाग", 
        title: "विधानसभा सािवविक वनिडणूक-2024 विविध प्रकारचे पोस्टसव/ ओळखपिे परिाने छपाईसाठी प्रशासवकय मान्यतेबाबत.",         number: "202410161843478407",         date: "16-10-2024",         size: "1816", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/20241016184347840 7.pdf" 
    },     {         id: 2, 
        department: "सामान्य प्रशासन विभाग", 
        title: "विधानसभा सािवविक वनिडणूक-2024, आदशव आचारसंविता कालािधीतील प्रस्ताि तपासणीकरीता छाननी सवमती गठीत करण्याबाबत....",         number: "202410161858017307", 
        date: "16-10-2024", 
        size: "140", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/20241016185801730 7.pdf" 
    },   {         id: 1, 
        department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
title: "डॉ. बाळासािेब सािंत कोकण कृ वष विद्यापीठ, दापोली अंतगवत विविध संशोधन कें द्रे ि इमारतीमं ध्ये अविशमन यंिणा ि सी.सी.टी.व्ही. यंिणा उपलब्ध करुन देणेबाबतच्या प्रस्तािास प्रशासकीय मान्यता देणेबाबत",         number: "202410072020210201",         date: "07-10-2024", 
        size: "160", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410072020210201.pdf", 
    },     { 
        id: 2, 
        department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
        title: "सन २०२३ च्या खरीप िंगामामधील कापूस, सोयाबीन उत्पादक शेतकऱ्यांना अथवसिाय्य देण्याबाबतच्या योिनेच्या प्रचार ि प्रवसध्दीविषयक माध्यम आराखड्यास प्रशासकीय मान्यता देणेबाबत.",         number: "202410081152336701", 
        date: "07-10-2024", 
        size: "235", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081152336701.pdf", 
    }, 
         {         id: 3, 
        department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
        title: "मा. बाळासािेब ठाकरे िररद्रा (िळद) संशोधन ि प्रवशक्षण कें द्र, िसमत, वि. विंगोली या प्रकल्पाच्या अंमलबिािणीकरीता अवतरीक्त वनधी मंिूर करणेबाबत.",         number: "202410151347510001", 
date: "15-10-2024", 
size: "251", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151347510001.pdf" 
    },     {         id: 4, 
        department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
        title: "सन 2024-25 मध्ये मा. बाळासािेब ठाकरे कृ वष व्यिसाय ि ग्रामीण प्रकल्पा कररता रु.60.15 कोटी वनधी वितरीत करण्याबाबत.",         number: "202410151356321801", 
        date: "15-10-2024",         size: "222", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151356321801.pdf" 
    },     {         id: 5, 
        department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
        title: "उपायुक्त पशुसंिधवन (गट-अ) या संिगावतून सिआयुक्त पशुसंिधवन या संिगावत पदोन्नती ि पदस्थापना देणेबाबत.....",         number: "202410151456351401",         date: "15-10-2024", 
        size: "257", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151456351401.pdf" 
    }, 
    { 
id: 6, 
department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
        title: "सिाय्यक अनुदानाच्या िलद संवितरण ि संवनयंिणासाठी मिाराष्ट्र पशु ि मत्स्य विज्ञान विद्यापीठातील आिरण ि संवितरण अवधकारी यांना आभासी िैयक्तक्तक ठेि लेखा प्रशासक (VPDAA) म्हणून घोवषत करण्याबाबत.",         number: "202410151459349701", 
        date: "15-10-2024", 
        size: "252", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151459349701.pdf" 
    },     {         id: 7, 
        department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
        title: "पशुसंिधवन विभागातील सिाय्यक पशुधन विकास अवधकारी, गट-क या संिगावमधून पशुधन विकास अवधकारी, गट-ब या पदािर पदोन्नतीने पदस्थापना....",         number: "202410151501590401", 
        date: "15-10-2024",         size: "430", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151501590401.pdf" 
    },     {         id: 8, 
        department: "सिकार, पणन ि िस्त्रोद्योग विभाग", 
        title: "सुधाररत प्रकल्प अििालास मान्यता देण्याबाबत आण्णा भाऊ आिरा तालुका शेतकरी सिकारी सूत वगरणी मयाव, खेडे, ता. आिरा, वि. कोल्हापूर.",         number: "202410151056472002",         date: "15-10-2024", 
size: "228", 
file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151056472002.pdf" 
    },     {         id: 9, 
        department: "सिकार, पणन ि िस्त्रोद्योग विभाग", 
        title: "एकाक्तिक ि शाश्वत िस्त्रोद्योग धोरण 2023-28 मिा टेक्नॉलॉिी अपग्रेडेशन फं ड योिना (MahaTUFS) अंतगवत भांडिली गुंतिणूक अनुदानाचा लाभ देण्याबाबत मागवदशवक सूचना.",         number: "202410151102177602", 
        date: "15-10-2024", 
        size: "181", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151102177602.pdf" 
    },     {         id: 10, 
        department: "सिकार, पणन ि िस्त्रोद्योग विभाग", 
        title: "मािे फे ब्रुिारी ि माचव, 2015 मध्ये अिेळी पाऊस ि गारपीट यामुळे बावधत शेतक-यांना 3 मविन्यांची व्यािमाफी देण्यासाठी पंचनाम्याची अट िगळण्याबाबत.....",         number: "202410151259236702", 
        date: "15-10-2024",         size: "179", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151259236702.pdf" 
    },     { 
        id: 11, 
department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
title: "दुग्धव्यिसाय विकास विभागातील तांविक (गट-क) संिगावतून तांविक (गट-ब) या संिगावत पदोन्नतीने पदस्थापना देणेबाबत...",         number: "202410081308481501", 
        date: "08-10-2024",         size: "142", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081308481501.pdf" 
    },     { 
        id: 12, 
        department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग",         title: "अध्यक्ष, राज्य कृ वष मूल्य आयोग यांचा कायवकाळ वनवित करणेबाबत.",         number: "202410081501456001", 
        date: "08-10-2024",         size: "320", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081501456001.pdf" 
    },     { 
        id: 13, 
        department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
        title: "गोशाळांमध्ये ठेिण्यात येणान्या देशी गायीच्यंा पालनपोषणासाठी प्रवत वदन प्रवत पशु रु.50/- अनुदान योिना राबविण्याबाबत.",         number: "202410081505488401",         date: "08-10-2024", 
        size: "285", 
file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081505488401.pdf" 
    },     {         id: 14, 
        department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
        title: "राज्य पशुधन विकास योिना अंतगवत गोशाळा उभारणीसाठी अनुदानासाठी सिकायव ि गोदामांमध्ये संग्रवित पोषण आिार शेतक-यांना वितररत करणेबाबत....",         number: "202410081516248901",         date: "08-10-2024", 
        size: "276", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081516248901.pdf" 
    },     { 
        id: 15, 
        department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
        title: "पशुधन विकासासाठी शासकीय अनुदानासाठी िी अन्नपदाथव ि थंड कडिाचुरांचा िापर आिश्यक आिे त्या गायीसं ाठी अनुदान देण्याबाबत....",         number: "202410081520389501",         date: "08-10-2024", 
        size: "181", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081520389501.pdf" 
    },     {         id: 16, 
        department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
title: "दुग्ध व्यािसावयक आवण संपूणव भारतातील विद्यमान दूध उपकरांकडे सुधारणा करण्याबाबत....", number: "202410081530007701", 
        date: "08-10-2024",         size: "125", 
        file: 
"https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081530007701.pdf" 
    },
    

        { 
            id: 17, 
            department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
            title: "राष्ट्रीय कृ वष विकास योिनेंतगवत (RKVY) परंपरागत कृ वष विकास योिना (PKVY) सन २०२६-२७ मध्ये राबविण्याकरीता अनुसूवचत िाती प्रिगावकररता दुसऱ्या िप्त्याचा वनधी वितरीत करण्याबाबत.",         number: "202410071841507201", 
            date: "07-10-2024", 
            size: "341", 
            file: 
    "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071841507201.pdf", 
        },     {         id: 18, 
            department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
            title: "सन 2024-25 मध्ये कृ वष यांविकीकरण उप अवभयानांतगवत अनुसूवचत िमाती प्रिगावसाठी दुसऱ्या  िप्त्याचा वनधी वितरीत करण्याबाबत.",         number: "202410071845144101", 
            date: "07-10-2024",         size: "162", 
            file: 
    "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071845144101.pdf", 
        },     { 
            id: 19, 
            department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
            title: "सन 2024-25 मध्ये RKVY कॅ फ्टेररया अंतगवत कोरडिाहु क्षेि विकास (RAD) कायवक्रमाची अंमलबिािणीसाठी अनुसूवचत िाती प्रिगावचा दुसऱ्या िप्त्याचा वनधी वितरीत करण्याबाबत.", 
    number: "202410071846563301", 
    date: "07-10-2024", 
            size: "164", 
            file: 
    "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071846563301.pdf", 
        },     { 
            id: 20, 
            department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
            title: "सन 2024-25 मध्ये RKVY कै फ्टेररया अंतगवत कोरडिाहु क्षेि विकास (RAD) कायवक्रमाच्या अंमलबिािणीसाठी अनुसूवचत िमाती प्रिगावचा दुसन्या िप्त्याचा वनधी वितरीत करण्याबाबत.",         number: "202410071846563301",         date: "07-10-2024", 
            size: "163", 
            file: 
    "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071846563301.pdf", 
        },     { 
            id: 21, 
            department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
            title: "सन 2024-25 मध्ये कृ वष यांविकीकरण उप अवभयानांतगवत अनुसूवचत िाती प्रिगावसाठी दुसऱ्या  िप्त्याचा वनधी वितरीत करण्याबाबत.",         number: "202410071850501001", 
            date: "07-10-2024",         size: "152", 
            file: 
    "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071857246101.pdf", 
        }, 
        { 
            id: 22, 
            department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
            title: "िसंतराि नाईक मराठिाडा कृ वष विद्यापीठ, परभणी अंतगवत मौिे ठाणा ता. सोयगाि, वि. छिपती संभािीनगर या स्थळात बदल करुन मौिे वलिाखेडी ि पालोद ता. वसल्लोड, वि. छिपती संभािीनगर येथील शासकीय िवमनीिर अनुदावनत शासकीय कृ वष मिाविद्यालय स्थापन करण्याबाबत प्रस्तािास मान्यता देणेबाबत....",         number: "202410071857246101", 
            date: "07-10-2024",         size: "144", 
            file: 
    "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071857246101.pdf", 
        },     { 
            id: 23, 
            department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
            title: "िसंतराि नाईक मराठिाडा कृ वष विद्यापीठ, परभणी अंतगवत आनंद चॅररटेबल संस्था, आष्ट्ी, ता. आष्ट्ी, वि.बीड या संस्थेच्या कायमस्वरुपी विनाअनुदावनत तत्त्वािरील अन्नतंि मिाविद्यालय, आष्ट्ी, वि.बीड या मिाविद्यालयाच्या तुकडीिाडीस मान्यता देणेबाबत.",         number: "202410071859115301",         date: "07-10-2024", 
            size: "147", 
            file: 
    "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071859115301.pdf", 
        },     {         id: 24, 
            department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
    title: "डॉ. बाळासािेब सािंत कोकण कृ वष विद्यापीठ, दापोली अंतगवत विविध संशोधन कें द्रे ि इमारतीमं ध्ये अविशमन यंिणा ि सी.सी.टी.व्ही. यंिणा उपलब्ध करुन देणेबाबतच्या प्रस्तािास प्रशासकीय मान्यता देणेबाबत",         number: "202410072020210201",         date: "07-10-2024", 
            size: "160", 
            file: 
    "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410072020210201.pdf", 
        },     { 
            id: 25, 
            department: "कृषी, पशुसंवर्धन, दुगधव्यवसाय, मत्स्यव्यवसाय   विभाग", 
            title: "सन २०२३ च्या खरीप िंगामामधील कापूस, सोयाबीन उत्पादक शेतकऱ्यांना अथवसिाय्य देण्याबाबतच्या योिनेच्या प्रचार ि प्रवसध्दीविषयक माध्यम आराखड्यास प्रशासकीय मान्यता देणेबाबत.",         number: "202410081152336701", 
            date: "07-10-2024", 
            size: "235", 
            file: 
    "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081152336701.pdf", 
        }, 
    

    {
        id: 1,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "उच्च शिक्षण संचालनालयाच्या अधिपत्याखालील शासकीय महाविद्यालये/ संस्था व शासकीय अध्यापक महाविद्यालयांमधील अध्यापकांच्या बदल्यांवावत",
        number: "202410151115582208",
        date: "15-10-2024",
        size: "174",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151115582208.pdf"
    },
    {
        id: 2,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "उड्नु शिक्षण संचालनालयाच्या अधिपत्याखालील शासकीय महाविद्यालये/ संस्था व शासकीय अध्यापक महाविद्यालयांमधील अध्यापकांच्या अदल्यांबावत....",
        number: "202410151118076608",
        date: "15-10-2024",
        size: "197",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151118076608.pdf"
    },
    {
        id: 3,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "श्री मौनी विद्यापीठ संचालित इन्स्टिटयूट ऑफ सिव्हील अँड रुरल इंजिनिअरिंग, गारगोटी, जि. कोल्हापूर या अनुदानित तंत्रनिकेतनामधील विनाअनुदानित अभ्यासक्रमात कार्यरत असलेल्या अधिव्याख्यात्यांच्या समावेशनावावत.",
        number: "202410151329086608",
        date: "15-10-2024",
        size: "151",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151329086608.pdf"
    },
    {
        id: 4,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "फार्मसी कौंसिल ऑफ इंडिया, नवी दिल्ली यांच्या मान्यतेस अनुसरून शैक्षणिक वर्ष 2024-26 पासून विद्यमान औषधनिर्माणशास्त्र पदवी अभ्यासक्रमाच्या संस्थेत नवीन पदव्युत्तर पदवी अभ्यासक्रम सुरू करण्यास शासन मान्यता देण्याबाबत.",
        number: "202410151333553608",
        date: "15-10-2024",
        size: "591",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151333553608.pdf"
    },
    {
        id: 5,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "फार्मसी कौंसिल ऑफ इंडिया, नवी दिल्ली यांच्या मान्यतेस अनुसरून शैक्षणिक वर्ष 2024-25 पासून औषधनिर्माणशास्त्र अभ्यासक्रमाची नवीन संस्था सुरू करण्यास शासन मान्यता देण्याबाबत.....",
        number: "202410151337297108",
        date: "15-10-2024",
        size: "546",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151337297108.pdf"
    },
    {
        id: 6,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "उड्नु शिक्षण संचालनालयाच्या आस्थापनेवरील कनिष्ठ प्रशासन अधिकारी/ अधीक्षक / प्रबंधक, महाराष्ट्र शिक्षण सेवा, गठ व (राजपत्रित), (बेतनस्तर एस 15: रु.41800-132300) या संवर्गातुन प्रशासकीय अधिकारी, महाराष्ट्र शिक्षण सेवा, गट अ (राजपत्रित) (वेतनस्तर एस 20: रु.56100- 177500) या संवर्गात तात्पुरत्या स्वरुपात पदोन्नती देणेवाजत",
        number: "202410151452200008",
        date: "15-10-2024",
        size: "190",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151452200008.pdf"
    },
    {
        id: 7,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "अखिल भारतीय तंत्र शिक्षण परिषद, नवी दिल्ली यांनी दिलेल्या मान्यतेस अनुसरुन शैक्षणिक वर्ष 2024-25 पासून नवीन संस्था वी.वी.ए. या पदवी अभ्यासक्रमासह सुरु करण्यास शासन मान्यता देणेबाबत...",
        number: "202410141136461608",
        date: "14-10-2024",
        size: "779",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141136461608.pdf"
    },
    {
        id: 8,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "प्राचार्य व विभाग प्रमुख, शासकीय तंत्रनिकेतने, महाराष्ट्र तंत्रनिकेतन शिक्षक सेवा, गट-अ यांच्या बदल्यांदावत",
        number: "202410141427502708",
        date: "14-10-2024",
        size: "170",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141427502708.pdf"
    },
    {
        id: 9,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "अधिव्याख्याता, शासकीय तंत्रनिकेतने व तत्सम संस्था, महाराष्ट्र तंत्रनिकेतन शिक्षक सेवा, गट-अ यांच्या बदल्यांदावत",
        number: "202410141429415408",
        date: "14-10-2024",
        size: "195",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141429415408.pdf"
    },
    {
        id: 10,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "पदस्थापनेत अंशतः बदल व बदली रद्द करण्याबाबत. विभाग प्रमुख व अधिव्याख्याता, शासकीय तंत्रनिकेतने व तत्सम संस्था, महाराष्ट्र तंत्रनिकेतन शिक्षक सेवा, गठ-अ,",
        number: "202410141431190808",
        date: "14-10-2024",
        size: "164",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141431190808.pdf"
    },
    {
        id: 11,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "डॉ. बाबासाहेब आंबेडकर तंत्रशिक्षण विद्यापीठ अधिनियम, 2014 च्या तरतुदीनुसार डॉ. बाबासाहेब आंबेडकर तंत्रशिक्षण विद्यापीठाकरीता तयार करण्यात आलेल्या प्रथम आदेशास (First Ordinances) मान्यता देण्याबाजत.....",
        number: "202410101525389308",
        date: "10-10-2024",
        size: "1375",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410101525389308.pdf"
    },
    {
        id: 12,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "अखिल भारतीय तंत्र शिक्षण परिषदेने दिलेल्या मान्यतेस अनुसरुन शैक्षणिक वर्ष 2024-26 पासून नवीन महाविद्यालय कायम विनाअनुदानित तत्वावर सुरु करण्यास शासन मान्यता देण्याबाबत... एएसएम इन्स्टिट्यूट ऑफ इंटरनॅशनल डिझबस अँड रिसर्च, पिंपरी, पुणे",
        number: "202410101745411108",
        date: "10-10-2024",
        size: "153",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410101745411108.pdf"
    },
    {
        id: 13,
        department: "उच्च व तंत्र शिक्षण विभाग",
        title: "फार्मसी कौन्सिल ऑफ इंडिया, नवी दिल्ली यांच्या मान्यतेस अनुसरुन, विद्यमान औषधनिर्माणशास्त्र अभ्यासक्रमाच्या पदवी व पदविका संस्थांचे विलीनीकरण करण्यास शैक्षणिक वर्ष 2024-26 पासून शासन मान्यता देण्यावावत",
        number: "202410101747514608",
        date: "10-10-2024",
        size: "940",
        file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410101747514608.pdf"
    },
    {
        id: 14,
        department: "अल्पसंख्याक विकास विभाग",
        title: "आदिवासी व अन्य अल्पसंख्यांकांचे वाचनालये सुधारण्यासाठी उपक्रम",
        number: "202410171123456789",
        date: "17-10-2024",
        size: "220",
        file: "https://example.com/link1.pdf"
    },
    {
        id: 15,
        department: "अल्पसंख्याक विकास विभाग",
        title: "आदिवासी व अन्य अल्पसंख्यांकांचा विकास व रोजगार निर्मिती याबाबत",
        number: "202410171124567890",
        date: "17-10-2024",
        size: "310",
        file: "https://example.com/link2.pdf"
    },
    {
        id: 16,
        department: "अल्पसंख्याक विकास विभाग",
        title: "अल्पसंख्यांकांसाठी शैक्षणिक सहाय्य व शिष्यवृत्ती",
        number: "202410171125678901",
        date: "17-10-2024",
        size: "450",
        file: "https://example.com/link3.pdf"
    },
    {
        id: 17,
        department: "अल्पसंख्याक विकास विभाग",
        title: "अल्पसंख्यांकांसाठी संकुल विकास योजना",
        number: "202410171126789012",
        date: "17-10-2024",
        size: "560",
        file: "https://example.com/link4.pdf"
    },
    {
        id: 18,
        department: "अल्पसंख्याक विकास विभाग",
        title: "महिला विकास व सशक्तीकरणाच्या उपक्रमांचे आयोजन",
        number: "202410171127890123",
        date: "17-10-2024",
        size: "370",
        file: "https://example.com/link5.pdf"
    },
    {
        id: 19,
        department: "अल्पसंख्यांक विकास विभाग",
        title: "समाजातील सांस्कृतिक वारसा जपण्यासाठी कार्यक्रम",
        number: "202410171128901234",
        date: "17-10-2024",
        size: "290",
        file: "https://example.com/link6.pdf"
    },
    {
        id: 20,
        department: "अल्पसंख्यांक विकास विभाग",
        title: "सामाजिक न्याय आणि सक्षमीकरण याबाबत उपक्रम",
        number: "202410171129012345",
        date: "17-10-2024",
        size: "330",
        file: "https://example.com/link7.pdf"
    },
    { id: 1, department: 'गृह विभाग', title: 'होमगार्ड दलातील स्वयंसेवकांच्या विविध भत्त्यांत वाढ करणेवावत.', number: '202410091300071529', date: '09-10-2024', size: 780, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410091300071529.pdf' },
    { id: 2, department: 'गृह विभाग', title: 'वरिष्ठ अधिवक्ता आवाद पोंडा यांना व्यावसायिक फी मंजूर करण्याबाबत...', number: '202410091532479629', date: '09-10-2024', size: 153, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410091532479629.pdf' },
    { id: 3, department: 'गृह विभाग', title: 'धुळे बसस्थानक पुनर्बाधणीस प्रशासकीय व वित्तीय मान्यता देण्याबाबत...', number: '202410081508096729', date: '08-10-2024', size: 218, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081508096729.pdf' },
    { id: 4, department: 'गृह विभाग', title: 'नागपूर विभागातील उमरेड वसस्थानक पुनर्बाधणीस प्रशासकीय मान्यता...', number: '202410081509469729', date: '08-10-2024', size: 212, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081509469729.pdf' },
    { id: 5, department: 'गृह विभाग', title: 'यवतमाळ विभागातील उमरखेड बसस्थानक पुनर्बाधणीस प्रशासकीय व वित्तीय मान्यता...', number: '202410081511235129', date: '08-10-2024', size: 213, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081511235129.pdf' },
    { id: 6, department: 'गृह विभाग', title: 'धुळे विभागातील शहादा बसस्थानक पुनर्बाधणीस प्रशासकीय व वित्तीय मान्यता...', number: '202410081513069529', date: '08-10-2024', size: 490, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081513069529.pdf' },
    { id: 7, department: "गृह विभाग", title: "महाराष्ट्र राज्य मार्ग परिवहन महामंडळातील सोलापूर विभागातील बार्शी बसस्थानक व आगाराची पुनर्बाधणी करण्याच्या खर्चाच्या अंदाजपत्रकास प्रशासकीय व वित्तीय मान्यता देण्यावावत....", number: "202410081515029829", date: "08-10-2024", size: 190, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081515029829.pdf" },
    { id: 8, department: "गृह विभाग", title: "महाराष्ट्र राज्य मार्ग परिवहन महामंडळातील रा.प. जालना विभागातील जाफ्राबाद वसस्थानकाची पुनर्बाधणी करण्याच्या खर्चाच्या अंदाजपत्रकास प्रशासकीय व वित्तीय मान्यता देण्याबाबत...", number: "202410081516352329", date: "08-10-2024", size: 490, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081516352329.pdf" },
    { id: 9, department: "गृह विभाग", title: "महाराष्ट्र राज्य मार्ग परिवहन महामंडळातील धुळे विभागातील धुळे आगाराची पुनर्बाधणी करण्याच्या खर्चाच्या अंदाजपत्रकास प्रशासकीय व वित्तीय मान्यता देण्याबाबत...", number: "202410081518100029", date: "08-10-2024", size: 900, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081518100029.pdf" },
    { id: 10, department: "गृह विभाग", title: "महाराष्ट्र राज्य मार्ग परिवहन महामंडळातील धुळे विभागातील शहादा आगार व आगार व्यवस्थापक निवासस्थानाची पुनर्बाधणी करण्याच्या खर्चाच्या अंदाजपत्रकास प्रशासकीय व वित्तीय मान्यता देण्याबाबत.....", number: "202410081519426629", date: "08-10-2024", size: 180, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081519426629.pdf" },
    { id: 11, department: "गृह विभाग", title: "रा.प.पुणे विभागातील स्वारगेट आगाराच्या आवारात विद्युत प्रणालीवर चालणा-या बसेस करीता विद्युत चार्जीग स्टेशन उभारण्याबाबत प्रशासकीय मंजूरी मिळणेबाबत....", number: "202410081521045229", date: "08-10-2024", size: 400, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081521045229.pdf" },
    { id: 12, department: "गृह विभाग", title: "रा.पो.से. अधिका-यांच्या बदली / पदस्थापनेवावत.", number: "202410081701509729", date: "08-10-2024", size: 390, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081701509729.pdf" },
    { id: 13, department: "गृह विभाग", title: "धर्मवीर आनंद दिघे साहेव महाराष्ट्र ऑटो-रिक्षा आणि मिटर्ड टॅक्सी चालक कल्याणकारी मंडळाकरिता निधी वितरण करणे.", number: "202410071120172729", date: "07-10-2024", size: 280, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071120172729.pdf" },
    { id: 14, department: "गृह विभाग", title: "मंत्रालयात येणा-या अभ्यागतांना मंत्रालय प्रवेशिका देण्यासाठीच्या VPMS प्रणाली राबविणा-या मे समीत फॅसिलिटीज लि कंपनीच्या 15", number: "202410071309507729", date: "07-10-2024", size: 570, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071309507729.pdf" },
    { id: 15, department: "गृह विभाग", title: "मंत्रालयात येणा-या अभ्यागतांना मंत्रालय प्रवेशिका देण्यासाठीच्या VPMS प्रणाली राबविणा-या मे. सुमीत फॅसिलिटीज लि. कंपनीच्या 15 कंत्राटी कर्मचा-यांचे मानधन व व्यवस्थापनाच्या अंदाजित वार्षिक खर्चास प्रशासकीय मान्यता देण्याबाबत.", number: "202410071309507729", date: "07-10-2024", size: 760, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071309507729.pdf" },
    { id: 16, department: "गृह विभाग", title: "भा.पो.से./रा.पो.से. अधिका-यांच्या बदलीबाबत.", number: "202410071340302529", date: "07-10-2024", size: 280, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071340302529.pdf" },
    { id: 17, department: "गृह विभाग", title: "रा.पो.से. अधिका-यांच्या बदली/पदस्थापनेबाबत.", number: "202410071343010429", date: "07-10-2024", size: 420, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071343010429.pdf" },
    { id: 18, department: "गृह विभाग", title: "महाराष्ट्र राज्य मार्ग परिवहन महामंडळाच्या ताब्यातील अतिरिक्त जमिनींचा व्यापारी तत्वावर उपयोग करण्यासाठी सुधारीत धोरणास मंजूरी मिळण्याबाबत.", number: "202410071402043329", date: "07-10-2024", size: 120, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071402043329.pdf" },
    { id: 19, department: "गृह विभाग", title: "शाळा व इतर शैक्षणिक संस्थांना आर्थिक सहाय्य देण्याबाबत.", number: "202410071810106129", date: "07-10-2024", size: '', file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071810106129.pdf" },
    { id: 20, department: "गृह विभाग", title: "मंत्रालयामध्ये सार्वजनिक आरोग्य विभागात बैठकीस अनुकुल परिस्थिती निर्मिती करण्यास अनुसरून...", number: "202410041835011529", date: "04-10-2024", size: 340, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410041835011529.pdf" },
    { id: 21, department: "गृह विभाग", title: "राज्यस्तरीय अपंगांची माहिती अद्ययावत करण्याबाबत...", number: "202410042214034829", date: "04-10-2024", size: 240, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410042214034829.pdf" },
    { id: 22, department: "गृह विभाग", title: "महाराष्ट्र राज्य मार्ग परिवहन महामंडळाच्या ताब्यातील अतिरिक्त जमिनींचा व्यापारी तत्वावर उपयोग करण्यासाठी सुधारीत धोरणास मंजूरी मिळण्याबाबत....", number: "202410031543183229", date: "03-10-2024", size: 120, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410031543183229.pdf" },
    { id: 23, department: "गृह विभाग", title: "राज्यस्तरीय अपंगांची माहिती अद्ययावत करण्याबाबत...", number: "202410031822014929", date: "03-10-2024", size:110, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410031822014929.pdf" },
    { id: 24, department: "गृह विभाग", title: "राज्यस्तरीय अपंगांची माहिती अद्ययावत करण्याबाबत...", number: "202410031825092629", date: "03-10-2024", size: 110, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410031825092629.pdf" },
    { id: 25, department: "गृह विभाग", title: "राज्यस्तरीय अपंगांची माहिती अद्ययावत करण्याबाबत...", number: "202410031902474329", date: "03-10-2024", size: 450, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410031902474329.pdf" },
    { id: 26, department: "गृह विभाग", title: "राज्यस्तरीय अपंगांची माहिती अद्ययावत करण्याबाबत...", number: "202410031921544129", date: "03-10-2024", size: 350, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410031921544129.pdf" },
    { id: 27, department: "गृह विभाग", title: "राज्यस्तरीय अपंगांची माहिती अद्ययावत करण्याबाबत...", number: "202410071744173409", date: "07-10-2024", size: 550, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071744173409.pdf" },
    { id: 28, department: "गृह विभाग", title: "राज्यस्तरीय अपंगांची माहिती अद्ययावत करण्याबाबत...", number: "202410071748419209", date: "07-10-2024", size: 420, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071748419209.pdf" },
    { id: 29, department: "गृह विभाग", title: "राज्यस्तरीय अपंगांची माहिती अद्ययावत करण्याबाबत...", number: "202410041236221409", date: "04-10-2024", size: 620, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410041236221409.pdf" },
    { id: 30, department: "गृह विभाग", title: "राज्यस्तरीय अपंगांची माहिती अद्ययावत करण्याबाबत...", number: "202410041239495009", date: "04-10-2024", size: 350, file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410041239495009.pdf" },
    { id: 1, department: 'वित्त विभाग', title: 'कार्यक्रम अंदाजपत्रके सन २०२५-२०२६ तयार करणे व मुद्रण करण्याबाबत', number: '202410141451258305', date: '14-10-2024', size: 164, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141451258305.pdf' },
    { id: 2, department: 'वित्त विभाग', title: 'शासनाच्या विविध विभागांमध्ये महाराष्ट्र वित्त व लेखा सेवेतील अधिकाऱ्यांच्या नियुक्तीचे सर्वंकष धोरण', number: '202410141749288905', date: '14-10-2024', size: 636, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141749288905.pdf' },
    { id: 3, department: 'वित्त विभाग', title: 'SNA-SPARSH पर्यायी निधी प्रवाह कार्यपध्दतीची अंमलबजावणी करण्यासाठी आरबीआय खाते उघडण्याबाबत.', number: '202410111657096405', date: '11-10-2024', size: 806, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410111657096405.pdf' },
    { id: 4, department: 'वित्त विभाग', title: 'सेवानिवृत्ती उपदान मृत्यु उपदानाची मर्यादा वाढविण्याबाबत', number: '202410101303279205', date: '10-10-2024', size: 180, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410101303279205.pdf' },
    { id: 5, department: 'वित्त विभाग', title: '80 वर्षे व त्यावरील निवृत्तिवेतनधारक कुटुंब निवृत्तिवेतनधारकांकडून आधार कार्डाचा वापर वगळण्याबाबत.', number: '202410101311004805', date: '10-10-2024', size: 466, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410101311004805.pdf' },
    { id: 6, department: 'वित्त विभाग', title: 'SNA-SPARSH शीघ्र हस्तांतरण प्रणाली अंमलबजावणी करण्यासाठी राज्य संलग्नित योजना उघडण्यास मान्यता.', number: '202410101546529105', date: '10-10-2024', size: 439, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410101546529105.....pdf' },
    { id: 7, department: 'वित्त विभाग', title: '१७ वा वित्त आयोगाचा महाराष्ट्र दौरा.', number: '202410071607147505', date: '07-10-2024', size: 146, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071607147505...pdf' },
    { id: 8, department: 'वित्त विभाग', title: 'अर्थसंकल्पीय अंदाज २०२५-२६ आणि सुधारित अंदाज २०२४-२५.', number: '202410071616298105', date: '07-10-2024', size: 345, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410071616298105.pdf' },
    { id: 9, department: 'वित्त विभाग', title: 'विरार ते अलिबाग वाहतूक मार्गिका (VAMMC) भूसंपादनासाठी रु.15,000 कोटी कर्जरोख्यांस शासन हमी देण्याबाबत.', number: '202410031131235705', date: '03-10-2024', size: 332, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410031131235705.pdf' },
    { id: 10, department: 'वित्त विभाग', title: 'महाराष्ट्र राज्य शासकीय हमी धोरण हमी शुल्क दरात सुधारणा.', number: '202409301702310705', date: '30-09-2024', size: 204, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202409301702310705.pdf' },
    
    
    { id: 1, department: 'महिला व बाल विकास विभाग', title: 'मुख्यमंत्री-माझी लाडकी बहीण योजना व अन्य विविध योजनांवर आधारीत प्रदर्शन निर्मितीसह आयोजन प्रदर्शनाचा Media Plan राबविण्यास मान्यता देण्याबाबत', number: '202410151032357730', date: '15-10-2024', size: 257, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151032357730.pdf' },
    { id: 2, department: 'महिला व बाल विकास विभाग', title: 'महाराष्ट्र राज्य महिला आयोगातील अधिकारी/ कर्मचाऱ्यांना महाराष्ट्र राज्य शासकीय कर्मचाऱ्यांप्रमाणे सर्व सेवाविषयक लाभ अनुज्ञेय करण्यास मान्यता देणेबाबत.', number: '202410141155145830', date: '15-10-2024', size: 143, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141155145830.pdf' },
    { id: 3, department: 'महिला व बाल विकास विभाग', title: 'महिला व बाल विकास विभागाच्या अधिपत्याखालील आयुक्त, महिला व बाल विकास यांच्या अधिनस्त बाल विकास प्रकल्प अधिकारी (ग्रा), दिंडोरी (उमराळे) -2, जि. नाशिक गट-ब (राजपत्रित) या पदावर प्रतिनियुक्तीने नियुक्ती देणेबाबत.', number: '202410141938117430', date: '14-10-2024', size: 166, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141938117430.pdf' },
    { id: 4, department: 'महिला व बाल विकास विभाग', title: 'मिशन शक्ती या केंद्र पुरस्कृत योजने अंतर्गत राज्यातील अंगणवाडी केंद्रांमध्ये पाळणा (Anganwadi Cum Creche) सुरू करण्यास मान्यता देण्याबाबत.', number: '202410111111218030', date: '13-10-2024', size: 367, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410111111218030.pdf' },
    { id: 5, department: 'महिला व बाल विकास विभाग', title: 'सन 2024-25 या वित्तीय वर्षाकरिता महाराष्ट्र राज्य समाजकल्याण बोर्डास निवृत्तीवेतन व वेतनेतर बाबींसाठी निधी वितरीत करणेबाबत.', number: '202410111248067730', date: '11-10-2024', size: 269, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410111248067730.pdf' },
    { id: 6, department: 'महिला व बाल विकास विभाग', title: 'दि चिल्ड्रेन्स एड सोसायटीच्या आगारवाडी, मानखुर्द सी टी एस क्र. 121 येथील भूखंडावर महिला व बाल विकास भवन ही इमारत बांधकामासाठी प्रशासकीय मान्यता देणेबाबत.', number: '202410101753498130', date: '11-10-2024', size: 265, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410101753498130.pdf' },
    { id: 7, department: 'महिला व बाल विकास विभाग', title: 'बालकांची काळजी व संरक्षण घेणाऱ्या स्वयंसेवी संस्थांचे सन 2010-11 ते 2014-15 या कालावधीतील अनुदान वितरीत करणेबाबत', number: '202410111913173230', date: '11-10-2024', size: 654, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410111913173230......pdf' },
    { id: 8, department: 'महिला व बाल विकास विभाग', title: 'राज्यातील गरजू महिलांना रोजगारासाठी पिंक (गुलाबी) ई-रिक्षा उपलब्ध करून देण्यास मान्यता देण्याबाबत.', number: '202410111658017230', date: '11-10-2024', size: 250, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410111658017230.pdf' },
    { id: 9, department: 'महिला व बाल विकास विभाग', title: 'पोषण अभियान कार्यक्रमांतर्गत अंगणवाडी केंद्रांकरिता वृध्दी संनियंत्रण साधने (Growth Monitoring Devices) खरेदी करण्यास मान्यता देणेबाबत.', number: '202410111549275830', date: '11-10-2024', size: 174, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410111549275830.pdf' },
    { id: 10, department: 'महिला व बाल विकास विभाग', title: 'प्रधानमंत्री जनजाती आदिवासी न्याय महाअभियान (PM JANMAN) अंतर्गत राज्यात नवीन अंगणवाडी केंद्र सुरू मान्यता देण्याबाबत.', number: '202410111549208430', date: '11-10-2024', size: 293, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410111549208430.pdf' },


    
    { id: 1, department: 'सार्वजनिक आरोग्य विभाग', title: 'सन 2024-25 करीता महाराष्ट्र आपत्कालीन वैद्यकीय सेवा योजनांतर्गत (MEMS) कार्यान्वित रुग्णवाहीकांवरील आवर्ती खर्चासाठी निधी मंजूर करण्याबाबत. (सप्टेंबर, 2024 चे 70 टक्के देयक)', number: '202410151113072917', date: '15-10-2024', size: 231, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151113072917.pdf' },

    { id: 2, department: 'सार्वजनिक आरोग्य विभाग', title: 'लातूर जिल्ह्यातील निलंगा मतदार संघातील मौजे, अनसरवाडा, शेडोळ, जवळगा, दत्रणहिप्परगा व हिप्पळगाव (एकूण 5) येथे नवीन प्राथमिक आरोग्य केंद्र मंजूर करण्याबाबत.', number: '202410151132341517', date: '15-10-2024', size: 138, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151132341517.pdf' },

    { id: 3, department: 'सार्वजनिक आरोग्य विभाग', title: 'उपजिल्हा रुग्णालय, हिमायतनगर, जि. नांदेड वेथील निवासस्थान बांधकामाच्या अंदाजपत्रकास प्रशासकीय मान्यता देणेवावत.', number: '202410141459559417', date: '15-10-2024', size: 1417, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141459559417.pdf' },

    { id: 4, department: 'सार्वजनिक आरोग्य विभाग', title: 'ग्रामीण रुग्णालय अजिंठा, जि.छ.संभाजीनगर येथील 30 खाटांवरुन 50 बाठांमध्ये श्रेणीवर्डीत उपजिल्हा रुग्णालय इमारत बांधकामाचे अंदाजपत्रकास प्रशासकीय मान्यता देण्याबाबत.', number: '202410141459317817', date: '15-10-2024', size: 990, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141459317817.pdf' },

    { id: 5, department: 'सार्वजनिक आरोग्य विभाग', title: 'जिल्हा रुग्णालय, बीड वेथील विविध दुरुस्ती बांधकामांच्या अंदाजपत्रकासः प्रशासकीय मान्यता देणेबाबत.', number: '202410151132263817', date: '15-10-2024', size: 1982, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151132263817.pdf' },

    { id: 6, department: 'सार्वजनिक आरोग्य विभाग', title: 'मौजे जोगेश्वरी, ता. गंगापूर, जि.छ. संभाजीनगर येथे प्राथमिक आरोग्य केंद्र मंजूर करण्याबाबत.', number: '202410141459369117', date: '15-10-2024', size: 313, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141459369117.pdf' },

    { id: 7, department: 'सार्वजनिक आरोग्य विभाग', title: 'महाबळेश्वर तालुक्यातील ग्रामीण रुग्णालय, महाबळेश्वर, जि. सातारा मे. बेल-एअर हॉस्पिटल या संस्थेस सन 2023-24 या कालावधीमधील उर्वरित सहाय्यक अनुदानाची रक्कम अदा करण्याबाबत.', number: '202410151022362617', date: '15-10-2024', size: 389, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151022362617.pdf' },

    { id: 8, department: 'सार्वजनिक आरोग्य विभाग', title: 'आरोग्य सेवा आयुक्तालयातील अतिरिक्त अभियान संचालक, राष्ट्रीय आरोग्य अभियान, मुंबई व उपसंचालक, आरोग्य सेवा, (प्रा.आ. के./ उपकेंद्र/ दवाखाने) तसेच उपसंचालक, आरोग्य सेवा, (मौखिक आरोग्य कार्यक्रम दंत) ही 03 पदे पुनरुजीवित करणेबाबत.', number: '202410151022440617', date: '15-10-2024', size: 316, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151022440617.pdf' },

    { id: 9, department: 'सार्वजनिक आरोग्य विभाग', title: 'मौजे बीवी दारफळ ता. उत्तर सोलापूर जि. सोलापूर येथे प्राथमिक आरोग्य केंद्र स्थापन करण्याबाबत.', number: '202410151022296017', date: '15-10-2024', size: 299, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151022296017.pdf' },

    { id: 10, department: 'सार्वजनिक आरोग्य विभाग', title: 'ननाशी, ता. दिंडोरी जि. नाशिक येथील प्राथमिक आरोग्य केंद्राचे ३० खाटांच्या ग्रामीण रुग्णालयामध्ये श्रेणीवर्धन करण्याबाबत.', number: '202410151112462817', date: '15-10-2024', size: 169, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410151112462817.pdf' },
    { id: 11, department: 'अल्पसंख्याक विकास विभाग', title: 'िावमाक अल्पसंख्याक विद्याथी बहुल शासनमान्य खाजगी अनुदावनत विना अनुदावनत/कायम विना अनुदावनत शाळा, कवनष्ठ महाविद्यालये, औद्योवगक प्रवशक्षण संसथा, नगरपावलका/नगर पररिद शाळा ि अपंग शाळांमध्ये पायाभूत सोयी सुवििा पुरविण्यासाठी अनुदान योजनेतगात अनुदान वितरण (सन 2023-24) वज. बुलडाणा.', number: '202407261455175614', date: '26-07-2024', size: 
        147, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202407261455175614.pdf' }, 
            { id: 12, department: 'अल्पसंख्याक विकास विभाग', title: 'मौलाना आझाद अल्पसंख्यांक आवथाक विकास महामंडळ मयाावदत, मुंबईच्या आसथापनेिरील कं त्राटी स्वरुपात कायारत असलेल्या 24 कमाचाऱ्यांच्या सेिा वनयवमत करण्याबाबत.', number: '202407251800039614', date: '25-07-2024', size: 188, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202407251800039614.pdf' }, 
            { id: 13, department: 'अल्पसंख्याक विकास विभाग', title: 'वत्र-सदस्यीय महाराष्ट्र राज्य िक्फ न्यायाविकरणाकररता सुिाररत आसथापना मंजूर करणेबाबत.', number: '202407111525540914', date: '11-072024', size: 155, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202407111525540914.pdf' }, 
            { id: 14, department: 'अल्पसंख्याक विकास विभाग', title: 'महाराष्ट्र राज्य उदूा सावहत्य अकादमी, मुंबई या कायाालयास सन 2024-25 या आवथाक ििाासाठी अवनिाया खचाासाठी अनुदान वितरीत करणेबाबत.', number: 
        '202407101340155214', date: '10-07-2024', size: 317, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202407101340155214.pdf' }, 
            { id: 15, department: 'अल्पसंख्याक विकास विभाग', title: 'महाराष्ट्र राज्य उदूा सावहत्य अकादमी, मुंबई या कायाालयास सन 2024-25 या आवथाक ििाासाठी कायाक्रमांतगात अनुदान वितरीत करणेबाबत.', number: 
        '202407091706123014', date: '09-07-2024', size: 749, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202407091706123014.pdf' }, 
            { id: 16, department: 'अल्पसंख्याक विकास विभाग', title: 'उदूा शाळा ि महाविद्यालयांसाठी चांगले ि सुसंस्कृ त वशक्षक उपलब्ध करुन देण्यासाठी अनुदान योजना.', number: '202407101337505114', date: '10-07-2024', size: 188, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202407101337505114.pdf' }, 
            { id: 17, department: 'अल्पसंख्याक विकास विभाग', title: 'महाविद्यालयीन ि व्यिसाय वशक्षण ि प्रवशक्षणाच्या विद्यार्थ्ाांना वशष्यिृत्ती योजना.', number: '202407091701290214', date: '09-07-2024', size: 214, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202407091701290214.pdf' }, 
            { id: 18, department: 'अल्पसंख्याक विकास विभाग', title: 'उदूा माध्यमातील प्राथवमक ि माध्यवमक शाळांना भौवतक ि पायाभूत सुवििा पुरविण्यासाठी अनुदान योजना.', number: '202407041736218014', date: '04-072024', size: 212, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202407041736218014.pdf' }, 
            { id: 19, department: 'अल्पसंख्याक विकास विभाग', title: 'मौला आझाद अल्पसंख्यांक आवथाक विकास महामंडळ मार्ा त वशष्यिृत्ती योजना.', number: '202407041744518314', date: '04-07-2024', size: 317, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202407041744518314.pdf' }, 
            { id: 20, department: 'अल्पसंख्याक विकास विभाग', title: 'मौला आझाद अल्पसंख्यांक आवथाक विकास महामंडळाच्या ितीने अल्पसंख्यांक विद्यार्थ्ाांना व्यािसावयक प्रवशक्षणासाठी अनुदान.', number: 
        '202406271216225014', date: '27-06-2024', size: 256, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202406271216225014.pdf' }, 
        
        
            { id: 21, department: 'अल्पसंख्याक विकास विभाग', title: 'राज्यातील अल्पसंख्याक समुदायातील उच्च वशक्षण घेणाऱ्या विद्यार्थ्ाांच्या वशष्यिृत्तीबाबतची सुिाररत वशष्यिृत्ती योजना.', number: '202405141257043414', date: '1405-2024', size: 138, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202405141257043414.pdf' }, 
            { id: 22, department: 'अल्पसंख्याक विकास विभाग', title: 'राज्यातील अल्पसंख्याक समुदायातील विद्यार्थ्ाांकरीता परदेशात पदव्युत्तर पदिी ि पी.एच.डी. अभ्यासक्रमासाठी वशष्यिृत्ती योजनेकरीता निीन लेखाशीिा उघडण्यास मंजूरी देण्याबाबत.', number: '202405141301085614', date: '14-05-2024', size: 605, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202405141301085614.pdf' }, 
            { id: 23, department: 'अल्पसंख्याक विकास विभाग', title: 'अल्पसंख्याक आयुिालय ि वजल्हास्तरािर अल्पसंख्याक कक्षासाठी लेखाशीिा उघडणेबाबत.', number: '202405131534210414', date: '13-05-2024', size: 
        559, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202405131534210414.pdf' }, 
            { id: 24, department: 'अल्पसंख्याक विकास विभाग', title: 'सन 2024-25 या आवथाक ििाासाठी महाराष्ट्र राज्य हज सवमतीस वनिी वितररत करणेबाबत.', number: '202405071410380914', date: '07-05-2024', size: 302, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202405071410380914.pdf' }, 
            { id: 25, department: 'अल्पसंख्याक विकास विभाग', title: 'उच्च व्यािसावयक ि इयत्ता बारािीनंतर सिा अभ्यासक्रमांमध्ये वशक्षण घेणाऱ्या राज्यातील अल्पसंख्याक विद्यार्थ्ाांना वशष्यिृत्ती योजनेंतगात वशष्यिृत्तीचं े िाटप करण्यासाठी वनिी वितररत करणेबाबत.', number: '202405071648487814', date: '07-05-2024', size: 328, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202405071648487814.pdf' }, 
            { id: 26, department: 'अल्पसंख्याक विकास विभाग', title: 'महाराष्ट्र राज्य अल्पसंख्याक आयोगास िेतनेत्तर बाबीकररता सन 2024-25 या आवथाक ििाातील माहे एवप्रल, 2024 ते जून, 2024 या तीन मवहन्यांकररता वनिी वितरीत करणेबाबत.', number: '202405061528520914', date: '06-05-2024', size: 146, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202405061528520914.pdf' }, 
            { id: 27, department: 'अल्पसंख्याक विकास विभाग', title: 'विद्यमान शासकीय तंत्रवनके तनांमध्ये अल्पसंख्याक विद्यार्थ्ाांसाठी दुसरी पाळी सुरू करणे. सन 2024-25 कररता वनिी वितरण.', number: '202405061536186814', date: '06-05-2024', size: 182, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202405061536186814.pdf' }, 
            { id: 28, department: 'अल्पसंख्याक विकास विभाग', title: 'महाराष्ट्र राज्य अल्पसंख्याक आयोगास िेतन ि िेतन बाबीकररता सन 2024-25 या आवथाक ििाात माहे एवप्रल, 2024 ते जुन, 2024 कररता अनुदान वितरीत करणेबाबत.', number: '202404251313346914', date: '25-04-2024', size: 318, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202404251313346914.pdf' }, 
            { id: 29, department: 'अल्पसंख्याक विकास विभाग', title: 'राज्यातील अल्पसंख्याक बहुल भागातील विद्यमान औद्योवगक प्रवशक्षण संसथेत दुसरी वतसरी पाळी सुरू करणे... सन २०२४-२५ कररता वनिी िाटप.', number: 
        '202404241322149614', date: '24-04-2024', size: 181, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202404241322149614.pdf' }, 
            { id: 30, department: 'अल्पसंख्याक विकास विभाग', title: 'विद्यमान शासकीय तंत्रवनके तनांमध्ये अल्पसंख्याक विद्यार्थ्ाांसाठी दुसरी पाळी सुरू करणे, सन 2024-25 कररता वनिी वितरण.', number: '202404101455460814', date: '10-04-2024', size: 180, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202404101455460814.pdf' }, 
            { id: 31, department: 'अल्पसंख्याक विकास विभाग', title: 'महाराष्ट्र राज्य अल्पसंख्याक आयोगास िेतन ि िेतन बाबीकररता सन 2023-24 या आवथाक ििाात माहे जानेिारी, 2024 ते र्े ब्रुिारी, 2024 या कालाििीकरीता अनुदान वितरीत करणेबाबत.', number: '202403261223425414', date: '22-03-2024', size: 153, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403261223425414.pdf' }, 
            { id: 32, department: 'अल्पसंख्याक विकास विभाग', title: 'मराठी भािा र्ौन्डेशन योजना तसेच स्पिाा पररक्षा योजनेअंतगात सन 2023-24 या आवथाक ििाात उपलब्ध अनुदान वितररत करण्याबाबत.', number: 
        '202403261227104514', date: '22-03-2024', size: 149, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403261227104514.pdf' }, 
            { id: 33, department: 'अल्पसंख्याक विकास विभाग', title: 'महाराष्ट्र राज्य अल्पसंख्याक आयोगास संशोिन, प्रवशक्षण ि योजनांना प्रवसद्धी या योजनेकरीता सन 2023-24 या आवथाक ििााकरीता वनिी वितरीत करणेबाबत.', number: '202403261230546414', date: '22-03-2024', size: 153, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403261230546414.pdf' }, 
            { id: 34, department: 'अल्पसंख्याक विकास विभाग', title: 'महाराष्ट्र राज्य अल्पसंख्याक आयोगास मदत िावहनी (हेल्पलाईन) या योजनेकरीता सन 2023-24 या आवथाक ििाातील उपलब्ध वनिी वितरीत करणेबाबत.', number: 
        '202403261238552814', date: '22-03-2024', size: 152, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403261238552814.pdf' }, 
            { id: 35, department: 'अल्पसंख्याक विकास विभाग', title: 'सन 2023-2024 या आवथाक ििाातील अथासंकल्पीय तरतूदीचे पुनविावनयोजन मागणी क्रमांक झेड ई-01 प्रिान लेखावशिा 2053 1258, सवचिालय, सिासािारण सेिा (अवनिाया)', number: '202403281804149314', date: '22-03-2024', size: 625, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403281804149314.pdf' }, 
            { id: 36, department: 'अल्पसंख्याक विकास विभाग', title: 'उच्च व्यािसावयक ि इयत्ता बारािीनंतर सिा अभ्यासक्रमांमध्ये वशक्षण घेणाऱ्या राज्यातील अल्पसंख्याक विद्यार्थ्ाांना वशष्यिृत्ती योजनेंतगात वशष्यिृत्तीचं े िाटप करण्यासाठी वनिी वितररत करणेबाबत.', number: '202403201635585314', date: '20-03-2024', size: 160, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403201635585314.pdf' }, 
            { id: 37, department: 'अल्पसंख्याक विकास विभाग', title: 'राज्यातील अल्पसंख्याक विद्यार्थ्ाांसाठी वशष्यिृत्ती योजना - सन 2024-25 या आवथाक ििाासाठी वनिी आिंटन.', number: '202403191739347114', date: '19-032024', size: 171, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403191739347114.pdf' }, 
            { id: 38, department: 'अल्पसंख्याक विकास विभाग', title: 'राज्यातील अल्पसंख्याक विद्यार्थ्ाांच्या मागणीनुसार वशष्यिृत्ती योजना.', number: '202403151740430214', date: '15-03-2024', size: 156, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403151740430214.pdf' }, 
            { id: 39, department: 'अल्पसंख्याक विकास विभाग', title: 'राज्यातील अल्पसंख्याक विद्यार्थ्ाांच्या मागणीनुसार वशष्यिृत्ती योजना.', number: '202403151740430214', date: '15-03-2024', size: 156, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403151740430214.pdf' }, 
            { id: 40, department: 'अल्पसंख्याक विकास विभाग', title: 'राज्यातील अल्पसंख्याक विद्यार्थ्ाांसाठी वशष्यिृत्ती योजना.', number: '202403151112072514', date: '15-03-2024', size: 162, file: 
        'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403151112072514.pdf' },
          
         
            { id: 41, department: "अल्पसंख्याक विकास विभाग", title: "िावमाक अल्पसंख्याक विद्याथी बहुल शासनमान्य खाजगी अनुदावनत विना अनुदावनत/ कायम विना अनुदावनत शाळा, कवनष्ठ महाविद्यालये, औद्योवगक प्रवशक्षण संसथा, नगरपावलका/नगरपररिद शाळा ि अपंग शाळांमध्ये पायाभूत सोयी सुवििा पुरविण्यासाठी अनुदान योजनेंतगात अनुदान वितरण (सन 2023-24)", date: "05-03-2024", number: "202403051822072114", size: 
        171, file: 
        "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403051822072114.pdf" }, 
            { id: 42, department: "अल्पसंख्याक विकास विभाग", title: "िावमाक अल्पसंख्याक विद्याथी बहुल शासनमान्य खाजगी अनुदावनत/ विना अनुदावनत/ कायम विना अनुदावनत शाळा, कवनष्ठ महाविद्यालये, औद्योवगक प्रवशक्षण संसथा, नगरपावलका/नगरपररिद शाळा ि अपंग शाळांमध्ये पायाभूत सोयी सुवििा पुरविण्यासाठी अनुदान योजनेंतगात अनुदान वितरण (सन 2023-24)", date: "05-03-2024", number: "202403051822120814", size: 
        172, file: 
        "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403051822120814.pdf" }, 
            { id: 43, department: "अल्पसंख्याक विकास विभाग", title: "िावमाक अल्पसंख्याक विद्याथी बहुल शासनमान्य खाजगी अनुदावनत / विना अनुदावनत/ कायम विना अनुदावनत शाळा, कवनष्ठ महाविद्यालये, औद्योवगक प्रवशक्षण संसथा, नगरपावलका/नगरपररिद शाळा ि अपंग शाळांमध्ये पायाभूत सोयी सुवििा पुरविण्यासाठी अनुदान योजनेंतगात अनुदान वितरण (सन 2023-24)", date: "05-03-2024", number: "202403051822178414", size: 
        170, file: 
        "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403051822178414.pdf" }, 
            { id: 44, department: "अल्पसंख्याक विकास विभाग", title: "िावमाक अल्पसंख्याक विद्याथी बहुल शासनमान्य खाजगी अनुदावनत/ विना अनुदावनत/ कायम विना अनुदावनत शाळा, कवनष्ठ महाविद्यालये, औद्योवगक प्रवशक्षण संसथा, नगरपावलका नगरपररिद शाळा ि अपंग शाळांमध्ये पायाभूत सोयी सुवििा पुरविण्यासाठी अनुदान योजनेंतगात अनुदान वितरण (सन 2023-24)", date: "05-03-2024", number: "202403051822229614", size: 
        171, file: 
        "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403051822229614.pdf" }, 
            { id: 45, department: "अल्पसंख्याक विकास विभाग", title: "िावमाक अल्पसंख्याक विद्याथी बहुल शासनमान्य खाजगी अनुदावनत/ विना अनुदावनत/ कायम विना अनुदावनत शाळा, कवनष्ठ महाविद्यालये, औद्योवगक प्रवशक्षण संसथा, नगरपावलका/नगरपररिद शाळा ि अपंग शाळांमध्ये पायाभूत सोयी सुवििा पुरविण्यासाठी अनुदान योजनेंतगात अनुदान वितरण (सन 2023-24)", date: "05-03-2024", number: "202403051822279614", size: 
        796, file: 
        "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403051822279614.pdf" }, 
            { id: 46, department: "अल्पसंख्याक विकास विभाग", title: "िावमाक अल्पसंख्याक विद्याथी बहुल शासनमान्य खाजगी अनुदावनत/ विना अनुदावनत/ कायम विना अनुदावनत शाळा, कवनष्ठ महाविद्यालये, औद्योवगक प्रवशक्षण संसथा, नगरपावलका/नगरपररिद शाळा ि अपंग शाळांमध्ये पायाभूत सोयी सुवििा पुरविण्यासाठी अनुदान योजनेंतगात अनुदान वितरण (सन 2023-24)", date: "05-03-2024", number: "202403051822329114", size: 
        175, file: 
        "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403051822329114.pdf" }, 
            { id: 47, department: "अल्पसंख्याक विकास विभाग", title: "िावमाक अल्पसंख्याक विद्याथी बहुल शासनमान्य खाजगी अनुदावनत/ विना अनुदावनत/ कायम विना अनुदावनत शाळा, कवनष्ठ महाविद्यालये, औद्योवगक प्रवशक्षण संसथा, नगरपावलका/नगरपररिद शाळा ि अपंग शाळांमध्ये पायाभूत सोयी सुवििा पुरविण्यासाठी अनुदान योजनेंतगात अनुदान वितरण (सन 2023-24)", date: "05-03-2024", number: "202403051822382014", size: 
        171, file: 
        "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403051822382014.pdf" }, 
            { id: 48, department: "अल्पसंख्याक विकास विभाग", title: "िावमाक अल्पसंख्याक विद्याथी बहुल शासनमान्य खाजगी अनुदावनत/ विना अनुदावनत/ कायम विना अनुदावनत शाळा, कवनष्ठ महाविद्यालये, औद्योवगक प्रवशक्षण संसथा, नगरपावलका / नगरपररिद शाळा ि अपंग शाळांमध्ये पायाभूत सोयी सुवििा पुरविण्यासाठी अनुदान योजनेंतगात अनुदान वितरण (सन 2023-24)", date: "05-03-2024", number: "202403051822431914", size: 
        171, file: 
        "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403051822431914.pdf" }, 
            { id: 49, department: "अल्पसंख्याक विकास विभाग", title: "िावमाक अल्पसंख्याक विद्याथी बहुल शासनमान्य खाजगी अनुदावनत/ विना अनुदावनत/ कायम विना अनुदावनत शाळा, कवनष्ठ महाविद्यालये, औद्योवगक प्रवशक्षण संसथा, नगरपावलका नगरपररिद शाळा ि अपंग शाळांमध्ये पायाभूत सोयी सुवििा पुरविण्यासाठी अनुदान योजनेंतगात अनुदान वितरण (सन 2023-24)", date: "05-03-2024", number: "202403051822479514", size: 
        171, file: 
        "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403051822479514.pdf" }, 
            { id: 50, department: "अल्पसंख्याक विकास विभाग", title: "िावमाक अल्पसंख्याक विद्याथी बहुल शासनमान्य खाजगी अनुदावनत/ विना अनुदावनत / कायम विना अनुदावनत शाळा, कवनष्ठ महाविद्यालये, औद्योवगक प्रवशक्षण संसथा, नगरपावलका नगरपररिद शाळा ि अपंग शाळांमध्ये पायाभूत सोयी सुवििा पुरविण्यासाठी अनुदान योजनेंतगात अनुदान वितरण (सन 2023-24)", date: "05-03-2024", number: "202403051822591014", size: 
        182, file: 
        "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202403051822591014.pdf" },

    { id: 11, department: 'सार्वजनिक आरोग्य विभाग', title: 'मौजे चिचाळ, ता. पवनी जि भंडारा मेने नवीन प्राथमिक आरोग्य केंद्र मंजूर करण्याबाबत.', number: '202410101508541117', date: '14-10-2024', size: 225, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410101508541117.pdf' },

    { id: 12, department: 'सार्वजनिक आरोग्य विभाग', title: 'मौजे लिरी/मिन्सि, ता. पवनी जि. भंडारा येथे नवीन प्राथमिक आरोग्य केंद्र मंजूर करण्याबाबत.', number: '202410101510248017', date: '14-10-2024', size: 224, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410101510248017.pdf' },

    { id: 13, department: 'सार्वजनिक आरोग्य विभाग', title: 'मौजे झोबुर्णा, ता. जि. भंडारा येथे नवीन प्राथमिक आरोग्य केंद्र मंजूर करण्याबाबत.', number: '202410101510496917', date: '14-10-2024', size: 224, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410101510496917.pdf' },

    { id: 14, department: 'सार्वजनिक आरोग्य विभाग', title: 'ओटगुल, ता. कोरची जि. गडचिरोली वेचील प्राथमिक आरोग्य केंद्राचे ३० खाटांच्या ग्रामीण रुग्णालयामध्ये श्रेणीवर्धन करण्याबाबत.', number: '202410101511081017', date: '14-10-2024', size: 159, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410101511081017.pdf' },

    { id: 15, department: 'सार्वजनिक आरोग्य विभाग', title: 'सन २०२4-२० या आर्थिक वर्षात सहसंचालक आरोग्य सेवा, रुग्णालये (राज्यस्तर) मुंबई यांचे अधिनस्त असलेल्या जिल्हा / विभागीय संदर्भ सेवा/ श्री / सामान्य/ उपजिल्हा ग्रामीणा कुटीर ट्रामा व इतर रुग्णालयांसाठी रुग्णालयीन कापड-चोपड (पेशंट ड्रेस व सर्जन ड्रेस) खरेदीकरिता लेखाशिर्ष २२१००१४६, २२१००४१३ व २२१००२२६ अंतर्गत २१-पुरवठा व सामग्री या उविष्टाखाली रु. 17,02,५९,०००/- इतक्या रकमेस प्रशासकीय मान्यता देण्याबाबत.', number: '202410141011014017', date: '14-10-2024', size: 258, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141011014017.pdf' },

    { id: 16, department: 'सार्वजनिक आरोग्य विभाग', title: 'राज्यातील मोठ्या शासकीय रुग्णालयांमध्ये रुग्णांच्या नातेवाईकांकरीता अद्ययावत सुलभ शौचालय, ज्ञानगृह व निवासाची व्यवस्था करण्याबाबत.', number: '202410141029127817', date: '14-10-2024', size: 724, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141029127817.pdf.pdf' },

    { id: 17, department: 'सार्वजनिक आरोग्य विभाग', title: 'सार्वजनिक आरोग्य विभागांतर्गत असलेल्या कार्यक्रम प्रमुखांच्या अधिकारांची विभागणी करणेबाबत.', number: '202410141029067917', date: '14-10-2024', size: 169, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141029067917.pdf' },

    { id: 18, department: 'सार्वजनिक आरोग्य विभाग', title: 'राज्यातील जालना, रजागिरी, बारामती व धाराशीव येथील रुग्णालयामध्ये Turn Key Basis वर रेडिएशन ऑनकॉलॉजी युनिट तसेच अमरावती व नाशिक येथील विभागीय संदर्भ सेडा रुग्णालयामध्ये रेडियोथेरेपी आणि हेकेअर किमोथेरेपी स्थापन करण्यास सुधारीत प्रशासकीय मान्यता देण्याबाबत.', number: '202410141459269017', date: '14-10-2024', size: 679, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141459269017.pdf' },

    { id: 19, department: 'सार्वजनिक आरोग्य विभाग', title: 'तिन्ही स्थानिक स्वराज्य संस्थांना संस्थांचे वतीने मान्यता देण्याबाबत.', number: '202410141459289117', date: '14-10-2024', size: 196, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141754209017.pdf' },

    { id: 20, department: 'सार्वजनिक आरोग्य विभाग', title: 'मौजे निटुर, तालुका मन्ना जि. लातूर येथे नवीन ग्रामीण रुग्णालय स्थापणास मान्यता देण्याबाबत.', number: '202410141459379217', date: '14-10-2024', size: 315, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410141754137717.pdf' },

    { id: 21, department: 'सार्वजनिक आरोग्य विभाग', title: '30 खाटांचे ग्रामीण रुग्णालय, वरवंड, जि. पुणे येथील रुग्णालय इमारत व अधिकारी कर्मचारी निवासस्थान बांधकामाचे अंदाजपत्रक व आराखड्यास प्रशासकीय मान्यता देण्याबाबत', number: '202410072042193217', date: '08-10-2024', size: 1117, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410072042193217.pdf' },

    { id: 22, department: 'सार्वजनिक आरोग्य विभाग', title: 'राजूर, ता. अकोले जि. अहमदनगर येथील ३० खाटा क्षमतेच्या ग्रामीण रुग्णालयाचे १०० खाठांच्या उपजिल्हा रुग्णालयामध्ये श्रेणीवर्धन करण्यावाजत', number: '202410081221163317', date: '08-10-2024', size: 158, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081221163317.pdf' },

    { id: 23, department: 'सार्वजनिक आरोग्य विभाग', title: '५० खाठांचे उपजिल्हा रुग्णालय, दोंडाईचा ता. शिंदखेडा नि. धुळे येथे २० खाटांचे ड्रामा केअर युनिट स्थापन करण्याजावत', number: '202410081221090317', date: '08-10-2024', size: 223, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081221090317.pdf' },

    { id: 24, department: 'सार्वजनिक आरोग्य विभाग', title: 'महाराष्ट्र वैद्यकीय व आरोग्य सेवा या संवर्गातील वैद्यकीय अधिकारी गट-अ यांचा परिविक्षाधीन कालावधी समाप्त करण्याबाबत', number: '202410081303089917', date: '08-10-2024', size: 293, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081303089917.pdf' },

    { id: 25, department: 'सार्वजनिक आरोग्य विभाग', title: 'महाराष्ट्र वैद्यकीय व आरोग्य सेवा या संवर्गातील वैद्यकीय अधिकारी गट-अ यांचा परिविक्षाधीन कालावधी समाप्त करण्याबाबत', number: '202410081303040717', date: '08-10-2024', size: 271, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081303040717.pdf' },

    { id: 26, department: 'सार्वजनिक आरोग्य विभाग', title: 'शुध्दीपत्रक. महाराष्ट्र वैद्यकीय व आरोग्य सेवा या संवर्गातील वैद्यकीय अधिकारी गट-अ यांचा परिविक्षाधीन कालावधी समाप्त करण्याबाबत. डॉ. अश्विनी गेडाम, वैद्यकीय अधिकारी', number: '202410081302453917', date: '08-10-2024', size: 135, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081302453917.pdf' },

    { id: 27, department: 'सार्वजनिक आरोग्य विभाग', title: 'शुध्दीपत्रक. महाराष्ट्र वैद्यकीय व आरोग्य सेवा या संवर्गातील वैडद्यकीय अधिकारी गट-अ यांचा परिविक्षाधीन कालावधी समाप्त करण्याबाबत. डॉ. अक्षय बेंगाळ, वैद्यकीय अधिकारी', number: '202410081302587417', date: '08-10-2024', size: 135, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081302587417.pdf' },

    { id: 28, department: 'सार्वजनिक आरोग्य विभाग', title: 'शुध्दीपत्रक. महाराष्ट्र वैद्यकीय व आरोग्य सेवा या संवर्गातील वैद्यकीय अधिकारी गट-अ यांचा परिविक्षाधीन कालावधी समाप्त करण्याबाबत डॉ. वैजनाथ सुर्यवंशी, वैद्यकीय अधिकारी', number: '202410081302511117', date: '08-10-2024', size: 135, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081302511117.pdf' },

    { id: 29, department: 'सार्वजनिक आरोग्य विभाग', title: 'राज्यभरातील 34 जिल्ह्यांमधील प्राथमिक आरोग्य केंद्रात बाह्ययंत्रणेद्वारे (आऊटसोर्सिंग) सुरक्षा रक्षक सेवा घेण्यास मान्यता मिळणेबाबत.', number: '202410081720195217', date: '08-10-2024', size: 135, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081720195217.pdf' },

    { id: 30, department: 'सार्वजनिक आरोग्य विभाग', title: 'मौजे खंडाळी, ता. अहमदपूर, जि. लातूर येथे प्राथमिक आरोग्य केंद्र मंजूर करण्याबाबत', number: '202410081719439817', date: '08-10-2024', size: 355, file: 'https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410081719439817.pdf' },

    {
      id: 31,
      department: "सार्वजनिक आरोग्य विभाग",
      title: "न्हाचरा, ता. शिरुर, जि. पुणे येथील 30 खाटांच्या ग्रामीण रुग्णालयाचे 50 खाटांच्या उपजिल्हा रुग्णालयामध्ये श्रेणीवर्धन करण्यास मान्यता देण्याबाबत",
      number: "202410031644272817",
      date: "04-10-2024",
      size: 431,
      file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410031644272817.pdf"
    },
    {
      id: 32,
      department: "सार्वजनिक आरोग्य विभाग",
      title: "देसाईगंज (वडसा), ता. वडसा जि. गडचिरोली येथील ३० खाटांच्या ग्रामीण रुग्णालयाचे १०० खाटांच्या उपजिल्हा रुग्णालयामध्ये श्रेणीवर्धन करण्याबाबत",
      number: "202410041255131417",
      date: "04-10-2024",
      size: 169,
      file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410041255131417.pdf"
    },
    {
      id: 33,
      department: "सार्वजनिक आरोग्य विभाग",
      title: "मोलगी, ता. अक्कलकुवा जि. नंदुरबार येथील ३० खाटांच्या ग्रामीण रुग्णालयाचे ५० खाटांच्या उपजिल्हा रुग्णालयामध्ये श्रेणीवर्धन करण्याबाबत",
      number: "202410041255071317",
      date: "04-10-2024",
      size: 169,
      file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410041255071317.pdf"
    },
    {
      id: 34,
      department: "सार्वजनिक आरोग्य विभाग",
      title: "दोंडाईचा, ता. शिंदखेडा जि. धुळे येथील ५० खाटांच्या उपजिल्हा रुग्णालयाचे १०० खाटांच्या उपजिल्हा रुग्णालयामध्ये श्रेणीवर्धन करण्याबाबत",
      number: "202410041254508217",
      date: "04-10-2024",
      size: 170,
      file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410041254508217.pdf"
    },
    {
      id: 35,
      department: "सार्वजनिक आरोग्य विभाग",
      title: "शेंडी, ता. अकोले जि. अह‌मदनगर येथील प्राथमिक आरोग्य केंद्राचे ३० खाटांच्या ग्रामीण रुग्णालयामध्ये श्रेणीवर्धन करण्याबाबत",
      number: "202410041255012717",
      date: "04-10-2024",
      size: 168,
      file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410041255012717.pdf"
    },
    {
      id: 36,
      department: "सार्वजनिक आरोग्य विभाग",
      title: "सन 2024-25 करीता महाराष्ट्र आपत्कालीन वैद्यकीय सेवा योजनांतर्गत (MEMS) कार्यान्वित रुग्णवाहीकांवरील आवर्ती वर्चासाठी निधी मंजूर करण्याबाबत. (ऑगस्ट, 2024 के 70 टक्के देयक)",
      number: "202409301101534617",
      date: "03-10-2024",
      size: 231,
      file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202409301101534617.pdf"
    },
    {
      id: 37,
      department: "सार्वजनिक आरोग्य विभाग",
      title: "सिगारेठ आणि इतर तंबाखू उत्पादने (जाहिरातीस प्रतिबंध आणि व्यापार व वाणिज्य व्यवहार आणि उत्पादन, पुरवठा व वितरण याचे विनियमन) कायदा, 2003 आणि FCTC Article 5.3 चा आढावा, प्रभावी अंमलबजावणी व सनियंत्रण करिता स्थापित राज्यस्तरीय समन्वय समितीच्या कार्यकक्षेचा विस्तार आणि जिल्हास्तरीय समन्वय समिती संरचना व कार्यकक्षेचा विस्तार करणेबाबत",
      number: "202410031134519617",
      date: "03-10-2024",
      size: 370,
      file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410031134519617.pdf"
    },
    {
      id: 38,
      department: "सार्वजनिक आरोग्य विभाग",
      title: "प्लेग नियंत्रण पथकातील 3 अस्थायीपदे पुढे चालू ठेवण्याबाबत",
      number: "202410031134441917",
      date: "03-10-2024",
      size: 233,
      file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410031134441917.pdf"
    },
    {
      id: 39,
      department: "सार्वजनिक आरोग्य विभाग",
      title: "राज्यातील मानसिक आरोग्याशी संबंधित आरोग्य संस्थामधील एकूण 324 अस्थायी पदे पुढे चालू ठेवण्याबाबत",
      number: "202410031644008817",
      date: "03-10-2024",
      size: 482,
      file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410031644008817.pdf"
    },
    {
      id: 40,
      department: "सार्वजनिक आरोग्य विभाग",
      title: "उपसंचालक आरोग्य सेवा मंडळ, पुणे यांच्या अधिनस्त पुणे, सोलापूर व सातारा जिल्ह्यातील आरोग्य संस्थांमधील अस्थायी पदांना मुदतवाढ देण्याबाबत",
      number: "202410031643516317",
      date: "03-10-2024",
      size: 575,
      file: "https://gr.maharashtra.gov.in/Site/Upload/Government%20Resolutions/Marathi/202410031643516317.pdf"
    }
  ];






// Function to display data in the table
function displayTable(data) {
    const tbody = document.querySelector('#data-table tbody');
    tbody.innerHTML = '';

    data.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row.id}</td>
            <td>${row.department}</td>
            <td>${row.title}</td>
            <td>${row.number}</td>
            <td>${row.date}</td>
            <td>${row.size}</td>
            <td><button class="download-btn"><a href="${row.file}" download><img src="pdf.jpg" alt="PDF"></a></button></td>
        `;
        tbody.appendChild(tr);
    });
}


// Helper function to compare dates
function isDateInRange(rowDate, fromDate, toDate) {
    const date = new Date(rowDate.split('-').reverse().join('-')); // Convert date to YYYY-MM-DD format for comparison
    let isInRange = true;

    if (fromDate) {
        const from = new Date(fromDate);
        isInRange = isInRange && (date >= from);
    }

    if (toDate) {
        const to = new Date(toDate);
        isInRange = isInRange && (date <= to);
    }

    return isInRange;
}



// Search and Filter Functionality
document.getElementById('search-btn').addEventListener('click', function () {
    const department = document.getElementById('department').value.toLowerCase();
    const titleSearch = document.getElementById('title-search').value.toLowerCase();
    const fromDate = document.getElementById('from-date').value;
    const toDate = document.getElementById('to-date').value;

    const filteredData = tableData.filter(row => {
        const departmentMatch = (department === 'all' || row.department.toLowerCase().includes(department));
        const titleMatch = (titleSearch === '' || row.title.toLowerCase().includes(titleSearch));
        const dateMatch = isDateInRange(row.date, fromDate, toDate);

        return departmentMatch && titleMatch && dateMatch;
    });

    displayTable(filteredData);
});

// Reset Button Functionality
document.getElementById('reset-btn').addEventListener('click', function () {
    document.getElementById('department').value = 'all';
    document.getElementById('title-search').value = '';
    document.getElementById('from-date').value = '';
    document.getElementById('to-date').value = '';
    displayTable(tableData);
});

// Initial Table Display
displayTable(tableData);
