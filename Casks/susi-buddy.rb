cask "susi-buddy" do
  version "3.18.55"
  arch arm: "aarch64", intel: "x86_64"
  sha256 arm: "0f988b9a07bb1b9b76f539f42e7aaafe7c0916722623fa08d56bfa25c3b7d81a", intel: "296aac76915c950e325197c85f6566ccdf28f05cbf17b97f22c484da22609527"
  url "https://github.com/intellibitz/susi-buddy/releases/download/v#{version}/susi-agent-vault-#{version}-macos-#{arch}.zip"
  name "Susi Buddy"
  desc "Zero-config personal AI assistant with local memory and pluggable Add-ons"
  homepage "https://susi.thevar.cc"
  app "susi-agent-vault-#{version}-macos-#{arch}/Susi Wall.app"
end
