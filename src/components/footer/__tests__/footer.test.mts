import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

mock.module('@umijs/max', {
  namedExports: {
    useIntl: () => ({
      formatMessage: ({ id }: { id: string }) => id
    })
  }
});

const { default: Footer } = await import('../index.tsx');

test('the login footer only links to the company and has no version button', () => {
  const html = renderToStaticMarkup(createElement(Footer));
  assert.ok(html.includes(`© ${new Date().getFullYear()}`));
  assert.match(html, /settings\.company/);
  assert.equal(html.match(/<a\b/g)?.length, 1);
  assert.doesNotMatch(html, /common\.button\.help|<button\b/);
});
