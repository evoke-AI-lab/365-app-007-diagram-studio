import { diagramTask, validQuestionCode } from '../week-one/src/dse-practice.js'
import { dd365Files, dseTexts } from '../../lib/i18n.ts'

export const design = {
  main: {
    activity: diagramTask,
    validQuestionCode,
    practice: {
      when: 'body.examOpen',
      nav: ['w:exPractice'],
      save: 'w:exPractice>w:exStore',
      open: 'w:exPractice>w:exRecover',
    },
    head: '#app > header.mast',
    guide: 'body:not(.examOpen) [data-w=learn],#examLab [data-w=exTeach]',
    lang: 'w:exLang',
    demo: 'w:stage',
    nav: ['w:mathBook', 'w:mathSeries'],
    files: [
      { action: 'w:exPrint', caption: { 'zh-HK': dseTexts.ui.print[0], en: dseTexts.ui.print[1] } },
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
      save: 'd:files>d:save',
      open: 'd:files>d:read',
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
