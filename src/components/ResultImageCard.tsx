import { useRef, useCallback } from 'react';
import type { QuizResult, DimensionScore } from '@/types';
import './ResultImageCard.css';

interface ResultImageCardProps {
  result: QuizResult;
}

// 为每种类型定义对应的DS3角色颜色主题
const typeThemes: Record<string, { 
  primary: string; 
  secondary: string; 
  accent: string; 
  character: string;
  symbol: string;
  bgPattern: string;
}> = {
  WELJ: { 
    primary: '#d4a843', 
    secondary: '#c75b1a', 
    accent: '#f5c542', 
    character: '灰烬薪王·灰烬人',
    symbol: 'sword',
    bgPattern: 'fire'
  },
  WEDO: { 
    primary: '#6b3fa0', 
    secondary: '#4a2080', 
    accent: '#8b5fd4', 
    character: '深渊剑士·亚尔特留斯',
    symbol: 'abyss',
    bgPattern: 'dark'
  },
  WEPJ: { 
    primary: '#4a6fa5', 
    secondary: '#2a4f85', 
    accent: '#6a8fc5', 
    character: '边境骑士·洋葱骑士',
    symbol: 'shield',
    bgPattern: 'steel'
  },
  WEPO: { 
    primary: '#4a4a5a', 
    secondary: '#2a2a3a', 
    accent: '#6a6a7a', 
    character: '无名巡礼者·尤艾尔',
    symbol: 'walker',
    bgPattern: 'mist'
  },
  WPLJ: { 
    primary: '#c9a227', 
    secondary: '#a98207', 
    accent: '#e9c247', 
    character: '太阳战士·索拉尔',
    symbol: 'sun',
    bgPattern: 'sunlight'
  },
  WPDO: { 
    primary: '#8b2500', 
    secondary: '#6b0500', 
    accent: '#ab4520', 
    character: '黑炎使徒·黑暗防火女',
    symbol: 'darkflame',
    bgPattern: 'darkfire'
  },
  WPPJ: { 
    primary: '#a0a0a0', 
    secondary: '#808080', 
    accent: '#c0c0c0', 
    character: '朝圣守卫·伊果',
    symbol: 'crest',
    bgPattern: 'silver'
  },
  WPPO: { 
    primary: '#605848', 
    secondary: '#403828', 
    accent: '#807868', 
    character: '灰烬守望者·祭祀场侍女',
    symbol: 'eye',
    bgPattern: 'ash'
  },
  SELJ: { 
    primary: '#3a5a8c', 
    secondary: '#1a3a6c', 
    accent: '#5a7aac', 
    character: '密法贤者·欧贝克',
    symbol: 'scroll',
    bgPattern: 'magic'
  },
  SEDO: { 
    primary: '#6b3fa0', 
    secondary: '#4b1f80', 
    accent: '#8b5fc0', 
    character: '深渊学者·结晶老者',
    symbol: 'crystal',
    bgPattern: 'crystal'
  },
  SEPJ: { 
    primary: '#7a5a8c', 
    secondary: '#5a3a6c', 
    accent: '#9a7aac', 
    character: '幻光旅者·法兰不死队',
    symbol: 'wolf',
    bgPattern: 'phantom'
  },
  SEPO: { 
    primary: '#8b2500', 
    secondary: '#6b0500', 
    accent: '#ab4520', 
    character: '禁忌研究者·深渊监视者',
    symbol: 'flame',
    bgPattern: 'abyss'
  },
  SPLJ: { 
    primary: '#d4a843', 
    secondary: '#b48823', 
    accent: '#f4c863', 
    character: '圣典术士·伊莉娜',
    symbol: 'holy',
    bgPattern: 'miracle'
  },
  SPDO: { 
    primary: '#5a3a8c', 
    secondary: '#3a1a6c', 
    accent: '#7a5aac', 
    character: '暗月隐士·暗月之剑',
    symbol: 'moon',
    bgPattern: 'darkmoon'
  },
  SPPJ: { 
    primary: '#c9a227', 
    secondary: '#a98207', 
    accent: '#e9c247', 
    character: '神殿学者·隆道尔祭司',
    symbol: 'book',
    bgPattern: 'temple'
  },
  SPPO: { 
    primary: '#605848', 
    secondary: '#403828', 
    accent: '#807868', 
    character: '环印隐者·画家女孩',
    symbol: 'painting',
    bgPattern: 'painting'
  },
};

export default function ResultImageCard({ result }: ResultImageCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateImage = useCallback(async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 高清尺寸
    const width = 1080;
    const height = 1920;
    canvas.width = width;
    canvas.height = height;

    const theme = typeThemes[result.typeCode] || typeThemes['WELJ'];

    // 1. 绘制背景
    drawBackground(ctx, width, height, theme);

    // 2. 绘制装饰边框
    drawOrnateBorder(ctx, width, height, theme);

    // 3. 绘制标题区域
    drawHeader(ctx, width, theme);

    // 4. 绘制类型代码徽章
    drawTypeCodeBadge(ctx, width, 380, result.typeCode, theme);

    // 5. 绘制类型名称和称号
    drawTypeName(ctx, width, 540, result, theme);

    // 6. 绘制角色插画区域
    drawCharacterArt(ctx, width, 720, 450, theme, result);

    // 7. 绘制维度分析
    drawDimensionAnalysis(ctx, 120, 1250, 840, result.dimensionScores, theme);

    // 8. 绘制描述文字
    drawDescriptionText(ctx, 120, 1600, 840, result.description, theme);

    // 9. 绘制底部
    drawFooter(ctx, width, height, theme);

    // 下载图片
    try {
      const link = document.createElement('a');
      link.download = `DS3TI-${result.typeCode}-${result.typeName}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('生成图片失败:', error);
    }
  }, [result]);

  return (
    <div className="result-image-card">
      <canvas ref={canvasRef} style={{ display: 'none' }} />
      
      {/* 预览区域 */}
      <div className="image-preview">
        <div className="preview-info">
          <p>📸 点击下方按钮生成DS3风格的结果卡片</p>
          <p className="preview-hint">图片尺寸: 1080×1920，适合分享到社交媒体</p>
        </div>
      </div>

      <button className="btn btn-primary btn-large" onClick={generateImage}>
        🔥 生成结果卡片
      </button>
    </div>
  );
}

// 绘制背景
function drawBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  theme: any
) {
  // 基础渐变
  const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
  bgGradient.addColorStop(0, '#0a0a0c');
  bgGradient.addColorStop(0.3, '#12121a');
  bgGradient.addColorStop(0.7, '#0f0f17');
  bgGradient.addColorStop(1, '#0a0a0c');
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, width, height);

  // 纹理效果
  ctx.globalAlpha = 0.03;
  for (let i = 0; i < 2000; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const size = Math.random() * 2;
    ctx.fillStyle = theme.primary;
    ctx.fillRect(x, y, size, size);
  }
  ctx.globalAlpha = 1;
}

// 绘制装饰边框
function drawOrnateBorder(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  theme: any
) {
  const margin = 50;
  
  // 外框
  ctx.strokeStyle = theme.primary;
  ctx.lineWidth = 4;
  ctx.globalAlpha = 0.6;
  ctx.strokeRect(margin, margin, width - margin * 2, height - margin * 2);

  // 内框
  const innerMargin = 70;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.4;
  ctx.strokeRect(innerMargin, innerMargin, width - innerMargin * 2, height - innerMargin * 2);

  ctx.globalAlpha = 1;

  // 四角装饰
  const corners = [
    { x: margin, y: margin, angle: 0 },
    { x: width - margin, y: margin, angle: Math.PI / 2 },
    { x: width - margin, y: height - margin, angle: Math.PI },
    { x: margin, y: height - margin, angle: Math.PI * 1.5 },
  ];

  corners.forEach(({ x, y, angle }) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    
    // 角装饰
    ctx.fillStyle = theme.primary;
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(30, 0);
    ctx.lineTo(0, 30);
    ctx.closePath();
    ctx.fill();

    // 圆点
    ctx.beginPath();
    ctx.arc(0, 0, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  });

  ctx.globalAlpha = 1;
}

// 绘制标题
function drawHeader(
  ctx: CanvasRenderingContext2D,
  width: number,
  theme: any
) {
  // DS3TI 标题
  ctx.fillStyle = theme.primary;
  ctx.font = 'bold 96px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  // 文字阴影
  ctx.shadowColor = theme.primary;
  ctx.shadowBlur = 20;
  ctx.fillText('DS3TI', width / 2, 120);
  ctx.shadowBlur = 0;

  // 副标题
  ctx.fillStyle = '#a09880';
  ctx.font = '36px serif';
  ctx.fillText('Dark Souls 3 Temperament Index', width / 2, 190);

  // 分隔线
  ctx.strokeStyle = theme.primary;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.5;
  const lineWidth = 400;
  const lineY = 240;
  
  const lineGradient = ctx.createLinearGradient(
    (width - lineWidth) / 2, lineY,
    (width + lineWidth) / 2, lineY
  );
  lineGradient.addColorStop(0, 'transparent');
  lineGradient.addColorStop(0.5, theme.primary);
  lineGradient.addColorStop(1, 'transparent');
  
  ctx.strokeStyle = lineGradient;
  ctx.beginPath();
  ctx.moveTo((width - lineWidth) / 2, lineY);
  ctx.lineTo((width + lineWidth) / 2, lineY);
  ctx.stroke();

  ctx.globalAlpha = 1;
}

// 绘制类型代码徽章
function drawTypeCodeBadge(
  ctx: CanvasRenderingContext2D,
  width: number,
  y: number,
  code: string,
  theme: any
) {
  const boxWidth = 480;
  const boxHeight = 120;
  const x = (width - boxWidth) / 2;

  // 背景渐变
  const gradient = ctx.createLinearGradient(x, y, x + boxWidth, y);
  gradient.addColorStop(0, theme.secondary);
  gradient.addColorStop(0.3, theme.primary);
  gradient.addColorStop(0.7, theme.primary);
  gradient.addColorStop(1, theme.secondary);

  ctx.fillStyle = gradient;
  ctx.globalAlpha = 0.9;
  
  // 圆角矩形
  const radius = 10;
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + boxWidth - radius, y);
  ctx.quadraticCurveTo(x + boxWidth, y, x + boxWidth, y + radius);
  ctx.lineTo(x + boxWidth, y + boxHeight - radius);
  ctx.quadraticCurveTo(x + boxWidth, y + boxHeight, x + boxWidth - radius, y + boxHeight);
  ctx.lineTo(x + radius, y + boxHeight);
  ctx.quadraticCurveTo(x, y + boxHeight, x, y + boxHeight - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.fill();

  // 边框
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.globalAlpha = 1;

  // 文字
  ctx.fillStyle = '#0a0a0c';
  ctx.font = 'bold 80px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(code, width / 2, y + boxHeight / 2);
  ctx.textBaseline = 'alphabetic';
}

// 绘制类型名称
function drawTypeName(
  ctx: CanvasRenderingContext2D,
  width: number,
  y: number,
  result: QuizResult,
  theme: any
) {
  // 类型名称
  ctx.fillStyle = theme.primary;
  ctx.font = 'bold 88px serif';
  ctx.textAlign = 'center';
  ctx.fillText(result.typeName, width / 2, y);

  // 称号
  ctx.fillStyle = '#e8e0d0';
  ctx.font = 'italic 44px serif';
  ctx.fillText(result.title, width / 2, y + 70);
}

// 绘制角色插画
function drawCharacterArt(
  ctx: CanvasRenderingContext2D,
  width: number,
  y: number,
  height: number,
  theme: any,
  result: QuizResult
) {
  const centerX = width / 2;
  const centerY = y + height / 2;
  const radius = 180;

  // 外圈光晕
  ctx.strokeStyle = theme.primary;
  ctx.lineWidth = 6;
  ctx.globalAlpha = 0.4;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius + 20, 0, Math.PI * 2);
  ctx.stroke();

  // 内圈背景
  const circleGradient = ctx.createRadialGradient(
    centerX, centerY, 0,
    centerX, centerY, radius
  );
  circleGradient.addColorStop(0, theme.primary);
  circleGradient.addColorStop(0.6, theme.secondary);
  circleGradient.addColorStop(1, '#0a0a0c');

  ctx.fillStyle = circleGradient;
  ctx.globalAlpha = 0.25;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.fill();

  // 边框
  ctx.strokeStyle = theme.primary;
  ctx.lineWidth = 4;
  ctx.globalAlpha = 0.7;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.globalAlpha = 1;

  // 绘制符号/图标
  ctx.font = '140px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  const symbols: Record<string, string> = {
    WELJ: '⚔️', WEDO: '🗡️', WEPJ: '🛡️', WEPO: '🚶',
    WPLJ: '☀️', WPDO: '🔥', WPPJ: '⚜️', WPPO: '👁️',
    SELJ: '📜', SEDO: '🔮', SEPJ: '🐺', SEPO: '⚗️',
    SPLJ: '✨', SPDO: '🌙', SPPJ: '📖', SPPO: '🎨',
  };

  ctx.fillText(symbols[result.typeCode] || '🔥', centerX, centerY);
  ctx.textBaseline = 'alphabetic';

  // 角色名
  ctx.fillStyle = '#a09880';
  ctx.font = 'italic 36px serif';
  ctx.fillText(`—— ${theme.character} ——`, centerX, y + height + 50);
}

// 绘制维度分析
function drawDimensionAnalysis(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  scores: DimensionScore[],
  theme: any
) {
  // 标题
  ctx.fillStyle = theme.primary;
  ctx.font = 'bold 48px serif';
  ctx.textAlign = 'left';
  ctx.fillText('维度分析', x, y);

  // 分隔线
  ctx.strokeStyle = theme.primary;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.5;
  ctx.beginPath();
  ctx.moveTo(x, y + 15);
  ctx.lineTo(x + width, y + 15);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const barHeight = 50;
  const gap = 35;
  const startY = y + 60;

  scores.forEach((score) => {
    const barY = startY + scores.indexOf(score) * (barHeight + gap);
    const dominantPercent = Math.max(score.leftPercent, score.rightPercent);
    const isLeftDominant = score.leftPercent >= score.rightPercent;

    // 左侧标签
    ctx.fillStyle = isLeftDominant ? theme.primary : '#a09880';
    ctx.font = `${isLeftDominant ? 'bold ' : ''}32px serif`;
    ctx.textAlign = 'left';
    ctx.fillText(score.leftPole.label, x, barY + 35);

    // 右侧标签
    ctx.fillStyle = !isLeftDominant ? theme.primary : '#a09880';
    ctx.font = `${!isLeftDominant ? 'bold ' : ''}32px serif`;
    ctx.textAlign = 'right';
    ctx.fillText(score.rightPole.label, x + width, barY + 35);

    // 进度条背景
    ctx.fillStyle = '#1a1a24';
    ctx.fillRect(x + 100, barY + 10, width - 200, barHeight - 20);

    // 进度条填充
    const fillWidth = (width - 200) * (dominantPercent / 100);
    const gradient = ctx.createLinearGradient(
      x + 100, barY,
      x + 100 + fillWidth, barY
    );
    gradient.addColorStop(0, theme.secondary);
    gradient.addColorStop(0.5, theme.primary);
    gradient.addColorStop(1, theme.accent);

    ctx.fillStyle = gradient;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(x + 100, barY + 10, fillWidth, barHeight - 20);
    ctx.globalAlpha = 1;

    // 边框
    ctx.strokeStyle = theme.primary;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.5;
    ctx.strokeRect(x + 100, barY + 10, width - 200, barHeight - 20);
    ctx.globalAlpha = 1;

    // 百分比
    ctx.fillStyle = '#0a0a0c';
    ctx.font = 'bold 28px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${dominantPercent}%`, x + width / 2, barY + 38);
  });
}

// 绘制描述文字
function drawDescriptionText(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  text: string,
  theme: any
) {
  // 标题
  ctx.fillStyle = theme.primary;
  ctx.font = 'bold 40px serif';
  ctx.textAlign = 'left';
  ctx.fillText('性格解析', x, y);

  // 分隔线
  ctx.strokeStyle = theme.primary;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.5;
  ctx.beginPath();
  ctx.moveTo(x, y + 12);
  ctx.lineTo(x + width, y + 12);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // 描述文字
  ctx.fillStyle = '#e8e0d0';
  ctx.font = '30px serif';
  ctx.textAlign = 'left';

  const lineHeight = 50;
  const lines = wrapText(ctx, text, width);

  lines.slice(0, 4).forEach((line, index) => {
    ctx.fillText(line, x, y + 50 + index * lineHeight);
  });
}

// 绘制底部
function drawFooter(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  theme: any
) {
  const y = height - 120;

  // 分隔线
  ctx.strokeStyle = theme.primary;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.4;
  ctx.beginPath();
  ctx.moveTo(100, y);
  ctx.lineTo(width - 100, y);
  ctx.stroke();

  ctx.globalAlpha = 1;

  // 文字
  ctx.fillStyle = '#605848';
  ctx.font = '32px serif';
  ctx.textAlign = 'center';
  ctx.fillText('扫码测试你的DS3TI类型', width / 2, y + 50);
}

// 文字换行
function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const chars = text.split('');
  const lines: string[] = [];
  let currentLine = '';

  chars.forEach((char) => {
    const testLine = currentLine + char;
    const metrics = ctx.measureText(testLine);

    if (metrics.width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = char;
    } else {
      currentLine = testLine;
    }
  });

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}
