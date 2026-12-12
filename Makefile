SHELL := /bin/sh
NODE ?= node

.PHONY: start test verify icons

start:
	$(NODE) server/server.js --port 4325 --root public

test:
	$(NODE) --test test/math.test.js test/validate.test.js test/server.test.js

verify:
	$(NODE) scripts/check-static.mjs
	$(NODE) --test test/math.test.js test/validate.test.js test/server.test.js

icons:
	$(NODE) scripts/generate-icons.mjs
