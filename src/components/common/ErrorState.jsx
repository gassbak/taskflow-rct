import { AlertCircle, RefreshCw } from "lucide-react";
import Button from "../ui/Button";

function ErrorState({
  message = "Une erreur est survenue.",
  onRetry,
}) {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-500">
        <AlertCircle size={28} />
      </div>

      <h3 className="mt-4 text-base font-semibold text-slate-800">
        Impossible de charger les données
      </h3>

      <p className="mt-2 max-w-md text-sm text-slate-500">
        {message}
      </p>

      {onRetry && (
        <Button
          variant="outline"
          className="mt-5"
          onClick={onRetry}
        >
          <RefreshCw size={16} className="mr-2" />
          Réessayer
        </Button>
      )}
    </div>
  );
}

export default ErrorState;