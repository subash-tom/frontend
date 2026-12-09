
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

import {
  HeaderRow,
  Title,
  Muted,
  Button,
  TaskGrid,
  Card,
  Badge,
  Row,
  Select,
  SecondaryButton,
  Empty,
  ErrorText,
} from "../styles";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const nav = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem("pulseworks_user") || "null"
  );

  const role = currentUser?.role || "user";

  const isAdmin = role === "admin";

  async function load() {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.get("/task/getAllTasks");

      setTasks(data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load tasks"
      );
    } finally {
      setLoading(false);
    }
  }

  async function status(id, nextStatus) {
    try {
      setError("");

      await api.patch(`/task/updateTaskStatus/${id}`, {
        status: nextStatus,
      });

      await load();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update task status"
      );
    }
  }

  async function remove(id) {
    try {
      setError("");

      await api.delete("/task/deleteTask", {
        data: {
          taskId: id,
        },
      });

      await load();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete task"
      );
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <HeaderRow>
        <div>
          <Title>{isAdmin ? "All Tasks" : "My Tasks"}</Title>
          <Muted>View and manage task progress.</Muted>
        </div>

        {isAdmin && (
          <Button onClick={() => nav("/tasks/create")}>
            + Create Task
          </Button>
        )}
      </HeaderRow>

      {error && <ErrorText>{error}</ErrorText>}

      {loading ? (
        <Empty>Loading tasks...</Empty>
      ) : tasks.length === 0 ? (
        <Empty>No tasks found.</Empty>
      ) : (
        <TaskGrid>
          {tasks.map((task) => (
            <Card key={task._id}>
              <Row>
                <Badge $type={task.priority}>
                  {task.priority?.toUpperCase()}
                </Badge>

                <Badge>
                  {task.status
                    ?.replace("-", " ")
                    .toUpperCase()}
                </Badge>
              </Row>

              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <Muted>
                Assigned to: {task.assignedTo?.name || "—"}
              </Muted>

              {isAdmin ? (
                <Row style={{ marginTop: 14 }}>
                  <SecondaryButton
                    onClick={() => remove(task._id)}
                  >
                    Delete
                  </SecondaryButton>
                </Row>
              ) : (
                <Row style={{ marginTop: 14 }}>
                  <Select
                    value={task.status}
                    onChange={(event) =>
                      status(task._id, event.target.value)
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">
                      In Progress
                    </option>
                    <option value="completed">
                      Completed
                    </option>
                  </Select>
                </Row>
              )}
            </Card>
          ))}
        </TaskGrid>
      )}
    </>
  );
}
