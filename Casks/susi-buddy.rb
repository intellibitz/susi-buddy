cask "susi-buddy" do
  version "3.18.64"
  arch arm: "aarch64", intel: "x86_64"
  sha256 arm: "46e07b8d757b626ad356cf8756de2f6c777239c519e5644c499eb3bc2f4a03b9", intel: "59875cc2a8050e7052a852e1a4841fff664087f92847ac54accde7080a68a0fe"
  url "https://susi.thevar.cc/v1/foundation/download/susi-agent-vault-#{version}-macos-#{arch}.zip"
  name "Susi Buddy"
  desc "Zero-config personal AI assistant with local memory and pluggable Add-ons"
  homepage "https://susi.thevar.cc"
  app "susi-agent-vault-#{version}-macos-#{arch}/Susi Wall.app", target: "Susi Buddy.app"
end
