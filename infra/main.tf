terraform {
  required_version = ">= 1.8"
  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.0"
    }
  }
}

provider "cloudflare" {}

variable "zone" {
  type    = string
  default = "tellsiddh.com"
}

variable "api_hostname" {
  type    = string
  default = "footnote-api.tellsiddh.com"
}

data "cloudflare_zone" "site" {
  filter = { name = var.zone }
}

locals {
  account_id = data.cloudflare_zone.site.account.id
}

resource "cloudflare_d1_database" "footnote" {
  account_id = local.account_id
  name       = "footnote"
  read_replication = {
    mode = "disabled"
  }

  lifecycle {
    prevent_destroy = true
  }
}

resource "cloudflare_workers_script" "api" {
  account_id         = local.account_id
  script_name        = "footnote-api"
  main_module        = "worker.js"
  content_file       = "${path.module}/../api/worker.js"
  content_sha256     = filesha256("${path.module}/../api/worker.js")
  compatibility_date = "2026-12-01"

  bindings = [{
    name = "DB"
    type = "d1"
    id   = cloudflare_d1_database.footnote.id
  }]

  observability = {
    enabled = true
  }
}

resource "cloudflare_workers_custom_domain" "api" {
  account_id = local.account_id
  zone_id    = data.cloudflare_zone.site.id
  hostname   = var.api_hostname
  service    = cloudflare_workers_script.api.script_name
}

resource "cloudflare_ruleset" "cache" {
  zone_id = data.cloudflare_zone.site.id
  name    = "Cache rules"
  kind    = "zone"
  phase   = "http_request_cache_settings"
  rules = [{
    ref         = "footnote_browser_ttl"
    description = "Footnote: let browsers follow GitHub Pages' cache headers"
    expression  = "(http.host eq \"footnote.tellsiddh.com\")"
    action      = "set_cache_settings"
    action_parameters = {
      browser_ttl = {
        mode = "respect_origin"
      }
    }
  }]
}

output "api_url" {
  value = "https://${var.api_hostname}"
}
