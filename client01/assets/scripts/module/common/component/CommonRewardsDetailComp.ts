/*
 * @Author: yg
 * @Date: 2023/04/21
 * @Description: 多奖励详情展示界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { Mathf } from "../../../extension/basecore/Mathf";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IEntityData } from "../entites/base/IEntityData";

const { ccclass, property } = cc._decorator;

@ccclass
export class CommonRewardsDetailComp extends BaseComponent {
    @property(cc.Node)
    public rootNode: cc.Node = undefined;
    @property(cc.Node)
    public rewardsBg: cc.Node = undefined;
    @property(ListView)
    public rewardsList: ListView = undefined;


    public onEnable(): void {
        this.rootNode.on(cc.Node.EventType.TOUCH_START, this._onRootClick, this);
    }

    public onDisable(): void {
        this.rootNode.off(cc.Node.EventType.TOUCH_START, this._onRootClick, this);
    }

    private _onRootClick(): void {
        this.rootNode.active = false;
    }

    public showRewards(rewards: IEntityData[] | number[][], worldPos: cc.Vec3, posOffset = new cc.Vec2(0, 0)): void {
        if (!rewards?.length) {
            this.rootNode.active = false;
            return;
        }
        this.rootNode.active = true;

        let listData: IEntityData[];
        if (typeof(rewards[0][0]) == 'number') {
            listData = [];
            (rewards as number[][]).forEach((reward) => {
                listData.push({ type: reward[0], code: reward[1], num: reward[2] });
            });
        } else {
            listData = rewards as IEntityData[];
        }
        this.rewardsList.dataProvider = listData;
        this.rewardsBg.width = (this.rewardsList.item.width * listData.length + (listData.length - 1) * this.rewardsList.node.getComponent(cc.Layout).spacingX) * this.rewardsList.node.scale + 44;

        // 设置奖励框位置，并且约束其不超过屏幕，本项目宽度固定720
        let halfBgWidth = this.rewardsBg.width / 2;
        let halfBgHeight = this.rewardsBg.height / 2;
        let canvasNode = cc.Canvas.instance.node;
        // canvas宽度在网页下会操过720，本项目真正显示内容的宽度会居中显示，这里修正下偏移
        let showWidth = 720;
        let fixX = (canvasNode.width - showWidth) / 2;
        let minX = fixX + halfBgWidth;
        let maxX = fixX + showWidth - halfBgWidth;
        let minY = halfBgHeight;
        let maxY = canvasNode.height - halfBgHeight;
        let clampPos = cc.v2();
        clampPos.x = Mathf.clamp(worldPos.x + posOffset.x, minX, maxX);
        clampPos.y = Mathf.clamp(worldPos.y + posOffset.y, minY, maxY);
        let worldPos2RootPos = this.rootNode.convertToNodeSpaceAR(clampPos);
        this.rewardsBg.setPosition(worldPos2RootPos);
    }

    public hideRewards(): void {
        this._onRootClick();
    }
}