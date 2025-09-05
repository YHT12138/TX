/*
 * @Author: yg
 * @Date: 2023/03/10
 * @Description: 仆从邮件主界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GrayEffect } from "../../../extension/components/GrayEffect";
import { FriendPetMailStatus_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { FriendPetProxy } from "../../../proxy/proxy/FriendPetProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetMailMainPanelItem, IFriendPetMailMainPanelItemData } from "../items/FriendPetMailMainPanelItem";
import { FriendPetModuleEventType } from "../types/FriendPetModuleEventType";

export interface IFriendPetMailMainPanelData {
    
}

@RefClass
export class FriendPetMailMainPanel extends BasePanel {
    private _list_item: ScrollerListComponent<IFriendPetMailMainPanelItemData>;
    private _lb_capacity: cc.RichText;
    private _btn_deleteAll: CommonButtonComponent;
    private _btn_getAll: CommonButtonComponent;
    private _back_btn: CommonButtonComponent;

    private _quickOprFlag: boolean = false;

    private _firstUpdate: boolean = true;

    public constructor() {
        super();
        this.skinName = "friendPet/prefabs/friendPetMailMainPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._list_item = this.ResBase.getComponent("list_item", ScrollerListComponent);
        this._list_item.setItemComponent(FriendPetMailMainPanelItem);
        this._lb_capacity = this.ResBase.getComponent("lb_capacity", cc.RichText);
        this._btn_deleteAll = this.ResBase.getComponent("btn_deleteAll", CommonButtonComponent);
        this._btn_getAll = this.ResBase.getComponent("btn_getAll", CommonButtonComponent);
        this._back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._btn_deleteAll.addListener(BtnEventType.OnTouchTap, this.onBtnDeleteAllTap, this);
		this._btn_getAll.addListener(BtnEventType.OnTouchTap, this.onBtnGetAllTap, this);
		this._back_btn.addListener(BtnEventType.OnTouchEnd, this.close, this);

        FriendPetModule.Ins.addListener(FriendPetModuleEventType.PetMailListUpdate, this._updateMailList, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._btn_deleteAll.removeListener(BtnEventType.OnTouchTap, this.onBtnDeleteAllTap, this);
		this._btn_getAll.removeListener(BtnEventType.OnTouchTap, this.onBtnGetAllTap, this);
		this._back_btn.removeListener(BtnEventType.OnTouchEnd, this.close, this);

        FriendPetModule.Ins.removeListener(FriendPetModuleEventType.PetMailListUpdate, this._updateMailList, this);
    }

    public updateView(arg?: IFriendPetMailMainPanelData): void {
        super.updateView(arg);

        // 后端让打开界面时重新拉取数据
        FriendPetProxy.Ins.GetPetMailListRequest([]);
        this._list_item.hasPlayAnimation = false;
        this._firstUpdate = true;
        this._updateMailList();
    }

    private _updateMailList(): void {
        let unReadList: IFriendPetMailMainPanelItemData[] = [];
		let readList: IFriendPetMailMainPanelItemData[] = [];

        FriendPetModule.Ins.mailDic.foreach((uuid, mail) => {
            if (mail.status == FriendPetMailStatus_Friend_Enum.Unread) {
                unReadList.push({ mail: mail });
            } else {
                readList.push({ mail: mail });
            }
        })

		// 排序
		unReadList.sort((m1, m2) => {
			return m2.mail.sendTime - m1.mail.sendTime;
		});
		readList.sort((m1, m2) => {
			return m2.mail.sendTime - m1.mail.sendTime;
		});

        if (this._firstUpdate) {
            this._list_item.dataProvider = unReadList.concat(readList);
        } else {
            this._list_item.replaceAll(unReadList.concat(readList));
        }
        this._firstUpdate = false;
		let max = ConstLO.get("FriendPetMailCount")?.constValue ?? 100;
		this._lb_capacity.string = i18n`<color=#2a2a36><color=#277671>${FriendPetModule.Ins.mailDic.length}/${max}</color>  可容纳<color=#277671>${max}</color>条记录，注意查收</color>`;

		if (unReadList.length == 0) {
            this._quickOprFlag = false;
			this._btn_getAll.getComponent(GrayEffect).enabled = true;
		} else {
			this._quickOprFlag = true;
            this._btn_getAll.getComponent(GrayEffect).enabled = false;
		}
    }

	private onBtnGetAllTap(): void {
		if (!this._quickOprFlag) {
			return;
		}
        FriendPetProxy.Ins.ReadPetMailRequest({ uuid: '' }, [{ readAll: true }]);
	}

    private onBtnDeleteAllTap(): void {
        if (this._list_item.dataProvider.length) {
            FriendPetProxy.Ins.DelPetMailRequest({ uuid: '' }, []);
        }
	}
}