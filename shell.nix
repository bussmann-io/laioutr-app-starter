{
  pkgs ? import <nixpkgs> { },
}:

pkgs.mkShellNoCC {
  buildInputs = with pkgs; [
    nodejs_24
    pnpm
    actionlint
    zizmor
  ];

  shellHook = ''
    export PNPM_HOME="$HOME/.pnpm"
    export PATH="$PNPM_HOME:$PATH"
  '';
}
