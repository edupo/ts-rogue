import { Engine, Color, Scene, Sprite, ScreenElement, SpriteSheet, SceneActivationContext, easeInOutCubic, ScreenShader, ExcaliburGraphicsContextWebGL } from "excalibur"
import { Resources } from "../resources"
import { LogoPostProcessor } from "./postProcessor"

export class LogoScene extends Scene{
  public cursorBlinkDelay = 750;
  private _maxDuration = 10000;
  private _startT = 0;

  private _bgSprite: Sprite | undefined;
  private _postProcessor?: LogoPostProcessor;


  override onInitialize (engine: Engine): void {
    const spriteSheet = SpriteSheet.fromImageSource({
      image: Resources.Logo,
      grid: {
        columns: 1,
        rows: 3,
        spriteWidth: 320,
        spriteHeight: 240,
      },
    })
    this._bgSprite = spriteSheet.getSprite(0, 0)
    this._bgSprite.sourceView.x = 40
    this._bgSprite.sourceView.y = 100
    const bg = new ScreenElement({
      graphic: this._bgSprite,
    })
    const logo = new ScreenElement({
      graphic: spriteSheet.getSprite(0, 1),
    })
    const cursor = new ScreenElement({
      graphic: spriteSheet.getSprite(0, 2),
    })

    this.add(bg)
    this.add(logo)
    this.add(cursor)

    // Blink the cursor
    cursor.actions.repeatForever(ctx => {
      ctx.fade(1, 50);
      ctx.delay(this.cursorBlinkDelay);
      ctx.fade(0, 50);
      ctx.delay(this.cursorBlinkDelay);
    })

    // Move the background
    // bg.actions.moveTo({pos: vec(40, 100), duration: 10000, easing: easeInOutCubic})

    this.backgroundColor = Color.fromHex("#141013")

    this._startT = performance.now()
  }

  override onPreUpdate (engine: Engine, elapsed: number): void {
    if (this._bgSprite)
    {
      const t = Math.min(1, (performance.now() - this._startT) / this._maxDuration);
      this._bgSprite.sourceView.x = -((easeInOutCubic(t) * 80) - 40);
      this._bgSprite.sourceView.y = -((easeInOutCubic(t) * 200) - 100);
    }
  }
  override onActivate (context: SceneActivationContext) {
    this._postProcessor = new LogoPostProcessor();
    context.engine.graphicsContext.addPostProcessor(this._postProcessor);
  }

  override onDeactivate (context: SceneActivationContext) {
    if (this._postProcessor)
    {
      context.engine.graphicsContext.removePostProcessor(this._postProcessor);
    }
  }
}