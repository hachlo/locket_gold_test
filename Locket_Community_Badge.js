const API = "https://locket-community.ngatran290173.workers.dev/badge";

const username = "adsontest123";

$httpClient.get(
  API + "?username=" + encodeURIComponent(username),
  function (error, response, data) {
    if (error) {
      console.log("[Community] Error: " + error);
      return $done({});
    }

    try {
      const result = JSON.parse(data);

      console.log("[Community] Username: " + username);
      console.log("[Community] Member: " + result.member);
      console.log("[Community] Badge: " + result.badge);
    } catch (e) {
      console.log("[Community] " + e.message);
    }

    $done({});
  }
);
