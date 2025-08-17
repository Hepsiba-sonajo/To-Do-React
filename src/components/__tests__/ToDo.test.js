import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import TodoApp from "../ToDo";

// Mock child components
jest.mock("../ToDoInput", () => (props) => (
  <div data-testid="todo-input">Mocked ToDoInput</div>
));
jest.mock("../ToDoList", () => (props) => (
  <div data-testid="todo-list">Mocked ToDoList</div>
));

// Mock jwt-decode
jest.mock("jwt-decode", () => ({
  jwtDecode: () => ({ _id: "test-user-id" }),
}));

// Mock fetch and localStorage
beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve({
          data: [
            {
              _id: "1",
              taskName: "Test Task",
              dueDate: "2024-06-01",
              priority: "High",
              status: "Pending",
              completed: false,
            },
          ],
        }),
    })
  );
  Storage.prototype.getItem = jest.fn(() => "mock-token");
});

afterEach(() => {
  jest.clearAllMocks();
});

describe("TodoApp", () => {
  it("renders To-Do List heading", async () => {
    render(<TodoApp />);
    expect(screen.getByText(/To-Do List/i)).toBeInTheDocument();
    await waitFor(() => expect(global.fetch).toHaveBeenCalled());
  });

  it("renders ToDoInput and ToDoList components", async () => {
    render(<TodoApp />);
    expect(screen.getByTestId("todo-input")).toBeInTheDocument();
    expect(screen.getByTestId("todo-list")).toBeInTheDocument();
    await waitFor(() => expect(global.fetch).toHaveBeenCalled());
  });
});
