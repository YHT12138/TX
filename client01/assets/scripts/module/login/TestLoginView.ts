
import { ProxyErrorParser } from '../../core/net/ProxyErrorParser';
import { Dictionary } from '../../extension/basecore/Dictionary';
import { HttpMgr } from '../../extension/http/HttpMgr';
import { SocketMgr } from '../../extension/socket/SocketMgr';
import { SocketEventType } from '../../extension/socket/types/SocketEventType';
import { LoginGameProxy } from '../../proxy/proxy/LoginGameProxy';
import { LoginProxy } from '../../proxy/proxy/LoginProxy';
import { ProxyLauncher } from '../../proxy/ProxyLauncher';
import { List } from '../../extension/basecore/List';
import { TestProxy } from '../../proxy/proxy/TestProxy';
import { ChampionBattleR_Champion_S2C } from '../../proxy/proto/ChampionProto';
import { LoginGame_LoginGame_C2S, LoginGameR_LoginGame_S2C } from '../../proxy/proto/LoginGameProto';
import { Role_Login_S2C, Login_Login_C2S, LoginR_Login_S2C } from '../../proxy/proto/LoginProto';
import { BattleTest_Test_C2S, SBattleEntity_Test_S2C } from '../../proxy/proto/TestProto';

const { ccclass, property } = cc._decorator;

@ccclass
export class TestLoginView extends cc.Component {

    // [2]
    @property(cc.String)
    phpUrl = new String("http://192.168.6.130:4402/sy_api/game_api.php");


    @property(cc.EditBox)
    EditBox_Name: cc.EditBox = undefined;

    @property(cc.EditBox)
    EditBox_pw: cc.EditBox = undefined;


    @property(cc.Button)
    EditBox_login: cc.Button = undefined;

    @property(cc.Label)
    Label_serve: cc.Label = undefined;

    //自定义配置
    _sending = false;

    //服务器数据
    dServer: any;

    //玩家数据
    dRole: Role_Login_S2C;

    @property(cc.Integer)
    battelPlayerID = 163456;

    start() {


    }

    login(event: Event, customEventData: string) {
        let name = this.EditBox_Name.string;
        let pw = this.EditBox_pw.string;

        this._sending = false;

        let argsDic = new Dictionary<string, string>();
        argsDic.add("action", "login");
        argsDic.add("username", name);
        argsDic.add("nickname", "");
        argsDic.add("password", pw);
        argsDic.add("game_uin", name);
        argsDic.add("token", "token");
        argsDic.add("serVer", "100");
        argsDic.add("os_code", "2");
        argsDic.add("platform", "test");
        argsDic.add("project", "");
        argsDic.add("subPlatform", "");
        argsDic.add("ext", "{}");

        HttpMgr.Ins.get(this.phpUrl.toString(), this.onLoginCallBack.bind(this), argsDic, []);
    }
    regist(event: Event, customEventData: string) {
        let name = this.EditBox_Name.string;
        let pw = this.EditBox_pw.string;
        this._sending = false;

        let argsDic = new Dictionary<string, string>();
        argsDic.add("action", "register");
        argsDic.add("password", pw);
        argsDic.add("username", name);
        argsDic.add("serVer", "100");
        argsDic.add("os_code", "2");
        argsDic.add("platform", "test");
        argsDic.add("project", "");
        argsDic.add("subPlatform", "");
        argsDic.add("time", Date.now().toString());

        HttpMgr.Ins.get(this.phpUrl.toString(), this.onRegistCallBack.bind(this), argsDic, []);
    }

    onLoginCallBack(err:Error, context: string, args: any[]) {
        let ret = JSON.parse(context);
        if (ret) {
            if (ret["success"] == 0) {
                this.getServeList()
            } else {
                console.log("登录失败" + ret["msg"]);
            }
        } else {
            console.log("登录失败");
        }
    }

    onRegistCallBack(err:Error, context: string, args: any[]) {
        console.log("onRegistCallBack", context);
        let ret = JSON.parse(context);
        if (ret && ret["success"]) {
            if (ret["success"] == 0) {
                console.log("注册成功")
            } else {
                console.log("注册失败", ret["msg"])
            }
        }
    }

    getServeList() {
        let name = this.EditBox_Name.string;
        let argsDic = new Dictionary<string, string>();
        argsDic.add("action", "get_AllServerList");
        argsDic.add("username", name);
        argsDic.add("serVer", "100");
        argsDic.add("os_code", "2");
        argsDic.add("platform", "test");
        argsDic.add("project", "");
        argsDic.add("subPlatform", "");
        argsDic.add("time", Date.now().toString());


        HttpMgr.Ins.get(this.phpUrl.toString(), this.onServerCallBakc.bind(this), argsDic, []);
    }

    onServerCallBakc(err:Error, context: string, args: any[]) {
        console.log("onServerCallBakc", context);
        let ret = JSON.parse(context);
        if (ret) {
            let retData = []
            let data = {}
            let index = 0;
            if (Array.isArray(ret)) {
                this.dServer = ret[0]
                this.Label_serve.string = this.dServer['s_name']
                this.loginServer()
            } else {
                console.log("注册失败", ret["msg"])
            }
        }
    }

    loginServer() {

        SocketMgr.Ins.init("ws://" + this.dServer["s_ip"] + ":" + this.dServer["port"], ProxyLauncher, ProxyErrorParser);

        SocketMgr.Ins.addListener(SocketEventType.Connected, this.socketConnectHandler, this);
        SocketMgr.Ins.addListener(SocketEventType.ConnectFail, this.socketConnectFailHandler, this);
        //链接服务器
        SocketMgr.Ins.connect();
    }

    socketConnectHandler(target: SocketMgr, args: any[]) {
        let name = this.EditBox_Name.string;
        let loginC2S = new Login_Login_C2S();
        loginC2S.username = name;
        loginC2S.osCode = 2;
        loginC2S.platform = "test";
        loginC2S.clientPasswd = "o~p%e#r";
        loginC2S.token = "";
        loginC2S.codeVersion = "1.0.0.0";
        loginC2S.deviceId = "";
        loginC2S.platform = "test"
        loginC2S.serverId = this.dServer["area"]
        loginC2S.unitServerId = this.dServer["s_id"];
        loginC2S.userAgent = JSON.stringify({ userAgent: "test" });
        loginC2S.subPlatform = "";
        loginC2S.recommendId = 0;
        loginC2S.recommendPlatform = "";
        loginC2S.ext = "{}";
        LoginProxy.Ins.LoginRequest(loginC2S, [this.loginSuccessHandler.bind(this)])
    }


    /**
     * @description: 登录游戏服成功
     */
    private loginSuccessHandler(s2c: LoginR_Login_S2C) {
        this.dRole = s2c.role;

        console.log("登录服成功", this.dRole)
        SocketMgr.Ins.close();
        SocketMgr.Ins.removeListener(SocketEventType.Connected, this.socketConnectHandler, this);
        SocketMgr.Ins.removeListener(SocketEventType.ConnectFail, this.socketConnectFailHandler, this);


        setTimeout(() => {
            SocketMgr.Ins.init("ws://" + this.dRole.gameUrl, ProxyLauncher, ProxyErrorParser);
            SocketMgr.Ins.addListener(SocketEventType.Connected, this.socketConnectGameHandler, this);
            SocketMgr.Ins.addListener(SocketEventType.ConnectFail, this.socketConnectFailHandler, this);
            //链接服务器
            SocketMgr.Ins.connect();
        }, 1000)
    }

    loginGameServe() {
        let name = this.EditBox_Name.string;
        let pw = this.EditBox_pw.string;
        let loginC2S = new LoginGame_LoginGame_C2S();
        loginC2S.username = name;
        loginC2S.sessionkey = this.dRole.sessionkey;
        loginC2S.codeVersion = "1.0.0.0";
        loginC2S.deviceId = "";
        loginC2S.playerId = this.dRole.playerId;
        loginC2S.name = this.dRole.name;

        LoginGameProxy.Ins.LoginGameRequest(loginC2S, [this.loginGameSuccessHandler.bind(this)])
    }

    socketConnectGameHandler(target: SocketMgr, args: any[]) {
        console.log("游戏服Socket成功")
        this.loginGameServe()
    }

    /**
     * @description: 登录游戏服成功
     */
    private loginGameSuccessHandler(s2c: LoginGameR_LoginGame_S2C) {

        console.log("游戏服连接成功", s2c)


        //切换战斗场景,调用战斗，切换战斗场景
        let battle = new BattleTest_Test_C2S();
        let p1 = new SBattleEntity_Test_S2C();
        p1.code = 41040010

        let p2 = new SBattleEntity_Test_S2C();
        p2.code = 41040010

        battle.attacks = new List<SBattleEntity_Test_S2C>();
        battle.attacks.push(p1);

        battle.defence = new List<SBattleEntity_Test_S2C>();
        battle.defence.push(p2);

        TestProxy.Ins.BattleTestRequest(battle, [this.battleCallback.bind(this)])
    }


    private battleCallback(s2c: ChampionBattleR_Champion_S2C) {

        // console.log("战斗开始", s2c);
        // director.loadScene("battle_test", this.onSceneLaunched);
    }

    /**
     * @description: Socket连接失败
     */
    private socketConnectFailHandler(target: SocketMgr, args: any[]) {
        // LogMgr.logError("连接服务器【" + AgentMgr.Ins.ServerAddress + "】失败，2秒后重试。");
    }


    onSceneLaunched() {

    }

    // update (deltaTime: number) {
    //     // [4]
    // }
}