
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Task } from "@/types/Task";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const priorityColors = {
  high: "bg-red-500",
  medium: "bg-yellow-500",
  low: "bg-green-500",
};

export const TaskCard = ({ task, onEdit, onDelete }: TaskCardProps) => {
  const { id, title, description, priority, dueDate, isCompleted } = task;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Due Date: {dueDate}</span>
          <Badge className={`${priorityColors[priority]} text-white`}>{priority}</Badge>
        </div>
        <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Status:</span>
            <span className={`text-sm font-medium ${isCompleted === "completed" ? "text-green-600" : "text-red-600"}`}>
                {isCompleted}
            </span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button variant="outline" onClick={() => onEdit(task)}>Edit</Button>
        <Button variant="destructive" onClick={() => onDelete(id)}>Delete</Button>
      </CardFooter>
    </Card>
  );
};
