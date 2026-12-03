
try {
    var obj = JSON.parse($request.body || "{}");
    var matches = [];

    function scan(value, path) {
        if (!value || typeof value !== "object") return;

        if (
            value.caption_type === "link" ||
            /ngl/i.test(value.overlay_id || "")
        ) {
            matches.push({
                path: path,
                overlay_id: value.overlay_id,
                caption_type: value.caption_type,
                display_text: value.display_text,
                payload_fields: value.payload_fields
            });
        }

        Object.keys(value).forEach(function(key) {
            if (typeof value[key] === "object") {
                scan(value[key], path + "." + key);
            }
        });
    }

    scan(obj, "request");

    $notification.post(
        "NGL Overlay Request",
        "Kiểm tra caption gửi lên",
        JSON.stringify(matches, null, 2)
    );

} catch (e) {
    console.log("NGL Request Error: " + e.message);
}

$done({});
