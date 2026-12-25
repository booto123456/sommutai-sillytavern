import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { testSetup } from './frontent-test-utils.js';

test.beforeEach(testSetup.awaitST);

async function openPanel(page) {
    const welcome = page.locator('dialog[open]').filter({ hasText: 'Welcome to SillyTavern!' });
    if (await welcome.count()) {
        await welcome.getByText('Save', { exact: true }).click();
    }
    if (!(await page.locator('#right-nav-panel').isVisible())) {
        await page.locator('#rightNavDrawerIcon').click();
    }
}

test('downloads a portable SommutAI JSON card from the character export menu', async ({ page }) => {
    await openPanel(page);
    const name = 'นาวา ' + Date.now();
    const avatar = await page.evaluate(async name => {
        const ctx = SillyTavern.getContext();
        const data = {
            name,
            first_mes: 'สวัสดี {{user}}',
            personality: 'ใจดี',
            scenario: 'ท่าเรือ',
            mes_example: '',
            description: 'ตามหาเรือลำสุดท้าย',
            tags: [],
            system_prompt: 'Not shared',
        };
        const file = new File([JSON.stringify({ spec: 'chara_card_v2', spec_version: '2.0', data })], 'sommutai.json', { type: 'application/json' });
        const [avatar] = await ctx.characterCards.import([file]);
        const id = SillyTavern.getContext().characters.findIndex(x => x.avatar === avatar);
        await ctx.selectCharacterById(id);
        return avatar;
    }, name);
    try {
        await page.locator('#export_button').click();
        const download = page.waitForEvent('download');
        await page.locator('#export_format_popup [data-format="sommutai"]').click();
        const file = await download;
        expect(file.suggestedFilename()).toMatch(/\.sommutai\.json$/);
        const card = JSON.parse(await readFile(await file.path(), 'utf8'));
        expect(card.spec).toBe('chara_card_v2');
        expect(card.data).toMatchObject({ name, first_mes: 'สวัสดี {{user}}', system_prompt: '' });
    } finally {
        await page.evaluate(async avatar => {
            const { deleteCharacter } = await import('./script.js');
            await deleteCharacter([avatar], { deleteChats: true });
        }, avatar);
    }
});
