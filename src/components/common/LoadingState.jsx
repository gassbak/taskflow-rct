import Spinner from "../ui/Spinner";

function LoadingState({
  message = "Chargement...",
}) {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center">
      <Spinner size="lg" />

      <p className="mt-4 text-sm text-slate-500">
        {message}
      </p>
    </div>
  );
}

export default LoadingState;