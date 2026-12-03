
var changed = false;
var output = {};

try {
    var obj = JSON.parse($request.body || "{}");
    var data = obj.data || obj;
    var overlays = data.overlays || [];

    overlays.forEach(function(o) {
        if (
            o.overlay_id !== "caption:ngl_anonymous_v2" ||
            !o.data
        ) return;

        var url = o.data.payload && o.data.payload.url;

        if (!url || !/^https:\/\//i.test(url)) return;

        o.overlay_id = "caption:music";
        o.overlay_type = "caption";

        o.data.type = "music";
        o.data.text = "Hỏi Ẩn Danh (NGL)";

        o.data.payload = {
            song_title: "Hỏi Ẩn Danh (NGL)",
            artist: "Website hỏi ẩn danh - không phải Spotify",
            spotify_url: url
        };

        o.alt_text = o.data.text;
        changed = true;

        $notification.post(
            "NGL Post",
            "Đã chuyển cấu trúc caption thử nghiệm",
            JSON.stringify(o, null, 2)
        );
    });

    if (changed) {
        output.body = JSON.stringify(obj);
    }

} catch (e) {
    console.log("NGL Post Error: " + e.message);
}

$done(output);
