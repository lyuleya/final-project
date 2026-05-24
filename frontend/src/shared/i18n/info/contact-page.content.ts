import {
  SOCIAL_HANDLES,
  SOCIAL_LINKS,
  SUPPORT_EMAIL,
} from "../../config/contact.config";
import type { ContentData } from "../../types/content-data.types";
import type { Language } from "../i18n.types";

export const contactPageContent: Record<Language, ContentData> = {
  uk: {
    intro: [
      "Маєш питання про платформу, навчальні матеріали або роботу облікового запису? Напиши нам – ми раді допомогти.",
    ],

    sections: [
      {
        paragraphs: [
          "**LUMI dance academy** створена для того, щоб навчання бальним танцям було зрозумілішим, зручнішим і ближчим до тебе. Якщо щось працює не так, виникла ідея для покращення або просто хочеться поставити питання – звертайся.",
          `Email: ${SUPPORT_EMAIL}`,
          `Instagram: [${SOCIAL_HANDLES.instagram}](${SOCIAL_LINKS.instagram})`,
          "Приєднуйся до нас у соціальних мережах, стеж за оновленнями платформи та ділися своїми успіхами в навчанні.",
        ],
      },
    ],
  },

  en: {
    intro: [
      "Have a question about the platform, learning materials, or your account? Write to us – we are happy to help.",
    ],

    sections: [
      {
        paragraphs: [
          "**LUMI dance academy** was created to make learning ballroom dancing clearer, more convenient, and closer to you. If something does not work as expected, you have an idea for improvement, or you simply want to ask a question, feel free to contact us.",
          `Email: ${SUPPORT_EMAIL}`,
          `Instagram: [${SOCIAL_HANDLES.instagram}](${SOCIAL_LINKS.instagram})`,
          "Join us on social media, follow platform updates, and share your learning progress.",
        ],
      },
    ],
  },
};
