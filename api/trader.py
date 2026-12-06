"""THEUMTECH Trader Skills API. Read-only market research and planning tools only."""
import json, os, re, subprocess, sys, tempfile
from http.server import BaseHTTPRequestHandler

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOLS = {
 "scanner": ("trader-scanner/scan.py", ["daily", "--symbols", "{ticker}", "--json", "--no-write"]),
 "news": ("trader-news/news.py", ["--tickers", "{ticker}", "--hours", "24"]),
 "entry": ("trader-entry/entry.py", ["check", "{ticker}", "--json"]),
 "exit": ("trader-exit/exit.py", ["plan", "--symbol", "{ticker}", "--write"]),
 "timemachine": ("trader-timemachine/timemachine.py", ["run", "--write"]),
 "budget": ("trader-budget/size.py", ["--write"]),
 "risk": ("trader-risk/check.py", []),
 "broker": ("trader-broker/ticket.py", ["show"]),
 "analyst": ("trader-analyst/facts.py", ["{ticker}"]),
 "pelosi": ("trader-pelosi/ptr.py", ["index", "--member", "pelosi"]),
 "clock": ("trader-alerts/alerts.py", ["clock"]),
}
class handler(BaseHTTPRequestHandler):
 def _send(self, code, payload):
  data=json.dumps(payload).encode()
  self.send_response(code); self.send_header("Content-Type","application/json")
  self.send_header("Access-Control-Allow-Origin","*"); self.send_header("Cache-Control","no-store")
  self.end_headers(); self.wfile.write(data)
 def do_OPTIONS(self):
  self.send_response(204); self.send_header("Access-Control-Allow-Origin","*")
  self.send_header("Access-Control-Allow-Headers","Content-Type"); self.send_header("Access-Control-Allow-Methods","POST, OPTIONS"); self.end_headers()
 def do_POST(self):
  if self.path != "/api/trader": return self._send(404, {"error":"Not found"})
  try:
   n=int(self.headers.get("Content-Length","0"))
   if n>4096: return self._send(413, {"error":"Request too large"})
   body=json.loads(self.rfile.read(n) or b"{}")
   tool=str(body.get("tool","")).lower()
   ticker=str(body.get("ticker","")).upper().strip()
   if tool not in TOOLS: return self._send(400, {"error":"Unknown or unavailable tool"})
   if "{ticker}" in TOOLS[tool][1] and not re.fullmatch(r"[A-Z][A-Z0-9.\\-]{0,9}",ticker):
    return self._send(400, {"error":"Enter a valid ticker symbol"})
   script,args=TOOLS[tool]
   cmd=[sys.executable,os.path.join(ROOT,script)]+[ticker if a=="{ticker}" else a for a in args]
   with tempfile.TemporaryDirectory(prefix="umtech-trader-") as work:
    env=os.environ.copy(); env["PYTHONUNBUFFERED"]="1"
    try: p=subprocess.run(cmd,cwd=work,capture_output=True,text=True,timeout=45,env=env)
    except subprocess.TimeoutExpired: return self._send(504,{"error":"Tool timed out. Try a smaller request."})
   return self._send(200,{"tool":tool,"ticker":ticker or None,"exit_code":p.returncode,
    "output":(p.stdout or "")[-18000:],"details":(p.stderr or "")[-4000:],
    "note":"Public market data can lag or be incomplete. Research output is not a buy/sell instruction."})
  except Exception as e: return self._send(500,{"error":"Tool failed: "+str(e)})
