# Production domain and TLS diagnostics

Read-only checks were performed on 13 December 2026 for `sebslabs.com` and `www.sebslabs.com`. The configured canonical origin is `https://www.sebslabs.com`. DNS and hosting settings were not modified.

| Check | Observed result |
| --- | --- |
| Apex A | `66.29.153.202` |
| WWW resolution | `www.sebslabs.com` CNAME to `sebslabs.com`, resolving to `66.29.153.202` |
| AAAA | No IPv6 address returned for either host by the queried resolver |
| Name servers | `dns1.registrar-servers.com`, `dns2.registrar-servers.com` |
| Presented certificate on both SNI names | Subject CN `*.web-hosting.com`; SANs `*.web-hosting.com` and `web-hosting.com` |
| Issuer | SSL.com TLS Issuing RSA CA R1 |
| Certificate validity | 3 November 2026 15:55:12 UTC through 20 May 2027 15:34:46 UTC |
| Validated HTTPS | Both requests failed hostname verification with `ERR_TLS_CERT_ALTNAME_INVALID`. Curl also reported `SEC_E_WRONG_PRINCIPAL` during the diagnostic. |
| Plain HTTP apex | LiteSpeed returned 301 to `https://sebslabs.com/`, which then fails hostname validation. |
| Plain HTTP WWW | The first request produced no HTTP status before its deadline. |
| Hosting custom domains | The public response identifies LiteSpeed on the apex HTTP listener. Project or vhost ownership and the TLS termination configuration require hosting access. |

The certificate is within its validity dates. Its SANs cover neither requested hostname. The symptom is consistent with a default TLS virtual host or DNS targeting an endpoint that lacks the intended domain binding. The public observations cannot distinguish those cases.

## Owner-approved remediation sequence

1. Find the intended production project and identify where HTTPS terminates. Confirm its exact configured apex, WWW, target records and any CDN or proxy overrides.
2. Compare authoritative A, AAAA, CNAME and CAA answers against that provider's instructions. Review the planned change with the owner before touching DNS.
3. Attach both hostnames to the same intended deployment and verify domain ownership. Provision a certificate that covers both names, or separate valid certificates on the correct listeners. Check renewal settings.
4. Rerun strict SNI and chain verification for each name. Review issuer, SANs and expiry. Test from a second network after DNS propagation.
5. Verify the HTTP and HTTPS alternate origins redirect to the canonical WWW HTTPS site. Preserve paths and query strings. Check for loops and intermediate redirects.
6. Confirm final HTTP status, canonical tags, production indexing, robots, XML sitemap, RSS, LLMS.txt, social images and public service pages over valid HTTPS before submitting anything.

Verification was kept enabled throughout the diagnostic. No valid public HTTPS behavior or crawler accessibility can be inferred while the hostname mismatch remains.
