import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { MiniTowerGameConst } from "../module/MiniTowerGameConst";
import { MiniTowerGameEventType, MiniTowerGameModule } from "../module/MiniTowerGameModule";
import { MiniTowerGameBlockComp } from "./MiniTowerGameBlockComp";

const { ccclass, property } = cc._decorator;

@ccclass
export class MiniTowerGameEvn extends BaseComponent {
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
        MiniTowerGameModule.Ins.setTimeMovement(MiniTowerGameConst.bgInitMovement, 500);

        MiniTowerGameModule.Ins.init();
        MiniTowerGameModule.Ins.setVariable(MiniTowerGameConst.gameStartNow, true);

        this.line.name = "line";
        this.line.x = 0;
        MiniTowerGameModule.Ins.lineNode = this.line;
        // MiniTowerGameModule.Ins.addInstance(this.line);
    }

    protected update(dt: number): void {
        MiniTowerGameModule.Ins.tickFunc();
        MiniTowerGameModule.Ins.startAnimate(this.createItem.bind(this));
        MiniTowerGameModule.Ins.tickTimeMovement();
        MiniTowerGameModule.Ins.updateInstance();
        MiniTowerGameModule.Ins.checkInstance();
    }

    private createItem() {
        const index = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.blockCount);
        const itemNode = cc.instantiate(this._cloneObj);
        itemNode.name = `block_${index}`;
        itemNode.width = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.blockWidth)
        itemNode.height = MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.blockHeight)
        itemNode.anchorX = 0.5;
        itemNode.anchorY = 1;
        const block = itemNode.getComponent(MiniTowerGameBlockComp);
        block.compData = {
            blockWidth: MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.blockWidth),
            blockHeight: MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.blockHeight),
            ropeHeight: MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.ropeHeight),
            EvnHeight: MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.EvnHeight),
            blockStatus: MiniTowerGameConst.SWING
        }
        block.blockStatus = MiniTowerGameConst.SWING;
        MiniTowerGameModule.Ins.addInstance(itemNode);

        if (block && block.blockStatus == MiniTowerGameConst.SWING) {
            this.gp_block.addChild(itemNode);
        }
    }

    private clickGame() {
        if (!MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.gameStartNow)) return;

        if (MiniTowerGameModule.Ins.getHookStatus() != MiniTowerGameConst.hookNormal) {
            return;
        }

        const b = MiniTowerGameModule.Ins.getInstance(`block_${MiniTowerGameModule.Ins.getVariable(MiniTowerGameConst.blockCount)}`)
        const block = b?.getComponent(MiniTowerGameBlockComp);
        if (block && block.blockStatus == MiniTowerGameConst.SWING) {
            MiniTowerGameModule.Ins.setTimeMovement(MiniTowerGameConst.hookUpMovement, 500)
            block.blockStatus = MiniTowerGameConst.BEFORE_DROP;
        }
    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this.clickGame, this);
        MiniTowerGameModule.Ins.addListener(MiniTowerGameEventType.TOWER_GAME, this.commonOperationHandle_17, this)
    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this.clickGame, this);
        MiniTowerGameModule.Ins.removeListener(MiniTowerGameEventType.TOWER_GAME, this.commonOperationHandle_17, this)
    }

    public commonOperationHandle_17(source: any, args: any[]) {
        let perfectFlag = args && args[1];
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