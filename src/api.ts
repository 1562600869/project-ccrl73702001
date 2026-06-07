export interface Task {
  id: string;
  title: string;
  assignee: string;
  status: "todo" | "in-progress" | "done";
}

export async function fetchTeamTasks(
  teamId: string
): Promise<{ tasks: Task[]; error: string | null }> {
  try {
    const res = await fetch(`/api/teams/${teamId}/tasks`);
    if (!res.ok) {
      throw new Error(`Request failed: ${res.status}`);
    }
    const tasks: Task[] = await res.json();
    return { tasks, error: null };
  } catch (e) {
    return { tasks: [], error: e instanceof Error ? e.message : "Unknown error" };
  }
}
