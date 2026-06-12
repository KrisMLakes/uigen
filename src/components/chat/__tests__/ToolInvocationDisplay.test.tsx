import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import { ToolInvocationDisplay } from "../ToolInvocationDisplay";

afterEach(() => cleanup());

describe("ToolInvocationDisplay", () => {
  describe("str_replace_editor", () => {
    it("shows 'Creating' for create command", () => {
      render(
        <ToolInvocationDisplay
          toolName="str_replace_editor"
          args={{ command: "create", path: "/App.jsx" }}
          state="call"
        />
      );
      expect(screen.getByText("Creating App.jsx")).toBeTruthy();
    });

    it("shows 'Editing' for str_replace command", () => {
      render(
        <ToolInvocationDisplay
          toolName="str_replace_editor"
          args={{ command: "str_replace", path: "/src/components/Card.tsx" }}
          state="call"
        />
      );
      expect(screen.getByText("Editing Card.tsx")).toBeTruthy();
    });

    it("shows 'Editing' for insert command", () => {
      render(
        <ToolInvocationDisplay
          toolName="str_replace_editor"
          args={{ command: "insert", path: "/index.jsx" }}
          state="call"
        />
      );
      expect(screen.getByText("Editing index.jsx")).toBeTruthy();
    });

    it("shows 'Reading' for view command", () => {
      render(
        <ToolInvocationDisplay
          toolName="str_replace_editor"
          args={{ command: "view", path: "/utils.ts" }}
          state="call"
        />
      );
      expect(screen.getByText("Reading utils.ts")).toBeTruthy();
    });

    it("shows spinner when state is call", () => {
      const { container } = render(
        <ToolInvocationDisplay
          toolName="str_replace_editor"
          args={{ command: "create", path: "/App.jsx" }}
          state="call"
        />
      );
      expect(container.querySelector(".animate-spin")).toBeTruthy();
    });

    it("shows green dot when state is result", () => {
      const { container } = render(
        <ToolInvocationDisplay
          toolName="str_replace_editor"
          args={{ command: "create", path: "/App.jsx" }}
          state="result"
        />
      );
      expect(container.querySelector(".bg-emerald-500")).toBeTruthy();
      expect(container.querySelector(".animate-spin")).toBeNull();
    });

    it("extracts just the filename from a nested path", () => {
      render(
        <ToolInvocationDisplay
          toolName="str_replace_editor"
          args={{ command: "str_replace", path: "/src/lib/utils/helpers.ts" }}
          state="result"
        />
      );
      expect(screen.getByText("Editing helpers.ts")).toBeTruthy();
    });
  });

  describe("file_manager", () => {
    it("shows 'Deleting' for delete command", () => {
      render(
        <ToolInvocationDisplay
          toolName="file_manager"
          args={{ command: "delete", path: "/OldComponent.jsx" }}
          state="call"
        />
      );
      expect(screen.getByText("Deleting OldComponent.jsx")).toBeTruthy();
    });

    it("shows rename with arrow for rename command", () => {
      render(
        <ToolInvocationDisplay
          toolName="file_manager"
          args={{ command: "rename", path: "/Button.jsx", new_path: "/Button.tsx" }}
          state="result"
        />
      );
      expect(screen.getByText("Renaming Button.jsx → Button.tsx")).toBeTruthy();
    });
  });

  describe("unknown tool", () => {
    it("falls back to showing the tool name", () => {
      render(
        <ToolInvocationDisplay
          toolName="some_unknown_tool"
          args={{}}
          state="call"
        />
      );
      expect(screen.getByText("some_unknown_tool")).toBeTruthy();
    });
  });
});
