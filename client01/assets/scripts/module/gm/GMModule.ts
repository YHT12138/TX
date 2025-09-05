import { BaseModule } from "../../extension/module/BaseModule";
import { GMEventType } from "./types/GMEventType";
import { GMModuleVo } from "./vos/GMModuleVo";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { MakeTestOperR_Test_S2C, MakeTestOper_Test_C2S } from "../../proxy/proto/TestProto";
import { TestProxy } from "../../proxy/proxy/TestProxy";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { BattleMgr } from "../battle/BattleMgr";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { BattleModule } from "../battle/BattleModule";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { PerformType } from "../../core/constant/ClientEnum";
import { AgentConfig } from "../../AgentConfig";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";

@RefClass
@MVCRegister
export class GMModule extends BaseModule<GMEventType> {
    onUpdateData(): void {
    }

    onLoad(): void {
    }

    onEnterGame(): void {
        this.loadCacheData();
        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeTest, this.startBattle, this);
        
		//战斗相关
		let newBattleConfig = new BattleModuleConfig();
		newBattleConfig.jumpFun = undefined
		newBattleConfig.isModal = true;
		newBattleConfig.name = i18n("测试战斗");
		BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeTest, newBattleConfig);
    }

    onExitGame(): void {
        this._moduleVo = undefined;
        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeTest, this.startBattle, this);
        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeTest);
        this.clearCacheData();
    }

    startBattle(){
        BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeTest);
    }

    onUpdate(): void {
    }

    private static _instance: GMModule;
    public static get Ins(): GMModule {
        if (!this._instance) {
            this._instance = new GMModule();
        }
        return this._instance;
    }

    private _moduleVo !: GMModuleVo;

    private _commandData = {}


    public get moduleVo(): GMModuleVo {
        return this._moduleVo
    }

    private constructor() {
        super();
    }

    public loadCacheData() {
        let mVo = UserCacheMgr.Ins.getData<GMModuleVo>("GMModule");
        if (mVo == undefined) {
            this._moduleVo = new GMModuleVo();
        } else {
            this._moduleVo = mVo;
        }
        this.loadCommandData();
    }

    public getCommandCache(viewName: string, itemIndex: number, paramIndex: number) {
        let key = `${viewName}_${itemIndex}_${paramIndex}`
        return this._commandData[key] || ""
    }

    public setCommandCache(viewName: string, itemIndex: number, paramIndex: number, data: string) {
        let key = `${viewName}_${itemIndex}_${paramIndex}`
        this._commandData[key] = data;
    }

    private loadCommandData() {
        this._commandData = JSON.parse(this._moduleVo.commandCache);
    }

    private saveCommandData() {
        this._moduleVo.commandCache = JSON.stringify(this._commandData);
    }

    public saveCacheData() {

        this.saveCommandData()
        UserCacheMgr.Ins.saveData("GMModule", this._moduleVo);
    }

    public checkOpen() {
        let out = false
        if(AgentConfig.Ins.AGENT_CODE == "test"){
            out = true;
        }
        return SDKMgr.Ins.getPerformConfig(PerformType.OpenGM, out);
    }

    public clearCacheData() {
        super.clearCacheData()
    }

    public toDic(data:any):Dictionary<any,any> {
        if (data != null) {
            let dic = new Dictionary<any, any>;
            for(let key in data){
                dic.add(key, data[key]);
            }
            return dic;
        }
        return null;
    }
    public toList(data:any[]):List<any> {
        if (data != null) {
            let list = new List<any>;
            for (let i = 0; i < data.length; i++) {
                list.add(data[i]);
            }
            
            return list;
        }
        return null;
    }
    
    public send(module: string, cmd: string, data: any){

        let parasm = JSON.stringify({"cmd":cmd, "module":module});
        let c2s = new MakeTestOper_Test_C2S();
        c2s.cmd = "getPackageAndOperId";
        c2s.extra = parasm;
        // console.log("执行外挂", c2s);
        TestProxy.Ins.MakeTestOperRequest(c2s, [this._send.bind(this, data)]);
    }

    private _send(data: any, s2c: MakeTestOperR_Test_S2C){

        if(s2c.err > 0 ) return ;
        // console.log("s2c",s2c, data);
        let idData  = JSON.parse(s2c.retExtra);
        let id1 = idData['id1']
        let id2 = idData['id2']

        let info = SocketMgr.Ins.getProtoInfo(id1, id2);
        if (info == undefined)
            return;

        if(info){
            let c2s = new info.classInfo();
            // console.log("找到了", cmdStore);
            // console.log("创建了", c2s);
            for(let key in data){
                c2s[key] = data[key]
            }
            console.log("测试调用", idData, c2s);
            SocketMgr.Ins.send(id1, id2, c2s, []);
        }else{
            console.log("找不到", id1, id2);
        }
    }
}