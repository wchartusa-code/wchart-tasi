'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  void error;
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50" dir="rtl">
      <div className="text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-2">حدث خطأ</h2>
        <p className="text-sm text-gray-500 mb-4">يرجى المحاولة مرة أخرى</p>
        <button
          onClick={() => reset()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
        >
          إعادة المحاولة
        </button>
      </div>
    </div>
  );
}
