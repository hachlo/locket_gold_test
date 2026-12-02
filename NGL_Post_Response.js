
try {
    var obj = JSON.parse($response.body || "{}");
    var result = obj.result || {};

    var debug = {
        http_status: $response.status || $response.statusCode,
        result_status: result.status,
        message: result.message,
        error: result.error,
        reason: result.reason,
        code: result.code,
        result_keys: Object.keys(result)
    };

    $notification.post(
        "NGL Post Response V2",
        "Chi tiết lỗi",
        JSON.stringify(debug, null, 2)
    );

} catch (e) {
    console.log("NGL Debug: " + e.message);
}

$done({});
