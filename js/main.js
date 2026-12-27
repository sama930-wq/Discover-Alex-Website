// Discover Alexandria: language, navigation, theme and page interactions.
const translations = {
"Home":"الرئيسية","Places":"الأماكن","Travel Guide":"دليل الزيارة","Gallery":"معرض الصور","Contact":"تواصل معنا",
"Discover":"اكتشف","Alexandria":"الإسكندرية","WELCOME TO EGYPT'S MEDITERRANEAN CITY":"أهلاً بيك في عروس البحر المتوسط",
"Discover Alexandria":"اكتشف الإسكندرية","Explore the beauty, history, and charm of the Pearl of the Mediterranean.":"اكتشف جمال وتاريخ وسحر عروس البحر المتوسط.",
"Explore the City":"اكتشف المدينة","GET TO KNOW THE CITY":"تعرف على المدينة","About Alexandria":"عن الإسكندرية",
"Alexandria is one of Egypt's most beautiful coastal cities. Located along the Mediterranean Sea, it is famous for its rich history, beautiful beaches, historic landmarks, and unique atmosphere. From ancient monuments to relaxing seaside views, Alexandria offers something special for every visitor.":"الإسكندرية واحدة من أجمل المدن الساحلية في مصر. بتتميز بتاريخها العريق وشواطئها ومعالمها المميزة وأجوائها الخاصة. من الآثار القديمة لإطلالات البحر الهادية، هتلاقي فيها تجربة مختلفة لكل زائر.",
"EXPLORE THE CITY":"اكتشف المدينة","Famous Places":"أشهر الأماكن","Bibliotheca Alexandrina":"مكتبة الإسكندرية",
"A modern cultural landmark inspired by the ancient Library of Alexandria.":"صرح ثقافي حديث مستوحى من مكتبة الإسكندرية القديمة.",
"Qaitbay Citadel":"قلعة قايتباي","A historic fortress overlooking the Mediterranean Sea.":"قلعة تاريخية بتطل على البحر المتوسط.",
"Montaza Gardens":"حدائق المنتزه","A beautiful destination known for its gardens, trees, and sea views.":"مكان جميل مشهور بالحدائق والأشجار وإطلالات البحر.",
"Stanley Bridge":"كوبري ستانلي","One of Alexandria's most recognizable coastal landmarks.":"واحد من أشهر معالم الإسكندرية الساحلية.",
"View All Places":"شوف كل الأماكن","THE MEDITERRANEAN":"البحر المتوسط","Alexandria Corniche":"كورنيش الإسكندرية",
"Enjoy the sea breeze, coastal views, and relaxing atmosphere along the waterfront.":"استمتع بنسيم البحر والمناظر الساحلية والأجواء الهادية على الكورنيش.",
"Open Gallery":"افتح المعرض","PLAN YOUR VISIT":"خطط لزيارتك","Travel Tips":"نصائح للزيارة",
"Best Time to Visit":"أفضل وقت للزيارة","Spring and early autumn often offer pleasant weather for exploring.":"الربيع وبداية الخريف غالبًا بيكونوا مناسبين للخروج واستكشاف المدينة.",
"Getting Around":"التنقل في المدينة","Plan your route and check available public transportation before heading out.":"رتب خط سيرك واتأكد من وسائل المواصلات المتاحة قبل ما تتحرك.",
"What to Bring":"إيه تاخد معاك؟","Comfortable shoes, sunscreen, and a camera for your trip.":"خد حذاء مريح وواقي شمس وكاميرا لذكريات الرحلة.",
"Read the Travel Guide":"اقرأ دليل الزيارة","Explore the history. Enjoy the sea. Love Alexandria.":"اكتشف التاريخ، استمتع بالبحر، وحب إسكندرية.",
"Famous Places in Alexandria":"أشهر الأماكن في الإسكندرية","Search the city's landmarks and filter them by category.":"ابحث عن معالم المدينة واختار التصنيف المناسب.",
"Search places...":"ابحث عن مكان...","All":"الكل","History":"تاريخ","Culture":"ثقافة","Nature & Sea":"طبيعة وبحر",
"A historic fortress on the Mediterranean coast.":"قلعة تاريخية على ساحل البحر المتوسط.",
"A major cultural and learning destination.":"وجهة ثقافية وتعليمية مميزة.",
"Green gardens and beautiful coastal scenery.":"حدائق خضراء ومناظر ساحلية جميلة.",
"A well-known landmark along Alexandria's coast.":"معلم مشهور على ساحل الإسكندرية.",
"A scenic waterfront for a relaxing walk.":"واجهة بحرية جميلة للتمشية والاستمتاع.",
"No matching places. Try another search.":"ملقيناش أماكن مطابقة. جرب كلمة تانية.",
"Alexandria Travel Guide":"دليل زيارة الإسكندرية","A few helpful ideas to make your visit smoother and more enjoyable.":"شوية نصائح تخلي زيارتك أسهل وأمتع.",
"Check the weather forecast before your trip. Spring and early autumn can be comfortable seasons to explore the city.":"راجع حالة الطقس قبل رحلتك. الربيع وبداية الخريف ممكن يكونوا وقت مناسب لاستكشاف المدينة.",
"Group nearby attractions together and check transport options and traffic before setting out.":"اختار الأماكن القريبة من بعضها وراجع المواصلات وحالة المرور قبل ما تتحرك.",
"Plan Your Route":"خطط لخط سيرك","Check opening hours for attractions in advance and leave time for breaks along the coast.":"اتأكد من مواعيد الأماكن قبل الزيارة وسيب وقت للراحة على البحر.",
"Respect the City":"حافظ على المدينة","Keep public places clean, follow site instructions, and be considerate when taking photographs.":"حافظ على نظافة الأماكن العامة واتبع التعليمات وراعي خصوصية الناس وقت التصوير.",
"Comfortable walking shoes, water, sun protection, and a camera can be useful during your day out.":"الحذاء المريح والمياه وواقي الشمس والكاميرا حاجات مفيدة في يومك.",
"Stay Flexible":"خليك مرن","Opening times and traffic conditions can change, so verify details before your visit.":"مواعيد الزيارة والمرور ممكن تتغير، فاتأكد من التفاصيل قبل ما تروح.",
"A VISUAL JOURNEY":"جولة بالصور","Alexandria Gallery":"معرض الإسكندرية","A collection of views from the city's coast and landmarks.":"مجموعة صور لمعالم المدينة وساحلها.",
"GET IN TOUCH":"تواصل معانا","Contact Us":"تواصل معنا","Send a suggestion or a question about this student project.":"ابعت اقتراحك أو سؤالك عن مشروع الموقع.",
"We'd love your feedback":"رأيك يهمنا","This website is a student travel-guide project about Alexandria. Use the form to try the client-side validation.":"الموقع ده مشروع طلابي للتعريف بالإسكندرية. استخدم النموذج لتجربة التحقق من البيانات.",
"Name":"الاسم","Email":"البريد الإلكتروني","Subject":"الموضوع","Message":"الرسالة","Validate Message":"تحقق من البيانات",
"Your information passed validation. Thank you!":"بياناتك صحيحة، شكرًا لتواصلك!",
"Note: this demo validates in the browser only; it does not send messages to a server.":"ملحوظة: النموذج بيتحقق من البيانات داخل المتصفح فقط ومش بيبعت رسالة فعلية.",
"Please enter at least 3 characters.":"اكتب 3 حروف على الأقل.","Please enter a valid email address.":"اكتب بريد إلكتروني صحيح.",
"Please enter a subject.":"اكتب موضوع الرسالة.","Please enter at least 10 characters.":"اكتب رسالة من 10 حروف على الأقل."
};
const languageButton = document.createElement("button");
languageButton.className = "language-toggle";
languageButton.type = "button";
languageButton.textContent = "عربي";
languageButton.setAttribute("aria-label","Switch language");
document.querySelector("header nav")?.append(languageButton);
const navToggle=document.querySelector(".nav-toggle");
if(navToggle){navToggle.addEventListener("click",()=>{document.body.classList.toggle("nav-open");navToggle.setAttribute("aria-expanded",document.body.classList.contains("nav-open"));});}
const themeToggle=document.querySelector(".theme-toggle");
if(themeToggle){if(localStorage.getItem("alex-theme")==="dark")document.body.classList.add("dark-mode");themeToggle.addEventListener("click",()=>{document.body.classList.toggle("dark-mode");localStorage.setItem("alex-theme",document.body.classList.contains("dark-mode")?"dark":"light");});}
function setLanguage(lang){
 document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.body.classList.toggle("arabic",lang==="ar");
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){if(node.parentElement.closest("script,style,.language-toggle"))continue;const original=node.parentElement.dataset.originalText??node.nodeValue.trim();if(!node.parentElement.dataset.originalText)node.parentElement.dataset.originalText=original;const english=node.parentElement.dataset.originalText;node.nodeValue=node.nodeValue.replace(node.nodeValue.trim(),lang==="ar"?(translations[english]||english):english);}
 document.querySelectorAll("[placeholder]").forEach(el=>{if(!el.dataset.originalPlaceholder)el.dataset.originalPlaceholder=el.placeholder;el.placeholder=lang==="ar"?(translations[el.dataset.originalPlaceholder]||el.dataset.originalPlaceholder):el.dataset.originalPlaceholder;});
 document.querySelectorAll("img[alt]").forEach(el=>{if(!el.dataset.originalAlt)el.dataset.originalAlt=el.alt;el.alt=lang==="ar"?(translations[el.dataset.originalAlt]||el.dataset.originalAlt):el.dataset.originalAlt;});
 languageButton.textContent=lang==="ar"?"English":"عربي";languageButton.setAttribute("aria-label",lang==="ar"?"Switch to English":"التبديل للعربية");localStorage.setItem("alex-language",lang);
}
languageButton.addEventListener("click",()=>setLanguage(document.documentElement.lang==="ar"?"en":"ar"));
setLanguage(localStorage.getItem("alex-language")||"en");
const search=document.querySelector("#placeSearch");const filterButtons=document.querySelectorAll(".filter-btn");
function filterPlaces(){const query=(search?.value||"").trim().toLowerCase();const category=document.querySelector(".filter-btn.active")?.dataset.filter||"all";let visible=0;document.querySelectorAll(".place-card").forEach(card=>{const text=(card.textContent+" "+card.dataset.name).toLowerCase();const matches=text.includes(query)&&(category==="all"||card.dataset.type===category);card.hidden=!matches;if(matches)visible++;});const empty=document.querySelector(".empty-state");if(empty)empty.style.display=visible?"none":"block";}
if(search)search.addEventListener("input",filterPlaces);filterButtons.forEach(button=>button.addEventListener("click",()=>{filterButtons.forEach(item=>item.classList.remove("active"));button.classList.add("active");filterPlaces();}));
const form=document.querySelector("#contactForm");if(form){form.addEventListener("submit",event=>{event.preventDefault();let valid=true;const rules=[["name",value=>value.trim().length>=3,"Please enter at least 3 characters."],["email",value=>/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value),"Please enter a valid email address."],["subject",value=>value.trim().length>0,"Please enter a subject."],["message",value=>value.trim().length>=10,"Please enter at least 10 characters."]];rules.forEach(([name,check,message])=>{const input=form.elements[name];const error=input.parentElement.querySelector(".form-error");const ok=check(input.value);error.textContent=ok?"":(document.documentElement.lang==="ar"?(translations[message]||message):message);if(!ok)valid=false;});const success=form.querySelector(".form-success");success.style.display=valid?"block":"none";if(valid)form.reset();});}
// Reveal elements gently as they enter the viewport.
const revealItems=document.querySelectorAll(".section,.page-hero,.card,.guide-card,.contact-card,.contact-form,.gallery-grid img,.tip");
revealItems.forEach(item=>item.classList.add("reveal"));
if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("revealed");observer.unobserve(entry.target);}}),{threshold:.12});revealItems.forEach(item=>observer.observe(item));}else revealItems.forEach(item=>item.classList.add("revealed"));
// Back-to-top control.
const topButton=document.createElement("button");topButton.className="back-to-top";topButton.type="button";topButton.textContent="↑";topButton.setAttribute("aria-label","Back to top");document.body.append(topButton);
window.addEventListener("scroll",()=>topButton.classList.toggle("visible",window.scrollY>420),{passive:true});
topButton.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
