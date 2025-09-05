import { NodeObjectFactory } from "../../../../core/pool/NodeObjectFactory";
import { NodeObjectType } from "../../../../core/pool/NodeObjectType";
import { NumberFormatUtils } from "../../../../core/utils/NumberFormatUtils";
import { PosUtils } from "../../../../core/utils/PosUtils";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { EaseType } from "../../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { EBuffType_Battle_Enum, EEffectStatus_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattlePathUtils } from "../../utils/BattlePathUtils";
import { BattleBaseWidget } from "./BattleBaseWidget";
import { BattleDamageJumpData, IBattleDamageJumpDataConfig } from "./BattleDamageJumpData";

const { ccclass, property, menu } = cc._decorator;


const DEFAULT_NORMAL = 1000
const DEFAULT_HP = 1001

const MSG_STYPE = {
    [EEffectStatus_Battle_Enum.Miss]: {
        name: "闪避",
        namecolor: "30e66c",
        icon: "",
        color: "",
    },
    [EEffectStatus_Battle_Enum.Crit]: {
        name: "", //暴击
        namecolor: "",
        icon: "pz_img_baoji",
        color: "ff6846",
    },
    [EEffectStatus_Battle_Enum.Parry]: {
        name: "格挡",
        namecolor: "f9e352",
        icon: "pz_img_baoji",
        color: "fbf2af",
    },
    // [EEffectStatus_Battle_Enum.Restraint]: {
    //     name: "克制",
    //     namecolor: "e46ce8",
    //     icon:"pz_img_baoji",
    //     color: "fbf2af",
    // },
    // [EEffectStatus_Battle_Enum.Lose]: {
    //     name: "丢失",
    //     namecolor: "e46ce8",
    //     icon:"pz_img_baoji",
    //     color: "fbf2af",
    // },
    // [EEffectStatus_Battle_Enum.Shield]: {
    //     name: "护盾抵挡",
    //     namecolor: "f9e352",
    //     icon:"pz_img_baoji",
    //     color: "fbf2af",
    // },

    [EEffectStatus_Battle_Enum.Lose]: {
        name: "免疫",
        namecolor: "e46ce8",
        icon: "",
        color: "",
    },

    [DEFAULT_HP]: {
        name: "",//回血
        namecolor: "",
        icon: "pz_img_jiaxue",
        color: "91e14d",
    },
    [DEFAULT_NORMAL]: {
        name: "",
        namecolor: "",
        icon: "",
        color: "fbf2af",
    },
}

const MSG_BUFF_STYLE = {

    [EBuffType_Battle_Enum.Posioned]: {
        name: "",//中毒
        namecolor: "",
        icon: "pz_img_zhongdu",
        color: "ac4ee2",
    },
    [EBuffType_Battle_Enum.Firing]: {
        name: "",//灼烧
        namecolor: "",
        icon: "pz_img_zhuoshao",
        color: "f44b29",
    },
    [EBuffType_Battle_Enum.SockBlood]: {
        name: "",//流血
        namecolor: "",
        icon: "pz_img_liuxue",
        color: "d52f22",
    },
    [EBuffType_Battle_Enum.SockBlood5]: {
        name: "",//创伤
        namecolor: "",
        icon: "Tips_icon_cy",
        color: "d52f22",
    },
    [EBuffType_Battle_Enum.HurtBuffAdd]: {
        name: "",//受到buff伤害提升
        namecolor: "",
        icon: "",
        color: "d52f22",
    },
}

@ccclass
@menu("业务组件/Battle/BattleDamageJump")
export class BattleDamageJump extends BattleBaseWidget {

    @property(cc.Node)
    msgPanel: cc.Node = undefined;

    @property
    intervalTime: number = 0.1;

    @property
    showtime: number = 1;

    @property
    intervalHeight: number = 6;

    @property(cc.Prefab)
    msgPrefab: cc.Prefab = undefined;

    _queueList: BattleDamageJumpData[] = [];

    _cacheNode: cc.Node[] = [];

    _cd = 0;

    _zOrder = 0;

    _empty = true;

    protected onEnter(): void {
        this.reset();
    }

    protected onExit(): void {
        this.reset();
    }

    private push(msg: BattleDamageJumpData) {
        this._queueList.push(msg);
        this._empty = false;
    }

    private getNode() {
        let obj: cc.Node;
        if (this._cacheNode.length > 0) {
            obj = this._cacheNode.pop();
        } else {
            obj = NodeObjectFactory.Ins.get(NodeObjectType.BattleDamageJump);
            if (!obj) {
                obj = cc.instantiate(this.msgPrefab);
            }
            this.msgPanel.addChild(obj);
        }
        obj.opacity = 255;
        obj.zIndex = (this._zOrder++) % 1000000;
        return obj
    }

    private putNode(node: cc.Node) {
        node.opacity = 0;
        node.stopAllActions()
        this._cacheNode.push(node);
    }

    private runHurtAction(obj: cc.Node, msg: BattleDamageJumpData) {
        let that = this;
        let thatobj = obj
        let startPosY = 130;

        let pos1 = PosUtils.Ins.implXYZ(msg.pos.x, msg.pos.y + startPosY, msg.pos.z);
        let pos2 = PosUtils.Ins.implXYZ(msg.pos.x, msg.pos.y + startPosY + 15, msg.pos.z);
        let pos3 = PosUtils.Ins.implXYZ(msg.pos.x, msg.pos.y + startPosY + 50, msg.pos.z)
        let pos4 = PosUtils.Ins.implXYZ(msg.pos.x, msg.pos.y + startPosY + 65, msg.pos.z)

        thatobj.position = pos1;
        thatobj.scale = 2.5;
        // thatobj.opacity = 100; //CHAT模式无法时时修改透明度
        cc.tween(thatobj)
            .to(0.15 / this.timeScale, { scale: 1, position: pos2 }, EaseUtils.GetEaseData(EaseType.OutBack)) // opacity: 255,
            .to(0.7 / this.timeScale, { position: pos3 })
            .to(0.15 / this.timeScale, { scale: 0.3, position: pos4 }, EaseUtils.GetEaseData(EaseType.InCirc)) //opacity: 0, 
            .call(() => {
                if (thatobj && that) {
                    that.putNode(thatobj);
                    thatobj = undefined;
                    that = undefined

                    PosUtils.Ins.recover(pos1);
                    PosUtils.Ins.recover(pos2);
                    PosUtils.Ins.recover(pos3);
                    PosUtils.Ins.recover(pos4);
                    pos1 = undefined;
                    pos2 = undefined;
                    pos3 = undefined;
                    pos4 = undefined;
                }
            })
            .start();
    }

    updateMsg(obj: cc.Node, msg: BattleDamageJumpData) {

        let config: IBattleDamageJumpDataConfig = msg.style;
        obj.width = 0;
        let value = obj.getChildByName("value").getComponent(cc.Label);
        if (value) {
            value.node.color = value.node.color.fromHEX(config.color);
            value.node.width = 0;
            if (config.color == "") {
                value.string = ""
            } else {
                value.string = i18n(msg.msg);
                value.spacingX = 0
            }
        }
        let name = obj.getChildByName("name").getComponent(cc.Label);
        if (name) {
            name.node.width = 0;
            if (config.namecolor != "") {
                name.node.color = name.node.color.fromHEX(config.namecolor);
                name.string = i18n(config.name);
                name.spacingX = 0
            } else {
                name.string = ""
            }
        }
        let icon = obj.getChildByName("icon").getComponent(GameSprite);
        if (icon) {
            icon.node.width = 0;
            if (config.icon != "") {
                icon.node.active = true;
                icon.source = BattlePathUtils.getMsgIcon(config.icon)
            } else {
                icon.node.active = false;
            }
        }
    }

    update(deltaTime: number) {
        //时间倍数管理TODO
        if (!this._empty) {
            this._cd -= deltaTime * this.timeScale;
            if (this._cd <= 0) {
                let msg = this._queueList.shift();
                if (msg) {
                    if (msg && this.msgPanel) {
                        this._cd = this.intervalTime
                        let obj = this.getNode();
                        this.updateMsg(obj, msg);
                        this.runHurtAction(obj, msg);
                    }
                    PoolMgr.Ins.recover(msg);
                } else {
                    this._empty = true;
                }
            }
        }
    }

    private getStyleForStatus(status: number): IBattleDamageJumpDataConfig {
        let style = DEFAULT_NORMAL;
        let isCrit = status & (1 << EEffectStatus_Battle_Enum.Crit);
        if (status & (1 << EEffectStatus_Battle_Enum.Miss)) {
            style = EEffectStatus_Battle_Enum.Miss;
        } else if (status & (1 << EEffectStatus_Battle_Enum.Restraint)) {
            style = EEffectStatus_Battle_Enum.Restraint;
        } else if (status & (1 << EEffectStatus_Battle_Enum.Parry)) {
            style = EEffectStatus_Battle_Enum.Parry;
        } else if (status & (1 << EEffectStatus_Battle_Enum.Lose)) {
            style = EEffectStatus_Battle_Enum.Lose;
        } else if (isCrit) {
            style = EEffectStatus_Battle_Enum.Crit;
        }
        return MSG_STYPE[style] || MSG_STYPE[DEFAULT_NORMAL]
    }

    private getStyleForBuffType(buffType: number): IBattleDamageJumpDataConfig {
        return MSG_BUFF_STYLE[buffType] || MSG_STYPE[DEFAULT_NORMAL]
    }

    public onDamaged(idx: number, sourceID: number, entityID: number, pos: cc.Vec3, skillID: number, value: number, status: number, buffType: number): void {

        if (this.isBackground) {
            return
        }

        //打盾上的暴击伤害显示成0 不显示
        let isCrit = status & (1 << EEffectStatus_Battle_Enum.Crit);
        if (isCrit && value == 0)
            return

        let jdata = PoolMgr.Ins.impl(BattleDamageJumpData)
        let style: IBattleDamageJumpDataConfig = undefined;
        if (value > 0) {
            style = MSG_STYPE[DEFAULT_HP];
        } else if (buffType > 0) {
            style = this.getStyleForBuffType(buffType);
        } else {
            style = this.getStyleForStatus(status);
        }
        let msg = ""
        if (value < 0) {
            msg = NumberFormatUtils.formatNumStyle1(-value); //(-value).toString();
        } else {
            msg = NumberFormatUtils.formatNumStyle1(value);//value.toString();
        }
        jdata.init(msg, style, pos)
        // console.log("数据", entityID,status, style, value);
        this.push(jdata);
    }

    public onBackgroundStatusChanged(v: boolean): void {
        super.onBackgroundStatusChanged(v);
        if (this.isBackground) {
            this.reset();
        } else {
            this.reset();
        }
    }

    private _clearQueue() {

        for (let i = 0; i < this._cacheNode.length; i++) {
            let node = this._cacheNode[i]
            NodeObjectFactory.Ins.put(NodeObjectType.BattleDamageJump, node);
        }
        this._cacheNode.length = 0;

        for (let i = 0; i < this._queueList.length; i++) {
            let p = this._queueList[i];
            PoolMgr.Ins.recover(p);
        }
        this._queueList.length = 0;
    }

    public reset(): void {
        // this._clearQueue();
        this._empty = true;
        this._cd = 0;
    }

    public clear(): void {
        this._clearQueue();
        this._empty = true;
        this._cd = 0;
    }
}