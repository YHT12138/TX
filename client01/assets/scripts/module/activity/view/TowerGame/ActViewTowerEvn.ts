import { List } from "../../../../extension/basecore/List";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { ColorUtils } from "../../../../extension/utils/ColorUtils";
import { EaseType } from "../../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { TowerEndState } from "../../../guild_war/battle/fsm/TowerEndState";
import { ActivityModule } from "../../ActivityModule";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { BlockComp } from "./BlockComp";
import { HookComp } from "./HookComp";
import { LineComp } from "./LineComp";
import { TowerGameConst } from "./TowerGameConst";
import { ActView1071EventType, TowerGame } from "./TowerGameModule";

const { ccclass, property } = cc._decorator;

@ccclass
export class ActViewTowerEvn extends BaseComponent {
    @property(cc.Node)
    hook: cc.Node = undefined

    @property(cc.Node)
    block: cc.Node = undefined

    @property(cc.Node)
    line: cc.Node = undefined

    @property(cc.Node)
    gp_block: cc.Node = undefined;

    @property(GameLabel)
    lb_pop: GameLabel = undefined;

    private _cloneObj: cc.Node;

    start() {
        if (this.block) {
            this._cloneObj = this.block;
            this._cloneObj.removeFromParent();
        }
    }

    public startGame() {
        // 设置背景移动
        TowerGame.Ins.setTimeMovement(TowerGameConst.bgInitMovement, 500);

        TowerGame.Ins.init();
        TowerGame.Ins.setVariable(TowerGameConst.gameStartNow, true);

        this.line.name = "line";
        this.line.x = 0;
        TowerGame.Ins.lineNode = this.line;
        // TowerGame.Ins.addInstance(this.line);
    }

    protected update(dt: number): void {
        TowerGame.Ins.tickFunc();
        TowerGame.Ins.startAnimate(this.createItem.bind(this));
        TowerGame.Ins.tickTimeMovement();
        TowerGame.Ins.updateInstance();
        TowerGame.Ins.checkInstance();
    }

    private createItem() {
        const index = TowerGame.Ins.getVariable(TowerGameConst.blockCount);
        const itemNode = cc.instantiate(this._cloneObj);
        itemNode.name = `block_${index}`;
        itemNode.width = TowerGame.Ins.getVariable(TowerGameConst.blockWidth)
        itemNode.height = TowerGame.Ins.getVariable(TowerGameConst.blockHeight)
        itemNode.anchorX = 0.5;
        itemNode.anchorY = 1;
        const block = itemNode.getComponent(BlockComp);
        block.compData = {
            blockWidth: TowerGame.Ins.getVariable(TowerGameConst.blockWidth),
            blockHeight: TowerGame.Ins.getVariable(TowerGameConst.blockHeight),
            ropeHeight: TowerGame.Ins.getVariable(TowerGameConst.ropeHeight),
            EvnHeight: TowerGame.Ins.getVariable(TowerGameConst.EvnHeight),
            blockStatus: TowerGameConst.SWING
        }
        block.blockStatus = TowerGameConst.SWING;
        TowerGame.Ins.addInstance(itemNode);

        if (block && block.blockStatus == TowerGameConst.SWING) {
            this.gp_block.addChild(itemNode);
        }
    }

    private clickGame() {
        if (!TowerGame.Ins.getVariable(TowerGameConst.gameStartNow)) return;

        if (TowerGame.Ins.getHookStatus() != TowerGameConst.hookNormal) {
            return;
        }

        const b = TowerGame.Ins.getInstance(`block_${TowerGame.Ins.getVariable(TowerGameConst.blockCount)}`)
        const block = b?.getComponent(BlockComp);
        if (block && block.blockStatus == TowerGameConst.SWING) {
            TowerGame.Ins.setTimeMovement(TowerGameConst.hookUpMovement, 500)
            block.blockStatus = TowerGameConst.BEFORE_DROP;
        }
    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this.clickGame, this);
        TowerGame.Ins.addListener(ActView1071EventType.TOWER_GAME, this.commonOperationHandle_17, this)
    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this.clickGame, this);
        TowerGame.Ins.removeListener(ActView1071EventType.TOWER_GAME, this.commonOperationHandle_17, this)
    }

    public commonOperationHandle_17(source: any, args: any[]) {
        let code = args && args[0]
        if (!code || code != TowerGame.Ins.code) return
        let perfectFlag = args && args[2];
        if (perfectFlag) {
            this.lb_pop.string = i18n`完美`;
            this.lb_pop.node.color = ColorUtils.hexToCCColor(0xfff884);
        } else {
            this.lb_pop.string = i18n`+1`;
            this.lb_pop.node.color = ColorUtils.hexToCCColor(0x55ffc1);
        }
        this.playTween(this.lb_pop);
    }

    private playTween(item) {
        const initY = item.node.y;
        cc.tween(item.node)
            .set({ scale: 0, opacity: 255, active: true })
            .parallel(
                cc.tween(item.node).by(1.5, { y: initY + 3 }, EaseUtils.GetEaseData(EaseType.OutSine)),
                cc.tween(item.node)
                    .to(0.25, { scale: 1, opacity: 255 }, EaseUtils.GetEaseData(EaseType.OutBack))
                    .delay(1)
                    .to(0.25, { opacity: 0, y: 135 })
            ).start();
    }
}