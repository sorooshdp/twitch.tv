const NodeMediaServer = require("node-media-server");
const config = {
    rtmp: {
        port: 1935,
        chunk_size: 60000,
        gop_cache: true,
        ping: 30,
        ping_timeout: 60,
    },
    http: {
        port: 8000,
        allow_origin: "*"
    },
    https: {
        port: 8443,
        key: "./key.pem",
        cert: "./cert.pem",
        allow_origin: "*",
    },
    logType: 3, // Log everything
};

var nms = new NodeMediaServer(config);

nms.on('preConnect', (id, args) => {
  console.log('[NodeEvent on preConnect]', `id=${id} args=${JSON.stringify(args)}`);
});

nms.on('postConnect', (id, args) => {
  console.log('[NodeEvent on postConnect]', `id=${id} args=${JSON.stringify(args)}`);
});

nms.on('doneConnect', (id, args) => {
  console.log('[NodeEvent on doneConnect]', `id=${id} args=${JSON.stringify(args)}`);
});

nms.run();

console.log('Node Media Server is running on:');
console.log(`RTMP: rtmp://localhost:${config.rtmp.port}`);
console.log(`HTTP: http://localhost:${config.http.port}`);
console.log(`HTTPS: https://localhost:${config.https.port}`);