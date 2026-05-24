import type { Language } from "../i18n.types";
import { SUPPORT_EMAIL } from "../../config/contact.config";
import type { ContentData } from "../../types/content-data.types";

export const termsOfUseContent: Record<Language, ContentData> = {
  uk: {
    updatedAt: "Дата останнього оновлення: 15.05.2026",

    intro: [
      "Ці Умови використання підготовлені з урахуванням законодавства України та регулюють порядок доступу до навчальної платформи **LUMI dance academy**.",
      "Використовуючи платформу, користувач підтверджує, що ознайомився з цими Умовами та погоджується їх дотримуватися.",
    ],

    sections: [
      {
        title: "1. Загальні положення",
        paragraphs: [
          "**LUMI dance academy** є навчальною вебплатформою для вивчення базових елементів бальних танців, практики рухів, відстеження прогресу та взаємодії з іншими користувачами.",
          "Платформа не замінює професійне очне навчання з викладачем танців, медичну консультацію або індивідуальну фізичну підготовку.",
        ],
      },
      {
        title: "2. Обліковий запис",
        paragraphs: [
          "Для використання окремих функцій платформи користувач повинен створити обліковий запис.",
          "Під час реєстрації користувач надає ім’я, нікнейм, email-адресу, пароль і бажану мову інтерфейсу.",
          "Користувач відповідає за достовірність наданих даних, конфіденційність пароля та всі дії, виконані з його облікового запису.",
          "Користувач не повинен передавати доступ до свого облікового запису іншим особам.",
          `У разі підозри на несанкціонований доступ до акаунта користувач повинен звернутися до адміністрації платформи за адресою: ${SUPPORT_EMAIL}.`,
        ],
      },
      {
        title: "3. Навчальні матеріали",
        paragraphs: [
          "Платформа надає доступ до навчальних матеріалів, зокрема описів танців, детальних інструкцій до рухів, професійних порад і 3D-моделей для вивчення техніки виконання.",
          "Матеріали надаються виключно з навчальною метою. Користувач самостійно оцінює свої фізичні можливості перед виконанням танцювальних рухів.",
          "Користувач повинен дотримуватися базових правил безпеки під час фізичної активності, враховувати власний стан здоров’я та не виконувати вправи, які можуть спричинити біль або травму.",
          "Платформа не гарантує досягнення конкретного навчального, фізичного або професійного результату.",
        ],
      },
      {
        title: "4. Прогрес, досягнення та сповіщення",
        paragraphs: [
          "Платформа обробляє дані про навчальний прогрес користувача, зокрема інформацію про опрацьовані рухи, здобуті досягнення та участь у танцювальних змаганнях.",
          "Ці дані використовуються для візуального відображення результатів, показу пов’язаних сповіщень, а також для підтримки функцій, які допомагають користувачу взаємодіяти з іншими учасниками платформи.",
        ],
      },
      {
        title: "5. Соціальні функції, чат і танцювальні змагання",
        paragraphs: [
          "Платформа надає користувачам можливість взаємодіяти між собою: шукати інших користувачів за нікнеймом, надсилати та приймати запити в друзі, обмінюватися повідомленнями в чаті, а також надсилати, приймати або виконувати танцювальні виклики.",
          "Користувач зобов’язується використовувати соціальні функції добросовісно, поважати інших учасників платформи та не вчиняти дій, які можуть порушувати їхні права, безпеку або комфорт.",
          "У чаті та під час використання інших соціальних функцій заборонено:",
        ],
        list: [
          "ображати, погрожувати, принижувати або переслідувати інших користувачів;",
          "поширювати незаконний, дискримінаційний, насильницький, образливий або інший шкідливий контент;",
          "надсилати спам, масові або небажані повідомлення;",
          "поширювати шкідливі посилання, віруси, шкідливий код або інші небезпечні матеріали;",
          "передавати персональні дані інших осіб без їхньої згоди;",
          "публікувати паролі, фінансові дані, документи або іншу конфіденційну інформацію;",
          "використовувати чат, запити в друзі або танцювальні виклики для шахрайства, введення в оману, тиску на інших користувачів або будь-якої незаконної діяльності.",
        ],
      },
      {
        title: "6. Заборонені дії",
        paragraphs: ["Користувачу заборонено:"],
        list: [
          "надавати неправдиві дані під час реєстрації;",
          "реєструватися від імені іншої особи або використовувати чужі дані;",
          "передавати доступ до свого акаунта іншим особам;",
          "намагатися отримати доступ до акаунтів інших користувачів;",
          "обходити механізми авторизації або технічні обмеження платформи;",
          "намагатися отримати несанкціонований доступ до серверів, бази даних, API або захищених частин платформи;",
          "порушувати роботу платформи або створювати надмірне навантаження на її інфраструктуру;",
          "використовувати платформу для незаконної діяльності;",
          "копіювати, змінювати або поширювати матеріали платформи без дозволу адміністрації;",
          "використовувати автоматизовані засоби для збору даних із платформи без дозволу.",
        ],
      },
      {
        title: "7. Інтелектуальна власність",
        paragraphs: [
          "Матеріали платформи, зокрема описи танців, інструкції до рухів, професійні поради, 3D-моделі, дизайн, структура сторінок, програмний код та інші елементи, є об’єктами права інтелектуальної власності.",
          "Користувач отримує право використовувати матеріали платформи лише для особистого навчання в межах функціоналу платформи.",
          "Якщо інше прямо не дозволено адміністрацією, користувач не має права копіювати, публікувати, продавати, передавати, змінювати або використовувати матеріали платформи в комерційних цілях.",
        ],
      },
      {
        title: "8. Обмеження відповідальності",
        paragraphs: [
          "Адміністрація не гарантує безперервну, безпомилкову або повністю захищену роботу платформи.",
          "Адміністрація не несе відповідальності за:",
        ],
        list: [
          "тимчасову недоступність платформи;",
          "втрату доступу через неправильні дії користувача;",
          "зміст повідомлень, які користувачі надсилають один одному;",
          "наслідки самостійного виконання фізичних вправ або танцювальних рухів;",
          "технічні проблеми, спричинені пристроєм, браузером або інтернет-з’єднанням користувача.",
        ],
      },
      {
        title: "9. Персональні дані",
        paragraphs: [
          "Обробка персональних даних користувачів здійснюється відповідно до [Політики конфіденційності](/privacy-policy) **LUMI dance academy**.",
          "Створюючи обліковий запис і використовуючи платформу, користувач підтверджує, що ознайомився з [Політикою конфіденційності](/privacy-policy).",
        ],
      },
      {
        title: "10. Припинення використання",
        paragraphs: [
          "Користувач може припинити використання платформи у будь-який момент.",
          `Користувач може звернутися до адміністрації за адресою ${SUPPORT_EMAIL} з проханням видалити обліковий запис і пов’язані з ним персональні дані, якщо інше не передбачено законом або не є необхідним для захисту прав та інтересів платформи.`,
        ],
      },
      {
        title: "11. Зміни до Умов",
        paragraphs: [
          "Адміністрація може оновлювати ці Умови використання.",
          "Нова редакція набирає чинності з моменту її публікації на сайті, якщо інше не зазначено в оновленій редакції.",
          "Подальше використання платформи після оновлення Умов означає згоду користувача з новою редакцією.",
        ],
      },
      {
        title: "12. Контакти",
        paragraphs: [
          `З усіх питань, пов’язаних із використанням платформи, користувач може звернутися за адресою: ${SUPPORT_EMAIL}.`,
        ],
      },
    ],
  },

  en: {
    updatedAt: "Last updated: 15.05.2026",

    intro: [
      "These Terms of Use are prepared in accordance with Ukrainian legislation and regulate access to the **LUMI dance academy** learning platform.",
      "By using the platform, the user confirms that they have read these Terms and agree to comply with them.",
    ],

    sections: [
      {
        title: "1. General Provisions",
        paragraphs: [
          "**LUMI dance academy** is a learning web platform for studying basic ballroom dance elements, practicing movements, tracking progress, and interacting with other users.",
          "The platform does not replace professional in-person training with a dance teacher, medical advice, or individual physical training.",
        ],
      },
      {
        title: "2. Account",
        paragraphs: [
          "To use certain platform features, the user must create an account.",
          "During registration, the user provides their name, nickname, email address, password, and preferred interface language.",
          "The user is responsible for the accuracy of the provided data, the confidentiality of their password, and all actions performed through their account.",
          "The user must not share access to their account with other people.",
          `If the user suspects unauthorized access to the account, they must contact the platform administration at: ${SUPPORT_EMAIL}`,
        ],
      },
      {
        title: "3. Learning Materials",
        paragraphs: [
          "The platform provides access to educational materials, including dance descriptions, detailed movement instructions, professional tips, and 3D models for studying performance technique.",
          "The materials are provided for learning purposes only. The user independently assesses their physical abilities before performing dance movements.",
          "The user must follow basic safety rules during physical activity, consider their health condition, and avoid exercises that may cause pain or injury.",
          "The platform does not guarantee any specific learning, physical, or professional result.",
        ],
      },
      {
        title: "4. Progress, Achievements, and Notifications",
        paragraphs: [
          "The platform processes data about the user’s learning progress, including information about completed movements, earned achievements, and participation in dance competitions.",
          "This data is used to visually display results, show related notifications, and support features that help the user interact with other participants on the platform.",
        ],
      },
      {
        title: "5. Social Features, Chat, and Dance Competitions",
        paragraphs: [
          "The platform allows users to interact with each other: search for other users by nickname, send and accept friend requests, exchange messages in the chat, and send, accept, or complete dance challenges.",
          "The user agrees to use the social features in good faith, respect other platform participants, and avoid any actions that may violate their rights, safety, or comfort.",
          "When using the chat and other social features, the following is prohibited:",
        ],
        list: [
          "insulting, threatening, humiliating, or harassing other users;",
          "sharing illegal, discriminatory, violent, offensive, or other harmful content;",
          "sending spam, mass messages, or unwanted messages;",
          "sharing malicious links, viruses, malicious code, or other dangerous materials;",
          "disclosing other people’s personal data without their consent;",
          "publishing passwords, financial data, documents, or other confidential information;",
          "using the chat, friend requests, or dance challenges for fraud, deception, pressuring other users, or any illegal activity.",
        ],
      },
      {
        title: "6. Prohibited Actions",
        paragraphs: ["The user is prohibited from:"],
        list: [
          "providing false information during registration;",
          "registering on behalf of another person or using someone else’s data;",
          "sharing access to their account with other people;",
          "attempting to access other users’ accounts;",
          "bypassing authorization mechanisms or technical restrictions of the platform;",
          "attempting to gain unauthorized access to servers, the database, API, or protected parts of the platform;",
          "disrupting the operation of the platform or creating excessive load on its infrastructure;",
          "using the platform for illegal activity;",
          "copying, modifying, or distributing platform materials without the administration’s permission;",
          "using automated tools to collect data from the platform without permission.",
        ],
      },
      {
        title: "7. Intellectual Property",
        paragraphs: [
          "The platform materials, including dance descriptions, movement instructions, professional tips, 3D models, design, page structure, software code, and other elements, are protected as intellectual property.",
          "The user receives the right to use platform materials only for personal learning within the platform’s functionality.",
          "Unless expressly permitted by the administration, the user may not copy, publish, sell, transfer, modify, or use platform materials for commercial purposes.",
        ],
      },
      {
        title: "8. Limitation of Liability",
        paragraphs: [
          "The administration does not guarantee uninterrupted, error-free, or fully secure operation of the platform.",
          "The administration is not responsible for:",
        ],
        list: [
          "temporary unavailability of the platform;",
          "loss of access caused by the user’s incorrect actions;",
          "the content of messages sent by users to each other;",
          "consequences of independently performing physical exercises or dance movements;",
          "technical problems caused by the user’s device, browser, or Internet connection.",
        ],
      },
      {
        title: "9. Personal Data",
        paragraphs: [
          "Users’ personal data is processed in accordance with the **LUMI dance academy** [Privacy Policy](/privacy-policy).",
          "By creating an account and using the platform, the user confirms that they have read the [Privacy Policy](/privacy-policy).",
        ],
      },
      {
        title: "10. Termination of Use",
        paragraphs: [
          "The user may stop using the platform at any time.",
          `The user may contact the administration at ${SUPPORT_EMAIL} to request deletion of the account and related personal data, unless otherwise required by law or necessary to protect the rights and interests of the platform.`,
        ],
      },
      {
        title: "11. Changes to the Terms",
        paragraphs: [
          "The administration may update these Terms of Use.",
          "The new version takes effect from the moment it is published on the website, unless otherwise stated in the updated version.",
          "Continued use of the platform after the Terms are updated means that the user agrees to the new version.",
        ],
      },
      {
        title: "12. Contacts",
        paragraphs: [
          `For any questions related to the use of the platform, the user may contact: ${SUPPORT_EMAIL}.`,
        ],
      },
    ],
  },
};
