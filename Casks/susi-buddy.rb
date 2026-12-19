cask "susi-buddy" do
  version "3.18.57"
  arch arm: "aarch64", intel: "x86_64"
  sha256 arm: "e42ca1633d14a359adb992f833a4b19da3444a2fc778431b2483e8b4438f719d", intel: "2596882969a7cd26a66f34417f9d2c9e9d13fcbeaf0d225eda496d5bfe5a7ca1"
  url "https://github.com/intellibitz/susi-buddy/releases/download/v#{version}/susi-agent-vault-#{version}-macos-#{arch}.zip"
  name "Susi Buddy"
  desc "Zero-config personal AI assistant with local memory and pluggable Add-ons"
  homepage "https://susi.thevar.cc"
  app "susi-agent-vault-#{version}-macos-#{arch}/Susi Wall.app"
end
