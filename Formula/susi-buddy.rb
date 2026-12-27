class SusiBuddy < Formula
  desc "Zero-config personal AI assistant with local memory and pluggable Add-ons"
  homepage "https://susi.thevar.cc"
  version "3.18.64"

  on_linux do
    if Hardware::CPU.intel?
      url "https://github.com/intellibitz/susi-buddy/releases/download/v3.18.64/susi-agent-vault-3.18.64-linux-x86_64.tar.gz"
      sha256 "44a721ce1a7ec6a9be1428597057ada6d48c9819a96f39698e7d6d9a079f0bae"
    end
  end

  def install
    bin.install "bin/susi"
    bin.install "bin/susi-wall"
    pkgshare.install Dir["share/susi/*"] if (buildpath/"share/susi").exist?
    (share/"applications").install "share/applications/susi.desktop" if (buildpath/"share/applications/susi.desktop").exist?
    (share/"icons/hicolor/scalable/apps").install "share/icons/hicolor/scalable/apps/susi.svg" if (buildpath/"share/icons/hicolor/scalable/apps/susi.svg").exist?
  end

  test do
    assert_match "susi #{version}", shell_output("#{bin}/susi --version")
  end
end
