// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.insert': 'Insert emoji',

  // Picker
  'picker.search': 'Search emojis',
  'picker.frequent': 'Frequently used',
  'picker.results': 'Search results',
  'picker.emojis': 'Emojis',
  'picker.noMatch': 'No emojis match "{query}"',
  'picker.noMatchShort': 'No emojis match',
  'picker.hint': 'Search by name, keyword, :shortcode: or paste an emoji.',
  'picker.count': '{count} emojis',
  'picker.keys': '↵ insert · ⇧↵ keep',
  'picker.unsupported': 'May not display on this device',
  'picker.usedOften': 'Used often',
  'picker.tone': 'Skin tone: {tone}',

  // Skin tones
  'tone.0': 'Default',
  'tone.1': 'Light',
  'tone.2': 'Medium-light',
  'tone.3': 'Medium',
  'tone.4': 'Medium-dark',
  'tone.5': 'Dark',

  // Categories
  'group.0': 'Smileys & emotion',
  'group.1': 'People & body',
  'group.2': 'Animals & nature',
  'group.3': 'Food & drink',
  'group.4': 'Travel & places',
  'group.5': 'Activities',
  'group.6': 'Objects',
  'group.7': 'Symbols',
  'group.8': 'Flags',

  // Notices
  'notice.copied': '{char} copied',
  'notice.selectNote': '{char}: select a note to insert it',
  'notice.checking': 'Checking which emojis this device can display',

  // Settings
  'settings.picker': 'Picker',
  'settings.tone.name': 'Skin tone',
  'settings.tone.desc': 'Used for emojis that have skin tone variants, such as 👋. The picker has a button for it too.',
  'settings.frequent.name': 'Frequently used shown',
  'settings.frequent.desc': 'How many often-used emojis the picker lists at the top. Zero hides the section.',
  'settings.editorMenu': 'Show the picker in the editor menu',
  'settings.typing': 'Typing',
  'settings.suggest.name': 'Suggest while typing',
  'settings.suggest.desc': 'Type a colon and two letters, like :smi, to get emoji suggestions in the editor.',
  'settings.minChars.name': 'Letters before suggesting',
  'settings.minChars.desc': 'Characters needed after the colon.',
  'settings.suggestMax': 'Suggestions shown',
  'settings.closingColon.name': 'Convert complete shortcodes',
  'settings.closingColon.desc': 'Typing the closing colon of :tada: turns it into 🎉. Undo brings the text back.',
  'settings.data': 'Data',
  'settings.unsupported.name': 'Show emojis this device cannot display',
  'settings.unsupported.desc': 'Newer emojis can show up as empty boxes on older systems. They are hidden unless you turn this on.',
  'settings.checkAgain': 'Check again',
  'settings.history.name': 'Frequently used emojis',
  'settings.history.desc': 'The history behind the frequently used section and the order of suggestions.',
  'settings.clearConfirm': 'Click again to clear',
  'settings.clear': 'Clear',
} as const;

export default en;
