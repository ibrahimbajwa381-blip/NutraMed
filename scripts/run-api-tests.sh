#!/usr/bin/env bash
#
# Dr. Aymen · Admin CRUD negative tests (Postman CLI)
#
# Checks that every admin create / read / update / delete refuses bad or unauthorised requests
# (115 requests, 222 checks) and that no data changed. Collection: postman/admin-crud-negative.postman_collection.json
#
# Usage:
#   ./scripts/run-api-tests.sh                 run everything against http://localhost:3000
#   ./scripts/run-api-tests.sh -f 4            run one folder (1-5, see --list)
#   ./scripts/run-api-tests.sh -u https://...  run against another server
#   ./scripts/run-api-tests.sh --list          show the folders
#   ./scripts/run-api-tests.sh --help
#
# Options:
#   -u, --url <url>      server to test (default: $BASE_URL or http://localhost:3000)
#   -f, --folder <1-5>   run only this folder
#   -r, --report <dir>   where to write the run report (default: postman/reports/<date-time>)
#       --no-server      never start the dev server, fail if the URL is not answering
#       --no-wait        skip the 1-minute wait between runs (login allows 5 tries a minute)
#       --list           list the folders and exit
#   -h, --help           show this help
#
# Needs: Node.js, npm, Postman CLI, and in .env: ADMIN_EMAIL, ADMIN_PASSWORD, USER_EMAIL, USER_PASSWORD.
# Exit code: 0 all passed · 1 a test failed · 2 setup problem (missing tool, .env key, server down).

set -uo pipefail
cd "$(dirname "$0")/.." || exit 2

COLLECTION="postman/admin-crud-negative.postman_collection.json"
STAMP_FILE="${TMPDIR:-/tmp}/dr-aymen-api-tests.last-run"
DEV_LOG="${TMPDIR:-/tmp}/dr-aymen-api-tests.dev.log"

if [ -t 1 ]; then R=$'\e[31m'; G=$'\e[32m'; Y=$'\e[33m'; B=$'\e[1m'; D=$'\e[2m'; N=$'\e[0m'; else R= G= Y= B= D= N=; fi
info() { echo "${B}▸${N} $*"; }
warn() { echo "${Y}!${N} $*"; }
die()  { echo "${R}✖ $*${N}" >&2; exit 2; }

folders() { node -e 'require("./'"$COLLECTION"'").item.forEach((f, i) => console.log(`${i + 1}\t${f.name}\t${f.item.length} requests`))'; }

URL="${BASE_URL:-http://localhost:3000}"
FOLDER=""
REPORT="postman/reports/$(date +%Y-%m-%d_%H-%M-%S)"
AUTOSTART=1
WAIT=1
while [ $# -gt 0 ]; do
  case "$1" in
    -u|--url)    URL="${2:?--url needs a value}"; shift 2 ;;
    -f|--folder) FOLDER="${2:?--folder needs a number}"; shift 2 ;;
    -r|--report) REPORT="${2:?--report needs a folder}"; shift 2 ;;
    --no-server) AUTOSTART=0; shift ;;
    --no-wait)   WAIT=0; shift ;;
    --list)      folders | awk -F'\t' '{ printf "  %s  %-48s %s\n", $1, $2, $3 }'; exit 0 ;;
    -h|--help)   sed -n '3,25p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *)           die "Unknown option: $1 (see --help)" ;;
  esac
done
URL="${URL%/}"

# 1. Tools and settings
for tool in node npm curl; do command -v "$tool" >/dev/null || die "$tool is not installed"; done
command -v postman >/dev/null || die "Postman CLI is not installed. Install it with:
    curl -o- https://dl-cli.pstmn.io/install/linux64.sh | sh"
[ -f "$COLLECTION" ] || die "$COLLECTION not found"
[ -f .env ] || die ".env not found in $(pwd)"
for key in ADMIN_EMAIL ADMIN_PASSWORD USER_EMAIL USER_PASSWORD; do
  grep -q "^$key=." .env || die "$key is missing or empty in .env"
done

ARGS=()
if [ -n "$FOLDER" ]; then
  NAME=$(folders | awk -F'\t' -v n="$FOLDER" '$1 == n { print $2 }')
  [ -n "$NAME" ] || die "No folder $FOLDER. Choose one of:
$(folders | awk -F'\t' '{ printf "    %s  %s\n", $1, $2 }')"
  ARGS+=(-i "$NAME")
fi

# 2. Server: use the running one, or start `npm run dev` for this run (localhost only)
STARTED=""
cleanup() {
  if [ -n "$STARTED" ]; then
    info "Stopping the dev server this script started"
    pkill -P "$STARTED" 2>/dev/null; kill "$STARTED" 2>/dev/null
  fi
}
trap cleanup EXIT
trap 'exit 130' INT TERM

if curl -s -o /dev/null -m 10 "$URL"; then
  info "Server: $URL"
else
  [[ "$URL" =~ ^http://(localhost|127\.0\.0\.1):3000$ ]] && [ "$AUTOSTART" = 1 ] || die "$URL is not answering. Start it first (npm run dev)."
  info "Nothing on $URL: starting the dev server (log: $DEV_LOG)"
  npm run dev >"$DEV_LOG" 2>&1 &
  STARTED=$!
  for i in $(seq 1 90); do
    curl -s -o /dev/null -m 5 "$URL" && break
    kill -0 "$STARTED" 2>/dev/null || die "The dev server stopped. Last lines of $DEV_LOG:
$(tail -5 "$DEV_LOG")"
    sleep 1
  done
  curl -s -o /dev/null -m 120 "$URL/admin/login" || die "The dev server did not answer within 90 seconds (see $DEV_LOG)"
  info "Dev server is up"
fi

# 3. Login is limited to 5 tries a minute per IP; one run uses 4
if [ "$WAIT" = 1 ] && [ -f "$STAMP_FILE" ]; then
  left=$(( $(cat "$STAMP_FILE") + 61 - $(date +%s) ))
  if [ "$left" -gt 0 ]; then
    warn "Last run was under a minute ago; the login limit needs ${left}s more (skip with --no-wait)"
    while [ "$left" -gt 0 ]; do printf "\r  waiting %2ss " "$left"; sleep 1; left=$((left - 1)); done
    printf "\r%20s\r" ""
  fi
fi
date +%s >"$STAMP_FILE"

# 4. Run
mkdir -p "$REPORT"
info "Running ${NAME:-all 5 folders} → report in $REPORT"
echo
BASE_URL="$URL" node --env-file=.env scripts/api-test.mjs "${ARGS[@]}" --output "$REPORT" | tee "$REPORT/output.txt"
status=${PIPESTATUS[0]}
echo

# 5. Summary
line() { grep -E "^\|\s+$1 " "$REPORT/output.txt" | tr -s ' |' ' ' | awk '{ print $2 " run, " $3 " failed" }'; }
echo "${B}Requests:${N}   $(line requests)"
echo "${B}Assertions:${N} $(line assertions)"
echo "${D}Report:     $REPORT${N}"
if [ "$status" = 0 ]; then
  echo "${G}${B}✔ All admin CRUD negative tests passed${N}"
  exit 0
fi
echo "${R}${B}✖ Some tests failed${N}. Details are above under \"failure\", and in $REPORT/output.txt"
grep -q "429" "$REPORT/output.txt" && warn "429 seen: the login limit was hit. Wait a minute and run again."
exit 1
