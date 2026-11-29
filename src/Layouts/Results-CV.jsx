import { FiFileText, FiRotateCcw, FiDownload } from "react-icons/fi";
import ScoreCard from "../Components/ResultScore";
import ScoreBreakdown from "../Components/Scorebreakdown";
import AiSummary from "../Components/AiSummary";
import ResultTabs from "../Components/ResultsTabs";
import { useLocation, Navigate} from "react-router-dom";




export default function ResultPage() {

  const { state } = useLocation();



  if (!state?.result) {
    return <Navigate to="/Scanning-CV" replace />;
  }

  const { result } = state;


  const ext = result.fileName.split(".").pop().toUpperCase();

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F7FB] font-['Plus_Jakarta_Sans',system-ui,sans-serif] leading-[normal] text-[#0F172A] antialiased">

      <main className="flex-1 px-6 pb-[72px] pt-10">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-6">
          {/* Judul + tombol aksi */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FEE2E2] text-[12px] font-extrabold text-[#B91C1C]">
                {ext}
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <h1 className="m-0 text-[26px] font-extrabold tracking-[-0.02em]">Hasil scan CV</h1>
                <span className="text-[14px] text-[#64748B]">
                  {result.fileName} · Posisi: {result.role || "-"}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="/Scanning-CV"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D5D9E6] bg-white px-[18px] py-3 text-[15px] font-bold text-[#0F172A] transition-colors hover:bg-[#EEF2FF] hover:text-[#3730A3]"
              >
                <FiRotateCcw size={16} strokeWidth={2.4} />
                Scan ulang
              </a>

              <a href={result.downloadUrl}>
              <button
                type="button"
                className="inline-flex cursor-pointer min-h-11 items-center gap-2 rounded-xl bg-[#4F46E5] px-[18px] py-3
                 text-[15px] font-bold text-white transition-colors hover:bg-[#3730A3]"
              >
                <FiDownload size={16} strokeWidth={2.4} />
                Download laporan
              </button>
              </a>
            </div>
          </div>

          {/* Dua kolom: kiri skor, kanan ringkasan + tab */}
          <div className="flex flex-wrap items-start gap-6">
            <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-6">
              <ScoreCard score={result.score} label={result.scoreLabel} />
              <ScoreBreakdown items={result.breakdown} />
            </aside>

            <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
              <AiSummary text={result.summary} />
              <ResultTabs
                tips={result.tips}
                keywordsFound={result.keywordsFound}
                keywordsMissing={result.keywordsMissing}
                strengths={result.strengths}
              />
            </div>
          </div>
        </div>
      </main>

    </div>
  );
}