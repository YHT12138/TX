

import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView38006 } from "../view/38006/ActView38006";


@RegisterActConfig(38006)
export class ActConfig38006 implements ActivityConfigInterface {
    code = 38006;
    view = ActView38006;





}