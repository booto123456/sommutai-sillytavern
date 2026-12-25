/**
 * Build a portable V2 card from the normal character export.
 * Only text and simple keyword lore are consumed by SommutAI.
 * @param {object} input Character card from the JSON export route.
 * @returns {object} Portable card.
 */
export function toSommutCard(input) {
    const data = input?.data ?? input;
    if (typeof data?.name !== 'string' || !data.name.trim()) {
        throw new TypeError('Missing character name');
    }

    const text = value => typeof value === 'string' ? value : '';
    const strings = value => Array.isArray(value) ? value.filter(item => typeof item === 'string') : [];
    const lore = data.character_book?.entries;
    const entries = (Array.isArray(lore) ? lore : [])
        .filter(e => e && e.enabled !== false && !e.use_regex && !e.constant && strings(e.keys).length)
        .map((e, index) => ({
            keys: strings(e.keys),
            content: text(e.content),
            enabled: true,
            insertion_order: index,
            extensions: {},
        }));

    return {
        spec: 'chara_card_v2',
        spec_version: '2.0',
        data: {
            name: data.name,
            description: text(data.description),
            personality: text(data.personality),
            scenario: text(data.scenario),
            first_mes: text(data.first_mes),
            mes_example: text(data.mes_example),
            tags: strings(data.tags),
            character_book: { entries, extensions: {} },
            creator: text(data.creator),
            character_version: text(data.character_version),
            creator_notes: '',
            alternate_greetings: [],
            system_prompt: '',
            post_history_instructions: '',
            extensions: {},
        },
    };
}
