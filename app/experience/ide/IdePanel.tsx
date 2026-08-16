"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { experienceLabels, type HotReloadEdit } from "@/content/experience";
import { clampProgress, getTypedSource } from "./TypingEngine";

type IdePanelProps = {
  source: string;
  progress: number;
  activeEdit?: HotReloadEdit;
  isReloading?: boolean;
  fileName: string;
  language: string;
  status: string;
};

const CODE_LINE_HEIGHT = 19;
const EDITOR_VERTICAL_PADDING = 48;
const DEFAULT_VISIBLE_LINES = 40;

const KEYWORDS = new Set([
  "import", "void", "const", "final", "return", "class", "extends",
  "async", "await", "if", "else", "new", "this", "super", "override",
  "required", "late", "var", "dynamic", "on", "try", "catch", "throw",
  "for", "while", "switch", "case", "break", "typedef", "enum", "mixin", "implements", "with", "abstract", "static", "factory", "get", "set", "show", "hide", "as", "is", "in", "export", "library",
  "private", "protected", "public", "fun", "suspend", "by", "val", "data", "object", "when",
]);
const BOOLEANS = new Set(["true", "false", "null"]);
const TYPES = new Set([
  "Color", "Curves", "ThemeData", "String", "int", "double", "bool", "num", "List", "Map", "Set",
  "StatelessWidget", "StatefulWidget", "Widget", "BuildContext", "State", "Key",
  "AsyncSnapshot", "Bloc", "Cubit", "BlocBuilder", "BlocConsumer", "BlocListener", "Emitter",
  "StreamBuilder", "FutureBuilder", "Stream", "Future", "Timer", "Duration",
  "EdgeInsets", "SizedBox", "Container", "Column", "Row", "Stack", "Expanded", "Padding", "Center", "Align",
  "Text", "Icon", "Image", "RichText", "GestureDetector", "InkWell",
  "ElevatedButton", "TextButton", "FloatingActionButton", "IconButton", "OutlinedButton",
  "AppBar", "Scaffold", "MaterialApp", "Navigator", "Router", "Route", "Page",
  "Form", "TextFormField", "FormField", "Validator", "InputDecoration", "TextEditingController",
  "AnimationController", "CurvedAnimation", "Tween", "Animation", "AnimatedContainer",
  "CustomPainter", "Canvas", "Paint", "Path", "Offset", "Size", "Rect", "BoxDecoration", "BoxShape",
  "VideoPlayerController", "YoutubePlayerController",
  "Repository", "UseCase", "Entity", "Failure", "Either", "Supabase", "GoRouter",
  "ViewModel", "WorkoutHistoryDao", "Exercise", "SessionLog", "Instant", "mutableIntStateOf", "mutableStateOf", "HapticFeedback",
]);
const TOKEN_PATTERN = /(\/\/.*|'[^']*'|"[^"]*"|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

export function IdePanel({ source, progress, activeEdit, isReloading = false, fileName, language, status }: IdePanelProps) {
  const typedSource = getTypedSource(source, progress);
  const lines = typedSource.split("\n");
  const isTyping = typedSource.length < source.length;
  const editedLineMarker = activeEdit?.after ?? "";
  const editorRef = useRef<HTMLDivElement>(null);
  const [visibleLines, setVisibleLines] = useState(DEFAULT_VISIBLE_LINES);

  useLayoutEffect(() => {
    const editor = editorRef.current;
    if (!editor) {
      return;
    }

    const measure = () => {
      setVisibleLines(Math.max(8, Math.floor((editor.clientHeight - EDITOR_VERTICAL_PADDING) / CODE_LINE_HEIGHT)));
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Long sources scroll with the caret so the typed line (and the edited line) stays visible.
  const lineOverflow = Math.max(0, lines.length - visibleLines);
  const codeScrollY = -Math.round(lineOverflow * CODE_LINE_HEIGHT * clampProgress(progress));

  return (
    <section className="ide-panel" aria-label="Live code editor">
      <div className="ide-chrome">
        <div className="ide-window-controls"><span /><span /><span /></div>
        <div className="ide-tabs">
          <span className="ide-tab ide-tab-active">{fileName}</span>
          <span className="ide-tab ide-tab-secondary">{experienceLabels.ideTab}</span>
        </div>
        <span className={`ide-status ${isReloading ? "is-reloading" : ""}`}><i /><b className="ide-status-label">{status}</b></span>
      </div>
      <div className="ide-editor" ref={editorRef}>
        <div className="ide-gutter" aria-hidden="true" style={{ transform: `translateY(${codeScrollY}px)` }}>{lines.map((_, index) => <span key={index}>{index + 1}</span>)}</div>
        <pre className="ide-code" aria-hidden="true" style={{ transform: `translateY(${codeScrollY}px)` }}><code>{lines.map((line, index) => <span className={`ide-code-line ${line.includes(editedLineMarker) && editedLineMarker ? "is-edit-line" : ""}`} key={index}>{renderTokens(line)}{index === lines.length - 1 && isTyping ? <b className="ide-caret">▋</b> : null}</span>)}</code></pre>
      </div>
      {/* The animated typing is decorative; this mirror keeps the full source readable by screen readers and crawlers. */}
      <code className="sr-only">{source}</code>
      <div className="ide-footer">
        <span><i className="ide-footer-dot" /> {language}</span>
        {activeEdit ? <span className="reload-stamp">⚡ {activeEdit.reloadTime}ms</span> : <span>{experienceLabels.scrollHint}</span>}
      </div>
    </section>
  );
}

function renderTokens(line: string) {
  return line.split(TOKEN_PATTERN).map((token, index) => {
    if (!token) {
      return null;
    }

    const className = getTokenClassName(token);
    return className ? <span className={className} key={index}>{token}</span> : token;
  });
}

function getTokenClassName(token: string) {
  if (token.startsWith("//")) {
    return "syntax-comment";
  }
  if (token.startsWith("'") || token.startsWith('"')) {
    return "syntax-string";
  }
  if (KEYWORDS.has(token)) {
    return "syntax-keyword";
  }
  if (BOOLEANS.has(token)) {
    return "syntax-boolean";
  }
  if (TYPES.has(token)) {
    return "syntax-type";
  }
  if (/^\d+$/.test(token)) {
    return "syntax-number";
  }
  return "";
}
