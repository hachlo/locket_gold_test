
try {
    var obj = JSON.parse($response.body || "{}");
    var result = obj.result || {};

    var debug = {
        http_status: $response.status || $response.statusCode,
        result_status: result.status,
        errors: result.errors || []
    };

    $notification.post(
        "NGL Post Response V3",
        "Chi tiết lỗi máy chủ",
        JSON.stringify(debug, null, 2)
    );

} catch (e) {
    console.log("NGL Debug: " + e.message);
}

$done({});
