
try {
    var obj = JSON.parse($response.body || "{}");
    var data = obj.result || obj.data || obj;
    var matches = [];

    function scan(value, path) {
        if (!value || typeof value !== "object") return;

        Object.keys(value).forEach(function(key) {
            var v = value[key];
            var p = path + "." + key;

            if (/caption|overlay|payload|link/i.test(key)) {
                matches.push(p);
            }

            if (typeof v === "object") {
                scan(v, p);
            }
        });
    }

    scan(data, "result");

    $notification.post(
        "NGL Overlay Debug",
        "Các trường dữ liệu caption",
        matches.slice(0, 60).join("\n") ||
        "Không tìm thấy trường liên quan"
    );

} catch (e) {
    $notification.post(
        "NGL Overlay Debug",
        "Error",
        e.message
    );
}

$done({});
