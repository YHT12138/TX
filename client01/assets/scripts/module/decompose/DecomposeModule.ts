import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { DecomposeInfo_Decompose_S2C, DecomposePreviewR_Decompose_S2C, DecomposeR_Decompose_S2C, Decompose_Decompose_C2S, GetDecomposeInfoR_Decompose_S2C, GetDecomposeRewardsR_Decompose_S2C, GetDecomposeRewards_Decompose_C2S } from "../../proxy/proto/DecomposeProto";
import { CodeCostInfo_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { DecomposeProxy } from "../../proxy/proxy/DecomposeProxy";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { DecomposeModuleEventType } from "./types/DecomposeModuleEventType";

@RefClass
@MVCRegister
export class DecomposeModule extends BaseModule<DecomposeModuleEventType> {

    private static _instance: DecomposeModule;
    public static get Ins(): DecomposeModule {
        if (!DecomposeModule._instance) {
            DecomposeModule._instance = new DecomposeModule();
        }
        return DecomposeModule._instance;
    }

    private _decomposeInfo: DecomposeInfo_Decompose_S2C;
    public get decomposeInfo(): DecomposeInfo_Decompose_S2C {
        return this._decomposeInfo;
    }

    private constructor() {
        super();
    }

    onLoad(): void {
    }
    onUpdateData(): void {
    }

    onEnterGame() {
        // this.getDecomposeInfo();
    }

    onExitGame() {
        this._decomposeInfo = undefined;
    }

    //预览
    onDecomposePreviewRResponse(s2c: DecomposePreviewR_Decompose_S2C, args: any[]) {
        let rewardPreviewData = s2c.rewardPreview.rewards

        this.dispatchEvent(DecomposeModuleEventType.DecomposePreviewResponse,rewardPreviewData)
    }

    //分解
    onDecomposeRResponse(s2c: DecomposeR_Decompose_S2C, args: any[]) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
        

        this.dispatchEvent(DecomposeModuleEventType.DecomposeRResponse)

    }


    // /**分解接口 */
    // public decomposeRequest(type: EEntityType_Common_Enum, list: List<UuidCostInfo_GameDef_S2C> | List<CodeCostInfo_GameDef_S2C>, cb?: Function): void {
    // 	let param = this._getDecomposeParam(type, list);
    // 	DecomposeProxy.Ins.DecomposeRequest(param, [cb]);
    // }

    // public onDecomposeRResponse(s2c: DecomposeR_Decompose_S2C, args: any[]): void {
    // 	EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost);
    // 	DecomposeModule.Ins.dispatchEvent(DecomposeModuleEventType.DecomposeRResponse);
    // 	this._updateDecomposeInfo(s2c.info);
    // 	if(args[0] instanceof Function) args[0]();
    // }

    // /**分解奖励预览 */
    // public decomposePreviewRequest(type: EEntityType_Common_Enum, list: List<UuidCostInfo_GameDef_S2C> | List<CodeCostInfo_GameDef_S2C>, cb?: Function): void {
    // 	let param = this._getDecomposeParam(type, list);
    // 	DecomposeProxy.Ins.DecomposePreviewRequest(param, [cb]);
    // }

    // public onDecomposePreviewRResponse(s2c: DecomposePreviewR_Decompose_S2C, args: any[]): void {
    // 	DecomposeModule.Ins.dispatchEvent(DecomposeModuleEventType.DecomposePreviewRResponse, s2c.rewardPreview);
    // 	if(args[0] instanceof Function) args[0]();
    // }

    // /**获取分解信息 */
    // public getDecomposeInfo(): void {
    // 	DecomposeProxy.Ins.GetDecomposeInfoRequest([]);
    // }

    // public onGetDecomposeInfoRResponse(s2c: GetDecomposeInfoR_Decompose_S2C, args: any[]): void {
    // 	this._updateDecomposeInfo(s2c.info);
    // }

    // /**获取分解奖励 */
    // public getDecomposeRewards(type: EEntityType_Common_Enum, cb?: Function): void {
    // 	let arg = new GetDecomposeRewards_Decompose_C2S();
    // 	arg.type = type;
    // 	DecomposeProxy.Ins.GetDecomposeRewardsRequest(arg, [cb]);
    // }

    // public onGetDecomposeRewardsRResponse(s2c: GetDecomposeRewardsR_Decompose_S2C, args: any[]): void {
    // 	EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined, true);
    // 	this._updateDecomposeInfo(s2c.info);
    // 	if(args[0] instanceof Function) args[0]();
    // }

    // private _updateDecomposeInfo(info: DecomposeInfo_Decompose_S2C): void {
    // 	this._decomposeInfo = info;
    // 	this.dispatchEvent(DecomposeModuleEventType.DecomposeInfoUpdate);
    // }

    // /**获取分解进度 */
    // public getDecomposeProcess(type: EEntityType_Common_Enum): number {
    // 	if (this.decomposeInfo?.coreInfo) {
    // 		for (let index in this.decomposeInfo.coreInfo) {
    // 			let item = this.decomposeInfo.coreInfo[index];
    // 			if (item.type == type) {
    // 				return item.num;
    // 			}
    // 		}
    // 	}
    // 	return 0;
    // }
}
