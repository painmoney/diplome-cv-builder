// Static, explicitly reviewed content only. Never load a private resume by ID here.
export const publicResumeApproved = true;

export const publicResumeAvailability = "Тольятти · Открыт к стажировкам и позициям Junior QA · Удалённо, офис или гибрид";

export const publicResumeCertificate = {
  title: "Ручное тестирование с VK Testers",
  details: "VK Education · 2026 · 16 занятий",
  url: "https://cv-builder-qa.vercel.app/cv/certificates/vk-testers-manual-testing.pdf",
};

export const publicResume = {
  template: "classic",
  showSkillLevels: false,
  profile: {
    name: "Прокофьев Матвей Михайлович",
    photo: "/cv/matvey-prokofyev.jpg",
    avatarShape: "square",
    about: "Junior QA Engineer с профильным высшим образованием. Тестирую веб-приложения, составляю чек-листы, тест-кейсы и баг-репорты. Проверяю REST API в Postman, использую DevTools для анализа запросов и SQL для сверки данных. Ищу первую работу в ручном тестировании.",
    email: "prokofievm1@yandex.ru",
    phone: "",
    telegram: "@painhood",
    location: "Тольятти, Самарская область",
    githubUrl: "https://github.com/painmoney",
  },
  skills: [
    "Ручное функциональное и негативное тестирование",
    "Тест-дизайн, тест-кейсы, чек-листы, баг-репорты",
    "HTTP, REST API, JSON, клиент-серверная архитектура",
    "Postman, Swagger/OpenAPI, Chrome DevTools",
    "SQL, PostgreSQL",
    "Теория тестирования: регрессионное тестирование, smoke и sanity",
    "Базовые знания: WebSocket и Charles Proxy",
    "Базовые знания: Git, Linux, Agile и Scrum",
    "Английский: B1",
  ],
  education: [{
    institution: "Тольяттинский государственный университет",
    degree: "Прикладная информатика, профиль «Разработка программного обеспечения»",
    year: "2022–2026, высшее образование, диплом получен",
  }],
  experience: [],
  github: [],
  projects: [{
    id: "saucedemo",
    name: "SauceDemo — самостоятельная практика Manual QA",
    description: "Тестирование авторизации, каталога, корзины и оформления заказа. 57 пунктов чек-листа, 7 подробных тест-кейсов, 2 отчёта об аномалиях, результаты выполнения и матрица трассировки. Сохранены оригинальные PDF-доказательства. Неоднозначные ожидания отделены от подтверждённых дефектов.",
    link: "https://github.com/painmoney/saucedemo-manual-qa",
    links: [
      { label: "QA-портфолио SauceDemo", url: "https://github.com/painmoney/saucedemo-manual-qa" },
      { label: "Тестируемый сайт SauceDemo", url: "https://www.saucedemo.com/" },
    ],
  }, {
    id: "cv-builder",
    name: "CV Builder — QA-практика на дипломном проекте",
    description: "Проверил в Postman авторизацию, чтение резюме, обработку неверного UUID и разграничение доступа между двумя пользователями. В портфолио собраны чек-лист на 55 проверок, 17 тест-кейсов, коллекция Postman из 19 запросов и четыре SQL-запроса с результатами. Описан дефект мобильного предпросмотра.",
    link: "https://github.com/painmoney/diplome-cv-builder/tree/chore/qa-staging-setup",
    links: [
      { label: "Исходный код CV Builder", url: "https://github.com/painmoney/diplome-cv-builder/tree/chore/qa-staging-setup" },
      { label: "QA-портфолио CV Builder", url: "https://github.com/painmoney/cv-builder-manual-qa" },
    ],
  }],
};
