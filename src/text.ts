/** Keeps dates and names on one line: no break before a number, none inside "fork–join". */
export const tidy = (s: string) =>
  s
    .replace(/(AMTE(?:\+\+)?|ISC|February|April|May|June) (?=\d)/g, '$1\u00a0')
    .replace(/(\p{L})–(?=\p{L})/gu, '$1\u2060–\u2060');
