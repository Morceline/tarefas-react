import { useNavigate, useSearchParams } from "react-router-dom";
import { ChevronLeft as ChevronLeftIcon } from "lucide-react";
import Title from "../components/Title";
import Button from "../components/Button";

function TasksPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  return (
    <div className="h-screen w-screen bg-slate-500 flex items-start justify-center p-6">
      <div className="w-[500px] space-y-4">
        <div className="flex justify-center relative items-center">
          <Button
            onClick={() => navigate(-1)}
            className="absolute left-0 top-0 bottom-0 text-slate-100 bg-transparent p-0"
          >
            <ChevronLeftIcon />
          </Button>
          <Title className="text-center">Detalhes da Tarefa</Title>
        </div>

        <div className="p-4 bg-slate-200 rounded-md">
          <h2 className="text-xl font-bold text-slate-600">{title}</h2>
          <p className="text-slate-600">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default TasksPage;
