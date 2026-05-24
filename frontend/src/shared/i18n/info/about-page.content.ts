import type { ContentData } from "../../types/content-data.types";
import type { Language } from "../i18n.types";

export const aboutPageContent: Record<Language, ContentData> = {
  uk: {
    intro: [
      "**LUMI dance academy** – це простір для тих, хто хоче вивчати бальні танці уважніше, глибше і в зручному для себе темпі.",
    ],

    sections: [
      {
        paragraphs: [
          "Тут ти можеш не просто переглядати танці, а розбирати їх крок за кроком. У **LUMI dance academy** кожен рух подано через детальний опис, професійні поради та анімацію 3D-моделі. Якщо у звичайному відео складно помітити положення корпусу, напрям руху, перенесення ваги або роботу окремих частин тіла, 3D-модель допоможе роздивитися техніку значно ближче. Її можна обертати, зупиняти в потрібний момент і переглядати з різних ракурсів. Окремі анімації чоловічої та жіночої партії допоможуть тобі зосередитися на потрібній ролі й краще зрозуміти, як виконується конкретний рух.",
          "Платформа створена для вдосконалення техніки, а не для заміни занять із тренером. Вона допоможе повернутися до складного елемента після уроку, закріпити базу, уважніше пропрацювати деталі та поступово зробити рухи впевненішими.",
          "Щоб тобі було легше орієнтуватися в навчанні, в особистому кабінеті зібрано аналітику: прогрес по днях, прогрес у танцях, кількість виконаних рухів за рівнем складності та серію активних днів. Так ти можеш бачити свою регулярність, відстежувати вже опрацьовані елементи, помічати сильні сторони й краще розуміти, над чим варто попрацювати далі.",
          "**LUMI dance academy** також дає можливість бути поруч з однодумцями: знаходити друзів, спілкуватися в чаті, ділитися успіхами й підтримувати одне одного в навчанні.",
          "Досконалість починається з цікавості, першої спроби й бажання розібратись. Обери танець, відкрий перший рух і зроби свій наступний крок разом із **LUMI dance academy**.",
        ],
      },
    ],
  },
  en: {
    intro: [
      "**LUMI dance academy** is a space for those who want to learn ballroom dancing more attentively, more deeply, and at their own comfortable pace.",
    ],

    sections: [
      {
        paragraphs: [
          "Here, you can do more than simply watch dances – you can break them down step by step. At **LUMI dance academy**, each movement is presented through a detailed description, professional tips, and a 3D model animation. If it is difficult to notice the body position, direction of movement, weight transfer, or the work of individual body parts in a regular video, the 3D model helps you examine the technique much more closely. You can rotate it, pause it at the right moment, and view it from different angles. Separate animations for the male and female parts help you focus on the role you need and better understand how a specific movement is performed.",
          "The platform is designed to improve technique, not to replace lessons with a coach. It helps you return to a difficult element after a lesson, reinforce the basics, work through details more carefully, and gradually make your movements more confident.",
          "To make it easier for you to navigate your learning, the personal account includes analytics: progress by day, progress in dances, the number of completed movements by difficulty level, and an active-day streak. This helps you see your consistency, track the elements you have already worked through, notice your strengths, and better understand what is worth improving next.",
          "**LUMI dance academy** also gives you the opportunity to stay close to like-minded people: find friends, chat, share your progress, and support one another in learning.",
          "Mastery begins with curiosity, a first attempt, and the desire to understand. Choose a dance, open the first movement, and take your next step with **LUMI dance academy**.",
        ],
      },
    ],
  },
};
