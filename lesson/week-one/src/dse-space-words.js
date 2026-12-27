// Each sentence introduces one geometric condition, in the same order in
// both languages. A student can return to a condition from any drawing.
const base = [
  [
    '長方體的底面 ABCD 是長方形，[AB = 8 cm，BC = 6 cm]。',
    'A cuboid has a rectangular base ABCD with [AB = 8 cm and BC = 6 cm].',
  ],
  ['G 在 C 的正上方，[CG = {z} cm]。', 'G is vertically above C and [CG = {z} cm].'],
]
const baseNotes = [
  ['先畫底面。沿 AB 和 BC 標出兩條鄰邊的長度。', 'Sketch the base and label the adjacent edges AB and BC.'],
  [
    '從 C 向上畫 CG，補上其餘的稜。虛線表示被遮擋的稜。',
    'Draw CG upwards. Complete the box using dashed lines for hidden edges.',
  ],
]
export const spaceTexts = {
  E13: {
    title: ['長方體的體對角線', 'A diagonal through a cuboid'],
    lines: [
      ...base,
      ['連接 AG，設 [AG 與底面的夾角為 θ]。', 'Join AG. Let [θ be the angle between AG and the base].'],
    ],
    notes: [
      ...baseNotes,
      [
        '從 A 穿過長方體連到 G。G 在底面上的射影是哪一點？',
        'Join A to G through the box. Where does G project onto the base?',
      ],
    ],
    tasks: [
      ['求 AG 的長度。', 'Find the length of AG.'],
      ['求 θ。', 'Find θ.'],
    ],
    targets: [
      ['沿 AG 追蹤，這條線穿過長方體的內部。', 'Trace AG through the interior of the cuboid.'],
      [
        '在 A 找出 AG 和它在底面上的射影之間的角。',
        'At A, locate the angle between AG and its projection on the base.',
      ],
    ],
    steps: [
      ['先在底面直角三角形 ABC 中求對角線 AC。', 'Find the base diagonal AC in right triangle ABC.'],
      [
        'CG 垂直於底面，所以 △ACG 在 C 處有直角。',
        'CG is perpendicular to the base. Triangle ACG is right-angled at C.',
      ],
      [
        'AG 在底面上的射影是 AC，故所求的角是 ∠CAG。',
        'AG projects onto AC. Use the opposite side CG and adjacent side AC at A.',
      ],
    ],
    hint: ['把 G 投影到底面，再連接 A 和 C。', 'Project G onto the base and join AC.'],
    trap: ['在 △ACG 中，水平的一邊是底面對角線 AC。', 'Check which base diagonal belongs to triangle ACG.'],
    change: [
      '底面不變，把 G 升高，AG 和 θ 各有甚麼變化？',
      'Raise G with the base fixed. What happens to AG and θ?',
    ],
    compare: [
      'AC 固定為 10 cm。CG 愈長，AG 愈長，θ 也愈大。',
      'AC stays at 10 cm. Increasing CG makes AG longer and θ larger.',
    ],
  },
  E14: {
    title: ['兩個平面的夾角', 'The angle between two faces'],
    lines: [
      [
        '角錐的[正方形底面 ABCD 的邊長為 12 cm]，中心為 O。',
        'A pyramid has [a square base ABCD of side 12 cm] with centre O.',
      ],
      ['頂點 V 在 O 的正上方，[VO = {z} cm]。', 'Vertex V is vertically above O and [VO = {z} cm].'],
      ['M 是 [AB 的中點]。', 'M is [the midpoint of AB].'],
    ],
    notes: [
      ['畫正方形，兩條對角線相交於 O。', 'Draw a square. Its diagonals meet at O.'],
      ['由 O 向上畫垂線至 V，再連接 V 與四個頂點。', 'Erect VO at O and join V to the four corners.'],
      ['把 AB 平分，標上 M。哪兩個平面在 AB 相交？', 'Halve AB at M. Which two planes meet along AB?'],
    ],
    tasks: [['側面 VAB 與底面 ABCD 的夾角是多少？', 'What is the angle between face VAB and base ABCD?']],
    targets: [
      ['從 M 在兩個面上各畫一條垂直於 AB 的線。', 'From M, trace one perpendicular to AB in each face.'],
    ],
    steps: [
      [
        'O 是正方形中心，故 O 到 AB 的距離是邊長的一半。',
        'O is the centre, so its distance from AB is half a side.',
      ],
      [
        '△VAB 是等腰三角形。VM 和 OM 均垂直於交線 AB。',
        'Triangle VAB is isosceles. Both VM and OM meet the common edge AB at right angles.',
      ],
      [
        '所求的是 ∠VMO。在直角三角形 VOM 中取正切。',
        'The required angle is at M. Use the tangent ratio in right triangle VOM.',
      ],
    ],
    hint: [
      '連接 OM 和 VM，沿 AB 的方向望向截面 VOM。',
      'Join OM and VM, then look along AB at the section VOM.',
    ],
    trap: [
      '兩條用來量角的線都必須垂直於 AB。',
      'Both lines used to measure the angle must be perpendicular to AB.',
    ],
    change: [
      '正方形不變，降低頂點會怎樣影響側面的傾斜程度？',
      'How does lowering V affect the slope of the face?',
    ],
    compare: [
      'OM 固定。降低 V 會減小 VO 與 OM 的比，因此面與面的夾角減小。',
      'OM is fixed. Lowering V reduces VO / OM, so the angle between the faces decreases.',
    ],
  },
  E15: {
    title: ['圓錐展開後的扇形', 'Unrolling a cone'],
    lines: [
      [
        '直圓錐的底圓以 O 為圓心，[半徑 OB = 6 cm]。',
        'The base of a right circular cone has centre O and [radius OB = 6 cm].',
      ],
      ['頂點為 V，[高 VO = {z} cm]。', 'The vertex is V and [the height VO is {z} cm].'],
      [
        '沿 VB 剪開曲面，展成[圓心角為 α 的扇形]。',
        'The curved surface is cut along VB and opened into [a sector of angle α].',
      ],
    ],
    notes: [
      [
        '畫底圓和半徑 OB。立體圖中，底圓看來像橢圓。',
        'Draw the base circle and OB. The circle looks elliptical in the model.',
      ],
      [
        '由 O 畫垂線至 V，找出直角三角形 VOB。',
        'Draw VO perpendicular to the base. Locate right triangle VOB.',
      ],
      [
        '沿 VB 剪開。展開後，兩條直邊都來自同一條 VB。',
        'Cut along VB. Both straight edges of the sector come from this seam.',
      ],
    ],
    tasks: [
      ['求斜高 VB。', 'Find the slant height VB.'],
      ['求扇形的圓心角 α。', 'Find the angle α of the sector.'],
    ],
    targets: [
      [
        '由 V 沿曲面直達 B。這條線展開後成為扇形半徑。',
        'Follow VB down the surface. This becomes a radius of the sector.',
      ],
      [
        '沿扇形的弧從一端走到另一端，找出弧所對的角。',
        'Follow the entire arc. Identify the angle it subtends at V.',
      ],
    ],
    steps: [
      [
        '在 △VOB 中，斜高是斜邊。展開曲面仍保持這個長度。',
        'VB is the hypotenuse of triangle VOB. Unrolling preserves its length.',
      ],
      ['扇形的弧長等於底圓的周界。', 'The arc length of the sector equals the circumference of the base.'],
      [
        '用弧長佔整個圓周的比例求圓心角，保留 VB 的準確值。',
        'Use the fraction of a full circumference, keeping VB unrounded.',
      ],
    ],
    hint: [
      '扇形的半徑是 VB。弧長來自哪一個圓？',
      'The sector radius is VB. Which circle supplies the arc length?',
    ],
    trap: [
      '分清底圓半徑和斜高，並留意圓心角可大於 180°。',
      'Distinguish the base radius from the slant height. The sector angle can exceed 180°.',
    ],
    change: [
      '底圓不變，圓錐愈高，展開後的扇形會怎樣改變？',
      'With the base fixed, how does making the cone taller change the sector?',
    ],
    compare: [
      '弧長固定為 12π cm。圓錐愈高，扇形半徑愈長，圓心角愈小。',
      'The arc stays 12π cm long. A taller cone gives a larger sector radius and a smaller angle.',
    ],
  },
  E16: {
    title: ['圓柱的直立截面', 'A vertical slice of a cylinder'],
    lines: [
      [
        '直圓柱的底圓以 O 為圓心，[半徑為 5 cm，高為 9 cm]。',
        'A right cylinder with lower base centre O has [radius 5 cm and height 9 cm].',
      ],
      [
        '一個平行於柱軸的平面沿[弦 AB]切過底圓。',
        'A plane parallel to the axis cuts the lower base along [a chord AB].',
      ],
      ['M 是 AB 的中點，[OM = {z} cm]。', 'M is the midpoint of AB and [OM = {z} cm].'],
    ],
    notes: [
      [
        '畫兩個全等的圓。沿柱軸方向標出高度。',
        'Draw two equal circles. Mark the height parallel to the axis.',
      ],
      ['畫一條弦，再從弦的兩端向上畫兩條直線。', 'Draw a chord. Raise a vertical line from each endpoint.'],
      ['標出中點 M，從圓心 O 連到 M。', 'Mark the midpoint M and join it to the centre O.'],
    ],
    tasks: [['該截面的面積是多少？', 'What is the area of the cross-section?']],
    targets: [
      ['沿 AB 向上追蹤長方形的四條邊。', 'Trace the four sides of the vertical rectangle starting at AB.'],
    ],
    steps: [
      [
        '從上方看底面。圓心與弦中點的連線垂直於弦。',
        'Look down at the base. The line from the centre to the midpoint is perpendicular to the chord.',
      ],
      [
        '在直角三角形 OMB 中，OB 是半徑，MB 是弦長的一半。',
        'In right triangle OMB, OB is a radius and MB is half a chord.',
      ],
      [
        '長方形的寬是整條弦 AB，高是圓柱的高。',
        'The rectangle spans the full chord AB and the height of the cylinder.',
      ],
    ],
    hint: ['從上方看，連接 OB，找出半條弦。', 'Look down on the base. Join OB to locate half the chord.'],
    trap: ['檢查你有否把半弦長加倍。', 'Have you doubled the half-chord before finding the area?'],
    change: [
      '切面平移，離開柱軸，截面會有甚麼變化？',
      'Move the plane away from the axis. How does the rectangle change?',
    ],
    compare: [
      '圓柱高度不變，OM 愈長，弦 AB 愈短，截面面積愈小。',
      'The height stays fixed. As OM increases, the chord and hence the area decrease.',
    ],
  },
  E17: {
    title: ['三角柱的表面積', 'Wrapping a triangular prism'],
    lines: [
      [
        '直三角柱 ABC–DEF 的一個底面是 △ABC，[∠ABC = 90°]。',
        'A right prism ABC–DEF has a triangular end ABC with [∠ABC = 90°].',
      ],
      ['已知 [AB = 6 cm，BC = 8 cm]。', 'The shorter sides are [AB = 6 cm and BC = 8 cm].'],
      ['三角柱的兩個底面相距 [AD = {z} cm]。', 'The triangular ends are [AD = {z} cm] apart.'],
    ],
    notes: [
      ['畫 △ABC，在 B 處標上直角。', 'Draw triangle ABC. Put the right-angle mark at B.'],
      ['標出直角兩旁的邊長。哪一條邊是斜邊？', 'Label the sides meeting at B. Which side is the hypotenuse?'],
      [
        '沿 AD 方向平移三角形，連接對應的頂點。',
        'Translate the triangle along AD and join corresponding vertices.',
      ],
    ],
    tasks: [
      ['求 AC 的長度。', 'Find the length of AC.'],
      ['求三角柱的總表面積 S。', 'Find the total surface area S of the prism.'],
    ],
    targets: [
      ['在三角形上找出直角的對邊 AC。', 'Trace AC, the side opposite the right angle.'],
      ['找齊兩個三角形和三個長方形。', 'Locate both triangles and all three rectangles.'],
    ],
    steps: [
      [
        '用畢氏定理求第三條邊。它也是其中一個長方形的闊。',
        'Use Pythagoras to find the third side. It is also the width of one rectangle.',
      ],
      [
        '兩個底面是全等的直角三角形。先計算它們的總面積。',
        'The ends are congruent right triangles. Find their combined area.',
      ],
      [
        '三個長方形都有一邊長 AD，另一邊分別是三角形的三邊。',
        'Each rectangle has length AD. Their widths add up to the perimeter of ABC.',
      ],
    ],
    hint: [
      '把三個側面展開成一排，再接上兩個底面。',
      'Unfold the three rectangles into a strip and attach both triangular ends.',
    ],
    trap: ['總表面積包括兩個三角形底面。', 'Remember both triangular ends as well as the three side faces.'],
    change: [
      '三角形的大小不變，延長 AD 會增大哪些面的面積？',
      'Extend AD with the triangles unchanged. Which faces grow?',
    ],
    compare: [
      'AD 每增加 1 cm，三個側面的總面積便增加 24 cm²，兩個底面不變。',
      'Each extra centimetre of AD adds 24 cm² across the three rectangles. Both triangles keep their area.',
    ],
  },
  E18: {
    title: ['從兩處仰望塔頂', 'Two views of a tower'],
    lines: [
      [
        '在水平地面上，直立的塔 [OT 高 30 m]，塔底為 O。',
        'A vertical tower [OT is 30 m high] with its foot O on level ground.',
      ],
      [
        '從地面上的 A 及 B 觀測塔頂 T，[仰角分別為 45° 及 30°]。',
        'From A and B on the ground, the [angles of elevation of T are 45° and 30°] respectively.',
      ],
      ['在水平面上，[∠AOB = {z}°]。', 'In the horizontal plane, [∠AOB = {z}°].'],
    ],
    notes: [
      ['先畫水平地面，從 O 垂直向上畫至 T。', 'Sketch level ground and draw OT vertically upwards.'],
      [
        '從 A、B 望向 T。仰角由各點的水平線向上量度。',
        'Draw both sight lines. Measure each elevation upwards from the horizontal.',
      ],
      ['俯視地面，在 O 標出 OA 和 OB 的夾角。', 'Look down and mark the angle at O between OA and OB.'],
    ],
    tasks: [['A 和 B 相距多少米？', 'How far apart are A and B?']],
    targets: [
      [
        '找出地面三角形 AOB 中與已知夾角相對的邊。',
        'Trace the side opposite the given angle in the ground triangle AOB.',
      ],
    ],
    steps: [
      [
        '在直立的 △AOT 中，用塔高和 A 處的仰角求水平距離 OA。',
        'In the vertical triangle AOT, use the tower height and the elevation at A to find OA.',
      ],
      [
        '在另一個直立三角形 BOT 中同樣求 OB，保留根式。',
        'Use the second vertical triangle BOT to obtain OB. Keep the exact radical.',
      ],
      [
        '俯視地面。在水平的 △AOB 中用餘弦公式，取最後的近似值。',
        'Look down. Use the cosine rule in the horizontal triangle AOB and round at the end.',
      ],
    ],
    hint: [
      '先找出兩個直立三角形，再從上方看地面的三角形。',
      'Find two vertical triangles, then look down at the triangle on the ground.',
    ],
    trap: [
      '留意仰角在 A、B，而地面上的夾角在 O。',
      'The elevations are at A and B. The horizontal angle is at O.',
    ],
    change: [
      '兩個仰角不變，增大地面上的夾角，兩人會走近還是走遠？',
      'Keep the elevations fixed. Do the observers get closer or farther apart as ∠AOB grows?',
    ],
    compare: [
      '兩個仰角固定了 OA 和 OB。∠AOB 愈大，對邊 AB 愈長。',
      'The two elevations fix OA and OB. A larger angle at O gives a longer opposite side AB.',
    ],
  },
  E19: {
    title: ['切去圓錐的頂部', 'Cutting the top off a cone'],
    lines: [
      [
        '直圓錐的[高 VO = 12 cm，底面半徑 OB = 6 cm]。',
        'A right circular cone has [height VO = 12 cm and base radius OB = 6 cm].',
      ],
      [
        '平行於底面的切面交 VO 於 P，交 VB 於 Q，[VP = {z} cm]。',
        'A cut parallel to the base meets VO at P and VB at Q, with [VP = {z} cm].',
      ],
      ['移去上方的小圓錐，[餘下的立體為圓台]。', 'The smaller cone is removed, [leaving a frustum].'],
    ],
    notes: [
      ['標出頂點 V、圓心 O 和底圓上的 B。', 'Mark the vertex V, the base centre O and a point B on the rim.'],
      ['從 V 向下量至 P。經 P 畫 PQ 平行於 OB。', 'Measure from V down to P. Draw PQ parallel to OB.'],
      [
        '保留切面以下的部分。虛線勾出已切去的頂部。',
        'Keep the solid below the cut. Dashed lines show the removed tip.',
      ],
    ],
    tasks: [
      ['求圓台上底的半徑 PQ。', 'Find the top radius PQ of the frustum.'],
      ['以 π 表示圓台的體積 W。', 'Find the volume W of the frustum in terms of π.'],
    ],
    targets: [
      ['由圓心 P 連到上底圓周上的 Q。', 'Trace PQ from the centre to the rim of the top circle.'],
      [
        '指出上下兩個平行圓面之間保留下來的立體。',
        'Identify the material retained between the two parallel circles.',
      ],
    ],
    steps: [
      ['PQ 平行於 OB，故 △VPQ 與 △VOB 相似。', 'PQ is parallel to OB. Triangles VPQ and VOB are similar.'],
      [
        '先用圓錐體積公式求原來整個圓錐的體積。',
        'Use the full height and base radius to find the original cone volume.',
      ],
      [
        '減去高為 VP、半徑為 PQ 的小圓錐體積。',
        'Subtract the volume of the small cone of height VP and radius PQ.',
      ],
    ],
    hint: [
      '沿軸剖開圓錐，比較共用頂點 V 的兩個相似三角形。',
      'Slice through the axis. Look for two similar triangles with vertex V.',
    ],
    trap: [
      'VP 是切去部分的高。圓台的高是 PO。',
      'VP is the height removed. The remaining frustum has height PO.',
    ],
    change: [
      '切面向底面移動時，PQ 和餘下的體積如何改變？',
      'Move the cut towards the base. What happens to PQ and the volume left?',
    ],
    compare: [
      'VP 愈長，PQ 按相同比例增長。切去部分的體積與 VP 的三次方成正比。',
      'PQ grows in proportion to VP. The volume removed is proportional to the cube of VP.',
    ],
  },
  E20: {
    title: ['沿兩個面走的最短路線', 'A shortest path on two faces'],
    lines: [
      ...base,
      [
        '繩子由 A 到 G，[只沿 AB 和 BC 上方的兩個側面]，在公共稜上經過 P。',
        'A string from A to G lies [only on the two faces above AB and BC], crossing their shared edge at P.',
      ],
    ],
    notes: [
      ...baseNotes,
      [
        '順着兩個側面由 A 經 P 到 G。想像沿公共稜把兩個面攤平。',
        'Follow A to P to G. Imagine opening the two faces along their shared edge.',
      ],
    ],
    tasks: [['繩子的最短長度 L 是多少？', 'What is the shortest possible length L of the string?']],
    targets: [
      [
        '沿兩個側面追蹤 AP 和 PG。P 可以沿公共稜移動。',
        'Trace AP and PG on the two faces. P may move along their shared edge.',
      ],
    ],
    steps: [
      [
        '把兩個側面沿公共稜展開，合成一個大長方形。',
        'Unfold the two faces along the shared edge to form one rectangle.',
      ],
      [
        '在展開圖上，兩點之間以直線最短。直線與接縫相交於 P。',
        'On the net, the shortest route is straight. It crosses the seam at P.',
      ],
      [
        '用長方形的闊和高求對角線長，摺回後長度不變。',
        'Use the width and height to find the net diagonal. Folding preserves its length.',
      ],
    ],
    hint: [
      '展開兩個側面。P 在哪裏才會令 AP 和 PG 在展開圖上成一直線？',
      'Unfold the two faces. Where must P lie for AP and PG to line up?',
    ],
    trap: [
      '繩子必須貼着兩個側面。先把兩個面攤平。',
      'The string must stay on the two side faces. Lay those faces flat first.',
    ],
    change: ['把箱子加高，展開圖的哪一邊會改變？', 'Raise the box. Which dimension changes in the net?'],
    compare: [
      '展開後底邊長固定為 14 cm。箱子愈高，展開圖的對角線愈長。',
      'The unfolded width stays at 14 cm. A taller box has a longer diagonal on the net.',
    ],
  },
}
