import React from "react";
import { Composition, registerRoot } from "remotion";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/matahari/Bridge";
const Root: React.FC = () => (
  <Composition id="MatahariFull" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={60} width={1080} height={1920} />
);
registerRoot(Root);
