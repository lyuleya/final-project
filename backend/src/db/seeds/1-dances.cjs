'use strict';

const DANCES = [
  {
    id: 1,
    name_uk: 'Повільний вальс',
    name_en: 'Slow Waltz',
    description_short_uk:
      'Елегантний прогресивний танець з характерним рухом «підняття-опускання», що виконується під музику в розмірі 3/4.',
    description_short_en:
      'An elegant progressive dance characterized by distinctive "rise and fall" movements, performed to 3/4 time music.',
    description_long_uk:
      'Повільний вальс, також відомий як англійський вальс, є одним з п\'яти танців категорії Standard в міжнародному стилі бальних танців. Це перший танець, який зазвичай виконується на змаганнях з танцювального спорту. Танець характеризується плавними, маятниковими рухами з постійним підняттям та опусканням корпусу. Виконується виключно в закритій позиції на швидкості 28–30 тактів на хвилину. Вальс виник як народний танець з Австрії, його попередниками були matenick та варіація під назвою furiant. Слово «вальс» походить від старонімецького "walzen", що означає «котитися, обертатися». Танець рухається по лінії танцю проти годинникової стрілки та вимагає від танцюристів майстерного володіння технікою паралельності стоп, контрабоді-руху та нахилу корпусу.',
    description_long_en:
      'Slow Waltz, also known as English Waltz, is one of the five dances in the Standard category of International Style ballroom dancing. It is usually the first dance performed in dancesport competitions. The dance is characterized by smooth, pendulum swing movements with continuous rise and fall of the body. It is performed exclusively in closed position at a tempo of 28–30 bars per minute. The Waltz originated as a folk dance from Austria, with predecessors including the matenick and a variation called the furiant. The word "waltz" derives from the old German "walzen" meaning "to roll, turn." The dance moves along the line of dance counterclockwise and requires dancers to master techniques including foot parallelism, contra body movement, and sway.',
    difficulty_level_uk: 'Початковий рівень',
    difficulty_level_en: 'Beginner level',
  },
  {
    id: 2,
    name_uk: 'Танго',
    name_en: 'Tango',
    description_short_uk:
      'Пристрасний та драматичний танець з різкими, стаккато рухами та характерною позицією голови.',
    description_short_en:
      'A passionate and dramatic dance with sharp, staccato movements and characteristic head position.',
    description_long_uk:
      'Бальне танго відгалузилось від оригінального аргентинського танго, набувши європейських, американських та змагальних впливів. Сучасне бальне танго поділяється на американський та міжнародний стилі. Танець виконується під музику в розмірі 2/4 або 4/4 на швидкості близько 33 тактів на хвилину. На відміну від інших стандартних танців, танго не має підняття та опускання корпусу, зберігаючи низьку, заземлену позицію протягом усього танцю. Характеризується різкими, чіткими рухами, сильним обіймом партнерів та специфічною позицією голови дами, яка повернута вліво. Танго вимагає чіткого контакту партнерів, з стопами, що рухаються в стаккато манері, тоді як корпус рухається легато. Танець виражає драматичну боротьбу та пристрасть між партнерами.',
    description_long_en:
      'Ballroom Tango branched away from its original Argentine roots by incorporating European, American, and competitive influences. Modern ballroom tango is divided into American and International styles. The dance is performed to 2/4 or 4/4 time music at approximately 33 bars per minute. Unlike other Standard dances, Tango has no rise and fall, maintaining a low, grounded position throughout. It is characterized by sharp, staccato movements, strong partner embrace, and the lady\'s distinctive head position turned to the left. Tango requires definite contact between partners, with feet moving in a staccato manner while the body moves legato. The dance expresses dramatic conflict and passion between partners.',
    difficulty_level_uk: 'Середній рівень',
    difficulty_level_en: 'Intermediate level',
  },
  {
    id: 3,
    name_uk: 'Віденський вальс',
    name_en: 'Viennese Waltz',
    description_short_uk:
      'Швидкий, обертовий танець з безперервними поворотами, що виконується майже вдвічі швидше за повільний вальс.',
    description_short_en:
      'A fast, rotational dance with continuous turns, performed nearly twice as fast as Slow Waltz.',
    description_long_uk:
      'Віденський вальс визнається найстарішим з усіх бальних танців, виникнувши в області Прованс у Франції в 1559 році. На європейському континенті відомий просто як «вальс», тоді як повільний вальс називають англійським вальсом. Виконується під музику в розмірі 3/4 на швидкості близько 58–60 тактів на хвилину, що робить його найшвидшим танцем стандартної програми. Складається лише з семи основних фігур, тому танцюристи витрачають багато часу на створення повних, об\'ємних рухів, що швидко обертаються по танцполу. Характеризується постійним обертанням, плавними лініями та романтичною атмосферою. Танець вимагає відмінного балансу, контролю обертання та витривалості через високий темп. Віденський вальс часто можна побачити у фільмах, що зображують бальні бали.',
    description_long_en:
      'Viennese Waltz is recognized as the oldest of all ballroom dances, originating in the Provence area of France in 1559. On the European continent, it\'s known simply as "waltz," while Slow Waltz is called English Waltz. It is performed to 3/4 time music at approximately 58–60 bars per minute, making it the fastest of the Standard dances. It consists of only seven basic figures, so dancers spend considerable time creating full, voluminous movements that race around the dance floor. Characterized by continuous rotation, flowing lines, and romantic atmosphere. The dance requires excellent balance, rotation control, and endurance due to the high tempo. Viennese Waltz is often seen in movies depicting ballroom balls.',
    difficulty_level_uk: 'Просунутий рівень',
    difficulty_level_en: 'Advanced level',
  },
  {
    id: 4,
    name_uk: 'Фокстрот',
    name_en: 'Foxtrot',
    description_short_uk:
      'Витончений плавний танець з довгими ковзаючими кроками та елегантними переходами під музику 4/4.',
    description_short_en:
      'A refined smooth dance with long gliding steps and elegant transitions to 4/4 time music.',
    description_long_uk:
      'Фокстрот, названий на честь Гаррі Фокса з Нью-Йорка, включає елементи джазу, плавні переходи та чарівний характер. Виконується під музику в розмірі 4/4 на швидкості близько 30 тактів на хвилину. Танець характеризується довгими прогресивними кроками, які створюють відчуття ковзання по підлозі, ніби танцюристи мають ковзани на ногах. Фокстрот вимагає відмінного контролю балансу та плавності переходів. Техніка включає використання heel leads (ведення п\'яткою) на повільних кроках та ball-of-foot на швидких. Танець дозволяє продемонструвати елегантність та витонченість руху, нагадуючи про епоху Фреда Астера та Джинджер Роджерс. Фокстрот є прогресивним танцем, що рухається по лінії танцю з комбінацією повільних та швидких кроків у ритмі «повільно-повільно-швидко-швидко».',
    description_long_en:
      'Foxtrot, named after Harry Fox of New York City, features elements of jazz, smooth transitions, and charming character. It is performed to 4/4 time music at approximately 30 bars per minute. The dance is characterized by long progressive steps that create a gliding sensation across the floor, as if dancers have ice skates on. Foxtrot requires excellent balance control and smooth transitions. Technique includes heel leads on slow steps and ball-of-foot on quick steps. The dance showcases elegance and sophistication of movement, reminiscent of the Fred Astaire and Ginger Rogers era. Foxtrot is a progressive dance moving along the line of dance with combinations of slow and quick steps in "slow-slow-quick-quick" rhythm.',
    difficulty_level_uk: 'Просунутий рівень',
    difficulty_level_en: 'Advanced level',
  },
  {
    id: 5,
    name_uk: 'Квікстеп',
    name_en: 'Quickstep',
    description_short_uk:
      'Енергійний, швидкий танець з жвавими стрибками, галопами та швидкою роботою ніг під ритмічну музику.',
    description_short_en:
      'An energetic, fast-paced dance with lively hops, runs, and quick footwork to rhythmic music.',
    description_long_uk:
      'Квікстеп є найшвидшим та найенергійнішим танцем стандартної програми, що виконується під музику в розмірі 4/4 на швидкості близько 50 тактів на хвилину. Танець розвинувся з фокстроту та чарльстону в 1920-х роках і характеризується швидкими рухами, стрибками, галопами та синкопованими ритмами. Квікстеп вимагає відмінної фізичної форми, швидкості реакції та точності виконання. Незважаючи на високий темп, танець повинен виглядати легким та невимушеним. Характерними елементами є chassés (шасе), lock steps (кроки з підбивкою), hops (стрибки) та runs (біги). Танець передає відчуття радості, молодості та безтурботності. Квікстеп рухається по лінії танцю з постійним просуванням та швидкими змінами напрямку, демонструючи спритність та координацію танцюристів.',
    description_long_en:
      'Quickstep is the fastest and most energetic of the Standard dances, performed to 4/4 time music at approximately 50 bars per minute. The dance evolved from foxtrot and charleston in the 1920s and is characterized by quick movements, hops, runs, and syncopated rhythms. Quickstep requires excellent physical fitness, quick reactions, and precise execution. Despite the high tempo, the dance should appear light and effortless. Characteristic elements include chassés, lock steps, hops, and runs. The dance conveys feelings of joy, youth, and carefree spirit. Quickstep moves along the line of dance with constant progression and rapid direction changes, demonstrating dancers\' agility and coordination.',
    difficulty_level_uk: 'Середній рівень',
    difficulty_level_en: 'Intermediate level',
  },
  {
    id: 6,
    name_uk: 'Самба',
    name_en: 'Samba',
    description_short_uk:
      'Енергійний бразильський танець з характерним рухом «баунс» та святковою атмосферою карнавалу.',
    description_short_en:
      'An energetic Brazilian dance with characteristic "bounce" action and festive carnival atmosphere.',
    description_long_uk:
      'Самба походить з Бразилії та втілює радість і святковий настрій бразильського карнавалу в Ріо-де-Жанейро. Виконується під музику в розмірі 2/4 на швидкості близько 50 тактів на хвилину. Характерною особливістю самби є унікальний рух «баунс» (bounce), що створюється через згинання та розгинання колін і гомілковостопів, надаючи танцю його впізнаваний пружинистий вигляд. На відміну від кубинського руху стегон, що використовується в інших латинських танцях, самба має свій власний тип руху стегон. Танець включає елементи африканських ритмів та європейських танцювальних традицій. Самба є прогресивним танцем, що рухається по підлозі, і вимагає від танцюристів відмінної координації, ритмічності та енергійності. Синкоповані ритми та динамічні рухи роблять самбу одним з найскладніших латинських танців.',
    description_long_en:
      'Samba originates from Brazil and embodies the joy and festive spirit of Rio de Janeiro\'s Brazilian Carnival. It is performed to 2/4 time music at approximately 50 bars per minute. The characteristic feature of samba is the unique "bounce" action created through bending and straightening of knees and ankles, giving the dance its recognizable springy appearance. Unlike the Cuban hip motion used in other Latin dances, samba has its own type of hip movement. The dance incorporates elements of African rhythms and European dance traditions. Samba is a progressive dance moving around the floor and requires excellent coordination, rhythmic sense, and energy from dancers. Syncopated rhythms and dynamic movements make samba one of the most challenging Latin dances.',
    difficulty_level_uk: 'Середній рівень',
    difficulty_level_en: 'Intermediate level',
  },
  {
    id: 7,
    name_uk: 'Ча-ча-ча',
    name_en: 'Cha-Cha-Cha',
    description_short_uk:
      'Веселий кубинський танець з характерним потрійним кроком «ча-ча-ча» та грайливим настроєм.',
    description_short_en:
      'A playful Cuban dance with characteristic triple step "cha-cha-cha" and flirtatious mood.',
    description_long_uk:
      'Ча-ча-ча винайдено кубинським композитором Енріке Хорріном на початку 1950-х років як спрощену версію мамбо з більш стабільним ритмом. Виконується під музику в розмірі 4/4 на швидкості близько 30 тактів на хвилину. Назва походить від звуку ніг, що виконують характерний потрійний крок (шасе). Базовий ритм танцю: «раз-два-ча-ча-ча» або «два-три-ча-ча-ча». Танець характеризується кубинським рухом стегон, де крок робиться на пряму ногу, після чого нога згинається, дозволяючи стегнам природно осісти в напрямку опорної ноги. Ча-ча-ча більш стаккато, ніж румба, з компактнішими потрійними кроками. Танець виражає безтурботність, грайливість та флірт між партнерами. Вимагає точності ритму, чіткості рухів та виразної роботи стегон.',
    description_long_en:
      'Cha-Cha-Cha was invented by Cuban composer Enrique Jorrín in the early 1950s as a simplified version of mambo with more stable rhythm. It is performed to 4/4 time music at approximately 30 bars per minute. The name comes from the sound of feet executing the characteristic triple step (chassé). The basic rhythm of the dance is "one-two-cha-cha-cha" or "two-three-cha-cha-cha." The dance is characterized by Cuban hip motion, where steps are taken on a straight leg, after which the leg bends, allowing hips to naturally settle toward the weighted leg. Cha-Cha-Cha is more staccato than rumba, with more compact triple steps. The dance expresses carefree attitude, playfulness, and flirtation between partners. It requires rhythmic precision, clear movements, and expressive hip action.',
    difficulty_level_uk: 'Початковий рівень',
    difficulty_level_en: 'Beginner level',
  },
  {
    id: 8,
    name_uk: 'Румба',
    name_en: 'Rumba',
    description_short_uk:
      'Повільний, чуттєвий танець кохання з виразними рухами стегон та романтичним настроєм.',
    description_short_en:
      'A slow, sensual dance of love with expressive hip movements and romantic mood.',
    description_long_uk:
      'Румба, відома як «танець кохання», є найповільнішим танцем латиноамериканської програми, що виконується під музику в розмірі 4/4 на швидкості близько 25 тактів на хвилину. Танець походить з Куби і характеризується інтенсивним емоційним зв\'язком між партнерами, розповідаючи романтичну історію через рух. Ключовою особливістю є кубинський рух стегон, де кроки робляться на пряму ногу з подальшим згинанням, що створює характерну хвилю стегнами. Румба відзначається чередуванням швидких та повільних рухів, створюючи контраст у межах повільної музики. Базовий ритм: «два-три-чотири-раз», де основний акцент на рахунок «раз». Танець вимагає глибокого почуття музики, контролю балансу та здатності передавати емоції через рух. Румба дозволяє продемонструвати чуттєвість, витонченість та артистизм виконавців.',
    description_long_en:
      'Rumba, known as the "dance of love," is the slowest dance in the Latin American program, performed to 4/4 time music at approximately 25 bars per minute. The dance originates from Cuba and is characterized by intense emotional connection between partners, telling a romantic story through movement. The key feature is Cuban hip motion, where steps are taken on a straight leg followed by bending, creating characteristic hip wave. Rumba features alternating fast and slow movements, creating contrast within slow music. Basic rhythm: "two-three-four-one," with main accent on count "one." The dance requires deep musical feeling, balance control, and ability to convey emotions through movement. Rumba allows demonstration of sensuality, sophistication, and artistry of performers.',
    difficulty_level_uk: 'Середній рівень',
    difficulty_level_en: 'Intermediate level',
  },
  {
    id: 9,
    name_uk: 'Пасодобль',
    name_en: 'Paso Doble',
    description_short_uk:
      'Драматичний іспанський танець, що імітує сцену кориди, де партнер грає роль матадора.',
    description_short_en:
      'A dramatic Spanish dance imitating a bullfight scene, where the leader plays the role of matador.',
    description_long_uk:
      'Пасодобль (в перекладі «подвійний крок») виник у південній Франції та був прийнятий Іспанією як частина культури кориди. Виконується під музику в розмірі 2/4 на швидкості близько 62 тактів на хвилину — найшвидший з латинських танців за темпом музики, але не за технікою виконання. Танець імітує драму кориди, де партнер втілює образ матадора, а партнерка може зображувати капу (плащ матадора), самого бика, або тінь матадора. На відміну від інших латинських танців, пасодобль виконується переважно в закритій позиції з маршовим характером руху. Акценти музики називаються «хайлайтс» (highlights), і вони вимагають від танцюристів особливих драматичних поз або рухів. Танець характеризується гордою поставою, сильними лініями корпусу, фламенко-стилем роботи стоп та виразними рухами плечей. Пасодобль — єдиний латинський танець, де увага переважно зосереджена на партнері, а не на партнерці.',
    description_long_en:
      'Paso Doble (meaning "double step") originated in southern France and was adopted by Spain as part of bullfighting culture. It is performed to 2/4 time music at approximately 62 bars per minute — the fastest of Latin dances by music tempo, but not by execution technique. The dance imitates the drama of a bullfight, where the leader embodies the matador, and the follower may portray the cape (matador\'s cloak), the bull itself, or the matador\'s shadow. Unlike other Latin dances, Paso Doble is performed predominantly in closed position with marching character. Musical accents are called "highlights," requiring dancers to strike special dramatic poses or movements. The dance is characterized by proud posture, strong body lines, flamenco-style footwork, and expressive shoulder movements. Paso Doble is the only Latin dance where attention is predominantly focused on the leader rather than the follower.',
    difficulty_level_uk: 'Просунутий рівень',
    difficulty_level_en: 'Advanced level',
  },
  {
    id: 10,
    name_uk: 'Джайв',
    name_en: 'Jive',
    description_short_uk:
      'Енергійний, запальний танець з швидкими ударами ніг та стрибками, що походить від лінді хопу.',
    description_short_en:
      'An energetic, fiery dance with quick kicks and bounces, originating from Lindy Hop.',
    description_long_uk:
      'Джайв є найшвидшим та найенергійнішим танцем латиноамериканської програми, що виконується під музику в розмірі 4/4 на швидкості близько 44 тактів на хвилину. Танець розвинувся зі свінгу та лінді хопу, які виникли в США. Джайв характеризується надзвичайною енергією, швидкою роботою ніг, різкими ударами та стрибками. Базовий ритм: «раз-два-ча-ча-ча» або «рок-степ-ча-ча-ча». На відміну від інших латинських танців, джайв не є прогресивним — більшість фігур виконуються на місці або з мінімальним просуванням. Характерною особливістю є пампінг-екшн (pumping action) — енергійне згинання та розгинання ніг, що створює динамічний, живий вигляд танцю. Джайв вимагає відмінної фізичної форми, витривалості та швидкості. Танець передає веселощі, молодечий запал та безтурботність, часто виконується в кінці змагань як кульмінація програми.',
    description_long_en:
      'Jive is the fastest and most energetic dance in the Latin American program, performed to 4/4 time music at approximately 44 bars per minute. The dance evolved from swing and Lindy Hop, which originated in the USA. Jive is characterized by extreme energy, fast footwork, sharp kicks, and bounces. Basic rhythm: "one-two-cha-cha-cha" or "rock-step-cha-cha-cha." Unlike other Latin dances, jive is not progressive — most figures are performed in place or with minimal travel. The characteristic feature is pumping action — energetic bending and straightening of legs creating dynamic, lively appearance of the dance. Jive requires excellent physical fitness, stamina, and speed. The dance conveys joy, youthful exuberance, and carefree spirit, often performed at the end of competitions as the culmination of the program.',
    difficulty_level_uk: 'Початковий рівень',
    difficulty_level_en: 'Beginner level',
  },
];

/** @param {import('knex').Knex} knex */
exports.seed = async function (knex) {
  await knex('dances').insert(DANCES).onConflict('id').ignore();
  await knex.raw(`SELECT setval('dances_id_seq', (SELECT MAX(id) FROM dances))`);
};
