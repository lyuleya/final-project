'use strict';

const DANCE_ID = {
  SLOW_WALTZ: 1,
  VIENNESE_WALTZ: 3,
  SAMBA: 6,
  RUMBA: 8,
};

const SIMPLE_TEMPLATES = [
  {
    id: 1,
    type: 'moves_count',
    title_uk: '3 рухи за 1 день',
    title_en: '3 Moves in 1 Day',
    dance_id: null,
    moves_target: 3,
    duration_days: 1,
  },
  {
    id: 2,
    type: 'moves_count',
    title_uk: '5 рухів за 7 днів',
    title_en: '5 Moves in 7 Days',
    dance_id: null,
    moves_target: 5,
    duration_days: 7,
  },
  {
    id: 3,
    type: 'moves_count',
    title_uk: '10 рухів за 21 день',
    title_en: '10 Moves in 21 Days',
    dance_id: null,
    moves_target: 10,
    duration_days: 21,
  },
];

const MIXED_TEMPLATES = [
  {
    template: {
      id: 4,
      type: 'mixed_moves',
      title_uk: '1 рух самби та 3 рухи румби за 5 днів',
      title_en: '1 Samba Move and 3 Rumba Moves in 5 Days',
      dance_id: null,
      moves_target: null,
      duration_days: 5,
    },
    dance_targets: [
      { id: 1, dance_id: DANCE_ID.SAMBA, moves_target: 1 },
      { id: 2, dance_id: DANCE_ID.RUMBA, moves_target: 3 },
    ],
  },
  {
    template: {
      id: 5,
      type: 'mixed_moves',
      title_uk: '2 рухи повільного вальсу та 3 рухи віденського вальсу за 10 днів',
      title_en: '2 Slow Waltz Moves and 3 Viennese Waltz Moves in 10 Days',
      dance_id: null,
      moves_target: null,
      duration_days: 10,
    },
    dance_targets: [
      { id: 3, dance_id: DANCE_ID.SLOW_WALTZ, moves_target: 2 },
      { id: 4, dance_id: DANCE_ID.VIENNESE_WALTZ, moves_target: 3 },
    ],
  },
];

/** @param {import('knex').Knex} knex */
exports.seed = async function (knex) {
  await knex('challenge_templates')
    .insert(SIMPLE_TEMPLATES)
    .onConflict('id')
    .ignore();

  for (const { template, dance_targets } of MIXED_TEMPLATES) {
    await knex('challenge_templates')
      .insert(template)
      .onConflict('id')
      .ignore();

    await knex('challenge_template_dance_targets')
      .insert(dance_targets.map((t) => ({ ...t, template_id: template.id })))
      .onConflict('id')
      .ignore();
  }

  await knex.raw(
    `SELECT setval('challenge_templates_id_seq', (SELECT MAX(id) FROM challenge_templates))`,
  );
  await knex.raw(
    `SELECT setval('challenge_template_dance_targets_id_seq', (SELECT MAX(id) FROM challenge_template_dance_targets))`,
  );
};
