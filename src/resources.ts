import { ImageSource, DefaultLoader } from "excalibur";

export const Resources = {
  Sword: new ImageSource("./images/sword.png"),
  Logo: new ImageSource("./images/logo.png"),
} as const;

export const loader = new DefaultLoader();
for (const res of Object.values(Resources)) {
  loader.addResource(res);
}
