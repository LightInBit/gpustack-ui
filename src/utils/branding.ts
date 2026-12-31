// Apply the product name only to host display strings. Message IDs, plugin
// overrides, CLI names and lowercase URLs retain their original spelling.
export function brandMessages(
  locale: string,
  messages: Record<string, string>
) {
  const brand = locale === 'zh-CN' ? '乾元' : 'Token Origin';
  return Object.fromEntries(
    Object.entries(messages).map(([id, text]) => [
      id,
      text.replace(/\bGPUStack\b/g, brand)
    ])
  );
}
