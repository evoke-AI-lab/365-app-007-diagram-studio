import { dd365Files } from '../../lib/i18n.ts'

export const design = {
  main: {
    head: '#app > header.mast',
    guide: 'w:learn',
    demo: 'w:stage',
    nav: ['w:mathBook', 'w:mathSeries'],
    files: [
      {
        action: 'w:mathBook',
        caption: dd365Files.main_primary_1,
      },
      {
        action: 'w:mathSeries',
        caption: dd365Files.main_primary_2,
      },
    ],
    alternate: {
      when: 'body:not(.exploring)',
      nav: ['w:mathExplore', 'd:book'],
      undo: 'd:undo',
      redo: 'd:redo',
      files: [
        {
          action: 'd:output',
          caption: dd365Files.main_alternate_1,
        },
        {
          action: 'd:files',
          caption: dd365Files.main_alternate_2,
        },
      ],
    },
  },
}
