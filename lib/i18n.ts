import type { KeptButton, KeptState } from './kept-work'

// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  back: '返回 {brand}',
  loading: '正在準備課堂材料…',
  needsJs: '請啟用 JavaScript，再重新載入。',
  loadFailed: '課堂材料未能載入。請檢查連線或重新由入口網站開啟。',
  retry: '重新載入',
  starter: '這是開發範本。請先完成實際活動及測試，再加入課堂目錄。',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  creditExhausted: '免費額度已用完',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  aiCheck: 'AI 可能會出錯，使用前請先核對。',
  noCredit: '你現在沒有可用的 AI 額度',
  creditPage: '查看你的額度和原因',
  aiOff: '這裏尚未開通 AI。',
  answerUnusable: 'AI 的回應不完整或不合用，請再試一次。',
  checkInput: '請檢查你輸入的內容：可能沒有填寫，或者太長。',
  filesLabel: '附加檔案（可以不加）',
  filesKinds: '圖片、PDF、Word、PowerPoint 和 Excel（新舊版本）、RTF、OpenDocument、Pages、Keynote、Numbers、影片、文字檔，或整個資料夾。大小和數目不限。影片只看畫面，不聽聲音。',
  filesPrivacy: '檔案內容會傳送到 AI 服務。請先遮蓋學生的姓名和其他個人資料。',
  chooseFiles: '選擇檔案',
  chooseFolder: '選擇資料夾',
  dropFiles: '也可以把檔案或資料夾拖到這裏。',
  filesChosen: '已選 {count} 個檔案。AI 只知道編號，不知道檔案名稱，除非你在問題中寫出名稱。',
  removeFile: '移除 {name}',
  removeAllFiles: '全部移除',
  readingFiles: '正在讀第 {file} 個檔案，共 {files} 個。',
  notesOnFiles: '檔案較多，AI 會分開閱讀，已讀完 {notes} 部分。',
  filesUnreadable: '所選的檔案全部未能讀取，所以沒有問 AI。原因寫在每個檔案旁邊。',
  whyEmpty: '在這個檔案裏找不到可以讀取的文字或圖片。',
  whyUnsupported: '不支援這種檔案。如果是文件，請先存成 PDF；如果是壓縮檔，請先解壓，再加入裏面的檔案。',
  whyOldOffice: '這個檔案用了 1997 年之前的 Office 格式。請先用 Word、Excel 或 PowerPoint 開啟，再另存為新的格式或 PDF。',
  whyPassword: '這個檔案有密碼。請先移除密碼。',
  whyDamaged: '檔案損壞，或未能讀完。',
  whyPicture: '這個瀏覽器打不開這種圖片。請先存成 JPEG 或 PNG。',
  whyVideo: '這個瀏覽器播放不到這段影片。請先轉成 MP4（H.264）。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
  whyNoText: '在這個檔案裏找不到文字，而這種檔案裏的圖片不會讀。如果有圖片，請先存成 PDF。',
  whyOldIwork: '這個檔案用了 2013 年之前的 Pages、Keynote 或 Numbers 格式。請先用較新的版本開啟並儲存，或者存成 PDF。',
  whySound: '這是錄音或音樂。這裏的 AI 只會讀和看，不會聽。',
  whyGoogle: '這只是 Google 文件的連結，裏面沒有內容。請先在 Google 下載為 Word、Excel、PowerPoint 或 PDF。',
  whyGoogleLink: '這只是 Google 服務的連結，裏面沒有內容。請先在 Google 開啟，再把需要的內容存成 PDF 或截圖。',
  whyTooLong: '這個檔案的文字太多，未能讀完。請先分成幾個較小的檔案。',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  back: 'Back to {brand}',
  loading: 'Preparing the activity…',
  needsJs: 'Enable JavaScript and reload the page.',
  loadFailed: 'Could not load the activity. Check the connection or reopen it from the portal.',
  retry: 'Reload',
  starter: 'Development starter. Complete and test the activity before adding it to a class catalogue.',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  creditExhausted: 'Your free AI credit is used up',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  aiCheck: 'AI can be wrong. Check the answer before you use it.',
  noCredit: 'You have no AI credit to use at the moment',
  creditPage: 'See your credit, and why',
  aiOff: 'AI is not switched on here yet.',
  answerUnusable: 'The AI\'s answer was incomplete or could not be used. Please try again.',
  checkInput: 'Please check what you entered: something is missing or too long.',
  filesLabel: 'Add files (optional)',
  filesKinds: 'Pictures, PDF, Word, PowerPoint and Excel (old and new), RTF, OpenDocument, Pages, Keynote, Numbers, videos, text files, or a whole folder. Any size and any number. A video is watched, not listened to.',
  filesPrivacy: 'What is in the files is sent to the AI service. Cover the names and other personal details of pupils first.',
  chooseFiles: 'Choose files',
  chooseFolder: 'Choose a folder',
  dropFiles: 'You can also drop files or a folder here.',
  filesChosen: 'Files chosen: {count}. The AI knows them by their numbers, and by name only if you write the name in your question.',
  removeFile: 'Remove {name}',
  removeAllFiles: 'Remove all',
  readingFiles: 'Reading file {file} of {files}.',
  notesOnFiles: 'There is a lot to read, so the AI reads it in parts. Parts read so far: {notes}.',
  filesUnreadable: 'None of the files could be read, so the AI was not asked. The reason is beside each file.',
  whyEmpty: 'No text or picture that can be read was found in this file.',
  whyUnsupported: 'This kind of file cannot be read. If it is a document, save it as a PDF first. If it is a zip or another archive, unpack it first and add the files in it.',
  whyOldOffice: 'This file is in a format of Office from before 1997. Open it in Word, Excel or PowerPoint first, and save it in the new format or as a PDF.',
  whyPassword: 'This file has a password. Remove the password first.',
  whyDamaged: 'The file is damaged, or could not be read to its end.',
  whyPicture: 'This browser cannot open this kind of picture. Save it as JPEG or PNG first.',
  whyVideo: 'This browser cannot play this video. Convert it to MP4 (H.264) first.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
  whyNoText: 'No text was found in this file, and pictures in this kind of file are not read. If it has some, save it as a PDF first.',
  whyOldIwork: 'This file is in a format of Pages, Keynote or Numbers from before 2013. Open and save it in a newer version first, or save it as a PDF.',
  whySound: 'This is a sound recording or music. The AI here reads and looks, but does not listen.',
  whyGoogle: 'This is only a link to a Google file, with nothing in it. Download it from Google as Word, Excel, PowerPoint or PDF first.',
  whyGoogleLink: 'This is only a link to something at Google, with nothing in it. Open it there first, and save what you need as a PDF or a screenshot.',
  whyTooLong: 'There is more text in this file than can be read. Split it into smaller files first.',
}

const messages: Record<Locale, Record<Key, string>> = { 'zh-HK': zhHK, en }

/**
 * The first language in an Accept-Language header (browsers list them by preference) that the app knows, else Chinese.
 * Cantonese, which has a tag of its own (`yue`), is Chinese here.
 */
export function localeFrom(acceptLanguage: string | null): Locale {
  const known = (acceptLanguage ?? '').split(',').map((s) => /^\s*(zh|yue|en)\s*(?:[-;]|$)/i.exec(s)?.[1].toLowerCase())
  return known.find(Boolean) === 'en' ? 'en' : 'zh-HK'
}

/** The text for `key` in `locale`, with `{name}` placeholders filled from `values`. */
export function t(locale: Locale, key: Key, values: Record<string, string> = {}): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (m, name: string) => values[name] ?? m)
}

/**
 * What an app that keeps work (lib/kept-work.ts) says of it: each state, each button with what it asks first, and the two of the choice
 * in `two`. The button is the one that `button()` gives.
 */
export const keptWords: Record<KeptState | KeptButton | `${KeptButton}Ask` | 'elsewhereAsk' | 'chooseHere' | 'chooseAccount', Record<Locale, string>> = {
  off: { 'zh-HK': '作品只留在本頁。離開前請儲存作品檔。', en: 'Work stays on this page. Save a file before leaving.' },
  unseen: {
    'zh-HK': '你的 365 帳戶內有這個 App 的作品，但暫時未能載入，本頁會再嘗試。如已在本頁開始寫，請先儲存作品檔。',
    en: 'Your 365 account has work from this app, but it could not be loaded yet. This page will try again. If you have already started writing here, save a file first.',
  },
  left: {
    'zh-HK': '你的 365 帳戶內仍有這個 App 的作品。本頁之後的更改不再保留，離開前請儲存作品檔。',
    en: 'Your 365 account still has work from this app. Changes on this page are no longer kept. Save a file before leaving.',
  },
  saving: { 'zh-HK': '正在保留…', en: 'Keeping…' },
  kept: { 'zh-HK': '已保留在這部裝置。請不時儲存作品檔作備份。', en: 'Kept on this device. Save a file now and then as a backup.' },
  both: { 'zh-HK': '已保留在這部裝置和你的 365 帳戶。請不時儲存作品檔作備份。', en: 'Kept on this device and in your 365 account. Save a file now and then as a backup.' },
  account: { 'zh-HK': '已保留在你的 365 帳戶，這部裝置沒有副本。', en: 'Kept in your 365 account, with no copy on this device.' },
  two: {
    'zh-HK': '這裏的作品與 365 帳戶內的不同。請選擇繼續使用哪一份；另一份會被取代，請先儲存作品檔。',
    en: 'The work here and the work in your 365 account differ. Choose which one to go on with. It replaces the other, so save a file first.',
  },
  failed: { 'zh-HK': '未能保留。離開前請儲存作品檔。', en: 'Your work could not be kept. Save a file before leaving.' },
  elsewhere: {
    'zh-HK': '保留的作品已在另一個分頁改動，本頁不再自動保留。請儲存作品檔，或重新載入。',
    en: 'The kept work was changed in another tab, so this page keeps no more. Save a file, or reload.',
  },
  elsewhereAsk: {
    'zh-HK': '要刪除這個瀏覽器保留的作品嗎？它可能是另一份，而且比本頁的更新。想先看看，請返回，儲存本頁的作品檔，再重新載入。本頁的作品不受影響。',
    en: 'Delete what this browser keeps? It may be other work, newer than this page. To look at it first, go back, save a file of this page and reload. What is on this page stays.',
  },
  unreadable: {
    'zh-HK': '未能讀取之前保留的作品。如要重新保留，請先刪除它。',
    en: 'The work that was kept cannot be read. To start again, delete it first.',
  },
  keep: { 'zh-HK': '在這部裝置保留', en: 'Keep on this device' },
  keepAsk: {
    'zh-HK': '請只在自己的裝置上保留。下次在這個瀏覽器開啟時，作品會自動出現。使用同一帳戶的人會看到它，這個網站的其他 App 亦可讀取，所以不要寫下私人資料。瀏覽器可能會清除作品，請另存作品檔作備份。',
    en: 'Only on your own device. Your work will be here the next time you open this page in this browser. Anyone who uses the same account will see it, and other apps on this website can read it, so write nothing private. The browser may clear it: save a file as a backup.',
  },
  keepBoth: { 'zh-HK': '在這部裝置及 365 帳戶保留', en: 'Keep here and in my 365 account' },
  keepBothAsk: {
    'zh-HK': '作品會保留在這部裝置，並存入你的 365 帳戶，讓你在其他裝置繼續。請只在自己的裝置上這樣做。使用同一帳戶的人會看到並可更改它，這個網站的其他 App 亦可讀取，營運 365 的人員技術上亦能讀取，所以不要寫下私人資料。作品會一直保留，直至你在這裏或 365 的「設定」刪除。請另存作品檔作備份。',
    en: 'Your work is kept on this device and in your 365 account, so that you can go on with it on another one. Only on your own device. Anyone who uses the same account can see and change it, other apps on this website can read it, and so can the people who run 365, so write nothing private. It stays until you delete it here or in the settings of 365. Save a file as a backup.',
  },
  forget: { 'zh-HK': '不再保留', en: 'Stop keeping' },
  forgetAsk: {
    'zh-HK': '要刪除這部裝置上保留的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work kept on this device? What is on this page stays. Save a file before leaving.',
  },
  forgetHere: { 'zh-HK': '從這部裝置移除', en: 'Remove from this device' },
  forgetHereAsk: {
    'zh-HK': '要移除這部裝置上的副本嗎？365 帳戶內的作品會保留。',
    en: 'Remove the copy on this device? The work in your 365 account stays.',
  },
  forgetAccount: { 'zh-HK': '從 365 帳戶刪除', en: 'Delete from my 365 account' },
  forgetAccountAsk: {
    'zh-HK': '要刪除 365 帳戶內的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work in your 365 account? What is on this page stays. Save a file before leaving.',
  },
  chooseHere: { 'zh-HK': '用這裏的作品', en: 'Use the work here' },
  chooseAccount: { 'zh-HK': '用 365 帳戶的作品', en: 'Use the one in my account' },
}

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    leadIn: "課堂安排",
    clarify: "學生卡住時",
    exitCheck: "離堂前",
    planExtra: "按時長帶領、追問及評估",
    overlayTrial: "開啟疊圖實驗",
    notebookName: "我的練習",
    bookName: "插圖冊",
    practiceHint: "下載時，插圖冊與練習答案各有一個檔案。請在「我的練習」重開練習檔。",
    criticalAngle: "臨界角",
    slopePrecision: "斜率最多可輸入兩位小數，例如 1.05。",
    invalidTask: "題碼無效",
    invalidTaskHelp: "請在本頁選擇另一個練習。",
    exploreInstead: "自行練習",
    storyName: "紙偶故事",
    filmName: "剪接室電影",
    storySeparate: "故事和電影分開儲存。請返回相應的片場開啟作品。",
    alsoOpen: "還有另一份作品未儲存",
    lab: "探究",
    labTitle: "我的探究",
    lessonPlan: "教師教案",
    planPrint: "預覽及下載教案",
    coaching: "帶領方法",
    checkProject: "請到「下載項目」查看最新的作品檔。若已取消，請重新儲存。",
    confirmed: "已找到作品檔",
    stillWorking: "尚未儲存",
    checked: "已確認保留這個版本。",
    noAuto: "離開前請儲存進度。下次按「開啟舊作」選取作品檔。",
    keepTitle: "保留作品",
    keepHint: "想下次繼續？請在「檔案」查看「在這部裝置保留」或帳戶選項。",
    keepBack: "已取回上次保留的插圖冊和練習答案。",
    startHere: "開始試驗",
    typeGame: "遊戲",
    typeStudio: "創作實驗",
    typeTool: "學習工具",
    typeLab: "探究實驗室",
    again: "稍後確認",
    previewTitle: "列印預覽",
    printBack: "返回",
    saveHTML: "下載 HTML",
    noPrint: "未能開啟列印視窗。請直接下載 PDF。",
    printHint: "可直接下載圖像版 PDF。如需選取文字，請下載 HTML 或使用系統列印。",
    systemPrint: "系統列印",
    savePDF: "下載 PDF",
    pdfError: "未能建立 PDF。請下載 HTML，以瀏覽器開啟後列印。",
    moveHere: "轉至本頁",
    moveHint: "將投影移至本頁，保留步驟、計時及筆畫。",
    graphics: "繪圖方式",
    flat: "另開輕量版",
    depth: "另開立體版",
    alternate: "從示例開始，本頁保留。立體效果視裝置的圖像處理能力而定。",
    flatOn: "正在使用輕量繪圖。學習任務及計算方式維持不變。",
    chapters: "章節",
    back: "返回作品目錄",
    about: "作品資料",
    common: "課堂工具",
    actions: "學科操作",
    undo: "復原",
    redo: "重做",
    restart: "另開一次活動",
    retry: "重新開始",
    retryBody: "另開一頁由示例開始，本頁的進度會保留至關閉為止。",
    fresh: "開啟新分頁",
    files: "檔案",
    tutorial: "操作教學",
    planForTeachers: "供老師備課、列印教案及投影示範。",
    close: "關閉",
    lang: "切換課堂工具語言至英文",
    language: "EN",
    frameOnly: "課堂工具已切換為繁體中文，原有教材保留原文。",
    room: "教案與示範",
    team1: "個人",
    team2: "二人一組",
    team3: "小組",
    length: "課堂時間",
    minutes: "分鐘",
    step0: "想一想",
    step1: "動手做",
    step2: "說明發現",
    next: "下一步",
    prev: "上一步",
    board: "本頁投影",
    boardNow: "在本頁投影",
    second: "另開投影視窗",
    otherWindow: "已在本機開啟投影視窗。",
    focus: "顯示投影視窗",
    end: "結束投影",
    hide: "遮蓋題目",
    reveal: "顯示題目",
    covered: "已暫停投影",
    start: "開始計時",
    pause: "暫停計時",
    clearTime: "重新計時",
    pen: "畫筆",
    rubber: "清除筆畫",
    penHint: "在題目上畫線，或點選起點和終點。切換步驟後可返回查看。",
    presentHint: "可直接投影本頁，或在這部電腦另開視窗示範。",
    blocked: "未能開啟新視窗。請選「本頁投影」。",
    showWorkHint: "這會顯示作品現有內容。請先檢查姓名、相片和答案。",
    nativeGuide: "活動指引",
    more: "教學提示與資料",
    expected: "學習成果",
    check: "課前留意",
    filesTitle: "我的作品",
    work: "匯出作品",
    continue: "留給自己，下次繼續",
    save: "儲存進度",
    open: "開啟舊作",
    fileHint: "要繼續編輯，請保留最新的作品檔。",
    tip: "離開前請匯出想保留的內容。",
    ready: "已建立下載，請檢查下載資料夾。",
    error: "暫時未能執行此操作，請稍後再試。",
    demo: "放大示範",
    status: "投影中",
    shortcuts: "投影時可用左右鍵轉頁、空白鍵計時、P 鍵畫線、Esc 鍵離開。",
    localHint: "各人在自己的裝置操作。投影只顯示這部裝置的示範。",
    exploreHint: "按自己的進度試一試，再比較結果。",
  },
  en: {
    leadIn: "How to run it",
    clarify: "If pupils get stuck",
    exitCheck: "Before pupils leave",
    planExtra: "Pacing, prompts and assessment",
    overlayTrial: "Open overlay experiment",
    notebookName: "My practice",
    bookName: "Diagram book",
    practiceHint: "Diagrams and practice have separate download files. Reopen practice files in My practice.",
    criticalAngle: "the critical angle",
    slopePrecision: "Enter slopes to at most two decimal places, for example 1.05.",
    invalidTask: "Invalid question code",
    invalidTaskHelp: "Choose another exercise here.",
    exploreInstead: "Practise on my own",
    storyName: "Puppet story",
    filmName: "Edited film",
    storySeparate: "Save the story and edited film separately. Open each in the studio where you made it.",
    alsoOpen: "Another project still needs saving",
    lab: "Explore",
    labTitle: "My investigation",
    lessonPlan: "Teaching plan",
    planPrint: "Preview lesson plan",
    coaching: "How to lead",
    checkProject: "Check Downloads for the latest project. Save again if you cancelled.",
    confirmed: "I found the file",
    stillWorking: "Unsaved",
    checked: "This copy is confirmed.",
    noAuto: "Save before leaving. Use Open project next time.",
    keepTitle: "Keep work",
    keepHint: "Want to continue next time? See Files for Keep on this device or the account option.",
    keepBack: "Your diagram book and practice from last time are back.",
    startHere: "Try it",
    typeGame: "Game",
    typeStudio: "Creative studio",
    typeTool: "Learning tool",
    typeLab: "Learning lab",
    again: "Later",
    previewTitle: "Print preview",
    printBack: "Back",
    saveHTML: "Save HTML",
    noPrint: "Could not open a print dialog. Save the PDF instead.",
    printHint: "The PDF is an image. For selectable text, save HTML or use system print.",
    systemPrint: "Print",
    savePDF: "Save PDF",
    pdfError: "Could not create a PDF. Open the saved HTML in a browser to print it.",
    moveHere: "Move here",
    moveHint: "Move the board here with its step, timer and marks.",
    graphics: "Rendering",
    flat: "Open a lighter view",
    depth: "Open the 3D view",
    alternate: "The example opens in a new tab. The current tab stays open. 3D depends on device support.",
    flatOn: "The lighter view keeps the same task and calculations.",
    chapters: "Chapters",
    back: "Back to the collection",
    about: "About this activity",
    common: "Class tools",
    actions: "Activity controls",
    undo: "Undo",
    redo: "Redo",
    restart: "Open a fresh activity",
    retry: "Start over",
    retryBody: "A fresh example will open in a new tab. Work in this tab stays here until you close it.",
    fresh: "Open in a new tab",
    files: "Files",
    tutorial: "Tutorial",
    planForTeachers: "For teachers to plan, print and present a lesson.",
    close: "Close",
    lang: "Switch class tools to Traditional Chinese",
    language: "繁",
    frameOnly: "Class tools are now in English. The lesson retains its original language.",
    room: "Lesson plan and demonstration",
    team1: "Individual",
    team2: "Pairs",
    team3: "Groups",
    length: "Lesson time",
    minutes: "min",
    step0: "Think",
    step1: "Try",
    step2: "Explain",
    next: "Next",
    prev: "Back",
    board: "Project here",
    boardNow: "Present here",
    second: "New projection window",
    otherWindow: "The projection window is open on this computer.",
    focus: "Show board window",
    end: "End presentation",
    hide: "Cover",
    reveal: "Reveal",
    covered: "Screen covered",
    start: "Start timer",
    pause: "Pause timer",
    clearTime: "Restart timer",
    pen: "Pen",
    rubber: "Clear marks",
    penHint: "Draw, or tap two endpoints. Your marks stay with this step.",
    presentHint: "Present here or open another window on this computer.",
    blocked: "The window could not open. Choose Project here.",
    showWorkHint: "The current work will be visible. Check names, photos and answers first.",
    nativeGuide: "Activity guide",
    more: "Notes and sources",
    expected: "Outcome",
    check: "Before class",
    filesTitle: "My work",
    work: "Export work",
    continue: "Continue later",
    save: "Save progress",
    open: "Open project",
    fileHint: "Keep the latest project file to continue editing.",
    tip: "Export what you want to keep before leaving.",
    ready: "Download started. Check your Downloads.",
    error: "This action is unavailable. Please try again later.",
    demo: "Enlarge activity",
    status: "Presenting",
    shortcuts: "On the board, use arrows to step, Space for the timer, P to mark and Esc to exit.",
    localHint: "Everyone works on their own device. Projection shows the demonstration on this device.",
    exploreHint: "Try each step at your own pace and compare the results.",
  },
}
import publication from '../lesson/release.json' with { type: 'json' }

// id identifies saved work. day is the public number on the calendar.
export const dd365Lessons = {
  main: {
    id: '007',
    day: publication.day,
    view: 'main',
    slug: 'diagram-studio',
    area: 'create',
    subject: { 'zh-HK': '數學與物理', en: 'Maths and physics' },
    team: 2,
    doIt: {
      'zh-HK': '把切面移至過圓心、相切和兩者之間，記下相交情況和弦長。',
      en: 'Move the section through the centre, to tangency and in between. Record the intersections and chord lengths.',
    },
    explain: {
      'zh-HK': '用半徑、垂距和半弦組成的直角三角形解釋。相切時又如何？',
      en: 'Use the right triangle made by the radius, distance and half-chord. What happens at tangency?',
    },
    expect: { 'zh-HK': '用同一半徑的三個位置說明弦長的變化。', en: 'Explain three positions at a fixed radius.' },
    limit: {
      'zh-HK': '先保持半徑不變。示意圖可支持猜想，仍須另作數學論證。',
      en: 'Keep the radius fixed. A diagram supports a conjecture but does not prove it.',
    },
    title: { 'zh-HK': '數理插圖工作室', en: 'Diagram Studio' },
    ask: {
      'zh-HK': '半徑不變，直線離圓心越遠，弦長會怎樣改變？',
      en: 'At fixed radius, what happens to chord length as the line moves away from the centre?',
    },
    start: '#F01',
    dark: false,
    accent: '#324eb4',
    feature: false,
    type: 'lab',
    code: 'F01',
    topic: { 'zh-HK': '圓與直線的弦長', en: 'Circle and chord' },
    coach: [
      { 'zh-HK': '二人一組，先在圖上指出要保持不變的一項數值。', en: 'In pairs, identify a value to keep fixed.' },
      {
        'zh-HK': '開啟「疊圖實驗」，甲圖保持不變。操作員移動乙圖，記錄員指出一個變化或一個保持不變的量，再交換角色。',
        en: 'Open the overlay experiment. Hold A fixed and move B. Ask a partner to identify one change or invariant, then swap.',
      },
      {
        'zh-HK': '請學生用「當……保持不變，若……，便……」解釋，再試一個邊界情況。',
        en: 'Ask for an “if …, while holding … constant” explanation and test a boundary case.',
      },
    ],
    choices: {
      F02: {
        code: 'F02',
        start: '#F02',
        topic: { 'zh-HK': '直線交點', en: 'Line intersections' },
        ask: { 'zh-HK': '兩條直線甚麼時候沒有唯一交點？', en: 'When is there no unique intersection?' },
        doIt: {
          'zh-HK': '固定一條直線，只改另一條的斜率，再比較兩條直線的截距。',
          en: 'Keep one line fixed. Change only the slope of the other, then compare intercepts.',
        },
        explain: {
          'zh-HK': '用斜率和截距分辨平行和重合。',
          en: 'Use slopes and intercepts to distinguish parallel and coincident lines.',
        },
        expect: {
          'zh-HK': '用兩次觀察說明一項數學或物理關係。',
          en: 'Use two observations to explain one relationship.',
        },
        coach: [
          {
            'zh-HK': '二人一組，先在圖上指出要保持不變的一項數值。',
            en: 'In pairs, identify a value to keep fixed.',
          },
          {
            'zh-HK':
              '開啟「疊圖實驗」，甲圖保持不變。操作員移動乙圖，記錄員指出一個變化或一個保持不變的量，再交換角色。',
            en: 'Open the overlay experiment. Hold A fixed and move B. Ask a partner to identify one change or invariant, then swap.',
          },
          {
            'zh-HK': '請學生用「當……保持不變，若……，便……」解釋，再試一個邊界情況。',
            en: 'Ask for an “if …, while holding … constant” explanation and test a boundary case.',
          },
        ],
        limit: { 'zh-HK': '先固定其他條件，並核對圖上單位。', en: 'Hold other variables constant and check units.' },
      },
      F03: {
        code: 'F03',
        start: '#F03',
        topic: { 'zh-HK': '三角形的底和高', en: 'Base and height' },
        ask: {
          'zh-HK': '三角形的頂點橫向移動，面積會改變嗎？',
          en: 'Does sliding a vertex sideways change the area?',
        },
        doIt: {
          'zh-HK': '固定底和高，橫移頂點。把垂足移至底邊外，記下兩次面積。',
          en: 'Fix base and height. Move the vertex sideways until the foot lies beyond the base and record both areas.',
        },
        explain: {
          'zh-HK': '為甚麼垂足在底邊外仍可使用同一公式？',
          en: 'Why does the same area formula work when the foot is outside the base?',
        },
        expect: {
          'zh-HK': '用兩次觀察說明一項數學或物理關係。',
          en: 'Use two observations to explain one relationship.',
        },
        coach: [
          {
            'zh-HK': '二人一組，先在圖上指出要保持不變的一項數值。',
            en: 'In pairs, identify a value to keep fixed.',
          },
          {
            'zh-HK':
              '開啟「疊圖實驗」，甲圖保持不變。操作員移動乙圖，記錄員指出一個變化或一個保持不變的量，再交換角色。',
            en: 'Open the overlay experiment. Hold A fixed and move B. Ask a partner to identify one change or invariant, then swap.',
          },
          {
            'zh-HK': '請學生用「當……保持不變，若……，便……」解釋，再試一個邊界情況。',
            en: 'Ask for an “if …, while holding … constant” explanation and test a boundary case.',
          },
        ],
        limit: { 'zh-HK': '先固定其他條件，並核對圖上單位。', en: 'Hold other variables constant and check units.' },
      },
      F04: {
        code: 'F04',
        start: '#F04',
        topic: { 'zh-HK': '光的折射', en: 'Refraction' },
        ask: {
          'zh-HK': '光線穿過兩種介質時，會向哪一方偏折？',
          en: 'Which way will the light ray bend at the boundary?',
        },
        doIt: {
          'zh-HK': '保持兩種介質不變，只改入射角，從法線量度兩個角。',
          en: 'Keep both media fixed and change only the incident angle. Measure the angles from the normal.',
        },
        explain: {
          'zh-HK': '若從界面量度，結果有何不同？',
          en: 'How would measuring from the surface change the result?',
        },
        expect: {
          'zh-HK': '用兩次觀察說明一項數學或物理關係。',
          en: 'Use two observations to explain one relationship.',
        },
        coach: [
          {
            'zh-HK': '二人一組，先在圖上指出要保持不變的一項數值。',
            en: 'In pairs, identify a value to keep fixed.',
          },
          {
            'zh-HK':
              '開啟「疊圖實驗」，甲圖保持不變。操作員移動乙圖，記錄員指出一個變化或一個保持不變的量，再交換角色。',
            en: 'Open the overlay experiment. Hold A fixed and move B. Ask a partner to identify one change or invariant, then swap.',
          },
          {
            'zh-HK': '請學生用「當……保持不變，若……，便……」解釋，再試一個邊界情況。',
            en: 'Ask for an “if …, while holding … constant” explanation and test a boundary case.',
          },
        ],
        limit: { 'zh-HK': '先固定其他條件，並核對圖上單位。', en: 'Hold other variables constant and check units.' },
      },
      F05: {
        code: 'F05',
        start: '#F05',
        topic: { 'zh-HK': '合力的方向', en: 'Resultant force' },
        ask: {
          'zh-HK': '兩個力的大小各自不變，合力一定不變嗎？',
          en: 'If each force keeps its magnitude, must the resultant stay the same?',
        },
        doIt: {
          'zh-HK': '固定兩力大小，只改夾角。記下兩個不同方向的合力。',
          en: 'Fix both magnitudes and vary the angle. Record two resultants.',
        },
        explain: {
          'zh-HK': '用向量圖解釋為甚麼不能只把數值相加。',
          en: 'Explain with the vector diagram why adding magnitudes alone may fail.',
        },
        expect: {
          'zh-HK': '用兩次觀察說明一項數學或物理關係。',
          en: 'Use two observations to explain one relationship.',
        },
        coach: [
          {
            'zh-HK': '二人一組，先在圖上指出要保持不變的一項數值。',
            en: 'In pairs, identify a value to keep fixed.',
          },
          {
            'zh-HK':
              '開啟「疊圖實驗」，甲圖保持不變。操作員移動乙圖，記錄員指出一個變化或一個保持不變的量，再交換角色。',
            en: 'Open the overlay experiment. Hold A fixed and move B. Ask a partner to identify one change or invariant, then swap.',
          },
          {
            'zh-HK': '請學生用「當……保持不變，若……，便……」解釋，再試一個邊界情況。',
            en: 'Ask for an “if …, while holding … constant” explanation and test a boundary case.',
          },
        ],
        limit: { 'zh-HK': '先固定其他條件，並核對圖上單位。', en: 'Hold other variables constant and check units.' },
      },
      E01: {
        code: 'E01',
        start: '#E01',
        topic: { 'zh-HK': '球的截面', en: 'Slicing a sphere' },
        ask: {
          'zh-HK':
            '球心為 O，半徑 OB 為 10 cm。平面通過 B，截得以 H 為圓心的圓。球心至平面的垂距 OH 為 6 cm。 求截面的半徑 HB。以 π 表示截面的面積 S。',
          en: 'A sphere has centre O and radius OB = 10 cm. A plane through B cuts the sphere in a circle with centre H. The perpendicular distance OH is 6 cm. Find the section radius HB. Find its area S in terms of π.',
        },
        doIt: {
          'zh-HK': '在圖中找出「半徑 OB 為 10 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “radius OB = 10 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '畫球，標出球心 O，再連接 O 和球面上的 B。',
            en: 'Mark the centre O. Draw OB from O to a point on the sphere.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': 'OH 垂直於切面，故 ∠OHB = 90°。在直角三角形 OHB 中，OB 是斜邊。',
            en: 'OH is perpendicular to the plane. In right triangle OHB, OB is the hypotenuse.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E01B: {
        code: 'E01B',
        start: '#E01B',
        topic: { 'zh-HK': '球的截面', en: 'Slicing a sphere' },
        ask: {
          'zh-HK':
            '球心為 O，半徑 OB 為 10 cm。平面通過 B，截得以 H 為圓心的圓。球心至平面的垂距 OH 為 8 cm。 求截面的半徑 HB。以 π 表示截面的面積 S。',
          en: 'A sphere has centre O and radius OB = 10 cm. A plane through B cuts the sphere in a circle with centre H. The perpendicular distance OH is 8 cm. Find the section radius HB. Find its area S in terms of π.',
        },
        doIt: {
          'zh-HK': '在圖中找出「半徑 OB 為 10 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “radius OB = 10 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '畫球，標出球心 O，再連接 O 和球面上的 B。',
            en: 'Mark the centre O. Draw OB from O to a point on the sphere.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': 'OH 垂直於切面，故 ∠OHB = 90°。在直角三角形 OHB 中，OB 是斜邊。',
            en: 'OH is perpendicular to the plane. In right triangle OHB, OB is the hypotenuse.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E02: {
        code: 'E02',
        start: '#E02',
        topic: { 'zh-HK': '等長的弦', en: 'Chords of equal length' },
        ask: {
          'zh-HK': '圓的方程為 x² + y² = 25。直線 y = k 與圓相交於 A 和 B。已知弦長 AB = 8。 求 k 的所有可能值。',
          en: 'The circle has equation x² + y² = 25. The line y = k meets the circle at A and B. The chord has length AB = 8. Find all possible values of k.',
        },
        doIt: {
          'zh-HK': '在圖中找出「圓的方程為 x² + y² = 25」。先列式或畫輔助線，再作答。',
          en: 'Find “circle has equation x² + y² = 25” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '先定原點 O。由方程的常數項找出半徑，再畫圓。',
            en: 'Mark the origin O. Read the radius from the equation and draw the circle.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '圓心至弦的垂線平分弦，故 HB 是 AB 的一半。',
            en: 'The perpendicular from the centre bisects the chord. HB is half of AB.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E02B: {
        code: 'E02B',
        start: '#E02B',
        topic: { 'zh-HK': '等長的弦', en: 'Chords of equal length' },
        ask: {
          'zh-HK': '圓的方程為 x² + y² = 25。直線 y = k 與圓相交於 A 和 B。已知弦長 AB = 6。 求 k 的所有可能值。',
          en: 'The circle has equation x² + y² = 25. The line y = k meets the circle at A and B. The chord has length AB = 6. Find all possible values of k.',
        },
        doIt: {
          'zh-HK': '在圖中找出「圓的方程為 x² + y² = 25」。先列式或畫輔助線，再作答。',
          en: 'Find “circle has equation x² + y² = 25” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '先定原點 O。由方程的常數項找出半徑，再畫圓。',
            en: 'Mark the origin O. Read the radius from the equation and draw the circle.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '圓心至弦的垂線平分弦，故 HB 是 AB 的一半。',
            en: 'The perpendicular from the centre bisects the chord. HB is half of AB.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E03: {
        code: 'E03',
        start: '#E03',
        topic: { 'zh-HK': '從圓外引兩條切線', en: 'Two tangents from P' },
        ask: {
          'zh-HK':
            '圓心為 O，半徑 OA 為 6 cm。P 是圓外一點，OP = 10 cm。PA、PB 分別在 A、B 與圓相切。 求 PA。求四邊形 OAPB 的面積 S。',
          en: 'A circle with centre O has radius OA = 6 cm. P lies outside the circle and OP = 10 cm. PA and PB touch the circle at A and B. Find PA. Find the area S of quadrilateral OAPB.',
        },
        doIt: {
          'zh-HK': '在圖中找出「半徑 OA 為 6 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “radius OA = 6 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '以 O 為圓心畫圓，連接 O 和圓周上的 A。',
            en: 'Draw a circle about O. Join O to A on the circumference.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '過切點的半徑垂直於切線，所以兩個直角都在圓周上。',
            en: 'Each tangent is perpendicular to the radius at the point of contact.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E03B: {
        code: 'E03B',
        start: '#E03B',
        topic: { 'zh-HK': '從圓外引兩條切線', en: 'Two tangents from P' },
        ask: {
          'zh-HK':
            '圓心為 O，半徑 OA 為 8 cm。P 是圓外一點，OP = 10 cm。PA、PB 分別在 A、B 與圓相切。 求 PA。求四邊形 OAPB 的面積 S。',
          en: 'A circle with centre O has radius OA = 8 cm. P lies outside the circle and OP = 10 cm. PA and PB touch the circle at A and B. Find PA. Find the area S of quadrilateral OAPB.',
        },
        doIt: {
          'zh-HK': '在圖中找出「半徑 OA 為 8 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “radius OA = 8 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '以 O 為圓心畫圓，連接 O 和圓周上的 A。',
            en: 'Draw a circle about O. Join O to A on the circumference.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '過切點的半徑垂直於切線，所以兩個直角都在圓周上。',
            en: 'Each tangent is perpendicular to the radius at the point of contact.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E04: {
        code: 'E04',
        start: '#E04',
        topic: { 'zh-HK': '以哪一邊為底？', en: 'Which side is the base?' },
        ask: {
          'zh-HK':
            '直線 y = x − 1 與 y 軸相交於 A。直線 y = −x + 5 與 y 軸相交於 B。兩條直線相交於 P。 求 P 的坐標 (x, y)。求 △PAB 的面積 S，以平方單位作答。',
          en: 'The line y = x − 1 cuts the y-axis at A. The line y = −x + 5 cuts the y-axis at B. The two lines intersect at P. Find the coordinates (x, y) of P. Find the area S of △PAB in square units.',
        },
        doIt: {
          'zh-HK': '在圖中找出「y = x − 1」。先列式或畫輔助線，再作答。',
          en: 'Find “y = x − 1” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '先在 y 軸上標出 A，再按斜率畫實線。',
            en: 'Mark A on the y-axis. Use the slope to draw the solid line.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '交點的兩個 y 值相等。聯立方程，先求 x。',
            en: 'The two y-values agree at the intersection. Equate them to find x.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E04B: {
        code: 'E04B',
        start: '#E04B',
        topic: { 'zh-HK': '以哪一邊為底？', en: 'Which side is the base?' },
        ask: {
          'zh-HK':
            '直線 y = 2x − 1 與 y 軸相交於 A。直線 y = −x + 5 與 y 軸相交於 B。兩條直線相交於 P。 求 P 的坐標 (x, y)。求 △PAB 的面積 S，以平方單位作答。',
          en: 'The line y = 2x − 1 cuts the y-axis at A. The line y = −x + 5 cuts the y-axis at B. The two lines intersect at P. Find the coordinates (x, y) of P. Find the area S of △PAB in square units.',
        },
        doIt: {
          'zh-HK': '在圖中找出「y = 2x − 1」。先列式或畫輔助線，再作答。',
          en: 'Find “y = 2x − 1” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '先在 y 軸上標出 A，再按斜率畫實線。',
            en: 'Mark A on the y-axis. Use the slope to draw the solid line.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '交點的兩個 y 值相等。聯立方程，先求 x。',
            en: 'The two y-values agree at the intersection. Equate them to find x.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E05: {
        code: 'E05',
        start: '#E05',
        topic: { 'zh-HK': '交點在哪一側？', en: 'Which side contains P?' },
        ask: {
          'zh-HK':
            '實線的方程是 y = x + 1。虛線的方程是 y = kx + 4。兩線相交於 P，且 P 在 y 軸的左方。 下列哪一項完整地描述 k 的取值範圍？',
          en: 'The solid line has equation y = x + 1. The dashed line has equation y = kx + 4. The lines meet at P, to the left of the y-axis. Which option gives the full range of k?',
        },
        doIt: {
          'zh-HK': '在圖中找出「y = x + 1」。先列式或畫輔助線，再作答。',
          en: 'Find “y = x + 1” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '在 y 軸的 1 處起筆，每向右一格便向上一格。',
            en: 'Start at 1 on the y-axis. Move one unit right and one up.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '令兩個 y 值相等，把含 x 的項移到同一邊。',
            en: 'Equate the two values of y and collect the x terms.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E05B: {
        code: 'E05B',
        start: '#E05B',
        topic: { 'zh-HK': '交點在哪一側？', en: 'Which side contains P?' },
        ask: {
          'zh-HK':
            '實線的方程是 y = x + 1。虛線的方程是 y = kx − 2。兩線相交於 P，且 P 在 y 軸的左方。 下列哪一項完整地描述 k 的取值範圍？',
          en: 'The solid line has equation y = x + 1. The dashed line has equation y = kx − 2. The lines meet at P, to the left of the y-axis. Which option gives the full range of k?',
        },
        doIt: {
          'zh-HK': '在圖中找出「y = x + 1」。先列式或畫輔助線，再作答。',
          en: 'Find “y = x + 1” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '在 y 軸的 1 處起筆，每向右一格便向上一格。',
            en: 'Start at 1 on the y-axis. Move one unit right and one up.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '令兩個 y 值相等，把含 x 的項移到同一邊。',
            en: 'Equate the two values of y and collect the x terms.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E06: {
        code: 'E06',
        start: '#E06',
        topic: { 'zh-HK': '第二象限的頂點', en: 'A vertex in quadrant II' },
        ask: {
          'zh-HK': '已知 B(0, 0) 和 C(8, 0)。A(t, h) 在第二象限，且 AB = 5。△ABC 的面積為 16 平方單位。 求 t。',
          en: 'The base has endpoints B(0, 0) and C(8, 0). A(t, h) lies in quadrant II and AB = 5. The area of △ABC is 16 square units. Find t.',
        },
        doIt: {
          'zh-HK': '在圖中找出「B(0, 0) 和 C(8, 0)」。先列式或畫輔助線，再作答。',
          en: 'Find “B(0, 0) and C(8, 0)” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '由原點 B 向右數 8 個單位，標出 C，連成底邊 BC。',
            en: 'Start at B, the origin. Move 8 units right to C and draw BC.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '垂足 H 在底邊 BC 的延長線上。由底和面積求高 AH。',
            en: 'H lies on the extension of BC. Use the area and base to find the height AH.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E06B: {
        code: 'E06B',
        start: '#E06B',
        topic: { 'zh-HK': '第二象限的頂點', en: 'A vertex in quadrant II' },
        ask: {
          'zh-HK': '已知 B(0, 0) 和 C(8, 0)。A(t, h) 在第二象限，且 AB = 5。△ABC 的面積為 12 平方單位。 求 t。',
          en: 'The base has endpoints B(0, 0) and C(8, 0). A(t, h) lies in quadrant II and AB = 5. The area of △ABC is 12 square units. Find t.',
        },
        doIt: {
          'zh-HK': '在圖中找出「B(0, 0) 和 C(8, 0)」。先列式或畫輔助線，再作答。',
          en: 'Find “B(0, 0) and C(8, 0)” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '由原點 B 向右數 8 個單位，標出 C，連成底邊 BC。',
            en: 'Start at B, the origin. Move 8 units right to C and draw BC.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '垂足 H 在底邊 BC 的延長線上。由底和面積求高 AH。',
            en: 'H lies on the extension of BC. Use the area and base to find the height AH.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E07: {
        code: 'E07',
        start: '#E07',
        topic: { 'zh-HK': '最短的折線', en: 'The shortest broken path' },
        ask: {
          'zh-HK':
            'B(0, 0) 和 C(8, 0) 固定。點 A(t, 3) 在直線 y = 3 上移動。已知 0 ≤ t ≤ 8。 求 △ABC 的面積 S，並解釋為何它不隨 t 改變。求使 AB + AC 最小的 t 及該最小值。須說明理由。',
          en: 'B(0, 0) and C(8, 0) are fixed. A(t, 3) moves on the line y = 3. The range is 0 ≤ t ≤ 8. Find the area S of △ABC. Explain why it is independent of t. Find t and the least value of AB + AC. Justify your answer.',
        },
        doIt: {
          'zh-HK': '在圖中找出「B(0, 0) 和 C(8, 0) 固定」。先列式或畫輔助線，再作答。',
          en: 'Find “B(0, 0) and C(8, 0) are fixed” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          { 'zh-HK': '先在 x 軸上畫出固定的底邊 BC。', en: 'Draw the fixed base BC along the x-axis.' },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '以 BC 為底，高恆為 3。底和高均不變，所以面積不變。',
            en: 'The base BC is fixed and the height is always 3. Their product is constant.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E07B: {
        code: 'E07B',
        start: '#E07B',
        topic: { 'zh-HK': '最短的折線', en: 'The shortest broken path' },
        ask: {
          'zh-HK':
            'B(0, 0) 和 C(12, 0) 固定。點 A(t, 8) 在直線 y = 8 上移動。已知 0 ≤ t ≤ 12。 求 △ABC 的面積 S，並解釋為何它不隨 t 改變。求使 AB + AC 最小的 t 及該最小值。須說明理由。',
          en: 'B(0, 0) and C(12, 0) are fixed. A(t, 8) moves on the line y = 8. The range is 0 ≤ t ≤ 12. Find the area S of △ABC. Explain why it is independent of t. Find t and the least value of AB + AC. Justify your answer.',
        },
        doIt: {
          'zh-HK': '在圖中找出「B(0, 0) 和 C(12, 0) 固定」。先列式或畫輔助線，再作答。',
          en: 'Find “B(0, 0) and C(12, 0) are fixed” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          { 'zh-HK': '先在 x 軸上畫出固定的底邊 BC。', en: 'Draw the fixed base BC along the x-axis.' },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '以 BC 為底，高恆為 8。底和高均不變，所以面積不變。',
            en: 'The base BC is fixed and the height is always 8. Their product is constant.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E08: {
        code: 'E08',
        start: '#E08',
        topic: { 'zh-HK': '用小鏡量牆高', en: 'Measure a wall with a mirror' },
        ask: {
          'zh-HK':
            '小鏡 O 在水平地面上，與直牆 AH 的牆腳 H 相距 HO = 12 m。H、O、K 依次共線。眼睛 C 在 K 正上方，OK = 2 m，CK = 1.5 m。光由 A 經 O 到 C，且 ∠AOH = ∠COK。 求牆高 AH。求光路 AO + OC 的長度。',
          en: 'A mirror O lies on level ground. Its distance from the foot H of a vertical wall AH is HO = 12 m. H, O and K lie in that order on the ground. A student’s eye C is directly above K. OK = 2 m and CK = 1.5 m. Light travels from A via O to C, with ∠AOH = ∠COK. Find the height AH. Find the length of the path AO + OC.',
        },
        doIt: {
          'zh-HK': '在圖中找出「HO = 12 m」。先列式或畫輔助線，再作答。',
          en: 'Find “HO = 12 m” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '畫水平地面和直牆 AH，從牆腳 H 向右量出 HO。',
            en: 'Draw level ground and the wall AH. Measure HO from the foot of the wall.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '兩個三角形各有一直角，且 ∠AOH = ∠COK，故兩者相似（等角）。',
            en: 'Each triangle has a right angle and ∠AOH = ∠COK. The triangles are similar by AA.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E08B: {
        code: 'E08B',
        start: '#E08B',
        topic: { 'zh-HK': '用小鏡量牆高', en: 'Measure a wall with a mirror' },
        ask: {
          'zh-HK':
            '小鏡 O 在水平地面上，與直牆 AH 的牆腳 H 相距 HO = 16 m。H、O、K 依次共線。眼睛 C 在 K 正上方，OK = 2 m，CK = 1.5 m。光由 A 經 O 到 C，且 ∠AOH = ∠COK。 求牆高 AH。求光路 AO + OC 的長度。',
          en: 'A mirror O lies on level ground. Its distance from the foot H of a vertical wall AH is HO = 16 m. H, O and K lie in that order on the ground. A student’s eye C is directly above K. OK = 2 m and CK = 1.5 m. Light travels from A via O to C, with ∠AOH = ∠COK. Find the height AH. Find the length of the path AO + OC.',
        },
        doIt: {
          'zh-HK': '在圖中找出「HO = 16 m」。先列式或畫輔助線，再作答。',
          en: 'Find “HO = 16 m” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '畫水平地面和直牆 AH，從牆腳 H 向右量出 HO。',
            en: 'Draw level ground and the wall AH. Measure HO from the foot of the wall.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '兩個三角形各有一直角，且 ∠AOH = ∠COK，故兩者相似（等角）。',
            en: 'Each triangle has a right angle and ∠AOH = ∠COK. The triangles are similar by AA.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E09: {
        code: 'E09',
        start: '#E09',
        topic: { 'zh-HK': '角度從哪裏量起？', en: 'Which line defines the angle?' },
        ask: {
          'zh-HK':
            '光線在水平分界面的 O 點折射。光線到達界面下方的 P 點，垂直深度為 6 cm。折射光線 OP 與通過 O 的法線成 30°。 求 OP 的長度。',
          en: 'Light is refracted at O on a horizontal surface. The ray reaches P at a vertical depth of 6 cm. OP makes an angle of 30° with the normal at O. Find the length of OP.',
        },
        doIt: {
          'zh-HK': '在圖中找出「水平分界面的 O 點」。先列式或畫輔助線，再作答。',
          en: 'Find “at O on a horizontal surface” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '畫水平分界面並標上 O。經 O 畫一條垂直的法線。',
            en: 'Draw the surface through O and a vertical normal at O.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '法線垂直於界面。先把已知角換成 OP 與法線的夾角。',
            en: 'The normal is perpendicular to the surface. Express the given angle relative to the normal.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E09B: {
        code: 'E09B',
        start: '#E09B',
        topic: { 'zh-HK': '角度從哪裏量起？', en: 'Which line defines the angle?' },
        ask: {
          'zh-HK':
            '光線在水平分界面的 O 點折射。光線到達界面下方的 P 點，垂直深度為 6 cm。折射光線 OP 與水平分界面成 30°。 求 OP 的長度。',
          en: 'Light is refracted at O on a horizontal surface. The ray reaches P at a vertical depth of 6 cm. OP makes an angle of 30° with the horizontal surface. Find the length of OP.',
        },
        doIt: {
          'zh-HK': '在圖中找出「水平分界面的 O 點」。先列式或畫輔助線，再作答。',
          en: 'Find “at O on a horizontal surface” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '畫水平分界面並標上 O。經 O 畫一條垂直的法線。',
            en: 'Draw the surface through O and a vertical normal at O.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '法線垂直於界面。先把已知角換成 OP 與法線的夾角。',
            en: 'The normal is perpendicular to the surface. Express the given angle relative to the normal.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E10: {
        code: 'E10',
        start: '#E10',
        topic: { 'zh-HK': '兩船相距多遠？', en: 'How far apart are the boats?' },
        ask: {
          'zh-HK':
            '第一艘船由 O 直駛至 A，OA = 5 km。第二艘船由 O 直駛至 B，OB = 8 km。兩航線的夾角 ∠AOB 為 60°。 求兩船的直線距離 AB。',
          en: 'One boat sails straight from O to A, with OA = 5 km. A second boat sails straight from O to B, with OB = 8 km. The angle between the courses is ∠AOB = 60°. Find the straight-line distance AB between the boats.',
        },
        doIt: {
          'zh-HK': '在圖中找出「OA = 5 km」。先列式或畫輔助線，再作答。',
          en: 'Find “OA = 5 km” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '從共同起點 O 向右畫第一段航程 OA，標出長度。',
            en: 'Draw the first journey OA to the right from O and label its length.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '在 △AOB 中，已知兩邊及其夾角。對邊 AB 是所求的距離。',
            en: 'In △AOB, two sides and their included angle are given. The distance AB is the opposite side.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E10B: {
        code: 'E10B',
        start: '#E10B',
        topic: { 'zh-HK': '兩船相距多遠？', en: 'How far apart are the boats?' },
        ask: {
          'zh-HK':
            '第一艘船由 O 直駛至 A，OA = 5 km。第二艘船由 O 直駛至 B，OB = 8 km。兩航線的夾角 ∠AOB 為 120°。 求兩船的直線距離 AB。',
          en: 'One boat sails straight from O to A, with OA = 5 km. A second boat sails straight from O to B, with OB = 8 km. The angle between the courses is ∠AOB = 120°. Find the straight-line distance AB between the boats.',
        },
        doIt: {
          'zh-HK': '在圖中找出「OA = 5 km」。先列式或畫輔助線，再作答。',
          en: 'Find “OA = 5 km” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '從共同起點 O 向右畫第一段航程 OA，標出長度。',
            en: 'Draw the first journey OA to the right from O and label its length.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '在 △AOB 中，已知兩邊及其夾角。對邊 AB 是所求的距離。',
            en: 'In △AOB, two sides and their included angle are given. The distance AB is the opposite side.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E11: {
        code: 'E11',
        start: '#E11',
        topic: { 'zh-HK': '同一個四邊形，兩條對角線', en: 'Two different diagonals' },
        ask: {
          'zh-HK':
            '已知 OAPB 是平行四邊形。相鄰兩邊 OA = 4 cm，OB = 6 cm。對角線 AB = 2√7 cm。 求 ∠AOB。求另一條對角線長度的平方 OP²。',
          en: 'OAPB is a parallelogram. Adjacent sides have lengths OA = 4 cm and OB = 6 cm. The diagonal AB = 2√7 cm. Find ∠AOB. Find OP², the square of the other diagonal.',
        },
        doIt: {
          'zh-HK': '在圖中找出「OAPB 是平行四邊形」。先列式或畫輔助線，再作答。',
          en: 'Find “OAPB is a parallelogram” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '依次標上 O、A、P、B，兩組對邊分別平行。',
            en: 'Mark O, A, P and B in order. Draw both pairs of opposite sides parallel.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '在 △OAB 中，對已知的三邊套用餘弦公式，先求夾角的餘弦。',
            en: 'Use the three sides in △OAB to obtain the cosine of the included angle.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E11B: {
        code: 'E11B',
        start: '#E11B',
        topic: { 'zh-HK': '同一個四邊形，兩條對角線', en: 'Two different diagonals' },
        ask: {
          'zh-HK':
            '已知 OAPB 是平行四邊形。相鄰兩邊 OA = 4 cm，OB = 6 cm。對角線 AB = 2√19 cm。 求 ∠AOB。求另一條對角線長度的平方 OP²。',
          en: 'OAPB is a parallelogram. Adjacent sides have lengths OA = 4 cm and OB = 6 cm. The diagonal AB = 2√19 cm. Find ∠AOB. Find OP², the square of the other diagonal.',
        },
        doIt: {
          'zh-HK': '在圖中找出「OAPB 是平行四邊形」。先列式或畫輔助線，再作答。',
          en: 'Find “OAPB is a parallelogram” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '依次標上 O、A、P、B，兩組對邊分別平行。',
            en: 'Mark O, A, P and B in order. Draw both pairs of opposite sides parallel.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '在 △OAB 中，對已知的三邊套用餘弦公式，先求夾角的餘弦。',
            en: 'Use the three sides in △OAB to obtain the cosine of the included angle.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E12: {
        code: 'E12',
        start: '#E12',
        topic: { 'zh-HK': '有多少條割線？', en: 'How many secants?' },
        ask: {
          'zh-HK':
            '圓的方程為 x² + y² = 16。直線的方程為 y = ¾x + k。直線與圓有兩個相異的交點。 若 k 為整數，則 k 有多少個可能值？',
          en: 'The circle has equation x² + y² = 16. The line has equation y = ¾x + k. There are two distinct intersections with the circle. How many integer values of k are possible?',
        },
        doIt: {
          'zh-HK': '在圖中找出「圓的方程為 x² + y² = 16」。先列式或畫輔助線，再作答。',
          en: 'Find “circle has equation x² + y² = 16” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '以原點為圓心，從方程找出半徑後再畫圓。',
            en: 'Mark the origin. Use the equation to find the radius and draw the circle.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '把 y = ¾x + k 代入圓方程，兩邊同乘 16 並整理。',
            en: 'Substitute y = ¾x + k into the circle equation, multiply through by 16 and collect terms.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E12B: {
        code: 'E12B',
        start: '#E12B',
        topic: { 'zh-HK': '有多少條割線？', en: 'How many secants?' },
        ask: {
          'zh-HK':
            '圓的方程為 x² + y² = 64。直線的方程為 y = ¾x + k。直線與圓有兩個相異的交點。 若 k 為整數，則 k 有多少個可能值？',
          en: 'The circle has equation x² + y² = 64. The line has equation y = ¾x + k. There are two distinct intersections with the circle. How many integer values of k are possible?',
        },
        doIt: {
          'zh-HK': '在圖中找出「圓的方程為 x² + y² = 64」。先列式或畫輔助線，再作答。',
          en: 'Find “circle has equation x² + y² = 64” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '以原點為圓心，從方程找出半徑後再畫圓。',
            en: 'Mark the origin. Use the equation to find the radius and draw the circle.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '把 y = ¾x + k 代入圓方程，兩邊同乘 16 並整理。',
            en: 'Substitute y = ¾x + k into the circle equation, multiply through by 16 and collect terms.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E13: {
        code: 'E13',
        start: '#E13',
        topic: { 'zh-HK': '長方體的體對角線', en: 'A diagonal through a cuboid' },
        ask: {
          'zh-HK':
            '長方體的底面 ABCD 是長方形，AB = 8 cm，BC = 6 cm。G 在 C 的正上方，CG = 7.5 cm。連接 AG，設 AG 與底面的夾角為 θ。 求 AG 的長度。求 θ。',
          en: 'A cuboid has a rectangular base ABCD with AB = 8 cm and BC = 6 cm. G is vertically above C and CG = 7.5 cm. Join AG. Let θ be the angle between AG and the base. Find the length of AG. Find θ.',
        },
        doIt: {
          'zh-HK': '在圖中找出「AB = 8 cm，BC = 6 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “AB = 8 cm and BC = 6 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '先畫底面。沿 AB 和 BC 標出兩條鄰邊的長度。',
            en: 'Sketch the base and label the adjacent edges AB and BC.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '先在底面直角三角形 ABC 中求對角線 AC。',
            en: 'Find the base diagonal AC in right triangle ABC.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E13B: {
        code: 'E13B',
        start: '#E13B',
        topic: { 'zh-HK': '長方體的體對角線', en: 'A diagonal through a cuboid' },
        ask: {
          'zh-HK':
            '長方體的底面 ABCD 是長方形，AB = 8 cm，BC = 6 cm。G 在 C 的正上方，CG = 10 cm。連接 AG，設 AG 與底面的夾角為 θ。 求 AG 的長度。求 θ。',
          en: 'A cuboid has a rectangular base ABCD with AB = 8 cm and BC = 6 cm. G is vertically above C and CG = 10 cm. Join AG. Let θ be the angle between AG and the base. Find the length of AG. Find θ.',
        },
        doIt: {
          'zh-HK': '在圖中找出「AB = 8 cm，BC = 6 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “AB = 8 cm and BC = 6 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '先畫底面。沿 AB 和 BC 標出兩條鄰邊的長度。',
            en: 'Sketch the base and label the adjacent edges AB and BC.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '先在底面直角三角形 ABC 中求對角線 AC。',
            en: 'Find the base diagonal AC in right triangle ABC.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E14: {
        code: 'E14',
        start: '#E14',
        topic: { 'zh-HK': '兩個平面的夾角', en: 'The angle between two faces' },
        ask: {
          'zh-HK':
            '角錐的正方形底面 ABCD 的邊長為 12 cm，中心為 O。頂點 V 在 O 的正上方，VO = 8 cm。M 是 AB 的中點。 側面 VAB 與底面 ABCD 的夾角是多少？',
          en: 'A pyramid has a square base ABCD of side 12 cm with centre O. Vertex V is vertically above O and VO = 8 cm. M is the midpoint of AB. What is the angle between face VAB and base ABCD?',
        },
        doIt: {
          'zh-HK': '在圖中找出「正方形底面 ABCD 的邊長為 12 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “a square base ABCD of side 12 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          { 'zh-HK': '畫正方形，兩條對角線相交於 O。', en: 'Draw a square. Its diagonals meet at O.' },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': 'O 是正方形中心，故 O 到 AB 的距離是邊長的一半。',
            en: 'O is the centre, so its distance from AB is half a side.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E14B: {
        code: 'E14B',
        start: '#E14B',
        topic: { 'zh-HK': '兩個平面的夾角', en: 'The angle between two faces' },
        ask: {
          'zh-HK':
            '角錐的正方形底面 ABCD 的邊長為 12 cm，中心為 O。頂點 V 在 O 的正上方，VO = 4.5 cm。M 是 AB 的中點。 側面 VAB 與底面 ABCD 的夾角是多少？',
          en: 'A pyramid has a square base ABCD of side 12 cm with centre O. Vertex V is vertically above O and VO = 4.5 cm. M is the midpoint of AB. What is the angle between face VAB and base ABCD?',
        },
        doIt: {
          'zh-HK': '在圖中找出「正方形底面 ABCD 的邊長為 12 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “a square base ABCD of side 12 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          { 'zh-HK': '畫正方形，兩條對角線相交於 O。', en: 'Draw a square. Its diagonals meet at O.' },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': 'O 是正方形中心，故 O 到 AB 的距離是邊長的一半。',
            en: 'O is the centre, so its distance from AB is half a side.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E15: {
        code: 'E15',
        start: '#E15',
        topic: { 'zh-HK': '圓錐展開後的扇形', en: 'Unrolling a cone' },
        ask: {
          'zh-HK':
            '直圓錐的底圓以 O 為圓心，半徑 OB = 6 cm。頂點為 V，高 VO = 8 cm。沿 VB 剪開曲面，展成圓心角為 α 的扇形。 求斜高 VB。求扇形的圓心角 α。',
          en: 'The base of a right circular cone has centre O and radius OB = 6 cm. The vertex is V and the height VO is 8 cm. The curved surface is cut along VB and opened into a sector of angle α. Find the slant height VB. Find the angle α of the sector.',
        },
        doIt: {
          'zh-HK': '在圖中找出「半徑 OB = 6 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “radius OB = 6 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '畫底圓和半徑 OB。立體圖中，底圓看來像橢圓。',
            en: 'Draw the base circle and OB. The circle looks elliptical in the model.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '在 △VOB 中，斜高是斜邊。展開曲面仍保持這個長度。',
            en: 'VB is the hypotenuse of triangle VOB. Unrolling preserves its length.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E15B: {
        code: 'E15B',
        start: '#E15B',
        topic: { 'zh-HK': '圓錐展開後的扇形', en: 'Unrolling a cone' },
        ask: {
          'zh-HK':
            '直圓錐的底圓以 O 為圓心，半徑 OB = 6 cm。頂點為 V，高 VO = 4.5 cm。沿 VB 剪開曲面，展成圓心角為 α 的扇形。 求斜高 VB。求扇形的圓心角 α。',
          en: 'The base of a right circular cone has centre O and radius OB = 6 cm. The vertex is V and the height VO is 4.5 cm. The curved surface is cut along VB and opened into a sector of angle α. Find the slant height VB. Find the angle α of the sector.',
        },
        doIt: {
          'zh-HK': '在圖中找出「半徑 OB = 6 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “radius OB = 6 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '畫底圓和半徑 OB。立體圖中，底圓看來像橢圓。',
            en: 'Draw the base circle and OB. The circle looks elliptical in the model.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '在 △VOB 中，斜高是斜邊。展開曲面仍保持這個長度。',
            en: 'VB is the hypotenuse of triangle VOB. Unrolling preserves its length.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E16: {
        code: 'E16',
        start: '#E16',
        topic: { 'zh-HK': '圓柱的直立截面', en: 'A vertical slice of a cylinder' },
        ask: {
          'zh-HK':
            '直圓柱的底圓以 O 為圓心，半徑為 5 cm，高為 9 cm。一個平行於柱軸的平面沿弦 AB切過底圓。M 是 AB 的中點，OM = 3 cm。 該截面的面積是多少？',
          en: 'A right cylinder with lower base centre O has radius 5 cm and height 9 cm. A plane parallel to the axis cuts the lower base along a chord AB. M is the midpoint of AB and OM = 3 cm. What is the area of the cross-section?',
        },
        doIt: {
          'zh-HK': '在圖中找出「半徑為 5 cm，高為 9 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “radius 5 cm and height 9 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '畫兩個全等的圓。沿柱軸方向標出高度。',
            en: 'Draw two equal circles. Mark the height parallel to the axis.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '從上方看底面。圓心與弦中點的連線垂直於弦。',
            en: 'Look down at the base. The line from the centre to the midpoint is perpendicular to the chord.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E16B: {
        code: 'E16B',
        start: '#E16B',
        topic: { 'zh-HK': '圓柱的直立截面', en: 'A vertical slice of a cylinder' },
        ask: {
          'zh-HK':
            '直圓柱的底圓以 O 為圓心，半徑為 5 cm，高為 9 cm。一個平行於柱軸的平面沿弦 AB切過底圓。M 是 AB 的中點，OM = 4 cm。 該截面的面積是多少？',
          en: 'A right cylinder with lower base centre O has radius 5 cm and height 9 cm. A plane parallel to the axis cuts the lower base along a chord AB. M is the midpoint of AB and OM = 4 cm. What is the area of the cross-section?',
        },
        doIt: {
          'zh-HK': '在圖中找出「半徑為 5 cm，高為 9 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “radius 5 cm and height 9 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '畫兩個全等的圓。沿柱軸方向標出高度。',
            en: 'Draw two equal circles. Mark the height parallel to the axis.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '從上方看底面。圓心與弦中點的連線垂直於弦。',
            en: 'Look down at the base. The line from the centre to the midpoint is perpendicular to the chord.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E17: {
        code: 'E17',
        start: '#E17',
        topic: { 'zh-HK': '三角柱的表面積', en: 'Wrapping a triangular prism' },
        ask: {
          'zh-HK':
            '直三角柱 ABC–DEF 的一個底面是 △ABC，∠ABC = 90°。已知 AB = 6 cm，BC = 8 cm。三角柱的兩個底面相距 AD = 9 cm。 求 AC 的長度。求三角柱的總表面積 S。',
          en: 'A right prism ABC–DEF has a triangular end ABC with ∠ABC = 90°. The shorter sides are AB = 6 cm and BC = 8 cm. The triangular ends are AD = 9 cm apart. Find the length of AC. Find the total surface area S of the prism.',
        },
        doIt: {
          'zh-HK': '在圖中找出「∠ABC = 90°」。先列式或畫輔助線，再作答。',
          en: 'Find “∠ABC = 90°” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          { 'zh-HK': '畫 △ABC，在 B 處標上直角。', en: 'Draw triangle ABC. Put the right-angle mark at B.' },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '用畢氏定理求第三條邊。它也是其中一個長方形的闊。',
            en: 'Use Pythagoras to find the third side. It is also the width of one rectangle.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E17B: {
        code: 'E17B',
        start: '#E17B',
        topic: { 'zh-HK': '三角柱的表面積', en: 'Wrapping a triangular prism' },
        ask: {
          'zh-HK':
            '直三角柱 ABC–DEF 的一個底面是 △ABC，∠ABC = 90°。已知 AB = 6 cm，BC = 8 cm。三角柱的兩個底面相距 AD = 12 cm。 求 AC 的長度。求三角柱的總表面積 S。',
          en: 'A right prism ABC–DEF has a triangular end ABC with ∠ABC = 90°. The shorter sides are AB = 6 cm and BC = 8 cm. The triangular ends are AD = 12 cm apart. Find the length of AC. Find the total surface area S of the prism.',
        },
        doIt: {
          'zh-HK': '在圖中找出「∠ABC = 90°」。先列式或畫輔助線，再作答。',
          en: 'Find “∠ABC = 90°” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          { 'zh-HK': '畫 △ABC，在 B 處標上直角。', en: 'Draw triangle ABC. Put the right-angle mark at B.' },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '用畢氏定理求第三條邊。它也是其中一個長方形的闊。',
            en: 'Use Pythagoras to find the third side. It is also the width of one rectangle.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E18: {
        code: 'E18',
        start: '#E18',
        topic: { 'zh-HK': '從兩處仰望塔頂', en: 'Two views of a tower' },
        ask: {
          'zh-HK':
            '在水平地面上，直立的塔 OT 高 30 m，塔底為 O。從地面上的 A 及 B 觀測塔頂 T，仰角分別為 45° 及 30°。在水平面上，∠AOB = 60°。 A 和 B 相距多少米？',
          en: 'A vertical tower OT is 30 m high with its foot O on level ground. From A and B on the ground, the angles of elevation of T are 45° and 30° respectively. In the horizontal plane, ∠AOB = 60°. How far apart are A and B?',
        },
        doIt: {
          'zh-HK': '在圖中找出「OT 高 30 m」。先列式或畫輔助線，再作答。',
          en: 'Find “OT is 30 m high” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '先畫水平地面，從 O 垂直向上畫至 T。',
            en: 'Sketch level ground and draw OT vertically upwards.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '在直立的 △AOT 中，用塔高和 A 處的仰角求水平距離 OA。',
            en: 'In the vertical triangle AOT, use the tower height and the elevation at A to find OA.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E18B: {
        code: 'E18B',
        start: '#E18B',
        topic: { 'zh-HK': '從兩處仰望塔頂', en: 'Two views of a tower' },
        ask: {
          'zh-HK':
            '在水平地面上，直立的塔 OT 高 30 m，塔底為 O。從地面上的 A 及 B 觀測塔頂 T，仰角分別為 45° 及 30°。在水平面上，∠AOB = 120°。 A 和 B 相距多少米？',
          en: 'A vertical tower OT is 30 m high with its foot O on level ground. From A and B on the ground, the angles of elevation of T are 45° and 30° respectively. In the horizontal plane, ∠AOB = 120°. How far apart are A and B?',
        },
        doIt: {
          'zh-HK': '在圖中找出「OT 高 30 m」。先列式或畫輔助線，再作答。',
          en: 'Find “OT is 30 m high” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '先畫水平地面，從 O 垂直向上畫至 T。',
            en: 'Sketch level ground and draw OT vertically upwards.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': '在直立的 △AOT 中，用塔高和 A 處的仰角求水平距離 OA。',
            en: 'In the vertical triangle AOT, use the tower height and the elevation at A to find OA.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E19: {
        code: 'E19',
        start: '#E19',
        topic: { 'zh-HK': '切去圓錐的頂部', en: 'Cutting the top off a cone' },
        ask: {
          'zh-HK':
            '直圓錐的高 VO = 12 cm，底面半徑 OB = 6 cm。平行於底面的切面交 VO 於 P，交 VB 於 Q，VP = 6 cm。移去上方的小圓錐，餘下的立體為圓台。 求圓台上底的半徑 PQ。以 π 表示圓台的體積 W。',
          en: 'A right circular cone has height VO = 12 cm and base radius OB = 6 cm. A cut parallel to the base meets VO at P and VB at Q, with VP = 6 cm. The smaller cone is removed, leaving a frustum. Find the top radius PQ of the frustum. Find the volume W of the frustum in terms of π.',
        },
        doIt: {
          'zh-HK': '在圖中找出「高 VO = 12 cm，底面半徑 OB = 6 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “height VO = 12 cm and base radius OB = 6 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '標出頂點 V、圓心 O 和底圓上的 B。',
            en: 'Mark the vertex V, the base centre O and a point B on the rim.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': 'PQ 平行於 OB，故 △VPQ 與 △VOB 相似。',
            en: 'PQ is parallel to OB. Triangles VPQ and VOB are similar.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E19B: {
        code: 'E19B',
        start: '#E19B',
        topic: { 'zh-HK': '切去圓錐的頂部', en: 'Cutting the top off a cone' },
        ask: {
          'zh-HK':
            '直圓錐的高 VO = 12 cm，底面半徑 OB = 6 cm。平行於底面的切面交 VO 於 P，交 VB 於 Q，VP = 9 cm。移去上方的小圓錐，餘下的立體為圓台。 求圓台上底的半徑 PQ。以 π 表示圓台的體積 W。',
          en: 'A right circular cone has height VO = 12 cm and base radius OB = 6 cm. A cut parallel to the base meets VO at P and VB at Q, with VP = 9 cm. The smaller cone is removed, leaving a frustum. Find the top radius PQ of the frustum. Find the volume W of the frustum in terms of π.',
        },
        doIt: {
          'zh-HK': '在圖中找出「高 VO = 12 cm，底面半徑 OB = 6 cm」。先列式或畫輔助線，再作答。',
          en: 'Find “height VO = 12 cm and base radius OB = 6 cm” on the diagram. Write an equation or draw a guide before answering.',
        },
        explain: {
          'zh-HK': '比較原題和變式。哪個條件改變了？指出仍然適用的關係。',
          en: 'Compare the original and its variation. What changed, and which relationship still holds?',
        },
        expect: {
          'zh-HK': '能從圖中指出一項已知條件，解釋其中一步推算。',
          en: 'Use one given on the diagram to justify a calculation.',
        },
        coach: [
          {
            'zh-HK': '標出頂點 V、圓心 O 和底圓上的 B。',
            en: 'Mark the vertex V, the base centre O and a point B on the rim.',
          },
          {
            'zh-HK': '兩人輪流指圖和列式，先自行嘗試，才逐步揭示解法。',
            en: 'Partners take turns pointing and calculating. Ask for an attempt before showing the worked steps.',
          },
          {
            'zh-HK': 'PQ 平行於 OB，故 △VPQ 與 △VOB 相似。',
            en: 'PQ is parallel to OB. Triangles VPQ and VOB are similar.',
          },
        ],
        limit: {
          'zh-HK': '每人可自行調整數值，核對答案後再比較。',
          en: 'Change the values on your device and check your result before comparing.',
        },
      },
      E20: {
        code: 'E20',
        start: '#E20',
        topic: { 'zh-HK': '沿兩個面走的最短路線', en: 'A shortest path on two faces' },
        ask: {
          'zh-HK':
            '長方體的底面 ABCD 是長方形，AB = 8 cm，BC = 6 cm。G 在 C 的正上方，CG = 10.5 cm。繩子由 A 到 G，只沿 AB 和 BC 上方的兩個側面，在公共稜上經過 P。 繩子的最短長度 L 是多少？',
          en: 'A cuboid has a rectangular base ABCD with AB = 8 cm and BC = 6 cm. G is vertically above C and CG = 10.5 cm. A string from A to G lies only on the two faces above AB and BC, crossing their shared edge at P. What is the shortest possible length L of the string?',
        },
        doIt: {
          'zh-HK': '先估計繩子穿過公共稜的位置，再展開兩個側面，核對你的路線。',
          en: 'Predict where the string crosses the edge, then unfold the two faces and check your route.',
        },
        explain: {
          'zh-HK': '為甚麼可以把兩條底邊相加？穿過盒內的對角線是否符合題意？',
          en: 'Why can the two base lengths be added? Would a diagonal through the box qualify?',
        },
        expect: {
          'zh-HK': '用展開圖解釋最短路線，再寫出長度和單位。',
          en: 'Justify the shortest route on a net and give the length with units.',
        },
        coach: [
          {
            'zh-HK': '二人一組，在紙盒指出起點、終點及允許使用的兩個面。請學生先畫一條路線。',
            en: 'In pairs, mark the endpoints and permitted faces on a box. Sketch a route before unfolding.',
          },
          {
            'zh-HK': '只展開指定兩面，指出共同稜。沿着直線找交點，再回到立體圖核對。',
            en: 'Unfold only the two allowed faces and identify the common edge. Find the crossing on the straight path, then refold.',
          },
          {
            'zh-HK': '比較表面路線和穿過盒內的線。請學生用兩條直角邊說明答案及單位。',
            en: 'Compare a surface path with a line through the box. Have pupils justify both perpendicular sides and the units.',
          },
        ],
        limit: {
          'zh-HK': '只使用題目指定的兩個側面。可用紙盒代替立體模型。',
          en: 'Use only the two named side faces. A paper box also works.',
        },
      },
      E20B: {
        code: 'E20B',
        start: '#E20B',
        topic: { 'zh-HK': '沿兩個面走的最短路線', en: 'A shortest path on two faces' },
        ask: {
          'zh-HK':
            '長方體的底面 ABCD 是長方形，AB = 8 cm，BC = 6 cm。G 在 C 的正上方，CG = 7.5 cm。繩子由 A 到 G，只沿 AB 和 BC 上方的兩個側面，在公共稜上經過 P。 繩子的最短長度 L 是多少？',
          en: 'A cuboid has a rectangular base ABCD with AB = 8 cm and BC = 6 cm. G is vertically above C and CG = 7.5 cm. A string from A to G lies only on the two faces above AB and BC, crossing their shared edge at P. What is the shortest possible length L of the string?',
        },
        doIt: {
          'zh-HK': '先估計繩子穿過公共稜的位置，再展開兩個側面，核對你的路線。',
          en: 'Predict where the string crosses the edge, then unfold the two faces and check your route.',
        },
        explain: {
          'zh-HK': '為甚麼可以把兩條底邊相加？穿過盒內的對角線是否符合題意？',
          en: 'Why can the two base lengths be added? Would a diagonal through the box qualify?',
        },
        expect: {
          'zh-HK': '用展開圖解釋最短路線，再寫出長度和單位。',
          en: 'Justify the shortest route on a net and give the length with units.',
        },
        coach: [
          {
            'zh-HK': '二人一組，在紙盒指出起點、終點及允許使用的兩個面。請學生先畫一條路線。',
            en: 'In pairs, mark the endpoints and permitted faces on a box. Sketch a route before unfolding.',
          },
          {
            'zh-HK': '只展開指定兩面，指出共同稜。沿着直線找交點，再回到立體圖核對。',
            en: 'Unfold only the two allowed faces and identify the common edge. Find the crossing on the straight path, then refold.',
          },
          {
            'zh-HK': '比較表面路線和穿過盒內的線。請學生用兩條直角邊說明答案及單位。',
            en: 'Compare a surface path with a line through the box. Have pupils justify both perpendicular sides and the units.',
          },
        ],
        limit: {
          'zh-HK': '只使用題目指定的兩個側面。可用紙盒代替立體模型。',
          en: 'Use only the two named side faces. A paper box also works.',
        },
      },
    },
    facilitation: {
      byCode: {
        F01: 'F01',
        F02: 'F02',
        F03: 'F03',
        F04: 'F04',
        F05: 'F05',
        E01: 'exam',
        E01B: 'exam',
        E02: 'exam',
        E02B: 'exam',
        E03: 'exam',
        E03B: 'exam',
        E04: 'exam',
        E04B: 'exam',
        E05: 'exam',
        E05B: 'exam',
        E06: 'exam',
        E06B: 'exam',
        E07: 'exam',
        E07B: 'exam',
        E08: 'exam',
        E08B: 'exam',
        E09: 'exam',
        E09B: 'exam',
        E10: 'exam',
        E10B: 'exam',
        E11: 'exam',
        E11B: 'exam',
        E12: 'exam',
        E12B: 'exam',
        E13: 'exam',
        E13B: 'exam',
        E14: 'exam',
        E14B: 'exam',
        E15: 'exam',
        E15B: 'exam',
        E16: 'exam',
        E16B: 'exam',
        E17: 'exam',
        E17B: 'exam',
        E18: 'exam',
        E18B: 'exam',
        E19: 'exam',
        E19B: 'exam',
        E20: 'string',
        E20B: 'string',
      },
      library: {
        F01: {
          '5': {
            'zh-HK': '投影甲圖，請學生先估計乙圖的變化，才移動一個控制點。',
            en: 'Project A. Predict B before moving a single control.',
          },
          '10': {
            'zh-HK': '一人固定甲圖，一人調整乙圖。比較兩次讀數，指出哪個條件保持不變。',
            en: 'One pupil fixes A and the other adjusts B. Compare two readings and identify one control.',
          },
          '20': {
            'zh-HK': '把甲圖保留作比較，乙圖依次試三個位置。先寫下一條規律，再找一個可能不適用的位置驗證。',
            en: 'Keep A as a reference. Try three positions in B. State a rule, then test a possible exception.',
          },
          probe: {
            'zh-HK': '若說弦長永遠會縮短，問「直線從圓外移向圓心時，有幾個交點？」',
            en: 'If the chord always shrinks, how many intersections occur moving in from outside?',
          },
          exit: {
            'zh-HK': '在圓內、相切和圓外各指出交點數。只有兩個不同交點時才量度弦長。',
            en: 'Count intersections inside, at tangency and outside. Only measure a chord between two distinct points.',
          },
        },
        F02: {
          '5': {
            'zh-HK': '投影甲圖，請學生先估計乙圖的變化，才移動一個控制點。',
            en: 'Project A. Predict B before moving a single control.',
          },
          '10': {
            'zh-HK': '一人固定甲圖，一人調整乙圖。比較兩次讀數，指出哪個條件保持不變。',
            en: 'One pupil fixes A and the other adjusts B. Compare two readings and identify one control.',
          },
          '20': {
            'zh-HK': '把甲圖保留作比較，乙圖依次試三個位置。先寫下一條規律，再找一個可能不適用的位置驗證。',
            en: 'Keep A as a reference. Try three positions in B. State a rule, then test a possible exception.',
          },
          probe: {
            'zh-HK': '若把斜率相同當作只有一個交點，請學生再比較截距。',
            en: 'For equal slopes, compare the intercepts before claiming a unique intersection.',
          },
          exit: {
            'zh-HK': '用斜率和截距，區分相交、平行和重合。',
            en: 'Use slopes and intercepts to distinguish intersection, parallel lines and coincident lines.',
          },
        },
        F03: {
          '5': {
            'zh-HK': '投影甲圖，請學生先估計乙圖的變化，才移動一個控制點。',
            en: 'Project A. Predict B before moving a single control.',
          },
          '10': {
            'zh-HK': '一人固定甲圖，一人調整乙圖。比較兩次讀數，指出哪個條件保持不變。',
            en: 'One pupil fixes A and the other adjusts B. Compare two readings and identify one control.',
          },
          '20': {
            'zh-HK': '把甲圖保留作比較，乙圖依次試三個位置。先寫下一條規律，再找一個可能不適用的位置驗證。',
            en: 'Keep A as a reference. Try three positions in B. State a rule, then test a possible exception.',
          },
          probe: {
            'zh-HK': '若說頂點移出底邊便面積較大，請學生畫出垂直高度。',
            en: 'When a vertex moves beyond the base, draw the perpendicular height before judging the area.',
          },
          exit: {
            'zh-HK': '在底和高不變時，用兩個位置的面積解釋結果。',
            en: 'Use two areas to explain a change of position with base and height fixed.',
          },
        },
        F04: {
          '5': {
            'zh-HK': '投影甲圖，請學生先估計乙圖的變化，才移動一個控制點。',
            en: 'Project A. Predict B before moving a single control.',
          },
          '10': {
            'zh-HK': '一人固定甲圖，一人調整乙圖。比較兩次讀數，指出哪個條件保持不變。',
            en: 'One pupil fixes A and the other adjusts B. Compare two readings and identify one control.',
          },
          '20': {
            'zh-HK': '把甲圖保留作比較，乙圖依次試三個位置。先寫下一條規律，再找一個可能不適用的位置驗證。',
            en: 'Keep A as a reference. Try three positions in B. State a rule, then test a possible exception.',
          },
          probe: {
            'zh-HK': '若從介面量角，請學生指出法線，再標出入射角。',
            en: 'If measuring from the surface, locate the normal and mark the angle again.',
          },
          exit: {
            'zh-HK': '先比較兩種介質的折射率，再說明是否會出現全內反射。',
            en: 'Compare the refractive indices before deciding whether total internal reflection can occur.',
          },
        },
        F05: {
          '5': {
            'zh-HK': '投影甲圖，請學生先估計乙圖的變化，才移動一個控制點。',
            en: 'Project A. Predict B before moving a single control.',
          },
          '10': {
            'zh-HK': '一人固定甲圖，一人調整乙圖。比較兩次讀數，指出哪個條件保持不變。',
            en: 'One pupil fixes A and the other adjusts B. Compare two readings and identify one control.',
          },
          '20': {
            'zh-HK': '把甲圖保留作比較，乙圖依次試三個位置。先寫下一條規律，再找一個可能不適用的位置驗證。',
            en: 'Keep A as a reference. Try three positions in B. State a rule, then test a possible exception.',
          },
          probe: {
            'zh-HK': '若把兩力大小直接相加，請學生先把方向轉至相反再比較。',
            en: 'If magnitudes are added directly, reverse one force and compare.',
          },
          exit: {
            'zh-HK': '用兩個夾角描述合力大小。若兩力抵消，說明為何不能指定合力方向。',
            en: 'Compare the resultant at two angles. If the forces cancel, explain why no direction is defined.',
          },
        },
        exam: {
          '5': {
            'zh-HK': '教師投影題目，請學生指出一個已知條件並寫下第一步。',
            en: 'Project the task. Identify a given and write a first step.',
          },
          '10': {
            'zh-HK': '一人按題意指圖，另一人列式。兩人先解釋，再查看提示。',
            en: 'One points and the other writes an equation. Explain before checking hints.',
          },
          '20': {
            'zh-HK': '分組完成原題與變式，交換解法。請學生指出哪些關係保持不變，在哪一步需要更改數值。',
            en: 'Solve the question and a variation, then trade solutions. Identify what stays valid and where a value changes.',
          },
          probe: {
            'zh-HK': '若憑圖形外觀估算，問「題目哪一句容許這樣做？需要甚麼關係才能證明？」',
            en: 'If the drawing alone is used, ask which given or relationship supports the step.',
          },
          exit: {
            'zh-HK': '請學生把一項題目條件、一句推理和答案連起來。接受有理據的不同解法。',
            en: 'Connect one given to an argument and a result. Accept justified alternatives.',
          },
        },
        string: {
          '5': {
            'zh-HK': '用紙盒指明兩個側面。先估計公共稜上的交點，再展開核對。',
            en: 'Indicate the two permitted faces on a box. Predict the crossing and unfold to check.',
          },
          '10': {
            'zh-HK': '兩人各選一個交點，用「量繩」比較長度。請其中一人以展開圖解釋。',
            en: 'Choose two crossing points, compare lengths and explain with the net.',
          },
          '20': {
            'zh-HK': '學生先畫預測路線，在展開圖按「量繩」調整交點。核對最短距離後摺回，再改一項尺寸重試。',
            en: 'Sketch a path first. Measure on the net and adjust the crossing. Check, fold back and change one dimension.',
          },
          probe: {
            'zh-HK': '若學生只計盒內對角線，問「繩子每一段貼着哪一個面？有沒有離開表面？」',
            en: 'For a space diagonal, ask which face each part touches and whether the string leaves the surface.',
          },
          exit: {
            'zh-HK': '請學生說明展開後的底邊為何相加，再用畢氏定理求長度，寫上單位。',
            en: 'Justify adding the widths on the net. Use Pythagoras and include units.',
          },
        },
      },
    },
  },
}

export const dd365Files = {
  main_primary_1: {
    'zh-HK': '進入插圖冊匯出',
    en: 'Open diagram book to export',
  },
  main_primary_2: {
    'zh-HK': '製作三題對照',
    en: 'Create three variations',
  },
  main_alternate_1: {
    'zh-HK': '匯出題圖',
    en: 'Export diagrams',
  },
  main_alternate_2: {
    'zh-HK': '插圖冊檔案',
    en: 'Diagram book files',
  },
}

export const dseTexts = {
  subject: {
    id: 'maths',
    label: 'Maths',
    names: ['數學', 'Maths'],
  },
  ui: {
    enter: ['DSE 看圖解題', 'DSE in diagrams'],
    practiceInvalid: ['練習尚未儲存。請移除答案中的隱藏字元，再試一次。', 'Practice not saved. Remove hidden characters from your answers and try again.'],
    short: ['看圖解題', 'in diagrams'],
    subject: ['數學', 'Maths'],
    foldTopics: ['可展開', 'Unfold'],
    menu: ['選題', 'Questions'],
    back: ['返回模型', 'Back to models'],
    previous: ['上一題', 'Previous question'],
    next: ['下一題', 'Next question'],
    print: ['工作紙', 'Worksheets'],
    lang: ['EN', '繁'],
    language: ['轉用英文', 'Switch to Traditional Chinese'],
    paper1: ['卷一 · 傳統題', 'Paper 1 · Written'],
    paper2: ['卷二 · 多項選擇題', 'Paper 2 · Multiple choice'],
    practice: ['原創模擬題', 'Original practice'],
    marks: [' 分', ' marks'],
    one: ['1 分', '1 mark'],
    base: ['原題', 'Original'],
    twin: ['變式', 'Variant'],
    pickTwin: ['試做變式', 'Try the variant'],
    pickBase: ['返回原題', 'Try the original'],
    build: ['逐句畫圖', 'Read & draw'],
    nextLine: ['下一句', 'Next line'],
    prevLine: ['上一句', 'Previous line'],
    whole: ['看全題', 'Full question'],
    begin: ['開始作答', 'Try it'],
    replay: ['由首句重畫', 'Draw from the start'],
    play: ['自動逐句畫圖', 'Play line by line'],
    pause: ['暫停逐句畫圖', 'Pause reading'],
    line: ['第 {n} 句', 'Line {n}'],
    adjust: ['改動數值，題目和圖會一起更新。', 'Move the slider to change the question and diagram.'],
    linked: ['題目已隨圖更新', 'Question updated'],
    precision: ['如有需要，答案取至小數點後兩位。', 'Round answers to 2 decimal places where needed.'],
    updated: ['改題', 'Adjusted'],
    originals: ['比較改動前後', 'Compare before and after'],
    printLive: [
      '「本題」會印出目前的數據。其餘選項採用題庫的數據。',
      'This question uses your adjusted values. The other sets use the original values.',
    ],
    current: ['輸入數值改題', 'Enter a value to change the question'],
    invalid: ['請輸入數值。', 'Enter a number.'],
    accepted: ['已調整至滑桿上最接近的值。', 'Adjusted to the nearest slider value.'],
    prompt: [
      '點按有底線的條件或問題，看看它在圖中的位置。',
      'Select an underlined fact or a question to see it in the diagram.',
    ],
    locate: ['在圖中找出所求', 'Locate the unknown'],
    diskNote: [
      '沿 OH 望向截面。由 H 到 B 是半徑，整條直徑有多長？',
      'Look along OH. HB is a radius. How long is the full diameter?',
    ],
    step: ['圖解', 'Solution'],
    stepNext: ['下一步', 'Next step'],
    stepBack: ['上一步', 'Previous step'],
    explain: ['逐步圖解', 'See steps'],
    try: ['返回作答', 'Back to question'],
    reveal: ['關鍵一筆', 'Add a guide'],
    clearHint: ['隱藏輔助線', 'Hide guide'],
    check: ['核對答案', 'Check answer'],
    correct: ['答對了。試解釋圖中每一步的理由。', 'Correct. Can you justify each step in the diagram?'],
    numbers: ['請在每一格填上數值。', 'Enter a number in every box.'],
    choose: ['請先選擇一項。', 'Select one option.'],
    wrong: ['再看圖中的標記。', 'Check the highlighted construction.'],
    rightField: ['正確', 'Correct'],
    wrongField: ['再想一想', 'Check again'],
    inputs: ['填上數值，並在紙上寫出步驟。', 'Enter the values. Show your working on paper.'],
    reset: ['還原題目', 'Reset question'],
    moving: ['圖題同步', 'Live question'],
    decrease: ['減少', 'Decrease'],
    increase: ['增加', 'Increase'],
    rot: ['拖動模型轉向', 'Drag to rotate'],
    cut: ['正視', 'Front'],
    solid: ['立體', '3D'],
    disk: ['看截面', 'Section'],
    drag: ['拖動橙點或移動滑桿', 'Drag the handle or use the slider'],
    moveHint: ['移動滑桿改變切面位置', 'Move the slider to shift the plane'],
    close: ['關閉', 'Close'],
    options: ['選項', 'Choices'],
    includeFlat: [
      '立體題的學生版另附剖面圖、俯視圖或展開圖',
      'Add a section, plan or net to student sheets for 3D questions',
    ],
    diagramFile: ['下載本題試卷圖 (SVG)', 'Save this exam drawing (SVG)'],
    sheet: ['學生題目', 'Student sheet'],
    solution: ['教師解答', 'Worked solutions'],
    this: ['本題', 'This question'],
    all: ['全套 20 題', 'All 20 questions'],
    allBoth: ['原題及變式共 40 題', 'All 40 questions and variants'],
    solidsOnly: ['立體題及變式共 18 題', 'All 18 spatial questions and variants'],
    space: ['立體幾何', '3D geometry'],
    model: ['模型', 'Model'],
    sketch: ['自己畫', 'Sketch'],
    hiddenDrawings: [
      '試試自己畫，再開啟試卷圖核對。',
      'Sketch this line yourself, then show the exam drawing to compare.',
    ],
    freehand: ['徒手畫', 'Freehand drawing'],
    straight: ['畫直線', 'Draw straight lines'],
    undoInk: ['復原上一筆', 'Undo stroke'],
    redoInk: ['重畫上一筆', 'Redo stroke'],
    clearInk: ['清除草圖', 'Clear sketch'],
    compactPaper: ['試卷圖', 'Exam'],
    paperView: ['試卷圖', 'Exam drawing'],
    sectionView: ['剖面圖', 'Section'],
    netView: ['展開圖', 'Net'],
    verticalView: ['立面圖', 'Elevation'],
    endView: ['端面圖', 'End view'],
    planView: ['俯視圖', 'Plan'],
    views: ['顯示或隱藏圖像', 'Show or hide views'],
    onlyView: ['只顯示此圖', 'Enlarge this view'],
    allViews: ['回到多圖', 'Restore views'],
    hideView: ['隱藏此圖', 'Hide this view'],
    addView: ['顯示此圖', 'Show this view'],
    topCircle: ['截面圓', 'Top'],
    topic: ['題目類別', 'Question type'],
    resetView: ['還原視角', 'Reset viewing angle'],
    allTopics: ['全部', 'All'],
    planeTopics: ['平面', '2D'],
    spaceTopics: ['立體', '3D'],
    frontSlice: ['正視剖面', 'Vertical section'],
    rotateTip: ['拖動立體轉向，橙點改題。', 'Drag to rotate. Move the orange dot to change the question.'],
    changeTip: ['移動滑桿或輸入數值改題。', 'Use the slider or type a value to change the question.'],
    pair: ['原題及變式', 'Original and variant'],
    scope: ['範圍', 'Range'],
    revealPair: ['揭示關係', 'Reveal the link'],
    hidePair: ['隱藏解答', 'Hide answers'],
    workPair: ['試做', 'Try'],
    slopes: ['虛線斜率', 'Dashed slope'],
    toNormal: ['與法線的夾角', 'To normal'],
    toSurface: ['與界面的夾角', 'To surface'],
    teacher: ['課堂用法', 'Teaching notes'],
    printNote: [
      '每題一頁，採用 A4 直向。學生版只印題目與題圖。',
      'Use A4 portrait. Student pages contain only the questions and diagrams.',
    ],
    caution: [
      '先獨立完成練習，再開啟解答核對。',
      'Try the exercise on your own before opening the solution.',
    ],
    suggest: ['建議配分', 'Suggested marks'],
    name: ['姓名', 'Name'],
    class: ['班別', 'Class'],
    answer: ['答案', 'Answer'],
    pen: [
      '在圖上加輔助線，寫出算式及理由。',
      'Add construction lines to the diagram. Show your working and give reasons.',
    ],
    other: ['比較兩題', 'Compare the pair'],
    notice: [
      '仿照香港中學文憑試數學必修部分題型設計，並非歷屆試題。',
      'Original HKDSE-style Mathematics practice for the Compulsory Part. No past-paper items.',
    ],
    concept: ['引導問題', 'Ask the class'],
    circle: ['圓與截面', 'Circles and sections'],
    graph: ['兩條直線', 'Two lines'],
    triangle: ['三角形', 'Triangles'],
    ray: ['光線與角度', 'Light and angles'],
    force: ['夾角與對角線', 'Angles and diagonals'],
    printed: ['按原題數據繪圖，切勿從圖中量度答案。', 'Use the given values. Do not measure the diagram.'],
    vanish: ['沒有交點', 'No intersection'],
    touch: ['相切', 'Tangent'],
    two: ['兩個交點', 'Two intersections'],
    parallel: ['平行，沒有交點', 'Parallel, no intersection'],
    singlePoint: ['平面與球面相切，只有一個交點。', 'The plane touches the sphere at just one point.'],
    normal: ['法線', 'Normal'],
    projection: ['投影題目', 'Project question'],
    safe: ['只投影題目，隱藏個人作答。', 'The projection hides student responses.'],
    teacherAsk: [
      '請學生逐句朗讀，先在紙上畫一筆，再按「下一句」核對。拖動橙點，請同學讀出改動的條件，說明答案會如何改變。',
      'Read each line aloud. Ask students to sketch it before you advance. Drag the orange point and ask which words changed and what that means for the answer.',
    ],
    sources: ['題型及課程參考', 'Format and curriculum'],
    edb: ['教育局 · 高中數學課程闡釋', 'EDB · Senior secondary mathematics'],
    hkeaa: ['考評局 · 數學評核大綱', 'HKEAA · Mathematics assessment framework'],
    completed: ['已答對', 'Solved'],
    shown: ['已查看圖解', 'Viewed steps'],
    solutionHint: ['圖解採用目前題目的數據。', 'The steps use the values shown in the question.'],
    results: ['核對數值後，請自行檢查推理。', 'The checker verifies values. Review your reasoning separately.'],
    illustrate: ['從題目找線索', 'Read the diagram'],
    worksheetTitle: ['數學必修部分', 'Mathematics · Compulsory Part'],
    keep: ['保留改動', 'Keep changes'],
    restore: ['還原題目', 'Restore question'],
    changedPrompt: [
      '哪一句改變了？這會怎樣影響所求的量？',
      'Which line changed? How does it affect what you need to find?',
    ],
  },
  connections: {
    E01: [
      'HB² = 100 − OH²。垂距 OH 越大，截面半徑越小。面積 S 等於 HB² 乘以 π。',
      'HB² = 100 − OH². Moving the plane farther from O reduces the section radius. Multiply HB² by π to get the area.',
    ],
    E02: [
      '比較 |k| 和半徑 5。小於 5 時有弦，等於 5 時相切，大於 5 時沒有交點。',
      'Compare |k| with 5. A smaller distance gives a chord, equality gives a tangent and a larger distance gives no intersection.',
    ],
    E03: [
      'PA² = OP² − OA²。半徑 OA 固定時，OP 越長，切線段 PA 越長，面積 OA × PA 也越大。',
      'PA² = OP² − OA². With OA fixed, increasing OP lengthens the tangent PA and increases the area OA × PA.',
    ],
    E04: [
      '兩個截距不變。斜率不同時，水平的高為 |x|，面積為 3|x|。斜率相同時，兩線平行，不再圍成三角形。',
      'The intercepts stay fixed. For distinct slopes the horizontal height is |x| and the area is 3|x|. Equal slopes give parallel lines, so no triangle forms.',
    ],
    E05: [
      '比較虛線的斜率和 1。斜率相等時兩線平行。斜率由小於 1 變為大於 1 時，交點移到 y 軸的另一側。',
      'Compare the dashed slope with 1. At 1 the lines are parallel. Crossing 1 switches the intersection to the other side of the y-axis.',
    ],
    E06: [
      '底和面積不變，所以高不變。BH 是水平距離，t 的正負則由 A 在 y 軸哪一側決定。',
      'The fixed base and area determine the same height. BH is a distance. The side of the y-axis determines the sign of t.',
    ],
    E07: [
      '拖動 A 不會改變底或高，所以面積不變。A 在 BC 中點正上方時，AB + AC 最小。',
      'Moving A leaves the base and height fixed, so the area stays constant. The path is shortest directly above the midpoint of BC.',
    ],
    E08: [
      '相似三角形的對應邊成比例。HO 每增加 1 m，牆高增加 0.75 m，光程增加 1.25 m。',
      'The triangles are similar. Each extra metre of HO adds 0.75 m to the wall height and 1.25 m to the light path.',
    ],
    E09: [
      '深度固定為 6 cm。光線與法線的夾角越大，斜邊 OP 越長。與水平面的夾角則越小。',
      'The depth stays at 6 cm. As the angle to the normal grows, the ray OP gets longer and its angle to the surface gets smaller.',
    ],
    E10: [
      '兩段航程不變。夾角越大，兩個終點相距越遠，因為 AB² = 89 − 80 cos ∠AOB。',
      'Both journeys stay fixed. Widening the angle separates the endpoints because AB² = 89 − 80 cos ∠AOB.',
    ],
    E11: [
      '兩邊長度不變，AB² + OP² = 104。加大 ∠AOB 時，AB 變長，OP 變短。',
      'The side lengths stay fixed and AB² + OP² = 104. A wider angle AOB lengthens AB and shortens OP.',
    ],
    E12: [
      '兩個相切位置是 k = ±{n}。先排除兩端，再從中保留符合新下限的整數。',
      'The two tangencies occur at k = ±{n}. Exclude those endpoints, then keep only the integers meeting the new lower bound.',
    ],
  },
  live: {
    one: ['相切於一點', 'Tangent at one point'],
    none: ['沒有交點', 'No intersection'],
    left: ['交點在 y 軸左方', 'Meet to the left of the y-axis'],
    right: ['交點在 y 軸右方', 'Meet to the right of the y-axis'],
    parallel: ['兩線平行', 'Parallel lines'],
    same: ['兩線重合', 'Coincident lines'],
    minimum: ['最小值', 'Minimum'],
  },
  targets: {
    E01: [
      [
        '由截面圓心 H 出發，沿綠線到 B。這段與球半徑 OB 有何不同？',
        'Follow HB from the centre of the section to its rim. How does HB differ from OB?',
      ],
      [
        '所求的是圓周內整個綠色部分。應用哪一段長度計算它的面積？',
        'Find the area inside the green rim. Which length gives its radius?',
      ],
    ],
    E02: [['直線在 y 軸上的位置由 k 決定。k 可否是負數？', 'The line meets the y-axis at k. Could k be negative?']],
    E03: [
      [
        '沿切線由 P 到 A，哪一條半徑與它垂直？',
        'Trace the tangent from P to A. Which radius is perpendicular to it?',
      ],
      ['沿 O、A、P、B 繞一圈。OP 把綠色部分分成甚麼圖形？', 'Trace O, A, P, B. How does OP divide the green region?'],
    ],
    E04: [
      [
        '從交點 P 分別向兩軸作垂線。兩個坐標各在哪裏讀取？',
        'Project P onto both axes. Where do you read each coordinate?',
      ],
      [
        '若以直立的 AB 為底，應從 P 向哪個方向量度高？',
        'If AB is a vertical base, which way should you measure the height from P?',
      ],
    ],
    E05: [
      [
        'P 必須在綠色區域內。它的 x 坐標應有甚麼符號？',
        'P must lie in the shaded half-plane. What sign must its x-coordinate have?',
      ],
    ],
    E06: [
      [
        '由原點 B 向左到 H。長度 BH 與橫坐標 t 的正負有何不同？',
        'Move left from the origin B to H. How do the signs of the length BH and the coordinate t differ?',
      ],
    ],
    E07: [
      [
        '綠色三角形的底是 BC。拖動 A，哪一段垂直距離不變？',
        'BC is the base of the green triangle. Which vertical distance stays fixed when A moves?',
      ],
      [
        '沿綠線由 B 經 A 到 C。拖動 A，找出總長最短的位置。',
        'Follow the path from B through A to C. Move A to find where this path is shortest.',
      ],
    ],
    E08: [
      [
        '由牆腳 H 沿垂直方向到牆頂 A。小三角形中哪一邊與它對應？',
        'Trace the wall from H to A. Which side of the small triangle corresponds to AH?',
      ],
      [
        '由 A 經鏡面上的 O 到眼睛 C。要把哪兩條斜邊相加？',
        'Follow the light from A to the mirror O and on to C. Which two hypotenuses make up this path?',
      ],
    ],
    E09: [
      [
        '由 O 沿光線到 P。這條斜邊與垂直深度有何不同？',
        'Trace the ray from O to P. How does this hypotenuse differ from the vertical depth?',
      ],
    ],
    E10: [
      [
        '直接連接兩船的終點 A 和 B。哪個角在 AB 的對面？',
        'Join the two destinations A and B. Which angle lies opposite AB?',
      ],
    ],
    E11: [
      [
        '角的頂點是 O。由 OA 轉至 OB，哪條對角線與這個角相對？',
        'The vertex is O. Turn from OA to OB. Which diagonal lies opposite this angle?',
      ],
      [
        '連接 O 和 P。要計算的是這條對角線長度的平方。',
        'Trace the diagonal from O to P. The question asks for the square of its length.',
      ],
    ],
    E12: [
      [
        '綠點表示直線的 y 截距。逐個整數移動 k，觀察兩個交點何時重合。',
        'The green point is the y-intercept. Move k in whole steps. When do the two intersections merge?',
      ],
    ],
  },
  E01: {
    title: ['球的截面', 'Slicing a sphere'],
    link: 2,
    lines: [
      ['球心為 O，[半徑 OB 為 10 cm]。', 'A sphere has centre O and [radius OB = 10 cm].'],
      ['平面通過 B，截得[以 H 為圓心的圓]。', 'A plane through B cuts the sphere in [a circle with centre H].'],
      ['球心至平面的[垂距 OH 為 {d} cm]。', 'The [perpendicular distance OH is {d} cm].'],
    ],
    notes: [
      ['畫球，標出球心 O，再連接 O 和球面上的 B。', 'Mark the centre O. Draw OB from O to a point on the sphere.'],
      [
        '畫出切面和截面圓周。在圓心標上 H，保留圓周上的 B。',
        'Draw the cut through B. Mark H at the centre of the new circle.',
      ],
      ['由 O 向切面畫垂線 OH，並在 H 標出直角。', 'Drop OH perpendicular to the plane. Mark the right angle at H.'],
    ],
    central: {
      lines: [
        ['球心為 O，[半徑 OB 為 10 cm]。', 'A sphere has centre O and [radius OB = 10 cm].'],
        ['平面通過 B，截得[以 H 為圓心的圓]。', 'A plane through B cuts the sphere in [a circle with centre H].'],
        ['平面通過球心，[OH = 0 cm]。', 'The plane passes through O, so [OH = 0 cm].'],
      ],
      notes: [
        ['畫球，標出球心 O，再連接 O 和球面上的 B。', 'Mark the centre O. Draw OB from O to a point on the sphere.'],
        [
          '畫出切面和截面圓周。在圓心標上 H，保留圓周上的 B。',
          'Draw the cut through B. Mark H at the centre of the new circle.',
        ],
        ['重疊標出 O 和 H。兩個半徑各由哪裏量起？', 'Place H on O. Where does each radius begin?'],
      ],
      steps: [
        ['垂距為零，所以截面圓心就是球心。', 'The zero distance places H at O.'],
        ['截面是大圓，半徑等於球半徑。', 'The section is a great circle with the same radius as the sphere.'],
        ['把半徑代入圓面積公式。', 'Use this radius in the area formula.'],
      ],
      hint: ['找出重合的兩個圓心。', 'Find the two centres that coincide.'],
    },
    touching: {
      lines: [
        ['球心為 O，[半徑 OB 為 10 cm]。', 'A sphere has centre O and [radius OB = 10 cm].'],
        [
          '一平面通過 B，O 在平面上的[垂足為 H]。',
          'A plane through B has [H as the foot of the perpendicular] from O.',
        ],
        ['球心至平面的[垂距 OH 為 {d} cm]。', 'The [perpendicular distance OH is {d} cm].'],
      ],
      tasks: [
        ['求 HB 的長度。', 'Find the length HB.'],
        ['求球與平面公共部分的面積 S。', 'Find the area S common to the solid sphere and the plane.'],
      ],
      notes: [
        ['畫球，標出球心 O，再連接 O 和球面上的 B。', 'Mark the centre O. Draw OB from O to a point on the sphere.'],
        ['把平面移至球面上的 B，標出 H。', 'Place the plane through B and mark H.'],
        ['比較 OH 和 OB 的長度。這時 H 在哪裏？', 'Compare OH with OB. Where is H now?'],
      ],
      steps: [
        [
          '球心至平面的距離等於球半徑，平面與球面相切。',
          'The distance to the plane equals the radius. The plane is tangent to the sphere.',
        ],
        [
          '切點 B 和垂足 H 重合，所以 HB 的長度為零。',
          'The contact point B coincides with H. Their distance is zero.',
        ],
        ['球與平面只有一個公共點，面積為零。', 'The intersection is a single point, so its area is zero.'],
      ],
      targets: [
        ['在圖中找出 H 和 B。兩點是否重合？', 'Locate H and B. Do they coincide?'],
        ['沿 OH 看過去。公共部分能圍成一個圓形區域嗎？', 'Look along OH. Does the intersection enclose any area?'],
      ],
      hint: ['比較球半徑與球心至平面的距離。', 'Compare the radius and the distance to the plane.'],
      trap: ['想想平面與球面相切時共有多少點。', 'How many points are shared at tangency?'],
    },
    tasks: [
      ['求截面的半徑 HB。', 'Find the section radius HB.'],
      ['以 π 表示截面的面積 S。', 'Find its area S in terms of π.'],
    ],
    hint: ['連接 OB 和 HB。轉到正視圖，直角在哪裏？', 'Join OB and HB. Switch to Front. Where is the right angle?'],
    steps: [
      [
        'OH 垂直於切面，故 ∠OHB = 90°。在直角三角形 OHB 中，OB 是斜邊。',
        'OH is perpendicular to the plane. In right triangle OHB, OB is the hypotenuse.',
      ],
      [
        '由畢氏定理求 HB。它是截面半徑，只佔直徑的一半。',
        'Apply Pythagoras. HB is the section radius, half the diameter.',
      ],
      [
        '沿 OH 望向切面。圓的半徑是 HB，故面積為 πHB²。',
        'Look along OH at the section. Its radius is HB, so its area is πHB².',
      ],
    ],
    trap: [
      '檢查所用的是 HB、整條直徑，還是球半徑 OB。第二格只填 π 的係數。',
      'Check whether you used HB, the diameter or OB. Enter only the coefficient of π in the second box.',
    ],
    change: ['切面離球心越遠，截面如何改變？', 'What happens to the section as the plane moves away from O?'],
    compare: [
      '球半徑固定。OH 由 6 增至 8，截面半徑由 8 減至 6。',
      'With the sphere fixed, increasing OH from 6 to 8 reduces HB from 8 to 6.',
    ],
  },
  E02: {
    title: ['等長的弦', 'Chords of equal length'],
    link: 1,
    lines: [
      ['[圓的方程為 x² + y² = 25]。', 'The [circle has equation x² + y² = 25].'],
      ['[直線 y = k] 與圓相交於 A 和 B。', 'The [line y = k] meets the circle at A and B.'],
      ['已知弦長 [AB = {chord}]。', 'The chord has length [AB = {chord}].'],
    ],
    notes: [
      [
        '先定原點 O。由方程的常數項找出半徑，再畫圓。',
        'Mark the origin O. Read the radius from the equation and draw the circle.',
      ],
      ['先畫一條水平線，標出兩個交點 A 和 B。', 'Draw a horizontal line. Label its intersections A and B.'],
      [
        '只加粗兩個交點之間的一段，標上弦長。',
        'Thicken only the segment between the intersections. Label its length.',
      ],
    ],
    tasks: [['求 k 的所有可能值。', 'Find all possible values of k.']],
    hint: [
      '由 O 向 AB 作垂線，垂足為 H。再把弦移到 x 軸另一側。',
      'Drop OH perpendicular to AB. Move the chord to the other side of the x-axis.',
    ],
    steps: [
      [
        '圓心至弦的垂線平分弦，故 HB 是 AB 的一半。',
        'The perpendicular from the centre bisects the chord. HB is half of AB.',
      ],
      ['OB = √25 = 5。在直角三角形 OHB 中使用畢氏定理。', 'OB = √25 = 5. Apply Pythagoras in right triangle OHB.'],
      [
        '直線在 x 軸上方或下方均可，故兩個符號都要保留。',
        'The line can lie above or below the x-axis. Keep both signs.',
      ],
    ],
    trap: [
      '用半弦計算，再檢查直線能否在 x 軸的另一側。',
      'Use the half-chord. Could the line also be on the other side of the x-axis?',
    ],
    change: [
      '固定圓的大小，縮短弦後，直線會靠近還是遠離圓心？',
      'If the chord is shorter, is the line nearer to O or farther away?',
    ],
    compare: [
      '弦長由 8 減至 6，垂距由 3 增至 4。兩題都有兩個位置。',
      'As AB decreases from 8 to 6, the distance increases from 3 to 4. Both have two positions.',
    ],
    adjusted: {
      title: ['直線怎樣與圓相交？', 'Where does the line meet the circle?'],
      lines: [
        ['[圓的方程為 x² + y² = 25]。', 'The [circle has equation x² + y² = 25].'],
        ['畫[水平直線 y = {k}]。', 'Draw the [horizontal line y = {k}].'],
        ['若有[兩個交點]，分別以 A、B 表示。', 'If there are [two intersections], call them A and B.'],
      ],
      tasks: [
        [
          '下列哪項正確描述直線與圓的交點或弦長？',
          'Which option correctly describes the intersection or the length AB?',
        ],
      ],
      notes: [
        [
          '先定原點 O。由方程的常數項找出半徑，再畫圓。',
          'Mark the origin O. Read the radius from the equation and draw the circle.',
        ],
        ['從原點沿 y 軸移到 {k}，再畫水平線。', 'Move to {k} on the y-axis and draw a horizontal line.'],
        ['沿直線找出所有觸及圓周的位置。', 'Follow the line and mark every point where it meets the circle.'],
      ],
      hint: [
        '由圓心量度至直線的垂距，與半徑比較。',
        'Compare the distance from the centre to the line with the radius.',
      ],
      targets: [
        [
          '看 O 到水平線的距離。直線能穿過圓內嗎？',
          'Compare the height of the line with the radius. Does the line cross the interior?',
        ],
      ],
      trap: [
        '先檢查交點數目。若有弦，兩端之間的距離才是弦長。',
        'Count the intersections first. The chord spans both halves.',
      ],
      steps: [
        [
          '從 O 向直線作垂線 OH，垂距是截距的絕對值。',
          'The distance to the line is the absolute value of its y-intercept.',
        ],
        [
          '把直線方程代入圓的方程，求交點橫坐標的平方。',
          'Substitute the height of the line in the circle equation to find x².',
        ],
        {
          secant: [
            '兩個橫坐標互為相反數，弦長是正根的兩倍。',
            'The two x-coordinates are opposites. Double the positive root to get AB.',
          ],
          touching: [
            '橫坐標只有一個可能值，所以直線是切線。',
            'There is only one x-coordinate. The line is tangent.',
          ],
          outside: [
            '實數的平方不可能是負數，所以沒有交點。',
            'A real square cannot be negative, so there are no intersections.',
          ],
        },
      ],
    },
  },
  E03: {
    title: ['從圓外引兩條切線', 'Two tangents from P'],
    link: 1,
    lines: [
      ['圓心為 O，[半徑 OA 為 {r} cm]。', 'A circle with centre O has [radius OA = {r} cm].'],
      ['P 是圓外一點，[OP = {d} cm]。', 'P lies outside the circle and [OP = {d} cm].'],
      ['[PA、PB 分別在 A、B 與圓相切]。', '[PA and PB touch the circle at A and B].'],
    ],
    notes: [
      ['以 O 為圓心畫圓，連接 O 和圓周上的 A。', 'Draw a circle about O. Join O to A on the circumference.'],
      ['在圓外標出 P，用虛線連接 OP。', 'Place P outside the circle. Join O to P with a dashed line.'],
      ['由 P 引兩條切線，在兩個切點標出直角。', 'Draw both tangents from P. Mark a right angle at each contact.'],
    ],
    tasks: [
      ['求 PA。', 'Find PA.'],
      ['求四邊形 OAPB 的面積 S。', 'Find the area S of quadrilateral OAPB.'],
    ],
    hint: ['連接 OP。把兩個直角標在切點上。', 'Join OP. Mark a right angle at each point of contact.'],
    steps: [
      [
        '過切點的半徑垂直於切線，所以兩個直角都在圓周上。',
        'Each tangent is perpendicular to the radius at the point of contact.',
      ],
      [
        '在直角三角形 OAP 中，OP 是斜邊。由畢氏定理求 PA。',
        'OP is the hypotenuse of right triangle OAP. Use Pythagoras to find PA.',
      ],
      [
        'OA = OB，且同一外點引出的切線段 PA = PB。相加兩個直角三角形的面積。',
        'OA = OB and the two tangents from P have equal lengths. Add the two right triangle areas.',
      ],
    ],
    trap: [
      'PA 垂直於 OA。四邊形包含 OP 兩側的三角形。',
      'PA is perpendicular to OA. Count the triangle on each side of OP.',
    ],
    change: [
      '固定 OP，改變半徑後，四邊形的面積一定改變嗎？',
      'If OP is fixed, must changing the radius change the area?',
    ],
    compare: [
      '兩題的直角邊長 6 和 8 交換了位置，乘積不變，面積相同。',
      'The legs of lengths 6 and 8 swap roles. Their product and the area are unchanged.',
    ],
  },
  E04: {
    title: ['以哪一邊為底？', 'Which side is the base?'],
    link: 1,
    lines: [
      ['直線 [{line1}] 與 y 軸相交於 A。', 'The line [{line1}] cuts the y-axis at A.'],
      ['直線 [{line2}] 與 y 軸相交於 B。', 'The line [{line2}] cuts the y-axis at B.'],
      ['兩條直線[相交於 P]。', 'The two lines [intersect at P].'],
    ],
    notes: [
      ['先在 y 軸上標出 A，再按斜率畫實線。', 'Mark A on the y-axis. Use the slope to draw the solid line.'],
      ['由 B 出發，按第二條直線的斜率畫虛線。', 'Start at B. Use the second slope to draw the dashed line.'],
      [
        '標出交點 P，沿 y 軸連接 A 和 B，圍成三角形。',
        'Mark P where the lines cross. Join A and B on the y-axis to close the triangle.',
      ],
    ],
    parallel: {
      title: ['平行線之間的距離', 'Distance between parallel lines'],
      lines: [
        ['直線 [{line1}] 與 y 軸相交於 A。', 'The line [{line1}] cuts the y-axis at A.'],
        ['直線 [{line2}] 與 y 軸相交於 B。', 'The line [{line2}] cuts the y-axis at B.'],
        ['從 B 向實線[作垂線 BQ]，垂足為 Q。', 'Drop [the perpendicular BQ] to the solid line, with Q on that line.'],
      ],
      notes: [
        ['先在 y 軸上標出 A，再按斜率畫實線。', 'Mark A on the y-axis. Use the slope to draw the solid line.'],
        ['由 B 出發，按第二條直線的斜率畫虛線。', 'Start at B. Use the second slope to draw the dashed line.'],
        [
          '從 B 向實線作垂線，在垂足 Q 標出直角。',
          'Draw from B to the solid line. Mark a right angle at the foot Q.',
        ],
      ],
      tasks: [
        ['求 Q 的坐標 (x, y)。', 'Find the coordinates (x, y) of Q.'],
        ['求兩條平行線之間的距離 BQ。', 'Find the distance BQ between the parallel lines.'],
      ],
      targets: [
        ['Q 同時在實線和垂線上。', 'Q lies on both the solid line and the perpendicular.'],
        ['由 B 到哪一點的線段與實線垂直？', 'From B, which segment meets the solid line at right angles?'],
      ],
      hint: [
        'B 的坐標為 (0, 5)。BQ 的斜率與實線斜率有甚麼關係？',
        'B is (0, 5). How are the slopes of BQ and the solid line related?',
      ],
      steps: [
        [
          '兩線的斜率相等，截距不同。BQ 的斜率是實線斜率的負倒數。',
          'The lines have equal slopes but different intercepts. The slope of BQ is the negative reciprocal of the solid line’s slope.',
        ],
        [
          'BQ 通過 B(0, 5)。把 y = 5 − x/m 代入實線方程，求 Q 的坐標。',
          'BQ passes through B(0, 5). Equate y = 5 − x/m with the solid line to find Q.',
        ],
        ['用兩點距離公式求 BQ。', 'Use the distance formula with B and Q.'],
      ],
      trap: [
        '兩直線的垂直距離沿 BQ 量度。AB 是截距之差。',
        'Measure perpendicular to the lines along BQ. AB is the difference of the intercepts.',
      ],
    },
    tasks: [
      ['求 P 的坐標 (x, y)。', 'Find the coordinates (x, y) of P.'],
      ['求 △PAB 的面積 S，以平方單位作答。', 'Find the area S of △PAB in square units.'],
    ],
    hint: [
      '由 P 向 y 軸作垂線。三角形的高是水平的。',
      'Draw a perpendicular from P to the y-axis. The height is horizontal.',
    ],
    steps: [
      [
        '交點的兩個 y 值相等。聯立方程，先求 x。',
        'The two y-values agree at the intersection. Equate them to find x.',
      ],
      [
        '把 x 代回其中一條方程求 y。當 x = 0 時，兩線在 y 軸上的交點為 A(0, −1)、B(0, 5)。',
        'Substitute x into either equation to find y. Setting x = 0 gives A(0, −1) and B(0, 5).',
      ],
      [
        '以 AB 為底，由 P 到 y 軸的垂距是 |x|。',
        'Use AB as the base. The perpendicular distance from P to the y-axis is |x|.',
      ],
    ],
    trap: [
      '先把坐標代入兩式檢查。底邊若是直立的，高便是水平距離。',
      'Check the coordinates in both equations. A vertical base needs a horizontal height.',
    ],
    change: [
      '保持兩個 y 截距不變。把實線轉得更陡，哪一段會縮短？',
      'Keep both y-intercepts fixed. What shortens as the solid line gets steeper?',
    ],
    compare: [
      'AB 保持 6，水平的高由 3 減至 2，所以面積由 9 減至 6。',
      'AB stays at 6. The horizontal height falls from 3 to 2, so the area falls from 9 to 6.',
    ],
  },
  E05: {
    title: ['交點在哪一側？', 'Which side contains P?'],
    link: 1,
    lines: [
      ['實線的方程是 [y = x + 1]。', 'The solid line has equation [y = x + 1].'],
      ['虛線的方程是 [{second}]。', 'The dashed line has equation [{second}].'],
      ['兩線相交於 P，且 [P 在 y 軸的左方]。', 'The lines meet at P, [to the left of the y-axis].'],
    ],
    notes: [
      ['在 y 軸的 1 處起筆，每向右一格便向上一格。', 'Start at 1 on the y-axis. Move one unit right and one up.'],
      ['先在 y 軸上標出截距，才按斜率畫虛線。', 'Mark the second y-intercept. Draw the dashed line through it.'],
      [
        '將 y 軸左方塗色。在這區域內，x 是正數還是負數？',
        'Shade the region to the left of the y-axis. What sign does x have there?',
      ],
    ],
    tasks: [['下列哪一項完整地描述 k 的取值範圍？', 'Which option gives the full range of k?']],
    hint: [
      '標出 x < 0 的區域。試比較 k 略小於、等於及略大於 1 的情況。',
      'Shade x < 0. Try slopes just below, at and just above 1.',
    ],
    steps: [
      ['令兩個 y 值相等，把含 x 的項移到同一邊。', 'Equate the two values of y and collect the x terms.'],
      [
        '若 k = 1，兩線斜率相同而截距不同，沒有交點。',
        'At k = 1 the slopes agree but the intercepts differ. There is no intersection.',
      ],
      ['要使 x < 0，分母和分子必須異號。', 'For x < 0, the numerator and denominator must have opposite signs.'],
    ],
    trap: [
      '只排除平行仍未足夠。檢查交點的 x 坐標是否小於 0。',
      'Ruling out parallel lines is only part of the test. Check the sign of x.',
    ],
    change: [
      '只改虛線的 y 截距，所需斜率的範圍會怎樣改變？',
      'Change only the dashed line’s y-intercept. How does the range of slopes change?',
    ],
    compare: [
      '兩個截距的大小次序倒轉，分子的正負也倒轉，所需的不等號方向便相反。',
      'Reversing the order of the intercepts changes the sign of the numerator and reverses the inequality.',
    ],
    adjusted: {
      lines: [
        ['實線的方程是 [y = x + 1]。', 'The solid line has equation [y = x + 1].'],
        ['虛線的方程是 [{second}]。', 'The dashed line has equation [{second}].'],
        ['以 [y 軸] 為界，研究兩線的位置關係。', 'Use the [y-axis] as a reference.'],
      ],
      notes: [
        ['在 y 軸的 1 處起筆，每向右一格便向上一格。', 'Start at 1 on the y-axis. Move one unit right and one up.'],
        ['先在 y 軸上標出截距，才按斜率畫虛線。', 'Mark the second y-intercept. Draw the dashed line through it.'],
        [
          '沿兩條線找交點，再比較交點和 y 軸的位置。',
          'Follow the two lines. If they meet, compare that point with the y-axis.',
        ],
      ],
      tasks: [['哪一項正確描述這兩條直線？', 'Which statement describes these lines?']],
      targets: [
        [
          '先比較斜率。若有交點，它在 y 軸哪一側？',
          'Compare slopes first. If the lines meet, which side of the y-axis is it on?',
        ],
      ],
      steps: [
        ['在交點，兩條直線有相同的 y 值。', 'At an intersection both expressions for y must be equal.'],
        [
          '把含 x 的項移至等號左方，常數項移至右方。',
          'Collect the x terms on the left and the constants on the right.',
        ],
        {
          position: [
            '解出 x。橫坐標為正表示在右方，為負表示在左方。',
            'Find the sign of x. A positive x lies to the right and a negative x to the left.',
          ],
          parallel: [
            '等式左方為零，右方並非零，所以無解。兩線平行。',
            'The left side is zero and the right side is non-zero. There is no solution. The lines are parallel.',
          ],
        },
      ],
      trap: ['先檢查斜率是否相等，再看橫坐標的正負。', 'Check for equal slopes before considering the sign of x.'],
      hint: [
        '比較兩個斜率，再試把兩個 y 的算式列成等式。',
        'Compare slopes and then equate the two expressions for y.',
      ],
      title: ['兩條直線的位置關係', 'How are these lines related?'],
    },
  },
  E06: {
    title: ['第二象限的頂點', 'A vertex in quadrant II'],
    link: 1,
    lines: [
      ['已知 [B(0, 0) 和 C(8, 0)]。', 'The base has endpoints [B(0, 0) and C(8, 0)].'],
      ['A(t, h) 在第二象限，且 [AB = 5]。', 'A(t, h) lies in quadrant II and [AB = 5].'],
      ['[△ABC 的面積為 {area} 平方單位]。', 'The [area of △ABC is {area} square units].'],
    ],
    notes: [
      [
        '由原點 B 向右數 8 個單位，標出 C，連成底邊 BC。',
        'Start at B, the origin. Move 8 units right to C and draw BC.',
      ],
      [
        '第二象限在 B 的左上方。標出 A，再連接 AB。',
        'Quadrant II is above and to the left of B. Place A there and draw AB.',
      ],
      ['連接 AC，塗上三角形的內部，標記已知面積。', 'Join A to C. Shade the triangle and label its given area.'],
    ],
    tasks: [['求 t。', 'Find t.']],
    hint: [
      '把 BC 向左延長，再由 A 向 x 軸作垂線。',
      'Extend BC to the left, then drop a perpendicular from A to the x-axis.',
    ],
    steps: [
      [
        '垂足 H 在底邊 BC 的延長線上。由底和面積求高 AH。',
        'H lies on the extension of BC. Use the area and base to find the height AH.',
      ],
      [
        '在直角三角形 ABH 中，AB 是斜邊，BH 是水平距離。',
        'In right triangle ABH, AB is the hypotenuse and BH is the horizontal distance.',
      ],
      [
        'H 在原點左方。距離 BH 為正數，但 A 的 x 坐標為負數。',
        'H is to the left of the origin. BH is a positive length but the x-coordinate of A is negative.',
      ],
    ],
    trap: [
      '先區分 AH 和 BH，再按 A 所在的象限決定 t 的正負。',
      'Distinguish AH from BH, then use the quadrant to decide the sign of t.',
    ],
    change: [
      '若 AB 不變而面積減少，A 的橫坐標會怎樣改變？',
      'Keep AB fixed and reduce the area. What happens to the x-coordinate of A?',
    ],
    compare: [
      '高由 4 減至 3。BH 由 3 增至 4，所以 t 由 −3 變為 −4。',
      'The height falls from 4 to 3. BH grows from 3 to 4, so t changes from −3 to −4.',
    ],
    adjusted: {
      title: ['頂點的橫坐標', 'The x-coordinate of A'],
      lines: [
        ['已知 [B(0, 0) 和 C(8, 0)]。', 'The base has endpoints [B(0, 0) and C(8, 0)].'],
        {
          negative: ['A(t, h) 在第二象限，且 [AB² = {ab2}]。', 'A(t, h) lies in quadrant II and [AB² = {ab2}].'],
          axis: [
            'A(t, h) 在y 軸的正半軸上，且 [AB² = {ab2}]。',
            'A(t, h) lies on the positive y-axis and [AB² = {ab2}].',
          ],
          positive: ['A(t, h) 在第一象限，且 [AB² = {ab2}]。', 'A(t, h) lies in quadrant I and [AB² = {ab2}].'],
        },
        ['[△ABC 的面積為 {area} 平方單位]。', 'The [area of △ABC is {area} square units].'],
      ],
      notes: [
        [
          '由原點 B 向右數 8 個單位，標出 C，連成底邊 BC。',
          'Start at B, the origin. Move 8 units right to C and draw BC.',
        ],
        {
          negative: ['在 B 左上方標出 A，連接 AB。', 'Place A above and to the left of B. Join AB.'],
          axis: ['從 B 向上畫 AB。A 在縱軸上。', 'Draw AB vertically upwards from B along the y-axis.'],
          positive: ['在 B 右上方標出 A，連接 AB。', 'Place A above and to the right of B. Join AB.'],
        },
        ['連接 AC，塗上三角形的內部，標記已知面積。', 'Join A to C. Shade the triangle and label its given area.'],
      ],
      hint: [
        '由 A 向 x 軸作垂線，按 A 的位置判斷 t 的正負。',
        'Drop a perpendicular from A to the x-axis. Use the position of A to decide the sign of t.',
      ],
      targets: [
        [
          '從 B 沿 x 軸到垂足 H。t 是這段有向距離。',
          'Move from B along the x-axis to H. The signed displacement gives t.',
        ],
      ],
      steps: [
        ['底邊 BC 長 8。由已知面積求高 AH。', 'BC is 8 units long. Use the area to find the height AH.'],
        [
          '用橫坐標和縱坐標之差寫出距離公式，求 BH²。',
          'Use the distance formula to find the square of the horizontal distance BH.',
        ],
        {
          negative: ['H 在 B 左方，所以 t 是負數。', 'H lies to the left of B, so t is negative.'],
          axis: ['垂足 H 和 B 重合，所以 t 為零。', 'H coincides with B, so t is zero.'],
          positive: ['H 在 B 右方，所以 t 是正數。', 'H lies to the right of B, so t is positive.'],
        },
      ],
    },
  },
  E07: {
    title: ['最短的折線', 'The shortest broken path'],
    link: 2,
    lines: [
      ['[B(0, 0) 和 C({b}, 0) 固定]。', '[B(0, 0) and C({b}, 0) are fixed].'],
      ['點 A(t, {h}) 在[直線 y = {h}] 上移動。', 'A(t, {h}) moves on [the line y = {h}].'],
      ['已知 [0 ≤ t ≤ {b}]。', 'The range is [0 ≤ t ≤ {b}].'],
    ],
    notes: [
      ['先在 x 軸上畫出固定的底邊 BC。', 'Draw the fixed base BC along the x-axis.'],
      [
        '從底邊往上量 {h} 個單位，畫一條水平線，標出 A。',
        'Measure {h} units up. Draw a horizontal line and place A on it.',
      ],
      ['連接 BA、AC，形成折線。移動 A 時，甚麼保持不變？', 'Join B to A and A to C. What stays fixed as A moves?'],
    ],
    path: {
      lines: [
        ['[B(0, 0) 和 C({b}, 0) 固定]。', '[B(0, 0) and C({b}, 0) are fixed].'],
        ['點 A(t, {h}) 在[直線 y = {h}] 上移動。', 'A(t, {h}) moves on [the line y = {h}].'],
        ['已知 0 ≤ t ≤ {b}，圖中 [t = {x}]。', 'Here 0 ≤ t ≤ {b} and [t = {x}] in the diagram.'],
      ],
      tasks: [
        ['求圖中 △ABC 的面積 S。', 'Find the area S of △ABC as shown.'],
        [
          '求圖中 AB + AC 的值及 A 移動時 AB + AC 的最小值。',
          'Find AB + AC here and its least possible value as A moves.',
        ],
      ],
      steps: [
        ['底邊和高不變，所以面積不變。', 'The base and height are fixed, so the area is constant.'],
        [
          '用兩點距離公式，先算出目前位置的兩段長度，再相加。',
          'Use the distance formula for AB and AC at the current position. Add their lengths.',
        ],
        [
          '把 C 對 y = {h} 作反射得 C′。由於 AC = AC′，當 A 在 BC′ 上時折線最短，此時 t = {mid}。',
          'Reflect C in y = {h} to get C′. Since AC = AC′, the shortest route is along BC′, at t = {mid}.',
        ],
      ],
    },
    tasks: [
      ['求 △ABC 的面積 S，並解釋為何它不隨 t 改變。', 'Find the area S of △ABC. Explain why it is independent of t.'],
      [
        '求使 AB + AC 最小的 t 及該最小值。須說明理由。',
        'Find t and the least value of AB + AC. Justify your answer.',
      ],
    ],
    hint: [
      '把 C 對直線 y = {h} 作反射，得 C′。連接 AC′ 和 BC′。',
      'Reflect C in y = {h} to get C′. Join AC′ and BC′.',
    ],
    steps: [
      [
        '以 BC 為底，高恆為 {h}。底和高均不變，所以面積不變。',
        'The base BC is fixed and the height is always {h}. Their product is constant.',
      ],
      [
        '把 C 對直線 y = {h} 作反射，得 C′。A 在反射軸上，故 AC = AC′，兩條折線等長。',
        'Reflect C in y = {h} to get C′. A lies on the mirror line, so AC = AC′ and the two paths have equal lengths.',
      ],
      [
        '兩點間直線最短。A 在 BC′ 上時取等號。A 為 BC′ 的中點，故 t = {mid}。',
        'A straight path is shortest. Equality holds when A lies on BC′. A is then its midpoint, so t = {mid}.',
      ],
    ],
    trap: [
      '面積只看底和高。折線長度的下限要用 BC′，並說明何時可取等號。',
      'Use base and height for the area. For the length, use BC′ and state when equality holds.',
    ],
    change: [
      '改變兩端的距離和高度後，最短路線仍經過中點嗎？',
      'If the span and height change, does the shortest path still cross halfway?',
    ],
    compare: [
      '兩題的反射軸均平分 CC′。通過 BC′ 中點時折線最短。',
      'The mirror line bisects CC′ in both cases. The shortest path crosses the midpoint of BC′.',
    ],
  },
  E08: {
    title: ['用小鏡量牆高', 'Measure a wall with a mirror'],
    link: 0,
    lines: [
      [
        '小鏡 O 在水平地面上，與直牆 AH 的牆腳 H 相距 [HO = {d} m]。',
        'A mirror O lies on level ground. Its distance from the foot H of a vertical wall AH is [HO = {d} m].',
      ],
      [
        'H、O、K 依次共線。眼睛 C 在 K 正上方，[OK = 2 m，CK = 1.5 m]。',
        'H, O and K lie in that order on the ground. A student’s eye C is directly above K. [OK = 2 m and CK = 1.5 m].',
      ],
      ['光由 A 經 O 到 C，且 [∠AOH = ∠COK]。', 'Light travels from A via O to C, with [∠AOH = ∠COK].'],
    ],
    notes: [
      [
        '畫水平地面和直牆 AH，從牆腳 H 向右量出 HO。',
        'Draw level ground and the wall AH. Measure HO from the foot of the wall.',
      ],
      [
        '從 O 再向右量 2 m，標出 K。在 K 正上方 1.5 m 標出 C。',
        'Measure 2 m beyond O to K. Place the eye C 1.5 m directly above K.',
      ],
      [
        '沿 A、O、C 畫出光路，用相同弧線標記兩個相等的角。',
        'Trace the ray from A to O to C. Mark the equal angles with matching arcs.',
      ],
    ],
    tasks: [
      ['求牆高 AH。', 'Find the height AH.'],
      ['求光路 AO + OC 的長度。', 'Find the length of the path AO + OC.'],
    ],
    hint: [
      '標出兩個直角和 O 處兩個相等的角。哪些邊互相對應？',
      'Mark the right angles and the equal angles at O. Which sides correspond?',
    ],
    steps: [
      [
        '兩個三角形各有一直角，且 ∠AOH = ∠COK，故兩者相似（等角）。',
        'Each triangle has a right angle and ∠AOH = ∠COK. The triangles are similar by AA.',
      ],
      [
        '對應邊成比例。兩個三角形的高與底之比相同。',
        'Corresponding sides are proportional. Both triangles share the same height-to-base ratio.',
      ],
      [
        '由畢氏定理，AO = √({d}² + {height}²)，OC = √(2² + 1.5²)。把兩段斜邊相加。',
        'By Pythagoras, AO = √({d}² + {height}²) and OC = √(2² + 1.5²). Add the hypotenuses.',
      ],
    ],
    trap: [
      '把垂直邊與垂直邊配對。光路由兩段斜線組成。',
      'Match vertical sides with vertical sides. The light travels along two sloping segments.',
    ],
    change: [
      '小三角形不變。把牆移遠時，保持角度相等的牆要多高？',
      'Keep the small triangle fixed. How high must a more distant wall be to keep the angles equal?',
    ],
    compare: [
      'HO 由 12 增至 16，高與底之比保持 3 比 4，牆高便由 9 增至 12。',
      'As HO grows from 12 to 16, the height-to-base ratio stays at 3 to 4. The wall height goes from 9 to 12.',
    ],
  },
  E09: {
    title: ['角度從哪裏量起？', 'Which line defines the angle?'],
    link: 2,
    lines: [
      ['光線在[水平分界面的 O 點]折射。', 'Light is refracted [at O on a horizontal surface].'],
      ['光線到達界面下方的 P 點，[垂直深度為 6 cm]。', 'The ray reaches P at [a vertical depth of 6 cm].'],
      ['折射光線 OP 與[通過 O 的法線成 {given}°]。', 'OP makes [an angle of {given}° with the normal at O].'],
    ],
    alternate: [
      ['光線在[水平分界面的 O 點]折射。', 'Light is refracted [at O on a horizontal surface].'],
      ['光線到達界面下方的 P 點，[垂直深度為 6 cm]。', 'The ray reaches P at [a vertical depth of 6 cm].'],
      ['折射光線 OP 與[水平分界面成 {given}°]。', 'OP makes [an angle of {given}° with the horizontal surface].'],
    ],
    notes: [
      ['畫水平分界面並標上 O。經 O 畫一條垂直的法線。', 'Draw the surface through O and a vertical normal at O.'],
      [
        '由 O 量度垂直深度。P 必須在下方這條水平線上。',
        'Measure straight down from O. P must lie on the lower horizontal line.',
      ],
      [
        '從題目指定的直線量角。畫光線直到深度線，標出 P。',
        'Measure from the line named in the question. Extend the ray to the depth line and mark P.',
      ],
    ],
    tasks: [['求 OP 的長度。', 'Find the length of OP.']],
    hint: [
      '由 P 向法線作垂線。以 θ 表示 OP 與法線的夾角。',
      'Drop a perpendicular from P to the normal. Let θ be the angle between OP and the normal.',
    ],
    steps: [
      [
        '法線垂直於界面。先把已知角換成 OP 與法線的夾角。',
        'The normal is perpendicular to the surface. Express the given angle relative to the normal.',
      ],
      [
        '相對於 θ，垂直深度 6 cm 是鄰邊，OP 是斜邊。',
        'Relative to θ, the 6 cm depth is the adjacent side. OP is the hypotenuse.',
      ],
      ['由餘弦比求斜邊。答案應大於 6 cm。', 'Use the cosine ratio. The hypotenuse must exceed the depth of 6 cm.'],
    ],
    trap: [
      '角度是由界面還是法線量起？斜邊應比垂直深度長。',
      'Is the angle measured from the surface or the normal? The hypotenuse exceeds the depth.',
    ],
    change: [
      '同樣是 30°，若改由另一條線量起，OP 會變長嗎？',
      'Both angles read 30°. What changes when the reference line changes?',
    ],
    compare: [
      '由法線量 30° 時 OP = 4√3 cm。由界面量 30° 時 OP = 12 cm。',
      'At 30° to the normal, OP = 4√3 cm. At 30° to the surface, OP = 12 cm.',
    ],
  },
  E10: {
    title: ['兩船相距多遠？', 'How far apart are the boats?'],
    link: 2,
    lines: [
      ['第一艘船由 O 直駛至 A，[OA = 5 km]。', 'One boat sails straight from O to A, with [OA = 5 km].'],
      ['第二艘船由 O 直駛至 B，[OB = 8 km]。', 'A second boat sails straight from O to B, with [OB = 8 km].'],
      ['兩航線的[夾角 ∠AOB 為 {angle}°]。', 'The angle between the courses is [∠AOB = {angle}°].'],
    ],
    notes: [
      [
        '從共同起點 O 向右畫第一段航程 OA，標出長度。',
        'Draw the first journey OA to the right from O and label its length.',
      ],
      ['回到 O 畫第二段航程 OB。兩艘船的起點相同。', 'Return to O for the second journey OB. Both boats start at O.'],
      [
        '以 O 為頂點，在兩條航線之間畫弧線，標出夾角。',
        'Draw an arc at O between the two courses and mark the angle.',
      ],
    ],
    tasks: [['求兩船的直線距離 AB。', 'Find the straight-line distance AB between the boats.']],
    hint: ['連接 A 和 B，找出已知夾角的對邊。', 'Join A to B. Find the side opposite the known angle.'],
    steps: [
      [
        '在 △AOB 中，已知兩邊及其夾角。對邊 AB 是所求的距離。',
        'In △AOB, two sides and their included angle are given. The distance AB is the opposite side.',
      ],
      ['使用餘弦公式。必須保留 cos ∠AOB 的正負號。', 'Apply the cosine rule, keeping the sign of cos ∠AOB.'],
      [
        '長度取正平方根。檢查結果在 3 km 和 13 km 之間。',
        'Take the positive square root. The result must lie between 3 km and 13 km.',
      ],
    ],
    trap: [
      '檢查所量的是 AB 還是另一條對角線。只有夾角為直角時才可直接套用畢氏定理。',
      'Are you measuring AB or the other diagonal? Pythagoras alone requires a right angle.',
    ],
    change: [
      '兩段航程不變，夾角由銳角變為鈍角後，兩船相距多遠？',
      'Keep both journeys fixed. What happens to the separation when the angle becomes obtuse?',
    ],
    compare: [
      '夾角由 60° 增至 120°，餘弦由 ½ 變為 −½。AB 由 7 增至 √129。',
      'Changing 60° to 120° changes cosine from ½ to −½. AB grows from 7 to √129.',
    ],
  },
  E11: {
    title: ['同一個四邊形，兩條對角線', 'Two different diagonals'],
    link: 2,
    lines: [
      ['已知 [OAPB 是平行四邊形]。', '[OAPB is a parallelogram].'],
      ['相鄰兩邊 [OA = 4 cm，OB = 6 cm]。', 'Adjacent sides have lengths [OA = 4 cm and OB = 6 cm].'],
      ['對角線 [AB = {ab} cm]。', 'The diagonal [AB = {ab} cm].'],
    ],
    notes: [
      [
        '依次標上 O、A、P、B，兩組對邊分別平行。',
        'Mark O, A, P and B in order. Draw both pairs of opposite sides parallel.',
      ],
      ['由共同頂點 O 出發，在兩條相鄰的邊標上長度。', 'Start at the common vertex O. Label the two adjacent sides.'],
      ['連接兩個終點 A 和 B，標上已知的對角線長度。', 'Join the endpoints A and B. Label the given diagonal.'],
    ],
    angle: {
      lines: [
        ['已知 [OAPB 是平行四邊形]。', '[OAPB is a parallelogram].'],
        ['相鄰兩邊 [OA = 4 cm，OB = 6 cm]。', 'Adjacent sides have lengths [OA = 4 cm and OB = 6 cm].'],
        ['已知夾角 [∠AOB = {angle}°]。', 'The included angle is [∠AOB = {angle}°].'],
      ],
      notes: [
        [
          '依次標上 O、A、P、B，兩組對邊分別平行。',
          'Mark O, A, P and B in order. Draw both pairs of opposite sides parallel.',
        ],
        [
          '由共同頂點 O 出發，在兩條相鄰的邊標上長度。',
          'Start at the common vertex O. Label the two adjacent sides.',
        ],
        ['從 OA 轉至 OB，把已知角標在 O。', 'Turn from OA to OB and label the angle at O.'],
      ],
      tasks: [
        ['求對角線 AB 的長度。', 'Find the length of diagonal AB.'],
        ['求另一條對角線長度的平方 OP²。', 'Find OP², the square of the other diagonal.'],
      ],
      targets: [
        ['連接 A 和 B。哪個已知角與 AB 相對？', 'Join A and B. Which known angle is opposite AB?'],
        ['從 O 連接至 P。所求的是這段長度的平方。', 'Join O to P. The question asks for the square of this length.'],
      ],
      steps: [
        [
          '在 △OAB 中，利用兩邊及夾角，以餘弦公式求 AB。',
          'Apply the cosine rule in triangle OAB with the sides and included angle.',
        ],
        [
          '因 AP 平行 OB，兩個內角互補。',
          'AP is parallel to OB, so the two adjacent interior angles are supplementary.',
        ],
        [
          '在 △OAP 中，AP = OB。以 ∠OAP 使用餘弦公式求 OP²。',
          'In triangle OAP, AP = OB. Use the cosine rule with angle OAP to find OP².',
        ],
      ],
    },
    tasks: [
      ['求 ∠AOB。', 'Find ∠AOB.'],
      ['求另一條對角線長度的平方 OP²。', 'Find OP², the square of the other diagonal.'],
    ],
    hint: [
      '分別標出 △OAB 和 △OAP 的夾角。兩角之和是多少？',
      'Mark the included angles in △OAB and △OAP. What is their sum?',
    ],
    steps: [
      [
        '在 △OAB 中，對已知的三邊套用餘弦公式，先求夾角的餘弦。',
        'Use the three sides in △OAB to obtain the cosine of the included angle.',
      ],
      [
        '取反餘弦求 ∠AOB。因 AP 平行於 OB，∠OAP 和 ∠AOB 互補。',
        'Take the inverse cosine. Since AP is parallel to OB, ∠OAP and ∠AOB are supplementary.',
      ],
      [
        '在 △OAP 中，AP = OB。使用夾角 ∠OAP 求 OP²，毋須開平方。',
        'In △OAP, AP = OB. Apply the cosine rule with ∠OAP for OP². Leave it squared.',
      ],
    ],
    trap: ['在 △OAP 中，夾角在 A。題目要求 OP²。', 'The included angle of △OAP is at A. The question asks for OP².'],
    change: ['把已知的對角線加長，另一條會如何改變？', 'Lengthen the given diagonal. What happens to the other one?'],
    compare: [
      '兩邊長度固定，AB² 和 OP² 的和為 2(4² + 6²) = 104。',
      'With the sides fixed, AB² + OP² = 2(4² + 6²) = 104.',
    ],
  },
  E12: {
    title: ['有多少條割線？', 'How many secants?'],
    link: 2,
    lines: [
      ['[圓的方程為 x² + y² = {r2}]。', 'The [circle has equation x² + y² = {r2}].'],
      ['直線的方程為 [y = ¾x + k]。', 'The line has equation [y = ¾x + k].'],
      ['直線與圓有[兩個相異的交點]。', 'There are [two distinct intersections] with the circle.'],
    ],
    notes: [
      [
        '以原點為圓心，從方程找出半徑後再畫圓。',
        'Mark the origin. Use the equation to find the radius and draw the circle.',
      ],
      ['由 y 截距 k 起，每向右 4 個單位就向上 3 個單位。', 'Start at the intercept k. Go 4 units right and 3 up.'],
      ['在直線穿過圓周的兩處分別標上 A 和 B。', 'Label A and B where the line crosses the circumference.'],
    ],
    range: {
      lines: [
        ['[圓的方程為 x² + y² = {r2}]。', 'The [circle has equation x² + y² = {r2}].'],
        ['直線的方程為 [y = ¾x + k]。', 'The line has equation [y = ¾x + k].'],
        [
          '只考慮整數 [k ≥ {bottom}]，圖中畫出 k = {bottom} 的直線。',
          'Consider only integers [k ≥ {bottom}]. The diagram shows k = {bottom}.',
        ],
      ],
      tasks: [
        [
          '有多少個這樣的 k 使直線與圓有兩個相異的交點？',
          'How many such values of k give two distinct intersections?',
        ],
      ],
      notes: [
        [
          '以原點為圓心，從方程找出半徑後再畫圓。',
          'Mark the origin. Use the equation to find the radius and draw the circle.',
        ],
        ['由 y 截距 k 起，每向右 4 個單位就向上 3 個單位。', 'Start at the intercept k. Go 4 units right and 3 up.'],
        [
          '此線代表下限。保持斜率不變，向上平移直線。',
          'This line marks the lower bound. Translate it upwards without changing its slope.',
        ],
      ],
      steps: [
        [
          '將直線方程代入圓的方程，乘以 16 並整理。',
          'Substitute the line equation in the circle equation and multiply by 16.',
        ],
        ['相異交點對應兩個相異實根，故判別式大於零。', 'Two distinct real roots require a positive discriminant.'],
        [
          '只計算在兩個相切位置之間而又不小於 {bottom} 的整數。',
          'Count integers strictly between the two tangent positions and at least {bottom}.',
        ],
      ],
      targets: [
        [
          '綠點是起始的 y 截距。哪些較高或相同的整數截距能形成割線？',
          'The green point is the starting intercept. Which integers at or above it give secants?',
        ],
      ],
      trap: [
        '先排除兩個相切位置，再檢查截距有否低於下限。',
        'Exclude both tangencies and check the lower bound on the intercept.',
      ],
    },
    tasks: [['若 k 為整數，則 k 有多少個可能值？', 'How many integer values of k are possible?']],
    hint: [
      '移動直線，找出上、下兩個相切的位置。把它們當作邊界。',
      'Move the line to find both tangent positions. Use them as the boundaries.',
    ],
    steps: [
      [
        '把 y = ¾x + k 代入圓方程，兩邊同乘 16 並整理。',
        'Substitute y = ¾x + k into the circle equation, multiply through by 16 and collect terms.',
      ],
      [
        '兩個相異交點對應兩個相異實根，所以判別式必須大於零。',
        'Two distinct intersections give two distinct real roots, so the discriminant must be positive.',
      ],
      [
        '兩個相切位置都要排除。數出中間的整數，記得包括 0。',
        'Exclude both tangencies. Count the integers between them, including zero.',
      ],
    ],
    trap: [
      'k 是截距。相切時兩個交點會合而為一，另要檢查有否計入 0。',
      'The intercept is k. At tangency the two points merge. Remember to count zero.',
    ],
    change: ['半徑加倍，符合條件的整數個數也會加倍嗎？', 'Does doubling the radius double the count of integers?'],
    compare: [
      '範圍由 −5 < k < 5 變為 −10 < k < 10。整數個數由 9 變為 19。',
      'The range grows from −5 < k < 5 to −10 < k < 10. The count grows from 9 to 19.',
    ],
  },
}

// Only authored interface instructions. The guide stores no form values.
export const dd365Tutorial = {
  "zh-HK": {
    "name": "操作教學",
    "next": "下一步",
    "prev": "上一步",
    "locate": "定位",
    "locateLabel": "移至提示所指的位置",
    "finish": "完成",
    "exit": "退出操作教學",
    "fold": "收起操作教學",
    "resume": "繼續教學",
    "unavailable": [
      "回到操作畫面",
      "如果已轉到其他工具，可先返回作品，或按「下一步」繼續。"
    ],
    "tips": {
      "pick": [
        "由一條題目開始",
        "按題號可換題。第一次試用，保留這題，看看圖中有哪些已知條件。"
      ],
      "read": [
        "把文字對應到圖上",
        "選一個已知數值，在圖上找出相應部分。要逐句跟着看，可使用題目上方的讀題按鈕。"
      ],
      "measure": [
        "試改一個數值",
        "移動滑桿，找出題目和圖中一起改變的部分。按「還原題目」可回到原來的數值。"
      ],
      "derive": [
        "跟着圖看推算",
        "看看這一步標出的條件，對照圖中的位置，再跟着算一次。"
      ],
      "look": [
        "對照圖形",
        "對照題目，找出已知條件和要求的量分別在哪裏。"
      ],
      "answer": [
        "自己試答",
        "點選一個答案，或把計算結果填入各欄。先對照單位和題目要求的精確度。"
      ],
      "listen": [
        "逐句看圖",
        "按「下一句」讀完每句，再按「開始作答」。也可以選「看全題」直接作答。"
      ],
      "steps": [
        "找出這一步的原因",
        "讀一讀這段解說，試在圖上找出相應的線或角。"
      ],
      "check": [
        "核對自己的答案",
        "按「核對答案」，根據回應再試一次。答對後，先留在這題看圖解。"
      ],
      "whole": [
        "先看完整題目",
        "按「看全題」顯示作答區。選答案或輸入數值後，按「核對答案」。"
      ],
      "solve": [
        "逐步推算",
        "按圖解下方的「下一步」，逐一比較圖中的標記和算式。完成後才繼續操作教學。"
      ],
      "explain": [
        "對照解題步驟",
        "按這裏逐步看解法。每一步都可以停下來，對照圖形和推算過程。"
      ],
      "pair": [
        "再試一個版本",
        "按這裏切換同一組的另一題，先找出改變的條件，再用剛才的方法解題。"
      ],
      "practice": [
        "保留自己的練習",
        "打開「我的練習」，可以儲存練習或重新開啟之前的檔案。"
      ],
      "save": [
        "保留練習",
        "在「檔案」選「儲存進度」，並確認已取得練習檔。在自己的裝置上，也可以選「在這部裝置保留」，下次自動繼續。"
      ],
      "topics": [
        "選擇一個主題",
        "選擇想探索的圖形，或使用目前的題目。先看看題目給了哪些條件。"
      ],
      "change": [
        "慢慢移動滑桿",
        "移動滑桿，看看上方的數值。按兩端的「−」和「＋」可以小幅調整。"
      ],
      "follow": [
        "留意圖形的變化",
        "回看剛才調整的圖形。再移一次滑桿，找出哪部分跟着變、哪部分保持不變。"
      ],
      "predict": [
        "先選一個答案",
        "讀題後，在幾個選項中選一個。選好後，這裏會顯示對照說明。"
      ],
      "result": [
        "對照預測與結果",
        "看看這段說明能否解釋剛才的變化。想再估一次，可按「再次預測」。"
      ],
      "examine": [
        "逐步看圖",
        "按「逐步看圖」看看每一條輔助線或標記的作用。關閉後可以繼續操作教學。"
      ],
      "see": [
        "打開解法",
        "按「看解法」顯示說明，再按「逐步看圖」看每一步。"
      ],
      "overlay": [
        "疊起來比較",
        "按「疊圖實驗」，比較不同數值下的圖形。關閉實驗後可繼續下一步。"
      ],
      "series": [
        "並排看三題",
        "打開「三題對照」，比較三個例子的差異。需要保留時，可以分開匯出題目和解答。"
      ],
      "dse": [
        "試一題看圖解題",
        "按這裏轉到看圖解題。教學會跟着新畫面帶你讀題。"
      ],
      "new": [
        "選擇插圖",
        "可以沿用這幅圖，或按這裏新增另一種圖形。"
      ],
      "book": [
        "打開插圖冊",
        "打開插圖冊，選擇想繼續編輯的圖。"
      ],
      "handle": [
        "拖動控制點",
        "在「題目」圖上拖動有色控制點，看看圖形與數值怎樣改變。"
      ],
      "numeric": [
        "輸入準確數值",
        "點選一個數值欄，輸入所需數值，再看看圖上的標示。"
      ],
      "mobile": [
        "對照題目和解答",
        "在「題目」「講解」「解答」之間切換，看看同一幅圖在不同階段顯示甚麼。"
      ],
      "solution": [
        "逐步顯示解法",
        "用「逐步講解」看過程，再切換到「解答」看完整結果。"
      ],
      "file": [
        "保留插圖冊",
        "按「檔案」儲存可再編輯的插圖冊。如只需要圖片，可選匯出。"
      ],
      "model": [
        "返回探究模型",
        "按「探索此圖」，試用這幅圖作預測。"
      ],
      "lineRead": [
        "把每句對應到圖上",
        "點選句子或它的編號，找出圖中剛加入的部分。留意已知的長度或角度。"
      ],
      "modelMenu": [
        "返回探究模型",
        "按左上角的作品名稱打開「學科操作」，再選「探索此圖」，試用自己的圖形作預測。"
      ],
      "lastLine": [
        "開始作答",
        "已讀完最後一句。按「開始作答」顯示完整題目和作答區。"
      ],
      "checked": [
        "看看答題回應",
        "已答對。先按教學的「下一步」找出圖解按鈕，暫時保留這一題。"
      ],
      "startAnswer": [
        "先打開作答區",
        "按「看全題」回到作答區，再按「逐步圖解」了解每一步的理由。"
      ]
    }
  },
  "en": {
    "name": "Tutorial",
    "next": "Next",
    "prev": "Back",
    "locate": "Locate",
    "locateLabel": "Go to the highlighted control",
    "finish": "Finish",
    "exit": "Exit tutorial",
    "fold": "Collapse tutorial",
    "resume": "Resume",
    "unavailable": [
      "Return to the activity",
      "Go back to the activity to see this control, or choose Next to continue."
    ],
    "tips": {
      "pick": [
        "Start with one question",
        "Select the question number to switch problems. For now, keep this one and find the given information on the diagram."
      ],
      "read": [
        "Match words to the diagram",
        "Find one given value on the diagram. Use the reading control above the question to follow the construction line by line."
      ],
      "measure": [
        "Change a value",
        "Move the slider. What changes in the figure and the question? Use the reset arrow to restore the question."
      ],
      "derive": [
        "Follow the calculation",
        "Find the highlighted conditions on the diagram and try the calculation for this step."
      ],
      "look": [
        "Read the diagram",
        "Identify the given information and the quantity to find."
      ],
      "answer": [
        "Try an answer",
        "Choose an option or enter your figures. Check the units and the requested precision first."
      ],
      "listen": [
        "Read one line at a time",
        "Read each line with the right arrow, then start answering. You can also go straight to the whole question."
      ],
      "steps": [
        "Understand the step",
        "Read the explanation and find the corresponding feature on the diagram."
      ],
      "check": [
        "Check your answer",
        "Check your answer and use the feedback to try again. Once correct, stay on this question to explore the solution."
      ],
      "whole": [
        "View the complete question",
        "View the whole question. Select or enter your answer, then check it."
      ],
      "solve": [
        "Work through the diagram",
        "Use Next below the solution to compare the markings and calculations. Continue the guide after the final step."
      ],
      "explain": [
        "Compare the solution",
        "Open the worked solution. Pause at each step to compare the drawing with the calculation."
      ],
      "pair": [
        "Try a variation",
        "Switch to the other question in the pair. Identify the changed condition and try the same method."
      ],
      "practice": [
        "Keep your practice",
        "Use My practice to save your practice or reopen an earlier file."
      ],
      "save": [
        "Keep your practice",
        "Choose Save progress in Files and check that the file arrived. On your own device you can also choose Keep on this device."
      ],
      "topics": [
        "Choose a topic",
        "Pick a figure or stay with this one. What information does the question give you?"
      ],
      "change": [
        "Move the slider",
        "Slide to change the value shown above. Use minus and plus at the ends for small adjustments."
      ],
      "follow": [
        "Watch the diagram",
        "Look at the diagram you adjusted. Move the slider again and identify what changes and what stays fixed."
      ],
      "predict": [
        "Make a prediction",
        "Read the question and choose an answer. An explanation will appear in this space."
      ],
      "result": [
        "Check the explanation",
        "Compare the explanation with what changed. Use the prediction button to try again."
      ],
      "examine": [
        "Follow the diagram",
        "Open the step-by-step view to see what the lines and marks mean. Close it to continue the tutorial."
      ],
      "see": [
        "Reveal the solution",
        "Reveal the solution and then open the step-by-step view."
      ],
      "overlay": [
        "Overlay the diagrams",
        "Open the overlay experiment to compare shapes at different values. Close it to continue."
      ],
      "series": [
        "Compare three examples",
        "Open the set of three to see how the examples differ. You can export problems and solutions separately."
      ],
      "dse": [
        "Try an exam problem",
        "Open a diagram problem here. The tutorial follows you to the new view."
      ],
      "new": [
        "Choose a diagram",
        "Work with this diagram or select a type here to add another one."
      ],
      "book": [
        "Open your book",
        "Open the diagram book to choose a drawing to edit."
      ],
      "handle": [
        "Drag a handle",
        "In the question view, drag a coloured handle. Watch how the figure and its values change."
      ],
      "numeric": [
        "Enter an exact value",
        "Select a number field, enter a value and check the labels on the diagram."
      ],
      "mobile": [
        "Switch views",
        "Switch between question, explanation and answer to compare the same drawing at different stages."
      ],
      "solution": [
        "Review the solution",
        "Follow the explanation in stages, then switch to the answer to see the complete result."
      ],
      "file": [
        "Keep your diagrams",
        "Open Files to save an editable book or use the export option for an image."
      ],
      "model": [
        "Explore your drawing",
        "Choose the highlighted control to make a prediction with your drawing."
      ],
      "lineRead": [
        "Match each line to the diagram",
        "Select a sentence or its number. What was added to the diagram? Look for the given lengths or angles."
      ],
      "modelMenu": [
        "Explore your drawing",
        "Open the app title at the top left and choose the action to explore this drawing. Make a prediction with your diagram."
      ],
      "lastLine": [
        "Start answering",
        "You have reached the final sentence. Choose the highlighted button to open the whole question and answer area."
      ],
      "checked": [
        "Review your answer",
        "That is correct. Choose Next in the guide to find the solution for this question."
      ],
      "startAnswer": [
        "Open the answer area",
        "View the full question, then open the illustrated solution to explore the reasoning."
      ]
    }
  }
} as const

export const keepPanel = {
  title: { 'zh-HK': '保留作品', en: 'Keep work' },
  cancel: { 'zh-HK': '取消', en: 'Cancel' },
  restored: { 'zh-HK': '已取回上次保留的作品。', en: 'Restored your work from last time.' },
  scope: { 'zh-HK': "一併保留插圖冊和練習答案。", en: "Keeps the diagram book and practice answers together." },
}
