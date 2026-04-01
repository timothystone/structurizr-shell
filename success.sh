#!/usr/bin/env bash

function log_info() {
  >&2 echo -e "[\\e[1;94mINFO\\e[0m] $*"
}

function log_warn() {
  >&2 echo -e "[\\e[1;93mWARN\\e[0m] $*"
}

function log_error() {
  >&2 echo -e "[\\e[1;91mERROR\\e[0m] $*"
}

# check number of arguments
if [[ "$#" -lt 1 ]]; then
  log_error "Missing arguments"
  log_error "Usage: $0 <next version>"
  exit 1
fi

log_info "Customize this script, success.sh, for more functionality, i.e., tag patch and minor aliases, or delete tags."
exit 0
