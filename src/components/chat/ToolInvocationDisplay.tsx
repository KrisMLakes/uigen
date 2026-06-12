"use client";

import { Loader2, FilePlus, FilePen, FileSearch, FileX, FolderInput } from "lucide-react";

type ToolInvocationState = "partial-call" | "call" | "result";

interface StrReplaceArgs {
  command: "view" | "create" | "str_replace" | "insert" | "undo_edit";
  path: string;
}

interface FileManagerArgs {
  command: "rename" | "delete";
  path: string;
  new_path?: string;
}

interface ToolInvocationDisplayProps {
  toolName: string;
  args: Record<string, unknown>;
  state: ToolInvocationState;
}

function getFileName(path: string) {
  return path.split("/").pop() ?? path;
}

function getLabel(toolName: string, args: Record<string, unknown>): { icon: React.ReactNode; text: string } {
  if (toolName === "str_replace_editor") {
    const { command, path } = args as StrReplaceArgs;
    const name = getFileName(path);
    switch (command) {
      case "create":
        return { icon: <FilePlus className="w-3.5 h-3.5" />, text: `Creating ${name}` };
      case "str_replace":
      case "insert":
        return { icon: <FilePen className="w-3.5 h-3.5" />, text: `Editing ${name}` };
      case "view":
        return { icon: <FileSearch className="w-3.5 h-3.5" />, text: `Reading ${name}` };
      default:
        return { icon: <FilePen className="w-3.5 h-3.5" />, text: `Modifying ${name}` };
    }
  }

  if (toolName === "file_manager") {
    const { command, path, new_path } = args as FileManagerArgs;
    const name = getFileName(path);
    if (command === "delete") {
      return { icon: <FileX className="w-3.5 h-3.5" />, text: `Deleting ${name}` };
    }
    if (command === "rename" && new_path) {
      return { icon: <FolderInput className="w-3.5 h-3.5" />, text: `Renaming ${name} → ${getFileName(new_path)}` };
    }
  }

  return { icon: <FilePen className="w-3.5 h-3.5" />, text: toolName };
}

export function ToolInvocationDisplay({ toolName, args, state }: ToolInvocationDisplayProps) {
  const done = state === "result";
  const { icon, text } = getLabel(toolName, args);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs border border-neutral-200">
      {done ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600 flex-shrink-0" />
      )}
      <span className="text-neutral-600">{icon}</span>
      <span className="text-neutral-700">{text}</span>
    </div>
  );
}
