# Local development commands. Run `make` to list them.
# `backend` and `frontend` stay in the foreground: run each one in its own terminal
# and stop it with Ctrl+C.

ANDROID_HOME ?= $(HOME)/Library/Android/sdk
EMULATOR := $(ANDROID_HOME)/emulator/emulator
ADB := $(ANDROID_HOME)/platform-tools/adb
# The Android virtual device to start. Another one: `make frontend AVD=<name>`.
AVD ?= Pixel_5_API_34

.DEFAULT_GOAL := help
.PHONY: help install db backend backend-build backend-debug coverage emulator frontend up stop

help: ## List the commands
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*## "} {printf "  make %-14s %s\n", $$1, $$2}'

install: ## Install the dependencies and create the .env files that are missing
	npm --prefix backend ci
	npm --prefix frontend ci
	cp -n backend/.env.example backend/.env || true
	cp -n frontend/.env.example frontend/.env || true

db: ## Start MongoDB and wait until it is ready
	docker compose up -d --wait mongodb

backend: db ## Start the API on port 3000; it restarts when a file changes
	npm --prefix backend run start:dev

backend-build: ## Compile the API into backend/dist
	npm --prefix backend run build

backend-debug: db ## Same as backend, with the debugger on port 9229 for Zed
	npm --prefix backend run start:debug

coverage: ## Run the unit tests and show the coverage of the domain; fails below 80%
	npm --prefix backend run test:cov
	@echo "Detailed report, file by file: backend/coverage/index.html"

emulator: ## Start the Android emulator, unless one is running, and wait until it boots
	@if $(ADB) devices | grep -q '^emulator-'; then \
		echo "The emulator is already running."; \
	else \
		nohup $(EMULATOR) -avd $(AVD) -no-snapshot-save > /dev/null 2>&1 & \
		echo "Starting $(AVD)..."; \
	fi
	@$(ADB) wait-for-device shell 'while [ "$$(getprop sys.boot_completed)" != 1 ]; do sleep 2; done'
	@echo "The emulator is ready."

frontend: emulator ## Open the app in the emulator, served by Expo
	npm --prefix frontend run android

up: ## Run MongoDB and the API in Docker containers, built from the current code
	docker compose up -d --build --wait

stop: ## Stop the containers, keeping the data, and shut down the emulator
	docker compose down
	-$(ADB) emu kill
