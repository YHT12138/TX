import { PlayerVip_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { RechargeInfo } from "./RechargeInfo";

export class PlayerVipVO {
	public vipLevel: number = 0;
	public exp: number = 0;
	public vipGiftGot: any = {};
	public rechargeInfo: RechargeInfo = new RechargeInfo();

	public update(params: PlayerVip_PlayerInfo_S2C) {
		let oldLevel = this.vipLevel;
		this.vipLevel = params.vipLevel || 0;
		this.exp = params.exp || 0;
		this.vipGiftGot = JSON.parse(params.vipGiftGot || "{}");
		this.rechargeInfo.update(params.rechargeInfo);
	}

	public clear() {
		this.vipLevel = 0;
		this.exp = 0;
		this.vipGiftGot = {};
		this.rechargeInfo.clear();
	}
}
