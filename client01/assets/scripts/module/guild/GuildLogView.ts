import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { TimerManager } from "../../core/manager/TimerManager";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { SGuildActionLog_Guild_S2C } from "../../proxy/proto/GuildProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GuildLogItem } from "./component/GuildLogItem";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildModule } from "./GuildModule";
import { GuildLogItemVo } from "./vos/GuildLogItemVo";

@RefClass
export class GuildLogView extends GuildBasePanel {
	private _btn_close: CommonButtonComponent;

	private log_list: ScrollerListComponent<GuildLogItemVo>;

	private _module: GuildModule = GuildModule.Ins;
	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildLogView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this.log_list = this.ResBase.getComponent("log_list", ScrollerListComponent);
		this.log_list.setItemComponent(GuildLogItem);
	}

	public initRunData() {
		super.initRunData();

		let dataTmp: { date: Date; log: SGuildActionLog_Guild_S2C }[] = [];
		this._module.logL.forEach((log: SGuildActionLog_Guild_S2C) => {
			let date = new Date(log.dt * 1000);
			dataTmp.push({ date: date, log });
		});

		//////////////test//////////////
		// let loglist = new List<SGuildActionLog_Guild_S2C>();

		// for (let i = 0; i < 100; i++) {
		// 	let infoTmp = new SGuildActionLog_Guild_S2C();
		// 	infoTmp.args = "";
		// 	infoTmp.logType = MathUtils.getRandomInt(1, 4);
		// 	infoTmp.playerId = PlayerModule.Ins.playerInfo.playerId;
		// 	infoTmp.dt = TimerManager.Ins.getServerTime() - Math.floor(24 * 60 * 60 * MathUtils.getRandomInt(0, 90) * Math.random());
		// 	loglist.add(infoTmp);
		// }
		// loglist.forEach((log: SGuildActionLog_Guild_S2C) => {
		// 	let date = new Date(log.dt * 1000);
		// 	dataTmp.push({ date: date, log });
		// });
		////////////////////////////////


		dataTmp.sort((a: { date: Date; log: SGuildActionLog_Guild_S2C }, b: { date: Date; log: SGuildActionLog_Guild_S2C }) => {
			if (a.date.getFullYear() != b.date.getFullYear()) {
				return b.date.getFullYear() - a.date.getFullYear();
			}
			if (a.date.getMonth() != b.date.getMonth()) {
				return b.date.getMonth() - a.date.getMonth();
			}
			if (a.date.getDate() != b.date.getDate()) {
				return b.date.getDate() - a.date.getDate();
			}
			if (a.date.getHours() != b.date.getHours()) {
				return b.date.getHours() - a.date.getHours();
			}
			if (a.date.getMinutes() != b.date.getMinutes()) {
				return b.date.getMinutes() - a.date.getMinutes();
			}
			if (a.date.getSeconds() != b.date.getSeconds()) {
				return b.date.getSeconds() - a.date.getSeconds();
			}
			return b.date.getTime() - a.date.getTime();
		});

		let dataProvider: GuildLogItemVo[] = [];
		let curDateStr = "";

		dataTmp.forEach((data: { date: Date; log: SGuildActionLog_Guild_S2C }) => {
			let dateStrTmp = data.date.toLocaleDateString();

			// 添加日期分割数据项
			if (curDateStr != dateStrTmp) {
				let vo = new GuildLogItemVo();
				vo.logInfo = null;
				vo.partition = true;
				vo.operDateStr = TimerManager.Ins.getFormatBySecond4(data.log.dt);
				dataProvider.push(vo);

				curDateStr = dateStrTmp;
			}

			let vo = new GuildLogItemVo();
			vo.logInfo = data.log;
			vo.partition = false;
			vo.operDateStr = data.date.toLocaleTimeString();
			dataProvider.push(vo);
		});

		this.log_list.dataProvider = dataProvider;
	}

	protected addEvents() {
		super.addEvents();
		this._btn_close.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._btn_close.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
	}

	/**关闭界面 */
	private _onCloseBtnTouchEndHandle() {
		this.close();
	}
}
