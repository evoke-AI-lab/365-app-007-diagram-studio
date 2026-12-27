// Captions describe the present configuration so they also make sense
// when stepping in reverse. The keys identify the same parts in both views.
const states = {
  E20: [
    [
      'ABFE BCGF',
      '找出繩子經過的兩個面。紫線由 A 經 P 到 G。',
      'Find the two walls. The purple string goes from A through P to G.',
    ],
    [
      'BF',
      '沿 BF 轉動面 ②。兩面共用這條稜，P 仍在 BF 上。',
      'Face ② turns about BF. P stays on this shared edge.',
    ],
    [
      'BCGF',
      '跟着 G 轉動。P 沒有移動，PG 的長度也沒有改變。',
      'Follow G as the wall turns. P stays on BF and PG keeps its length.',
    ],
    [
      'APG',
      '兩面攤平了。沿 BF 拖動 P，怎樣才能令繩子最短？',
      'The walls lie flat. Drag P along BF. Where is the string shortest?',
    ],
  ],
  E13: [
    [
      'ABFE',
      '固定面 ①。AG 穿過箱內，並不是箱面上的稜。',
      'Hold face ① still. AG runs through the box, so it is not a surface edge.',
    ],
    [
      'AB EF',
      '上、下兩面分別沿 EF 和 AB 轉動。找出兩個 D。',
      'The top turns on EF and the base turns on AB. Find the two copies of D.',
    ],
    [
      'AE ADHE',
      '左面沿 AE 展開。兩個標記為 AD 的邊原本是同一條稜。',
      'The left face turns on AE. Both copies of AD came from one edge.',
    ],
    [
      'BF BCGF',
      '右面沿 BF 展開，帶着仍連在 CG 上的背面一起轉動。',
      'The right face turns on BF, carrying the back with it along CG.',
    ],
    [
      'CG CDHG',
      '背面沿 CG 攤平。找出三對形狀和大小相同的面。',
      'The back opens on CG. Can you pair up all six faces by shape and size?',
    ],
  ],
  E14: [
    [
      'ABCD',
      '固定正方形底面。四個三角形的頂點都是 V。',
      'The square stays fixed. All four triangles meet at V.',
    ],
    [
      'AB VAB',
      '三角形 VAB 沿 AB 轉動。VM 隨面轉動，長度不變。',
      'VAB turns about AB. VM moves with this face and keeps its length.',
    ],
    [
      'BC VBC',
      '沿 BC 展開第二個三角形。兩條 VB 原來重合。',
      'VBC opens along BC. The two edges labelled VB were together.',
    ],
    [
      'CD VCD',
      '沿 CD 展開第三個三角形。哪些邊會在摺起時重合？',
      'VCD turns on CD. Which two edges will meet when you fold it back?',
    ],
    [
      'AD VAD',
      '四個三角形已攤開。摺回時，四個 V 會合成一個頂點。',
      'Four triangles surround the square. The four copies of V meet at one tip.',
    ],
  ],
  E15: [
    [
      'sector',
      '找出圓錐斜邊 VB。沿着這條線剪開曲面。',
      'Find VB on the cone. This sloping line is where the surface is cut.',
    ],
    [
      'VB',
      '沿 VB 剪開。留意底圓的周界和曲面的下緣。',
      'Cut along VB. Match the circle’s rim to the lower edge of the curved surface.',
    ],
    [
      'VB',
      '兩個 B 分開了。兩條直邊都來自 VB，長度相等。',
      'The two copies of B separate. Both straight sides came from VB.',
    ],
    [
      'rim',
      '彎曲的底邊正在攤開。它的長度一直等於底圓的周界。',
      'Follow the rim as it opens. Its length stays equal to the base circumference.',
    ],
    [
      'sector',
      '以 V 為圓心，VB 是半徑。找出扇形的圓心角 α。',
      'V is the centre and VB is the radius. Trace the sector angle α from one VB to the other.',
    ],
  ],
  E16: [
    [
      'AB',
      'AB 是底面的弦。S、T 標示筒身背面的剪口。',
      'AB is a chord of the base. S and T mark the cut on the back of the cylinder.',
    ],
    [
      'base lid',
      '把兩個圓形底面翻開。弦 AB 留在下方的圓上。',
      'Swing out the two circles. Chord AB stays on the lower disc.',
    ],
    [
      'ST',
      '沿 ST 剪開筒身。兩條 ST 的長度都等於圓柱的高。',
      'Open the cut along ST. Both copies of ST have the height of the cylinder.',
    ],
    [
      'A↑ B↑',
      '從 A 和 B 向上的兩條線仍然平行，並且等長。',
      'The vertical lines through A and B stay parallel and equal in length.',
    ],
    [
      'rim',
      '長方形的闊等於底圓的周界。截面的闊則是弦 AB 的長度。',
      'The wall is as wide as the circumference. The section is only as wide as chord AB.',
    ],
  ],
  E17: [
    [
      'BCFE',
      '固定長方形 ①。先找出兩個全等的三角形。',
      'Hold rectangle ① still. Find the two matching triangular ends.',
    ],
    [
      'BC ABC',
      '三角形 ABC 沿 BC 翻開。留意 A 跟着三角形移動。',
      'ABC swings out on BC. Watch A move with the triangular end.',
    ],
    [
      'EF DEF',
      '另一個三角形沿 EF 翻開。EF 和 BC 等長。',
      'The other end opens along EF. EF has the same length as BC.',
    ],
    [
      'BE ABED',
      '面 ④ 沿 BE 攤開。它的闊等於三角形的短邊 AB。',
      'Face ④ turns on BE. Its width is the short side AB of the triangle.',
    ],
    [
      'CF ACFD',
      '面 ⑤ 沿 CF 攤平。找出兩條 AC，摺回時它們會重合。',
      'Face ⑤ opens along CF. Find the two copies of AC that meet when folded.',
    ],
  ],
  E19: [
    [
      'band',
      '看圓台的兩個圓。Q 在小圓上，B 在大圓上。',
      'Look at the two circles. Q is on the small rim and B on the large one.',
    ],
    [
      'BQ',
      '沿斜邊 BQ 剪開。留意大圓和小圓的周界。',
      'Cut the frustum along BQ. Watch the two circular rims separate from the wall.',
    ],
    ['lip', '上方小圓的周界變成較短的內弧。', 'The small upper rim opens into the shorter, inner arc.'],
    ['rim', '下方大圓的周界變成較長的外弧。', 'The larger lower rim opens into the longer, outer arc.'],
    [
      'BQ',
      '兩條 BQ 等長，連接內弧和外弧。摺回時哪兩點會重合？',
      'The two copies of BQ join the arcs. Which points come together when you fold back?',
    ],
  ],
}
export function foldStep(q, index) {
  const [active, zh, en] = states[q.code][index]
  return { primary: active.split(' '), line: q.lang === 'en' ? en : zh }
}
const prompts = {
  E13: [
    '選「展開立體」後點按 AD。請學生指出哪兩條邊會重合，並解釋為何 AG 不在展開圖上。',
    'Choose Unfold and select AD. Which edges will meet? Why is the space diagonal AG missing from the net?',
  ],
  E14: [
    '選「展開立體」，收起展開圖。請學生預測攤平後有多少個 V，再逐步核對。',
    'Choose Unfold and hide Net. How many copies of V will there be? Open one triangle at a time to check.',
  ],
  E15: [
    '選「展開立體」，點按 VB。扇形的兩條半徑從哪裏來？切換原題和變式，哪條弧的長度不變？',
    'Choose Unfold and select VB. Where do the two radii come from? Switch versions. Which arc keeps its length?',
  ],
  E16: [
    '選「展開立體」，點按 AB，再點按圓周。哪一段是截面的闊？哪一段是攤平後筒身的闊？',
    'Choose Unfold. Select AB, then the rim. Which length gives the width of the section? Which gives the width of the unrolled wall?',
  ],
  E17: [
    '選「展開立體」，把試卷圖也打開。在試卷圖點按 AC。請學生找出與它重合的兩條邊，再摺回核對。',
    'Choose Unfold and switch on Exam. Tap AC on the paper drawing. Find both copies on the net, then fold back to check.',
  ],
  E19: [
    '選「展開立體」，點按上方小圓的圓周。在展開圖上，哪一條弧會圍成這個圓？',
    'Choose Unfold and select the small upper rim. Which arc will close to form that circle?',
  ],
  E20: [
    '選「展開立體」，攤平兩面。讓學生先拖動 P 找出最短路徑，再按「拉直繩子」。摺回後，AP 或 PG 有變長嗎？',
    'Choose Unfold and open both walls flat. Let students drag P before choosing Straighten. When you fold back, does either AP or PG get longer?',
  ],
}
export function foldPrompt(q) {
  return prompts[q.code]?.[q.lang === 'en' ? 1 : 0] || ''
}
const copy = {
  start: ['展開立體', 'Unfold'],
  back: ['摺回', 'Fold back'],
  next: ['展開', 'Unfold'],
  end: ['返回題圖', 'Back to diagram'],
  enlarge: ['放大展開圖', 'Expand view'],
  shrink: ['還原大小', 'Restore size'],
  live: ['立體模型', 'Model'],
  net: ['展開圖', 'Net'],
  side: ['並看展開圖', 'Show net alongside'],
  paper: ['試卷圖', 'Exam drawing'],
  compactPaper: ['試卷圖', 'Exam'],
  shortPick: ['配對', 'Parts'],
  step: ['步驟', 'Step'],
  run: ['連續展開', 'Play unfolding'],
  reverse: ['連續摺回', 'Play folding'],
  pause: ['暫停', 'Pause'],
  position: ['展開進度', 'Fold position'],
  playback: ['逐步展開或摺回', 'Unfold or fold back in steps'],
  rotate: ['拖動轉向', 'Drag to rotate'],
  home: ['重設視角', 'Reset camera'],
  parts: ['點選面或邊', 'Match a part'],
  faces: ['面', 'Faces'],
  edges: ['稜和線', 'Edges and lines'],
  face: ['面', 'Face'],
  edge: ['線', 'Line'],
  clear: ['取消配對', 'Clear selection'],
  match: ['點選面或邊，在各圖找出同一部分。', 'Select a face or line to find it in each view.'],
  caps: ['底面', 'Base'],
  twoCaps: ['兩個底面', 'Both bases'],
  snap: ['拉直繩子', 'Straighten'],
  reset: ['還原 P', 'Reset P'],
  moveP: ['拖動 P', 'Move P'],
  joined: [
    'P 在直線 AG 上。摺回兩面，繩子的長度會改變嗎？',
    'P lies on the straight line AG. Fold the walls back. Does the string get longer?',
  ],
  linked: [
    '跟着這個面的號碼，看看摺回時它與哪些面相鄰。',
    'Watch this numbered face. Which faces touch it when you fold back?',
  ],
  copies: ['展開圖上的兩條線摺回後會重合。', 'These two copies meet when the net is folded.'],
  hinge: ['轉動時，兩個面沿着這條稜相連。', 'The two faces stay joined along this hinge.'],
  trace: ['找出同一條線，看看它的兩端怎樣移動。', 'Follow the same line and watch where the endpoints go.'],
  thread: ['沿 BF 拖動 P，觀察 AP 和 PG。', 'Drag P along BF and watch AP and PG.'],
  smooth: [
    '把圓周和展開後的邊對一對。它們的長度相等。',
    'Match this circular rim to its unrolled edge. Their lengths are equal.',
  ],
  rim: ['下圓周', 'Lower rim'],
  lip: ['上圓周', 'Upper rim'],
  base: ['底圓', 'Base disc'],
  lid: ['上底圓', 'Top disc'],
  sector: ['圓錐曲面', 'Cone surface'],
  wrap: ['圓柱曲面', 'Cylinder wall'],
  band: ['圓台曲面', 'Frustum wall'],
  'A↑': ['通過 A 的直邊', 'Vertical through A'],
  'B↑': ['通過 B 的直邊', 'Vertical through B'],
  APG: ['繩子 APG', 'String APG'],
  open: ['立體', 'Solid'],
  closed: ['攤平', 'Flat'],
  full: ['展開及摺回', 'Fold & unfold'],
}
const locales = {}
export function foldWords(lang) {
  return (locales[lang] ??= Object.fromEntries(
    Object.entries(copy).map(([key, pair]) => [key, pair[lang === 'en' ? 1 : 0]]),
  ))
}
