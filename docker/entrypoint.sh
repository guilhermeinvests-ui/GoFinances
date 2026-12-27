#!/bin/sh
set -e
node ./node_modules/typeorm/cli.js migration:run
exec node dist/server.js
