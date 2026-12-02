
try {
    var obj = JSON.parse($response.body || "{}");
    var data = obj.result || obj.data || obj;

    var debug = {
        artist: data.artist,
        image_url: data.image_url,
        isrc: data.isrc,
        preview_url: data.preview_url,
        song_name: data.song_name,
        spotify_url: data.spotify_url,
        status: data.status
    };

    var output = JSON.stringify(debug, null, 2);

    console.log(output);

    $notification.post(
        "Spotify Debug V2",
        "Music Caption Data",
        output
    );

} catch (e) {
    console.log("Error: " + e.message);
}

$done({});
