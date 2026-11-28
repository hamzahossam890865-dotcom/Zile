
const themes={
 midnight:["#090b12","#111622","#171f30","#f4f5fb","#929db0","#9b8cff","rgba(155,140,255,.2)"],
 ocean:["#06121c","#0c2232","#12334a","#e8f7ff","#91b4c6","#28c5f5","rgba(40,197,245,.2)"],
 forest:["#07140f","#10251a","#193727","#effff3","#a0b9a8","#5cdb91","rgba(92,219,145,.2)"],
 sunset:["#1c100c","#2b1a14","#41271b","#fff2e8","#c4a18f","#ff9b55","rgba(255,155,85,.2)"],
 rose:["#190d17","#291525","#3b2035","#fff0fa","#c4a4b9","#ff70bd","rgba(255,112,189,.2)"],
 crimson:["#18090d","#2b1119","#411a27","#fff0f2","#c9a1aa","#ff496b","rgba(255,73,107,.2)"],
 ice:["#0b1520","#142538","#203951","#f1f9ff","#a5bed4","#8bd7ff","rgba(139,215,255,.2)"],
 gold:["#171309","#282113","#3b301a","#fff8e7","#c5b68d","#e8bd56","rgba(232,189,86,.2)"],
 light:["#f1f3f9","#ffffff","#e5e9f2","#171b2a","#69738a","#6554df","rgba(101,84,223,.15)"],
 mono:["#080808","#171717","#252525","#ffffff","#aaaaaa","#dedede","rgba(255,255,255,.1)"],
 cyber:["#080716","#17112b","#24193e","#f7efff","#b4a5d3","#e65cff","rgba(230,92,255,.2)"],
 lavender:["#151020","#241b35","#35274d","#f8f0ff","#c0aed4","#c28aff","rgba(194,138,255,.2)"]
};

const themeNames=["Midnight","Ocean","Forest","Sunset","Rose","Crimson","Ice","Gold","Light","Mono","Cyber","Lavender"];
const textColors=[
 ["White","#ffffff"],["Soft Blue","#d7e8ff"],["Soft Pink","#ffe1f1"],
 ["Lavender","#e5dcff"],["Mint","#d9ffe8"],["Cream","#ffe9c4"],
 ["Golden","#ffdc70"],["Light Red","#ffaaaa"],["Turquoise","#b9fff8"],
 ["Slate","#b9c2d3"],["Coral","#ff9e91"],["Lilac","#d4aaff"],
 ["Default",""]
];
const languages=[
 ["English","en"],["العربية","ar"],["ไทย","th"],["简体中文","zh"],
 ["Tiếng Việt","vi"],["Español","es"],["Français","fr"],["Deutsch","de"],
 ["日本語","ja"],["한국어","ko"],["Türkçe","tr"],["Português","pt"],
 ["Русский","ru"],["हिन्दी","hi"],["Italiano","it"]
];

const translations={
 en:{navAbout:"ABOUT",navInterests:"INTERESTS",navStudio:"STUDIO",eyebrow:"INDEPENDENT CREATOR · ANIMATOR",intro:"Welcome to my creative space. I'm Zile, a Roblox animator who enjoys bringing characters, stories, and ideas to life. Always creating. Always improving.",discover:"DISCOVER MORE ↗",myLinks:"MY LINKS",localTime:"LOCAL TIME",aboutTitle:"About Zile",aboutHeading:"A little about me.",aboutText:"I'm a Roblox animator who loves experimenting with animation, camera movement, visual effects, and storytelling. I enjoy turning simple ideas into scenes that feel alive. My creative journey is about learning new techniques, improving my skills, and developing my own style. This website is my little corner of the internet.",interestsTitle:"What I enjoy",creativeWorld:"My creative world",creativeDesc:"Things I enjoy learning, creating, and experimenting with.",findMe:"Find me online",connect:"Connect with Zile",connectDesc:"Check out my profiles and what I'm creating.",studioTitle:"Personalization Studio",themesTab:"THEMES",colorsTab:"TEXT COLORS",languagesTab:"LANGUAGE",themeTitle:"Choose your atmosphere",themeDesc:"A complete visual identity for your page.",colorTitle:"Choose your typography color",colorDesc:"Change your text without changing the whole theme.",customColor:"CUSTOM COLOR",languageTitle:"Choose your language",languageDesc:"Select a language for the interface."},
 ar:{navAbout:"نبذة",navInterests:"اهتماماتي",navStudio:"التخصيص",eyebrow:"مبدع مستقل · صانع رسوم متحركة",intro:"أهلاً بك في مساحتي الإبداعية. أنا Zile، صانع رسوم متحركة في روبلوكس، أحب تحويل الشخصيات والقصص والأفكار إلى مشاهد حية. أبدع دائماً وأتطور باستمرار.",discover:"اكتشف المزيد ↗",myLinks:"روابطي",localTime:"الوقت المحلي",aboutTitle:"عن Zile",aboutHeading:"قليلاً عني.",aboutText:"أنا صانع رسوم متحركة في روبلوكس، أحب تجربة التحريك وحركة الكاميرا والمؤثرات البصرية وسرد القصص. أستمتع بتحويل الأفكار البسيطة إلى مشاهد مليئة بالحياة. رحلتي الإبداعية تدور حول تعلم تقنيات جديدة وتطوير مهاراتي وصنع أسلوبي الخاص. هذا الموقع مساحتي الصغيرة على الإنترنت.",interestsTitle:"ما أحب",creativeWorld:"عالمي الإبداعي",creativeDesc:"أشياء أحب تعلمها وصنعها وتجربتها.",findMe:"اعثر عليّ",connect:"تواصل مع Zile",connectDesc:"شاهد حساباتي وما أعمل عليه.",studioTitle:"استوديو التخصيص",themesTab:"السمات",colorsTab:"ألوان النص",languagesTab:"اللغة",themeTitle:"اختر أجواءك",themeDesc:"هوية بصرية متكاملة لصفحتك.",colorTitle:"اختر لون النص",colorDesc:"غيّر لون النص دون تغيير السمة بالكامل.",customColor:"لون مخصص",languageTitle:"اختر لغتك",languageDesc:"اختر لغة واجهة الموقع."},
 th:{navAbout:"เกี่ยวกับ",navInterests:"ความสนใจ",navStudio:"ปรับแต่ง",eyebrow:"ครีเอเตอร์อิสระ · แอนิเมเตอร์",intro:"ยินดีต้อนรับสู่พื้นที่สร้างสรรค์ของฉัน ฉันคือ Zile นักทำแอนิเมชัน Roblox ที่ชอบสร้างตัวละคร เรื่องราว และไอเดียให้มีชีวิต",discover:"ดูเพิ่มเติม ↗",myLinks:"ลิงก์ของฉัน",localTime:"เวลาท้องถิ่น",aboutTitle:"เกี่ยวกับ Zile",aboutHeading:"เกี่ยวกับฉัน",aboutText:"ฉันเป็นนักทำแอนิเมชัน Roblox ที่ชอบทดลองการเคลื่อนไหว กล้อง เอฟเฟกต์ภาพ และการเล่าเรื่อง ฉันสนุกกับการเปลี่ยนไอเดียให้กลายเป็นฉากที่มีชีวิต",interestsTitle:"สิ่งที่ฉันชอบ",creativeWorld:"โลกแห่งความคิดสร้างสรรค์",creativeDesc:"สิ่งที่ฉันชอบเรียนรู้และสร้างสรรค์",findMe:"พบฉันออนไลน์",connect:"เชื่อมต่อกับ Zile",connectDesc:"ดูโปรไฟล์และผลงานของฉัน",studioTitle:"สตูดิโอปรับแต่ง",themesTab:"ธีม",colorsTab:"สีข้อความ",languagesTab:"ภาษา",themeTitle:"เลือกบรรยากาศ",themeDesc:"เปลี่ยนรูปลักษณ์ของหน้าเว็บ",colorTitle:"เลือกสีข้อความ",colorDesc:"เปลี่ยนสีตัวอักษรได้ตามต้องการ",customColor:"สีที่กำหนดเอง",languageTitle:"เลือกภาษา",languageDesc:"เลือกภาษาของเว็บไซต์"},
 zh:{navAbout:"关于",navInterests:"兴趣",navStudio:"个性化",eyebrow:"独立创作者 · 动画师",intro:"欢迎来到我的创意空间。我是 Zile，一名 Roblox 动画创作者，喜欢让角色、故事和创意变得生动。",discover:"了解更多 ↗",myLinks:"我的链接",localTime:"当地时间",aboutTitle:"关于 Zile",aboutHeading:"关于我",aboutText:"我是一名 Roblox 动画创作者，喜欢尝试动画、镜头运动、视觉特效和故事创作。我喜欢把简单的想法变成生动的场景。",interestsTitle:"我的兴趣",creativeWorld:"我的创意世界",creativeDesc:"我喜欢学习、创作和尝试的内容。",findMe:"在网上找到我",connect:"联系 Zile",connectDesc:"查看我的个人资料和创作。",studioTitle:"个性化工作室",themesTab:"主题",colorsTab:"文字颜色",languagesTab:"语言",themeTitle:"选择你的风格",themeDesc:"为页面选择完整的视觉风格。",colorTitle:"选择文字颜色",colorDesc:"单独更改文字颜色。",customColor:"自定义颜色",languageTitle:"选择语言",languageDesc:"选择网站界面语言。"},
 vi:{navAbout:"Giới thiệu",navInterests:"Sở thích",navStudio:"Tùy chỉnh",eyebrow:"NHÀ SÁNG TẠO ĐỘC LẬP · HOẠT HÌNH",intro:"Chào mừng đến với không gian sáng tạo của tôi. Tôi là Zile, một nhà làm hoạt hình Roblox yêu thích biến nhân vật, câu chuyện và ý tưởng thành hiện thực.",discover:"Khám phá thêm ↗",myLinks:"LIÊN KẾT",localTime:"GIỜ ĐỊA PHƯƠNG",aboutTitle:"Về Zile",aboutHeading:"Đôi chút về tôi.",aboutText:"Tôi là nhà làm hoạt hình Roblox, yêu thích thử nghiệm chuyển động, góc máy, hiệu ứng hình ảnh và kể chuyện. Tôi thích biến những ý tưởng đơn giản thành các cảnh sống động.",interestsTitle:"Sở thích của tôi",creativeWorld:"Thế giới sáng tạo",creativeDesc:"Những điều tôi thích học hỏi và sáng tạo.",findMe:"Tìm tôi trực tuyến",connect:"Kết nối với Zile",connectDesc:"Xem hồ sơ và những gì tôi đang sáng tạo.",studioTitle:"Studio cá nhân hóa",themesTab:"GIAO DIỆN",colorsTab:"MÀU CHỮ",languagesTab:"NGÔN NGỮ",themeTitle:"Chọn phong cách",themeDesc:"Tạo diện mạo riêng cho trang web.",colorTitle:"Chọn màu chữ",colorDesc:"Thay đổi màu chữ độc lập với giao diện.",customColor:"MÀU TÙY CHỈNH",languageTitle:"Chọn ngôn ngữ",languageDesc:"Chọn ngôn ngữ giao diện."}
};

const $=id=>document.getElementById(id);
const themeGrid=$("themeGrid"),colorGrid=$("colorGrid"),languageGrid=$("languageGrid");
let currentTheme=localStorage.getItem("zileTheme")||"midnight";
let currentColor=localStorage.getItem("zileText")||"";
let currentLanguage=localStorage.getItem("zileLang")||"en";

/* FIXED TAB SWITCHING */
document.querySelectorAll(".tab").forEach(button=>{
 button.addEventListener("click",()=>{
  const selected=button.dataset.tab;
  document.querySelectorAll(".tab").forEach(tab=>{
   tab.classList.toggle("active",tab===button);
  });
  ["themes","colors","languages"].forEach(name=>{
   const panel=$(name+"Panel");
   panel.hidden=(name!==selected);
  });
 });
});

/* THEME PANEL */
themeNames.forEach(name=>{
 const key=name.toLowerCase(),t=themes[key];
 const button=document.createElement("button");
 button.type="button";
 button.className="theme-card";
 button.dataset.theme=key;
 button.innerHTML=`<div class="preview" style="background:${t[0]}"><i style="background:${t[1]}"></i><i style="background:${t[2]}"></i><i style="background:${t[5]}"></i></div><strong>${name}</strong><small>COLOR COLLECTION</small>`;
 button.addEventListener("click",()=>applyTheme(key));
 themeGrid.appendChild(button);
});

function applyTheme(name){
 currentTheme=name;
 const t=themes[name]||themes.midnight;
 ["bg","surface","surface2","text","muted","accent","glow"].forEach((k,i)=>{
  document.documentElement.style.setProperty("--"+k,t[i]);
 });
 document.documentElement.style.setProperty("--text",currentColor||t[3]);
 localStorage.setItem("zileTheme",name);
 document.querySelectorAll(".theme-card").forEach(el=>el.classList.toggle("selected",el.dataset.theme===name));
}

/* TEXT COLOR PANEL */
textColors.forEach(([name,color])=>{
 const button=document.createElement("button");
 button.type="button";
 button.className="color-choice";
 button.dataset.color=color;
 button.innerHTML=`<div class="swatch" style="background:${color||"#999"}"></div>${name}`;
 button.addEventListener("click",()=>{
  applyColor(color);
  $("customColor").value=color||themes[currentTheme][3];
 });
 colorGrid.appendChild(button);
});

function applyColor(color){
 currentColor=color;
 document.documentElement.style.setProperty("--text",color||themes[currentTheme][3]);
 localStorage.setItem("zileText",color);
 document.querySelectorAll(".color-choice").forEach(el=>el.classList.toggle("selected",el.dataset.color===color));
}

$("customColor").addEventListener("input",e=>applyColor(e.target.value));

/* LANGUAGE PANEL */
languages.forEach(([name,code])=>{
 const button=document.createElement("button");
 button.type="button";
 button.className="language";
 button.dataset.code=code;
 button.textContent=name;
 button.addEventListener("click",()=>applyLanguage(code));
 languageGrid.appendChild(button);
});

function applyLanguage(code){
 currentLanguage=code;
 const dict=translations[code]||translations.en;
 document.documentElement.lang=code;
 document.documentElement.dir=code==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i]").forEach(el=>{
  const key=el.dataset.i;
  if(dict[key])el.textContent=dict[key];
 });
 localStorage.setItem("zileLang",code);
 document.querySelectorAll(".language").forEach(el=>el.classList.toggle("selected",el.dataset.code===code));
}

/* RESTORE SAVED SETTINGS */
applyTheme(currentTheme);
applyColor(currentColor);
applyLanguage(currentLanguage);
$("customColor").value=currentColor||themes[currentTheme][3];

/* CLOCK */
function updateTime(){
 const zone=$("city").value==="local"
  ?Intl.DateTimeFormat().resolvedOptions().timeZone
  :$("city").value;
 $("time").textContent=new Intl.DateTimeFormat("en-US",{
  timeZone:zone,hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:true
 }).format(new Date());
 $("zone").textContent=zone.replaceAll("_"," ");
}
$("city").addEventListener("change",updateTime);
updateTime();
setInterval(updateTime,1000);
