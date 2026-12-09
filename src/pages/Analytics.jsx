import React, { useEffect, useState } from "react";
import api from "../services/api";
import { Title, Muted, Grid, Card, StatNumber } from "../styles";

export default function Analytics() {
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  async function loadAnalytics() {
    try {
      const { data: response } = await api.get("/task/getAllTaskStats");
      setData({
        total: response.data.totalTasks,
        pending: response.data.totalPendingTasks,
        inProgress: response.data.totalInProgressTasks,
        completed: response.data.totalCompletedTasks,
      });
    } catch (err) {
      console.error(err.response?.data?.message || err.message);
    }
  }

  useEffect(() => {
    loadAnalytics();
  }, []);

  return (
    <>
      <Title>Analytics</Title>
      <Muted>Simple overview of task progress.</Muted>
      <Grid style={{ marginTop: 20 }}>
        <Card>
          <Muted>Total</Muted>
          <StatNumber>{data.total}</StatNumber>
        </Card>
        <Card>
          <Muted>Pending</Muted>
          <StatNumber>{data.pending}</StatNumber>
        </Card>
        <Card>
          <Muted>In Progress</Muted>
          <StatNumber>{data.inProgress}</StatNumber>
        </Card>
        <Card>
          <Muted>Completed</Muted>
          <StatNumber>{data.completed}</StatNumber>
        </Card>
      </Grid>
    </>
  );
}
