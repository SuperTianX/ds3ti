import type { QuizResult } from '@/types';

export const resultTypes: Record<string, QuizResult> = {
  // Type 1: Warrior-Explorer-Light-Jolly
  WELJ: {
    typeCode: 'WELJ',
    typeName: '灰烬薪王',
    typeNameEn: 'Ashen Lord',
    title: '传火的不死战士',
    description: '你是天生的领导者，如同灰烬人一般，怀揣着传火的使命踏上征程。你勇于正面战斗，不惧探索未知的领域，内心燃烧着对光明的信念，并愿意与同伴并肩作战。你是洛斯里克城墙前那个挺身而出的人——即使知道前路艰险，依然愿意与同伴一起面对深渊。',
    strengths: [
      '天生的团队领袖，能激励他人前行',
      '面对挑战勇往直前，从不退缩',
      '对未知保持好奇心与敬畏',
      '在团队中既是战力核心也是精神支柱',
    ],
    weaknesses: [
      '可能过度承担不属于自己的责任',
      '对黑暗的容忍度较低，容易理想化',
      '有时过于依赖团队而忽视个人成长',
    ],
    matchedCharacters: [
      {
        name: '灰烬人',
        nameEn: 'Ashen One',
        description: '从墓地中苏醒的不死战士，承载着传火的宿命，一路与同伴并肩前行。',
      },
      {
        name: '太阳长男',
        nameEn: 'Nameless King',
        description: '曾经坚守光明与信仰的战士，即使付出代价也坚持自己的信念。',
      },
    ],
    compatibleTypes: ['WELJ', 'SELJ', 'WPLJ', 'WEDJ'],
    elementTheme: 'fire-gold',
    dimensionScores: [],
  },

  // Type 2: Warrior-Explorer-Dark-Solitary
  WEDO: {
    typeCode: 'WEDO',
    typeName: '深渊剑士',
    typeNameEn: 'Abyss Blade',
    title: '斩断黑暗的利刃',
    description: '你是独自面对深渊的战士，用剑刃斩断一切阻碍。你不畏惧黑暗，因为你深知其中的真相。你享受独处的时光，在孤独中磨练自己的技艺。你是那种在黑暗中依然能保持清醒的人，因为你的力量来自于内心的坚定。',
    strengths: [
      '独立作战能力极强',
      '面对困境保持冷静',
      '对目标专注且执着',
      '不依赖外界认可',
    ],
    weaknesses: [
      '难以接受他人帮助',
      '可能过度压抑情感',
      '有时显得冷漠疏离',
    ],
    matchedCharacters: [
      {
        name: '亚尔特留斯',
        nameEn: 'Artorias the Abysswalker',
        description: '深入深渊的骑士，独自对抗黑暗，即使被吞噬也从未放弃。',
      },
      {
        name: '奴隶骑士盖尔',
        nameEn: 'Slave Knight Gael',
        description: '独自踏上追寻黑暗灵魂之旅的骑士，为了画家的梦想而战斗到最后一刻。',
      },
    ],
    compatibleTypes: ['WEDO', 'SEDO', 'WEPJ', 'WEDO'],
    elementTheme: 'abyss-purple',
    dimensionScores: [],
  },

  // Type 3: Warrior-Explorer-Light-Jolly (duplicate fix - this should be WEPJ)
  WEPJ: {
    typeCode: 'WEPJ',
    typeName: '边境骑士',
    typeNameEn: 'Frontier Knight',
    title: '探索边界的守卫者',
    description: '你是游走在边缘的骑士，既坚守光明的信念，又对未知充满好奇。你乐于与志同道合者结伴而行，但也不忘自己的使命。你的剑为你的信念而挥，你的盾为你的同伴而举。',
    strengths: [
      '忠诚可靠，言出必行',
      '善于在团队中发挥作用',
      '对未知保持适度好奇',
      '能平衡理想与现实',
    ],
    weaknesses: [
      '有时过于循规蹈矩',
      '对突破舒适区犹豫不决',
      '可能在决策时过于保守',
    ],
    matchedCharacters: [
      {
        name: '洋葱骑士',
        nameEn: 'Siegward of Catarina',
        description: '信守承诺的骑士，即使身材矮小也从不放弃自己的骑士道。',
      },
    ],
    compatibleTypes: ['WEPJ', 'WPLJ', 'SELJ', 'SEPJ'],
    elementTheme: 'steel-blue',
    dimensionScores: [],
  },

  // Type 4: Warrior-Explorer-Dark-Solitary (duplicate fix - this should be WEPO)
  WEPO: {
    typeCode: 'WEPO',
    typeName: '无名巡礼者',
    typeNameEn: 'Nameless Pilgrim',
    title: '独行于边境的旅人',
    description: '你是独行的旅人，在黑暗中寻找自己的道路。你不相信空洞的承诺，只相信自己亲眼所见。你的旅途注定孤独，但你在孤独中找到了属于自己的力量。',
    strengths: [
      '极强的独立生存能力',
      '对危险有敏锐的直觉',
      '不受外界干扰',
      '善于自我反思',
    ],
    weaknesses: [
      '难以信任他人',
      '可能错过合作的机会',
      '有时过于悲观',
    ],
    matchedCharacters: [
      {
        name: '隆道尔的尤艾尔',
        nameEn: 'Yoel of Londor',
        description: '在黑暗中寻找道路的先知，理解黑暗宿命之人。',
      },
    ],
    compatibleTypes: ['WEPO', 'SEPO', 'WPPO', 'SPPO'],
    elementTheme: 'dark-gray',
    dimensionScores: [],
  },

  // Type 5: Warrior-Pilgrim-Light-Jolly
  WPLJ: {
    typeCode: 'WPLJ',
    typeName: '太阳战士',
    typeNameEn: 'Warrior of Sunlight',
    title: '赞美太阳的骑士',
    description: '你是索尔隆德的太阳战士，信奉光明与正义，以手中的剑守护同伴。你的目标明确——完成传火的使命，但在这条路上你从不独行。你相信团队合作的力量，相信光明的终将战胜黑暗。赞美太阳！',
    strengths: [
      '目标明确，执行力强',
      '团队中最可靠的伙伴',
      '乐观向上，感染身边的人',
      '坚守信念，不轻易动摇',
    ],
    weaknesses: [
      '对目标的执着可能让你忽视其他可能性',
      '有时过于乐观而低估风险',
      '不擅长处理灰色地带的问题',
    ],
    matchedCharacters: [
      {
        name: '太阳战士安德烈',
        nameEn: 'Solaire of Astora',
        description: '寻找自己太阳的战士，永远乐观，永远赞美太阳！',
      },
      {
        name: '防火女',
        nameEn: 'Fire Keeper',
        description: '始终守护着传火祭祀场，用温柔与信念支持着灰烬人。',
      },
    ],
    compatibleTypes: ['WPLJ', 'WELJ', 'WPDJ', 'SELJ'],
    elementTheme: 'sunlight-yellow',
    dimensionScores: [],
  },

  // Type 6: Warrior-Pilgrim-Dark-Solitary
  WPDO: {
    typeCode: 'WPDO',
    typeName: '黑炎使徒',
    typeNameEn: 'Darkflame Apostle',
    title: '执火向暗的殉道者',
    description: '你接受了黑暗的洗礼，却依然保留着内心的火焰。你独自前行，不是因为孤独，而是因为你选择了这条道路。你理解世界的残酷，但依然以自己的方式战斗着。',
    strengths: [
      '现实且坚韧',
      '不畏惧面对真相',
      '在逆境中依然坚持',
      '独立思考能力强',
    ],
    weaknesses: [
      '可能显得悲观主义',
      '不善于表达情感',
      '有时过于自我牺牲',
    ],
    matchedCharacters: [
      {
        name: '防火女（黑暗结局）',
        nameEn: 'Fire Keeper (Dark Ending)',
        description: '选择拥抱黑暗，但依然保留着对灰烬人的温柔。',
      },
    ],
    compatibleTypes: ['WPDO', 'SPDO', 'WEDO', 'SEDO'],
    elementTheme: 'dark-flame',
    dimensionScores: [],
  },

  // Type 7: Warrior-Pilgrim-Light-Jolly (duplicate fix - this should be WPPJ)
  WPPJ: {
    typeCode: 'WPPJ',
    typeName: '朝圣守卫',
    typeNameEn: 'Pilgrim Guardian',
    title: '守护朝圣之路的盾',
    description: '你是朝圣者的守护者，用自己的力量保护那些在旅途中的人。你相信光明和正义，但也明白这条路上需要牺牲。你是团队中的坚实后盾，让同伴能够安心前行。',
    strengths: [
      '保护他人的强烈意愿',
      '稳定可靠的性格',
      '善于营造安全感',
      '有责任感',
    ],
    weaknesses: [
      '可能过度保护他人',
      '有时缺乏冒险精神',
      '对变化适应较慢',
    ],
    matchedCharacters: [
      {
        name: '卡利姆的伊果',
        nameEn: 'Igor of Carim',
        description: '守护防火女的骑士，忠诚而坚定。',
      },
    ],
    compatibleTypes: ['WPPJ', 'SPPJ', 'WPLJ', 'SPLJ'],
    elementTheme: 'silver',
    dimensionScores: [],
  },

  // Type 8: Warrior-Pilgrim-Dark-Solitary (duplicate fix - this should be WPPO)
  WPPO: {
    typeCode: 'WPPO',
    typeName: '灰烬守望者',
    typeNameEn: 'Ashen Watcher',
    title: '静候传火的孤影',
    description: '你是传火祭祀场的守望者，静静地观察着一切。你不急于行动，而是在等待合适的时机。你接受世界的真相，既不盲目乐观，也不过度悲观。你在孤独中找到了自己的位置。',
    strengths: [
      '耐心和观察力强',
      '客观冷静',
      '善于等待时机',
      '独立自主',
    ],
    weaknesses: [
      '可能错过行动的最佳时机',
      '有时显得消极被动',
      '不善于主动争取',
    ],
    matchedCharacters: [
      {
        name: '祭祀场侍女',
        nameEn: 'Shrine Handmaid',
        description: '默默守护祭祀场的老人，见证着一代代灰烬人的来去。',
      },
    ],
    compatibleTypes: ['WPPO', 'SPPO', 'WEPO', 'SEPO'],
    elementTheme: 'ash-gray',
    dimensionScores: [],
  },

  // Type 9: Sorcerer-Explorer-Light-Jolly
  SELJ: {
    typeCode: 'SELJ',
    typeName: '密法贤者',
    typeNameEn: 'Sage of Sorceries',
    title: '以智谋火的学者',
    description: '你是追求知识的贤者，用智慧之光照亮前行的路。你乐于与他人分享你的发现，在交流中碰撞出新的火花。你相信知识应该被传播，而不是被独占。你的好奇心是你最大的财富。',
    strengths: [
      '学习能力强',
      '善于分析和总结',
      '乐于分享和帮助他人',
      '思维活跃，富有创意',
    ],
    weaknesses: [
      '可能过度追求完美',
      '有时忽视实际行动',
      '对简单重复的工作缺乏耐心',
    ],
    matchedCharacters: [
      {
        name: '欧贝克',
        nameEn: 'Orbeck of Vinheim',
        description: '追求魔法极致的学者，将一切献给知识的探求者。',
      },
    ],
    compatibleTypes: ['SELJ', 'WELJ', 'SEPJ', 'SPLJ'],
    elementTheme: 'magic-blue',
    dimensionScores: [],
  },

  // Type 10: Sorcerer-Explorer-Dark-Solitary
  SEDO: {
    typeCode: 'SEDO',
    typeName: '深渊学者',
    typeNameEn: 'Abyss Scholar',
    title: '窥探深渊的智者',
    description: '你如同大书库中的学者，追求着常人不敢触碰的知识。你用理智而非武力面对世界，在黑暗中寻找真相，习惯独自思考与探索。你对深渊的理解超越了恐惧——你看到了其中蕴含的真理与可能性。',
    strengths: [
      '独立思考能力极强，不随波逐流',
      '善于从不同角度分析问题',
      '面对黑暗和未知保持冷静',
      '拥有深刻的洞察力和战略思维',
    ],
    weaknesses: [
      '可能过度沉浸在自己的世界中',
      '不擅长团队合作和社交互动',
      '有时会因过度分析而错失行动时机',
    ],
    matchedCharacters: [
      {
        name: '欧贝克（黑魔法路线）',
        nameEn: 'Orbeck (Dark Magic Route)',
        description: '为了追求极致魔法，不惜触碰禁忌的学者。',
      },
      {
        name: '结晶老者',
        nameEn: 'Crystal Sage',
        description: '痴迷于结晶魔法，最终被知识吞噬的贤者。',
      },
    ],
    compatibleTypes: ['SEDO', 'WEDO', 'SEPO', 'SEDJ'],
    elementTheme: 'abyss-purple',
    dimensionScores: [],
  },

  // Type 11: Sorcerer-Explorer-Light-Jolly (duplicate fix - this should be SEPJ)
  SEPJ: {
    typeCode: 'SEPJ',
    typeName: '幻光旅者',
    typeNameEn: 'Phantasm Traveler',
    title: '追寻秘法的漫游者',
    description: '你是追寻秘法的旅者，用知识和好奇引导你的旅途。你享受与志同道合者的交流，在分享中发现新的可能。你的旅途充满惊喜，因为你永远不知道下一个转角会遇到什么。',
    strengths: [
      '适应能力强',
      '善于与人交流',
      '好奇心驱动学习',
      '富有探索精神',
    ],
    weaknesses: [
      '可能注意力分散',
      '有时缺乏深度钻研',
      '对承诺有些犹豫',
    ],
    matchedCharacters: [
      {
        name: '魔法师弗林特',
        nameEn: 'Farron Mage',
        description: '在法兰不死队中追求魔法的学者。',
      },
    ],
    compatibleTypes: ['SEPJ', 'SELJ', 'WEPJ', 'SPPJ'],
    elementTheme: 'arcane',
    dimensionScores: [],
  },

  // Type 12: Sorcerer-Explorer-Dark-Solitary (duplicate fix - this should be SEPO)
  SEPO: {
    typeCode: 'SEPO',
    typeName: '禁忌研究者',
    typeNameEn: 'Forbidden Researcher',
    title: '孤身探究真理之人',
    description: '你是孤独的真理追求者，为了知识可以付出一切。你不介意触碰禁忌，因为你知道真理往往隐藏在禁忌之中。你的研究之路注定孤独，但你甘之如饴。',
    strengths: [
      '专注且执着',
      '不受传统束缚',
      '有独创性',
      '能在孤独中找到力量',
    ],
    weaknesses: [
      '可能走向极端',
      '忽视人际关系',
      '有时过于偏执',
    ],
    matchedCharacters: [
      {
        name: '深渊监视者',
        nameEn: 'Abyss Watchers',
        description: '为了对抗深渊而研究深渊，最终被深渊侵蚀的战士。',
      },
    ],
    compatibleTypes: ['SEPO', 'WEPO', 'SEDO', 'SPDO'],
    elementTheme: 'forbidden-red',
    dimensionScores: [],
  },

  // Type 13: Sorcerer-Pilgrim-Light-Jolly
  SPLJ: {
    typeCode: 'SPLJ',
    typeName: '圣典术士',
    typeNameEn: 'Cleric Scholar',
    title: '以圣光施法的祭司',
    description: '你是信仰与智慧的结合体，用圣光引导你的法术。你相信知识应该服务于信仰，而信仰需要知识的支撑。你乐于帮助他人，用你的智慧和法术为他人带来光明和希望。',
    strengths: [
      '信念坚定',
      '善于帮助他人',
      '知识与信仰并重',
      '有治愈和辅助能力',
    ],
    weaknesses: [
      '有时过于理想化',
      '对异见容忍度低',
      '可能显得教条',
    ],
    matchedCharacters: [
      {
        name: '祭司伊莉娜',
        nameEn: 'Irina of Carim',
        description: '被派来学习奇迹的祭司，虽然失明但信念坚定。',
      },
    ],
    compatibleTypes: ['SPLJ', 'WPLJ', 'SELJ', 'SPPJ'],
    elementTheme: 'holy-gold',
    dimensionScores: [],
  },

  // Type 14: Sorcerer-Pilgrim-Dark-Solitary
  SPDO: {
    typeCode: 'SPDO',
    typeName: '暗月隐士',
    typeNameEn: 'Darkmoon Hermit',
    title: '隐居暗月的观星者',
    description: '你是隐居的智者，在暗月的光芒下观察着世界。你追求的是更高层次的理解，而不是世俗的认可。你的孤独不是痛苦，而是一种选择——你选择在安静中思考宇宙的奥秘。',
    strengths: [
      '深邃的思考能力',
      '独立自主',
      '对事物有独到见解',
      '能忍受孤独',
    ],
    weaknesses: [
      '与世隔绝',
      '有时过于超然',
      '不善于表达',
    ],
    matchedCharacters: [
      {
        name: '暗月之剑',
        nameEn: 'Blade of the Darkmoon',
        description: '在暗月的指引下审判罪恶的隐士。',
      },
    ],
    compatibleTypes: ['SPDO', 'WPDO', 'SEDO', 'SPPO'],
    elementTheme: 'darkmoon-blue',
    dimensionScores: [],
  },

  // Type 15: Sorcerer-Pilgrim-Light-Jolly (duplicate fix - this should be SPPJ)
  SPPJ: {
    typeCode: 'SPPJ',
    typeName: '神殿学者',
    typeNameEn: 'Temple Scholar',
    title: '守护神殿的智者',
    description: '你是神殿中的学者，用知识守护信仰。你相信传统和价值，但也明白它们需要与时俱进。你在团队中扮演着智者的角色，用你的智慧和经验为他人指引方向。',
    strengths: [
      '尊重传统',
      '有教导他人的能力',
      '稳定可靠',
      '善于整合资源',
    ],
    weaknesses: [
      '有时过于保守',
      '对变革有些抗拒',
      '可能显得唠叨',
    ],
    matchedCharacters: [
      {
        name: '祭祀场侍女',
        nameEn: 'Shrine Handmaid',
        description: '用经验和智慧为灰烬人提供帮助的老人。',
      },
    ],
    compatibleTypes: ['SPPJ', 'WPPJ', 'SPLJ', 'SELJ'],
    elementTheme: 'temple-gold',
    dimensionScores: [],
  },

  // Type 16: Sorcerer-Pilgrim-Dark-Solitary
  SPPO: {
    typeCode: 'SPPO',
    typeName: '环印隐者',
    typeNameEn: 'Ringed Hermit',
    title: '环印城的孤独智者',
    description: '你是环印城的隐者，在世界尽头思考着存在的意义。你接受了世界的终结，但不是以绝望的方式，而是以一种超然的平静。你的智慧来自于你对一切的接受——包括终结本身。',
    strengths: [
      '超然且平静',
      '对终结有深刻理解',
      '独立思考',
      '不受外界干扰',
    ],
    weaknesses: [
      '可能显得冷漠',
      '缺乏行动力',
      '有时过于虚无主义',
    ],
    matchedCharacters: [
      {
        name: '环印城的画家女孩',
        nameEn: 'Painter Girl of the Ringed City',
        description: '在世界的尽头等待，梦想着绘制一个温暖的新世界的孤独女孩。',
      },
    ],
    compatibleTypes: ['SPPO', 'WPPO', 'SEPO', 'SPDO'],
    elementTheme: 'ringed-city',
    dimensionScores: [],
  },
};
