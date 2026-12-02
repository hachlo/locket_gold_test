
try {
    var obj = JSON.parse($response.body || "{}");
    var error = obj.error || {};

    var debug = {
        http_status: $response.status || $response.statusCode,
        error_code: error.code,
        error_status: error.status,
        error_message: error.message,
        result_status: obj.result && obj.result.status,
        response_keys: Object.keys(obj)
    };

    $notification.post(
        "NGL Post Response",
        "Kết quả gửi ảnh",
        JSON.stringify(debug, null, 2)
    );
} catch (e) {
    $notification.post(
        "NGL Post Response",
        "Lỗi đọc phản hồi",
        e.message
    );
}

$done({});
