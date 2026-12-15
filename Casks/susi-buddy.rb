cask "susi-buddy" do
  version "3.18.52"
  arch arm: "aarch64", intel: "x86_64"
  sha256 arm: "0499063ca869d3496ba4a44eb5de2bb6f580596785c0a4e166e7344780adc0ca", intel: "1f29fde5061a0d61f93daceaffbcc8ecdc22c59aa4d063be141bcc063fae64dd"
  url "https://github.com/intellibitz/susi-buddy/releases/download/v#{version}/susi-agent-vault-#{version}-macos-#{arch}.zip"
  name "Susi Buddy"
  desc "Zero-config personal AI assistant with local memory and pluggable Add-ons"
  homepage "https://susi.thevar.cc"
  app "susi-agent-vault-#{version}-macos-#{arch}/Susi Wall.app"
end
