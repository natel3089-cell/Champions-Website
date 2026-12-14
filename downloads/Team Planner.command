#!/bin/bash
# macOS: double-click to open the Team Planner (Tool 2).
cd "$(dirname "$0")" || exit 1
PY=""
for p in /Library/Frameworks/Python.framework/Versions/Current/bin/python3 /opt/homebrew/bin/python3 /usr/local/bin/python3 python3; do
  if command -v "$p" >/dev/null 2>&1 && "$p" -c "import tkinter; tkinter.Tk().destroy()" >/dev/null 2>&1; then PY="$p"; break; fi
done
if [ -z "$PY" ]; then
  osascript -e 'display dialog "The Team Planner needs Python 3 with tkinter. Install Python from python.org (the macOS installer), then double-click this file again." buttons {"OK"} with icon caution' >/dev/null
  open "https://www.python.org/downloads/macos/"
  exit 1
fi
exec "$PY" team_planner.pyw
