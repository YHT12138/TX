import { SystemModuleVo } from "./vos/SystemModuleVo";
import { SystemIdVo } from "./vos/SystemIdVo";
import { BaseModule } from "../../extension/module/BaseModule";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { BaseModuleEventType } from "../base/BaseModuleEventType";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { MVCRegister } from "../../extension/basecore/MVCRegister";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
@MVCRegister
export class SystemModule extends BaseModule<BaseModuleEventType>
{
    onLoad(): void {
    }
    onEnterGame(): void {
    }
    onUpdateData(): void {
    }


    private static m_Ins: SystemModule;
    public static get Ins(): SystemModule {
        if (this.m_Ins == null) {
            this.m_Ins = new SystemModule();
        }

        return this.m_Ins;
    }

    private constructor() {
        super();
    }

    private _moduleVo !: SystemModuleVo;


    public loadCacheData() {
        let cache = UserCacheMgr.Ins.getData<SystemModuleVo>("SystemModule");
        if (!cache) {
            this._moduleVo = new SystemModuleVo();
            this._moduleVo.IdStore = new Dictionary<string, SystemIdVo>();
        } else {
            this._moduleVo = cache;
        }
    }

    public saveCacheData() {
        UserCacheMgr.Ins.saveData("SystemModule", this._moduleVo);
    }

    /**
     * @description: 获取一个自增的id
     * @param moduleName 模块名
     * @return: 
     */
    public getId(moduleName: string): number {
        let vo = this._moduleVo.IdStore.getValue(moduleName);
        if (vo == null) {
            vo = new SystemIdVo();
            vo.Id = moduleName;
            vo.Count = 0;

            this._moduleVo.IdStore.add(moduleName, vo);
        }

        return ++vo.Count;
    }

    onExitGame() {
        this._moduleVo = undefined
    }
}