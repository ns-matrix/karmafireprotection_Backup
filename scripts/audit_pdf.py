from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,Table,TableStyle,Image,PageBreak,Preformatted
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from PIL import Image as PILImage
import html,json,io
def build_pdf(p,out,status,url,score,browser):
    styles=getSampleStyleSheet()
    story=[]
    def para(s,style="BodyText"):
        story.append(Paragraph(html.escape(str(s)),styles[style]))
    def heading(s):para(s,"Heading2")
    def table(rows,widths):
        t=Table(rows,colWidths=widths,repeatRows=1)
        t.setStyle(TableStyle([("BACKGROUND",(0,0),(-1,0),colors.HexColor("#172331")),("TEXTCOLOR",(0,0),(-1,0),colors.white),("GRID",(0,0),(-1,-1),.3,colors.grey),("VALIGN",(0,0),(-1,-1),"TOP"),("FONTSIZE",(0,0),(-1,-1),9)]))
        story.append(t)
    para("Karma Fire Protection LLP","Title")
    para("Website quality audit | "+status)
    para(url)
    heading("Lighthouse scores — median of available runs")
    rows=[["Device / metric","Baseline","Current","Change"]]
    for mode in ("mobile","desktop"):
        for key in ("performance","accessibility","best-practices","seo"):
            a,b=score(8000,mode,key),score(8001,mode,key)
            rows.append([mode+" / "+key,str(a) if a is not None else "N/A",str(b) if b is not None else "N/A",str(b-a) if a is not None and b is not None else "N/A"])
    table(rows,[230,75,75,65])
    heading("Browser test results")
    para("Recorded iterations: "+str(len(browser))+" / 24")
    for r in browser:
        para(f"{r.get('port')} | {r.get('width')} px | {r.get('path')} | HTTP {r.get('status')} | overflow: {r.get('overflow')}")
        para("Errors: "+str(r.get("errors",[]))+" | Accessibility: "+str(r.get("violations",[])))
        para("Screenshot: "+str(r.get("screenshot") or r.get("screenshotError") or "unavailable"))
    heading("Performance measurements — individual runs")
    for f in sorted(p.glob("[0-9]*-*-*.json")):
        try:
            d=json.loads(f.read_text()); audits=d.get("audits",{})
            para(f.name,"Heading3")
            for k in ("first-contentful-paint","largest-contentful-paint","total-blocking-time","cumulative-layout-shift","speed-index"):
                para(k+": "+str(audits.get(k,{}).get("displayValue","Unavailable")))
        except (ValueError,OSError):para(f.name+": unavailable")
    for name in ("live-headers.txt","tls.txt"):
        heading(name)
        f=p/name
        if f.exists():
            for line in f.read_text(errors="replace").splitlines():para(line)
        else:para("Unavailable")
    for r in browser:
        f=p/f"{r.get('port')}-{r.get('width')}-{r.get('path')}.png"
        story.append(PageBreak())
        heading(f"Screenshot evidence | {r.get('port')} | {r.get('width')} px | {r.get('path')}")
        para("Baseline" if r.get("port")==8000 else "Candidate")
        para(str(r.get("screenshot") or "Capture unavailable"))
        if not f.exists():para("Screenshot not available");continue
        with PILImage.open(f) as im:
            im=im.convert("RGB")
            # Split tall captures into readable page-sized sections.
            step=max(1,int(im.width*1.25))
            for y in range(0,im.height,step):
                if y:story.append(PageBreak());heading(f"{f.name} | continued")
                crop=im.crop((0,y,im.width,min(y+step,im.height)))
                crop.thumbnail((1100,1400))
                buf=io.BytesIO();crop.save(buf,format="JPEG",quality=78);buf.seek(0)
                scale=min(445/crop.width,570/crop.height)
                story.append(Image(buf,width=crop.width*scale,height=crop.height*scale))
    def footer(c,d):
        c.setFont("Helvetica",9);c.drawString(48,30,"Karma Fire Protection | Internal audit");c.drawRightString(545,30,str(d.page))
    SimpleDocTemplate(str(out),pagesize=A4,leftMargin=48,rightMargin=48,topMargin=48,bottomMargin=48).build(story,onFirstPage=footer,onLaterPages=footer)
