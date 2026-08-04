export const serviceCategories = [
    {
        title: 'Сайты',
        items: [
            { id: 'site_maket', name: 'Сайт по макету', price: 25000 },
            { id: 'site_excl', name: 'Эксклюзивный сайт', price: 35000 },
        ]
    },
    {
        title: 'Магазины',
        items: [
            { id: 'shop_std', name: 'Интернет-магазин (CMS)', price: 25000 },
            { id: 'shop_bitrix', name: 'Интернет-магазин 1С Битрикс', price: 60000 },
            { id: 'shop_bitrix_1c', name: 'Магазин 1С Битрикс + интеграция 1С', price: 85000 },
            { id: 'shop_ymarket', name: 'Интеграция с Яндекс Маркет', price: 25000 },
            { id: 'shop_pay', name: 'Платежная система', price: 10000 },
            { id: 'shop_ajax', name: 'Корзина на AJAX', price: 4000 },
            { id: 'shop_search', name: 'Поиск-фильтр на AJAX', price: 6000 },
            { id: 'shop_top', name: 'Топ товаров', price: 4000 },
            { id: 'shop_compare', name: 'Сравнение товаров', price: 4000 },
            { id: 'shop_fav', name: 'Избранные товары', price: 4000 },
        ]
    },
    {
        title: 'Мобильная версия и функционал',
        items: [
            { id: 'mob_site', name: 'Мобильная версия (сайт)', price: 15000 },
            { id: 'mob_shop', name: 'Мобильная версия (магазин)', price: 25000 },
            { id: 'func_sales', name: 'Панель продаж', price: 10000 },
            { id: 'func_anim', name: 'Функциональная анимация', price: 10000 },
            { id: 'func_turbo', name: 'Турбо-страница', price: 10000 },
        ]
    },
    {
        title: 'Программирование',
        items: [
            { id: 'prog_uniq', name: 'Уникальные системы', price: 100000 },
            { id: 'prog_speed', name: 'Оптимизация скорости', price: 8000 },
            { id: 'prog_mod', name: 'Разработка модулей', price: 10000 },
            { id: 'prog_calc', name: 'Калькуляторы', price: 8000 },
            { id: 'prog_api', name: 'Интеграция через API', price: 10000 },
            { id: 'prog_pdf', name: 'Генерация PDF', price: 4000 },
            { id: 'prog_parse', name: 'Парсинг сайтов', price: 5000 },
            { id: 'prog_sms', name: 'Подключение SMS', price: 10000 },
            { id: 'prog_email', name: 'Подключение E-mail', price: 8000 },
            { id: 'prog_meta', name: 'Микроразметка', price: 5000 },
            { id: 'prog_fix', name: 'Лечение сайта', price: 5000 },
            { id: 'prog_cap', name: 'Установка капчи', price: 2000 },
        ]
    },
    {
        title: 'Инструменты имиджа и представления',
        items: [
            { id: 'img_banner', name: 'Схемы и баннеры', price: 4000 },
            { id: 'img_slider', name: 'Слайдер с партнерами', price: 4000 },
            { id: 'img_reviews', name: 'Отзывы с админкой', price: 4000 },
            { id: 'img_video', name: 'Видеоряд на фон', price: 4000 },
            { id: 'img_info', name: 'Инфографика компании', price: 4000 },
            { id: 'img_spec', name: 'Презентация спецпредложений', price: 4000 },
            { id: 'img_price', name: 'Прайс-слайдер', price: 4000 },
            { id: 'img_card', name: 'Отрисовка карточки товара', price: 4000 },
        ]
    },
    {
        title: 'Контент',
        items: [
            { id: 'cont_page', name: 'Заполнение страниц (за ед.)', price: 250 },
            { id: 'cont_scan', name: 'Перенос со сканера', price: 500 },
            { id: 'cont_cat_s', name: 'Карточка каталога S', price: 50 },
            { id: 'cont_cat_m', name: 'Карточка каталога M', price: 100 },
            { id: 'cont_cat_l', name: 'Карточка каталога L', price: 150 },
            { id: 'cont_cat_xl', name: 'Карточка каталога XL', price: 300 },
        ]
    },
    {
        title: 'Реклама и SMM',
        items: [
            { id: 'adv_create', name: 'Создание РК (Яндекс/Google)', price: 7000 },
            { id: 'adv_lead', name: 'Ведение РК', price: 3500 },
            { id: 'smm_create', name: 'Создание сообщества', price: 10000 },
            { id: 'smm_post', name: 'Пост в соцсети', price: 1000 },
        ]
    },
    {
        title: 'Дизайн и Брендинг',
        items: [
            { id: 'des_viz', name: 'Визитка', price: 3000 },
            { id: 'des_buk', name: 'Буклеты', price: 8000 },
            { id: 'des_cal', name: 'Календари', price: 10000 },
            { id: 'des_fly', name: 'Флаеры', price: 1000 },
            { id: 'des_style', name: 'Фирменный стиль', price: 25000 },
            { id: 'des_logo', name: 'Логотип (без сайта)', price: 15000 },
        ]
    },
    {
        title: 'Спец. услуги',
        items: [
            { id: 'spec_anim', name: 'Анимация сайта', price: 10000 },
            { id: 'spec_trans_man', name: 'Ручной перевод сайта', price: 15000 },
            { id: 'spec_trans_auto', name: 'Авто-перевод сайта', price: 8000 },
            { id: 'spec_opt_board', name: 'Доски объявлений', price: 3000 },
        ]
    }
];