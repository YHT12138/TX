import { NodeObjectFactory } from "../../../../core/pool/NodeObjectFactory";
import { NodeObjectType } from "../../../../core/pool/NodeObjectType";
import { PosUtils } from "../../../../core/utils/PosUtils";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { EaseType } from "../../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { BattleBaseWidget } from "./BattleBaseWidget";
import { BattleMsgJumpData } from "./BattleMsgJumpData";

const { ccclass, property, menu} = cc._decorator;


interface IMsgJumpConfig {
    color: string;
}

const MSG_STYPE = {
    [0]: {
        color: "#ffffff",
    },
    [1]: {
        color: "#91e14d",
    },
    [2]: {
        color: "#f44b29",
    },
}

@ccclass
@menu("业务组件/Battle/BattleMsgJump")
export class BattleMsgJump extends BattleBaseWidget {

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

    _queueList: BattleMsgJumpData[] = [];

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

    private getNode(){
        let obj : cc.Node;
        if(this._cacheNode.length > 0){
            obj = this._cacheNode.pop();
        }else{
            obj = NodeObjectFactory.Ins.get(NodeObjectType.BattleMsgJump);
            if (!obj) {
                obj = cc.instantiate(this.msgPrefab);
            }
            this.msgPanel.addChild(obj);
        }
        obj.opacity = 255;
        obj.zIndex = (this._zOrder ++) % 1000000;
        return obj
    }

    private putNode(node: cc.Node){
        node.opacity = 0;
        node.stopAllActions()
        this._cacheNode.push(node);
    }

    public addMsg(str: string,  pos: cc.Vec3, style: number  ) {
        let msg: BattleMsgJumpData = PoolMgr.Ins.impl(BattleMsgJumpData);
        msg.init(str, style, pos)
        this._queueList.push(msg);
        this._empty = false;
    }

    private popAMsg(obj: cc.Node, msg: BattleMsgJumpData) {
        let thatobj = obj;
        let that = this

        let startPosY = 102;
        let pos1 = PosUtils.Ins.implXYZ(msg.pos.x, msg.pos.y + startPosY, msg.pos.z);
        let pos2 = PosUtils.Ins.implXYZ(msg.pos.x, msg.pos.y + startPosY + 15, msg.pos.z);
        let pos3 = PosUtils.Ins.implXYZ(msg.pos.x, msg.pos.y + startPosY + 50, msg.pos.z) 
        let pos4 = PosUtils.Ins.implXYZ(msg.pos.x, msg.pos.y + startPosY + 65, msg.pos.z)

        obj.position = pos1
        obj.scale = 2.5;
        // obj.opacity = 100;
        // console.log("坐标", targetY, this._queueList.length);
        cc.tween(obj)
            .to(0.15 / this.timeScale, { scale: 1, position: pos2 }, EaseUtils.GetEaseData(EaseType.OutBack))//opacity: 255,
            // .to(0.05 *this.timeScale, {scale: 1, position:cc.v3(0, startPosY + 25, 0)}, EaseUtils.GetEaseData(EaseType.InCirc))
            // .to(0.2 *this.timeScale, {opacity: 255, scale: 1, position:cc.v3(0, startPosY, 0)}, EaseUtils.GetEaseData(EaseType.OutCirc))
            .to(0.7 / this.timeScale, { position:pos3 })
            .to(0.15 / this.timeScale, { scale: 0.3, position: pos4 }, EaseUtils.GetEaseData(EaseType.InCirc))//opacity: 0,
            .call(() => {
                if (thatobj && that) {
                    that.putNode(thatobj);
                    that = undefined
                    thatobj = undefined;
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

    updateMsg(obj: cc.Node, msg: BattleMsgJumpData) {

        let config: IMsgJumpConfig = MSG_STYPE[msg.style];
        if(!config){
            config = MSG_STYPE[0];
        }

        let value = obj.getChildByName("name").getComponent(cc.Label);
        if (value) {
            value.string = msg.msg;
            value.spacingX = 0;
            value.node.color = value.node.color.fromHEX(config.color);
            if (config.color == "") {
                value.string = ""
            }
        }
    }

    update(deltaTime: number) {
        //时间倍数管理TODO
        if (!this._empty) {
            this._cd -= deltaTime * this.timeScale;
            if(this._cd <= 0){
                let msg = this._queueList.shift();
                if(msg){
                    if (msg && this.msgPanel) {
                        this._cd = this.intervalTime
                        let obj = this.getNode();
                        this.updateMsg(obj, msg);
                        this.popAMsg(obj, msg);
                    }
                    PoolMgr.Ins.recover(msg);
                }else{
                    this._empty = true;
                }
            }
        }
    }

    public onBackgroundStatusChanged(v: boolean): void {
        super.onBackgroundStatusChanged(v);
        if(this.isBackground){
            this.reset();
        }else{
            this.reset();
        }
    }

    private _clearQueue(){
        for (let i = 0; i < this._cacheNode.length; i++) {
            let node = this._cacheNode[i]
            NodeObjectFactory.Ins.put(NodeObjectType.BattleMsgJump, node);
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