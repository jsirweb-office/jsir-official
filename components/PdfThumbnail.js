'use client';
import { useState, useEffect } from 'react';

const PdfThumbnail = ({ pdfUrl, className }) => {
  const [thumbnailSrc, setThumbnailSrc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !pdfUrl) return;

    const renderPdf = async () => {
      try {
        setLoading(true);

        // 動的にpdfjs-distをインポート
        const pdfjsLib = await import('pdfjs-dist');

        // PDF.js workerの設定（publicフォルダから読み込み）
        pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf-worker/pdf.worker.min.mjs';

        const loadingTask = pdfjsLib.getDocument(pdfUrl);
        const pdf = await loadingTask.promise;
        const page = await pdf.getPage(1);

        const canvas = document.createElement('canvas');
        const viewport = page.getViewport({ scale: 1.5 });

        canvas.height = viewport.height;
        canvas.width = viewport.width;

        const renderContext = {
          canvasContext: canvas.getContext('2d'),
          viewport: viewport
        };

        await page.render(renderContext).promise;

        const thumbnailDataUrl = canvas.toDataURL('image/png');
        setThumbnailSrc(thumbnailDataUrl);
        setLoading(false);
      } catch (err) {
        console.error('Error rendering PDF:', err);
        setError(err);
        setLoading(false);
      }
    };

    renderPdf();
  }, [pdfUrl]);

  if (loading) {
    return (
      <div className={className} style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f0f0f0',
        minHeight: '400px'
      }}>
        <p>読み込み中...</p>
      </div>
    );
  }

  if (error || !thumbnailSrc) {
    return (
      <div className={className} style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f0f0f0',
        minHeight: '400px'
      }}>
        <p>プレビューを表示できません</p>
      </div>
    );
  }

  return (
    <img
      src={thumbnailSrc}
      alt="PDFプレビュー"
      className={className}
      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
    />
  );
};

export default PdfThumbnail;
