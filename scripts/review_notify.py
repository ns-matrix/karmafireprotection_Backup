import os,sys,json,html,urllib.request,pathlib
mode=sys.argv[1]
status=os.getenv("RESULT","unknown")
keys=["RESEND_API_KEY","AUDIT_EMAIL_FROM","AUDIT_EMAIL_RECIPIENTS"]
if any(not os.getenv(k) for k in keys):raise SystemExit("Notification configuration required")
title="Google Reviews Sync" if mode=="sync" else "Google Sheets Review Backup"
f=pathlib.Path("review-result.txt")
result=f.read_text() if f.exists() else "No operation output recorded."
url="https://github.com/"+os.environ["GITHUB_REPOSITORY"]+"/actions/runs/"+os.environ["GITHUB_RUN_ID"]
body=f'<div style="font-family:Arial"><div style="background:#172331;color:white;padding:20px"><h1>Karma Fire Protection LLP</h1>{title}</div><h2>Status: {html.escape(status)}</h2><p>{html.escape(result)}</p><p><a href="{html.escape(url)}">View operation details</a></p></div>'
for recipient in dict.fromkeys(x.strip() for x in os.environ["AUDIT_EMAIL_RECIPIENTS"].split(",") if x.strip()):
    data=json.dumps({"from":os.environ["AUDIT_EMAIL_FROM"],"to":[recipient],"subject":"KFP "+title+" - "+status,"html":body}).encode()
    req=urllib.request.Request("https://api.resend.com/emails",data=data,headers={"Authorization":"Bearer "+os.environ["RESEND_API_KEY"],"Content-Type":"application/json","User-Agent":"KFP-Review/1.0"})
    with urllib.request.urlopen(req,timeout=30) as response:print("Notification accepted:",response.status)
