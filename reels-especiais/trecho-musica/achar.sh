#!/bin/bash
# ./achar.sh "/caminho/da musica.mp3" "Pearl Jam Black"
exec uv run -q --with numpy python "$(dirname "$0")/achar.py" "$@"
