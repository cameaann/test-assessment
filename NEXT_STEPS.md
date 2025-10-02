
As I haven’t finished the "Change task status" feature yet, the next step would be to add a checkbox to the TaskCard for toggling a task’s status. The "in-progress" status is optional, and we can handle it later in edit mode.

I would extend the TaskCardProps interface by adding a new property:

toggleTaskCompletion: (taskId: string) => void;


In Index.tsx, I would pass the toggleTaskCompletion property down to the TaskCard.
In App.tsx, the toggleTaskCompletion method is already implemented.

After that, I would implement the Search functionality to filter tasks by priority or status.
For this, in Index.tsx I will:
Add states for statusFilter and priority filter:
  const [statusFilter, setStatusFilter] = useState<Status | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');

Add dropdowns for status and priority filters,
Add filter function to filter tasks depending on statusFilter or priorityFilter, or both.

const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const statusMatch = statusFilter === 'all' || task.isCompleted === statusFilter;
      const priorityMatch = priorityFilter === 'all' || task.priority === priorityFilter;
      return statusMatch && priorityMatch;
    });
  }, [tasks, statusFilter, priorityFilter]);

Add also function to clear filters to show all tasks.

    const clearFilters = () => {
    setStatusFilter('all');
    setPriorityFilter('all');
  };