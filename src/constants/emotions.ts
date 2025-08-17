export type Emotion = {
  id: number
  name: string
  text: string // スタンプに入る日本語テキスト
  prompt: string
}

// READMEの仕様（1-40）を反映
const LIST: Emotion[] = [
  {
    id: 1,
    name: '普通・挨拶',
    text: 'おつかれさま',
    prompt:
      'standing in relaxed neutral pose with one hand raised in gentle wave, peaceful sleepy smile, half-closed droopy eyes, ahoge gently swaying, Japanese text "おつかれさま" in simple rounded speech balloon positioned in upper right area, soft pastel colors, bold 4px outlines, character positioned in center 80% of frame',
  },
  {
    id: 2,
    name: '嬉しい・喜び',
    text: 'やったー！',
    prompt:
      'jumping with joy, both arms raised high in celebration, bright sparkling smile, excited eyes, ahoge bouncing upward energetically, Japanese text "やったー！" in colorful speech bubble with simple star decorations positioned upper left, bold outlines, high contrast colors for mobile readability',
  },
  {
    id: 3,
    name: '大喜び・最高の嬉しさ',
    text: 'めっちゃ嬉しい♡',
    prompt:
      'spinning around with pure joy, arms spread wide, huge beaming smile with closed happy eyes, ahoge forming heart shape, simple sparkles, Japanese text "めっちゃ嬉しい♡" in heart-shaped pink speech bubble positioned upper area, 370x320px optimized, bold lineart',
  },
  {
    id: 4,
    name: '困った・悩み',
    text: '困ったなぁ...',
    prompt:
      'scratching head with one hand, worried expression, furrowed brow, ahoge drooping and tangled, single large sweat drop, Japanese text "困ったなぁ..." in cloud-shaped speech bubble positioned upper right, blue tint, clear 4px outlines, centered composition',
  },
  {
    id: 5,
    name: 'びっくり・驚き',
    text: 'えー!?',
    prompt:
      'recoiling backward in shock, both hands raised, wide surprised eyes, mouth forming large "O" shape, ahoge standing straight up, simple motion lines, Japanese text "えー!?" in jagged yellow speech bubble positioned upper left, high contrast design for 120px display',
  },
  {
    id: 6,
    name: '眠い・睡眠',
    text: 'おやすみ...',
    prompt:
      'swaying sleepily, extremely droopy eyes, wide yawning mouth, ahoge completely flat, rubbing eye with hand, simple "z" symbols, Japanese text "おやすみ..." in rounded purple speech bubble positioned upper right, bold outlines for small screen visibility',
  },
  {
    id: 7,
    name: '照れ・恥ずかしい',
    text: '恥ずかしい...',
    prompt:
      'turning away bashfully, hands partially covering face, bright red blushing cheeks, shy expression, ahoge curled inward, Japanese text "恥ずかしい..." in soft pink speech bubble positioned upper left, simple flower decorations, 4px line weight',
  },
  {
    id: 8,
    name: '不満・プンプン',
    text: 'むー！',
    prompt:
      'arms crossed firmly, turning head away stubbornly, puffed cheeks, squinted eyes, ahoge spiky with irritation, simple steam lines, Japanese text "むー！" in orange spiky speech bubble positioned upper area, high contrast colors',
  },
  {
    id: 9,
    name: '悲しい・落ち込み',
    text: '悲しい...',
    prompt:
      'slumped shoulders, head hanging low, single large tear drop, trembling lip, ahoge completely wilted, simplified rain cloud above, Japanese text "悲しい..." in blue teardrop-shaped speech bubble positioned upper right, centered in 80% frame',
  },
  {
    id: 10,
    name: '怒り・激怒',
    text: 'むかつく！',
    prompt:
      'aggressive stance, clenched fists, intense glaring eyes, gritted teeth, ahoge with simple fire effect, red aura lines, foot with impact lines, Japanese text "むかつく！" in red explosion-shaped speech bubble, bold 4px outlines, 370x320px optimized',
  },
  {
    id: 11,
    name: 'ほっこり・安心',
    text: 'ほっこり♪',
    prompt:
      'hands clasped together near heart, content peaceful smile, closed gentle eyes, ahoge softly curved, warm glow around body, Japanese text "ほっこり♪" in warm yellow speech bubble',
  },
  {
    id: 12,
    name: 'わくわく・期待',
    text: 'わくわく！',
    prompt:
      'leaning forward excitedly, sparkling eyes, eager smile, ahoge vibrating with excitement, stars around head, Japanese text "わくわく！" in rainbow-colored speech bubble',
  },
  {
    id: 13,
    name: 'ドキドキ・緊張',
    text: 'ドキドキ...',
    prompt:
      'fidgeting nervously, worried expression, small sweat drops, ahoge trembling, hands clasped tightly, heart symbols floating, Japanese text "ドキドキ..." in pink heart-patterned speech bubble',
  },
  {
    id: 14,
    name: '得意げ・自慢',
    text: 'へへーん♪',
    prompt:
      'chest puffed out proudly, smug confident smile, half-closed proud eyes, ahoge perfectly styled, hands on hips, Japanese text "へへーん♪" in golden speech bubble with crown decoration',
  },
  {
    id: 15,
    name: 'ぼんやり・きょとん',
    text: '？？？',
    prompt:
      'blank stare, mouth slightly open, ahoge floating aimlessly, vacant expression, question marks floating around head, Japanese text "？？？" in confused white speech bubble',
  },
  {
    id: 16,
    name: '居眠り・うとうと',
    text: 'うとうと...',
    prompt:
      'head nodding sleepily, eyes barely open, ahoge drooping, swaying motion, soft "z" symbols, Japanese text "うとうと..." in sleepy lavender speech bubble',
  },
  {
    id: 17,
    name: 'いたずら・にやり',
    text: 'にやり〜',
    prompt:
      'mischievous grin, one eye winking, ahoge shaped like exclamation mark, rubbing hands together, sparkly effects, Japanese text "にやり〜" in sneaky green speech bubble',
  },
  {
    id: 18,
    name: '泣き・しくしく',
    text: 'えーん...',
    prompt:
      'wiping eyes with both hands, visible tears streaming, sad trembling mouth, ahoge drooping sadly, tissue box nearby, Japanese text "えーん..." in watery blue speech bubble',
  },
  {
    id: 19,
    name: '納得・理解',
    text: 'なるほど！',
    prompt:
      'nodding vigorously, understanding smile, finger pointing up in realization, ahoge bobbing, lightbulb symbol above head, Japanese text "なるほど！" in bright yellow speech bubble',
  },
  {
    id: 20,
    name: '疲労・ぐったり',
    text: 'つかれた...',
    prompt:
      'completely slouched posture, exhausted expression, heavy tired eyes, ahoge limp, sweat drops everywhere, Japanese text "つかれた..." in faded gray speech bubble',
  },
  {
    id: 21,
    name: '夢見心地・ほわほわ',
    text: 'ほわほわ〜',
    prompt:
      'dreamy floating expression, hearts in eyes, ahoge swaying like clouds, soft pink aura, flower petals floating, Japanese text "ほわほわ〜" in fluffy cloud speech bubble',
  },
  {
    id: 22,
    name: '考え中・思考',
    text: 'うーん...',
    prompt:
      'hand on chin thoughtfully, eyes looking up, ahoge twisted in question mark shape, thinking lines around head, Japanese text "うーん..." in thought cloud speech bubble',
  },
  {
    id: 23,
    name: '照れ笑い・えへへ',
    text: 'えへへ...',
    prompt:
      'bashful giggling, one hand covering mouth, rosy cheeks, ahoge wiggling shyly, sparkles around face, Japanese text "えへへ..." in cute pink speech bubble',
  },
  {
    id: 24,
    name: '呆然・ぽかーん',
    text: 'ぽかーん...',
    prompt:
      'completely stunned expression, mouth wide open, ahoge perfectly still, frozen pose, white background effect, Japanese text "ぽかーん..." in empty white speech bubble',
  },
  {
    id: 25,
    name: '震え・怖がり',
    text: 'ぷるぷる...',
    prompt:
      'trembling scared expression, hugging self, ahoge quivering, motion lines showing shaking, cold sweat, Japanese text "ぷるぷる..." in shaky blue speech bubble',
  },
  {
    id: 26,
    name: '憧れ・きらきら',
    text: 'きらきら★',
    prompt:
      'starry-eyed admiration, hands clasped in wonder, ahoge reaching upward, multiple sparkles and stars around, Japanese text "きらきら★" in glittery speech bubble',
  },
  {
    id: 27,
    name: '恥ずかしがり・もじもじ',
    text: 'もじもじ...',
    prompt:
      'fidgeting shyly, looking away bashfully, ahoge curled inward, twisting body slightly, soft blush, Japanese text "もじもじ..." in soft pink speech bubble',
  },
  {
    id: 28,
    name: '謝罪・ぺこり',
    text: 'ごめんなさい',
    prompt:
      'deep apologetic bow, sorry expression, ahoge bent forward with body, hands pressed together, humble posture, Japanese text "ごめんなさい" in polite blue speech bubble',
  },
  {
    id: 29,
    name: 'ひらめき・アイデア',
    text: 'ひらめいた！',
    prompt:
      'sudden realization face, bright alert eyes, ahoge shaped like lightbulb, finger pointing up excitedly, electrical effects, Japanese text "ひらめいた！" in bright yellow speech bubble',
  },
  {
    id: 30,
    name: 'うっとり・陶酔',
    text: 'うっとり♪',
    prompt:
      'blissful peaceful expression, closed content eyes, ahoge flowing gracefully, dreamy aura, soft music notes floating, Japanese text "うっとり♪" in elegant purple speech bubble',
  },
  {
    id: 31,
    name: '舌出し・ぺろり',
    text: 'ぺろり〜',
    prompt:
      'playful tongue sticking out, winking eye, ahoge bouncing playfully, cheeky gesture, colorful effects, Japanese text "ぺろり〜" in playful orange speech bubble',
  },
  {
    id: 32,
    name: '頬膨らみ・ぷー',
    text: 'ぷー！',
    prompt:
      'extremely puffed cheeks, stubborn expression, ahoge standing defiantly, arms crossed, determined stance, Japanese text "ぷー！" in inflated speech bubble',
  },
  {
    id: 33,
    name: '温かい・ほんわか',
    text: 'ほんわか♪',
    prompt:
      'gentle warm smile, soft kind eyes, ahoge glowing softly, radiating warm aura, cozy atmosphere, Japanese text "ほんわか♪" in warm orange speech bubble',
  },
  {
    id: 34,
    name: '静寂・しーん',
    text: 'しーん...',
    prompt:
      'completely still expression, blank stare, ahoge motionless, freeze frame effect, dotted background, Japanese text "しーん..." in quiet gray speech bubble',
  },
  {
    id: 35,
    name: '覗き見・ひょこ',
    text: 'ひょこ',
    prompt:
      'peeking around corner curiously, one eye visible, ahoge peeking too, shy hiding pose, mystery atmosphere, Japanese text "ひょこ" in small speech bubble',
  },
  {
    id: 36,
    name: 'ふわふわ・雲のよう',
    text: 'ふわふわ〜',
    prompt:
      'fluffy dreamy expression, soft gentle smile, ahoge floating like cloud, surrounded by cotton-like effects, Japanese text "ふわふわ〜" in cloud-shaped speech bubble',
  },
  {
    id: 37,
    name: '感動・じーん',
    text: 'じーん...',
    prompt:
      'moved emotional expression, tears of joy, ahoge quivering with emotion, hands on heart, sparkly background, Japanese text "じーん..." in emotional golden speech bubble',
  },
  {
    id: 38,
    name: '可愛い反応・きゅーん',
    text: 'きゅーん♡',
    prompt:
      'adorable squeezed expression, sparkling effects around face, ahoge forming cute curl, hands near cheeks, Japanese text "きゅーん♡" in heart-filled speech bubble',
  },
  {
    id: 39,
    name: '放心状態・ぼー',
    text: 'ぼー...',
    prompt:
      'completely dazed expression, empty distant stare, ahoge drooping limply, soul floating out of body effect, Japanese text "ぼー..." in faded speech bubble',
  },
  {
    id: 40,
    name: '優しい笑顔・にこにこ',
    text: 'にこにこ♪',
    prompt:
      'gentle kind smile, warm caring eyes, ahoge softly swaying, hands clasped warmly, peaceful aura surrounding, Japanese text "にこにこ♪" in warm yellow speech bubble',
  },
]

export const EMOTIONS: Emotion[] = LIST
