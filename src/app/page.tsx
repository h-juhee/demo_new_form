'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [showNewClinicChoice, setShowNewClinicChoice] = useState(false);

  useEffect(() => {
    try {
      localStorage.removeItem('clinicfolio-v1-last-submission');
      Object.keys(localStorage).forEach((k) => {
        if (k.startsWith('clinicfolio-v1-submitted-') || k.startsWith('clinicfolio-v1-pin-')) {
          localStorage.removeItem(k);
        }
      });
    } catch {  }
  }, []);

  const handleNewClinic = () => {
    setShowNewClinicChoice(true);
  };

  return (
    <div className={"min-h-screen flex flex-col items-center justify-center bg-[#F8FAFC] px-6"}>
      <div className="w-full max-w-sm">

        <div className="text-center mb-12 animate-fade-in">
          <div className="w-16 h-16 bg-[#1E3A5F] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white text-2xl font-bold">C</span>
          </div>
          <h1 className="text-2xl font-bold text-[#1E3A5F]">클리닉노트</h1>
          <p className="text-sm text-[#6B7280] mt-2">거래처 미팅 데이터 수집</p>
        </div>


        {showNewClinicChoice ? (
          <div className="space-y-3 mb-8 animate-fade-in">
            <p className="text-center text-sm font-medium text-[#374151] mb-2">어떤 계약인가요?</p>
            <p className="text-center text-xs text-[#6B7280] mb-4">계약 유형을 고르면 필요한 질문만 보여드립니다.</p>
            <button
              onClick={() => router.push('/new-clinic?preset=marketing')}
              className="w-full p-4 bg-white border border-[#D1D5DB] rounded-xl text-left
                         hover:border-[#2563EB] active:scale-[0.98] transition-all"
            >
              <div className="font-semibold text-[#1E3A5F]">마케팅 계약</div>
              <div className="text-xs text-[#6B7280] mt-1">이미 홈페이지가 있는 경우 · 마케팅/바이럴만</div>
            </button>
            <button
              onClick={() => router.push('/new-clinic?preset=web')}
              className="w-full p-4 bg-white border border-[#D1D5DB] rounded-xl text-left
                         hover:border-[#2563EB] active:scale-[0.98] transition-all"
            >
              <div className="font-semibold text-[#1E3A5F]">홈페이지 계약</div>
              <div className="text-xs text-[#6B7280] mt-1">홈페이지 제작만 진행</div>
            </button>
            <button
              onClick={() => router.push('/new-clinic?preset=package')}
              className="w-full p-4 bg-[#2563EB] text-white rounded-xl text-left
                         hover:bg-[#1d4ed8] active:scale-[0.98] transition-all"
            >
              <div className="font-semibold">패키지 계약</div>
              <div className="text-xs text-blue-100 mt-1">모든 상품 (마케팅·바이럴·홈페이지·로고·영상)</div>
            </button>
            <button
              onClick={() => setShowNewClinicChoice(false)}
              className="w-full h-12 text-[#6B7280] text-sm hover:text-[#374151] transition-all"
            >
              ← 뒤로
            </button>
          </div>
        ) : (
          <div className="space-y-4 animate-fade-in-delay">
            <button
              onClick={handleNewClinic}
              className="w-full h-14 bg-[#2563EB] text-white rounded-xl font-semibold text-base
                         hover:bg-[#1d4ed8] active:scale-[0.98] transition-all
                         flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              신규개원
            </button>
            <button
              disabled
              className="w-full h-14 bg-white text-[#374151] border border-[#D1D5DB] rounded-xl
                         font-medium text-base opacity-50 pointer-events-none
                         flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              계약변경
            </button>
          </div>
        )}

        <nav className="mt-6 flex justify-center gap-5 text-sm font-semibold text-blue-700">
          <a href="/new-clinic/?preset=marketing&amp;sample=1">예시 양식 체험</a>
          <a href="/admin/schedule/">관리자 대시보드</a>
        </nav>
      </div>
    </div>
  );
}
