class SusiBuddy < Formula
  desc "Zero-config personal AI assistant with local memory and pluggable Add-ons"
  homepage "https://susi.thevar.cc"
  version "3.18.52"

  on_linux do
    if Hardware::CPU.intel?
      url "https://github.com/intellibitz/susi-buddy/releases/download/v3.18.52/susi-agent-vault-3.18.52-linux-x86_64.tar.gz"
      sha256 "4977e4952e9cf9192b03277d2ab746f065603cc8c5d13664847b5bdcf04be311"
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
