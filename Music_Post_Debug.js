
try {
    var obj = JSON.parse($request.body || "{}");
    var data = obj.data || obj;
    var overlays = data.overlays || [];

    $notification.post(
        "Music Post Debug",
        "Overlay Data",
        JSON.stringify(overlays, null, 2)
    );
} catch (e) {
    console.log("Music Debug: " + e.message);
}

$done({});
