import type { Question } from '@/types';

export const questions: Question[] = [
  // ==================== COMBAT (战斗风格) ====================
  // left: 战士(Warrior), right: 法师(Sorcerer)

  {
    id: 1,
    dimension: 'combat',
    text: '面对强大的敌人时，你更倾向于直接冲上去近战，而不是站在远处寻找机会。',
    agreeDirection: 'left',
    loreHint: '如同不死人的本能，剑刃是最诚实的伙伴。',
  },
  {
    id: 2,
    dimension: 'combat',
    text: '你会花时间研究法术搭配和Buff组合，享受策略准备的乐趣。',
    agreeDirection: 'right',
    loreHint: '大书库的卷轴中藏着无尽的智慧。',
  },
  {
    id: 3,
    dimension: 'combat',
    text: '翻滚躲避比举盾格挡更能让你感到安全。',
    agreeDirection: 'left',
    loreHint: '卡利姆的盾固然可靠，但不死人的直觉更为致命。',
  },
  {
    id: 4,
    dimension: 'combat',
    text: '你会为了获得一把强力法术武器而去探索危险的区域。',
    agreeDirection: 'right',
    loreHint: '灵魂激流的力量值得一切冒险。',
  },
  {
    id: 5,
    dimension: 'combat',
    text: '面对群敌时，你更喜欢用大范围近战武器一次性解决。',
    agreeDirection: 'left',
    loreHint: '巨剑横扫，群敌退散。',
  },
  {
    id: 6,
    dimension: 'combat',
    text: '你相信力量胜过技巧，厚重的护甲和强力的武器才是王道。',
    agreeDirection: 'left',
    loreHint: '哈维尔的意志，坚如磐石。',
  },
  {
    id: 7,
    dimension: 'combat',
    text: '你更喜欢用远程法术或弓弩解决敌人，保持安全距离。',
    agreeDirection: 'right',
    loreHint: '从远处精准打击，是智者的选择。',
  },
  {
    id: 8,
    dimension: 'combat',
    text: '你享受近身搏斗的快感，风险与刺激并存。',
    agreeDirection: 'left',
    loreHint: '刀尖上跳舞，是不死人的浪漫。',
  },
  {
    id: 9,
    dimension: 'combat',
    text: '你会在战斗前准备好各种消耗品和法术，确保万无一失。',
    agreeDirection: 'right',
    loreHint: '准备充分者，方能立于不败之地。',
  },
  {
    id: 10,
    dimension: 'combat',
    text: '你认为最好的防御就是进攻，主动出击是最好的策略。',
    agreeDirection: 'left',
    loreHint: '进攻是最好的防守，这是战士的信条。',
  },

  // ==================== EXPLORATION (探索倾向) ====================
  // left: 探索者(Explorer), right: 朝圣者(Pilgrim)

  {
    id: 11,
    dimension: 'exploration',
    text: '你会花费大量时间探索每一条岔路，哪怕可能偏离主线很远。',
    agreeDirection: 'left',
    loreHint: '洛斯里克的高墙后，总有不为人知的秘密。',
  },
  {
    id: 12,
    dimension: 'exploration',
    text: '你认为完成主线目标比收集所有物品更重要。',
    agreeDirection: 'right',
    loreHint: '灰烬人的使命是传火，而非闲逛。',
  },
  {
    id: 13,
    dimension: 'exploration',
    text: '地图上的每个未知区域都会让你忍不住想要一探究竟。',
    agreeDirection: 'left',
    loreHint: '冷冽谷的深处，隐藏着伊鲁席尔的秘密。',
  },
  {
    id: 14,
    dimension: 'exploration',
    text: '你会优先打通通往Boss的最短路线，而不是四处闲逛。',
    agreeDirection: 'right',
    loreHint: '薪王的道路只有一条。',
  },
  {
    id: 15,
    dimension: 'exploration',
    text: '隐藏墙壁和秘密NPC是你最感兴趣的内容。',
    agreeDirection: 'left',
    loreHint: '每一面墙后都可能有新的命运。',
  },
  {
    id: 16,
    dimension: 'exploration',
    text: '你喜欢收集所有戒指、武器和装备，即使暂时用不上。',
    agreeDirection: 'left',
    loreHint: '收藏品中藏着世界的碎片。',
  },
  {
    id: 17,
    dimension: 'exploration',
    text: '你更关注如何高效地击败Boss，而不是探索地图的每个角落。',
    agreeDirection: 'right',
    loreHint: '传火之路，不容懈怠。',
  },
  {
    id: 18,
    dimension: 'exploration',
    text: '你会反复回到之前的区域，寻找遗漏的物品或路径。',
    agreeDirection: 'left',
    loreHint: '旧地重游，总有新发现。',
  },
  {
    id: 19,
    dimension: 'exploration',
    text: '你认为游戏的乐趣在于完成目标，而不是漫无目的地探索。',
    agreeDirection: 'right',
    loreHint: '目标明确，方能前行。',
  },
  {
    id: 20,
    dimension: 'exploration',
    text: '你愿意为了一个稀有道具而去挑战隐藏的强敌。',
    agreeDirection: 'left',
    loreHint: '珍寶总在险远处。',
  },

  // ==================== FAITH (信仰倾向) ====================
  // left: 光明(Light), right: 黑暗(Dark)

  {
    id: 21,
    dimension: 'faith',
    text: '你相信即使世界注定灭亡，也应努力去点燃最后的火焰。',
    agreeDirection: 'left',
    loreHint: '火之时代的余晖，仍值得守护。',
  },
  {
    id: 22,
    dimension: 'faith',
    text: '你接受黑暗是自然循环的一部分，不应过度抗拒。',
    agreeDirection: 'right',
    loreHint: '黑暗时代终将来临，这是游魂的宿命。',
  },
  {
    id: 23,
    dimension: 'faith',
    text: '在绝望的境地中，你依然选择相信希望和善意。',
    agreeDirection: 'left',
    loreHint: '太阳长男的信念，永不熄灭。',
  },
  {
    id: 24,
    dimension: 'faith',
    text: '你认为世界的本质是残酷的，接受这一点才能活下去。',
    agreeDirection: 'right',
    loreHint: '深海时代的黑暗中，唯有深渊理解一切。',
  },
  {
    id: 25,
    dimension: 'faith',
    text: '你愿意为了一个崇高的目标而牺牲自己的利益。',
    agreeDirection: 'left',
    loreHint: '薪王们曾以身为柴，延续火之时代。',
  },
  {
    id: 26,
    dimension: 'faith',
    text: '你相信每个人都有向善的一面，即使外表再可怕。',
    agreeDirection: 'left',
    loreHint: '防火女的温柔，照耀着灰烬人。',
  },
  {
    id: 27,
    dimension: 'faith',
    text: '你认为追求力量本身没有对错，关键在于如何使用。',
    agreeDirection: 'right',
    loreHint: '深渊之力，用之正则正。',
  },
  {
    id: 28,
    dimension: 'faith',
    text: '你更倾向于维护传统和秩序，而不是颠覆现有规则。',
    agreeDirection: 'left',
    loreHint: '传火祭祀场的钟声，延续着古老的传统。',
  },
  {
    id: 29,
    dimension: 'faith',
    text: '你认为打破旧秩序、建立新世界是必要的，即使过程充满痛苦。',
    agreeDirection: 'right',
    loreHint: '火已熄灭，黑暗将临，这是新的时代。',
  },
  {
    id: 30,
    dimension: 'faith',
    text: '你相信即使在最黑暗的时刻，也总有一线光明值得坚守。',
    agreeDirection: 'left',
    loreHint: '营火的光芒，是指引方向的希望。',
  },

  // ==================== SOCIAL (社交态度) ====================
  // left: 合作(Jolly), right: 独行(Solitary)

  {
    id: 31,
    dimension: 'social',
    text: '你更喜欢召唤其他玩家一起攻略Boss，享受合作的乐趣。',
    agreeDirection: 'left',
    loreHint: 'Jolly Cooperation! 这是不死人的默契。',
  },
  {
    id: 32,
    dimension: 'social',
    text: '你认为一个人挑战Boss才是对游戏最大的尊重。',
    agreeDirection: 'right',
    loreHint: '真正的传火者，独自踏上征途。',
  },
  {
    id: 33,
    dimension: 'social',
    text: '你会在留言中给其他玩家留下有用的提示。',
    agreeDirection: 'left',
    loreHint: '前有绝景！来自陌生人的善意。',
  },
  {
    id: 34,
    dimension: 'social',
    text: '你更喜欢沉浸在自己的游戏体验中，不太关注社区讨论。',
    agreeDirection: 'right',
    loreHint: '灰烬人的道路，注定孤独。',
  },
  {
    id: 35,
    dimension: 'social',
    text: '看到其他玩家的金色召唤符，你总会忍不住想要点下。',
    agreeDirection: 'left',
    loreHint: '金色的光芒意味着新的伙伴。',
  },
  {
    id: 36,
    dimension: 'social',
    text: '你乐于帮助新手玩家，分享自己的经验和技巧。',
    agreeDirection: 'left',
    loreHint: '老不死人的指引，是新人最好的礼物。',
  },
  {
    id: 37,
    dimension: 'social',
    text: '你更喜欢独自享受游戏的氛围，不被他人打扰。',
    agreeDirection: 'right',
    loreHint: '一个人的朝圣，是与自己的对话。',
  },
  {
    id: 38,
    dimension: 'social',
    text: '你会因为游戏中的团队合作而感受到温暖和归属感。',
    agreeDirection: 'left',
    loreHint: '并肩作战的羁绊，是最珍贵的财富。',
  },
  {
    id: 39,
    dimension: 'social',
    text: '你认为独立完成挑战带来的成就感是合作无法比拟的。',
    agreeDirection: 'right',
    loreHint: '孤身战胜强敌，那刻的荣耀无可替代。',
  },
  {
    id: 40,
    dimension: 'social',
    text: '你愿意为了帮助朋友而放下自己的进度。',
    agreeDirection: 'left',
    loreHint: '朋友的需要，就是最高优先级的任务。',
  },
];
