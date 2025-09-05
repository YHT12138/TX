import { UIMgr } from "../../core/manager/UIMgr";
import { resource } from "../../extension/resources/ResourceManager";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { Listener } from "../../extension/eventListener/Listener";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { StoryMgrEventType } from "./behavior_extends/types/StoryMgrEventType";
import { StoryBTDataLoader } from "./StoryBTDataLoader";
import { StoryModule } from "./StoryModule";
import { StoryView } from "./StoryView";

export class StoryMgr extends Listener<StoryMgrEventType, StoryMgr> {
	private static _ins: StoryMgr;
	private _loading: boolean = false;
	private _storyBtPath = "";
	private _inited: boolean = false;
	private _cacheID: number = 0;
	private _curID: number = 0;

	/**
	 * static Instance:StoryMgr
	 */
	public static get Ins(): StoryMgr {
		if (this._ins == null) {
			this._ins = new StoryMgr();
		}
		return this._ins;
	}

	public constructor() {
		super();
		this._storyBtPath = ResPathUtils.getStoriesPathPath("data");
	}


	public playStory(storyID: number) {
		if (storyID <= 0) {
			return;
		}
		
		if (this._inited) {
			if (this._curID != storyID) {
				this._curID = storyID;
				UIMgr.Ins.open(StoryView, UILayerType.Story, { storyID: this._curID });
				this.dispatchEvent(StoryMgrEventType.StoryStart, this._curID);
			}
		} else {
			this._cacheID = storyID;
			this.loadBTData();
		}
	}

	public stopStory() {
		let curId = this._curID;
		this._curID = 0;
		UIMgr.Ins.close(StoryView);
		this.dispatchEvent(StoryMgrEventType.StoryEnd, curId);
		StoryModule.Ins.setRecord(curId);
	}

	public get curStoryId():number {
		return this._curID;
	}

	private loadBTData() {
		if (!this._loading) {
			this._loading = true;
			resource.ResourceManager.sInstance.load(this._storyBtPath, cc.Asset, this.loadBTDataComplete.bind(this));
		}
	}

	private loadBTDataComplete(err: Error, asset: cc.Asset) {
		StoryBTDataLoader.Ins.loadConfig(this._storyBtPath, asset);
		this._loading = false;
		this._inited = true;
		if (this._cacheID > 0) {
			this.playStory(this._cacheID);
			this._cacheID = 0;
		}
	}

	public destory() {
		// StoryBTDataLoader.Ins.clear();
		// this._loading = false;
	}
}
