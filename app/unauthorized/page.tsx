export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-lg text-center">
        <h1 className="text-5xl font-bold mb-4">
          403
        </h1>

        <h2 className="text-2xl font-semibold mb-4">
          Unauthorized
        </h2>

        <p className="text-gray-500">
          You do not have
          permission to access
          this page.
        </p>
      </div>
    </div>
  );
}