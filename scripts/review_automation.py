import os, json, urllib.request, urllib.parse, uuid
def env(k):
    v=os.environ.get(k)
    if not v: raise RuntimeError("Missing configuration: "+k)
    return v
def request(url, method="GET", data=None, headers=None):
    h=dict(headers or {})
    if data is not None:
        if isinstance(data,dict):
            data=json.dumps(data).encode(); h.setdefault("Content-Type","application/json")
    with urllib.request.urlopen(urllib.request.Request(url,data=data,headers=h,method=method),timeout=60) as r:
        return json.loads(r.read() or b"null")
def token(prefix):
    data=urllib.parse.urlencode({"client_id":env(prefix+"_CLIENT_ID"),"client_secret":env(prefix+"_CLIENT_SECRET"),"refresh_token":env(prefix+"_REFRESH_TOKEN"),"grant_type":"refresh_token"}).encode()
    return request("https://oauth2.googleapis.com/token","POST",data,{"Content-Type":"application/x-www-form-urlencoded"})["access_token"]
def db(path,method="GET",data=None,extra=None):
    key=env("SUPABASE_SERVICE_KEY")
    headers={"apikey":key}
    if key.startswith("ey"): headers["Authorization"]="Bearer "+key
    headers.update(extra or {})
    return request(env("SUPABASE_URL").rstrip("/")+"/rest/v1/kfp_backup_"+path,method,data,headers)
def sync():
    location=env("GBP_LOCATION")
    if not __import__("re").fullmatch(r"accounts/[^/]+/locations/[^/]+",location): raise RuntimeError("Invalid GBP_LOCATION")
    headers={"Authorization":"Bearer "+token("GBP")}
    url="https://mybusiness.googleapis.com/v4/"+location+"/reviews"
    rows=[]; page=""
    ratings={"ONE":1,"TWO":2,"THREE":3,"FOUR":4,"FIVE":5}
    while True:
        result=request(url+"?"+urllib.parse.urlencode({"pageSize":50,**({"pageToken":page} if page else {})}),headers=headers)
        for r in result.get("reviews",[]):
            if r.get("starRating") not in ratings: continue
            rid=str(uuid.uuid5(uuid.NAMESPACE_URL,location+"/"+r["reviewId"]))
            rows.append({"id":rid,"reviewer":r.get("reviewer",{}).get("displayName") or "Google user","company":"Google Reviews","rating":ratings[r["starRating"]],"body":r.get("comment") or "","created_at":r["createTime"]})
        page=result.get("nextPageToken")
        if not page: break
    for row in rows:
        existing=db("reviews?id=eq."+row["id"]+"&select=id")
        if existing:
            db("reviews?id=eq."+row["id"],"PATCH",row,{"Prefer":"return=minimal"})
        else:
            db("reviews?on_conflict=id","POST",{**row,"approved":True},{"Prefer":"resolution=ignore-duplicates,return=minimal"})
    print("Google reviews processed:",len(rows))
def backup():
    # Back up first-party reviews only; Google content retention is governed by API terms.
    rows=[]; offset=0
    while True:
        page=db("reviews?select=id,reviewer,company,rating,body,reply,approved,created_at&order=id&offset="+str(offset)+"&limit=500")
        rows.extend(r for r in page if r.get("company")!="Google Reviews")
        if len(page)<500: break
        offset+=len(page)
    cols=["id","reviewer","company","rating","body","reply","approved","created_at"]
    values=[cols]+[[r.get(c) if r.get(c) is not None else "" for c in cols] for r in rows]
    # Timestamped snapshot tabs preserve previous backups.
    from datetime import datetime,timezone
    title="Reviews_"+datetime.now(timezone.utc).strftime("%Y%m%d_%H%M%S_%f")
    base="https://sheets.googleapis.com/v4/spreadsheets/"+urllib.parse.quote(env("GOOGLE_SHEET_ID"),safe="")
    h={"Authorization":"Bearer "+token("SHEETS")}
    request(base+":batchUpdate","POST",{"requests":[{"addSheet":{"properties":{"title":title,"gridProperties":{"rowCount":max(100,len(values)),"columnCount":len(cols)}}}}]},h)
    request(base+"/values/"+urllib.parse.quote(title+"!A1",safe="")+"?valueInputOption=RAW","PUT",{"values":values},h)
    print("First-party reviews backed up:",len(rows))
if __name__=="__main__":
    import sys
    mode=sys.argv[1]
    if mode not in ("sync","backup"): sys.exit("Usage: review_automation.py sync|backup")
    required=["SUPABASE_URL","SUPABASE_SERVICE_KEY"] + (["GBP_LOCATION","GBP_CLIENT_ID","GBP_CLIENT_SECRET","GBP_REFRESH_TOKEN"] if mode=="sync" else ["GOOGLE_SHEET_ID","SHEETS_CLIENT_ID","SHEETS_CLIENT_SECRET","SHEETS_REFRESH_TOKEN"])
    missing=[k for k in required if not os.environ.get(k)]
    if missing:
        sys.exit("Configuration required: "+", ".join(missing)+". Set repository Actions secrets before retrying.")
    {"sync":sync,"backup":backup}[mode]()
