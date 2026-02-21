import { ExcaliburGraphicsContextWebGL, PostProcessor, ScreenShader } from "excalibur";
import logoCorrectSource from './logo2-fragment.glsl?raw';

export class LogoPostProcessor implements PostProcessor {

  public _shader!: ScreenShader;

  initialize(gc: ExcaliburGraphicsContextWebGL): void {
    this._shader = new ScreenShader(gc, logoCorrectSource);
  }

  getLayout(): ex.VertexLayout {
    return this._shader.getLayout();
  }

  getShader(): ex.Shader {
    return this._shader.getShader();
  }
}