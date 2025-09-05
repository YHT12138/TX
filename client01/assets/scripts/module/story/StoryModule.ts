import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { StoryModuleEventType } from "./behavior_extends/types/StoryModuleEventType";

@RefClass
@MVCRegister
export class StoryModule extends BaseModule<StoryModuleEventType>  {
    onLoad(): void {
    }
    onUpdateData(): void {
    }

    private static _ins: StoryModule;
    public static get Ins(): StoryModule {
        if (!this._ins) {
            this._ins = new StoryModule();
        }
        return this._ins;
    }

    private _records: List<number>;

    private constructor() {
        super();
    }

    public onEnterGame(){
        this.loadCacheData();
    }

    public onExitGame(){
        this.clearCacheData();
    }

    public isRecord(storyID : number){
        return this._records.contains(storyID)
    }

    public setRecord(storyID: number){
        if(!this._records.contains(storyID)){
            this._records.add(storyID);
            this.saveCacheData();
        }
    }

    /**
     * @description: 加载持久化数据
     */
    public loadCacheData() {
		let mVo = UserCacheMgr.Ins.getData<List<number>>("StoryRecords");
		if (mVo == undefined) {
			this._records = new List<number>();
		} else {
			this._records = mVo;
		}
    }
    
    /**
     * @description: 保存持久化数据
     */
    public saveCacheData() {
        UserCacheMgr.Ins.saveData("StoryRecords", this._records);
    }
}
