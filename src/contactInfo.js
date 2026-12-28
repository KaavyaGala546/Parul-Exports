// Address shown on the site; every email link and form inquiry goes here
export const EMAIL = 'parulexports@gmail.com';

// Copied on every inquiry
const CC = 'karangogri@gmail.com';

export function mailtoLink({ subject, body } = {}) {
  const params = [`cc=${CC}`];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${EMAIL}?${params.join('&')}`;
}
