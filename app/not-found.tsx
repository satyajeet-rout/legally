export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-2">404 - Page Not Found</h1>
      <p className="text-gray-600 mb-4">
        The page you are looking for does not exist.
      </p>
      <a href="/" className="text-primary underline hover:text-violet-800">
        Go back home
      </a>
    </div>
  );
}
