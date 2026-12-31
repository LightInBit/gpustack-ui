import assert from 'node:assert/strict';
import { test } from 'node:test';
const { brandMessages } = await import('../../utils/branding.ts');

for (const locale of ['zh-CN', 'en-US', 'ru-RU', 'ja-JP', 'tr-TR']) {
  test(`${locale} uses the product name in login prompts and the footer`, async () => {
    const common = (await import(`../${locale}/common.ts`)).default;
    const users = (await import(`../${locale}/users.ts`)).default;
    const messages = brandMessages(locale, {
      ...common,
      ...users,
      'GPUStack.example': 'GPUStack {name} gpustack https://docs.gpustack.ai'
    });
    const brand = locale === 'zh-CN' ? '乾元' : 'Token Origin';
    assert.equal(messages['settings.company'], brand);
    assert.ok(messages['users.login.getInitialPassword'].includes(brand));
    assert.equal(
      messages['GPUStack.example'],
      `${brand} {name} gpustack https://docs.gpustack.ai`
    );
  });
}
