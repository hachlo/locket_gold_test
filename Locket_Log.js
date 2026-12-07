// Ghi lại request/response của các endpoint Locket CHƯA có script xử lý (để tìm endpoint của "Tạo diện mạo").
// Chỉ để chẩn đoán: xong thì xoá 2 dòng rule trong module.
function cut(v, n) { v = String(v == null ? "" : v); return v.length > n ? v.slice(0, n) + "…(" + v.length + ")" : v; }
function clean(body) {
  try {
    var j = JSON.parse(body);
    (function strip(o) {
      if (!o || typeof o !== "object") return;
      for (var k in o) {
        if (k === "analytics") { o[k] = "…"; continue; }
        if (typeof o[k] === "string" && o[k].length > 120) o[k] = o[k].slice(0, 120) + "…(" + o[k].length + ")";
        else strip(o[k]);
      }
    })(j);
    return JSON.stringify(j);
  } catch (e) { return cut(body, 400); }
}
var path = "";
try { path = ($request.url || "").replace(/^https:\/\/api\.locketcamera\.com/, "").split("?")[0]; } catch (e) {}
if (typeof $response === "undefined") {
  try { $persistentStore.write(clean($request.body || ""), "lg_req_" + path); } catch (e) {}
  $done({});
} else {
  var rq = "";
  try { rq = $persistentStore.read("lg_req_" + path) || ""; } catch (e) {}
  try {
    $notification.post("LOG " + path, "HTTP " + ($response.status || $response.statusCode || "?"),
      "REQ " + cut(rq, 500) + "\nRES " + cut(clean($response.body || ""), 600));
  } catch (e) {}
  $done({});
}
