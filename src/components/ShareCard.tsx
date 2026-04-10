import { useRef, useCallback } from 'react';
import html2canvas from 'html2canvas';
import type { QuizResult } from '@/types';
import TypeBadge from './TypeBadge';
import './ShareCard.css';

interface ShareCardProps {
  result: QuizResult;
}

export default function ShareCard({ result }: ShareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const downloadImage = useCallback(async () => {
    if (!cardRef.current) return;

    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: '#0a0a0c',
        scale: 2,
      });

      const link = document.createElement('a');
      link.download = `DS3TI-${result.typeCode}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Failed to generate image:', error);
    }
  }, [result.typeCode]);

  return (
    <div className="share-card-container">
      {/* Hidden card for rendering */}
      <div ref={cardRef} className="share-card">
        <div className="share-card-header">
          <h3>DS3TI</h3>
          <p>Dark Souls 3 Temperament Index</p>
        </div>

        <div className="share-card-type">
          <TypeBadge typeCode={result.typeCode} size="medium" />
          <h2>{result.typeName}</h2>
          <p>{result.title}</p>
        </div>

        <div className="share-card-scores">
          {result.dimensionScores.map((score) => (
            <div key={score.dimension} className="share-dimension">
              <span>{score.leftPole.label}</span>
              <div className="share-dimension-bar">
                <div
                  className="share-dimension-fill"
                  style={{
                    width: `${Math.max(score.leftPercent, score.rightPercent)}%`,
                  }}
                />
              </div>
              <span>{score.rightPole.label}</span>
            </div>
          ))}
        </div>

        <div className="share-card-footer">
          <p>扫码测试你的DS3TI类型</p>
        </div>
      </div>

      {/* Download button */}
      <button className="btn btn-primary mt-md" onClick={downloadImage}>
        下载分享卡片
      </button>
    </div>
  );
}
