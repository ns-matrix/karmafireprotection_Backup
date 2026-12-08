import os,json,html,statistics,pathlib,urllib.request,base64,io
from PIL import Image,ImageDraw,ImageFont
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
attachments=[]
def media(name, data):
    (p/name).write_bytes(data)
    attachments.append({"filename":name,"content":base64.b64encode(data).decode(),"content_id":name})
    src="cid:"+name if os.getenv("SEND_AUDIT_EMAIL")=="true" else name
    return f'<img src="{src}" alt="{esc(name)}" width="100%" style="display:block;max-width:100%;height:auto">'
def png(im):
    b=io.BytesIO();im.save(b,format="PNG");return b.getvalue()
def font(size):
    try:return ImageFont.truetype("DejaVuSans.ttf",size)
    except OSError:return ImageFont.load_default()
def ring(name,v):
    im=Image.new("RGB",(240,180),"white");d=ImageDraw.Draw(im)
    d.ellipse((65,5,175,115),fill="#e5e7eb")
    if v is not None:d.pieslice((65,5,175,115),-90,-90+v*3.6,fill="#15803d" if v>=90 else "#d97706" if v>=50 else "#b91c1c")
    d.ellipse((80,20,160,100),fill="white")
    d.text((120,60),str(v) if v is not None else "N/A",font=font(28),fill="#172331",anchor="mm")
    d.text((120,143),name,font=font(16),fill="#172331",anchor="mm")
    return png(im)
rows=[]
for mode in ("mobile","desktop"):
    cells=[]
    for key in ("performance","accessibility","best-practices","seo"):
        a,b=score(8000,mode,key),score(8001,mode,key)
        delta=f"{b-a:+d}" if a is not None and b is not None else "N/A"
        cells.append(f'<td width="25%" align="center">{media(mode+"-"+key+".png",ring(key.replace("-"," ").title(),b))}<small>Baseline: {a if a is not None else "N/A"} | Change: {delta}</small></td>')
    rows.append(f'<h2>{mode.title()} quality scores</h2><table width="100%" role="presentation"><tr>{"".join(cells)}</tr></table>')
logo=""
for candidate in ("assets/logo.png","assets/logo-light.webp","assets/logo-dark.webp"):
    if pathlib.Path(candidate).is_file():
        with Image.open(candidate) as im:
            im=im.convert("RGBA");im.thumbnail((320,100));logo=media("company-logo.png",png(im))
        break
proof=[]
for width in (390,1440):
    cells=[]
    for port,label in ((8000,"Baseline"),(8001,"Current")):
        f=p/f"{port}-{width}-index.html.png"
        if f.is_file():
            with Image.open(f) as im:
                im=im.convert("RGB");im=im.crop((0,0,im.width,min(im.height,round(im.width*1.5))));im.thumbnail((640,720))
                cells.append(f'<td width="50%" valign="top">{label}{media(f"proof-{port}-{width}.png",png(im))}</td>')
        else:cells.append(f'<td>{label}: screenshot unavailable</td>')
    proof.append(f'<h3>{"Mobile" if width==390 else "Desktop"} homepage evidence</h3><table width="100%"><tr>{"".join(cells)}</tr></table>')
browser=read(p/"browser.json",[])
passed=sum(r.get("status")==200 and not r.get("errors") and not r.get("overflow") and not r.get("screenshotError") for r in browser)
failed=len(browser)-passed
status=os.getenv("AUDIT_STATUS","unknown")
url="https://github.com/"+os.getenv("GITHUB_REPOSITORY","ns-matrix/karmafireprotection_Backup")+"/actions/runs/"+os.getenv("GITHUB_RUN_ID","")
testchart=media("browser-pass-rate.png",ring("Browser pass rate",round(passed/len(browser)*100) if browser else None))
body=f"""<html><body style="font-family:Arial;color:#172331"><div style="background:#172331;color:white;padding:24px"><div style="max-width:180px;background:white;padding:8px">{logo}</div><h1>Karma Fire Protection LLP</h1>Automated Website Quality Report</div><p>{datetime.now(timezone.utc).isoformat()} | Audit status: <b>{esc(status)}</b></p><h2>Before and after scores</h2><p>Median Lighthouse scores; missing results are unavailable, not zero.</p>{''.join(rows)}<h2>Browser checks</h2><div style="max-width:240px">{testchart}</div><p>Passed: {passed} | Failed: {failed} | Not recorded: {max(0,24-len(browser))}</p><p>Accessibility violations: {sum(v.get('count',0) for r in browser for v in r.get('violations',[]))}</p><h2>Visual proof of testing</h2><p>Homepage preview crops; complete captures are in the artifact.</p>{''.join(proof)}<p>Review full screenshots, security evidence and raw results in the workflow artifact.</p><p><a href="{esc(url)}">View audit run and download report</a></p></body></html>"""
(p/"report.html").write_text(body,encoding="utf-8")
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
        data=json.dumps({"from":os.environ["AUDIT_EMAIL_FROM"],"to":[recipient],"subject":"KFP website audit - "+status,"html":body,"attachments":attachments}).encode()
        req=urllib.request.Request("https://api.resend.com/emails",data=data,headers={"Authorization":"Bearer "+os.environ["RESEND_API_KEY"],"Content-Type":"application/json","User-Agent":"KFP-Audit/1.0"})
        with urllib.request.urlopen(req,timeout=30) as response:
            if response.status not in (200,201):raise RuntimeError("Email delivery request failed")
    print("Email accepted by provider for configured recipients")
