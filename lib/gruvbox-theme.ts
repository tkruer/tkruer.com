// Gruvbox dark (medium) as a Shiki theme. The bundled Shiki version has no
// gruvbox theme, so the palette from https://github.com/morhetz/gruvbox is
// mapped onto TextMate scopes here.
const c = {
  bg: '#282828',
  bg1: '#3c3836',
  fg: '#ebdbb2',
  gray: '#928374',
  red: '#fb4934',
  green: '#b8bb26',
  yellow: '#fabd2f',
  blue: '#83a598',
  purple: '#d3869b',
  aqua: '#8ec07c',
  orange: '#fe8019',
}

export const gruvboxDark = {
  name: 'gruvbox-dark',
  type: 'dark' as const,
  colors: {
    'editor.background': c.bg,
    'editor.foreground': c.fg,
    'editor.lineHighlightBackground': c.bg1,
  },
  tokenColors: [
    { settings: { background: c.bg, foreground: c.fg } },
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: c.gray, fontStyle: 'italic' },
    },
    {
      scope: ['keyword', 'storage', 'storage.type', 'storage.modifier'],
      settings: { foreground: c.red },
    },
    {
      scope: ['keyword.operator', 'punctuation.separator', 'punctuation.accessor'],
      settings: { foreground: c.fg },
    },
    {
      scope: ['string', 'string.quoted', 'markup.inline.raw'],
      settings: { foreground: c.green },
    },
    {
      scope: ['constant.character.escape', 'string.regexp'],
      settings: { foreground: c.orange },
    },
    {
      scope: ['constant.numeric', 'constant.language', 'constant.other', 'support.constant'],
      settings: { foreground: c.purple },
    },
    {
      scope: ['entity.name.function', 'support.function', 'meta.function-call'],
      settings: { foreground: c.aqua },
    },
    {
      scope: ['entity.name.type', 'entity.name.class', 'entity.name.struct', 'entity.name.enum', 'support.type', 'support.class'],
      settings: { foreground: c.yellow },
    },
    {
      scope: ['entity.name.namespace', 'entity.name.module'],
      settings: { foreground: c.aqua },
    },
    {
      scope: ['variable.parameter', 'variable.other.member', 'meta.attribute', 'entity.other.attribute-name'],
      settings: { foreground: c.blue },
    },
    {
      scope: ['entity.name.function.macro', 'support.function.macro', 'entity.name.tag'],
      settings: { foreground: c.orange },
    },
    {
      scope: ['variable.language', 'keyword.other.self', 'variable.language.self'],
      settings: { foreground: c.purple },
    },
    {
      scope: ['entity.name.lifetime', 'storage.modifier.lifetime'],
      settings: { foreground: c.orange },
    },
  ],
}
