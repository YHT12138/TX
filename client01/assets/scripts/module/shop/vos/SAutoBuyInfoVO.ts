import { List } from "../../../extension/basecore/List";

export class SAutoBuyInfoVO {
    public autoBuyIds: List<number>;
    public autoSwitch: boolean;
    public autoBuyDt: number;

    public constructor(params?) {
        params && this.update(params)
    }

    public update(params) {
        this.autoBuyIds = new List<number>();
        this.autoBuyIds.clear();
        if (params.autoBuyIds) {
            for (let i = 0; i < params.autoBuyIds.length; i++) {
                this.autoBuyIds.push(params.autoBuyIds[i]);
            }
        }
        this.autoSwitch = params.autoSwitch;
        this.autoBuyDt = params.autoBuyDt;
    }
}