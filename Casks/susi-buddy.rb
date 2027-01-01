cask "susi-buddy" do
  version "3.18.69"
  arch arm: "aarch64", intel: "x86_64"
  sha256 arm: "f3f622cb2f985860511043977c932cdf9d8a0a46689813d80ca50e76080eba38", intel: "59875cc2a8050e7052a852e1a4841fff664087f92847ac54accde7080a68a0fe"
  url "https://susi.thevar.cc/v1/foundation/download/susi-agent-vault-#{version}-macos-#{arch}.zip"
  name "Susi Buddy"
  desc "Zero-config personal AI assistant with local memory and pluggable Add-ons"
  homepage "https://susi.thevar.cc"
  app "susi-agent-vault-#{version}-macos-#{arch}/Susi Wall.app", target: "Susi Buddy.app"
end
