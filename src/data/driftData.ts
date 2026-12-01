import { BottleMessage, CurrentZoneInfo, BeachTreasure, OracleCard } from '../types/driftBottle';

export const CURRENT_ZONES: CurrentZoneInfo[] = [
  {
    id: 'kuroshio',
    name: '太平洋黑潮暖流',
    waterTemp: '24°C',
    speed: '4.2 節',
    description: '從台灣東海岸北上，深藍澄澈而溫暖，帶來溫柔而堅定的遠洋寄託。',
    color: '#0284c7'
  },
  {
    id: 'north_pacific',
    name: '北太平洋信風帶',
    waterTemp: '17°C',
    speed: '2.8 節',
    description: '浩瀚無垠的廣袤水域，跨越換日線，承載著無數未曾謀面的跨國思念。',
    color: '#3b82f6'
  },
  {
    id: 'california',
    name: '加利福尼亞涼流',
    waterTemp: '14°C',
    speed: '1.9 節',
    description: '沿著北美西岸南下，霧氣繚繞的冷冽洋流，適合收藏安靜深邃的心底話。',
    color: '#6366f1'
  },
  {
    id: 'gulf_stream',
    name: '大西洋墨西哥灣流',
    waterTemp: '26°C',
    speed: '5.0 節',
    description: '地球上最澎湃強勁的暖流之一，像永不熄滅的熱情心跳奔向極圈。',
    color: '#06b6d4'
  },
  {
    id: 'deep_trench',
    name: '深海靜謐海溝 (樹洞區)',
    waterTemp: '3°C',
    speed: '0.4 節',
    description: '陽光照不到的七千米深洋，所有不想被認出的秘密與疲憊，皆可沉睡於此。',
    color: '#1e1b4b'
  }
];

export const INITIAL_BOTTLES: BottleMessage[] = [
  {
    id: 'bottle-01',
    title: '寫給三年後的自己：你現在過得快樂嗎？',
    content: '今天在辦公室加班到深夜十一點，走出大樓時下著微微的細雨。空氣很涼，街角只剩便利商店還亮著燈。\n\n我常常問自己，現在這麼努力奔跑，到底會抵達什麼樣的遠方？三年後的你，是不是已經學會對生活溫柔以待？是不是已經不再為了別人的期待而感到焦慮？\n\n如果你碰巧在海邊撿到了這封信，請替我對未來的自己說一聲：「辛苦了，你做得很好。」',
    type: 'capsule',
    mood: 'hope',
    stationery: 'parchment',
    waxSeal: 'feather',
    authorNickname: '深夜的信差',
    createdAt: '昨天 23:42',
    currentZone: '太平洋黑潮暖流',
    driftMiles: 1420,
    likesCount: 89,
    replies: [
      {
        id: 'r-1',
        sender: '海風島民',
        senderAvatar: '🌊',
        content: '在台東的海灘上撈到了你的瓶子。不要焦慮，海風吹過的時候，一切都會慢慢變好的。',
        createdAt: '今天 08:15',
        isRead: true
      },
      {
        id: 'r-2',
        sender: '夜行列車長',
        senderAvatar: '🚂',
        content: '未來的你一定會感謝現在拼命生活的自己，記得今晚早點休息，喝杯熱牛奶。',
        createdAt: '今天 10:30',
        isRead: true
      }
    ],
    isMine: false,
    bottleColor: '#38bdf8'
  },
  {
    id: 'bottle-02',
    title: '台北捷運末班車上的星空',
    content: '車廂裡空空蕩蕩，對面坐著一個抱著吉他打瞌睡的少年，旁邊是一位剛下班在揉眼睛的護理師。\n\n我們互不相識，但在這個城市的同一節車廂裡，共同度過了這安靜的十五分鐘。希望今晚看著這片海的所有人，都能做個沒有煩惱的好夢。',
    type: 'whisper',
    mood: 'peace',
    stationery: 'ocean_breeze',
    waxSeal: 'star',
    authorNickname: '末班車乘客',
    createdAt: '3天前',
    currentZone: '北太平洋信風帶',
    driftMiles: 3840,
    likesCount: 142,
    replies: [
      {
        id: 'r-3',
        sender: '天星漫遊者',
        senderAvatar: '⭐',
        content: '文字真溫柔。有時候生活最動人的，正是這些素昧平生的微小共振。',
        createdAt: '2天前',
        isRead: true
      }
    ],
    isMine: false,
    bottleColor: '#818cf8'
  },
  {
    id: 'bottle-03',
    title: '今天是我辭職的第一天，我想看看大海',
    content: '在同一家公司待了五年，每天像齒輪一樣運轉。今天把識別證交回去的那一刻，手心竟然在微微顫抖，不知道是害怕還是解脫。\n\n我訂了一張去花蓮的單程火車票。人生只有一次，我想花一段時間，只聽海浪的聲音，不再看任何工作訊息。祝我好運吧！',
    type: 'dream',
    mood: 'hope',
    stationery: 'sunset_glow',
    waxSeal: 'wave',
    authorNickname: '正在學著飛的鳥',
    createdAt: '5小時前',
    currentZone: '太平洋黑潮暖流',
    driftMiles: 230,
    likesCount: 67,
    replies: [
      {
        id: 'r-4',
        sender: '山海歸人',
        senderAvatar: '🏕️',
        content: '花蓮的太平洋很藍很藍，七星潭的石頭踩起來會唱歌。恭喜你重獲自由！',
        createdAt: '2小時前',
        isRead: false
      }
    ],
    isMine: false,
    bottleColor: '#fb923c'
  },
  {
    id: 'bottle-04',
    title: '給陌生人的幸運橘貓祝福',
    content: '我家門口今天來了一隻圓滾滾的橘貓，牠對著我喵喵叫了三聲，然後在陽光下伸了個大大的懶腰。\n\n我把這份毛茸茸的幸運裝進這個玻璃瓶裡，如果你撈到了它，代表你接下來的一整週都會遇到非常神奇的好事！',
    type: 'blessing',
    mood: 'joy',
    stationery: 'minimal_white',
    waxSeal: 'heart',
    authorNickname: '橘貓罐頭供應商',
    createdAt: '1天前',
    currentZone: '大西洋墨西哥灣流',
    driftMiles: 5200,
    likesCount: 312,
    replies: [
      {
        id: 'r-5',
        sender: '吸貓專家',
        senderAvatar: '🐾',
        content: '已接收幸運！今天發票竟然中了五百塊，太靈驗了吧！',
        createdAt: '18小時前',
        isRead: true
      }
    ],
    isMine: false,
    bottleColor: '#facc15'
  },
  {
    id: 'bottle-05',
    title: '那年夏天沒能親口說出口的抱歉',
    content: '高中畢業那年的畢業旅行，因為一句幼稚的意氣用事，我們再也沒有聯絡。後來各自去往不同的城市、過著不同的人生。\n\n前幾天整理老房間，翻出了你送我的那張 CD。其實我早就已經不生氣了，甚至非常感謝你曾出現在我最迷惘的青春裡。\n\n不知道你現在在哪裡，如果海風能把這封信送到你身邊，願你一切安好，萬事順遂。',
    type: 'confession',
    mood: 'sadness',
    stationery: 'midnight_star',
    waxSeal: 'moon',
    authorNickname: '深藍色潛水員',
    createdAt: '4天前',
    currentZone: '深海靜謐海溝 (樹洞區)',
    driftMiles: 890,
    likesCount: 205,
    replies: [],
    isMine: false,
    bottleColor: '#c084fc'
  }
];

export const BEACH_TREASURES: BeachTreasure[] = [
  {
    id: 't-1',
    name: '幻彩紫晶海玻璃',
    category: '海玻璃',
    rarity: 'rare',
    icon: '💎',
    description: '在海浪中被研磨了數十年的玻璃碎片，稜角已被時光撫平成為溫潤的半透明寶石。',
    discoveredAt: '晨光潮汐'
  },
  {
    id: 't-2',
    name: '七彩維納斯天使貝',
    category: '貝殼',
    rarity: 'common',
    icon: '🐚',
    description: '在陽光折射下會透出珍珠母貝的七彩光澤，據說放在耳邊能聽見遠方的潮汐之歌。',
    discoveredAt: '海灘淺浪'
  },
  {
    id: 't-3',
    name: '幽藍深海夜光石',
    category: '星之石',
    rarity: 'legendary',
    icon: '✨',
    description: '傳說中吸收了千百年浮游生物冷光的海底奇石，在暗夜中散發淡藍色的微光。',
    discoveredAt: '深洋湧升流'
  },
  {
    id: 't-4',
    name: '航海家古黃銅羅盤殘件',
    category: '遠方信箋',
    rarity: 'rare',
    icon: '🧭',
    description: '上面刻著微小的北極星刻度，指引著所有在生活海洋中尋覓方向的靈魂。',
    discoveredAt: '黑潮邊緣'
  },
  {
    id: 't-5',
    name: '溫潤月光珍珠',
    category: '幸運珍珠',
    rarity: 'common',
    icon: '⚪',
    description: '圓潤無瑕的天然海珍珠，象徵著歷經風浪後的純粹與堅韌。',
    discoveredAt: '珊瑚礁岩'
  }
];

export const ORACLE_CARDS: OracleCard[] = [
  {
    id: 1,
    title: '【潮起】順應湧浪之時',
    quote: '「海水不會因為一塊礁石而停止前進，它只會優雅地繞過它，奔向更遼闊的天際。」',
    meaning: '目前的阻礙只是暫時的地形起伏，無須正面硬碰，順隨事物的自然流向，答案就在前方。',
    suggestedAction: '放下執念，今天多給自己一杯茶的時間。'
  },
  {
    id: 2,
    title: '【沉靜】深洋水底的安寧',
    quote: '「海面狂風驟雨之時，三百米下的深洋依舊安靜無聲。」',
    meaning: '外界的紛擾是表象的波紋，守護好內心深處那片清澈的水域，沒有任何風暴可以動搖你。',
    suggestedAction: '晚上睡前關掉手機半小時，安靜地深呼吸。'
  },
  {
    id: 3,
    title: '【星引】黑夜中必然亮起的燈塔',
    quote: '「黑夜越深沉，天空中那顆屬於你的星辰便越發璀璨。」',
    meaning: '迷惘是轉向的契機。不要害怕眼前的黑暗，你所經歷的一切正在為未來的奇蹟鋪路。',
    suggestedAction: '給一位許久沒聯絡的朋友發個簡單的問候。'
  },
  {
    id: 4,
    title: '【海螺】傾聽本心的絮語',
    quote: '「你尋找的答案，早已經在每一次心跳與呼吸的浪潮之中。」',
    meaning: '不要再向外界尋求確認，相信你自己的直覺與感受，第一直覺往往最貼近真理。',
    suggestedAction: '做一件你一直想做卻猶豫很久的小決定。'
  },
  {
    id: 5,
    title: '【暖流】意料之外的溫柔相遇',
    quote: '「即使隔著萬里重洋，溫暖的洋流也終會抵達冰封的海岸。」',
    meaning: '你付出的善意與真心從未白費，它們正化作一陣春風，在回程的路上奔向你。',
    suggestedAction: '今天真誠地對身邊的一個人說聲謝謝。'
  }
];
