const NodeMediaServer = require("node-media-server");

const config = {
  rtmp: {
    port: Number(process.env.RTMP_PORT) || 1935,
    chunk_size: 60000,
    gop_cache: true,
    ping: 30,
    ping_timeout: 60,
  },
  http: {
    port: Number(process.env.HTTP_PORT) || 8000,
    allow_origin: process.env.ALLOW_ORIGIN || "*",
  },
  https: {
    port: Number(process.env.HTTPS_PORT) || 8443,
    key: process.env.HTTPS_KEY || "./key.pem",
    cert: process.env.HTTPS_CERT || "./cert.pem",
    allow_origin: process.env.ALLOW_ORIGIN || "*",
  },
  logType: Number(process.env.LOG_TYPE) || 3, // Log everything
};

var nms = new NodeMediaServer(config);

nms.on("preConnect", (id, args) => {
  console.log(
    "[NodeEvent on preConnect]",
    `id=${id} args=${JSON.stringify(args)}`,
  );
});

nms.on("postConnect", (id, args) => {
  console.log(
    "[NodeEvent on postConnect]",
    `id=${id} args=${JSON.stringify(args)}`,
  );
});

nms.on("doneConnect", (id, args) => {
  console.log(
    "[NodeEvent on doneConnect]",
    `id=${id} args=${JSON.stringify(args)}`,
  );
});

nms.run();

console.log("Node Media Server is running on:");
console.log(`RTMP: rtmp://localhost:${config.rtmp.port}`);
console.log(`HTTP: http://localhost:${config.http.port}`);
console.log(`HTTPS: https://localhost:${config.https.port}`);
