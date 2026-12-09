// Locket Gold Badge patch (gắn Gold cho bản thân + username trong GOLD_NICKS, chỉ hiện trên máy bạn)
var DEBUG = true;   // true: hiện thông báo kết quả để dò lỗi (xong thì đổi false)
var body = $response.body;
if (!body) { $done({}); }
else {
  try {
    var obj = JSON.parse(body);
    var reqUrl = String(($request && $request.url) || "");
    var path = reqUrl.replace(/^https?:\/\/[^\/]+/, "").split("?")[0];
    var isSelfReq = reqUrl.indexOf("getAccountInfo") !== -1;
    var GOLD_NICKS = new Set(["hathuyyyy","nggminnk","minhhhoanggkkk","vudinhlamok","nt.tmai","daoanhhh","hieuchuai1","giahwng","rionprod","baohung1208","hhoatt","deptraikhocuong2010","viemganb","binnbo","fgmbgnn","duyloiv","nguyenvyx","tr_trinhhhh","honganhhhh11","t.tugn208","vtrungxzy","vnhlmhttpszalo.megcpneqp6xeb6lspsgz4zpxoducch","qdatdzvcl","mars.24","duynguyennnnn","duclam1908","ngmaictes1tgioi","phamhung209","tm.qwii","httpslocket.cameralinksd2fem62e15va4sog8","tandat0912","hoangnglee","bao5cu","nhwquynhhh","minhhieuc2","duuxx","manhdong2","ki3nkien","tduczzzd"]);
    var seen = 0, badged = 0, sampleKeys = "", oldBadge = "";
    // Nhớ uid của chính bạn (lấy từ getAccountInfo) để huy hiệu không mất khi app tải hồ sơ bằng đường dẫn khác
    var selfUid = "";
    try { selfUid = $persistentStore.read("gb_self_uid") || ""; } catch (e) {}
    function isMe(node) { var u = String(node.uid || node.user_id || node.userId || ""); return !!(selfUid && u && u === selfUid); }
    function applyBadge(node, depth) {
      if (!node || typeof node !== "object" || depth > 8) return;
      if (Array.isArray(node)) { for (var i = 0; i < node.length; i++) applyBadge(node[i], depth + 1); return; }
      if ("username" in node) {
        seen++;
        if (!sampleKeys) { sampleKeys = Object.keys(node).slice(0, 14).join(","); if ("badge" in node) oldBadge = String(node.badge); }
        var un = String(node.username || "").trim().toLowerCase();
        if (isSelfReq && node.uid) { selfUid = String(node.uid); try { $persistentStore.write(selfUid, "gb_self_uid"); } catch (e) {} }
        if (isSelfReq || isMe(node) || (un && GOLD_NICKS.has(un))) { node.badge = "locket_gold"; badged++; }
      } else if (isSelfReq && ("uid" in node || "badge" in node)) {
        node.badge = "locket_gold"; badged++;
      } else if (("uid" in node || "user_id" in node) && isMe(node)) {
        node.badge = "locket_gold"; badged++;
      }
      for (var k in node) { if (node[k] && typeof node[k] === "object") applyBadge(node[k], depth + 1); }
    }
    applyBadge(obj, 0);
    if (DEBUG) {
      try {
        $notification.post("GoldBadge " + path, "node có username: " + seen + " | đã gắn: " + badged,
          "self=" + isSelfReq + " | khoá: " + (sampleKeys || "(không có)") + (oldBadge ? " | badge cũ=" + oldBadge : "") + " | top: " + Object.keys(obj).slice(0, 6).join(","));
      } catch (e) {}
    }
    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    if (DEBUG) { try { $notification.post("GoldBadge lỗi", String(e), ""); } catch (x) {} }
    $done({});
  }
}
