/**
 * @description:
 * @author: Zeros
 */
import { List } from "../basecore/List";
import { IModule } from "./IMoudle";

/**
 * @description:
 * @author: Zeros
 */
export class ModuleMgr {
	private static _instance: ModuleMgr;

	/**
	 * static Instance:LogMgr
	 */
	public static get Ins(): ModuleMgr {
		if (this._instance == null) {
			this._instance = new ModuleMgr();
		}

		return this._instance;
	}

	private constructor() { }

	private _store: List<IModule> = new List<IModule>();

	public modules: Array<any> = [];

	public init() {
		if (this.modules.length > 0) {
			for (let i = 0; i < this.modules.length; i++) {
				let m = this.modules[i].Ins;
				this._store.push(m);
			}
			this.modules.length = 0;

			this._store.sort((a: any, b: any) => {
				if (b.initPriority != a.initPriority) return b.initPriority - a.initPriority;
				else return b.moduleName - a.moduleName;
			});

			for (var i = 0; i < this._store.length; i++) {
				this._store.get(i).onLoad();
			}
		}
	}

	/**
	 * @description: 添加模块管理
	 * @param
	 */
	public add(module: IModule) {
		if (!this._store.contains(module)) this._store.add(module);
	}

	/**
	 * @description: 移除模块管理
	 * @param {type}
	 */
	public remove(module: IModule) {
		if (this._store.contains(module)) this._store.remove(module);
	}

	/**
	 * @description: 移除所有管理的模块
	 */
	public removeAllModules() {
		this._store.clear();
	}

	/**
	 * @description: 保存模块数据
	 */
	public enterGame() {
		for (var i = 0; i < this._store.length; i++) {
			this._store.get(i).onEnterGame();
		}
	}

	/**
	 * @description: 保存模块数据
	 */
	public exitGame() {
		for (var i = 0; i < this._store.length; i++) {
			this._store.get(i).onExitGame();
		}
	}

	/**
	 * @description: 保存模块数据
	 */
	public updateData(isPassDay: boolean = false) {
		for (var i = 0; i < this._store.length; i++) {
			this._store.get(i).onUpdateData(isPassDay);
		}
	}


	/**
	 * @description: 清理管理模块中的数据
	 */
	public clearModuleCache() {
		for (var i = 0; i < this._store.length; i++) {
			this._store.get(i)?.clearCacheData();
		}
	}
}