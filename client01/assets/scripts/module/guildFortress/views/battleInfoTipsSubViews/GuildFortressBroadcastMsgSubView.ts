/*
 * @Author: yg
 * @Date: 2023/06/05
 * @Description: 
 */

import { EventSubView } from "../../../../core/view/compoment/EventSubView";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { ILateUpdate } from "../../../../extension/update/ILateUpdate";
import { UpdateMgr } from "../../../../extension/update/UpdateMgr";
import { GuildFortressBattleEvent } from "../../battle/types/GuildFortressBattleEvent";
import { GuildFortressBattleBroadcastShowInfoVo } from "../../battle/vos/GuildFortressBattleBroadcastShowInfoVo";


@RefClass
export class GuildFortressBroadcastMsgSubView extends EventSubView<GuildFortressBattleEvent, GuildFortressBroadcastMsgSubView> implements IPoolInstance, ILateUpdate {
    private _broadcastInfoTxt: cc.RichText;

    private _targetX: number;
	private _moveSpeed: number = 175;

    private _info: GuildFortressBattleBroadcastShowInfoVo;

    public init(root: cc.Node): void {
        super.init(root);

        this._broadcastInfoTxt = this.ResBase.getComponent("broadcastInfoTxt", cc.RichText);
    }

    public play(info: GuildFortressBattleBroadcastShowInfoVo): void {
		this._info = info;
		this._root.active = true;
		this._broadcastInfoTxt.string = this._info.BroadcastString;
		this._broadcastInfoTxt.node.x = this.root.width / 2;

		TimeMgr.Ins.callFew(() => {
			this._broadcastInfoTxt.node.x = this.root.width / 2;
			this._targetX = -(this._broadcastInfoTxt.node.width + this.root.width / 2);
			UpdateMgr.Ins.addLateUpdateHandler(this);
		});
	}

	public onLateUpdate(deltaTime: number): void {
		this._broadcastInfoTxt.node.x -= deltaTime * this._moveSpeed;
		if (this._broadcastInfoTxt.node.x < this._targetX) {
			UpdateMgr.Ins.removeLateUpdateHandler(this);
			this._moveDoneHandler();
		}
	}

	private _moveDoneHandler(): void {
		this.dispatchEvent(GuildFortressBattleEvent.BroadcastPopComplete);
	}

	public impl(): void {

    }

	public recover(): void {
		this.clearListeners();
		UpdateMgr.Ins.removeLateUpdateHandler(this);
		this._info = null;
		this._root.active = false;
		this._broadcastInfoTxt.string = "";
	}
}