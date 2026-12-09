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
  ErrorText,
} from "../styles";

export default function Settings() {
  const [user, setUser] = useState({ name: "", email: "" });
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(
      localStorage.getItem("pulseworks_user") || "{}",
    );
    setUser(storedUser);
    setName(storedUser.name || "");
  }, []);

  async function save(event) {
    event.preventDefault();
    try {
      const { data } = await api.patch("/user/updateProfile", { name });
      const updatedUser = { ...user, name: data.data.name };
      localStorage.setItem("pulseworks_user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setName(updatedUser.name);
      setMessage("Profile updated successfully.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Unable to update profile.");
    }
  }

  return (
    <>
      <Title>Settings</Title>
      <Muted>Manage your basic profile details.</Muted>
      <Card style={{ marginTop: 20 }}>
        <Form onSubmit={save}>
          <Field>
            Name
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </Field>
          <Field>
            Email
            <Input value={user.email || ""} disabled />
          </Field>
          <Button>Save Changes</Button>
          {message && <div>{message}</div>}
        </Form>
      </Card>
    </>
  );
}
