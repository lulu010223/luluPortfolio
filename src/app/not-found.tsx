import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-shell flex min-h-screen flex-col items-start justify-center py-16">
      <p className="mb-4 text-sm font-medium uppercase tracking-[0.24em] text-zinc-500">
        404
      </p>
      <h1 className="text-4xl font-semibold text-white">
        페이지를 찾을 수 없습니다.
      </h1>
      <p className="mt-4 max-w-xl text-zinc-400">
        공개되지 않았거나 존재하지 않는 프로젝트입니다.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-zinc-200"
      >
        홈으로 돌아가기
      </Link>
    </main>
  );
}
