import { SummonerFrameLO } from "../../config/SummonerFrameLO";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { FrameInfo_Frame_S2C, GetFrameInfoR_Frame_S2C } from "../../proxy/proto/FrameProto";
import { FrameProxy } from "../../proxy/proxy/FrameProxy";
import { BagModule } from "../bag/BagModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModuleEventType } from "./types/PlayerModuleEventType";



@RefClass
@MVCRegister
export class PlayerFrameModule extends BaseModule<PlayerModuleEventType> {

    private static _ins: PlayerFrameModule;
    public static get Ins(): PlayerFrameModule {
        if (!PlayerFrameModule._ins) {
            PlayerFrameModule._ins = new PlayerFrameModule();
        }
        return PlayerFrameModule._ins;
    }
    onLoad() { }
    onUpdateData() { }


    private _isGet: boolean = false


    private _myFrameDic: Dictionary<number, FrameInfo_Frame_S2C> = new Dictionary<number, FrameInfo_Frame_S2C>()


    public onEnterGame(): void {
        this._clearInfo()
        this._requestInfo();

        SummonerFrameLO.store.foreach((key, value) => {
            let cost = JSON.parse(value.costs)
            BagModule.Ins.addItemListen(cost[0][1], this.udpateFrameEntranceRed, this)
        })


        NoticeMgr.Ins.setChildType(NoticeType.HANGUP_PLAYER, NoticeType.PlayerFrame)
        NoticeMgr.Ins.setChildType(NoticeType.PLAYER_AVATAR, NoticeType.PlayerFrame)

        NoticeMgr.Ins.registerCB(NoticeType.PlayerFrame, this.frameCanActRedPoint, this)


    }

    public onExitGame(): void {
        this._clearInfo();
        SummonerFrameLO.store.foreach((key, value) => {
            let cost = JSON.parse(value.costs)
            BagModule.Ins.removeItemListen(cost[0][1], this.udpateFrameEntranceRed, this)
        })

    }

    private _clearInfo() {
        this._isGet = false;
        this._myFrameDic.clear()
    }

    private _requestInfo() {
        if (!this._isGet) {
            this._isGet = true
            FrameProxy.Ins.GetFrameInfoRequest()
        }
    }


    public frameDataBack(s2c: GetFrameInfoR_Frame_S2C) {
        if (s2c && s2c.frameList && s2c.frameList.length > 0) {
            s2c.frameList.forEach((value) => {
                this._myFrameDic.setValue(value.frameId, value)
            })
            this.udpateFrameEntranceRed()
        }
    }

    public updateList(s2c: List<FrameInfo_Frame_S2C>) {
        this._myFrameDic.clear()
        if (s2c && s2c.length > 0) {
            s2c.forEach((val) => {
                this._myFrameDic.setValue(val.frameId, val)
            })
        }
        this.dispatchEvent(PlayerModuleEventType.framePass);
        this.udpateFrameEntranceRed();
    }


    public actFrameRequest(id: number) {
        FrameProxy.Ins.ActivateFrameRequest({ frameId: id })
    }




    public getFrame(id: number): FrameInfo_Frame_S2C {
        return this._myFrameDic.getValue(id)
    }


    public updateFrameReward(value: FrameInfo_Frame_S2C) {
        this._myFrameDic.setValue(value.frameId, value);
        this.dispatchEvent(PlayerModuleEventType.frameAct, value.frameId)
        this.udpateFrameEntranceRed()
    }



    private udpateFrameEntranceRed() {
        NoticeMgr.Ins.updateNotice(NoticeType.PlayerFrame)

    }


    private frameCanActRedPoint(): boolean {
        let store = SummonerFrameLO.store
        for (let i = 0; i < store.length; i++) {
            let one = store.getValueByIndex(i)
            let cost = JSON.parse(one.costs)
            let uuid = this.getFrame(one.code)
            if (!uuid) {
                if (EntityDataLoader.Ins.checkEnough(cost, false)) {
                    return true
                }
            }
        }
        return false
    }



}