import { ListItemRenderComponent } from "../../component/ui/list/ListItemRenderComponent";
import { IListItem } from "../../component/ui/list/ListView";
import { SummonerFrameLO } from "../../config/SummonerFrameLO";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { UIUtils } from "../../core/utils/UIUtils";
import { IChosenItemDataInfo } from "../../core/view/interfaces/IChosenItemDataInfo";
import { GameSprite } from "../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { FrameItemComp } from "./FrameItemComp";
import { ModifyAvatarTabType } from "./ModifyAvatarPanel";



const { ccclass, property } = cc._decorator;


export interface ModifyAvatarPanelItemData {

    type: EEntityType_Common_Enum,

    initStar?: number,

    subType: ModifyAvatarTabType,
    isGet: boolean
    used: boolean
    color: number,
    name: string,
    code: number,
    /**限时 */
    dt: number,
    avatar: string,

    chosen: boolean,

    desc?: string,

    /**可激活 */
    isCanAct?: boolean,
}

@ccclass
export class ModifyAvatarPanelItem extends cc.Component implements IListItem {

    index: number;

    @property(GameSprite)
    public img_avatar: GameSprite = undefined;
    @property(GameSprite)
    public img_gou: GameSprite = undefined;
    @property(GameSprite)
    public img_use: GameSprite = undefined;
    @property(GameSprite)
    public img_lock: GameSprite = undefined;

    @property(cc.Node)
    public redNode: cc.Node = undefined;

    @property(cc.Node)
    public farmeItem: cc.Node = undefined;

    private _data: ModifyAvatarPanelItemData = undefined;
    set data(val: ModifyAvatarPanelItemData) {
        this._data = val;
        this.dataChanged();
    }

    get data() {
        return this._data;
    }



    public dataChanged(): void {

        let vo = this._data;

        if (vo.subType == ModifyAvatarTabType.Frame) {
            //头像框
            this.img_avatar.node.active = false;
            this.farmeItem.active = true;

            let framComp = this.farmeItem.getComponent(FrameItemComp)
            framComp.spine.node.active = false;
            framComp.icon.source = `ext-res/shuzhi/touxiangkuang/icon/${SummonerFrameLO.get(this._data.code).frameIcon}`// SummonerFrameLO.get(this._data.code).frameIcon


            this.farmeItem.setPosition(0, 5);


            if (vo.isCanAct) {
                UIUtils.setBlack(this.farmeItem, true)
            }
            else {
                UIUtils.setBlack(this.farmeItem, false);
            }

            if (!vo.isGet && !vo.isCanAct) {
                UIUtils.setGrey(this.farmeItem, true);
            }
            else {
                UIUtils.setGrey(this.farmeItem, false);
            }
        }
        else if (vo.subType == ModifyAvatarTabType.Normal) {
            //头像
            this.img_avatar.source = ResPathUtils.getShuzhiPath(vo.avatar);
            this.img_avatar.node.active = true;
            this.farmeItem.active = false;
            UIUtils.setGrey(this.img_avatar.node, !vo.isGet);
        }

        this.redNode.active = this._data.isCanAct;
        this.img_lock.node.active = !vo.isGet;
        this.img_use.node.active = vo.used;
        this.img_gou.node.active = this.img_use.node.active ? false : this.data.chosen;

    }


    onUpdateComponentDone(keys: string[] = []) {
        this.dataChanged()
    }


}

