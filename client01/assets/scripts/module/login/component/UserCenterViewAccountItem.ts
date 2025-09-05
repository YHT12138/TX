/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-07-15 11:10:03
 * @LastEditors: yf
 * @LastEditTime: 2023-09-12 14:03:03
 */
import { ListItemRenderComponent } from '../../../component/ui/list/ListItemRenderComponent';
import { IListItem } from '../../../component/ui/list/ListView';
import { BtnEventType } from '../../../extension/components/GameBtn/BtnEventType';
import { GameButton } from '../../../extension/game/GameButton';
import { GameLabel } from '../../../extension/game/GameLabel';
import { CommonButtonComponent } from '../../common/component/CommonButtonComponent';
import { SettingModule } from '../../setting/SettingModule';
const { ccclass, property } = cc._decorator;


export type UserCenterViewAccountItemData = {
    account: string,
    thisObj: any,
    onAccountSelected: (account: string) => void
}

@ccclass
export class UserCenterViewAccountItem extends ListItemRenderComponent<UserCenterViewAccountItemData> implements IListItem {

    @property(CommonButtonComponent)
    public btn_removeAccount: CommonButtonComponent = undefined;
    @property(GameLabel)
    public lb_account: GameLabel = undefined;

    public dataChanged() {
        if (!this.data) return

        this.lb_account.string = this.data.account
    }

    onEnable() {
        this.btn_removeAccount.addListener(BtnEventType.OnTouchTap, this._onBtnRemoveAccountTap, this)
        this.lb_account.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this._onLbAccountTap, this)
    }

    onDisable() {
        this.btn_removeAccount.removeListener(BtnEventType.OnTouchTap, this._onBtnRemoveAccountTap, this)
        this.lb_account.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this._onLbAccountTap, this)
    }


    private _onBtnRemoveAccountTap() {
        SettingModule.Ins.removeAccountRecord(this.data.account)
    }

    private _onLbAccountTap() {
        this.data.onAccountSelected.call(this.data.thisObj, this.data.account)
    }
}