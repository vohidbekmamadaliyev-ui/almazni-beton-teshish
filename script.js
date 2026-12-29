document.addEventListener('DOMContentLoaded', () => {
  const translations = {
    uz: {
      pageTitle: 'Almazni beton teshish Samarqand | Vohidbek',
      metaDescription: 'Samarqandda almazni beton teshish, devor kesish, beton quyish, styajka va shuvoq ishlari. Qo‘ng‘iroq qiling yoki Telegram orqali yozing.',
      ogTitle: 'Almazni beton teshish Samarqand | Vohidbek',
      ogDescription: 'Samarqandda almazni beton teshish, devor kesish, beton quyish, styajka va shuvoq ishlari. Qo‘ng‘iroq qiling yoki Telegram orqali yozing.',
      twitterDescription: 'Samarqandda almazni beton teshish, devor kesish, beton quyish, styajka va shuvoq ishlari. Qo‘ng‘iroq qiling yoki Telegram orqali yozing.',
      ogLocale: 'uz_UZ',
      heroLabel: 'Samarqand bo‘ylab almazni beton teshish',
      heroTitle: 'Almazni beton teshish va qurilish ishlari',
      heroLead: 'Samarqand bo‘ylab. Beton va temir-betonda aniq teshiklar, devor kesish, beton quyish, styajka va shuvoq. Toza va aniq ish.',
      brandSub: 'Qurilish va ta’mirlash',
      heroCallLabel: 'Qo‘ng‘iroq qilish',
      heroTelegramLabel: 'Telegramga yozish',
      paymentButton: "💳 To'lov qilish",
      paymentTitle: "To'lov qilish",
      paymentDescription: "Summani kiriting, karta raqamini nusxalab Click ilovasidan o'tkazing",
      paymentAmountLabel: 'To‘lov summasi',
      paymentAmountPlaceholder: "Summa, so'm",
      paymentCardLabel: 'Karta raqami',
      paymentCopyCard: '📋 Karta raqamini nusxalash',
      paymentCopied: '✅ Nusxalandi',
      paymentAmountSummary: "Summa: {amount} so'm",
      paymentCopyAmountLabel: 'Summani nusxalash',
      paymentOpenClick: 'Click ilovasini ochish',
      paymentCloseLabel: 'Yopish',
      instagramLabel: 'Instagram',
      footerCopyright: 'Vohidbek — qurilish va ta’mirlash xizmatlari (Samarqand bo‘ylab)',
      highlightOneTitle: 'Aniq kelishuv',
      highlightOneDesc: 'Ish turi va hajmi oldindan aniqlashtiriladi',
      highlightTwoTitle: 'Mas’uliyatli yondashuv',
      highlightTwoDesc: 'Har bir buyurtma bo‘yicha bevosita aloqa',
      highlightThreeTitle: 'Samarqand bo‘ylab',
      highlightThreeDesc: 'Shahar va viloyatda kelishilgan holda xizmat',
      navBenefits: 'Afzalliklar',
      navServices: 'Xizmatlar',
      navGallery: 'Ishlar',
      navProcess: 'Ish jarayoni',
      navReviews: 'Mijozlar fikri',
      navOrder: 'Buyurtma',
      navFaq: 'Savollar',
      benefitsEyebrow: 'Ishga yondashuv',
      benefitsTitle: 'Reja asosida, mas’uliyat bilan bajariladigan ish',
      benefitsDescription: 'Buyurtma tafsilotlari, ish hajmi va narx xizmat boshlanishidan oldin kelishib olinadi.',
      benefitOneTitle: 'Kelishilgan ish hajmi',
      benefitOneDescription: 'Xizmat turi va bajariladigan ish buyurtmadan oldin aniqlashtiriladi.',
      benefitTwoTitle: 'To‘g‘ridan-to‘g‘ri aloqa',
      benefitTwoDescription: 'Savol, manzil va qulay vaqtni usta bilan bevosita kelishasiz.',
      benefitThreeTitle: 'Turli xizmatlar',
      benefitThreeDescription: 'Beton va pardozlashdan elektrik, santexnik hamda ta’mirlashgacha.',
      benefitFourTitle: 'Oldindan kelishilgan narx',
      benefitFourDescription: 'Narx obyekt, ish sharoiti va hajmiga qarab buyurtmachi bilan kelishiladi.',
      servicesEyebrow: 'Xizmat turlari',
      servicesTitle: 'Qurilish va ta’mirlash xizmatlari',
      servicesDescription: 'Har bir ish turi bo‘yicha maslahat va buyurtma uchun qo‘ng‘iroq qiling yoki Telegram orqali yozing.',
      serviceGalleryEyebrow: 'Xizmatlar bo‘yicha galereya',
      serviceGalleryTitle: 'Haqiqiy ishlar va bajarilish jarayoni',
      serviceGalleryDescription: 'Taqdim qilingan ish rasmlari mos xizmatlar bo‘yicha saralangan.',
      galleryLink: 'Galereyani ko‘rish',
      phaseStart: 'Ish boshlanishi',
      phaseProcess: 'Ish jarayoni',
      phaseResult: 'Tayyor natija',
      existingPhoto: 'Mavjud ish fotosurati',
      legacyGalleryEyebrow: 'Ishlardan fotosuratlar',
      legacyGalleryTitle: 'Mavjud loyiha fotosuratlari',
      legacyGalleryDescription: 'Sahifadagi avvalgi ish fotosuratlari saqlangan. Kattaroq ko‘rish uchun rasm ustiga bosing.',
      galleryProcessTitle: 'Ish jarayoni',
      legacyGalleryOneTitle: 'Devorni gorizontal teshish',
      legacyGalleryOneDescription: 'Olmosli uskuna bilan bajarilgan ish',
      legacyGalleryTwoTitle: 'Vertikal burg‘ulash',
      legacyGalleryTwoDescription: 'Pol, plita va poydevor ishlari',
      processEyebrow: 'Qanday ishlaymiz?',
      processTitle: 'Buyurtmadan ish yakunigacha — 3 qadam',
      processDescription: 'Xizmat va ish tafsilotlarini oldindan kelishib, jarayonni sodda tashkil qilamiz.',
      processStepOneTitle: 'Murojaat va maslahat',
      processStepOneDescription: 'Qaysi xizmat kerakligini, manzil va ish haqida ma’lumotni telefon yoki Telegram orqali yuboring.',
      processStepTwoTitle: 'Hajm va narxni kelishish',
      processStepTwoDescription: 'Obyekt va ish tafsilotlarini ko‘rib, narx hamda qulay vaqtni oldindan muhokama qilamiz.',
      processStepThreeTitle: 'Ishni bajarish',
      processStepThreeDescription: 'Kelishilgan xizmatni Samarqand shahri va viloyati bo‘ylab bajarib topshiramiz.',
      orderEyebrow: 'Tezkor buyurtma',
      orderTitle: 'Xizmat haqida ma’lumot yuboring',
      orderDescription: 'Xizmatni tanlab, manzil va ish tafsilotlarini yozing. Tayyor xabar Telegram orqali yuboriladi.',
      formServiceLabel: 'Xizmat turi',
      serviceDiamondForm: 'Olmosli beton teshish',
      serviceWallForm: 'Devor kesish',
      serviceConcreteForm: 'Beton quyish',
      servicePlasterForm: 'Shuvoq qilish',
      serviceScreedForm: 'Styajka qilish',
      serviceBlockForm: 'Blok terish',
      serviceBrickForm: 'G‘isht terish',
      serviceElectricalForm: 'Elektrik ishlari',
      servicePlumbingForm: 'Santexnik ishlari',
      serviceGeneralForm: 'Universal qurilish va ta’mirlash',
      formMaterialLabel: 'Material yoki ish sharoiti',
      formMaterialPlaceholder: 'Masalan: beton, g‘isht, xona ichidagi ish...',
      formSizeLabel: 'Taxminiy o‘lcham yoki ish hajmi',
      formSizePlaceholder: 'Masalan: 2 xona, 10 m², 100 mm...',
      formCountLabel: 'Taxminiy ish hajmi',
      formCountPlaceholder: 'Masalan: 2 ta teshik yoki 15 m²',
      formLocationLabel: 'Manzil (Samarqand bo‘ylab)',
      formLocationPlaceholder: 'Masalan: Samarqand shahri, Urgut, Pastdarg‘om...',
      formNoteLabel: 'Qo‘shimcha izoh (ixtiyoriy)',
      formNotePlaceholder: 'Ish hajmi, obyekt yoki qulay vaqt haqida yozing...',
      formPriceTitle: 'Narx ish turi va hajmiga qarab kelishiladi.',
      formPriceDescription: 'Yakuniy narx obyekt, ish sharoiti va bajariladigan ishlar hajmiga bog‘liq.',
      faqEyebrow: 'Ko‘p so‘raladigan savollar',
      faqTitle: 'Buyurtmadan oldin bilish foydali',
      faqOneQuestion: 'Qaysi hududlarda xizmat ko‘rsatasiz?',
      faqOneAnswer: 'Samarqand shahri va viloyati bo‘ylab manzil va vaqtni oldindan kelishib xizmat ko‘rsatamiz.',
      faqTwoQuestion: 'Qaysi qurilish va ta’mirlash xizmatlariga buyurtma berish mumkin?',
      faqTwoAnswer: 'Beton, suvoq, styajka, blok va g‘isht terish, elektrik, santexnik hamda universal ta’mirlash xizmatlari mavjud.',
      faqThreeQuestion: 'Narx qanday belgilanadi?',
      faqThreeAnswer: 'Narx xizmat turi, ish hajmi, obyekt sharoiti va manzilga qarab buyurtmachi bilan kelishiladi.',
      faqFourQuestion: 'Ishni qanday buyurtma qilaman?',
      faqFourAnswer: 'Telefon qiling yoki Telegram orqali xizmat nomi, obyekt manzili va ish tafsilotlarini yuboring.',
      contactTitle: 'Qurilish yoki ta’mirlash ishlarini boshlaymizmi?',
      contactArea: 'Samarqand shahri va viloyati bo‘ylab',
      contactDescription: 'xizmat ko‘rsatamiz. Maslahat yoki buyurtma uchun qo‘ng‘iroq qiling yoxud Telegram orqali ish tafsilotlarini yuboring.',
      legacyServiceGroup: 'Qo‘shimcha ish turlari',
      legacyVentilation: 'Ventilyatsiya / vityajka',
      legacyAirConditioning: 'Konditsioner trassasi',
      legacyPlumbing: 'Santexnika / kanalizatsiya quvuri',
      legacyElectrical: 'Elektr kabel / kommunikatsiya',
      legacyFoundation: 'Poydevor (fundament) teshish',
      legacyOther: 'Boshqa turdagi teshish',
      messageGreeting: 'Assalomu alaykum, Vohidbek!',
      messageRequest: 'Xizmat bo‘yicha ma’lumot olmoqchi edim:',
      messageService: 'Xizmat turi',
      messageMaterial: 'Material / sharoit',
      messageSize: 'Taxminiy o‘lcham',
      messageQuantity: 'Taxminiy miqdor',
      messageLocation: 'Manzil',
      messageNote: 'Izoh',
      messagePriceQuestion: 'Narxi va qachon kela olishingizni ayta olasizmi?',
      menuOpen: 'Menyuni ochish',
      menuClose: 'Menyuni yopish',
      switchToRussian: 'Rus tiliga o‘tish',
      switchToUzbek: 'O‘zbek tiliga o‘tish',
      summaryLabel: 'Tayyor so‘rov matni',
      summaryTitle: 'Tayyor xabar',
      summaryDescription: 'Tayyor xabarni Telegram orqali yuboring, nusxalang yoki telefon qiling:',
      telegramSend: 'Telegramga yuborish',
      copyMessage: 'Xabarni nusxalash',
      copyInstagram: 'Nusxalab Instagramni ochish',
      callLabel: 'Qo‘ng‘iroq: +998 99 771 91 39',
      copySuccess: 'Matn nusxalandi. Endi uni xabarga joylashingiz mumkin.',
      copyFailure: 'Nusxalab bo‘lmadi, matnni qo‘lda belgilang.',
      instagramReady: 'Matn nusxalandi — Instagram ochilmoqda, xabarga joylab yuboring.',
      reviewsEyebrow: 'Mijozlar fikri',
      reviewsTitle: 'Haqiqiy mijozlar fikri',
      reviewsEmpty: 'Hozircha e’lon qilish uchun tasdiqlangan fikrlar yo‘q. Haqiqiy mijozlar fikrlari kelib tushgach, shu yerda joylanadi.'
    },
    ru: {
      pageTitle: 'Алмазное бурение бетона в Самарканде | Вохидбек',
      metaDescription: 'Алмазное бурение бетона, резка стен, заливка бетона, стяжка и штукатурка в Самарканде. Позвоните или напишите в Telegram.',
      ogTitle: 'Алмазное бурение бетона Самарканд | Вохидбек',
      ogDescription: 'Алмазное бурение бетона, резка стен, заливка бетона, стяжка и штукатурка в Самарканде. Позвоните или напишите в Telegram.',
      twitterDescription: 'Алмазное бурение бетона, резка стен, заливка бетона, стяжка и штукатурка в Самарканде. Позвоните или напишите в Telegram.',
      ogLocale: 'ru_RU',
      heroLabel: 'Алмазное бурение бетона по Самарканду',
      heroTitle: 'Алмазное бурение бетона и строительные работы',
      heroLead: 'По Самарканду. Точные отверстия в бетоне и железобетоне, резка стен, заливка бетона, стяжка и штукатурка. Чистая и точная работа.',
      brandSub: 'Строительство и ремонт',
      heroCallLabel: 'Позвонить',
      heroTelegramLabel: 'Написать в Telegram',
      paymentButton: '💳 Оплата',
      paymentTitle: 'Оплата',
      paymentDescription: 'Введите сумму, скопируйте номер карты и переведите через Click',
      paymentAmountLabel: 'Сумма платежа',
      paymentAmountPlaceholder: 'Сумма, сум',
      paymentCardLabel: 'Номер карты',
      paymentCopyCard: '📋 Скопировать номер карты',
      paymentCopied: '✅ Скопировано',
      paymentAmountSummary: 'Сумма: {amount} сум',
      paymentCopyAmountLabel: 'Скопировать сумму',
      paymentOpenClick: 'Открыть приложение Click',
      paymentCloseLabel: 'Закрыть',
      instagramLabel: 'Instagram',
      footerCopyright: 'Вохидбек — строительные и ремонтные услуги (Самарканд)',
      highlightOneTitle: 'Чёткая договорённость',
      highlightOneDesc: 'Вид и объём работ согласуем заранее',
      highlightTwoTitle: 'Ответственный подход',
      highlightTwoDesc: 'Прямая связь по каждому заказу',
      highlightThreeTitle: 'По Самарканду',
      highlightThreeDesc: 'Выезд по городу и области по договорённости',
      navBenefits: 'Преимущества',
      navServices: 'Услуги',
      navGallery: 'Работы',
      navProcess: 'Этапы работ',
      navReviews: 'Отзывы',
      navOrder: 'Заказать',
      navFaq: 'Вопросы',
      benefitsEyebrow: 'Наш подход',
      benefitsTitle: 'Работа по плану и с ответственностью',
      benefitsDescription: 'Детали заказа, объём и стоимость согласуются до начала работ.',
      benefitOneTitle: 'Согласованный объём',
      benefitOneDescription: 'До заказа уточняем вид услуги и перечень работ.',
      benefitTwoTitle: 'Прямая связь',
      benefitTwoDescription: 'Обсудите вопросы, адрес и время напрямую с мастером.',
      benefitThreeTitle: 'Разные виды услуг',
      benefitThreeDescription: 'От бетонных и отделочных работ до электрики, сантехники и ремонта.',
      benefitFourTitle: 'Стоимость по договорённости',
      benefitFourDescription: 'Цена согласуется с заказчиком с учётом объекта и объёма работ.',
      servicesEyebrow: 'Наши услуги',
      servicesTitle: 'Строительство и ремонт',
      servicesDescription: 'Позвоните или напишите в Telegram, чтобы обсудить задачу и заказать любую услугу.',
      serviceGalleryEyebrow: 'Галерея по услугам',
      serviceGalleryTitle: 'Реальные работы и процесс выполнения',
      serviceGalleryDescription: 'Предоставленные фотографии распределены по соответствующим видам услуг.',
      galleryLink: 'Открыть галерею',
      phaseStart: 'Начало работ',
      phaseProcess: 'В процессе',
      phaseResult: 'Готовый результат',
      existingPhoto: 'Фото имеющейся работы',
      legacyGalleryEyebrow: 'Фотографии работ',
      legacyGalleryTitle: 'Фотографии имеющихся проектов',
      legacyGalleryDescription: 'Сохранили фотографии работ с прежней версии сайта. Нажмите на фото, чтобы увеличить.',
      galleryProcessTitle: 'Процесс работы',
      legacyGalleryOneTitle: 'Горизонтальное бурение стены',
      legacyGalleryOneDescription: 'Работа алмазным оборудованием',
      legacyGalleryTwoTitle: 'Вертикальное бурение',
      legacyGalleryTwoDescription: 'Работы по полу, плите и фундаменту',
      processEyebrow: 'Как мы работаем?',
      processTitle: 'От заказа до завершения — 3 шага',
      processDescription: 'Заранее согласуем услугу и детали, чтобы организовать работу просто и понятно.',
      processStepOneTitle: 'Обращение и консультация',
      processStepOneDescription: 'Напишите или позвоните: укажите нужную услугу, адрес и детали работы.',
      processStepTwoTitle: 'Согласование объёма и цены',
      processStepTwoDescription: 'Обсудим объект и детали, заранее согласуем стоимость и удобное время.',
      processStepThreeTitle: 'Выполнение работ',
      processStepThreeDescription: 'Выполним согласованную услугу по городу и области Самарканд.',
      orderEyebrow: 'Быстрый заказ',
      orderTitle: 'Отправьте информацию об услуге',
      orderDescription: 'Выберите услугу и укажите адрес и детали. Готовое сообщение можно отправить в Telegram.',
      formServiceLabel: 'Вид услуги',
      serviceDiamondForm: 'Алмазное бурение бетона',
      serviceWallForm: 'Резка стен',
      serviceConcreteForm: 'Заливка бетона',
      servicePlasterForm: 'Штукатурные работы',
      serviceScreedForm: 'Устройство стяжки',
      serviceBlockForm: 'Кладка блоков',
      serviceBrickForm: 'Кирпичная кладка',
      serviceElectricalForm: 'Электромонтажные работы',
      servicePlumbingForm: 'Сантехнические работы',
      serviceGeneralForm: 'Комплексное строительство и ремонт',
      formMaterialLabel: 'Материал или условия работы',
      formMaterialPlaceholder: 'Например: бетон, кирпич, работы внутри помещения...',
      formSizeLabel: 'Ориентировочный размер или объём работ',
      formSizePlaceholder: 'Например: 2 комнаты, 10 м², 100 мм...',
      formCountLabel: 'Примерный объём работ',
      formCountPlaceholder: 'Например: 2 отверстия или 15 м²',
      formLocationLabel: 'Адрес (по Самарканду)',
      formLocationPlaceholder: 'Например: город Самарканд, Ургут, Пастдаргом...',
      formNoteLabel: 'Дополнительная информация (необязательно)',
      formNotePlaceholder: 'Укажите объём работ, объект или удобное время...',
      formPriceTitle: 'Стоимость согласуется с учётом вида и объёма работ.',
      formPriceDescription: 'Итоговая цена зависит от объекта, условий и перечня работ.',
      faqEyebrow: 'Частые вопросы',
      faqTitle: 'Что полезно знать перед заказом',
      faqOneQuestion: 'В каких районах вы работаете?',
      faqOneAnswer: 'Работаем по городу и области Самарканд; адрес и время согласуем заранее.',
      faqTwoQuestion: 'Какие строительные и ремонтные услуги можно заказать?',
      faqTwoAnswer: 'Бетонные и отделочные работы, стяжку, кладку блоков и кирпича, электрику, сантехнику и комплексный ремонт.',
      faqThreeQuestion: 'Как определяется стоимость?',
      faqThreeAnswer: 'Цена согласуется с заказчиком с учётом услуги, объёма работ, условий объекта и адреса.',
      faqFourQuestion: 'Как оформить заказ?',
      faqFourAnswer: 'Позвоните или отправьте в Telegram название услуги, адрес объекта и описание работ.',
      contactTitle: 'Начнём строительные или ремонтные работы?',
      contactArea: 'По городу и области Самарканд',
      contactDescription: 'оказываем услуги. Для консультации или заказа позвоните либо отправьте детали работ в Telegram.',
      legacyServiceGroup: 'Дополнительные виды работ',
      legacyVentilation: 'Вентиляция / вытяжка',
      legacyAirConditioning: 'Трасса кондиционера',
      legacyPlumbing: 'Водопровод / канализация',
      legacyElectrical: 'Электрокабель / коммуникации',
      legacyFoundation: 'Бурение фундамента',
      legacyOther: 'Другие виды бурения',
      messageGreeting: 'Здравствуйте, Вохидбек!',
      messageRequest: 'Хотел(а) бы узнать об услуге:',
      messageService: 'Вид услуги',
      messageMaterial: 'Материал / условия',
      messageSize: 'Ориентировочный размер',
      messageQuantity: 'Примерный объём',
      messageLocation: 'Адрес',
      messageNote: 'Комментарий',
      messagePriceQuestion: 'Подскажите стоимость и когда сможете приехать?',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
      switchToRussian: 'Переключить на русский',
      switchToUzbek: 'Переключить на узбекский',
      summaryLabel: 'Текст заявки',
      summaryTitle: 'Готовое сообщение',
      summaryDescription: 'Отправьте сообщение через Telegram, скопируйте его или позвоните:',
      telegramSend: 'Отправить в Telegram',
      copyMessage: 'Скопировать сообщение',
      copyInstagram: 'Скопировать и открыть Instagram',
      callLabel: 'Позвонить: +998 99 771 91 39',
      copySuccess: 'Текст скопирован. Теперь вставьте его в сообщение.',
      copyFailure: 'Не удалось скопировать. Выделите и скопируйте текст вручную.',
      instagramReady: 'Текст скопирован — откроется Instagram, вставьте его в сообщение.',
      reviewsEyebrow: 'Отзывы клиентов',
      reviewsTitle: 'Отзывы реальных клиентов',
      reviewsEmpty: 'Пока нет подтверждённых отзывов для публикации. Разместим здесь отзывы настоящих клиентов, когда получим их.'
    }
  };

  const serviceCatalog = [
    {
      id: 'diamond-concrete-drilling',
      image: 'assets/concrete-core.jpg',
      imageAlt: {
        uz: 'Samarqandda beton teshish — beton yadro olingan olmosli burg‘ulash teshigi',
        ru: 'Алмазное бурение бетона в Самарканде — готовое отверстие с извлечённым керном'
      },
      title: { uz: 'Almazni (olmosli) beton teshish', ru: 'Алмазное бурение бетона' },
      description: {
        uz: 'Quvur, kabel, ventilyatsiya uchun. Diametr va beton qalinligiga qarab narx kelishiladi, aniq narx uchun qo‘ng‘iroq qiling.',
        ru: 'Для труб, кабелей и вентиляции. Цена зависит от диаметра и толщины бетона; точную стоимость уточняйте по телефону.'
      },
      photos: [
        { src: 'assets/ish-devor.jpg', stage: 'process', alt: { uz: 'Beton devorni olmosli uskuna bilan burg‘ulash jarayoni', ru: 'Алмазное бурение бетонной стены' } },
        { src: 'assets/concrete-core.jpg', stage: 'result', alt: { uz: 'Beton teshishdan keyingi silliq teshik va olingan beton yadro', ru: 'Готовое отверстие и извлечённый бетонный керн' } }
      ]
    },
    {
      id: 'wall-cutting',
      image: 'assets/wall-drilling.jpg',
      imageAlt: {
        uz: 'Samarqandda beton devorda olmosli uskuna bilan teshik ochish jarayoni',
        ru: 'Алмазное бурение отверстия в бетонной стене в Самарканде'
      },
      title: { uz: 'Devor kesish', ru: 'Резка стен' },
      description: {
        uz: 'Beton va g‘isht devorlarda eshik hamda texnik o‘tish joylarini kesish.',
        ru: 'Резка бетонных и кирпичных стен под двери и технические проёмы.'
      },
      photos: [
        { src: 'assets/ish-devor.jpg', stage: 'process', alt: { uz: 'Samarqandda beton devorda olmosli burg‘ulash jarayoni', ru: 'Алмазное бурение бетонной стены в Самарканде' } }
      ]
    },
    {
      id: 'concrete-pouring',
      image: 'assets/concrete-mix-preparation.webp',
      imageAlt: {
        uz: 'Samarqandda beton quyish uchun sement va to‘ldiruvchilarni aralashtirish',
        ru: 'Подготовка бетонной смеси для заливки в Самарканде'
      },
      title: { uz: 'Beton quyish', ru: 'Заливка бетона' },
      description: {
        uz: 'Beton qorishmasini tayyorlash, quyish va tekislash.',
        ru: 'Подготовка, заливка и выравнивание бетона.'
      },
      photos: [
        { src: 'assets/concrete-mix-guide.webp', stage: 'start', alt: { uz: 'Samarqandda beton quyish uchun qum, shag‘al, sement va suv tayyorlash', ru: 'Подготовка песка, щебня, цемента и воды для заливки бетона в Самарканде' } },
        { src: 'assets/concrete-mix-preparation.webp', stage: 'process', alt: { uz: 'Samarqandda beton qorishmasini tayyorlash jarayoni', ru: 'Приготовление бетонной смеси в Самарканде' } },
        { src: 'assets/concrete-surface-finishing.webp', stage: 'result', alt: { uz: 'Samarqandda quyilgan beton yuzasini tekislash va pardozlash', ru: 'Выравнивание и обработка залитой бетонной поверхности в Самарканде' } }
      ]
    },
    {
      id: 'plastering',
      image: 'assets/wall-plastering.webp',
      imageAlt: {
        uz: 'Samarqandda blok devorga suvoq surish jarayoni',
        ru: 'Штукатурка блочной стены в Самарканде'
      },
      title: { uz: 'Shuvoq qilish', ru: 'Штукатурные работы' },
      description: {
        uz: 'Devorlarni tekislash va sifatli shuvoq qilish.',
        ru: 'Выравнивание стен и штукатурка под отделку.'
      },
      photos: [
        { src: 'assets/wall-plastering.webp', stage: 'process', alt: { uz: 'Samarqandda qurilish ustasi blok devorga suvoq surmoqda', ru: 'Мастер наносит штукатурку на блочную стену в Самарканде' } }
      ]
    },
    {
      id: 'floor-screed',
      image: 'assets/concrete-surface-finishing.webp',
      imageAlt: {
        uz: 'Samarqandda beton yuzani tekislash va silliqlash jarayoni',
        ru: 'Выравнивание и заглаживание бетонной поверхности в Самарканде'
      },
      title: { uz: 'Styajka qilish', ru: 'Устройство стяжки' },
      description: {
        uz: 'Pol asosini tayyorlab, tekis sement styajka yotqizish.',
        ru: 'Подготовка основания и устройство ровной цементной стяжки.'
      },
      photos: [
        { src: 'assets/concrete-mix-preparation.webp', stage: 'process', alt: { uz: 'Samarqandda pol styajkasi uchun sement qorishmasini tayyorlash', ru: 'Приготовление цементной смеси для стяжки пола в Самарканде' } },
        { src: 'assets/concrete-surface-finishing.webp', stage: 'result', alt: { uz: 'Samarqandda tekislangan va pardozlanayotgan beton pol', ru: 'Выравнивание и отделка бетонного пола в Самарканде' } }
      ]
    },
    {
      id: 'block-laying',
      image: 'assets/concrete-block-laying.webp',
      imageAlt: {
        uz: 'Samarqandda qurilish obyektida blok devor terish jarayoni',
        ru: 'Кладка стены из строительных блоков на объекте в Самарканде'
      },
      title: { uz: 'Blok terish', ru: 'Кладка блоков' },
      description: {
        uz: 'Bloklardan devor va to‘siqlarni o‘lchamiga mos terish.',
        ru: 'Кладка стен и перегородок из блоков по размерам проекта.'
      },
      photos: [
        { src: 'assets/concrete-block-laying.webp', stage: 'process', alt: { uz: 'Samarqandda qurilish ustasi beton bloklarni terish jarayonida', ru: 'Каменщик укладывает бетонные блоки в Самарканде' } },
        { src: 'assets/wall-plastering.webp', stage: 'result', alt: { uz: 'Samarqandda blok devor suvoqdan keyin pardozlanmoqda', ru: 'Отделка блочной стены штукатуркой в Самарканде' } }
      ]
    },
    {
      id: 'bricklaying',
      image: 'assets/concrete-block-laying.webp',
      imageAlt: {
        uz: 'Samarqandda devor terish bo‘yicha qurilish ishlari',
        ru: 'Кладка стены на строительном объекте в Самарканде'
      },
      title: { uz: 'G‘isht terish', ru: 'Кирпичная кладка' },
      description: {
        uz: 'G‘ishtdan devor va to‘siqlarni puxta terish.',
        ru: 'Кладка кирпичных стен и перегородок.'
      },
      photos: [
        { src: 'assets/concrete-block-laying.webp', stage: 'process', alt: { uz: 'Samarqandda devor terish jarayoni', ru: 'Процесс кладки стены в Самарканде' } }
      ]
    },
    {
      id: 'electrical-work',
      image: 'assets/wall-drilling.jpg',
      imageAlt: {
        uz: 'Samarqandda elektr kommunikatsiyasi uchun beton devorda texnik teshik ochish',
        ru: 'Подготовка отверстия в бетонной стене для электрокоммуникаций в Самарканде'
      },
      title: { uz: 'Elektrik ishlari', ru: 'Электромонтажные работы' },
      description: {
        uz: 'Elektr simlarini tortish va rozetkalarni o‘rnatish.',
        ru: 'Прокладка электропроводки и установка розеток.'
      },
      photos: [
        { src: 'assets/wall-drilling.jpg', stage: 'process', alt: { uz: 'Samarqandda elektr kabeli o‘tadigan yo‘l uchun beton devorni olmosli burg‘ulash', ru: 'Алмазное бурение бетонной стены под проход электрокабеля в Самарканде' } }
      ]
    },
    {
      id: 'plumbing-work',
      image: 'assets/concrete-core.jpg',
      imageAlt: {
        uz: 'Samarqandda quvur kommunikatsiyasi uchun betonda dumaloq teshik ochish',
        ru: 'Круглое отверстие в бетоне под трубные коммуникации в Самарканде'
      },
      title: { uz: 'Santexnik ishlari', ru: 'Сантехнические работы' },
      description: {
        uz: 'Suv va kanalizatsiya quvurlari hamda jihozlarini o‘rnatish.',
        ru: 'Монтаж водопроводных и канализационных труб и оборудования.'
      },
      photos: [
        { src: 'assets/foundation-drilling.jpg', stage: 'process', alt: { uz: 'Samarqandda quvur kommunikatsiyasi uchun beton poydevorda olmosli burg‘ulash', ru: 'Алмазное бурение бетонного основания под трубные коммуникации в Самарканде' } },
        { src: 'assets/concrete-core.jpg', stage: 'result', alt: { uz: 'Samarqandda quvur o‘tkazish uchun betonda tayyor dumaloq teshik', ru: 'Готовое круглое отверстие в бетоне для прокладки трубы в Самарканде' } }
      ]
    },
    {
      id: 'general-construction',
      image: 'assets/concrete-block-laying.webp',
      imageAlt: {
        uz: 'Samarqandda qurilish va ta’mirlash — blok devor ustida ishlash',
        ru: 'Строительство и ремонт в Самарканде — работа с блочной стеной'
      },
      title: { uz: 'Universal qurilish va ta’mirlash', ru: 'Комплексное строительство и ремонт' },
      description: {
        uz: 'Turli qurilish, ta’mirlash va pardozlash ishlari.',
        ru: 'Строительные, ремонтные и отделочные работы.'
      },
      photos: [
        { src: 'assets/concrete-block-laying.webp', stage: 'process', alt: { uz: 'Samarqandda qurilish va ta’mirlash vaqtida blok devor terish', ru: 'Кладка блочной стены при строительстве и ремонте в Самарканде' } },
        { src: 'assets/wall-plastering.webp', stage: 'process', alt: { uz: 'Samarqandda qurilish obyektida devorga suvoq qilish', ru: 'Штукатурка стены на строительном объекте в Самарканде' } },
        { src: 'assets/concrete-surface-finishing.webp', stage: 'result', alt: { uz: 'Samarqandda qurilish obyektida beton yuzani tekislash', ru: 'Выравнивание бетонной поверхности на строительном объекте в Самарканде' } }
      ]
    }
  ];

  const renderServices = (language) => {
    const serviceList = document.getElementById('services-list');
    const galleries = document.getElementById('service-galleries-list');
    if (!serviceList || !galleries) return;

    const copy = translations[language];
    serviceList.innerHTML = serviceCatalog.map((service) => {
      const image = `<img src="${service.image}" alt="${service.imageAlt[language]}" width="1200" height="900" loading="lazy">`;
      return `<article class="service-card reveal">
        <div class="service-media">${image}</div>
        <div class="service-body">
          <h3>${service.title[language]}</h3>
          <p>${service.description[language]}</p>
          <a href="#gallery-${service.id}" class="service-link">${copy.galleryLink} →</a>
        </div>
      </article>`;
    }).join('');

    galleries.innerHTML = serviceCatalog.map((service) => {
      const stageCards = service.photos.map((photo) => {
        const caption = copy[`phase${photo.stage.charAt(0).toUpperCase()}${photo.stage.slice(1)}`];
        return `<figure class="service-gallery-stage">
          <button type="button" class="gallery-trigger" data-full="${photo.src}" data-caption="${service.title[language]} — ${caption}">
            <img src="${photo.src}" alt="${photo.alt[language]}" width="1200" height="900" loading="lazy">
          </button>
          <figcaption class="gallery-caption"><strong>${caption}</strong><span>${copy.existingPhoto}</span></figcaption>
        </figure>`;
      }).join('');

      return `<details class="service-gallery-item reveal" id="gallery-${service.id}">
        <summary><span>${service.title[language]}</span><span class="service-gallery-count">${service.photos.length ? service.photos.length : ''}</span></summary>
        <div class="service-gallery-content">
          <div class="service-gallery-stages">${stageCards}</div>
        </div>
      </details>`;
    }).join('');

    const linkedGallery = window.location.hash.startsWith('#gallery-')
      ? document.getElementById(window.location.hash.slice(1))
      : null;
    if (linkedGallery instanceof HTMLDetailsElement) linkedGallery.open = true;
  };

  const languageToggle = document.getElementById('language-toggle');
  const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
  let currentLanguage = requestedLanguage === 'ru' || (!requestedLanguage && localStorage.getItem('site-language') === 'ru') ? 'ru' : 'uz';
  const paymentModal = document.getElementById('paymentModal');
  const paymentBtn = document.getElementById('paymentBtn');
  const closePaymentBtn = document.getElementById('closePaymentBtn');
  const paymentAmount = document.getElementById('paymentAmount');
  const copyCardBtn = document.getElementById('copyCardBtn');
  const copyAmountBtn = document.getElementById('copyAmountBtn');
  const openClickBtn = document.getElementById('openClickBtn');
  let paymentCopyTimer;
  let cardCopied = false;
  let previousBodyOverflow = '';
  const formatAmount = (digits) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  const setLanguage = (language) => {
    currentLanguage = language;
    document.documentElement.lang = language;
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (!translations[language][key]) return;
      if (element.hasAttribute('placeholder')) {
        element.setAttribute('placeholder', translations[language][key]);
      } else if (element.classList.contains('hero-lead')) {
        element.innerHTML = translations[language][key];
      } else {
        element.textContent = translations[language][key];
      }
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
      const key = element.dataset.i18nAriaLabel;
      if (translations[language][key]) {
        element.setAttribute('aria-label', translations[language][key]);
      }
    });
    if (cardCopied && copyCardBtn) {
      copyCardBtn.textContent = translations[language].paymentCopied;
    }
    const paymentAmountSummary = document.getElementById('paymentAmountSummary');
    const paymentAmountText = document.getElementById('paymentAmountText');
    const amountDigits = paymentAmount?.value.replace(/\D/g, '') || '';
    if (paymentAmountSummary && paymentAmountText) {
      paymentAmountSummary.hidden = amountDigits.length === 0;
      paymentAmountText.textContent = amountDigits.length
        ? translations[language].paymentAmountSummary.replace('{amount}', formatAmount(amountDigits))
        : '';
    }
    const legacyServiceGroup = document.querySelector('#field-service optgroup');
    if (legacyServiceGroup) {
      legacyServiceGroup.label = translations[language].legacyServiceGroup;
    }
    renderServices(language);
    if (languageToggle) {
      languageToggle.textContent = language === 'uz' ? 'РУ' : 'UZ';
      languageToggle.setAttribute('aria-label', translations[language][language === 'uz' ? 'switchToRussian' : 'switchToUzbek']);
    }
    document.title = translations[language].pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', translations[language].metaDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', translations[language].ogTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', translations[language].ogDescription);
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', translations[language].ogLocale);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', translations[language].ogTitle);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', translations[language].twitterDescription);
    const localizedUrl = new URL(window.location.href);
    if (language === 'ru') localizedUrl.searchParams.set('lang', 'ru');
    else localizedUrl.searchParams.delete('lang');
    window.history.replaceState({}, '', localizedUrl);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', localizedUrl.origin + localizedUrl.pathname + localizedUrl.search);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', localizedUrl.origin + localizedUrl.pathname + localizedUrl.search);
    localStorage.setItem('site-language', language);
  };

  if (languageToggle) {
    languageToggle.addEventListener('click', () => {
      setLanguage(currentLanguage === 'uz' ? 'ru' : 'uz');
      updatePreview();
    });
  }
  setLanguage(currentLanguage);

  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fall back to the legacy copy method when clipboard access is unavailable.
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    } finally {
      textarea.remove();
    }
    return copied;
  };

  const openPaymentModal = () => {
    if (!paymentModal) return;
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    paymentModal.hidden = false;
    paymentAmount?.focus();
  };

  const closePaymentModal = () => {
    if (!paymentModal || paymentModal.hidden) return;
    paymentModal.hidden = true;
    document.body.style.overflow = previousBodyOverflow;
    paymentBtn?.focus();
  };

  if (paymentBtn && paymentModal) {
    paymentBtn.addEventListener('click', openPaymentModal);
    closePaymentBtn?.addEventListener('click', closePaymentModal);
    paymentModal.addEventListener('click', (event) => {
      if (event.target === paymentModal || event.target.classList.contains('payment-backdrop')) {
        closePaymentModal();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !paymentModal.hidden) closePaymentModal();
    });
  }

  if (paymentAmount) {
    paymentAmount.addEventListener('input', () => {
      const selectionStart = paymentAmount.selectionStart ?? paymentAmount.value.length;
      const digitsBeforeCursor = paymentAmount.value.slice(0, selectionStart).replace(/\D/g, '').length;
      const digits = paymentAmount.value.replace(/\D/g, '');
      const formatted = formatAmount(digits);
      paymentAmount.value = formatted;
      let cursor = 0;
      let countedDigits = 0;
      while (cursor < formatted.length && countedDigits < digitsBeforeCursor) {
        if (/\d/.test(formatted[cursor])) countedDigits += 1;
        cursor += 1;
      }
      paymentAmount.setSelectionRange(cursor, cursor);

      const summary = document.getElementById('paymentAmountSummary');
      const summaryText = document.getElementById('paymentAmountText');
      if (summary && summaryText) {
        summary.hidden = digits.length === 0;
        summaryText.textContent = digits.length
          ? translations[currentLanguage].paymentAmountSummary.replace('{amount}', formatAmount(digits))
          : '';
      }
    });
  }

  if (copyCardBtn) {
    copyCardBtn.addEventListener('click', async () => {
      const copied = await copyText('4466136952828508');
      if (!copied) return;
      cardCopied = true;
      copyCardBtn.textContent = translations[currentLanguage].paymentCopied;
      window.clearTimeout(paymentCopyTimer);
      paymentCopyTimer = window.setTimeout(() => {
        cardCopied = false;
        copyCardBtn.textContent = translations[currentLanguage].paymentCopyCard;
      }, 2000);
    });
  }

  if (copyAmountBtn && paymentAmount) {
    copyAmountBtn.addEventListener('click', async () => {
      await copyText(paymentAmount.value.replace(/\D/g, ''));
    });
  }

  if (openClickBtn) {
    openClickBtn.addEventListener('click', () => {
      window.location = 'clickuz://';
      window.setTimeout(() => {
        if (!document.hidden) window.open('https://click.uz', '_blank', 'noopener,noreferrer');
      }, 1500);
    });
  }

  // Sticky header shadow on scroll
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile navigation menu
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  const hamburgerIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
  const closeIcon = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>';

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !navLinks) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', translations[currentLanguage][isOpen ? 'menuClose' : 'menuOpen']);
    menuToggle.innerHTML = isOpen ? closeIcon : hamburgerIcon;
    navLinks.classList.toggle('is-open', isOpen);
  };

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // Interactive request message builder
  const form = document.getElementById('request-form');
  const preview = document.getElementById('message-preview');
  const copyBtn = document.getElementById('copy-message-btn');
  const igSendBtn = document.getElementById('ig-send-btn');
  const feedback = document.getElementById('copy-feedback');

  const fieldService = document.getElementById('field-service');
  const fieldMaterial = document.getElementById('field-material');
  const fieldDiameter = document.getElementById('field-diameter');
  const fieldCount = document.getElementById('field-count');
  const fieldLocation = document.getElementById('field-location');
  const fieldNote = document.getElementById('field-note');

  const buildMessage = () => {
    const service = fieldService.selectedOptions[0]?.textContent || fieldService.value;
    const material = fieldMaterial.value;
    const diameter = fieldDiameter.value;
    const count = fieldCount.value.trim();
    const location = fieldLocation.value.trim();
    const note = fieldNote.value.trim();

    const lines = [
      translations[currentLanguage].messageGreeting,
      translations[currentLanguage].messageRequest,
      '',
      `• ${translations[currentLanguage].messageService}: ${service}`,
    ];

    if (material) lines.push(`• ${translations[currentLanguage].messageMaterial}: ${material}`);
    if (diameter) lines.push(`• ${translations[currentLanguage].messageSize}: ${diameter}`);
    if (count) lines.push(`• ${translations[currentLanguage].messageQuantity}: ${count}`);
    if (location) lines.push(`• ${translations[currentLanguage].messageLocation}: ${location}`);
    if (note) lines.push(`• ${translations[currentLanguage].messageNote}: ${note}`);

    lines.push('', translations[currentLanguage].messagePriceQuestion);
    return lines.join('\n');
  };

  const tgSendBtn = document.getElementById('tg-send-btn');

  const updatePreview = () => {
    const msg = buildMessage();
    if (preview) {
      preview.textContent = msg;
    }
    if (tgSendBtn) {
      tgSendBtn.href = `https://t.me/Vohidbekmamadaliyev?text=${encodeURIComponent(msg)}`;
    }
  };

  const copyMessage = async () => {
    const text = buildMessage();
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.left = '-9999px';
      document.body.appendChild(helper);
      helper.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(helper);
      return ok;
    }
  };

  let feedbackTimer;
  const showFeedback = (text) => {
    if (!feedback) return;
    clearTimeout(feedbackTimer);
    feedback.textContent = text;
    feedbackTimer = setTimeout(() => {
      feedback.textContent = '';
    }, 3500);
  };

  if (form) {
    [fieldService, fieldMaterial, fieldDiameter, fieldCount, fieldLocation, fieldNote].forEach((el) => {
      el.addEventListener('input', updatePreview);
      el.addEventListener('change', updatePreview);
    });
    updatePreview();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const ok = await copyMessage();
      showFeedback(ok ? translations[currentLanguage].copySuccess : translations[currentLanguage].copyFailure);
    });
  }

  if (igSendBtn) {
    igSendBtn.addEventListener('click', async () => {
      const ok = await copyMessage();
      if (ok) {
        showFeedback(translations[currentLanguage].instagramReady);
      }
    });
  }

  // Subtle scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Gallery lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.removeAttribute('src');
    document.body.style.overflow = '';
  };

  document.addEventListener('click', (event) => {
    const btn = event.target.closest('.gallery-trigger');
    if (btn) {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = btn.dataset.full || '';
      lightboxImg.alt = btn.dataset.caption || '';
      lightboxCaption.textContent = btn.dataset.caption || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    }

    const galleryLink = event.target.closest('.service-link[href^="#gallery-"]');
    if (galleryLink) {
      const gallery = document.getElementById(galleryLink.hash.slice(1));
      if (gallery instanceof HTMLDetailsElement) gallery.open = true;
    }
  });

  if (lightbox) {
    lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // Dynamic footer year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
