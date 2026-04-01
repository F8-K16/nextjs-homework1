"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-md border text-center space-y-4 max-w-md">
        <h2 className="text-xl font-semibold text-red-500">Có lỗi xảy ra 😢</h2>

        <p className="text-gray-600 text-sm">
          {error.message || "Không thể tải dữ liệu"}
        </p>

        <button
          onClick={() => reset()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Thử lại
        </button>
      </div>
    </div>
  );
}
