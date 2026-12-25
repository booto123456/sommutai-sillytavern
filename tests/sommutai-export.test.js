import { toSommutCard } from '../public/scripts/sommutai-export.js';

test('keeps authored text and enabled keyword lore without private state', () => {
    const data = {
        name: 'แสงดาว',
        description: 'ผู้เฝ้าหอคอย',
        first_mes: 'สวัสดี {{user}}',
        extensions: { private: 'secret' },
        system_prompt: 'secret',
        character_book: { entries: [
            { keys: ['ดาว'], content: 'ดวงที่เจ็ด', enabled: true },
            { keys: ['เก่า'], content: 'secret', enabled: false },
            { keys: ['.*'], content: 'secret', use_regex: true },
        ] },
    };
    const card = toSommutCard({ data });
    expect(card.spec).toBe('chara_card_v2');
    expect(card.data.name).toBe(data.name);
    expect(card.data.first_mes).toBe(data.first_mes);
    expect(card.data.character_book.entries).toHaveLength(1);
    expect(card.data.character_book.entries[0].content).toBe('ดวงที่เจ็ด');
    expect(JSON.stringify(card)).not.toContain('secret');
    expect(data.character_book.entries).toHaveLength(3);
});

test('accepts an old character and rejects an unnamed export', () => {
    expect(toSommutCard({ name: 'Rose' }).data.tags).toEqual([]);
    expect(() => toSommutCard({ data: {} })).toThrow();
});
