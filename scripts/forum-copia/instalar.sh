#!/bin/zsh
# Instala (ou atualiza) a cópia diária do fórum no Mac: todo dia às 12h30, ou ao acordar se estava dormindo.
set -e
DEST="$HOME/Library/Application Support/smufdpj/forum-copia"
PLIST="$HOME/Library/LaunchAgents/com.smufdpj.forum-copia.plist"
mkdir -p "$DEST"
cp "${0:A:h}/copiar.mjs" "$DEST/copiar.mjs"
cat > "$PLIST" <<X
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>Label</key><string>com.smufdpj.forum-copia</string>
  <key>ProgramArguments</key><array><string>/opt/homebrew/bin/node</string><string>$DEST/copiar.mjs</string></array>
  <key>StartCalendarInterval</key><dict><key>Hour</key><integer>12</integer><key>Minute</key><integer>30</integer></dict>
  <key>StandardOutPath</key><string>$HOME/Library/Logs/smufdpj-forum-copia.log</string>
  <key>StandardErrorPath</key><string>$HOME/Library/Logs/smufdpj-forum-copia.log</string>
</dict></plist>
X
plutil -lint "$PLIST"
launchctl bootout "gui/$(id -u)/com.smufdpj.forum-copia" 2>/dev/null || true
launchctl bootstrap "gui/$(id -u)" "$PLIST"
launchctl kickstart "gui/$(id -u)/com.smufdpj.forum-copia"
