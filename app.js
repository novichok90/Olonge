const translations = {
    uz: {
        Home: "Bosh sahifa",
        Product: "Mahsulot", 
        Faq: "Savol va javoblar",
        Contact: "Aloqa",
        food_app: "Ovqatlanish ilovasi",
        hungry_text: "Nega och qolasiz, qachonki Bella Onojie ilovasidan zakaz qilishiz mumkin bo'lganda",
        download_app: "Ilovani yuklab oling",
        playstore: "O'yin do'koni",
        store: "Ilovalar do'koni",
        app_work: "Ilova qanday ishlaydi",
        step1: "Akkount yarating",
        step2: "Akkount yarating/ oldingi kirgan akkountga kiring",
        step3: "Sizning elektron pochtangiz va kerakli parolingiz bilan hisob yaratiladi",
        explore: "Turlarni o'rganing",
        shopping: "Sevimli taomlaringizni issiq qilib xarid qiling.",
        shop_meall: "Sevimli taomlaringiz yoki ichimliklaringizni xarid qiling va uni qilishdan zavqlaning.",
        checkout: "Tekshirish",
        delivered: "Siz tekshirishni tugatganingizda va uni etkazib berishni oling.",
        done: "Siz tekshirishni tugatganingizda va uni etkazib berishni oling osonlik bilan.",
        available: "Sevimli do'koningizda mavjud. Premium tajribangizni hozir boshlang",
        copyright: "Muallif 2020 Bella Onojie.com"

    },
    en: {
        Home: "Home",
        Product: "Product",
        Faq: "FAQ",
        Contact: "Contact",
        food_app: "Food App",
        hungry_text: "Why stay hungry when you can order from Bella Onojie",
        download_app: "Download the app",
        playstore: "Playstore",
        store: "App Store",
        app_work: "How the app works",
        step1: "Create an account",
        step2: "Create an account / log into an existing account",
        step3: "Your email and desired password will be used to create your account",
        explore: "Explore varieties",
        shopping: "Shop for your favorites meal as e dey hot.",
        shop_meall: "Shop for your favorite meals or drinks and enjoy while doing it.",
        checkout: "Checkout",
        delivered: "When you done check out and get it delivered.",
        done: "When you done check out and get it delivered with ease.",
        available: "Available in your favorite store. Start your premium experience now",
        copyright: "Copyright 2020 Bella Onojie.com"

    },
    ru: {
        Home: "Главная",
        Product: "Продукты",
        Faq: "Вопросы и ответы",
        Contact: "Контакты",
        food_app: "Приложение для еды",
        hungry_text: "Зачем оставаться голодным, если вы можете заказать из Bella Onojie",
        download_app: "Скачать приложение",
        playstore: "Магазин для игр",
        store: "Магазин для приложений",
        app_work: "Как работает приложение",
        step1: "Создайте аккаунт",
        step2: "Создайте аккаунт / войдите в существующий аккаунт",
        step3: "Ваш адрес электронной почты и желаемый пароль будут использоваться для создания вашей учетной записи",
        explore: "исследуйте сорта",
        shopping: "Заказывайте свои любимые блюда, пока они горячие.",
        shop_meall: "Покупайте любимые блюда или напитки и наслаждайтесь процессом.",
        checkout: "Оформить заказ",
        delivered: "Когда вы закончите оформление заказа и получите его доставленным.",
        done: "Когда вы закончите оформление заказа и получите его доставленным с легкостью.",
        available: "Доступно в вашем любимом магазине. Начните свой премиальный опыт сейчас",
        copyright: "Авторское право 2020 Bella Onojie.com"
    }
};

function changeLanguage() {
    let selectedLang = document.getElementById("languageSelect").value;
    let elements = document.querySelectorAll("[data-lang]");
    
    elements.forEach(function(el) {
        let key = el.getAttribute("data-lang");
        if (translations[selectedLang] && translations[selectedLang][key]) {
            el.innerHTML = translations[selectedLang][key];
        }
    });
}
let toggleBtn = document.getElementById("toggle-mode")
toggleBtn.addEventListener("click", function () {
    if (document.body.style.backgroundColor === "black") {
        document.body.style.backgroundColor = "white"
        document.body.style.color = "black"
    } else {
        document.body.style.backgroundColor = "black"
        document.body.style.color = "white"
    }
})