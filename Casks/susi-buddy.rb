cask "susi-buddy" do
  version "3.18.54"
  arch arm: "aarch64", intel: "x86_64"
  sha256 arm: "64ed4dd8bbf5daba010fe9e3bae7452d064f6ef786757427d07fb742636c29fb", intel: "c3c7cf0763dde6e99aaad54f9429fec25cda6e2d2ec4da18f4e8ac29db82c4c0"
  url "https://github.com/intellibitz/susi-buddy/releases/download/v#{version}/susi-agent-vault-#{version}-macos-#{arch}.zip"
  name "Susi Buddy"
  desc "Zero-config personal AI assistant with local memory and pluggable Add-ons"
  homepage "https://susi.thevar.cc"
  app "susi-agent-vault-#{version}-macos-#{arch}/Susi Wall.app"
end
