cask "susi-buddy" do
  version "3.18.58"
  arch arm: "aarch64", intel: "x86_64"
  sha256 arm: "549245f05982836c171996660baa1b5f00067dc5483377d4a428c2c73953db75", intel: "9ec328fd9bf94bc4920d93bbf0d2bd71dd9252401d53fa24e24e20660ca606b9"
  url "https://github.com/intellibitz/susi-buddy/releases/download/v#{version}/susi-agent-vault-#{version}-macos-#{arch}.zip"
  name "Susi Buddy"
  desc "Zero-config personal AI assistant with local memory and pluggable Add-ons"
  homepage "https://susi.thevar.cc"
  app "susi-agent-vault-#{version}-macos-#{arch}/Susi Wall.app", target: "Susi Buddy.app"
end
