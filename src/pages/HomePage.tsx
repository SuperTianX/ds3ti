import { useNavigate } from 'react-router-dom';
import './HomePage.css';

export default function HomePage() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/quiz');
  };

  return (
    <div className="home-page">
      <div className="home-content">
        {/* Title */}
        <div className="home-title-section">
          <h1 className="home-title">DS3TI</h1>
          <p className="home-subtitle">Dark Souls 3 Temperament Index</p>
          <p className="home-chinese">黑暗之魂3 性格指数测试</p>
        </div>

        {/* Description */}
        <div className="home-description">
          <p>
            在传火祭祀场的营火旁，沉睡着一面能够映照灵魂深处的镜子。
          </p>
          <p>
            通过40道题目，探索你在黑暗之魂3世界中的性格倾向——
            <br />
            你是勇往直前的战士，还是运筹帷幄的法师？
            <br />
            是好奇探索的冒险者，还是专注使命的朝圣者？
            <br />
            是坚守光明的薪王，还是拥抱深渊的隐者？
            <br />
            是乐于合作的伙伴，还是独行的孤狼？
          </p>
        </div>

        {/* Features */}
        <div className="home-features">
          <div className="feature">
            <span className="feature-icon">⚔️</span>
            <h3>4个维度</h3>
            <p>战斗风格、探索倾向、信仰倾向、社交态度</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🔥</span>
            <h3>16种类型</h3>
            <p>每种类型都有独特的DS3主题名称和分析</p>
          </div>
          <div className="feature">
            <span className="feature-icon">📜</span>
            <h3>详细分析</h3>
            <p>优势、弱点、相似角色、兼容类型</p>
          </div>
        </div>

        {/* CTA */}
        <div className="home-cta">
          <button className="btn btn-primary btn-large" onClick={handleStart}>
            开始传火之旅
          </button>
          <p className="home-hint">约需5-8分钟</p>
        </div>
      </div>
    </div>
  );
}
