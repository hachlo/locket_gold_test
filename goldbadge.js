// Locket Gold Badge patch (chỉ gắn Gold cho thành viên trong server, không gắn bạn bè ngoài)
let body = $response.body;
if (!body) { $done({}); }
else {
  try {
    let obj = JSON.parse(body);
    let reqUrl = String(($request && $request.url) || "");
    let isSelfReq = reqUrl.indexOf("getAccountInfo") !== -1;
    let GOLD_NICKS = new Set(["hathuyyyy","adsontest123","tduczzzd"]);
    function applyBadge(node) {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) { node.forEach(applyBadge); return; }
      if ("username" in node) {
        let un = String(node.username || "").trim().toLowerCase();
        if (isSelfReq || (un && GOLD_NICKS.has(un))) {
          node.badge = "locket_gold";
        }
      } else if (isSelfReq && ("uid" in node || "badge" in node)) {
        node.badge = "locket_gold";
      }
      if (node.result && typeof node.result === "object") applyBadge(node.result);
      if (node.data && typeof node.data === "object") applyBadge(node.data);
      if (node.user && typeof node.user === "object") applyBadge(node.user);
    }
    applyBadge(obj);
    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({});
  }
}

badge_res = type=http-response,pattern=^https?:\/\/api\.locketcamera\.com\/(fetchUserV2|getAccountInfo|getLatestMomentV2),requires-body=1,max-size=0,timeout=15,script-path=link
