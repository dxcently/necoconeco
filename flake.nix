{
  description = "necoconeco — startpage / blog / portfolio";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { nixpkgs, ... }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" "aarch64-darwin" ];
      forAll = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
    in
    {
      devShells = forAll (pkgs: {
        default = pkgs.mkShell {
          packages = with pkgs; [
            bun          # install + workspaces + TS runtime (bridge tool)
            nodejs_24    # Astro's reference runtime; fallback if a dep dislikes Bun
            # astro:assets → sharp. The prebuilt binary usually works, but a
            # source build needs these; harmless to have.
            vips
            pkg-config
            git
          ];

          shellHook = ''
            export PATH="$PWD/node_modules/.bin:$PATH"
            echo "necoconeco  ('-')  bun $(bun --version) · node $(node --version)"
          '';
        };
      });

      formatter = forAll (pkgs: pkgs.nixfmt-rfc-style);
    };
}
