import type { QuizResult } from '@/types';
import './CharacterResultCard.css';

interface CharacterResultCardProps {
  result: QuizResult;
}

// 每种类型对应的DS3角色和详细信息
const characterData: Record<string, {
  characterName: string;
  characterNameEn: string;
  location: string;
  quote: string;
  description: string;
  traits: string[];
  imageGradient: string;
  symbol: string;
  color: string;
}> = {
  WELJ: {
    characterName: '灰烬人',
    characterNameEn: 'Ashen One (Player)',
    location: '不死人墓地',
    quote: '灰烬啊，成为火吧...',
    description: '从墓地中苏醒的不死战士，承载传火的宿命。即使屡战屡败，也从未放弃前行的勇气。你是天生的领袖，与同伴并肩作战，追寻着自己的使命。',
    traits: ['坚韧不拔', '天生领袖', '重视羁绊', '使命必达'],
    imageGradient: 'linear-gradient(135deg, #1a0f00 0%, #3d2800 50%, #0a0a0c 100%)',
    symbol: '⚔️',
    color: '#d4a843',
  },
  WEDO: {
    characterName: '亚尔特留斯',
    characterNameEn: 'Artorias the Abysswalker',
    location: '乌拉席露',
    quote: '哪怕被深渊吞噬，也要战斗到底...',
    description: '深入深渊的骑士，即使被黑暗侵蚀，也从未停止战斗。你独自面对黑暗，用剑刃守护信念，是孤独的勇士。',
    traits: ['孤胆英雄', '无畏勇气', '深渊意志', '悲壮宿命'],
    imageGradient: 'linear-gradient(135deg, #0a0015 0%, #2d1b4e 50%, #0a0a0c 100%)',
    symbol: '🗡️',
    color: '#6b3fa0',
  },
  WEPJ: {
    characterName: '洋葱骑士',
    characterNameEn: 'Siegward of Catarina',
    location: '卡塔利纳',
    quote: '嗯！我是卡塔利纳的齐格鲁德！',
    description: '信守承诺的骑士，即使身材矮小也从不放弃骑士道。你乐观豪迈，在黑暗中依然保持着自己的荣誉。',
    traits: ['信守承诺', '乐观豪迈', '骑士精神', '可靠伙伴'],
    imageGradient: 'linear-gradient(135deg, #001a1a 0%, #003d3d 50%, #0a0a0c 100%)',
    symbol: '🧅',
    color: '#4a6fa5',
  },
  WEPO: {
    characterName: '尤艾尔',
    characterNameEn: 'Yoel of Londor',
    location: '隆道尔',
    quote: '来，来，不死人都该来...',
    description: '在黑暗中寻找道路的先知，理解游魂的宿命。你独行于边境，在孤独中找到了属于自己的智慧。',
    traits: ['深邃洞察', '孤独行者', '宿命理解', '隐秘智慧'],
    imageGradient: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #0a0a0c 100%)',
    symbol: '👤',
    color: '#4a4a5a',
  },
  WPLJ: {
    characterName: '索拉尔',
    characterNameEn: 'Solaire of Astora',
    location: '索尔隆德',
    quote: '如果有一天你失去了理智，记得来找我...',
    description: '寻找自己太阳的战士，永远乐观，永远赞美太阳！你信奉光明与正义，是团队中最可靠的伙伴。',
    traits: ['乐观向上', '赞美太阳', '光明信仰', '可靠同伴'],
    imageGradient: 'linear-gradient(135deg, #1a1500 0%, #3d3200 50%, #0a0a0c 100%)',
    symbol: '☀️',
    color: '#c9a227',
  },
  WPDO: {
    characterName: '防火女（黑暗）',
    characterNameEn: 'Fire Keeper (Dark Ending)',
    location: '传火祭祀场',
    quote: '灰烬大人，你已经很努力了...',
    description: '选择拥抱黑暗的防火女，依然保留着对灰烬人的温柔。你接受了世界的残酷，但依然以自己的方式战斗。',
    traits: ['温柔坚定', '黑暗接纳', '默默守护', '深情厚意'],
    imageGradient: 'linear-gradient(135deg, #1a0500 0%, #3d0f00 50%, #0a0a0c 100%)',
    symbol: '🌑',
    color: '#8b2500',
  },
  WPPJ: {
    characterName: '伊果',
    characterNameEn: 'Eygon of Carim',
    location: '卡利姆',
    quote: '我可没有义务保护你...',
    description: '嘴上说着不在意，却始终以行动守护着他人。你是团队中的坚实后盾，让同伴能够安心前行。',
    traits: ['嘴硬心软', '坚定守护', '责任感强', '外冷内热'],
    imageGradient: 'linear-gradient(135deg, #0f0f0f 0%, #2a2a2a 50%, #0a0a0c 100%)',
    symbol: '🛡️',
    color: '#a0a0a0',
  },
  WPPO: {
    characterName: '祭祀场侍女',
    characterNameEn: 'Shrine Handmaid',
    location: '传火祭祀场',
    quote: '欢迎来到传火祭祀场...',
    description: '默默守护祭祀场的老人，见证着一代代灰烬人的来去。你在孤独中找到了自己的位置，静候传火的命运。',
    traits: ['默默守护', '经验丰富', '静观其变', '安然自若'],
    imageGradient: 'linear-gradient(135deg, #0a0a08 0%, #1a1a15 50%, #0a0a0c 100%)',
    symbol: '👵',
    color: '#605848',
  },
  SELJ: {
    characterName: '欧贝克',
    characterNameEn: 'Orbeck of Vinheim',
    location: '维海姆',
    quote: '我是欧贝克，只是个魔法师而已...',
    description: '追求魔法极致的学者，将一切献给知识的探求者。你用智慧之光照亮前行的路，乐于与他人分享发现。',
    traits: ['追求知识', '谦逊学者', '乐于分享', '智慧之光'],
    imageGradient: 'linear-gradient(135deg, #000a1a 0%, #001f3d 50%, #0a0a0c 100%)',
    symbol: '📚',
    color: '#3a5a8c',
  },
  SEDO: {
    characterName: '结晶老者',
    characterNameEn: 'Crystal Sage',
    location: '法兰要塞',
    quote: '知识...无尽的知识...',
    description: '痴迷于结晶魔法，最终被知识吞噬的贤者。你追求常人不敢触碰的知识，在黑暗中寻找真相。',
    traits: ['知识痴迷', '独立思考', '深渊探索', '禁忌追求'],
    imageGradient: 'linear-gradient(135deg, #0a0015 0%, #2d1b4e 50%, #0a0a0c 100%)',
    symbol: '💎',
    color: '#6b3fa0',
  },
  SEPJ: {
    characterName: '法兰不死队',
    characterNameEn: 'Abyss Watchers',
    location: '法兰要塞',
    quote: '吾等乃法兰不死队！',
    description: '为了对抗深渊而研究深渊的战士。你的旅途充满冒险，在分享中发现新的可能。',
    traits: ['冒险精神', '团队荣耀', '深渊对抗', '分享探索'],
    imageGradient: 'linear-gradient(135deg, #0f0515 0%, #2a0f3d 50%, #0a0a0c 100%)',
    symbol: '🐺',
    color: '#7a5a8c',
  },
  SEPO: {
    characterName: '深渊监视者',
    characterNameEn: 'Abyss Watchers (Corrupted)',
    location: '法兰要塞',
    quote: '深渊...无法遏制...',
    description: '为了追求极致而不惜触碰禁忌的战士。你的研究之路注定孤独，但你在孤独中找到了力量。',
    traits: ['禁忌触碰', '孤独研究', '极致追求', '偏执执着'],
    imageGradient: 'linear-gradient(135deg, #1a0500 0%, #3d0f00 50%, #0a0a0c 100%)',
    symbol: '🔥',
    color: '#8b2500',
  },
  SPLJ: {
    characterName: '伊莉娜',
    characterNameEn: 'Irina of Carim',
    location: '卡利姆',
    quote: '我愿意学习任何奇迹...',
    description: '被派来学习奇迹的祭司，虽然失明但信念坚定。你用圣光引导法术，为他人带来希望。',
    traits: ['信念坚定', '圣光引导', '温柔善良', '奇迹追求'],
    imageGradient: 'linear-gradient(135deg, #1a1500 0%, #3d3200 50%, #0a0a0c 100%)',
    symbol: '✨',
    color: '#d4a843',
  },
  SPDO: {
    characterName: '暗月之剑',
    characterNameEn: 'Blade of the Darkmoon',
    location: '暗月灵庙',
    quote: '在暗月的指引下审判罪恶...',
    description: '在暗月的指引下审判罪恶的隐士。你在安静中思考宇宙的奥秘，追求更高层次的理解。',
    traits: ['超然平静', '宇宙奥秘', '独立追求', '审判之眼'],
    imageGradient: 'linear-gradient(135deg, #0a0015 0%, #1a0a3d 50%, #0a0a0c 100%)',
    symbol: '🌙',
    color: '#5a3a8c',
  },
  SPPJ: {
    characterName: '隆道尔祭司',
    characterNameEn: 'Priestess of Londor',
    location: '隆道尔',
    quote: '游魂的命运早已注定...',
    description: '用经验和智慧为他人提供帮助的智者。你尊重传统，但也明白它们需要与时俱进。',
    traits: ['尊重传统', '教导他人', '智慧整合', '稳定可靠'],
    imageGradient: 'linear-gradient(135deg, #1a1500 0%, #3d3200 50%, #0a0a0c 100%)',
    symbol: '📖',
    color: '#c9a227',
  },
  SPPO: {
    characterName: '画家女孩',
    characterNameEn: 'Painter Girl of the Ringed City',
    location: '环印城',
    quote: '我在等待一个温暖的世界...',
    description: '在世界的尽头等待，梦想着绘制一个温暖的新世界的孤独女孩。你接受了世界的终结，但不是以绝望的方式。',
    traits: ['超然平静', '终结理解', '独立温暖', '梦想绘制'],
    imageGradient: 'linear-gradient(135deg, #0a0a08 0%, #1a1a15 50%, #0a0a0c 100%)',
    symbol: '🎨',
    color: '#605848',
  },
};

export default function CharacterResultCard({ result }: CharacterResultCardProps) {
  const character = characterData[result.typeCode] || characterData['WELJ'];

  return (
    <div className="character-result-card">
      {/* 角色插画区域 */}
      <div className="character-art" style={{ background: character.imageGradient }}>
        {/* 装饰边框 */}
        <div className="art-border" style={{ borderColor: character.color }}>
          {/* 角色符号 */}
          <div className="character-symbol" style={{ color: character.color }}>
            {character.symbol}
          </div>
          
          {/* 角色名称 */}
          <div className="character-name-overlay">
            <h3 className="character-name-cn">{character.characterName}</h3>
            <p className="character-name-en">{character.characterNameEn}</p>
          </div>
        </div>

        {/* 地点标签 */}
        <div className="location-tag" style={{ background: character.color }}>
          📍 {character.location}
        </div>
      </div>

      {/* 经典语录 */}
      <div className="character-quote" style={{ borderLeftColor: character.color }}>
        <p>"{character.quote}"</p>
      </div>

      {/* 类型信息 */}
      <div className="type-info">
        <div className="type-code" style={{ 
          background: `linear-gradient(90deg, ${character.color}40, ${character.color}80)`,
          borderColor: character.color 
        }}>
          {result.typeCode}
        </div>
        <h2 className="type-name" style={{ color: character.color }}>
          {result.typeName}
        </h2>
        <p className="type-title">{result.title}</p>
      </div>

      {/* 性格特征 */}
      <div className="character-traits">
        <h3>性格特征</h3>
        <div className="traits-grid">
          {character.traits.map((trait, index) => (
            <div 
              key={index} 
              className="trait-tag"
              style={{ 
                background: `${character.color}20`,
                borderColor: character.color 
              }}
            >
              {trait}
            </div>
          ))}
        </div>
      </div>

      {/* 维度分析 */}
      <div className="dimension-analysis">
        <h3>维度分析</h3>
        {result.dimensionScores.map((score) => {
          const dominantPercent = Math.max(score.leftPercent, score.rightPercent);
          const isLeftDominant = score.leftPercent >= score.rightPercent;
          
          return (
            <div key={score.dimension} className="dimension-item">
              <div className="dimension-labels">
                <span className={isLeftDominant ? 'dominant' : ''} style={isLeftDominant ? { color: character.color } : {}}>
                  {score.leftPole.label}
                </span>
                <span className={!isLeftDominant ? 'dominant' : ''} style={!isLeftDominant ? { color: character.color } : {}}>
                  {score.rightPole.label}
                </span>
              </div>
              <div className="dimension-bar-container">
                <div 
                  className="dimension-bar-fill"
                  style={{ 
                    width: `${dominantPercent}%`,
                    background: `linear-gradient(90deg, ${character.color}80, ${character.color})`
                  }}
                />
                <span className="dimension-percent">{dominantPercent}%</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 详细描述 */}
      <div className="character-description">
        <h3>性格解析</h3>
        <p>{character.description}</p>
      </div>

      {/* 优势与弱点 */}
      <div className="strengths-weaknesses">
        <div className="strengths-section">
          <h3>✨ 优势</h3>
          <ul>
            {result.strengths.map((strength, index) => (
              <li key={index}>{strength}</li>
            ))}
          </ul>
        </div>
        <div className="weaknesses-section">
          <h3>⚠️ 弱点</h3>
          <ul>
            {result.weaknesses.map((weakness, index) => (
              <li key={index}>{weakness}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* 兼容类型 */}
      <div className="compatible-types-section">
        <h3>兼容类型</h3>
        <div className="compatible-types-list">
          {result.compatibleTypes.map((typeCode) => (
            <div 
              key={typeCode} 
              className="compatible-type-item"
              style={{
                background: `${character.color}20`,
                borderColor: character.color
              }}
            >
              {typeCode}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
