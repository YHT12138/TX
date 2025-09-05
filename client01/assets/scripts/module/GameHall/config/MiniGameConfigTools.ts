import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { View } from "../../../extension/view/compoment/View";
import { EMiniGameType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { GameHallModule } from "../GameHallModule";



export interface MiniGameConfigInterface {
    /**小游戏类型 */
    miniGameType: number,

    moduleInfo: {
        /**红点检测逻辑，每次数据更新时调用 */
        noticeFunc: (type: number) => boolean,

        /**通过传入关卡数量打开界面 */
        openView: (level: number) => View
    }





}



export function RegisterMiniGameConfig(miniGameType: EMiniGameType_Common_Enum): Function {
    return (target: any) => {
        MiniGameConfigTools.Ins.registerConfig(miniGameType, target)
    }
}




@RefClass
export class MiniGameConfigTools {
    private static m_Ins: MiniGameConfigTools;
    public static get Ins(): MiniGameConfigTools {
        if (!this.m_Ins) {
            this.m_Ins = new MiniGameConfigTools();
        }
        return this.m_Ins;
    }

    //存储所有config的构造函数
    private _registerConfigs: Dictionary<number, new () => MiniGameConfigInterface> = new Dictionary()

    //存储所有config实例
    private _config: Dictionary<number, MiniGameConfigInterface> = new Dictionary()

    public registerConfig(miniGameType: EMiniGameType_Common_Enum, constructFunc: new () => MiniGameConfigInterface) {
        this._registerConfigs.setValue(miniGameType, constructFunc)
    }

    /**移除全部的小游戏红点函数 */
    public removeAllMiniGameRedCb() {
        this._config.foreach((key) => {
            let type = key;
            if (NoticeType.MINIGAME[type]) {
                NoticeMgr.Ins.removeCB(NoticeType.MINIGAME[type])
            }
        })
    }

    /**注册全部的小游戏红点函数 */
    public registerAllMiniGameRedCb() {
        this._registerConfigs.foreach((key) => {
            let type = key;
            GameHallModule.Ins._registerMiniGameNotice(type)
        })
    }

    /**更新红点 */
    public updateAllMiniGameNotice() {
        this._config.foreach((key) => {
            let type = key;
            NoticeMgr.Ins.updateNotice(NoticeType.MINIGAME[type],type)
        })
    }

    /**小游戏类型 */
    public getConfig(miniGameType: EMiniGameType_Common_Enum): MiniGameConfigInterface {
        let value = this._config.getValue(miniGameType)
        if (value) return value
        let constructorFunc = this._registerConfigs.getValue(miniGameType)
        if (constructorFunc) {
            value = new constructorFunc()
            value.miniGameType = miniGameType
            this._config.setValue(miniGameType, value)
            return value
        }
        return null
    }






}