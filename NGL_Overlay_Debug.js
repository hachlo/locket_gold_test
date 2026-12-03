
try {
    var obj = JSON.parse($response.body || "{}");
    var result = obj.result || obj;
    var data = result.data || result;
    var ranked = data.ranked || [];

    var captions = ranked.map(function(item, i) {
        var c = item.candidate || {};

        return {
            index: i,
            overlay_id: c.overlay_id,
            caption_type: c.caption_type,
            payload_fields: c.payload_fields
        };
    });

    var output = JSON.stringify(captions, null, 2);

    console.log(output);

    $notification.post(
        "NGL Overlay Debug V2",
        "Danh sách caption",
        captions.map(function(c) {
            return c.index + ": " +
                c.overlay_id + " | " +
                c.caption_type +
                (c.payload_fields
                    ? " | " + JSON.stringify(c.payload_fields)
                    : "");
        }).join("\n")
    );

} catch (e) {
    console.log("NGL Error: " + e.message);
}

$done({});
