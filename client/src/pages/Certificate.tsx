import React, { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Download, Share2, Home } from 'lucide-react';
import { Link } from 'wouter';

interface CertificateProps {
  language: 'ar' | 'en';
  onLanguageChange: (lang: 'ar' | 'en') => void;
}

export default function Certificate({ language = 'ar', onLanguageChange = () => {} }: CertificateProps) {
  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';
  const [userName, setUserName] = useState('المسافر');
  const [completionDate, setCompletionDate] = useState(new Date());

  useEffect(() => {
    // Get user name from localStorage or use default
    const savedName = localStorage.getItem('userName');
    if (savedName) {
      setUserName(savedName);
    }
  }, []);

  const handleDownload = () => {
    const canvas = document.getElementById('certificate-canvas') as HTMLCanvasElement;
    if (canvas) {
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `certificate-${Date.now()}.png`;
      link.click();
    }
  };

  const handleShare = () => {
    const text = isArabic
      ? `لقد أكملت رحلة الهجرة النبوية على تطبيق على خطاه! 🎉`
      : `I completed the Prophet's Hijra journey on Ala Khutah! 🎉`;

    if (navigator.share) {
      navigator.share({
        title: isArabic ? 'شهادة الهجرة' : 'Hijra Certificate',
        text,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(text);
      alert(isArabic ? 'تم نسخ الرسالة' : 'Message copied');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900" dir={dir}>
      <Header language={language} onLanguageChange={onLanguageChange} />

      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {isArabic ? '🎉 مبروك! 🎉' : '🎉 Congratulations! 🎉'}
          </h1>
          <p className="text-xl text-amber-600 font-semibold">
            {isArabic
              ? 'لقد أكملت رحلة الهجرة النبوية بنجاح'
              : 'You have successfully completed the Prophet\'s Hijra journey'}
          </p>
        </div>
      </section>

      {/* الشهادة */}
      <section className="py-12 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {/* Canvas للشهادة */}
            <CertificateCanvas
              userName={userName}
              completionDate={completionDate}
              language={language}
            />

            {/* أزرار التحميل والمشاركة */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleDownload}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/50"
              >
                <Download size={20} />
                {isArabic ? 'تحميل الشهادة' : 'Download Certificate'}
              </button>

              <button
                onClick={handleShare}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-emerald-600/50"
              >
                <Share2 size={20} />
                {isArabic ? 'مشاركة' : 'Share'}
              </button>

              <Link href="/">
                <a className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-slate-600/50">
                  <Home size={20} />
                  {isArabic ? 'الرئيسية' : 'Home'}
                </a>
              </Link>
            </div>

            {/* معلومات الإنجاز */}
            <div className="mt-12 bg-slate-800/50 border border-amber-600/20 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">
                {isArabic ? 'إحصائيات الرحلة' : 'Journey Statistics'}
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">470</div>
                  <p className="text-gray-400 text-sm">
                    {isArabic ? 'كيلومتر' : 'Kilometers'}
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">8</div>
                  <p className="text-gray-400 text-sm">
                    {isArabic ? 'محطات' : 'Stations'}
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">8</div>
                  <p className="text-gray-400 text-sm">
                    {isArabic ? 'ألغاز' : 'Puzzles'}
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600 mb-2">41</div>
                  <p className="text-gray-400 text-sm">
                    {isArabic ? 'معالم' : 'Landmarks'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
}

interface CertificateCanvasProps {
  userName: string;
  completionDate: Date;
  language: 'ar' | 'en';
}

function CertificateCanvas({ userName, completionDate, language }: CertificateCanvasProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const isArabic = language === 'ar';

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    // Draw background gradient
    const gradient = ctx.createLinearGradient(0, 0, 800, 600);
    gradient.addColorStop(0, '#1e293b');
    gradient.addColorStop(1, '#0f172a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 800, 600);

    // Draw decorative border
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, 760, 560);

    // Draw inner border
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1;
    ctx.strokeRect(30, 30, 740, 540);

    // Draw decorative corners
    const cornerSize = 30;
    ctx.fillStyle = '#d97706';
    // Top-left
    ctx.fillRect(30, 30, cornerSize, 2);
    ctx.fillRect(30, 30, 2, cornerSize);
    // Top-right
    ctx.fillRect(770 - cornerSize, 30, cornerSize, 2);
    ctx.fillRect(768, 30, 2, cornerSize);
    // Bottom-left
    ctx.fillRect(30, 568, cornerSize, 2);
    ctx.fillRect(30, 568 - cornerSize, 2, cornerSize);
    // Bottom-right
    ctx.fillRect(770 - cornerSize, 568, cornerSize, 2);
    ctx.fillRect(768, 568 - cornerSize, 2, cornerSize);

    // Draw title
    ctx.font = 'bold 48px Arial';
    ctx.fillStyle = '#d97706';
    ctx.textAlign = 'center';
    ctx.fillText(isArabic ? 'شهادة إنجاز' : 'Certificate of Achievement', 400, 100);

    // Draw subtitle
    ctx.font = '24px Arial';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(isArabic ? 'مسار الهجرة النبوية' : 'The Prophet\'s Hijra Path', 400, 140);

    // Draw decorative line
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(150, 160);
    ctx.lineTo(650, 160);
    ctx.stroke();

    // Draw certificate text
    ctx.font = '18px Arial';
    ctx.fillStyle = '#e5e7eb';
    ctx.textAlign = 'center';

    const lines = isArabic
      ? [
          'هذه الشهادة تشهد بأن',
          userName,
          'قد أكمل بنجاح رحلة الهجرة النبوية',
          'من غار ثور إلى مسجد قباء',
          'وحل جميع الألغاز التاريخية',
          'مع إظهار فهم عميق للأحداث التاريخية',
        ]
      : [
          'This certificate certifies that',
          userName,
          'has successfully completed the journey of the Prophet\'s Hijra',
          'from Cave of Thawr to Masjid Quba',
          'and solved all historical puzzles',
          'demonstrating a deep understanding of historical events',
        ];

    let y = 220;
    lines.forEach((line) => {
      ctx.fillText(line, 400, y);
      y += 35;
    });

    // Draw date
    ctx.font = '16px Arial';
    ctx.fillStyle = '#9ca3af';
    const dateStr = completionDate.toLocaleDateString(isArabic ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    ctx.fillText(
      `${isArabic ? 'التاريخ:' : 'Date:'} ${dateStr}`,
      400,
      520
    );

    // Draw signature line
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(150, 550);
    ctx.lineTo(300, 550);
    ctx.stroke();

    ctx.font = '14px Arial';
    ctx.fillStyle = '#9ca3af';
    ctx.textAlign = 'center';
    ctx.fillText(isArabic ? 'التوقيع' : 'Signature', 225, 570);
  }, [userName, completionDate, isArabic]);

  return (
    <canvas
      id="certificate-canvas"
      ref={canvasRef}
      className="w-full max-w-2xl mx-auto border-4 border-amber-600/30 rounded-lg shadow-2xl shadow-amber-600/20"
    />
  );
}
