// Roman Urdu -> Urdu script, offline.
// 1) A dictionary of common words (exact spellings).  2) Sound rules for any other word (a best guess).
// You can add your own words in the app; they are kept on your phone and win over everything here.
"use strict";
const DICT = Object.assign(Object.create(null), {
  // little words
  hai:"ہے",he:"ہے",hain:"ہیں",hen:"ہیں",hun:"ہوں",hoon:"ہوں",ho:"ہو",hota:"ہوتا",hoti:"ہوتی",hote:"ہوتے",hua:"ہوا",hui:"ہوئی",hue:"ہوئے",
  tha:"تھا",thi:"تھی",the:"تھے",main:"میں",mein:"میں",mai:"میں",me:"میں",mujhe:"مجھے",mujh:"مجھ",mujhse:"مجھ سے",mera:"میرا",meri:"میری",mere:"میرے",
  tera:"تیرا",teri:"تیری",tere:"تیرے",tum:"تم",tu:"تو",tujhe:"تجھے",tujh:"تجھ",tumhe:"تمہیں",tumhein:"تمہیں",tumse:"تم سے",tumhara:"تمہارا",tumhari:"تمہاری",tumhare:"تمہارے",
  aap:"آپ",ap:"آپ",hum:"ہم",hamara:"ہمارا",hamari:"ہماری",hamare:"ہمارے",humein:"ہمیں",hume:"ہمیں",woh:"وہ",wo:"وہ",vo:"وہ",ye:"یہ",yeh:"یہ",
  us:"اس",uss:"اس",usse:"اس سے",use:"اسے",usey:"اسے",unhe:"انہیں",unhein:"انہیں",un:"ان",in:"ان",is:"اس",iss:"اس",ise:"اسے",isliye:"اس لیے",
  kya:"کیا",kiya:"کیا",kyun:"کیوں",kyu:"کیوں",kyon:"کیوں",kyuki:"کیونکہ",kyunki:"کیونکہ",kyonki:"کیونکہ",kaise:"کیسے",kaisa:"کیسا",kaisi:"کیسی",kab:"کب",kaun:"کون",kon:"کون",
  ka:"کا",ki:"کی",ke:"کے",ko:"کو",se:"سے",par:"پر",pe:"پہ",pr:"پر",na:"نہ",nahi:"نہیں",nahin:"نہیں",nhi:"نہیں",mat:"مت",to:"تو",toh:"تو",bhi:"بھی",hi:"ہی",hy:"ہی",
  aur:"اور",or:"اور",ek:"ایک",aik:"ایک",do:"دو",jab:"جب",tab:"تب",jabse:"جب سے",tabse:"تب سے",jo:"جو",jis:"جس",jise:"جسے",jisme:"جس میں",jisse:"جس سے",
  jahan:"جہاں",wahan:"وہاں",yahan:"یہاں",kahan:"کہاں",kahin:"کہیں",yahin:"یہیں",ab:"اب",phir:"پھر",fir:"پھر",abhi:"ابھی",kabhi:"کبھی",hamesha:"ہمیشہ",
  lekin:"لیکن",magar:"مگر",agar:"اگر",bas:"بس",sirf:"صرف",sab:"سب",sabse:"سب سے",sabhi:"سبھی",kuch:"کچھ",kuchh:"کچھ",koi:"کوئی",kisi:"کسی",kis:"کس",
  sa:"سا",si:"سی",se_:"سے",saath:"ساتھ",sath:"ساتھ",khud:"خود",bina:"بغیر",bagair:"بغیر",zyada:"زیادہ",ziyada:"زیادہ",zara:"ذرا",bohat:"بہت",bahut:"بہت",bohot:"بہت",
  pehla:"پہلا",pehli:"پہلی",pehle:"پہلے",idhar:"اِدھر",udhar:"اُدھر",yun:"یوں",jaise:"جیسے",waise:"ویسے",
  // verbs
  kar:"کر",karke:"کر کے",karo:"کرو",karna:"کرنا",karta:"کرتا",karti:"کرتی",karte:"کرتے",kiye:"کیے",
  dekha:"دیکھا",dekho:"دیکھو",dekhoge:"دیکھو گے",dekhna:"دیکھنا",dekhte:"دیکھتے",dekhti:"دیکھتی",
  kaha:"کہا",kehte:"کہتے",kehta:"کہتا",kehti:"کہتی",kehna:"کہنا",keh:"کہہ",
  jana:"جانا",jata:"جاتا",jati:"جاتی",jate:"جاتے",jaye:"جائے",jaaye:"جائے",jayega:"جائے گا",jayegi:"جائے گی",jayenge:"جائیں گے",gaya:"گیا",gayi:"گئی",gaye:"گئے",
  jante:"جانتے",janta:"جانتا",janti:"جانتی",jaan:"جان",
  diya:"دیا",de:"دے",deti:"دیتی",deta:"دیتا",dete:"دیتے",dena:"دینا",liya:"لیا",liye:"لیے",lena:"لینا",le:"لے",
  mil:"مل",mila:"ملا",mili:"ملی",mile:"ملے",milna:"ملنا",paaye:"پائے",paye:"پائے",paya:"پایا",
  rakha:"رکھا",rakhna:"رکھنا",rakho:"رکھو",samajh:"سمجھ",samjha:"سمجھا",samjho:"سمجھو",
  sun:"سن",suno:"سنو",sunte:"سنتے",sunti:"سنتی",sunta:"سنتا",baith:"بیٹھ",baithe:"بیٹھے",
  lagta:"لگتا",lagti:"لگتی",lagte:"لگتے",laga:"لگا",lagi:"لگی",
  rehna:"رہنا",raha:"رہا",rahi:"رہی",rahe:"رہے",
  toot:"ٹوٹ",tootna:"ٹوٹنا",toota:"ٹوٹا",tooti:"ٹوٹی",badal:"بدل",badla:"بدلا",haar:"ہار",
  jeene:"جینے",jeena:"جینا",jeeta:"جیتا",marna:"مرنا",hasna:"ہنسنا",hasne:"ہنسنے",hansna:"ہنسنا",rona:"رونا",roya:"رویا",
  parti:"پڑتی",padti:"پڑتی",parta:"پڑتا",padta:"پڑتا",chahiye:"چاہیے",chahta:"چاہتا",chahti:"چاہتی",
  hojayega:"ہو جائے گا",hojaye:"ہو جائے",hogaya:"ہو گیا",hogayi:"ہو گئی",
  barasti:"برستی",bikhar:"بکھر",sawar:"سنور",sanwar:"سنور",guzar:"گزر",
  // nouns & poetry words
  dil:"دل",ishq:"عشق",mohabbat:"محبت",muhabbat:"محبت",pyar:"پیار",pyaar:"پیار",dosti:"دوستی",dost:"دوست",doston:"دوستوں",dosto:"دوستو",
  zindagi:"زندگی",dard:"درد",sabr:"صبر",sabar:"صبر",shukar:"شکر",shukr:"شکر",yakeen:"یقین",yaqeen:"یقین",himmat:"ہمت",waqt:"وقت",
  khuda:"خدا",allah:"اللہ",rab:"رب",namaaz:"نماز",namaz:"نماز",dua:"دعا",sajda:"سجدہ",imaan:"ایمان",iman:"ایمان",qibla:"قبلہ",niyat:"نیت",niyyat:"نیت",
  izzat:"عزت",chahat:"چاہت",qeemat:"قیمت",keemat:"قیمت",insaan:"انسان",insan:"انسان",zaroorat:"ضرورت",zarurat:"ضرورت",zaroori:"ضروری",zarori:"ضروری",zaruri:"ضروری",
  duniya:"دنیا",dunya:"دنیا",log:"لوگ",logon:"لوگوں",logo:"لوگو",aankh:"آنکھ",aankhen:"آنکھیں",ankhen:"آنکھیں",aansu:"آنسو",
  raat:"رات",din:"دن",chand:"چاند",chaand:"چاند",barish:"بارش",baarish:"بارش",samandar:"سمندر",phool:"پھول",khushbu:"خوشبو",khushboo:"خوشبو",
  shayari:"شاعری",shayar:"شاعر",shayarana:"شاعرانہ",lafz:"لفظ",alfaaz:"الفاظ",chehra:"چہرہ",chehre:"چہرے",noor:"نور",muskurahat:"مسکراہٹ",
  saans:"سانس",yaad:"یاد",yaadein:"یادیں",intezar:"انتظار",intezaar:"انتظار",judai:"جدائی",wafa:"وفا",bewafa:"بے وفا",khwab:"خواب",khwaab:"خواب",sapna:"سپنا",
  ghar:"گھر",raah:"راہ",rasta:"راستہ",safar:"سفر",manzil:"منزل",paise:"پیسے",paisa:"پیسہ",pani:"پانی",paani:"پانی",pyaas:"پیاس",pyas:"پیاس",
  saaf:"صاف",bewakoof:"بیوقوف",janaab:"جناب",janab:"جناب",kamal:"کمال",kamaal:"کمال",kam:"کم",lehre:"لہریں",lehren:"لہریں",lehar:"لہر",
  chai:"چائے",ubaal:"ابال",ubal:"ابال",bawal:"بوال",ladai:"لڑائی",larai:"لڑائی",pakki:"پکی",pakka:"پکا",daur:"دور",
  pasand:"پسند",achi:"اچھی",acchi:"اچھی",acha:"اچھا",achha:"اچھا",ache:"اچھے",bura:"برا",buri:"بری",
  akela:"اکیلا",akeli:"اکیلی",tanha:"تنہا",tanhai:"تنہائی",khamoshi:"خاموشی",baat:"بات",baatein:"باتیں",baaten:"باتیں",
  nazar:"نظر",nazrein:"نظریں",hosla:"حوصلہ",haq:"حق",sach:"سچ",jhoot:"جھوٹ",jhooth:"جھوٹ",gham:"غم",ghum:"غم",khushi:"خوشی",
  mehfil:"محفل",sukoon:"سکون",sukun:"سکون",dhadkan:"دھڑکن",shaam:"شام",sham:"شام",subah:"صبح",sitare:"ستارے",aasman:"آسمان",asman:"آسمان",
  zameen:"زمین",mausam:"موسم",hawa:"ہوا",yaar:"یار",sanam:"صنم",mehboob:"محبوب",rooh:"روح",ruh:"روح",jism:"جسم",qismat:"قسمت",naseeb:"نصیب",
  rishta:"رشتہ",rishte:"رشتے",maa:"ماں",maan:"ماں",baap:"باپ",abbu:"ابو",ammi:"امی",behen:"بہن",bhai:"بھائی",
  aansoo:"آنسو",zakhm:"زخم",marham:"مرہم",ehsaas:"احساس",ehsas:"احساس",jazbaat:"جذبات",lamha:"لمحہ",lamhe:"لمحے",kahani:"کہانی",dastaan:"داستان",

  // more everyday words
  wala:"والا",wali:"والی",wale:"والے",di:"دی",humne:"ہم نے",maine:"میں نے",mene:"میں نے",tune:"تو نے",tumne:"تم نے",usne:"اس نے",unhone:"انہوں نے",kisne:"کس نے",
  bhar:"بھر",khoya:"کھویا",khoyi:"کھوئی",khona:"کھونا",rehta:"رہتا",rehti:"رہتی",rehte:"رہتے",todne:"توڑنے",toda:"توڑا",todna:"توڑنا",tod:"توڑ",
  yaadon:"یادوں",aadat:"عادت",aadaten:"عادتیں",chhod:"چھوڑ",chod:"چھوڑ",chhoda:"چھوڑا",choda:"چھوڑا",chhodna:"چھوڑنا",chodna:"چھوڑنا",
  aaj:"آج",kal:"کل",saal:"سال",umar:"عمر",umr:"عمر",pal:"پل",der:"دیر",jaldi:"جلدی",roz:"روز",
  aana:"آنا",aaya:"آیا",aayi:"آئی",aaye:"آئے",aata:"آتا",aati:"آتی",aate:"آتے",aao:"آؤ",
  bolo:"بولو",bola:"بولا",boli:"بولی",bolna:"بولنا",bolta:"بولتا",bolti:"بولتی",chup:"چپ",
  socha:"سوچا",socho:"سوچو",sochta:"سوچتا",sochti:"سوچتی",sochna:"سوچنا",soch:"سوچ",
  likha:"لکھا",likho:"لکھو",likhna:"لکھنا",likhta:"لکھتا",likhti:"لکھتی",padha:"پڑھا",parha:"پڑھا",
  mana:"منا",maana:"مانا",maan:"مان",manna:"ماننا",chaha:"چاہا",chahe:"چاہے",
  dur:"دور",door:"دور",paas:"پاس",pas:"پاس",andar:"اندر",bahar:"باہر",upar:"اوپر",neeche:"نیچے",saamne:"سامنے",peeche:"پیچھے",
  dard_:"درد",tanhaai:"تنہائی",aansuon:"آنسوؤں",khwabon:"خوابوں",khwaabon:"خوابوں",dilon:"دلوں",
  apna:"اپنا",apni:"اپنی",apne:"اپنے",apno:"اپنوں",apnon:"اپنوں",ghair:"غیر",gair:"غیر",
  hasi:"ہنسی",hansi:"ہنسی",muskura:"مسکرا",muskurana:"مسکرانا",rula:"رلا",rulaya:"رلایا",
  sabab:"سبب",wajah:"وجہ",wajha:"وجہ",bat:"بات",jawab:"جواب",sawal:"سوال",sawaal:"سوال",
  koshish:"کوشش",mushkil:"مشکل",aasaan:"آسان",asaan:"آسان",sabko:"سب کو",sabka:"سب کا",
  rab_:"رب",maula:"مولا",nabi:"نبی",quran:"قرآن",jannat:"جنت",duaon:"دعاؤں",
  hasrat:"حسرت",arzoo:"آرزو",aarzoo:"آرزو",tamanna:"تمنا",junoon:"جنون",deewana:"دیوانہ",diwana:"دیوانہ",deewani:"دیوانی",diwani:"دیوانی",
  pagal:"پاگل",paagal:"پاگل",nasha:"نشہ",zaher:"زہر",zehar:"زہر",jaam:"جام",
  khayal:"خیال",khyal:"خیال",fikar:"فکر",fikr:"فکر",umeed:"امید",ummeed:"امید",shikayat:"شکایت",gila:"گلہ",naraz:"ناراض",naraaz:"ناراض",
});

// sound rules for words not in the dictionary (a best guess; check them)
const MULTI = [
  ["kh","خ"],["gh","غ"],["sh","ش"],["ch","چ"],["zh","ژ"],
  ["th","تھ"],["ph","پھ"],["bh","بھ"],["dh","دھ"],["jh","جھ"],["kk","ک"],["gg","گ"],["rh","رھ"],
];
const ONE = {b:"ب",p:"پ",t:"ت",j:"ج",d:"د",r:"ر",z:"ز",s:"س",f:"ف",q:"ق",k:"ک",g:"گ",l:"ل",m:"م",n:"ن",w:"و",v:"و",h:"ہ",y:"ی",x:"کس",c:"ک"};
function rules(w){
  let o="",i=0;const n=w.length;
  if(/^aa/.test(w)){o="آ";i=2}else if(/^a[iy]/.test(w)){o="ای";i=2}else if(/^a/.test(w)){o="ا";i=1}
  else if(/^(ee|i)/.test(w)){o="ا";i=0}else if(/^(oo|u|o)/.test(w)){o="ا";i=0}else if(/^e/.test(w)){o="ا";i=0}
  while(i<n){
    const rest=w.slice(i),end=i===n-1;
    let m=MULTI.find(([k])=>rest.startsWith(k));
    if(m){o+=m[1];i+=m[0].length;continue}
    if(rest.startsWith("aa")){o+="ا";i+=2;continue}
    if(rest.startsWith("ai")||rest.startsWith("ay")){o+=i+2>=n?"ے":"ی";i+=2;continue}
    if(rest.startsWith("eh")){o+="ہ";i+=2;continue}
    if(rest.startsWith("au")||rest.startsWith("aw")){o+="و";i+=2;continue}
    if(rest.startsWith("ee")||rest.startsWith("ii")){o+="ی";i+=2;continue}
    if(rest.startsWith("oo")||rest.startsWith("ou")){o+="و";i+=2;continue}
    const c=w[i];
    if(c==="a"){o+=end?(/[ا]$/.test(o)?"":"ا"):"";i++;continue}
    if(c==="e"){o+=end?"ے":"ی";i++;continue}
    if(c==="i"){o+=end?"ی":(i===0?"ا":"");i++;continue}
    if(c==="o"||c==="u"){o+=(c==="o"||end)?"و":"";i++;continue}
    if(c==="n"&&end&&/[aeiou]$/.test(w.slice(0,-1))&&n>3){o+="ں";i++;continue}
    o+=ONE[c]||c;i++;
  }
  return o;
}
function loadMine(){try{return JSON.parse(localStorage.getItem("gl-words")||"{}")}catch(e){return {}}}
function saveMine(m){try{localStorage.setItem("gl-words",JSON.stringify(m))}catch(e){}}
// returns {text, guessed:[words not in any dictionary]}
function romanToUrdu(src){
  const mine=loadMine(),guessed=new Set();
  const text=src.split("\n").map(line=>line.split(/(\s+)/).map(tok=>{
    if(/^\s+$/.test(tok)||!tok)return tok;
    const m=tok.match(/^([^A-Za-z]*)([A-Za-z'-]+)([^A-Za-z]*)$/);
    if(!m)return punct(tok);
    const [,pre,word,post]=m;const k=word.toLowerCase().replace(/'/g,"");
    let u;
    if(mine[k])u=mine[k];
    else if(DICT[k])u=DICT[k];
    else if(k.includes("-"))u=k.split("-").map(p=>mine[p]||DICT[p]||(guessed.add(p),rules(p))).join(" ");
    else {guessed.add(word);u=rules(k)}
    return punct(pre)+u+punct(post);
  }).join("")).join("\n");
  return {text,guessed:[...guessed]};
}
function punct(s){return s.replace(/\?/g,"؟").replace(/,/g,"،").replace(/;/g,"؛")}
