import type { Language } from "../i18n.types";
import { SUPPORT_EMAIL } from "../../config/contact.config";
import type { ContentData } from "../../types/content-data.types";

export const privacyPolicyContent: Record<Language, ContentData> = {
  uk: {
    updatedAt: "Дата останнього оновлення: 15.05.2026",

    intro: [
      "Ця Політика конфіденційності пояснює, які персональні дані обробляє навчальна вебплатформа для вивчення базових елементів бальних танців **LUMI dance academy**, з якою метою вони використовуються, як зберігаються та які права має користувач.",
      "Ця Політика підготовлена з урахуванням вимог законодавства України про захист персональних даних та принципів GDPR, якщо вони можуть застосовуватися до користувачів платформи.",
    ],

    sections: [
      {
        title: "1. Відповідальна сторона",
        paragraphs: [
          "За обробку персональних даних у межах платформи відповідає адміністрація **LUMI dance academy**.",
          `З питань, пов’язаних із персональними даними, користувач може звернутися за адресою: ${SUPPORT_EMAIL}.`,
        ],
      },
      {
        title: "2. Категорії персональних даних",
        paragraphs: [
          "Платформа обробляє лише ті персональні дані, які потрібні для роботи її основних функцій.",
          "До таких даних належать:",
        ],
        list: [
          "дані облікового запису: ім’я, нікнейм, email-адреса, пароль у хешованому вигляді та обрана мова інтерфейсу",
          "дані доступу: токен авторизації та, за потреби, токени для скидання пароля;",
          "дані навчання: інформація про виконані танцювальні рухи, навчальний прогрес і отримані досягнення;",
          "дані соціальної взаємодії: запити в друзі, статус таких запитів і список друзів;",
          "дані чату: повідомлення, учасники розмови та службова інформація, необхідна для роботи листування.",
        ],
        additionalParagraphs: [
          "Навчальний контент платформи, зокрема інформація про танці, рухи, рівень складності, назви й описи українською та англійською мовами, не є персональними даними користувача.",
          "Платформа не збирає платіжні дані, адресу проживання, номер телефону, паспортні дані, дані банківських карток, дані соціальних мереж або рекламні ідентифікатори, якщо користувач самостійно не повідомляє таку інформацію, наприклад, у чаті.",
        ],
      },
      {
        title: "3. Мета обробки даних",
        paragraphs: ["Персональні дані використовуються для:"],
        list: [
          "створення, підтримки, захисту облікового запису та відновлення доступу до нього;",
          "надання доступу до навчального контенту, збереження прогресу, відображення досягнень і формування пов’язаних сповіщень;",
          "збереження обраної мови інтерфейсу;",
          "забезпечення соціальних функцій платформи: пошуку користувачів, запитів у друзі, списку друзів і чату;",
          "збереження історії повідомлень та коректного відображення стану листування;",
          "підтримки стабільної роботи платформи, виправлення технічних помилок і запобігання несанкціонованому доступу;",
          "виконання вимог законодавства, якщо це необхідно.",
        ],
      },
      {
        title: "4. Обліковий запис і доступ",
        paragraphs: [
          "Під час реєстрації користувач надає ім’я, нікнейм, email-адресу, пароль і бажану мову інтерфейсу.",
          "Пароль не зберігається у відкритому вигляді. Перед збереженням у базі даних він хешується.",
          "Email використовується для ідентифікації облікового запису, входу в систему та, за потреби, відновлення доступу.",
          "Для авторизації платформа використовує токен доступу. Він зберігається в браузері користувача та дозволяє користувачу залишатися авторизованим після оновлення сторінки.",
          "Для скидання пароля створюється тимчасовий токен. Він має обмежений строк дії та не використовується повторно після завершення процедури відновлення доступу.",
        ],
      },
      {
        title: "5. Навчальний прогрес і досягнення",
        paragraphs: [
          "Платформа зберігає інформацію про те, які танцювальні рухи користувач позначив як виконані. Це потрібно для відображення індивідуального прогресу та можливості продовжити навчання з попереднього етапу.",
          "Платформа також може зберігати інформацію про отримані досягнення. Ці дані використовуються для мотивації користувача та ілюстрації його результатів в особистому кабінеті.",
        ],
      },
      {
        title: "6. Соціальні функції та чат",
        paragraphs: [
          "Платформа дозволяє користувачам шукати співрозмовників за нікнеймом, надсилати запити в друзі та приймати такі запити.",
          "Ім’я та нікнейм користувача будуть видимі під час пошуку, у списку друзів і в чаті.",
          "Після додавання в друзі користувачі можуть обмінюватися повідомленнями у вбудованому чаті. Історія повідомлень зберігається для того, щоб учасники розмови могли бачити попереднє листування.",
          "Повідомлення в чаті видимі лише учасникам відповідної розмови.",
          "Користувач не повинен надсилати через чат паролі, фінансові дані, документи, конфіденційну інформацію або персональні дані інших осіб без їхньої згоди.",
        ],
      },
      {
        title: "7. Правові підстави обробки",
        paragraphs: ["Платформа обробляє персональні дані на таких підставах:"],
        list: [
          "згода користувача, яку він надає під час реєстрації;",
          "необхідність обробки для створення та використання облікового запису;",
          "необхідність обробки для надання основних функцій платформи;",
          "законний інтерес адміністрації платформи щодо безпеки, стабільності та коректної роботи сервісу;",
          "виконання вимог законодавства, якщо це необхідно.",
        ],
        additionalParagraphs: [
          `Користувач може відкликати згоду на обробку персональних даних, звернувшись до адміністрації платформи за адресою: ${SUPPORT_EMAIL}.`,
        ],
      },
      {
        title: "8. Local Storage",
        paragraphs: [
          "Платформа використовує local storage браузера для зберігання токена авторизації та обраної мови інтерфейсу.",
          "Ці дані потрібні для того, щоб користувач міг залишатися авторизованим після оновлення сторінки та бачити інтерфейс обраною мовою.",
          "Local storage не використовується для рекламного відстеження, ретаргетингу або створення рекламного профілю користувача.",
          "Користувач може очистити local storage у налаштуваннях браузера. Після цього знадобиться повторний вхід у систему.",
        ],
      },
      {
        title: "9. Cookies, реклама та стороннє відстеження",
        paragraphs: ["Платформа не використовує:"],
        list: [
          "рекламний ретаргетинг;",
          "поведінкову рекламу;",
          "Facebook Pixel;",
          "вхід через соціальні мережі;",
          "продаж персональних даних третім особам.",
        ],
        additionalParagraphs: [
          "Якщо в майбутньому на платформі будуть додані cookies, аналітичні інструменти або сторонні сервіси, ця Політика буде оновлена.",
        ],
      },
      {
        title: "10. Доступність даних іншим користувачам",
        paragraphs: [
          "Іншим користувачам можуть бути видимі лише ті дані, які потрібні для соціальної взаємодії на платформі:",
        ],
        list: [
          "ім’я та нікнейм під час пошуку друзів;",
          "ім’я та нікнейм у списку друзів;",
          "повідомлення в чаті для учасників відповідної розмови;",
          "службова інформація, необхідна для коректної роботи чату.",
        ],
        additionalParagraphs: [
          "Email, хеш пароля, токени авторизації, токени скидання пароля та технічні дані не відображаються іншим користувачам.",
        ],
      },
      {
        title: "11. Передача даних третім особам",
        paragraphs: [
          "Платформа не продає персональні дані користувачів і не передає їх третім особам для рекламних цілей.",
          "Доступ до персональних даних можуть мати адміністратори платформи або технічні постачальники, якщо це необхідно для розміщення платформи, підтримки серверної інфраструктури, збереження бази даних, резервного копіювання, забезпечення безпеки або усунення технічних помилок.",
          "Такі особи або сервіси обробляють дані лише в межах технічної необхідності.",
          "Персональні дані можуть бути розкриті у випадках, прямо передбачених законом, зокрема на законну вимогу компетентних органів.",
        ],
      },
      {
        title: "12. Строк зберігання даних",
        paragraphs: [
          "Персональні дані зберігаються протягом періоду існування облікового запису або протягом строку, необхідного для досягнення цілей, описаних у цій Політиці.",
          "Токени для скидання пароля зберігаються протягом обмеженого строку, необхідного для відновлення доступу.",
          "Після видалення облікового запису персональні дані можуть бути видалені або знеособлені, крім випадків, коли їх подальше зберігання необхідне для:",
        ],
        list: [
          "виконання вимог законодавства;",
          "забезпечення безпеки платформи;",
          "запобігання зловживанням;",
          "вирішення спорів;",
          "захисту прав та законних інтересів платформи або інших користувачів.",
        ],
      },
      {
        title: "13. Видалення облікового запису",
        paragraphs: [
          "Користувач має право подати запит на видалення облікового запису та пов’язаних із ним персональних даних.",
          `Для цього користувач може звернутися до адміністрації платформи за адресою: ${SUPPORT_EMAIL}.`,
          "У запиті потрібно вказати email, пов’язаний з обліковим записом. Адміністрація може попросити додаткове підтвердження, щоб перевірити належність акаунта.",
          "Після підтвердження запиту персональні дані користувача видаляються або знеособлюються, якщо немає законних підстав для їх подальшого зберігання.",
          "Після видалення облікового запису користувач втрачає доступ до профілю, навчального прогресу, досягнень, списку друзів, чатів та інших функцій, пов’язаних з акаунтом.",
          "Повідомлення в чаті можуть бути видалені або знеособлені. Якщо повне видалення окремих повідомлень технічно неможливе або може порушити цілісність листування іншого користувача, такі повідомлення можуть бути знеособлені так, щоб інші користувачі не могли ідентифікувати автора.",
        ],
      },
      {
        title: "14. Безпека персональних даних",
        paragraphs: [
          "Платформа застосовує технічні та організаційні заходи для захисту персональних даних, зокрема хешування паролів, використання токенів авторизації, обмеження доступу до бази даних, серверну перевірку запитів і контроль доступу до захищених функцій.",
          "Водночас жоден спосіб передавання або зберігання даних в інтернеті не може гарантувати абсолютну безпеку. Користувач повинен використовувати надійний пароль і не передавати доступ до свого акаунта іншим особам.",
        ],
      },
      {
        title: "15. Права користувача",
        paragraphs: ["Користувач має право:"],
        list: [
          "знати, які персональні дані про нього обробляються;",
          "отримати доступ до своїх персональних даних;",
          "отримати інформацію про мету обробки даних;",
          "вимагати виправлення неточних або застарілих даних;",
          "вимагати видалення персональних даних у випадках, передбачених законодавством;",
          "відкликати згоду на обробку персональних даних;",
          "заперечити проти обробки персональних даних у випадках, передбачених законодавством;",
          "вимагати обмеження обробки даних, якщо це застосовно;",
          "звернутися зі скаргою до компетентного органу з питань захисту персональних даних.",
        ],
        additionalParagraphs: [
          `Для реалізації цих прав користувач може звернутися до адміністрації платформи за адресою: ${SUPPORT_EMAIL}.`,
          "Адміністрація може попросити користувача надати додаткову інформацію для підтвердження особи та належності облікового запису.",
        ],
      },
      {
        title: "16. Дані дітей",
        paragraphs: [
          "Платформа не призначена для самостійної реєстрації дітей, які не можуть надати згоду на обробку персональних даних відповідно до застосовного законодавства.",
          "Якщо платформою користується неповнолітня особа, згода на обробку персональних даних має надаватися її батьками або законними представниками у випадках, коли це вимагається законом.",
          "Якщо адміністрації стане відомо, що персональні дані були надані дитиною без необхідної згоди законного представника, такі дані можуть бути видалені.",
        ],
      },
      {
        title: "17. Зміни до Політики",
        paragraphs: [
          "Адміністрація може оновлювати цю Політику конфіденційності.",
          "Нова редакція набирає чинності з моменту її публікації на сайті, якщо інше не зазначено в оновленій редакції.",
          "Користувачеві рекомендується періодично переглядати цю сторінку.",
        ],
      },
      {
        title: "18. Контакти",
        paragraphs: [
          `З усіх питань, пов’язаних з обробкою персональних даних, користувач може звернутися за адресою: ${SUPPORT_EMAIL}.`,
        ],
      },
    ],
  },

  en: {
    updatedAt: "Last updated: 15.05.2026",

    intro: [
      "This Privacy Policy explains what personal data is processed by the **LUMI dance academy** learning web platform for studying basic ballroom dance elements, why this data is used, how it is stored, and what rights the user has.",
      "This Policy is prepared in accordance with the requirements of Ukrainian personal data protection legislation and GDPR principles, where they may apply to platform users.",
    ],

    sections: [
      {
        title: "1. Responsible Party",
        paragraphs: [
          "The administration of **LUMI dance academy** is responsible for processing personal data within the platform.",
          `For questions related to personal data, the user may contact: ${SUPPORT_EMAIL}.`,
        ],
      },
      {
        title: "2. Categories of Personal Data",
        paragraphs: [
          "The platform processes only the personal data necessary for its core features.",
          "Such data includes:",
        ],
        list: [
          "account data: name, nickname, email address, hashed password, and selected interface language;",
          "access data: authorization token and, if necessary, password reset tokens;",
          "learning data: information about completed dance movements, learning progress, and earned achievements;",
          "social interaction data: friend requests, the status of such requests, and the friend list;",
          "chat data: messages, conversation participants, and service information necessary for messaging functionality.",
        ],
        additionalParagraphs: [
          "The platform’s learning content, including information about dances, movements, difficulty levels, names, and descriptions in Ukrainian and English, is not the user’s personal data.",
          "The platform does not collect payment data, residential address, phone number, passport data, bank card data, social media data, or advertising identifiers unless the user provides such information voluntarily, for example, in a chat message.",
        ],
      },
      {
        title: "3. Purposes of Data Processing",
        paragraphs: ["Personal data is used for:"],
        list: [
          "creating, maintaining, protecting the user account, and restoring access to it;",
          "providing access to learning content, saving progress, displaying achievements, and generating related notifications;",
          "saving the selected interface language;",
          "supporting the platform’s social features, including user search, friend requests, friend lists, and chat;",
          "saving message history and correctly displaying the state of conversations;",
          "maintaining stable platform operation, fixing technical errors, and preventing unauthorized access;",
          "complying with legal requirements where necessary.",
        ],
      },
      {
        title: "4. Account and Access",
        paragraphs: [
          "During registration, the user provides their name, nickname, email address, password, and preferred interface language.",
          "The password is not stored in plain text. Before being saved in the database, it is hashed.",
          "The email address is used to identify the account, sign in to the system, and, if necessary, restore access.",
          "For authorization, the platform uses an access token. It is stored in the user’s browser and allows the user to remain authorized after refreshing the page.",
          "A temporary token is created for password reset. It has a limited validity period and is not reused after the access recovery process is completed.",
        ],
      },
      {
        title: "5. Learning Progress and Achievements",
        paragraphs: [
          "The platform stores information about which dance movements the user has marked as completed. This is needed to display individual progress and allow the user to continue learning from the previous stage.",
          "The platform may also store information about earned achievements. This data is used to motivate the user and illustrate their results in the personal account.",
        ],
      },
      {
        title: "6. Social Features and Chat",
        paragraphs: [
          "The platform allows users to search for conversation partners by nickname, send friend requests, and accept such requests.",
          "The user’s name and nickname will be visible during search, in the friend list, and in chat.",
          "After becoming friends, users can exchange messages in the built-in chat. Message history is stored so that conversation participants can view previous correspondence.",
          "Chat messages are visible only to the participants of the relevant conversation.",
          "The user should not send passwords, financial data, documents, confidential information, or personal data of other people through the chat without their consent.",
        ],
      },
      {
        title: "7. Legal Bases for Processing",
        paragraphs: [
          "The platform processes personal data on the following legal bases:",
        ],
        list: [
          "the user’s consent, provided during registration;",
          "the necessity of processing for creating and using an account;",
          "the necessity of processing for providing the platform’s main features;",
          "the legitimate interest of the platform administration in ensuring security, stability, and proper operation of the service;",
          "compliance with legal requirements where necessary.",
        ],
        additionalParagraphs: [
          `The user may withdraw consent to the processing of personal data by contacting the platform administration at: ${SUPPORT_EMAIL}.`,
        ],
      },
      {
        title: "8. Local Storage",
        paragraphs: [
          "The platform uses the browser’s local storage to store the authorization token and selected interface language.",
          "This data is needed so that the user can remain authorized after refreshing the page and view the interface in the selected language.",
          "Local storage is not used for advertising tracking, retargeting, or creating an advertising profile of the user.",
          "The user may clear local storage in the browser settings. After that, signing in again will be required.",
        ],
      },
      {
        title: "9. Cookies, Advertising, and Third-Party Tracking",
        paragraphs: ["The platform does not use:"],
        list: [
          "advertising retargeting;",
          "behavioral advertising;",
          "Facebook Pixel;",
          "social media login;",
          "sale of personal data to third parties.",
        ],
        additionalParagraphs: [
          "If cookies, analytics tools, or third-party services are added to the platform in the future, this Policy will be updated.",
        ],
      },
      {
        title: "10. Data Visible to Other Users",
        paragraphs: [
          "Other users may see only the data necessary for social interaction on the platform:",
        ],
        list: [
          "name and nickname during friend search;",
          "name and nickname in the friend list;",
          "chat messages for participants of the relevant conversation;",
          "service information necessary for correct chat operation.",
        ],
        additionalParagraphs: [
          "Email address, password hash, authorization tokens, password reset tokens, and technical data are not displayed to other users.",
        ],
      },
      {
        title: "11. Disclosure of Data to Third Parties",
        paragraphs: [
          "The platform does not sell users’ personal data and does not transfer it to third parties for advertising purposes.",
          "Platform administrators or technical service providers may have access to personal data if this is necessary for hosting the platform, maintaining server infrastructure, storing the database, backup, ensuring security, or fixing technical errors.",
          "Such persons or services process data only within the scope of technical necessity.",
          "Personal data may be disclosed in cases directly provided by law, including upon a lawful request from competent authorities.",
        ],
      },
      {
        title: "12. Data Retention Period",
        paragraphs: [
          "Personal data is stored for the period of the account’s existence or for the period necessary to achieve the purposes described in this Policy.",
          "Password reset tokens are stored for a limited period necessary to restore access.",
          "After account deletion, personal data may be deleted or anonymized, except where further storage is necessary for:",
        ],
        list: [
          "compliance with legal requirements;",
          "ensuring platform security;",
          "preventing abuse;",
          "resolving disputes;",
          "protecting the rights and legitimate interests of the platform or other users.",
        ],
      },
      {
        title: "13. Account Deletion",
        paragraphs: [
          "The user has the right to request deletion of their account and related personal data.",
          `To do this, the user may contact the platform administration at: ${SUPPORT_EMAIL}.`,
          "The request should include the email address associated with the account. The administration may request additional confirmation to verify account ownership.",
          "After the request is confirmed, the user’s personal data will be deleted or anonymized unless there are legal grounds for further storage.",
          "After account deletion, the user loses access to the profile, learning progress, achievements, friend list, chats, and other features related to the account.",
          "Chat messages may be deleted or anonymized. If full deletion of certain messages is technically impossible or may affect the integrity of another user’s conversation history, such messages may be anonymized so that other users cannot identify the author.",
        ],
      },
      {
        title: "14. Personal Data Security",
        paragraphs: [
          "The platform applies technical and organizational measures to protect personal data, including password hashing, authorization tokens, restricted database access, server-side request validation, and access control for protected features.",
          "At the same time, no method of transmitting or storing data on the Internet can guarantee absolute security. The user should use a strong password and should not share access to their account with other people.",
        ],
      },
      {
        title: "15. User Rights",
        paragraphs: ["The user has the right to:"],
        list: [
          "know what personal data about them is being processed;",
          "access their personal data;",
          "receive information about the purpose of data processing;",
          "request correction of inaccurate or outdated data;",
          "request deletion of personal data in cases provided by law;",
          "withdraw consent to the processing of personal data;",
          "object to the processing of personal data in cases provided by law;",
          "request restriction of data processing, where applicable;",
          "file a complaint with a competent personal data protection authority.",
        ],
        additionalParagraphs: [
          `To exercise these rights, the user may contact the platform administration at: ${SUPPORT_EMAIL}.`,
          "The administration may ask the user to provide additional information to confirm their identity and account ownership.",
        ],
      },
      {
        title: "16. Children’s Data",
        paragraphs: [
          "The platform is not intended for independent registration by children who cannot provide consent to personal data processing under applicable law.",
          "If the platform is used by a minor, consent to the processing of personal data must be provided by their parents or legal representatives where required by law.",
          "If the administration becomes aware that personal data was provided by a child without the required consent of a legal representative, such data may be deleted.",
        ],
      },
      {
        title: "17. Changes to This Policy",
        paragraphs: [
          "The administration may update this Privacy Policy.",
          "The new version takes effect from the moment it is published on the website, unless otherwise stated in the updated version.",
          "The user is encouraged to review this page periodically.",
        ],
      },
      {
        title: "18. Contacts",
        paragraphs: [
          `For any questions related to personal data processing, the user may contact: ${SUPPORT_EMAIL}.`,
        ],
      },
    ],
  },
};
