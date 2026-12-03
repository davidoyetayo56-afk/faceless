import React from "react";
import {Composition} from "remotion";
import {DancingPlague} from "./Video";
export const Root: React.FC = () => <Composition id="Main" component={DancingPlague} durationInFrames={2250} fps={25} width={1920} height={1080}/>;
