import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { List } from "../../../extension/basecore/List";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { BattlePlayBack_Battle_C2S, EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattleProxy } from "../../../proxy/proxy/BattleProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent, PlayerHeadInfo } from "../../player/PlayerHeadDataComponent";
import { SeasonArenaBattleRecordItemVo } from "../vos/SeasonArenaBattleRecordItemVo";
import { GameSprite } from "../../../extension/game/GameSprite";
import { PlayerModule } from "../../player/PlayerModule";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";

const { ccclass, property } = cc._decorator;
@ccclass
export class SeasonArenaBattleRecordItem extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Node)
	playerHead_node_l: cc.Node = undefined;

	@property(cc.Label)
	name_lb_l: cc.Label = undefined;

	@property(cc.RichText)
	integral_lb_l: cc.RichText = undefined;

	@property(cc.Node)
	succ_flag_icon_l: cc.Node = undefined;

	@property(CommonButtonComponent)
	detail_Btn: CommonButtonComponent = undefined;

	@property(cc.Node)
	playerHead_node_r: cc.Node = undefined;

	@property(cc.Label)
	name_lb_r: cc.Label = undefined;

	@property(cc.RichText)
	integral_lb_r: cc.RichText = undefined;

	@property(cc.Node)
	succ_flag_icon_r: cc.Node = undefined;

	@property(GameSprite)
    leftResultImg: GameSprite = undefined;
    @property(GameSprite)
    rightResultImg: GameSprite = undefined;
    @property(GameSprite)
    itemBg: GameSprite = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: SeasonArenaBattleRecordItemVo;
	public get data(): SeasonArenaBattleRecordItemVo {
		return this._data;
	}
	public set data(data: SeasonArenaBattleRecordItemVo) {
		this._data = data;
		this._dirty = true;
	}

	private playerHead_l: PlayerHeadDataComponent = null;
	private playerHead_r: PlayerHeadDataComponent = null;

	protected onLoad(): void {}

	onEnable() {
		this.detail_Btn.addListener(BtnEventType.OnTouchEnd, this.onClick, this);
		this.playerHead_l = this.playerHead_node_l.getComponent(PlayerHeadDataComponent);
		this.playerHead_r = this.playerHead_node_r.getComponent(PlayerHeadDataComponent);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			let leftPlayer: BaseInfo_GameDef_S2C;
			let leftKeyStr: any;
			let rightPlayer: BaseInfo_GameDef_S2C;
			let rightKeyStr: any;
			let leftRetSource = '';
			let rightRetSource = '';
			let scaleX = 1;
			if (this.data.attackBaseInfo.playerId == PlayerModule.Ins.playerInfo.playerId) {
				leftPlayer = this.data.attackBaseInfo;
				leftKeyStr = JSON.parse(this.data.attackKeyStr);
				rightPlayer = this.data.defenceBaseInfo;
				rightKeyStr = JSON.parse(this.data.defenceKeyStr);

				if (this.data.result == EBattleResult_Battle_Enum.EBattleResultWin) {
					leftRetSource = 'season_arena/ui/ui/gj_img_shengli';
					rightRetSource = 'season_arena/ui/ui/gj_img_shibai';
				} else if (this.data.result == EBattleResult_Battle_Enum.EBattleResultLose) {
					rightRetSource = 'season_arena/ui/ui/gj_img_shengli';
					leftRetSource = 'season_arena/ui/ui/gj_img_shibai';
					scaleX = -1;
				}
			} else {
				rightPlayer = this.data.attackBaseInfo;
				rightKeyStr = JSON.parse(this.data.attackKeyStr);
				leftPlayer = this.data.defenceBaseInfo;
				leftKeyStr = JSON.parse(this.data.defenceKeyStr);

				if (this.data.result == EBattleResult_Battle_Enum.EBattleResultWin) {
					rightRetSource = 'season_arena/ui/ui/gj_img_shengli';
					leftRetSource = 'season_arena/ui/ui/gj_img_shibai';
					scaleX = -1;
				} else if (this.data.result == EBattleResult_Battle_Enum.EBattleResultLose) {
					leftRetSource = 'season_arena/ui/ui/gj_img_shengli';
					rightRetSource = 'season_arena/ui/ui/gj_img_shibai';
				}
			}

			// 左侧
			let playerHeadInfoAttacker: PlayerHeadInfo = {
				baseInfo: leftPlayer,
			};
			this.playerHead_l.data = playerHeadInfoAttacker;

			this.name_lb_l.string = leftPlayer.name;

			let gradeChangeAttacker = leftKeyStr["rKey"] - leftKeyStr["pKey"];
			let str_l = i18n`<color=#F5C84C>${leftKeyStr["rKey"]}</color>`;
			str_l += gradeChangeAttacker >= 0 ? `<color=#47d222><outline color=#000000 width=1>(+${gradeChangeAttacker})</outline></color>` : `<color=#FF4E4E><outline color=#000000 width=1>(${gradeChangeAttacker})</outline></color>`;
			this.integral_lb_l.string = str_l;

			this.leftResultImg.source = leftRetSource;

			// 右侧
			let playerHeadInfoDefender: PlayerHeadInfo = {
				baseInfo: rightPlayer,
			};
			this.playerHead_r.data = playerHeadInfoDefender;

			this.name_lb_r.string = rightPlayer.name;

			let gradeChangeDefender = rightKeyStr["rKey"] - rightKeyStr["pKey"];
			let str_r = i18n`<color=#F5C84C>${rightKeyStr["rKey"]}</color>`;
			str_r += gradeChangeDefender >= 0 ? `<color=#47d222><outline color=#000000 width=1>(+${gradeChangeDefender})</outline></color>` : `<color=#FF4E4E><outline color=#000000 width=1>(${gradeChangeDefender})</outline></color>`;
			this.integral_lb_r.string = str_r;

			this.rightResultImg.source = rightRetSource;

			this.itemBg.node.scaleX = scaleX;
		}
	}

	onDisable() {
		this.detail_Btn.addListener(BtnEventType.OnTouchEnd, this.onClick, this);
	}

	protected onDestroy(): void {}

	private onClick() {
		let c2s: BattlePlayBack_Battle_C2S = new BattlePlayBack_Battle_C2S();
		c2s.uuids = new List<string>().add(this._data.battleUuid);
		BattleProxy.Ins.BattlePlayBackRequest(c2s, []);
	}
}
