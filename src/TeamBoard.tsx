import React, { useEffect, useState, useRef, useCallback } from "react";
import { fetchTeamTasks, Task } from "./api";

interface TeamBoardProps {
  teamId: string;
}

export default function TeamBoard({ teamId }: TeamBoardProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const fetchIdRef = useRef(0);

  const loadTasks = useCallback(async () => {
    const id = ++fetchIdRef.current;
    setLoading(true);
    setError(null);

    const result = await fetchTeamTasks(teamId);

    // Race condition guard: ignore stale responses
    if (id !== fetchIdRef.current) return;

    setTasks(result.tasks);
    setError(result.error);
    setLoading(false);
  }, [teamId]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  if (loading) return <div className="team-board-loading">Loading tasks...</div>;

  if (error) {
    return (
      <div className="team-board-error">
        <p>Error: {error}</p>
        <button onClick={loadTasks}>Retry</button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return <div className="team-board-empty">No tasks found for this team.</div>;
  }

  return (
    <div className="team-board">
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <strong>{task.title}</strong> — {task.assignee} [{task.status}]
          </li>
        ))}
      </ul>
    </div>
  );
}
