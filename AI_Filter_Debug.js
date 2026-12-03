
var isResponse = typeof $response !== "undefined";
var title = isResponse ? "AI Filter Response" : "AI Filter Request";

function inspect(value, depth) {
    if (depth > 5) return typeof value;
    if (value === null) return "null";

    if (Array.isArray(value)) {
        return value.length ? [inspect(value[0], depth + 1)] : [];
    }

    if (typeof value === "object") {
        var out = {};
        Object.keys(value).forEach(function(key) {
            out[key] = inspect(value[key], depth + 1);
        });
        return out;
    }

    return typeof value;
}

try {
    var raw = isResponse ? $response.body : $request.body;
    var obj = JSON.parse(raw || "{}");

    var info = {
        structure: inspect(obj, 0)
    };

    if (isResponse) {
        info.http_status = $response.status;
        if (obj.result) {
            info.result_status = obj.result.status;
        }
    } else {
        var d = obj.data || {};
        info.filter_id = d.filter_id || "";
        info.has_image_url = !!d.image_url;
    }

    var message = JSON.stringify(info, null, 2);
    console.log(title + "\n" + message);
    $notification.post(title, "", message);

} catch (e) {
    $notification.post(title, "Debug error", e.message);
}

$done({});
