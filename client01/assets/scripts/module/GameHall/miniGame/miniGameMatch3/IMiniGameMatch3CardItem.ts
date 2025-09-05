//1

import { IRenderData, STATUS } from "./MiniGameMatch3ViewComponent";

export interface IMiniGameMatch3CardItem {
    id: string;
    status: STATUS;
    x: number;
    y: number;
    z: number;
    getOutZ: number;
    renderData?: IRenderData;
}
