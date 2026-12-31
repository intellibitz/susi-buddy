class SusiBuddy < Formula
  desc "Zero-config personal AI assistant with local memory and pluggable Add-ons"
  homepage "https://susi.thevar.cc"
  version "3.18.69"

  on_linux do
    if Hardware::CPU.intel?
      url "https://github.com/intellibitz/susi-buddy/releases/download/v3.18.69/susi-agent-vault-3.18.69-linux-x86_64.tar.gz"
      sha256 "c5766d96cf39c2e78017098638d9aea854ec5c9b4528dad666132f72c703e1bc"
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
