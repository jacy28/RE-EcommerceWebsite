export default function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="p-4 border-2 border-red-500 text-red-600">
      <p>Something went wrong: {error.message}</p>
      <button className="mt-2 px-4 py-2 bg-red-500 text-white rounded" onClick={resetErrorBoundary}>
        Try again
      </button>
    </div>
  );
}
