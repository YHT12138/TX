import { UIMgr } from "../../../../core/manager/UIMgr";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { RoleSpine } from "../../../../extension/game/RoleSpine";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { SummonerSkinModule } from "../../../summoner/SummonerSkinModule";
import { SummonerModuleEventType } from "../../../summoner/types/SummonerModuleEventType";
import { SummonerUtils } from "../../../summoner/utils/SummonerUtils";
import ActView337DamageComp from "../chess/ActView337DamageComp";
import { JumpBlock } from "./JumpBlock";


const { ccclass, property } = cc._decorator;

@ccclass
export class JumpPlayer extends cc.Component {
    @property(cc.Node)
    rotateNode: cc.Node = undefined

    @property(RoleSpine)
    showPlayer: RoleSpine = undefined

    @property(cc.Node)
    damageNode: cc.Node = undefined

    @property(GameSpine)
    spine: GameSpine = undefined

    public canTouch: boolean = false


    protected onEnable(): void {
        SummonerSkinModule.Ins.addListener(SummonerModuleEventType.SummonerSkinPutOn, this.updateModule, this);
        this.updateModule()
        if (this.damageNode) {
            this.damageNode.active = false
        }
        if (this.spine) {
            this.spine.node.active = false
            this.spine.setCompleteListener(null)
        }

    }

    protected onDisable(): void {
        SummonerSkinModule.Ins.removeListener(SummonerModuleEventType.SummonerSkinPutOn, this.updateModule, this);
        if (this.damageNode) {
            this.damageNode.active = false
        }
        if (this.spine) {
            this.spine.node.active = false
            this.spine.setCompleteListener(null)
        }
        this.showPlayer.setLoadCompletedHandle(null);

    }



    /**更新模型 */
    updateModule() {
        let module = "model/ZHUJUE_01/ZHUJUE_01";
        if (!UIMgr.Ins.isOpen("MiniJumpGameView")) {
            module = SummonerUtils.getSummonerSkinPath();
        }
        this.showPlayer.source = module;
        let yyName = ['yinying', 'yy', 'YY'];


        for (let i = 0; i < yyName.length; i++) {
            let bo = this.showPlayer.findBone(yyName[i]);
            if (bo) {
                bo.active = false;
                break
            }
        }

        this.showPlayer.setLoadCompletedHandle(() => {
            for (let i = 0; i < yyName.length; i++) {
                let bo = this.showPlayer.findBone(yyName[i]);
                if (bo) {
                    bo.active = false;
                    break
                }
            }
            this.showPlayer.setLoadCompletedHandle(null);
        })
    }



    //停止全部的动作
    stopAllAction() {
        this.node.stopAllActions()
        this.rotateNode.stopAllActions()
    }


    showDamage(num: number, mid: number) {

        let a = PoolMgr.Ins.impl(ActView337DamageComp)
        a.init(this.damageNode)
        let needData = undefined
        if (mid == 1) {
            needData = {
                posy: 50,
                fontColor: 'fff99f',
                fontSize: 40
            }
        }
        else if (mid == 2) {
            needData = {
                posy: 50,
                fontColor: '89f2cc',
                fontSize: 40
            }
        }

        a.setNum(0, num, this.node, needData)
    }


    playSpine() {
        this.spine.node.active = true
        this.spine.play('ui_tiaotairenwu', false, true)
        this.spine.setCompleteListener(() => {
            this.spine.node.active = false
            this.spine.setCompleteListener(null)
        })
    }



}
