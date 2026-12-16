# Official Release Signing Keys

Every official **Susi Buddy Free** release artifact (`.msix`, `.zip`, `.deb`, `.rpm`, `.AppImage`, `.tar.gz`, `.apk`, `.ipa`) is cryptographically signed with IntelliBitz's **Ed25519 (RFC 8032)** package signing key. Detached `.sha256` checksum sidecars and detached `.sig` signatures are published on both GitHub Releases and Cloudflare R2 (`https://susi.thevar.cc`) for offline verification.

In addition, the hosted Linux APT (`https://susi.thevar.cc/apt/`) and DNF/YUM (`https://susi.thevar.cc/rpm/`) repository metadata feeds are signed with the **Susi Release Signing** OpenPGP key.

## 1. Active Package Signing Public Key (Ed25519)

- **Key ID (hex):** `7c9062348ba596327e45f7cfbf74307e20671df06aeab3e7fee4ab2a13aee51c`
- **Algorithm:** Ed25519

```pem
-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEAfJBiNIulljJ+RffPv3QwfiBnHfBq6rPn/uSrKhOu5Rw=
-----END PUBLIC KEY-----
```

### Offline Package Verification
```sh
# 1. Verify SHA-256 checksum (Linux / macOS)
sha256sum -c susi-buddy_3.18.52_amd64.deb.sha256

# 2. Verify with Susi CLI (if installed)
susi verify-package susi-buddy_3.18.52_amd64.deb

# 3. Verify Ed25519 signature with OpenSSL (save PEM above as package-signing-key.pem)
openssl pkeyutl -verify -pubin -inkey package-signing-key.pem \
  -rawin -in susi-buddy_3.18.52_amd64.deb \
  -sigfile susi-buddy_3.18.52_amd64.deb.sig
```
Expected OpenSSL output: `Signature Verified Successfully`.

---

## 2. Linux APT / DNF Repository Signing Key (OpenPGP RSA-4096)

- **UID:** `Susi Release Signing <support@thevar.cc>`
- **Fingerprint:** `4DE27E18C574D5556DF2BAD5A432AF3A34667C00`
- **APT Keyring (binary):** `https://susi.thevar.cc/apt/susi-archive-keyring.gpg`
- **APT Keyring (armored):** `https://susi.thevar.cc/apt/susi-archive-keyring.asc`
- **RPM Public Key (armored):** `https://susi.thevar.cc/rpm/RPM-GPG-KEY-susi`

```pgp
-----BEGIN PGP PUBLIC KEY BLOCK-----

mQINBGsiFuYBEADVVx6/nH/Qc1Oqe+/zFKkgY4RVYEp4TfFA8AfuNtt9xpRS1xkb
TbetUsEVLfGBmFosBvxXCxVj+VSsUCKuejfam2fC9tRVmIwnGWL6+KVKfrMi5pf0
FLIOUUZKTzr7itvexZNqF0C2qh+e3jVGtpr0I5eGo3IzMlN4SUxy5I8MmhcqWHd0
93Ur0s7CV2N12l+LdfZTwXpCQneYrNbb5/FKcy3dBk4O+YoiioRENZXCtG9zw3iA
XF/bWGo9iXK1Q7W9d4EmZ2RQifTbehqdLlVX2ggmRYdO0aPojSKVj8GBHtCjAa/b
RUTGX8dW9drUKxOBTetPoZXLV4a/P9F8lOr3cDFLKFGtazEEkvYy9pLIiY0C9RlS
6YQRpfg2E5XPAFQ+odPxTLpFb61qzjdqFD1w+K9WaFdgApzhdb2Hh51KQLsY+5Jk
AAlRiQ5qGrhz8IwcrCnB7wYJaWi8sEg+J5mUskoe3zUzbQArathIwE318cFftFmM
Q3jHLiGAhRXwF72yF2uFvvJiYWVMUjgRhbyIc2N8W8e99DI+kl8+3wZAvLFeqHzD
msK+cvEi24U9MjhHUz1cA5R/kAVMMMRZdh5Xvk3IfiuZt18Kt3vYah9npc1GwvLr
QA4wujZXLM4Ym7vi/rxYcOkYvyerk3+vCmWgimFOTie++vsCEXdcRN9nmQARAQAB
tChTdXNpIFJlbGVhc2UgU2lnbmluZyA8c3VwcG9ydEB0aGV2YXIuY2M+iQJtBBMB
CABXFiEETeJ+GMV01VVt8rrVpDKvOjRmfAAFAmsiFuYbFIAAAAAABAAObWFudTIs
Mi41KzEuMTIsMiwxAhsDBQsJCAcCAiICBhUKCQgLAgQWAgMBAh4HAheAAAoJEKQy
rzo0ZnwABzcQAI5L0PulxqrMxxnw14kNJjSHeNFmwd/gbVdcVNN53qXsLT+cjboL
kCV88nG3AuEIQUI9Jz2kQM04lv7VifsHYaoB0bK050QOl7aH8GnT3bICv1rd4Uvr
+DJoTZ1h7AaXNHkwnpbbA34f565v5o+ukmetggGGO3PbCgiRgxsZsc7rnmAOaOP4
BB5LBaMBTTkv1i2c6W8zLJl2yAM1vVbYU7uMvTjaUr0WWb+kusUudRsGpKU31/hv
DULBdjV6heZtidMyYh6n8rshriQdtW7s20nuEGy8vmvxoVVrZUdCokJGk/FEEXjz
4YQ8bFtmwult5D+9Z7yOqgZ5r1FTVq5NsndfGGdDupwaTi0IUbwdmw24jviRj+ai
Xionb55iPPNrRxTpXY1xHyYp9bO2R3eAblwjKeTcjhaLsFOkXOZKxZPvcJMxT7SD
24ueT2xbWzFArU2A0q0a9jFGEZLKyl4z/s0HRhUs9Q0CUQ8GXMYytv2/PQhsu3oP
lmVXYGGmH3v4MiT6f/lgsZyTO9BGE62iMNdCuMAEiMXH4GMgZK3jiYLNZxgFClXI
93qg29vHiagmzhS2fr5uP9HWEawZmsGbv+k7IVS0ND2th1bQ7tnH8WJ2DNrHOY+M
t1k3/Ffw1+0IeBGHf5TB9YGmumPiXsN0v86BwmGvSCb+rrom4VzOPmHy
=hhT4
-----END PGP PUBLIC KEY BLOCK-----
```

### Offline Repository Verification
```sh
# APT Release verification
curl -fsSL https://susi.thevar.cc/apt/susi-archive-keyring.asc | gpg --import
curl -fsSL https://susi.thevar.cc/apt/dists/stable/InRelease -o InRelease
gpg --verify InRelease

# DNF/RPM repomd.xml verification
curl -fsSL https://susi.thevar.cc/rpm/RPM-GPG-KEY-susi | gpg --import
curl -fsSL https://susi.thevar.cc/rpm/repodata/repomd.xml -o repomd.xml
curl -fsSL https://susi.thevar.cc/rpm/repodata/repomd.xml.asc -o repomd.xml.asc
gpg --verify repomd.xml.asc repomd.xml
```
