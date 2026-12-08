import os,json,html,statistics,pathlib,urllib.request,base64
from audit_pdf import build_pdf
from datetime import datetime,timezone
p=pathlib.Path("audit-results");p.mkdir(exist_ok=True)
def read(f,default):
    try:return json.loads(f.read_text())
    except (OSError,ValueError):return default
def esc(x):return html.escape(str(x),quote=True)
def score(port,mode,key):
    vals=[]
    for f in p.glob(f"{port}-{mode}-*.json"):
        v=read(f,{}).get("categories",{}).get(key,{}).get("score")
        if isinstance(v,(int,float)):vals.append(v*100)
    return round(statistics.median(vals)) if vals else None
def bar(v,color):
    return "Unavailable" if v is None else f'<table role="presentation" width="100%" cellspacing="0"><tr><td width="{v}%" bgcolor="{color}" height="12"></td><td bgcolor="#e5e7eb"></td></tr></table>{v}/100'
rows=[]
for mode in ("mobile","desktop"):
    for key in ("performance","accessibility","best-practices","seo"):
        a,b=score(8000,mode,key),score(8001,mode,key)
        rows.append(f"<tr><td>{mode} {key}</td><td>{bar(a,'#64748b')}</td><td>{bar(b,'#15803d')}</td><td>{b-a:+d}</td></tr>" if a is not None and b is not None else f"<tr><td>{mode} {key}</td><td>{bar(a,'#64748b')}</td><td>{bar(b,'#15803d')}</td><td>N/A</td></tr>")
browser=read(p/"browser.json",[])
passed=sum(r.get("status")==200 and not r.get("errors") and not r.get("overflow") and not r.get("screenshotError") for r in browser)
failed=len(browser)-passed
status=os.getenv("AUDIT_STATUS","unknown")
url="https://github.com/"+os.getenv("GITHUB_REPOSITORY","ns-matrix/karmafireprotection_Backup")+"/actions/runs/"+os.getenv("GITHUB_RUN_ID","")
body=f"""<html><body style="font-family:Arial;color:#172331"><div style="background:#172331;color:white;padding:24px"><h1>Karma Fire Protection LLP</h1>Automated Website Quality Report</div><p>{datetime.now(timezone.utc).isoformat()} | Audit status: <b>{esc(status)}</b></p><h2>Before and after scores</h2><p>Median Lighthouse scores; missing results are unavailable, not zero.</p><table width="100%" cellpadding="8" border="1" style="border-collapse:collapse"><tr><th>Metric</th><th>Baseline</th><th>Current</th><th>Change</th></tr>{''.join(rows)}</table><h2>Browser checks</h2><p>Passed: {passed} | Failed: {failed} | Not recorded: {max(0,24-len(browser))}</p><p>Accessibility violations: {sum(v.get('count',0) for r in browser for v in r.get('violations',[]))}</p><p>See attached PDF for detailed test results and screenshot evidence. Raw results are available in the workflow artifact.</p><p><a href="{esc(url)}">View audit run and download report</a></p></body></html>"""
(p/"report.html").write_text(body,encoding="utf-8")
pdf=p/"website-quality-report.pdf"
if os.getenv("SEND_AUDIT_EMAIL")!="true":
    build_pdf(p,pdf,status,url,score,browser)
summary=os.getenv("GITHUB_STEP_SUMMARY")
if summary:
    with open(summary,"a") as f:f.write(f"## Website quality report\nAudit status: {status}\n\nBrowser checks: {passed} passed, {failed} failed, {max(0,24-len(browser))} not recorded.\n\nDownload report.html from the artifact.\n")
if os.getenv("SEND_AUDIT_EMAIL")=="true":
    required=["RESEND_API_KEY","AUDIT_EMAIL_FROM","AUDIT_EMAIL_RECIPIENTS"]
    missing=[k for k in required if not os.getenv(k)]
    if missing:raise SystemExit("Email not configured: "+", ".join(missing))
    recipients=list(dict.fromkeys(x.strip() for x in os.environ["AUDIT_EMAIL_RECIPIENTS"].split(",") if x.strip()))
    if not recipients:raise SystemExit("No authorized recipients")
    for recipient in recipients:
        data=json.dumps({"from":os.environ["AUDIT_EMAIL_FROM"],"to":[recipient],"subject":"KFP website audit - "+status,"html":body,"attachments":[{"filename":pdf.name,"content":base64.b64encode(pdf.read_bytes()).decode()}]}).encode()
        req=urllib.request.Request("https://api.resend.com/emails",data=data,headers={"Authorization":"Bearer "+os.environ["RESEND_API_KEY"],"Content-Type":"application/json","User-Agent":"KFP-Audit/1.0"})
        with urllib.request.urlopen(req,timeout=30) as response:
            if response.status not in (200,201):raise RuntimeError("Email delivery request failed")
    print("Email accepted by provider for configured recipients")
