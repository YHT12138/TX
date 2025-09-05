import { resource } from "../../extension/resources/ResourceManager";
import { List } from "../../extension/basecore/List";
import { Listener } from "../../extension/eventListener/Listener";
import { StreamMgr } from "../../extension/stream/StreamMgr";
import { QuickLZ } from "../../extension/zlib/QuickLZ";
import { SkillBTData } from "./data/base/SkillBTData";
import { SkillBTDataLoaderEventType } from "./types/SkillBTDataLoaderEventType";

/**
 * 行为树数据加载
 *
 * @export
 * @class SkillBTDataLoader
 */
export class SkillBTDataLoader extends Listener<SkillBTDataLoaderEventType, SkillBTDataLoader> {
    private static _ins: SkillBTDataLoader;
    public static get Ins(): SkillBTDataLoader {
        if (this._ins == null) {
            this._ins = new SkillBTDataLoader();
        }
        return this._ins;
    }

    private _loadID = 0;

    private _SkillBTData?: SkillBTData;
    private _skillConfigPath: string = "";
    private _asset: cc.Asset;
    private constructor() {
        super();
    }

    public loadConfig(path: string) {
        console.log("loadskillconfig ---",path);
        if (this._skillConfigPath != path) {
            this._SkillBTData = undefined;
            if (this._loadID > 0) {
                resource.ResourceManager.sInstance.stopLoad(this._loadID);
            }
            this._skillConfigPath = path;

            this._loadID = resource.ResourceManager.sInstance.load(this._skillConfigPath, cc.Asset, (err, asset) => {
                if (asset) {
                    let u8a: Uint8Array = resource.AssetUtils.getBytes(asset);
                    u8a = QuickLZ.decompress(u8a);
                    this._SkillBTData = StreamMgr.Ins.getVo(u8a);
                    console.log("loadskillconfig --- _SkillBTData",this._SkillBTData);
                    // this.log("技能数据", this._SkillBTData);
                    this._asset = asset;
                    resource.ResourceManager.sInstance.cacheAsset(this._asset);
                } else {
                    this._skillConfigPath = ""
                }
                this.dispatchEvent(SkillBTDataLoaderEventType.Loaded, err);
            });
        }
        if (this._SkillBTData) {
            this.dispatchEvent(SkillBTDataLoaderEventType.Loaded, undefined);
        }
    }

    public getSkillVo(skillId: string) {
        return this._SkillBTData?.Store.getValue(skillId);
    }

    public getResList(skillID: string): List<string> {
        let skillVo = this.getSkillVo(skillID);
        let ret = new List<string>();
        if (skillVo) {
            skillVo.Node.collectRes(ret);
        }
        return ret
    }

    public clear() {
        if (this._asset) {
            resource.ResourceManager.sInstance.uncacheAsset(this._asset);
        }
        this._asset = undefined;
        this._skillConfigPath = "";
        this._SkillBTData = undefined;
    }
}