
var body = $response.body || "{}";

try {
    var obj = JSON.parse(body);
    var data = obj.result || obj.data || obj;

    var keys = Object.keys(data);

    console.log("[Spotify Debug] Fields: " + keys.join(", "));

    $notification.post(
        "Spotify Debug",
        "Đã nhận dữ liệu bài hát",
        keys.join(", ")
    );
} catch (e) {
    console.log("[Spotify Debug] Error: " + e.message);
}

$done({});
