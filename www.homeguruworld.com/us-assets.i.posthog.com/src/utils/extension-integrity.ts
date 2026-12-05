// scripts/embed-extension-integrity.mjs replaces each placeholder in the built bundles with the SHA-384
// of that extension's final emitted bytes. Unreplaced placeholders are not valid hashes, so they fail closed.
export const EXTENSION_INTEGRITY: Record<string, string> = {
    'conversations.js': 'sha384-XUuh6tZAWPuOsfn2SMAoa+C6LP3EkCnyJhYFDAPMXc0K2kNrZAKLk80Nv9BprWYT',
    'crisp-chat-integration.js': 'sha384-qVSPPiM5PHJlVNpiLPyETnf0VXOGevtCqjm2K8EmWnKpLQnY/TMu+iLJ8wWLW8iA',
    'dead-clicks-autocapture.js': 'sha384-MYefNCyD6/XLhTOKa8DavuGsgGJvAJO/X4iqoFkAqgGk7H9qgcIoysU9F2qVGMk1',
    'exception-autocapture.js': 'sha384-miJNvXEqyiBQpQrLVO7Yfby3J/doNarkjZX+a1eOKpGkF23r0WwtkxSSPyz/ngDx',
    'intercom-integration.js': 'sha384-gWEoUxf+HEPSZ4GZthxep/3LlEectgXxzj8uWkW7dnvRRV6AKkHXtZEmcb0OqOvn',
    'lazy-recorder.js': 'sha384-uymEbgKd11BdHW4MJwc6o1y20JEMuUUn6l05t+hW3O9Hy4TUGMRyCTzQ5Ae6RELk',
    'logs.js': 'sha384-HGXa+FeVH5JwY3bwubM1EJrP+LG95rh6oU9TbtzHZLs1ECpl5mCXv5FcYF8SgNjk',
    'product-tours.js': 'sha384-TlWlQfnDBI1yB3+CuhSTePe38C4bKqQwtK1m0/T6kk/EAsKbWvIya0UeuVkDmSV7',
    'recorder.js': 'sha384-mbGxroGcutPRgExH/8kRdf1/dxsbzb38Nr87Suf0bG6sVsxWNQUqNP7U4umSj0zK',
    'surveys.js': 'sha384-r2Wum949uXmTVyRJPdJO4eXSNXx0+OpFunedcijPHLto2/LhGbcHPwaH5KQDd5nP',
    'tracing-headers.js': 'sha384-YbarJAytAwd+Z03GsubIJSc7GRkv5X3WtYcQD1wO/QwfEhdX97L+ROf29jYzn7t9',
    'web-vitals-soft-navs.js': 'sha384-recN8i2tLQWaeNtCAnErAmFlgg4+33FAHvs8l84aE+SHr6oqLAPwhFVZdP4SfKT6',
    'web-vitals-with-attribution-soft-navs.js':
        'sha384-f9L4YQQre9lKeUzyvy2Kt4dHLIXECipeMmbr7SPQAOqLi+ZCHbh1I1g/OwsK/zrp',
    'web-vitals-with-attribution.js': 'sha384-QVSLDmgzPE1K6g6gBB8QKx/YDQbI2ot0gAcajFIAkGf34SWA3oe6m+WzcmbzpVjD',
    'web-vitals.js': 'sha384-wNvgQ2MIesvfVwpUOblaIO/5weiMjR0Ld1eSNtW14MURV24BwfW8Svo6TsBJ3Bk9',
}
