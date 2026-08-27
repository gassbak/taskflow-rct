import PageHeader from "../../components/common/PageHeader";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";
import Select from "../../components/ui/Select";
import Input from "../../components/ui/Input";
import EmptyState from "../../components/ui/EmptyState";

function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Vue d'ensemble de vos projets et tâches."
        action={
          <Button>
            Nouveau projet
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 font-semibold text-slate-900">
            Composants
          </h2>

          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <Badge>Par défaut</Badge>
              <Badge variant="blue">En cours</Badge>
              <Badge variant="green">Terminé</Badge>
              <Badge variant="orange">Attention</Badge>
              <Badge variant="red">Urgent</Badge>
            </div>

            <ProgressBar
              value={72}
              label="Progression du projet"
            />

            <Input
                label="Nom du projet"
              placeholder="Ex: TaskFlow Pro"
              
            />

            <Select
              label="Priorité"
              options={[
                {
                  value: "low",
                  label: "Faible",
                },
                {
                  value: "medium",
                  label: "Moyenne",
                },
                {
                  value: "high",
                  label: "Haute",
                },
                {
                  value: "urgent",
                  label: "Urgente",
                },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;