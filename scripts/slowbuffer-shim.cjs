// Node 26 removed buffer.SlowBuffer, which Next.js 12's bundled jsonwebtoken
// references during build and server startup.
const buffer = require("buffer");
if (!buffer.SlowBuffer) {
  buffer.SlowBuffer = buffer.Buffer;
}
