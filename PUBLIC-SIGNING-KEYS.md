# Official Release Signing Keys

Every official **Susi Buddy Free** release package (`.zip`, `.tar.gz`, `.apk`) is cryptographically signed with IntelliBitz's **Ed25519 (RFC 8032)** package signing key. Detached `.sha256` checksum sidecars are published alongside every artifact on GitHub Releases, and detached `.sig` signatures are published on both GitHub Releases and Cloudflare R2 (`https://susi.thevar.cc`) for offline Ed25519 verification.

## Active Package Signing Public Key

- **Key ID (hex):** `7c9062348ba596327e45f7cfbf74307e20671df06aeab3e7fee4ab2a13aee51c`
- **Algorithm:** Ed25519

```pem
-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEAfJBiNIulljJ+RffPv3QwfiBnHfBq6rPn/uSrKhOu5Rw=
-----END PUBLIC KEY-----
```

## Offline Verification

### 1. Verify SHA-256 Checksum
```sh
# Linux / macOS
sha256sum -c susi-agent-vault-3.18.44-linux-x86_64.tar.gz.sha256

# Windows PowerShell
Get-FileHash .\susi-agent-vault-3.18.44-windows-x86_64.zip -Algorithm SHA256
```

### 2. Verify Ed25519 Signature with OpenSSL
Save the PEM block above as `package-signing-key.pem`, then run:
```sh
openssl pkeyutl -verify -pubin -inkey package-signing-key.pem \
  -rawin -in susi-agent-vault-3.18.44-linux-x86_64.tar.gz \
  -sigfile susi-agent-vault-3.18.44-linux-x86_64.tar.gz.sig
```
Expected output: `Signature Verified Successfully`.
