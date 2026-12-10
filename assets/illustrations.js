/**
 * 玄樞雅集｜固定內嵌式 SVG 插畫庫 (線描 × 礦物淡彩・金石宣紙美學)
 * 涵蓋：主控台工具封面徽章、二十四節氣羅盤、十天干自然意象、
 * 十二生肖／四象神獸徽章、五行水墨圖騰、八卦羅盤、耳廓工筆線描與分鏡故事小圖
 * 純內聯向量，零外連圖片、零破圖風險、支援任意縮放與防拖曳。
 */
(function (global) {
  'use strict';

  const PALETTE = {
    paper: '#F7F3EA',
    card: '#FCF9F2',
    ink: '#1C1917',
    inkSoft: '#4A433C',
    cinnabar: '#B8332A',
    cinnabarSoft: '#F4DFDB',
    gold: '#9E7B2F',
    goldSoft: '#F3E8CE',
    indigo: '#1E4E8C',
    indigoSoft: '#DCE6F2',
    bamboo: '#246A46',
    bambooSoft: '#DCECE2',
    ochre: '#C59A5B',
    stone: '#E5DCCB'
  };

  function wrapSvg(viewBox, inner, extraClass) {
    const cls = extraClass ? ` class="${extraClass}"` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none"${cls} draggable="false" role="img" aria-hidden="true">${inner}</svg>`;
  }

  /* ==================== 1. 主控台工具封面徽章 (6款) ==================== */
  const TOOL_BADGES = {
    mystic: wrapSvg('0 0 120 120', `
      <rect x="6" y="6" width="108" height="108" rx="22" fill="#FCF9F2" stroke="#D8C9AE" stroke-width="1.5"/>
      <circle cx="60" cy="60" r="44" fill="#F3E8CE" fill-opacity="0.55" stroke="#9E7B2F" stroke-width="1.5" stroke-dasharray="3 3"/>
      <circle cx="60" cy="60" r="32" fill="#FCF9F2" stroke="#1C1917" stroke-width="1.6"/>
      <circle cx="60" cy="60" r="16" fill="#F4DFDB" stroke="#B8332A" stroke-width="1.5"/>
      <path d="M60 16V28M60 92V104M16 60H28M92 60H104M29 29L37 37M83 83L91 91M91 29L83 37M37 83L29 91" stroke="#9E7B2F" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M46 60L60 44L74 60L60 76Z" fill="#B8332A" fill-opacity="0.16" stroke="#B8332A" stroke-width="1.6"/>
      <circle cx="60" cy="60" r="4" fill="#B8332A"/>
      <circle cx="44" cy="40" r="2.2" fill="#1E4E8C"/>
      <circle cx="77" cy="42" r="2.2" fill="#9E7B2F"/>
      <circle cx="75" cy="78" r="2.2" fill="#246A46"/>
    `),

    divination: wrapSvg('0 0 120 120', `
      <rect x="6" y="6" width="108" height="108" rx="22" fill="#FCF9F2" stroke="#D8C9AE" stroke-width="1.5"/>
      <polygon points="60,16 91,29 104,60 91,91 60,104 29,91 16,60 29,29" fill="#DCE6F2" fill-opacity="0.45" stroke="#1E4E8C" stroke-width="1.6"/>
      <circle cx="60" cy="60" r="25" fill="#FCF9F2" stroke="#1C1917" stroke-width="1.6"/>
      <path d="M60 35A25 25 0 0 1 60 85A12.5 12.5 0 0 1 60 60A12.5 12.5 0 0 0 60 35Z" fill="#1C1917" fill-opacity="0.82"/>
      <circle cx="60" cy="47.5" r="3.4" fill="#FCF9F2"/>
      <circle cx="60" cy="72.5" r="3.4" fill="#B8332A"/>
      <g stroke="#1C1917" stroke-width="2" stroke-linecap="round">
        <path d="M52 24H68M52 28H58M62 28H68"/>
        <path d="M52 92H58M62 92H68M52 96H68"/>
      </g>
    `),

    number: wrapSvg('0 0 120 120', `
      <rect x="6" y="6" width="108" height="108" rx="22" fill="#FCF9F2" stroke="#D8C9AE" stroke-width="1.5"/>
      <rect x="24" y="24" width="72" height="72" rx="10" fill="#F3E8CE" fill-opacity="0.52" stroke="#9E7B2F" stroke-width="1.8"/>
      <path d="M48 24V96M72 24V96M24 48H96M24 72H96" stroke="#9E7B2F" stroke-width="1.3" stroke-dasharray="3 2"/>
      <circle cx="60" cy="60" r="10" fill="#B8332A" fill-opacity="0.18" stroke="#B8332A" stroke-width="1.6"/>
      <text x="60" y="65" text-anchor="middle" font-size="14" font-weight="700" fill="#B8332A" font-family="Noto Serif TC, serif">五</text>
      <circle cx="36" cy="36" r="4" fill="#1E4E8C" fill-opacity="0.7"/>
      <circle cx="84" cy="36" r="4" fill="#246A46" fill-opacity="0.7"/>
      <circle cx="36" cy="84" r="4" fill="#9E7B2F" fill-opacity="0.75"/>
      <circle cx="84" cy="84" r="4" fill="#1C1917" fill-opacity="0.7"/>
    `),

    numerology: wrapSvg('0 0 120 120', `
      <rect x="6" y="6" width="108" height="108" rx="22" fill="#FCF9F2" stroke="#D8C9AE" stroke-width="1.5"/>
      <circle cx="60" cy="60" r="43" fill="#F4DFDB" fill-opacity="0.38" stroke="#B8332A" stroke-width="1.4" stroke-dasharray="3 3"/>
      <rect x="28" y="28" width="64" height="64" rx="10" fill="#FCF9F2" stroke="#1C1917" stroke-width="1.6"/>
      <path d="M49.3 28V92M70.7 28V92M28 49.3H92M28 70.7H92" stroke="#D8C9AE" stroke-width="1.2"/>
      <path d="M38 82L82 38" stroke="#B8332A" stroke-width="2" stroke-linecap="round" stroke-opacity="0.7"/>
      <circle cx="38.5" cy="81.5" r="5" fill="#246A46"/>
      <circle cx="60" cy="60" r="7" fill="#B8332A"/>
      <circle cx="81.5" cy="38.5" r="5" fill="#9E7B2F"/>
      <text x="60" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#FCF9F2" font-family="JetBrains Mono, monospace">9</text>
    `),

    name: wrapSvg('0 0 120 120', `
      <rect x="6" y="6" width="108" height="108" rx="22" fill="#FCF9F2" stroke="#D8C9AE" stroke-width="1.5"/>
      <rect x="22" y="20" width="76" height="80" rx="8" fill="#FCF9F2" stroke="#B8332A" stroke-width="1.8"/>
      <path d="M22 44H98M74 20V100M48 44V100" stroke="#B8332A" stroke-width="1.2" stroke-opacity="0.65"/>
      <rect x="28" y="52" width="16" height="16" rx="3" fill="#F4DFDB" stroke="#B8332A" stroke-width="1.2"/>
      <text x="36" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#B8332A" font-family="Noto Serif TC, serif">名</text>
      <text x="61" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#1C1917" font-family="Noto Serif TC, serif">八字</text>
      <text x="86" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#9E7B2F" font-family="Noto Serif TC, serif">印</text>
      <path d="M54 58H68M54 72H68M54 86H68" stroke="#1C1917" stroke-width="1.6" stroke-linecap="round"/>
    `),

    mbti: wrapSvg('0 0 120 120', `
      <rect x="6" y="6" width="108" height="108" rx="22" fill="#FCF9F2" stroke="#D8C9AE" stroke-width="1.5"/>
      <circle cx="60" cy="60" r="40" fill="#DCE6F2" fill-opacity="0.4" stroke="#1E4E8C" stroke-width="1.4" stroke-dasharray="4 3"/>
      <polygon points="60,22 93,42 93,78 60,98 27,78 27,42" fill="#FCF9F2" stroke="#1C1917" stroke-width="1.6"/>
      <polygon points="60,34 83,60 60,86 37,60" fill="#B8332A" fill-opacity="0.14" stroke="#B8332A" stroke-width="1.5"/>
      <path d="M60 22V98M27 42L93 78M93 42L27 78" stroke="#9E7B2F" stroke-width="1.1" stroke-opacity="0.65"/>
      <circle cx="60" cy="60" r="6" fill="#1E4E8C"/>
      <circle cx="60" cy="60" r="2.2" fill="#FCF9F2"/>
    `),

    constitution: wrapSvg('0 0 120 120', `
      <rect x="6" y="6" width="108" height="108" rx="22" fill="#FCF9F2" stroke="#D8C9AE" stroke-width="1.5"/>
      <circle cx="60" cy="60" r="42" fill="#DCECE2" fill-opacity="0.48" stroke="#246A46" stroke-width="1.6"/>
      <circle cx="60" cy="60" r="28" fill="#FCF9F2" stroke="#9E7B2F" stroke-width="1.4"/>
      <path d="M60 20V28M60 92V100M20 60H28M92 60H100" stroke="#246A46" stroke-width="2" stroke-linecap="round"/>
      <path d="M60 60L60 39M60 60L76 69" stroke="#B8332A" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="60" cy="60" r="4.5" fill="#1C1917"/>
      <path d="M35 83C42 74 51 73 60 76C69 79 78 76 85 69" stroke="#246A46" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
    `),

    ear: wrapSvg('0 0 120 120', `
      <rect x="6" y="6" width="108" height="108" rx="22" fill="#FCF9F2" stroke="#D8C9AE" stroke-width="1.5"/>
      <circle cx="60" cy="60" r="42" fill="#F4DFDB" fill-opacity="0.45"/>
      <path d="M56 22C74 22 88 37 87 58C86 76 76 92 62 96C50 99 41 91 41 80C41 72 46 66 47 58C48 51 44 45 47 38C50 28 45 22 56 22Z" fill="#F9EBC8" stroke="#1C1917" stroke-width="2" stroke-linejoin="round"/>
      <path d="M58 31C71 31 79 42 78 57C77 70 70 81 61 84" stroke="#9E7B2F" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M53 46C61 44 68 49 67 57C66 64 59 68 54 67" stroke="#1C1917" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="65" cy="41" r="3.4" fill="#B8332A"/>
      <circle cx="65" cy="41" r="7" stroke="#B8332A" stroke-width="1.1" stroke-opacity="0.5"/>
      <circle cx="60" cy="59" r="2.8" fill="#246A46"/>
      <circle cx="57" cy="84" r="2.8" fill="#1E4E8C"/>
    `),

    foot: wrapSvg('0 0 120 120', `
      <rect x="6" y="6" width="108" height="108" rx="22" fill="#FCF9F2" stroke="#D8C9AE" stroke-width="1.5"/>
      <circle cx="60" cy="60" r="42" fill="#DCECE2" fill-opacity="0.45"/>
      <path d="M56 26C66 26 73 34 73 45C73 56 68 64 67 74C66 84 69 94 58 96C47 98 41 89 41 78C41 68 44 58 43 48C42 36 47 26 56 26Z" fill="#F9EBC8" stroke="#1C1917" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="48" cy="24" r="4.5" fill="#F9EBC8" stroke="#1C1917" stroke-width="1.6"/>
      <circle cx="58" cy="21" r="5" fill="#F9EBC8" stroke="#1C1917" stroke-width="1.6"/>
      <circle cx="68" cy="23" r="4.2" fill="#F9EBC8" stroke="#1C1917" stroke-width="1.6"/>
      <circle cx="75" cy="29" r="3.6" fill="#F9EBC8" stroke="#1C1917" stroke-width="1.6"/>
      <circle cx="79" cy="36" r="3" fill="#F9EBC8" stroke="#1C1917" stroke-width="1.5"/>
      <circle cx="57" cy="49" r="3.5" fill="#B8332A"/>
      <circle cx="57" cy="49" r="7.5" stroke="#B8332A" stroke-width="1.1" stroke-opacity="0.55"/>
      <circle cx="55" cy="68" r="2.8" fill="#246A46"/>
      <circle cx="56" cy="86" r="2.8" fill="#1E4E8C"/>
    `)
  };

  /* ==================== 2. 五行水墨圖騰 (5款) ==================== */
  const FIVE_ELEMENTS = {
    wood: wrapSvg('0 0 80 80', `
      <circle cx="40" cy="40" r="35" fill="#DCECE2" stroke="#246A46" stroke-width="1.6"/>
      <path d="M36 62V20M44 62V26" stroke="#246A46" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M33 36H39M33 49H39M41 42H47M41 54H47" stroke="#1C1917" stroke-width="1.5"/>
      <path d="M36 28C27 25 22 19 20 15C28 16 33 20 36 28Z" fill="#246A46" fill-opacity="0.65"/>
      <path d="M44 33C53 29 59 25 63 20C55 21 48 25 44 33Z" fill="#246A46" fill-opacity="0.5"/>
    `),
    fire: wrapSvg('0 0 80 80', `
      <circle cx="40" cy="40" r="35" fill="#F4DFDB" stroke="#B8332A" stroke-width="1.6"/>
      <path d="M40 16C48 28 56 35 56 47C56 56 49 63 40 63C31 63 24 56 24 47C24 38 30 31 34 25C35 31 39 32 40 16Z" fill="#B8332A" fill-opacity="0.22" stroke="#B8332A" stroke-width="2" stroke-linejoin="round"/>
      <path d="M40 35C44 41 47 45 47 50C47 54 44 57 40 57C36 57 33 54 33 50C33 45 37 41 40 35Z" fill="#9E7B2F" fill-opacity="0.55"/>
    `),
    earth: wrapSvg('0 0 80 80', `
      <circle cx="40" cy="40" r="35" fill="#F3E8CE" stroke="#9E7B2F" stroke-width="1.6"/>
      <path d="M16 56L32 30L44 46L52 35L64 56Z" fill="#9E7B2F" fill-opacity="0.25" stroke="#9E7B2F" stroke-width="2" stroke-linejoin="round"/>
      <path d="M14 56H66" stroke="#1C1917" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M26 42L32 36L37 42" stroke="#1C1917" stroke-width="1.3" stroke-linecap="round"/>
    `),
    metal: wrapSvg('0 0 80 80', `
      <circle cx="40" cy="40" r="35" fill="#EFECE4" stroke="#6B6257" stroke-width="1.6"/>
      <polygon points="40,16 57,33 57,53 40,64 23,53 23,33" fill="#FCF9F2" stroke="#1C1917" stroke-width="1.8"/>
      <path d="M40 16V64M23 33L57 53M57 33L23 53" stroke="#9E7B2F" stroke-width="1.3"/>
      <circle cx="40" cy="40" r="5" fill="#9E7B2F"/>
    `),
    water: wrapSvg('0 0 80 80', `
      <circle cx="40" cy="40" r="35" fill="#DCE6F2" stroke="#1E4E8C" stroke-width="1.6"/>
      <path d="M16 44C23 36 31 36 38 44C45 52 55 52 64 43" stroke="#1E4E8C" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M18 55C25 48 33 48 40 55C47 62 56 61 62 54" stroke="#1E4E8C" stroke-width="1.8" stroke-linecap="round" opacity="0.72"/>
      <path d="M26 32C32 27 40 27 46 32C51 36 56 35 60 32" stroke="#1C1917" stroke-width="1.4" stroke-linecap="round" opacity="0.55"/>
    `)
  };

  /* ==================== 3. 十天干自然意象插畫 (10款) ==================== */
  const HEAVENLY_STEMS = {
    '甲': { name: '甲木・參天古松', element: 'wood', svg: wrapSvg('0 0 72 72', `<circle cx="36" cy="36" r="32" fill="#DCECE2" stroke="#246A46" stroke-width="1.5"/><path d="M36 56V22M36 22L22 38H50L36 22ZM36 31L20 48H52L36 31Z" fill="#246A46" fill-opacity="0.22" stroke="#246A46" stroke-width="1.8" stroke-linejoin="round"/>`) },
    '乙': { name: '乙木・蘭草清藤', element: 'wood', svg: wrapSvg('0 0 72 72', `<circle cx="36" cy="36" r="32" fill="#DCECE2" stroke="#246A46" stroke-width="1.5"/><path d="M36 56C35 42 42 30 50 20M36 56C32 45 24 38 19 30M36 56C40 46 48 42 54 36" stroke="#246A46" stroke-width="2" stroke-linecap="round"/><circle cx="50" cy="20" r="3" fill="#B8332A"/>`) },
    '丙': { name: '丙火・旭日赤陽', element: 'fire', svg: wrapSvg('0 0 72 72', `<circle cx="36" cy="36" r="32" fill="#F4DFDB" stroke="#B8332A" stroke-width="1.5"/><circle cx="36" cy="36" r="12" fill="#B8332A" fill-opacity="0.25" stroke="#B8332A" stroke-width="2"/><path d="M36 14V20M36 52V58M14 36H20M52 36H58M21 21L25 25M47 47L51 51M51 21L47 25M25 47L21 51" stroke="#B8332A" stroke-width="1.8" stroke-linecap="round"/>`) },
    '丁': { name: '丁火・星燈燭火', element: 'fire', svg: wrapSvg('0 0 72 72', `<circle cx="36" cy="36" r="32" fill="#F4DFDB" stroke="#B8332A" stroke-width="1.5"/><path d="M36 16C41 24 44 29 44 34C44 39 40 42 36 42C32 42 28 39 28 34C28 29 31 24 36 16Z" fill="#B8332A" fill-opacity="0.28" stroke="#B8332A" stroke-width="1.8"/><rect x="31" y="43" width="10" height="13" rx="2" fill="#FCF9F2" stroke="#1C1917" stroke-width="1.6"/>`) },
    '戊': { name: '戊土・巍峨泰山', element: 'earth', svg: wrapSvg('0 0 72 72', `<circle cx="36" cy="36" r="32" fill="#F3E8CE" stroke="#9E7B2F" stroke-width="1.5"/><path d="M14 52L36 20L58 52Z" fill="#9E7B2F" fill-opacity="0.25" stroke="#9E7B2F" stroke-width="2" stroke-linejoin="round"/><path d="M29 31L36 37L43 31" stroke="#1C1917" stroke-width="1.4"/>`) },
    '己': { name: '己土・沃野良田', element: 'earth', svg: wrapSvg('0 0 72 72', `<circle cx="36" cy="36" r="32" fill="#F3E8CE" stroke="#9E7B2F" stroke-width="1.5"/><rect x="20" y="24" width="32" height="24" rx="4" fill="#FCF9F2" stroke="#9E7B2F" stroke-width="1.8"/><path d="M36 24V48M20 36H52" stroke="#9E7B2F" stroke-width="1.5"/>`) },
    '庚': { name: '庚金・百鍊玄劍', element: 'metal', svg: wrapSvg('0 0 72 72', `<circle cx="36" cy="36" r="32" fill="#EFECE4" stroke="#5A534A" stroke-width="1.5"/><path d="M36 14L41 44H31L36 14Z" fill="#FCF9F2" stroke="#1C1917" stroke-width="1.7"/><path d="M26 44H46M36 44V57" stroke="#9E7B2F" stroke-width="2.2" stroke-linecap="round"/>`) },
    '辛': { name: '辛金・琢玉明珠', element: 'metal', svg: wrapSvg('0 0 72 72', `<circle cx="36" cy="36" r="32" fill="#EFECE4" stroke="#9E7B2F" stroke-width="1.5"/><polygon points="36,16 52,32 36,56 20,32" fill="#FCF9F2" stroke="#9E7B2F" stroke-width="1.8"/><path d="M20 32H52M36 16L30 32L36 56L42 32Z" stroke="#1C1917" stroke-width="1.2" opacity="0.65"/>`) },
    '壬': { name: '壬水・奔騰江海', element: 'water', svg: wrapSvg('0 0 72 72', `<circle cx="36" cy="36" r="32" fill="#DCE6F2" stroke="#1E4E8C" stroke-width="1.5"/><path d="M14 36C21 26 29 26 36 36C43 46 51 46 58 36M14 48C21 40 29 40 36 48C43 56 51 56 58 48" stroke="#1E4E8C" stroke-width="2.2" stroke-linecap="round"/>`) },
    '癸': { name: '癸水・甘露清泉', element: 'water', svg: wrapSvg('0 0 72 72', `<circle cx="36" cy="36" r="32" fill="#DCE6F2" stroke="#1E4E8C" stroke-width="1.5"/><path d="M36 17C43 29 48 36 48 43C48 50 43 55 36 55C29 55 24 50 24 43C24 36 29 29 36 17Z" fill="#1E4E8C" fill-opacity="0.22" stroke="#1E4E8C" stroke-width="1.8"/>`) }
  };

  /* ==================== 4. 十二生肖與四象神獸徽章 ==================== */
  const ZODIAC_DATA = [
    { key: 'rat', label: '鼠', branch: '子', color: '#1E4E8C', bg: '#DCE6F2' },
    { key: 'ox', label: '牛', branch: '丑', color: '#9E7B2F', bg: '#F3E8CE' },
    { key: 'tiger', label: '虎', branch: '寅', color: '#246A46', bg: '#DCECE2' },
    { key: 'rabbit', label: '兔', branch: '卯', color: '#246A46', bg: '#DCECE2' },
    { key: 'dragon', label: '龍', branch: '辰', color: '#9E7B2F', bg: '#F3E8CE' },
    { key: 'snake', label: '蛇', branch: '巳', color: '#B8332A', bg: '#F4DFDB' },
    { key: 'horse', label: '馬', branch: '午', color: '#B8332A', bg: '#F4DFDB' },
    { key: 'goat', label: '羊', branch: '未', color: '#9E7B2F', bg: '#F3E8CE' },
    { key: 'monkey', label: '猴', branch: '申', color: '#5A534A', bg: '#EFECE4' },
    { key: 'rooster', label: '雞', branch: '酉', color: '#5A534A', bg: '#EFECE4' },
    { key: 'dog', label: '狗', branch: '戌', color: '#9E7B2F', bg: '#F3E8CE' },
    { key: 'pig', label: '豬', branch: '亥', color: '#1E4E8C', bg: '#DCE6F2' }
  ];

  function createSealMedallion(char, sub, color, bg) {
    return wrapSvg('0 0 80 80', `
      <circle cx="40" cy="40" r="35" fill="${bg}" stroke="${color}" stroke-width="1.8"/>
      <circle cx="40" cy="40" r="29" fill="none" stroke="${color}" stroke-width="1" stroke-dasharray="3 2.5" opacity="0.7"/>
      <rect x="22" y="20" width="36" height="40" rx="6" fill="#FCF9F2" stroke="${color}" stroke-width="1.4"/>
      <text x="40" y="45" text-anchor="middle" font-size="22" font-weight="800" fill="${color}" font-family="Noto Serif TC, serif">${char}</text>
      <text x="40" y="56" text-anchor="middle" font-size="9.5" font-weight="600" fill="#4A433C" font-family="Noto Sans TC, sans-serif">${sub}</text>
    `);
  }

  const ZODIAC_BADGES = {};
  ZODIAC_DATA.forEach(item => {
    ZODIAC_BADGES[item.key] = createSealMedallion(item.label, `${item.branch}位`, item.color, item.bg);
    ZODIAC_BADGES[item.label] = ZODIAC_BADGES[item.key];
    ZODIAC_BADGES[item.branch] = ZODIAC_BADGES[item.key];
  });

  const FOUR_BEASTS = {
    azureDragon: createSealMedallion('龍', '東・青龍', '#246A46', '#DCECE2'),
    whiteTiger: createSealMedallion('虎', '西・白虎', '#5A534A', '#EFECE4'),
    vermilionBird: createSealMedallion('雀', '南・朱雀', '#B8332A', '#F4DFDB'),
    blackTortoise: createSealMedallion('玄', '北・玄武', '#1E4E8C', '#DCE6F2')
  };

  /* ==================== 5. 二十四節氣羅盤 (動態高亮當令節氣) ==================== */
  const SOLAR_TERMS = [
    { name: '小寒', m: 1, d: 5 }, { name: '大寒', m: 1, d: 20 },
    { name: '立春', m: 2, d: 4 }, { name: '雨水', m: 2, d: 19 },
    { name: '驚蟄', m: 3, d: 5 }, { name: '春分', m: 3, d: 20 },
    { name: '清明', m: 4, d: 4 }, { name: '穀雨', m: 4, d: 20 },
    { name: '立夏', m: 5, d: 5 }, { name: '小滿', m: 5, d: 21 },
    { name: '芒種', m: 6, d: 5 }, { name: '夏至', m: 6, d: 21 },
    { name: '小暑', m: 7, d: 7 }, { name: '大暑', m: 7, d: 22 },
    { name: '立秋', m: 8, d: 7 }, { name: '處暑', m: 8, d: 23 },
    { name: '白露', m: 9, d: 7 }, { name: '秋分', m: 9, d: 23 },
    { name: '寒露', m: 10, d: 8 }, { name: '霜降', m: 10, d: 23 },
    { name: '立冬', m: 11, d: 7 }, { name: '小雪', m: 11, d: 22 },
    { name: '大雪', m: 12, d: 7 }, { name: '冬至', m: 12, d: 21 }
  ];

  function getCurrentSolarTerm(date) {
    const dt = date || new Date();
    const md = (dt.getMonth() + 1) * 100 + dt.getDate();
    let idx = SOLAR_TERMS.length - 1;
    for (let i = 0; i < SOLAR_TERMS.length; i++) {
      const tmd = SOLAR_TERMS[i].m * 100 + SOLAR_TERMS[i].d;
      if (md >= tmd) idx = i;
    }
    return { index: idx, term: SOLAR_TERMS[idx] };
  }

  function renderSolarTermCompass(date) {
    const current = getCurrentSolarTerm(date);
    const cx = 130, cy = 130, rOuter = 116, rMid = 84, rInner = 46;
    let ticks = '';
    SOLAR_TERMS.forEach((st, i) => {
      const angle = (i * 15 - 90) * Math.PI / 180;
      const x1 = cx + Math.cos(angle) * rMid;
      const y1 = cy + Math.sin(angle) * rMid;
      const x2 = cx + Math.cos(angle) * rOuter;
      const y2 = cy + Math.sin(angle) * rOuter;
      const tx = cx + Math.cos(angle + Math.PI / 24) * ((rMid + rOuter) / 2);
      const ty = cy + Math.sin(angle + Math.PI / 24) * ((rMid + rOuter) / 2);
      const isCur = i === current.index;
      ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isCur ? '#B8332A' : '#CBBBA0'}" stroke-width="${isCur ? '2' : '0.9'}"/>`;
      if (isCur || i % 2 === 0) {
        ticks += `<text x="${tx.toFixed(1)}" y="${(ty + 3.5).toFixed(1)}" text-anchor="middle" font-size="${isCur ? '10.5' : '8.5'}" font-weight="${isCur ? '800' : '600'}" fill="${isCur ? '#B8332A' : '#574F46'}" font-family="Noto Serif TC, serif">${st.name}</text>`;
      }
    });

    const ptrAngle = (current.index * 15 - 90 + 7.5) * Math.PI / 180;
    const px = cx + Math.cos(ptrAngle) * (rMid - 6);
    const py = cy + Math.sin(ptrAngle) * (rMid - 6);

    return wrapSvg('0 0 260 260', `
      <circle cx="${cx}" cy="${cy}" r="${rOuter}" fill="#FCF9F2" stroke="#9E7B2F" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="${rMid}" fill="#F7F3EA" stroke="#CBBBA0" stroke-width="1.3"/>
      <circle cx="${cx}" cy="${cy}" r="${rInner}" fill="#F4DFDB" fill-opacity="0.52" stroke="#B8332A" stroke-width="1.5"/>
      ${ticks}
      <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#B8332A" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4" fill="#B8332A"/>
      <circle cx="${cx}" cy="${cy}" r="28" fill="#FCF9F2" stroke="#9E7B2F" stroke-width="1.3"/>
      <text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="14" font-weight="800" fill="#B8332A" font-family="Noto Serif TC, serif">${current.term.name}</text>
      <text x="${cx}" y="${cy + 13}" text-anchor="middle" font-size="9" font-weight="600" fill="#6B6257">當令節氣</text>
    `);
  }

  /* ==================== 6. 八卦羅盤 ==================== */
  function renderBaguaCompass() {
    const trigrams = ['☰', '☱', '☲', '☳', '☴', '☵', '☶', '☷'];
    const names = ['乾', '兌', '離', '震', '巽', '坎', '艮', '坤'];
    const cx = 120, cy = 120;
    let ring = '';
    trigrams.forEach((sym, i) => {
      const ang = (i * 45 - 90) * Math.PI / 180;
      const sx = cx + Math.cos(ang) * 86;
      const sy = cy + Math.sin(ang) * 86;
      const nx = cx + Math.cos(ang) * 62;
      const ny = cy + Math.sin(ang) * 62;
      ring += `<text x="${sx.toFixed(1)}" y="${(sy + 5).toFixed(1)}" text-anchor="middle" font-size="16" fill="#1C1917">${sym}</text>`;
      ring += `<text x="${nx.toFixed(1)}" y="${(ny + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#9E7B2F" font-family="Noto Serif TC, serif">${names[i]}</text>`;
    });

    return wrapSvg('0 0 240 240', `
      <circle cx="${cx}" cy="${cy}" r="110" fill="#FCF9F2" stroke="#9E7B2F" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="102" fill="none" stroke="#D8C9AE" stroke-width="1" stroke-dasharray="3 3"/>
      <circle cx="${cx}" cy="${cy}" r="74" fill="#F7F3EA" stroke="#CBBBA0" stroke-width="1.2"/>
      <circle cx="${cx}" cy="${cy}" r="42" fill="#FCF9F2" stroke="#1C1917" stroke-width="1.6"/>
      <path d="M120 78A42 42 0 0 1 120 162A21 21 0 0 1 120 120A21 21 0 0 0 120 78Z" fill="#1C1917" fill-opacity="0.82"/>
      <circle cx="120" cy="99" r="5" fill="#FCF9F2"/>
      <circle cx="120" cy="141" r="5" fill="#B8332A"/>
      ${ring}
    `);
  }

  /* ==================== 7. 韓系圖文分鏡卡 & 守護處方小圖 ==================== */
  const STORY_ICONS = {
    compass: wrapSvg('0 0 48 48', `<circle cx="24" cy="24" r="21" fill="#F3E8CE" stroke="#9E7B2F" stroke-width="1.5"/><polygon points="24,9 29,24 24,39 19,24" fill="#B8332A" fill-opacity="0.22" stroke="#B8332A" stroke-width="1.5"/><circle cx="24" cy="24" r="3" fill="#B8332A"/>`),
    scroll: wrapSvg('0 0 48 48', `<circle cx="24" cy="24" r="21" fill="#DCE6F2" stroke="#1E4E8C" stroke-width="1.5"/><rect x="14" y="14" width="20" height="20" rx="3" fill="#FCF9F2" stroke="#1E4E8C" stroke-width="1.6"/><path d="M18 20H30M18 24H30M18 28H26" stroke="#1C1917" stroke-width="1.6" stroke-linecap="round"/>`),
    remedy: wrapSvg('0 0 48 48', `<circle cx="24" cy="24" r="21" fill="#DCECE2" stroke="#246A46" stroke-width="1.5"/><path d="M24 13C19 19 16 24 16 29C16 33.4 19.6 36 24 36C28.4 36 32 33.4 32 29C32 24 29 19 24 13Z" fill="#246A46" fill-opacity="0.22" stroke="#246A46" stroke-width="1.6"/><path d="M24 21V31M19 26H29" stroke="#246A46" stroke-width="1.8" stroke-linecap="round"/>`),
    energy: wrapSvg('0 0 48 48', `<circle cx="24" cy="24" r="21" fill="#F4DFDB" stroke="#B8332A" stroke-width="1.5"/><path d="M26 11L15 26H23L21 37L33 22H25L26 11Z" fill="#B8332A" fill-opacity="0.24" stroke="#B8332A" stroke-width="1.6" stroke-linejoin="round"/>`),
    clock: wrapSvg('0 0 48 48', `<circle cx="24" cy="24" r="21" fill="#F3E8CE" stroke="#9E7B2F" stroke-width="1.5"/><circle cx="24" cy="24" r="13" fill="#FCF9F2" stroke="#1C1917" stroke-width="1.5"/><path d="M24 16V24L30 27" stroke="#B8332A" stroke-width="1.8" stroke-linecap="round"/>`),
    shield: wrapSvg('0 0 48 48', `<circle cx="24" cy="24" r="21" fill="#F4DFDB" stroke="#B8332A" stroke-width="1.5"/><path d="M24 12L35 16V25C35 31 30 35 24 37C18 35 13 31 13 25V16L24 12Z" fill="#FCF9F2" stroke="#B8332A" stroke-width="1.6"/><path d="M24 19V25M24 29V29.5" stroke="#B8332A" stroke-width="2" stroke-linecap="round"/>`),
    lantern: wrapSvg('0 0 48 48', `<circle cx="24" cy="24" r="21" fill="#F3E8CE" stroke="#9E7B2F" stroke-width="1.5"/><ellipse cx="24" cy="24" rx="10" ry="12" fill="#B8332A" fill-opacity="0.2" stroke="#B8332A" stroke-width="1.6"/><path d="M20 12H28M20 36H28M24 12V36" stroke="#9E7B2F" stroke-width="1.5"/>`),
    tea: wrapSvg('0 0 48 48', `<circle cx="24" cy="24" r="21" fill="#DCECE2" stroke="#246A46" stroke-width="1.5"/><path d="M15 24H33C33 31 29 35 24 35C19 35 15 31 15 24Z" fill="#FCF9F2" stroke="#246A46" stroke-width="1.6"/><path d="M20 19C20 16 22 15 22 13M26 19C26 16 28 15 28 13" stroke="#9E7B2F" stroke-width="1.5" stroke-linecap="round"/>`)
  };

  /* ==================== 8. 耳廓工筆線描縮圖 (用於導覽/卡片/說明) ==================== */
  const EAR_GONGBI_MINI = TOOL_BADGES.ear;

  global.SiteIllustrations = {
    palette: PALETTE,
    toolBadges: TOOL_BADGES,
    fiveElements: FIVE_ELEMENTS,
    heavenlyStems: HEAVENLY_STEMS,
    zodiacBadges: ZODIAC_BADGES,
    fourBeasts: FOUR_BEASTS,
    storyIcons: STORY_ICONS,
    earMini: EAR_GONGBI_MINI,
    solarTerms: SOLAR_TERMS,
    getCurrentSolarTerm: getCurrentSolarTerm,
    renderSolarTermCompass: renderSolarTermCompass,
    renderBaguaCompass: renderBaguaCompass,
    /**
     * 輔助掛載函式：將指定插畫寫入節點
     */
    mount: function (selectorOrEl, svgMarkup) {
      const el = typeof selectorOrEl === 'string' ? document.querySelector(selectorOrEl) : selectorOrEl;
      if (el && svgMarkup) el.innerHTML = svgMarkup;
    }
  };
})(window);
