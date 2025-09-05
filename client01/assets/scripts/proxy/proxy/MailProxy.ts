// 此代码自动生成,只允许修改处理方法. @version:24;
import { RefClass } from "../../extension/basecore/RefDecorator";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { MailDetailPanel } from "../../module/mail/view/MailDetailPanel";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { MailModule } from "../../module/mail/MailModule";
import { MailInfo_Mail_S2C, GetMailList_Mail_C2S, GetMailListR_Mail_S2C, ReadMail_Mail_C2S, ReadMailR_Mail_S2C, DelMail_Mail_C2S, DelMailR_Mail_S2C, NewMailP_Mail_S2C, AutoDelMailP_Mail_S2C, AddPersonalMail_Mail_C2S, AddPersonalMailR_Mail_S2C, AutoModMailP_Mail_S2C, GetMailBlackList_Mail_C2S, GetMailBlackListR_Mail_S2C, JoinMailBlackList_Mail_C2S, JoinMailBlackListR_Mail_S2C, TickOutMailBlackList_Mail_C2S, TickOutMailBlackListR_Mail_S2C } from "../proto/MailProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { EmailEventType } from "../../module/mail/types/EmailEventType";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { MailDefine } from "../define/MailDefine";


export class MailProxy {
	private static m_Ins:MailProxy;
	public static get Ins():MailProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new MailProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 15;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "MailProxy");
		this._s.register(this._m, 1, "MailInfo", MailInfo_Mail_S2C, MailDefine.MailInfo_Mail_S2C_Def);
		this._s.register(this._m, 2, "GetMailList", GetMailList_Mail_C2S, MailDefine.GetMailList_Mail_C2S_Def);
		this._s.register(this._m, 3, "GetMailListR", GetMailListR_Mail_S2C, MailDefine.GetMailListR_Mail_S2C_Def, this.GetMailListRResponse.bind(this));
		this._s.register(this._m, 4, "ReadMail", ReadMail_Mail_C2S, MailDefine.ReadMail_Mail_C2S_Def);
		this._s.register(this._m, 5, "ReadMailR", ReadMailR_Mail_S2C, MailDefine.ReadMailR_Mail_S2C_Def, this.ReadMailRResponse.bind(this));
		this._s.register(this._m, 6, "DelMail", DelMail_Mail_C2S, MailDefine.DelMail_Mail_C2S_Def);
		this._s.register(this._m, 7, "DelMailR", DelMailR_Mail_S2C, MailDefine.DelMailR_Mail_S2C_Def, this.DelMailRResponse.bind(this));
		this._s.register(this._m, 8, "NewMailP", NewMailP_Mail_S2C, MailDefine.NewMailP_Mail_S2C_Def, this.NewMailPPush.bind(this));
		this._s.register(this._m, 9, "AutoDelMailP", AutoDelMailP_Mail_S2C, MailDefine.AutoDelMailP_Mail_S2C_Def, this.AutoDelMailPPush.bind(this));
		this._s.register(this._m, 10, "AddPersonalMail", AddPersonalMail_Mail_C2S, MailDefine.AddPersonalMail_Mail_C2S_Def);
		this._s.register(this._m, 11, "AddPersonalMailR", AddPersonalMailR_Mail_S2C, MailDefine.AddPersonalMailR_Mail_S2C_Def, this.AddPersonalMailRResponse.bind(this));
		this._s.register(this._m, 12, "AutoModMailP", AutoModMailP_Mail_S2C, MailDefine.AutoModMailP_Mail_S2C_Def, this.AutoModMailPPush.bind(this));
		this._s.register(this._m, 13, "GetMailBlackList", GetMailBlackList_Mail_C2S, null);
		this._s.register(this._m, 14, "GetMailBlackListR", GetMailBlackListR_Mail_S2C, MailDefine.GetMailBlackListR_Mail_S2C_Def, this.GetMailBlackListRResponse.bind(this));
		this._s.register(this._m, 15, "JoinMailBlackList", JoinMailBlackList_Mail_C2S, MailDefine.JoinMailBlackList_Mail_C2S_Def);
		this._s.register(this._m, 16, "JoinMailBlackListR", JoinMailBlackListR_Mail_S2C, MailDefine.JoinMailBlackListR_Mail_S2C_Def, this.JoinMailBlackListRResponse.bind(this));
		this._s.register(this._m, 17, "TickOutMailBlackList", TickOutMailBlackList_Mail_C2S, MailDefine.TickOutMailBlackList_Mail_C2S_Def);
		this._s.register(this._m, 18, "TickOutMailBlackListR", TickOutMailBlackListR_Mail_S2C, MailDefine.TickOutMailBlackListR_Mail_S2C_Def, this.TickOutMailBlackListRResponse.bind(this));
	}
	//拉取邮件列表		
	public GetMailListRequest(c2s:GetMailList_Mail_C2S, args?:any[]) {
		this._s.send(this._m, 2, c2s, args);
	}

	//读邮件		
	public ReadMailRequest(c2s:ReadMail_Mail_C2S, args?:any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	//删除邮件		
	public DelMailRequest(c2s:DelMail_Mail_C2S, args?:any[]) {
		this._s.send(this._m, 6, c2s, args);
	}

	// 发送私信		
	public AddPersonalMailRequest(c2s:AddPersonalMail_Mail_C2S, args?:any[]) {
		this._s.send(this._m, 10, c2s, args);
	}

	// 邮件黑名单		
	public GetMailBlackListRequest(args?:any[]) {
		this._s.send(this._m, 13, null, args);
	}

	// 邮件添加黑名单		
	public JoinMailBlackListRequest(c2s:JoinMailBlackList_Mail_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	// 邮件剔除黑名单		
	public TickOutMailBlackListRequest(c2s:TickOutMailBlackList_Mail_C2S, args?:any[]) {
		this._s.send(this._m, 17, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 邮件内容修改		
	private AutoModMailPPush(s2c:AutoModMailP_Mail_S2C, args:any[]) {
		MailModule.Ins.updateMailList(s2c.modList)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetMailListRResponse(s2c:GetMailListR_Mail_S2C, args:any[], cmd:number = 3) {

		MailModule.Ins.setMailList(s2c.mailList)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ReadMailRResponse(s2c:ReadMailR_Mail_S2C, args:any[], cmd:number = 5) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward);
		MailModule.Ins.readMailSuccess(s2c.mailList)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private DelMailRResponse(s2c:DelMailR_Mail_S2C, args:any[], cmd:number = 7) {

		MailModule.Ins.delEmailSuccess(s2c.delList)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//下推新邮件		
	private NewMailPPush(s2c:NewMailP_Mail_S2C, args:any[]) {
		MailModule.Ins.AddEmail(s2c.newMail)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	//下推自动删除邮件		
	private AutoDelMailPPush(s2c:AutoDelMailP_Mail_S2C, args:any[]) {
		MailModule.Ins.delEmailSuccess(s2c.delList)
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private AddPersonalMailRResponse(s2c:AddPersonalMailR_Mail_S2C, args:any[], cmd:number = 11) {

		PopMgr.Ins.show(i18n`发送成功`)
	}	
	
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetMailBlackListRResponse(s2c:GetMailBlackListR_Mail_S2C, args:any[], cmd:number = 14) {

		MailModule.Ins.updateBlackList(s2c.blackList)
	}
	
	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private JoinMailBlackListRResponse(s2c:JoinMailBlackListR_Mail_S2C, args:any[], cmd:number = 16) {

		MailModule.Ins.updateBlackList(s2c.blackList)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private TickOutMailBlackListRResponse(s2c:TickOutMailBlackListR_Mail_S2C, args:any[], cmd:number = 18) {

		MailModule.Ins.updateBlackList(s2c.blackList)

	}
}