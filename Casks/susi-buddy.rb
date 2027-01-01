cask "susi-buddy" do
  version "3.18.70"
  arch arm: "aarch64", intel: "x86_64"
  sha256 arm: "93e9d6273c2fcbf90b7415a240e70c6a4200c9bc3de8985239377fad65dcd61c", intel: "8b57ad9c7c4e8f518030b0998904eaafb0d02339a672a75763dc248eeeaf0528"
  url "https://susi.thevar.cc/v1/foundation/download/susi-agent-vault-#{version}-macos-#{arch}.zip"
  name "Susi Buddy"
  desc "Zero-config personal AI assistant with local memory and pluggable Add-ons"
  homepage "https://susi.thevar.cc"
  app "susi-agent-vault-#{version}-macos-#{arch}/Susi Wall.app", target: "Susi Buddy.app"
end
