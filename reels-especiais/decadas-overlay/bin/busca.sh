#!/bin/zsh
# busca.sh "termo" [n]
yt-dlp --flat-playlist --print "%(id)s | %(duration_string)s | %(channel)s | %(title)s" "ytsearch${2:-12}:$1" 2>/dev/null
