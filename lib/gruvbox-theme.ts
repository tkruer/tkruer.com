// Gruvbox (medium contrast) as Shiki themes, light and dark. The bundled
// Shiki version has no gruvbox theme, so the palettes from
// https://github.com/morhetz/gruvbox are mapped onto TextMate scopes here.
type Palette = Record<
  'bg' | 'bg1' | 'fg' | 'gray' | 'red' | 'green' | 'yellow' | 'blue' | 'purple' | 'aqua' | 'orange',
  string
>

const dark: Palette = {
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

const light: Palette = {
  bg: '#fbf1c7',
  bg1: '#ebdbb2',
  fg: '#3c3836',
  gray: '#928374',
  red: '#9d0006',
  green: '#79740e',
  yellow: '#b57614',
  blue: '#076678',
  purple: '#8f3f71',
  aqua: '#427b58',
  orange: '#af3a03',
}

const gruvbox = (name: string, type: 'light' | 'dark', c: Palette) => ({
  name,
  type,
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
})

export const gruvboxDark = gruvbox('gruvbox-dark', 'dark', dark)
export const gruvboxLight = gruvbox('gruvbox-light', 'light', light)
