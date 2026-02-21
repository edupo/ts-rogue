import { Color, DisplayMode, Engine, FadeInOut } from "excalibur";
import { loader } from "./resources";
import { MyLevel } from "./level";
import { LogoScene } from "./logo/logo"

// Goal is to keep main.ts small and just enough to configure the engine

const game = new Engine({
  width: 320, // Logical width and height in game pixels
  height: 240,
  displayMode: DisplayMode.FitScreenAndFill, // Display mode tells excalibur how to fill the window
  pixelArt: true, // pixelArt will turn on the correct settings to render pixel art without jaggies or shimmering artifacts
  scenes: {
    logo: LogoScene,
    start: MyLevel,
  },
});

game.start('logo', { // name of the start scene 'start'
  loader, // Optional loader (but needed for loading images/sounds)
  inTransition: new FadeInOut({ // Optional in transition
    duration: 1000,
    direction: 'in',
    color: Color.fromHex("#141013")
  })
}).then(() => {
  // Do something after the game starts
});