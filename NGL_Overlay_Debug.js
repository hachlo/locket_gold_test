
try {
    var obj = JSON.parse($response.body || "{}");
    var result = obj.result || obj;
    var data = result.data || result;
    var ranked = data.ranked || [];

    var links = ranked.filter(function(item) {
        var c = item.candidate || {};

        return c.caption_type === "link" ||
            /ngl|link/i.test(c.overlay_id || "");
    });

    var output = JSON.stringify(links, null, 2);

    console.log("[NGL Overlay V3] " + output);

    $notification.post(
        "NGL Overlay Debug V3",
        "Chi tiết Link Caption",
        output
    );

} catch (e) {
    console.log("NGL Error: " + e.message);
}

$done({});
