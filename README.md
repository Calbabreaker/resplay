# Resplay (NES emulator)

Cool NES emulator with some debugging tools.

<img width="1917" height="1014" alt="Screenshot_20260704_043133" src="https://github.com/user-attachments/assets/34dbb783-2ed6-40a0-9096-62db47e8a32c" />

## Running

```sh
cargo run -r
cd resplay-gui && trunk serve --open # Or with wasm
```

The default controls are IKJL for the D-PAD, C for `A`, X for `B`, D for `START`, and S for `SELECT`.
This can be changed in the preferences.

Play this sample game:

https://calbabreaker.github.io/resplay/?rom=https://raw.githubusercontent.com/retrobrews/nes-games/master/flappybird.nes
