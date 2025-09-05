import { RegisterActConfig } from "../RegisterActConfig";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { ActView3363 } from "../view/363/ActView3363";
import { ActConfig2363 } from "./ActConfig2363";


@RegisterActConfig(3363)
export class ActConfig3363 extends ActConfig2363 {
    code = 3363
    view = ActView3363

  
}