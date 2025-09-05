/*
 * @Author: yg
 * @Date: 2022/10/21
 * @Description: 诡秘之地奖励查看页面
 */

import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { COLOR_2_FONT_COLOR } from "../../../../core/constant/ClientEnum";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { ActivityModule } from "../../ActivityModule";
import { ActView340RewardPanelComponent, IActView340RewardPanelComponentData } from "./ActView340RewardPanelComponent";



export interface IActView340RewardPanelData {
    code: EActivityType_Activity_Enum;
}

@RefClass
export class ActView340RewardPanel extends BasePanel {
    private _itemList: ScrollerListComponent<IActView340RewardPanelComponentData>;

    private _code: EActivityType_Activity_Enum;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/halloween/ActView340RewardPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._itemList = this.ResBase.getComponent("itemList", ScrollerListComponent);
        this._itemList.setItemComponent(ActView340RewardPanelComponent);
    }

    public addEvents(): void {
        super.addEvents();
    }

    public removeEvents(): void {
        super.removeEvents();
    }

    public updateView(arg?: IActView340RewardPanelData): void {
        super.updateView(arg);
        this._code = arg?.code;

        this._updateItemList();
    }

    private _updateItemList(): void {
        if (!this._code) return;

        let info = ActivityModule.Ins.getInfo(this._code);
        let data = ActivityModule.Ins.getData(this._code);
        if (!info || !data) return;

        let listData: IActView340RewardPanelComponentData[] = [];
        let content = JSON.parse(info.content);
        let rewardNormalPool: any[] = content[2 + data.poollayerK][0];
        let poolRewardMap: { [subType: number]: number[][] } = {};
        let poolSubTypeMap: { [code: number]: number } = {};
        rewardNormalPool.forEach((reward) => {
            let code: number = reward[0];
            let subType: number = reward[5];
            let items: number[][] = reward[2];
            poolRewardMap[subType] = items;
            poolSubTypeMap[code] = subType;
        })
        let showRewardMap: { [subType: number]: number } = {};
        let gameJarShow: number[][] = data.gameJarShow;
        gameJarShow.forEach((showData) => {
            let code = showData[0];
            let subType = poolSubTypeMap[code];
            if (subType) {
                if (!showRewardMap[subType]) {
                    showRewardMap[subType] = 1;
                } else {
                    showRewardMap[subType]++;
                }
            }
        })
        let getedRewardMap: { [subType: number]: number } = {};
        let zMap: number[] = data.zMap;
        zMap.forEach((code) => {
            let subType = poolSubTypeMap[code];
            if (subType) {
                if (!getedRewardMap[subType]) {
                    getedRewardMap[subType] = 1;
                } else {
                    getedRewardMap[subType]++;
                }
            }
        })
        for (let subType in showRewardMap) {
            let items = poolRewardMap[subType];
            if (!items?.length) continue;

            let item = items[0];
            let getNum = getedRewardMap[subType] ?? 0;
            let allNum = showRewardMap[subType];
            let allGet = getNum >= allNum;
            let itemLoader = EntityDataLoader.Ins.getDataLoader({ type: item[0], code: item[1], num: item[2] });
            listData.push({
                itemLoader: itemLoader,
                getNum: getNum,
                allNum: allNum,
                nameColor: new cc.Color().fromHEX(COLOR_2_FONT_COLOR[itemLoader.color]),
                numColor: new cc.Color().fromHEX(allGet ? '#ff666c' : '#84e1ff'),
            })
        }
        listData.sort((a, b) => b.itemLoader.color - a.itemLoader.color);
        this._itemList.dataProvider = listData;
    }
}