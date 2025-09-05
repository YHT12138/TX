import { BaseModule } from "../../extension/module/BaseModule";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { LocalStorageModuleEventType } from "./types/LocalStorageModuleEventType";
import { LocalStorageVo } from "./vos/LocalStorageVo";

@RefClass
@MVCRegister
export class LocalStorageModule extends BaseModule<LocalStorageModuleEventType> {
	onLoad(): void {
	}
	onUpdateData(): void {
	}
	private static _instance: LocalStorageModule;
	public static get Ins(): LocalStorageModule {
		if (!this._instance) {
			this._instance = new LocalStorageModule();
		}
		return this._instance;
	}

	private constructor() {
		super();
	}

	//数据缓存
	private _cache!: LocalStorageVo;

	/**
     *【系统统一调用】进入游戏
     */
	 onEnterGame(){
		this.loadCacheData();
	 };
	 /**
	  *【系统统一调用】退出游戏
	  */
	 onExitGame(){
		this.clearCacheData();
	 };

	public getTodayVaild(key: string) {
        let vaild = false
        let cbDay = Number(this._cache.getItem(key))
        let curDay = new Date().getDate()
        if (cbDay && cbDay === curDay) {
            vaild = true
        }
        return vaild
    }

    public setTodayVaild(key: string) {
        this._cache.setItem(key, new Date().getDate().toString())
		this.saveCacheData();
    }

	/**
	 * @description: 加载持久化数据
	 */
	public loadCacheData() {
		let mVo = UserCacheMgr.Ins.getData<LocalStorageVo>("LocalStorageVo");
		if (mVo == undefined) {
			this._cache = new LocalStorageVo();
			this._cache.init();
		} else {
			this._cache = mVo;
		}
	}

	/**
	 * @description: 保存持久化数据
	 */
	public saveCacheData() {
		UserCacheMgr.Ins.saveData("LocalStorageVo", this._cache);
	}

	public clearCacheData() {
		super.clearCacheData();
	}
}
