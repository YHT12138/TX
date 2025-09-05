import { RefClass } from "../../../../extension/basecore/RefDecorator";

@RefClass
export class BattleAIDoingSkillInfo {
    public resIDs: number[] = [];
    public timeout: number = 5;
    public quick: boolean = false;
    public sourceID: number = 0;
    public skillID: number = 0;
    public removeRes(id: number): number {
        let k = this.resIDs.indexOf(id);
        if (k >= 0) {
            return this.resIDs.splice(k, 1)[0];
        }
        return -1;
    }
}
