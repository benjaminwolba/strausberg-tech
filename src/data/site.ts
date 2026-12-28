// Who runs the site. Fill these in before launch: the legal pages, the footer
// and the contact button read from here. Empty required fields show up as
// marked gaps on the legal pages, and the build prints a warning.

export const site = {
  /** Person or organisation legally responsible for the site */
  name: '',
  /** Only for companies and associations: who represents it */
  representative: '',
  street: '',
  city: '',
  email: '',
  phone: '',
  /** Only if they exist: e.g. 'Amtsgericht Frankfurt (Oder), HRB 12345' */
  register: '',
  vatId: '',
  /** Person responsible for editorial content; needs the same address or their own */
  editor: '',
  /** Hosting company, name and address, for the privacy page */
  host: '',
};

export const required = ['name', 'street', 'city', 'email', 'editor', 'host'] as const;
export const missing = required.filter((k) => !site[k]);
