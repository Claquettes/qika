FROM node:24-alpine AS model
# Kokoro 82M v1.1 (Apache-2.0). The checksum pins the exact file.
ADD --checksum=sha256:6ea79a9e7384721688b715d0fd4075a057559ca98e82b17760ead993918c777c \
  https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-int8-multi-lang-v1_1.tar.bz2 /tmp/model.tar.bz2
RUN mkdir /model /unpacked && tar -xjf /tmp/model.tar.bz2 -C /unpacked --strip-components=1 \
  && cd /unpacked && mv LICENSE model.int8.onnx voices.bin tokens.txt lexicon-us-en.txt lexicon-zh.txt /model/

# The speech engine is built for glibc: Alpine cannot run it.
FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=model /model /model
COPY package*.json ./
RUN npm ci --ignore-scripts && npm cache clean --force
COPY server.js speaker.js ./
USER node
EXPOSE 8080
CMD ["node", "server.js"]
