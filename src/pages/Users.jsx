
import React, { useEffect, useState } from "react";
import api from "../services/api";

import {
  Title,
  Muted,
  Card,
  Form,
  Field,
  Input,
  Button,
  Table,
  TableRow,
  DangerButton,
  SecondaryButton,
  ErrorText,
} from "../styles";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const currentUser = JSON.parse(
    localStorage.getItem("pulseworks_user") || "null"
  );

  const isAdmin = currentUser?.role === "admin";

  async function load() {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.get("/user/getAllUsers");

      setUsers(data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load users"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function change(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function add(event) {
    event.preventDefault();
    setError("");

    try {
      await api.post("/user/createUser", {
        name: form.name,
        email: form.email,
        password: form.password,
      });

      setForm({
        name: "",
        email: "",
        password: "",
      });

      await load();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create user"
      );
    }
  }

  async function block(id, status) {
    setError("");

    try {
      await api.patch(
        `/user/${status ? "blockUser" : "unblockUser"}/${id}`
      );

      await load();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to change user status"
      );
    }
  }

  async function del(id) {
    setError("");

    try {
      await api.delete("/user/deleteUser", {
        data: { id },
      });

      await load();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete user"
      );
    }
  }

  return (
    <>
      <Title>Users</Title>

      <Muted>View and manage workspace users.</Muted>

      {error && <ErrorText>{error}</ErrorText>}

      {isAdmin && (
        <Card style={{ margin: "20px 0" }}>
          <h3>Add User</h3>

          <Form onSubmit={add}>
            <Field>
              Name
              <Input
                name="name"
                value={form.name}
                onChange={change}
                required
              />
            </Field>

            <Field>
              Email
              <Input
                name="email"
                type="email"
                value={form.email}
                onChange={change}
                required
              />
            </Field>

            <Field>
              Temporary Password
              <Input
                name="password"
                type="password"
                value={form.password}
                onChange={change}
                required
              />
            </Field>

            <Button type="submit">Add User</Button>
          </Form>
        </Card>
      )}

      <Table>
        <TableRow style={{ fontWeight: 800 }}>
          <div>Name</div>
          <div>Email</div>
          <div>Role</div>
          <div>Status</div>
          {isAdmin && <div>Actions</div>}
        </TableRow>

        {loading ? (
          <TableRow>
            <div>Loading users...</div>
          </TableRow>
        ) : users.length === 0 ? (
          <TableRow>
            <div>No users found</div>
          </TableRow>
        ) : (
          users.map((user) => (
            <TableRow key={user._id}>
              <div>{user.name}</div>

              <div>{user.email}</div>

              <div>{user.role}</div>

              <div>
                {user.status ? "Active" : "Blocked"}
              </div>

              {isAdmin && (
                <div>
                  {user.role !== "admin" && (
                    <>
                      <SecondaryButton
                        onClick={() =>
                          block(user._id, user.status)
                        }
                      >
                        {user.status ? "Block" : "Unblock"}
                      </SecondaryButton>{" "}

                      <DangerButton
                        onClick={() => del(user._id)}
                      >
                        Delete
                      </DangerButton>
                    </>
                  )}
                </div>
              )}
            </TableRow>
          ))
        )}
      </Table>
    </>
  );
}

