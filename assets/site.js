(function () {
  'use strict';
  var CFG = window.SHERZ_SITE || {};
  var T = {
    en: {
      'nav.home':'Home','nav.about':'About','nav.contact':'Contact','nav.open':'Open SHERZ','nav.menu':'Menu',
      'home.title':'SHERZ — An AI that actually knows you','home.desc':'SHERZ is a personal AI that remembers what matters, understands how you feel, speaks your language and helps you get things done.',
      'hero.eyebrow':'Private beta','hero.title1':'An AI that','hero.title2':'actually knows you',
      'hero.sub':'SHERZ remembers what matters, understands how you feel, speaks your language and helps you get things done — always with your approval.',
      'hero.cta1':'Open SHERZ','hero.cta2':'Join the beta',
      'feat.title':'Not just a chatbot','feat.sub':'One assistant for your conversations, your projects and your day — built around you, not around a template.',
      'f1.t':'It remembers you','f1.p':'SHERZ keeps the things that matter to you. You can see your memory, edit it and delete it any time.',
      'f2.t':'It reads the mood','f2.p':'Tone-aware replies: calmer when you are stressed, sharper when you are in a hurry, warm when you just want to talk.',
      'f3.t':'Your language','f3.p':'Type or speak in the language you think in. SHERZ answers in the same one — and switches when you do.',
      'f4.t':'Sees pictures and video','f4.p':'Send photos or a short video and ask about them. SHERZ looks, listens and explains what is going on.',
      'f5.t':'Your own Work Space','f5.p':'Set up the roles and rules you need for your kind of work or study, and switch between them in one tap.',
      'f6.t':'Acts only with your OK','f6.p':'When SHERZ can do something for you, it shows a plan first. Nothing happens until you approve it.',
      'how.title':'How it works','how.sub':'Start in seconds. SHERZ gets more useful the more you use it.',
      's1.t':'Talk','s1.p':'Write or speak, in any language. Add a picture or a video if it helps.',
      's2.t':'It learns','s2.p':'SHERZ builds memory from your conversations. You decide what stays.',
      's3.t':'It helps','s3.p':'Answers, drafts, files, plans — and actions, with your approval.',
      'trust.title':'You stay in control','trust.sub':'A personal AI should earn trust. These are the rules SHERZ is built on.',
      't1.b':'Approval first','t1.s':'Actions that change something need your explicit yes.',
      't2.b':'Memory you can see','t2.s':'Everything SHERZ remembers is visible, editable and deletable.',
      't3.b':'Built for everyone','t3.s':'Any language, any field, any kind of day — not a product for one profession.',
      'cta.title':'Try SHERZ today','cta.p':'We are opening the private beta step by step. Open the app, say hello and tell us what you think.',
      'foot.built':'Built in Tashkent, Uzbekistan.','foot.rights':'© 2026 SHERZ. All rights reserved.',
      'about.title':'About — SHERZ','about.desc':'The mission, principles and roadmap behind SHERZ, a personal AI for everyone.',
      'about.h1':'A personal AI for everyone','about.sub':'SHERZ is built on one belief: an AI assistant should feel less like a tool and more like someone on your side.',
      'mission.t':'Our mission','mission.p1':'Most AI assistants forget you the moment the chat ends, answer everyone the same way and live in one language. We want the opposite: an assistant that knows you, adapts to you and works in your language, in whatever you do.',
      'mission.p2':'SHERZ is global from day one. It is built in Tashkent, but it is not made for one country, one language or one profession.',
      'pr.title':'What we believe','p1.t':'Universal','p1.p':'Every person, language and kind of work deserves a great assistant.',
      'p2.t':'Human first','p2.p':'Understanding how you feel matters as much as understanding what you ask.',
      'p3.t':'You decide','p3.p':'Your data, your memory, your approval. SHERZ never acts behind your back.',
      'road.title':'Roadmap','road.now':'Now','road.next':'Next','road.later':'Later',
      'r1':'Web app and private beta — chat, voice, pictures and video','r2':'Android app on Google Play','r3':'iOS app','r4':'Desktop helper: more things SHERZ can do for you, with your approval',
      'who.title':'Who is behind it','who.name':'Bekzod','who.role':'Creator and lead developer','who.p':'Bekzod builds SHERZ in Tashkent. He cares about assistants that feel human and respect their users.',
      'contact.title':'Contact — SHERZ','contact.desc':'Join the SHERZ beta, ask a question or talk to us about partnerships.',
      'c.h1':'Join the beta or say hello','c.sub':'Tell us a little about yourself. We read every message.',
      'c.name':'Your name','c.email':'Your email','c.topic':'I am writing about','c.msg':'Message',
      'c.o1':'Beta access','c.o2':'A question','c.o3':'Partnership or investment','c.o4':'Press','c.o5':'Something else',
      'c.send':'Send message','c.sending':'Sending…','c.ok':'Thank you! We will get back to you soon.','c.err':'Something went wrong. Please try again or email us directly.',
      'c.mailto':'Your email app should open with the message ready. If it does not, write to us directly.','c.required':'Please fill in your name, a valid email and a message.',
      'c.side.t':'Already have access?','c.side.p':'Open the app and start talking to SHERZ right away.','c.side.mail':'Or email us:'
    },
    uz: {
      'nav.home':'Bosh sahifa','nav.about':'Biz haqimizda','nav.contact':'Aloqa','nav.open':'SHERZ’ni ochish','nav.menu':'Menyu',
      'home.title':'SHERZ — sizni haqiqatan tanigan sun’iy intellekt','home.desc':'SHERZ — muhim narsalarni eslab qoladigan, kayfiyatingizni tushunadigan, tilingizda gapiradigan va ishlaringizga yordam beradigan shaxsiy sun’iy intellekt.',
      'hero.eyebrow':'Yopiq beta','hero.title1':'Sizni','hero.title2':'haqiqatan tanigan AI',
      'hero.sub':'SHERZ muhim narsalarni eslab qoladi, kayfiyatingizni tushunadi, tilingizda gapiradi va ishlaringizga yordam beradi — har doim sizning ruxsatingiz bilan.',
      'hero.cta1':'SHERZ’ni ochish','hero.cta2':'Betaga qo‘shilish',
      'feat.title':'Oddiy chatbot emas','feat.sub':'Suhbatlaringiz, loyihalaringiz va kuningiz uchun bitta yordamchi — shablon asosida emas, aynan siz uchun.',
      'f1.t':'U sizni eslab qoladi','f1.p':'SHERZ siz uchun muhim narsalarni saqlaydi. Xotirangizni istalgan payt ko‘rishingiz, tahrirlashingiz va o‘chirishingiz mumkin.',
      'f2.t':'Kayfiyatni sezadi','f2.p':'Ohangga moslashgan javoblar: charchaganingizda xotirjam, shoshilganingizda aniq, shunchaki gaplashmoqchi bo‘lsangiz iliq.',
      'f3.t':'Sizning tilingiz','f3.p':'O‘zingiz o‘ylaydigan tilda yozing yoki gapiring. SHERZ shu tilda javob beradi — siz tilni almashtirsangiz, u ham almashtiradi.',
      'f4.t':'Rasm va videoni ko‘radi','f4.p':'Rasm yoki qisqa video yuboring va u haqida so‘rang. SHERZ ko‘radi, eshitadi va nima bo‘layotganini tushuntiradi.',
      'f5.t':'O‘z Work Space’ingiz','f5.p':'Ishingiz yoki o‘qishingiz uchun kerakli rollar va qoidalarni sozlang, ular orasida bir bosishda almashing.',
      'f6.t':'Faqat ruxsat bilan ish qiladi','f6.p':'SHERZ siz uchun biror ish qila olsa, avval reja ko‘rsatadi. Siz tasdiqlamaguncha hech narsa bajarilmaydi.',
      'how.title':'Qanday ishlaydi','how.sub':'Bir necha soniyada boshlang. SHERZdan qancha ko‘p foydalansangiz, u shuncha foydali bo‘ladi.',
      's1.t':'Gaplashing','s1.p':'Istalgan tilda yozing yoki gapiring. Kerak bo‘lsa rasm yoki video qo‘shing.',
      's2.t':'U o‘rganadi','s2.p':'SHERZ suhbatlaringizdan xotira yig‘adi. Nima qolishini o‘zingiz hal qilasiz.',
      's3.t':'U yordam beradi','s3.p':'Javoblar, matnlar, fayllar, rejalar — va sizning ruxsatingiz bilan amallar.',
      'trust.title':'Nazorat sizda','trust.sub':'Shaxsiy AI ishonchni qozonishi kerak. SHERZ mana shu qoidalarga asoslangan.',
      't1.b':'Avval ruxsat','t1.s':'Biror narsani o‘zgartiradigan amallar uchun aniq “ha” kerak.',
      't2.b':'Ko‘rinadigan xotira','t2.s':'SHERZ eslab qolgan hamma narsani ko‘rish, tahrirlash va o‘chirish mumkin.',
      't3.b':'Hamma uchun','t3.s':'Istalgan til, istalgan soha, istalgan kun — bitta kasb uchun mahsulot emas.',
      'cta.title':'SHERZ’ni bugunoq sinab ko‘ring','cta.p':'Yopiq betani bosqichma-bosqich ochyapmiz. Ilovani oching, salom ayting va fikringizni bildiring.',
      'foot.built':'Toshkent, O‘zbekistonda yaratilgan.','foot.rights':'© 2026 SHERZ. Barcha huquqlar himoyalangan.',
      'about.title':'Biz haqimizda — SHERZ','about.desc':'Hamma uchun shaxsiy AI — SHERZ’ning maqsadi, tamoyillari va rejalari.',
      'about.h1':'Hamma uchun shaxsiy AI','about.sub':'SHERZ bitta ishonchga asoslangan: AI yordamchi asbobdan ko‘ra ko‘proq sizning tarafingizdagi insonga o‘xshashi kerak.',
      'mission.t':'Maqsadimiz','mission.p1':'Ko‘pchilik AI yordamchilar suhbat tugashi bilan sizni unutadi, hammaga bir xil javob beradi va faqat bitta tilda ishlaydi. Biz buning aksini xohlaymiz: sizni taniydigan, sizga moslashadigan va qaysi sohada bo‘lishingizdan qat’i nazar sizning tilingizda ishlaydigan yordamchi.',
      'mission.p2':'SHERZ birinchi kundan global. U Toshkentda yaratilgan, lekin bitta davlat, bitta til yoki bitta kasb uchun emas.',
      'pr.title':'Biz nimaga ishonamiz','p1.t':'Hamma uchun','p1.p':'Har bir inson, til va ish turi a’lo darajadagi yordamchiga loyiq.',
      'p2.t':'Avvalo inson','p2.p':'Nima so‘raganingizni tushunish qanchalik muhim bo‘lsa, qanday his qilayotganingizni tushunish ham shunchalik muhim.',
      'p3.t':'Qaror sizniki','p3.p':'Ma’lumotlaringiz, xotirangiz, ruxsatingiz. SHERZ hech qachon orqangizdan ish qilmaydi.',
      'road.title':'Yo‘l xaritasi','road.now':'Hozir','road.next':'Keyingi','road.later':'Keyinroq',
      'r1':'Veb-ilova va yopiq beta — chat, ovoz, rasm va video','r2':'Google Play’da Android ilova','r3':'iOS ilova','r4':'Desktop yordamchi: SHERZ siz uchun yana ko‘proq ish qila oladi — sizning ruxsatingiz bilan',
      'who.title':'Kim yaratmoqda','who.name':'Bekzod','who.role':'Yaratuvchi va bosh dasturchi','who.p':'Bekzod SHERZ’ni Toshkentda yaratmoqda. U insonga o‘xshash va foydalanuvchini hurmat qiladigan yordamchilarni xohlaydi.',
      'contact.title':'Aloqa — SHERZ','contact.desc':'SHERZ betasiga qo‘shiling, savol bering yoki hamkorlik haqida yozing.',
      'c.h1':'Betaga qo‘shiling yoki salom yozing','c.sub':'O‘zingiz haqingizda qisqacha yozing. Har bir xabarni o‘qiymiz.',
      'c.name':'Ismingiz','c.email':'Elektron pochtangiz','c.topic':'Nima haqida yozyapsiz','c.msg':'Xabar',
      'c.o1':'Betaga kirish','c.o2':'Savol','c.o3':'Hamkorlik yoki investitsiya','c.o4':'Matbuot','c.o5':'Boshqa narsa',
      'c.send':'Xabarni yuborish','c.sending':'Yuborilmoqda…','c.ok':'Rahmat! Tez orada javob beramiz.','c.err':'Xatolik yuz berdi. Qayta urinib ko‘ring yoki to‘g‘ridan-to‘g‘ri yozing.',
      'c.mailto':'Pochta ilovangiz xabar tayyor holda ochilishi kerak. Ochilmasa, bizga to‘g‘ridan-to‘g‘ri yozing.','c.required':'Ismingizni, to‘g‘ri pochta manzilini va xabarni kiriting.',
      'c.side.t':'Allaqachon kirish bormi?','c.side.p':'Ilovani oching va SHERZ bilan hoziroq gaplashing.','c.side.mail':'Yoki pochtaga yozing:'
    },
    ru: {
      'nav.home':'Главная','nav.about':'О нас','nav.contact':'Контакты','nav.open':'Открыть SHERZ','nav.menu':'Меню',
      'home.title':'SHERZ — ИИ, который действительно вас знает','home.desc':'SHERZ — личный ИИ, который помнит важное, понимает ваше настроение, говорит на вашем языке и помогает в делах.',
      'hero.eyebrow':'Закрытая бета','hero.title1':'ИИ, который','hero.title2':'действительно вас знает',
      'hero.sub':'SHERZ помнит важное, понимает ваше настроение, говорит на вашем языке и помогает в делах — всегда с вашего согласия.',
      'hero.cta1':'Открыть SHERZ','hero.cta2':'Вступить в бету',
      'feat.title':'Не просто чат-бот','feat.sub':'Один помощник для разговоров, проектов и всего дня — созданный вокруг вас, а не вокруг шаблона.',
      'f1.t':'Он вас помнит','f1.p':'SHERZ хранит то, что важно для вас. Свою память можно посмотреть, изменить и удалить в любой момент.',
      'f2.t':'Чувствует настроение','f2.p':'Ответы с учётом тона: спокойнее, когда вы устали, чётче, когда спешите, теплее, когда хочется просто поговорить.',
      'f3.t':'Ваш язык','f3.p':'Пишите или говорите на языке, на котором думаете. SHERZ отвечает на нём же — и переключается вместе с вами.',
      'f4.t':'Видит фото и видео','f4.p':'Отправьте фото или короткое видео и задайте вопрос. SHERZ посмотрит, послушает и объяснит, что происходит.',
      'f5.t':'Ваше рабочее пространство','f5.p':'Настройте роли и правила под свою работу или учёбу и переключайтесь между ними одним касанием.',
      'f6.t':'Действует только с вашего «да»','f6.p':'Если SHERZ может что-то сделать за вас, он сначала покажет план. Пока вы не подтвердите — ничего не произойдёт.',
      'how.title':'Как это работает','how.sub':'Начните за секунды. Чем больше вы пользуетесь SHERZ, тем полезнее он становится.',
      's1.t':'Говорите','s1.p':'Пишите или говорите на любом языке. При необходимости добавьте фото или видео.',
      's2.t':'Он учится','s2.p':'SHERZ собирает память из ваших разговоров. Что оставить — решаете вы.',
      's3.t':'Он помогает','s3.p':'Ответы, тексты, файлы, планы — и действия с вашего согласия.',
      'trust.title':'Контроль остаётся за вами','trust.sub':'Личный ИИ должен заслужить доверие. Вот принципы, на которых построен SHERZ.',
      't1.b':'Сначала согласие','t1.s':'Действия, что-то меняющие, выполняются только после вашего явного «да».',
      't2.b':'Память на виду','t2.s':'Всё, что помнит SHERZ, можно увидеть, изменить и удалить.',
      't3.b':'Для всех','t3.s':'Любой язык, любая сфера, любой день — это не продукт для одной профессии.',
      'cta.title':'Попробуйте SHERZ сегодня','cta.p':'Мы открываем закрытую бету постепенно. Откройте приложение, поздоровайтесь и расскажите, что думаете.',
      'foot.built':'Создано в Ташкенте, Узбекистан.','foot.rights':'© 2026 SHERZ. Все права защищены.',
      'about.title':'О нас — SHERZ','about.desc':'Миссия, принципы и планы SHERZ — личного ИИ для всех.',
      'about.h1':'Личный ИИ для всех','about.sub':'SHERZ построен на одной идее: ИИ-помощник должен быть не столько инструментом, сколько тем, кто на вашей стороне.',
      'mission.t':'Наша миссия','mission.p1':'Большинство ИИ-помощников забывают вас, как только чат закончен, отвечают всем одинаково и работают на одном языке. Мы хотим обратного: помощника, который знает вас, подстраивается под вас и работает на вашем языке — в любом деле.',
      'mission.p2':'SHERZ с первого дня глобален. Он создан в Ташкенте, но не для одной страны, одного языка или одной профессии.',
      'pr.title':'Во что мы верим','p1.t':'Универсальность','p1.p':'Каждый человек, язык и вид деятельности заслуживает отличного помощника.',
      'p2.t':'Человек прежде всего','p2.p':'Понимать, что вы чувствуете, так же важно, как понимать, о чём вы спрашиваете.',
      'p3.t':'Решаете вы','p3.p':'Ваши данные, ваша память, ваше согласие. SHERZ никогда не действует за вашей спиной.',
      'road.title':'Планы','road.now':'Сейчас','road.next':'Дальше','road.later':'Позже',
      'r1':'Веб-приложение и закрытая бета — чат, голос, фото и видео','r2':'Android-приложение в Google Play','r3':'Приложение для iOS','r4':'Десктоп-помощник: больше действий, которые SHERZ сделает за вас, с вашего согласия',
      'who.title':'Кто за этим стоит','who.name':'Бекзод','who.role':'Создатель и ведущий разработчик','who.p':'Бекзод создаёт SHERZ в Ташкенте. Ему важны помощники, которые ощущаются живыми и уважают пользователей.',
      'contact.title':'Контакты — SHERZ','contact.desc':'Вступите в бету SHERZ, задайте вопрос или напишите о сотрудничестве.',
      'c.h1':'Вступите в бету или просто напишите','c.sub':'Расскажите немного о себе. Мы читаем каждое сообщение.',
      'c.name':'Ваше имя','c.email':'Ваш email','c.topic':'Тема обращения','c.msg':'Сообщение',
      'c.o1':'Доступ к бете','c.o2':'Вопрос','c.o3':'Сотрудничество или инвестиции','c.o4':'Пресса','c.o5':'Другое',
      'c.send':'Отправить','c.sending':'Отправляем…','c.ok':'Спасибо! Мы скоро ответим.','c.err':'Что-то пошло не так. Попробуйте ещё раз или напишите нам напрямую.',
      'c.mailto':'Почтовое приложение должно открыться с готовым письмом. Если нет — напишите нам напрямую.','c.required':'Укажите имя, корректный email и сообщение.',
      'c.side.t':'Уже есть доступ?','c.side.p':'Откройте приложение и начните говорить с SHERZ прямо сейчас.','c.side.mail':'Или напишите на почту:'
    }
  };
  var LANGS = ['en', 'uz', 'ru'];
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }
  function pick() {
    var q = (new URLSearchParams(location.search).get('lang') || '').slice(0, 2).toLowerCase();
    if (LANGS.indexOf(q) > -1) return q;
    var s = store('sherz_site_lang'); if (LANGS.indexOf(s) > -1) return s;
    var n = ((navigator.language || 'en') + '').slice(0, 2).toLowerCase();
    return LANGS.indexOf(n) > -1 ? n : 'en';
  }
  function t(l, k) { return (T[l] && T[l][k]) || T.en[k] || ''; }
  function apply(l) {
    document.documentElement.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(l, el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (p) { var a = p.split(':'); if (a[1]) el.setAttribute(a[0].trim(), t(l, a[1].trim())); });
    });
    var d = document.querySelector('meta[name="description"]'); var dk = document.documentElement.getAttribute('data-desc');
    if (d && dk) d.setAttribute('content', t(l, dk));
    var tk = document.documentElement.getAttribute('data-title'); if (tk) document.title = t(l, tk);
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === l)); });
    store('sherz_site_lang', l);
  }
  var cur = pick();
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[data-app]').forEach(function (a) { a.href = CFG.appUrl || 'https://sherz.si'; });
    document.querySelectorAll('[data-mail]').forEach(function (a) { a.textContent = CFG.contactEmail || ''; a.href = 'mailto:' + (CFG.contactEmail || ''); });
    document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { cur = b.getAttribute('data-l'); apply(cur); }); });
    var mb = document.querySelector('.menu-btn'), nav = document.querySelector('nav.main');
    if (mb && nav) mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', String(o)); });
    apply(cur);
    var form = document.getElementById('contactForm');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var st = document.getElementById('formStatus'), f = new FormData(form);
      var name = String(f.get('name') || '').trim(), email = String(f.get('email') || '').trim(), msg = String(f.get('message') || '').trim();
      function say(k, c) { st.textContent = t(cur, k); st.className = 'status ' + (c || ''); }
      if (f.get('company')) return;                                            // honeypot for bots
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !msg) return say('c.required', 'err');
      var topicEl = form.elements.topic, topic = topicEl.options[topicEl.selectedIndex].text;
      if (CFG.formEndpoint) {
        say('c.sending');
        fetch(CFG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify({ name: name, email: email, topic: topic, message: msg }) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say('c.ok', 'ok'); })
          .catch(function () { say('c.err', 'err'); });
      } else {
        var body = msg + '\n\n— ' + name + ' <' + email + '>';
        location.href = 'mailto:' + (CFG.contactEmail || '') + '?subject=' + encodeURIComponent('SHERZ: ' + topic) + '&body=' + encodeURIComponent(body);
        say('c.mailto', 'ok');
      }
    });
  });
})();
