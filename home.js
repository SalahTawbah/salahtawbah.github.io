// English content lives in the document so the site works without JavaScript.
(() => {
  const translations = {
    "ar": {
      "title": "SalahTawbah · دليل التوبة على iPhone",
      "description": "دليل خاص للتوبة والأدعية اليومية ووضع خطط بسيطة للمسلمين والمسلمات البالغين. قيد التطوير لأجهزة iPhone.",
      "skip": "تخطَّ إلى المحتوى",
      "mainNav": "التنقل الرئيسي",
      "overview": "نظرة عامة",
      "privacy": "الخصوصية",
      "support": "الدعم",
      "languages": "اللغة",
      "selected": "العربية",
      "status": "قيد التطوير",
      "headline": "مساحة هادئة",
      "accent": "للتوبة",
      "intro": "للمسلمين والمسلمات البالغين الراغبين في الرجوع إلى الله. تمهّل، واستغفر الله، واختر خطوتك التالية من دون الحاجة إلى تدوين ما حدث.",
      "explore": "تعرّف على التطبيق",
      "privacyLink": "خصوصيتك",
      "features": "داخل تطبيق SalahTawbah",
      "guideTitle": "خطوات التوبة",
      "guideBody": "أربع خطوات تسير فيها على مهل، من لحظة تأمّل إلى عزم صادق على التغيير.",
      "urgeTitle": "عند اشتداد الرغبة",
      "urgeBody": "جرّب خطوة بسيطة مثل إبعاد الهاتف عنك. إن لم تناسبك، اختر خطوة أخرى.",
      "dailyTitle": "أدعية وأذكار يومية",
      "dailyBody": "اقرأ الأدعية بالعربية مع معانيها ومصادرها، وأظهر النطق بالحروف اللاتينية إن شئت. استخدم عدّاد الأذكار من دون اتصال.",
      "planTitle": "خطط خاصة",
      "planBody": "حدّد ما ستفعله في المرّة القادمة. احتفظ بالخطة في ذهنك أو احفظها على جهاز iPhone مع حمايتها بقفل.",
      "faqTitle": "قبل البدء",
      "help": "انتقل إلى الدعم",
      "available": "متى يمكنني تنزيل التطبيق؟",
      "availability": "لا يزال تطبيق SalahTawbah قيد التطوير ولم يُطرح بعد في App Store. صُمّم لأجهزة iPhone التي تعمل بنظام iOS 17 أو أحدث، وسيتوفر بالإنجليزية والعربية والألمانية والفرنسية.",
      "offline": "هل أحتاج إلى حساب أو اتصال بالإنترنت؟",
      "offlineBody": "لا تحتاج إلى حساب في التطبيق. يمكنك استخدام دليل التوبة والأذكار اليومية والملاحظات الخاصة من دون اتصال. يتطلب الشراء واستعادة المشتريات اتصالًا بالإنترنت عبر App Store من Apple.",
      "saved": "أين تُحفظ ملاحظاتي؟",
      "savedBody": "تُحفظ فقط الملاحظات والخطط التي تختار حفظها، وتكون مشفّرة على جهاز iPhone هذا. لا تنتقل إلى هاتف جديد. قد يتمكّن أي شخص يعرف رمز دخول جهازك من فتحها.",
      "cost": "ما الميزات التي ستكون مجانية؟",
      "costBody": "سيبقى دليل التوبة والأذكار اليومية والملاحظات الخاصة وخطة واحدة متاحة مجانًا. يتيح الشراء لمرة واحدة خططًا إضافية وإجراءات بديلة ومراجعات على الجهاز، من دون اشتراك.",
      "policy": "سياسة الخصوصية",
      "footerNav": "معلومات إضافية"
    },
    "de": {
      "title": "SalahTawbah · Begleitung bei der Tawbah auf dem iPhone",
      "description": "Ein persönlicher Begleiter für Tawbah, tägliche Bittgebete und einfache Pläne für erwachsene Muslime. Für das iPhone in Entwicklung.",
      "skip": "Zum Inhalt",
      "mainNav": "Hauptnavigation",
      "overview": "Überblick",
      "privacy": "Datenschutz",
      "support": "Hilfe",
      "languages": "Sprache",
      "selected": "Deutsch",
      "status": "In Entwicklung",
      "headline": "Ein stiller Ort",
      "accent": "für Tawbah.",
      "intro": "Für erwachsene Musliminnen und Muslime, die zu Allah umkehren möchten. Halte inne, bitte um Vergebung und wähle deinen nächsten Schritt. Du musst nicht aufschreiben, was passiert ist.",
      "explore": "App entdecken",
      "privacyLink": "Deine Privatsphäre",
      "features": "Das bietet SalahTawbah",
      "guideTitle": "Schritte zur Tawbah",
      "guideBody": "Vier Schritte in deinem Tempo, vom Innehalten und Nachdenken bis zum aufrichtigen Vorsatz, etwas zu ändern.",
      "urgeTitle": "Bei starkem Drang",
      "urgeBody": "Probiere einen kleinen Schritt aus. Leg etwa dein Handy weg. Passt das gerade nicht, wähle eine andere Möglichkeit.",
      "dailyTitle": "Tägliche Praxis",
      "dailyBody": "Lies Bittgebete auf Arabisch mit Umschrift, Bedeutung und Quellen. Zähle deinen Dhikr auch offline.",
      "planTitle": "Private Pläne",
      "planBody": "Entscheide, was du beim nächsten Mal tust. Behalte deinen Plan im Kopf oder speichere ihn geschützt auf deinem iPhone.",
      "faqTitle": "Bevor du beginnst",
      "help": "Zur Hilfe",
      "available": "Wann kann ich die App herunterladen?",
      "availability": "SalahTawbah ist noch in Entwicklung und bisher nicht im App Store erhältlich. Die App ist für das iPhone ab iOS 17 konzipiert und wird auf Englisch, Arabisch, Deutsch und Französisch verfügbar sein.",
      "offline": "Brauche ich ein Konto oder eine Internetverbindung?",
      "offlineBody": "Du brauchst kein App-Konto. Die Anleitung, die tägliche Praxis und private Notizen funktionieren offline. Für Käufe und deren Wiederherstellung über den App Store von Apple ist eine Internetverbindung nötig.",
      "saved": "Wo werden meine Notizen gespeichert?",
      "savedBody": "Nur Notizen und Pläne, die du selbst speicherst, werden verschlüsselt auf diesem iPhone abgelegt. Sie werden nicht auf ein neues Gerät übertragen. Wer deinen Gerätecode kennt, kann sie möglicherweise öffnen.",
      "cost": "Was wird kostenlos sein?",
      "costBody": "Die Anleitung, die tägliche Praxis, private Notizen und ein Plan sind kostenlos. Mit einem einmaligen Kauf erhältst du weitere Pläne, alternative Handlungen und Rückblicke auf dem Gerät. Es gibt kein Abo.",
      "policy": "Datenschutzerklärung",
      "footerNav": "Weitere Informationen"
    },
    "fr": {
      "title": "SalahTawbah · Le repentir guidé sur iPhone",
      "description": "Un guide personnel pour le repentir, les invocations quotidiennes et les plans d’action des adultes musulmans. En développement pour iPhone.",
      "skip": "Aller au contenu",
      "mainNav": "Navigation principale",
      "overview": "Présentation",
      "privacy": "Confidentialité",
      "support": "Assistance",
      "languages": "Langue",
      "selected": "Français",
      "status": "En développement",
      "headline": "Un temps calme",
      "accent": "pour se repentir.",
      "intro": "Pour les adultes musulmans qui souhaitent revenir à Allah. Faites une pause, demandez pardon et choisissez votre prochaine action, sans avoir à écrire ce qui s’est passé.",
      "explore": "Découvrir l’app",
      "privacyLink": "Votre vie privée",
      "features": "Découvrir SalahTawbah",
      "guideTitle": "Le repentir guidé",
      "guideBody": "Avancez à votre rythme en quatre étapes, d’un temps de réflexion à la résolution sincère de changer.",
      "urgeTitle": "Quand l’envie surgit",
      "urgeBody": "Essayez un geste simple, comme mettre votre téléphone de côté. S’il ne vous convient pas, choisissez-en un autre.",
      "dailyTitle": "Pratique quotidienne",
      "dailyBody": "Lisez les invocations en arabe avec leur translittération, leur sens et leurs sources. Comptez vos formules de dhikr hors ligne.",
      "planTitle": "Plans privés",
      "planBody": "Décidez de ce que vous ferez la prochaine fois. Gardez votre plan en tête ou enregistrez-le sur votre iPhone en le protégeant par un verrouillage.",
      "faqTitle": "Avant de commencer",
      "help": "Accéder à l’assistance",
      "available": "Quand pourrai-je télécharger l’app ?",
      "availability": "SalahTawbah est en cours de développement et n’est pas encore sur l’App Store. L’app est conçue pour les iPhone sous iOS 17 ou version ultérieure. Elle sera disponible en anglais, arabe, allemand et français.",
      "offline": "Faut-il un compte ou une connexion Internet ?",
      "offlineBody": "Aucun compte n’est nécessaire dans l’app. Le guide, la pratique quotidienne et les notes privées fonctionnent hors ligne. L’achat et sa restauration passent par l’App Store d’Apple et nécessitent une connexion.",
      "saved": "Où sont conservées mes notes ?",
      "savedBody": "Seuls les plans et les notes que vous choisissez d’enregistrer sont conservés, sous forme chiffrée, sur cet iPhone. Ils ne sont pas transférés sur un nouveau téléphone. Toute personne qui connaît le code de l’appareil pourrait y accéder.",
      "cost": "Qu’est-ce qui sera gratuit ?",
      "costBody": "Le guide, la pratique quotidienne, les notes privées et un plan seront gratuits. Un achat unique donnera accès à plusieurs plans, à des actions de repli et à des bilans sur l’appareil, sans abonnement.",
      "policy": "Politique de confidentialité",
      "footerNav": "Informations complémentaires"
    }
  };
  const selected = new URLSearchParams(location.search).get("lang");
  const lang = Object.prototype.hasOwnProperty.call(translations, selected) ? selected : "en";
  const copy = translations[lang];
  if (copy) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = copy.title;
    document.querySelector('meta[name="description"]').content = copy.description;
    for (const element of document.querySelectorAll("[data-copy]")) {
      element.textContent = copy[element.dataset.copy];
    }
    for (const element of document.querySelectorAll("[data-label]")) {
      element.setAttribute("aria-label", copy[element.dataset.label]);
    }
    for (const anchor of document.querySelectorAll("a[data-page]")) {
      anchor.href = anchor.dataset.page + ".html?lang=" + lang;
    }
  }
  const menu = document.querySelector(".languages");
  menu.hidden = false;
  menu.querySelector('[hreflang="' + lang + '"]').setAttribute("aria-current", "true");
  document.addEventListener("click", event => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
  menu.addEventListener("focusout", event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  });
})();
