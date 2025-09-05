import { SkillBTData } from "../../core/behavior_tree/data/base/SkillBTData";
import { resource } from "../../extension/resources/ResourceManager";
import { StreamMgr } from "../../extension/stream/StreamMgr";
import { QuickLZ } from "../../extension/zlib/QuickLZ";

/**
 * 行为树数据加载
 *
 * @export
 * @class SkillBTDataLoader
 */
export class StoryBTDataLoader {
    private static _Ins: StoryBTDataLoader;
    public static get Ins(): StoryBTDataLoader {
        if (this._Ins == null) {
            this._Ins = new StoryBTDataLoader();
        }
        return this._Ins;
    }

    private _storyBTData?: SkillBTData;
    private _asset: cc.Asset;
    private _storyConfigPath: string = "";

    private constructor() { }

    public loadConfig(path: string, asset: cc.Asset) {
        if (this._storyConfigPath != path) {
            let u8a: Uint8Array = resource.AssetUtils.getBytes(asset);
            u8a = QuickLZ.decompress(u8a);
            this._storyBTData = StreamMgr.Ins.getVo(u8a);
            console.log("行为树数据", this._storyBTData);
            this._storyConfigPath = path;
            this._asset = asset;
            resource.ResourceManager.sInstance.cacheAsset(this._asset);
        }
    }

    public getStoryVo(storyID: string) {
        return this._storyBTData?.Store.getValue(storyID);
    }

    public clear() {
        this._storyConfigPath = "";
        this._storyBTData = undefined;
        if (this._asset) {
            resource.ResourceManager.sInstance.cacheAsset(this._asset);
            this._asset = undefined;
        }
    }
}