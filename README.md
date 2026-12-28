# Альма · Москва

Ресторан в Научной долине МГУ и площадка для мероприятий в Сколково.

20 страниц с четырёх сайтов. В [меню](pages/restaurant/mainmenu.md) 259 позиций, включая напитки. Цены указаны в рублях. Для нескольких объёмов порядок цен сохранён.

[Меню JSON](data/menu.json) · [Услуги](data/services.json) · [Цены на мероприятия и условия](data/prices.json) · [Контакты по страницам](data/contacts.json) · [Сайты и адреса](data/restaurants.json) · [Все страницы](data/pages.json)

[Краткий указатель для ИИ](llms.txt) · [Полные тексты](llms-full.txt)

## Ресторан в Научной долине МГУ

Москва, Раменский бульвар, 1

tel:+79039691525 · https://t.me/almarestmsk · mailto:alma.rest2024@gmail.com · https://t.me/+79039691525

- [Альма — ресторан современной кухни в Москве · Научная долина МГУ](https://almarestaurant.ru/) · [Текст](pages/restaurant/home.md)
- [Alma — Modern Restaurant in Moscow · MSU Science Valley](https://almarestaurant.ru/eng) · [Текст](pages/restaurant/eng.md)
- [Меню — ресторан Альма · Научная долина МГУ](https://almarestaurant.ru/mainmenu) · [Текст](pages/restaurant/mainmenu.md)
- [Новости и пресса о ресторане «Альма» — РБК, Афиша, Chef.ru](https://almarestaurant.ru/news) · [Текст](pages/restaurant/news.md)
- [Политика конфиденциальности](https://almarestaurant.ru/privacy) · [Текст](pages/restaurant/privacy.md)
- [Privacy policy](https://almarestaurant.ru/privacyeng) · [Текст](pages/restaurant/privacyeng.md)
- [Альма](https://almarestaurant.ru/rus/main) · [Текст](pages/restaurant/rus-main.md)

## Банкеты и мероприятия

Москва, Раменский бульвар, 1

https://t.me/Restoran_Alma · tel:79686811311 · mailto:alma.rest2024@gmail.com

- [Альма — банкеты и мероприятия в Москве · Научная долина МГУ](https://events.almarestaurant.ru/) · [Текст](pages/events/home.md)
- [Alma — Banquets & Events in Moscow · MSU Science Valley](https://events.almarestaurant.ru/eng) · [Текст](pages/events/eng.md)
- [Свадьба в ресторане «Альма» в Москве · Залы до 250 гостей](https://events.almarestaurant.ru/wedding) · [Текст](pages/events/wedding.md)
- [Корпоратив в ресторане «Альма» · Фуршеты и банкеты в Москве](https://events.almarestaurant.ru/corporate) · [Текст](pages/events/corporate.md)
- [Банкетный зал «Альма» в Москве · Семейные праздники и события](https://events.almarestaurant.ru/banquet) · [Текст](pages/events/banquet.md)
- [Аренда банкетного зала в Москве — ресторан «Альма» · МГУ](https://events.almarestaurant.ru/rent) · [Текст](pages/events/rent.md)
- [Бизнес-мероприятия в «Альме» · Конференции, обеды, кофе-брейки](https://events.almarestaurant.ru/business) · [Текст](pages/events/business.md)
- [Политика конфиденциальности](https://events.almarestaurant.ru/privacy) · [Текст](pages/events/privacy.md)

## Деловые мероприятия

Москва, Раменский бульвар, 1

tel:+79039691525 · https://t.me/Restoran_Alma · mailto:alma.rest2024@gmail.com

- [Альма — корпоративные мероприятия](https://businessevent.almarestaurant.ru/) · [Текст](pages/businessevent/home.md)
- [Политика конфиденциальности — Альма](https://businessevent.almarestaurant.ru/privacy.html) · [Текст](pages/businessevent/privacy.md)

## Альма в Сколково

Москва, Большой бульвар, 42, стр. 1

tel:79037968744 · https://t.me/Restoran_Alma · mailto:Alma.skolkovo@gmail.com

- [Мероприятия в ресторане Альма · Сколково](https://almatechnopark.ru/) · [Текст](pages/technopark/home.md)
- [Праздники в ресторане Альма · Сколково](https://almatechnopark.ru/celebration.html) · [Текст](pages/technopark/celebration.md)
- [Политика конфиденциальности — Альма](https://almatechnopark.ru/privacy.html) · [Текст](pages/technopark/privacy.md)

## Обновление

GitHub Actions ежедневно в 06:17 по Москве проверяет карты сайтов и загружает страницы в Chrome. Запуск вручную доступен в [Actions](https://github.com/almarest342/alma-restaurant/actions/workflows/sync.yml). Изменения публикуются только после успешной сборки. Дату последнего изменения можно посмотреть в истории файла.

Для локальной сборки нужны Node.js 24 и Google Chrome. Выполните `npm ci --ignore-scripts`, затем `node scripts/sync.mjs`. Исправления вносите на исходных сайтах или в генераторе.

Тексты включают навигацию и сезонные объявления. Контакты могут различаться по страницам. Услуги определяются по упоминаниям в тексте. В prices.json собраны цитаты с ценами и ближайшие строки для контекста. Условия мероприятий уточняйте у площадки. Внешние PDF и страницы за пределами карт сайтов отдельно не индексируются.
