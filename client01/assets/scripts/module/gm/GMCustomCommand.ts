/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-03 18:14:26
 * @LastEditors: yf
 * @LastEditTime: 2023-07-05 18:29:29
 */
import { HeroArtifactLO } from "../../config/HeroArtifactLO";
import { HeroLO } from "../../config/HeroLO";
import { ItemLO } from "../../config/ItemLO";
import { MagicalLO } from "../../config/MagicalLO";
import { RuneLO } from "../../config/RuneLO";
import { PerformType } from "../../core/constant/ClientEnum";
import { GameMgr } from "../../core/manager/GameMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroPutOn_Hero_C2S } from "../../proxy/proto/HeroProto";
import { AddAttr_Test_C2S, MakeTestOperR_Test_S2C, MakeTestOper_Test_C2S } from "../../proxy/proto/TestProto";
import { FriendProxy } from "../../proxy/proxy/FriendProxy";
import { GuildFortressProxy } from "../../proxy/proxy/GuildFortressProxy";
import { HeroProxy } from "../../proxy/proxy/HeroProxy";
import { QualifyingProxy } from "../../proxy/proxy/QualifyingProxy";
import { TestProxy } from "../../proxy/proxy/TestProxy";
import { ActivityModule } from "../activity/ActivityModule";
import { BattleModule } from "../battle/BattleModule";
import { ChatModule } from "../chat/ChatModule";
import { CommonModule } from "../common/CommonModule";
import { GuildFortressMainView } from "../guildFortress/GuildFortressMainView";
import { GuildFortressModule } from "../guildFortress/GuildFortressModule";
import { HangUpModule } from "../hangup/HangUpModule";
import { HeroModule } from "../hero/HeroModule";
import { QualifyingModule } from "../qualifying/QualifyingModule";
import { StoryMgr } from "../story/StoryMgr";
import { GMModule } from "./GMModule";
import { GMSwitchLangView } from "./GMSwitchLangView";
import { ProfilerView } from "./ProfilerView";

export const GMCustomCommand = {

    'addItem': function (params: any[]) {
        let code = Number(params[0])
        let name = String(params[1])
        let num = Number(params[2])
        if (num < 0) {
            PopMgr.Ins.show(`num < 0`)
            return
        }
        if (!code && name) {
            let config = ItemLO.store
            config.foreach((index, e) => {
                if (!code && e.name == name)
                    code = index
            })
        }
        if (!code) {
            PopMgr.Ins.show(`找不到配置`)
            return
        }
        let rewards = [[EEntityType_Common_Enum.EEntityTypeItem, code, num]]
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "AddRewards"
        cmd.extra = JSON.stringify({ rewards: JSON.stringify(rewards) });
        console.log("执行外挂", rewards, cmd);
        TestProxy.Ins.MakeTestOperRequest(cmd, []);
    },
    'passMine': function (params: any[]) {
        let n = Number(params[0])
        GMModule.Ins.send("test", "MakeTestOper", { cmd: "setAbyssMazeLayer", extra: `${n}` })
    },

    'resetMine': function () {
        GMModule.Ins.send("test", "MakeTestOper", { cmd: "resetAbyssMaze" })
    },

    'allRune': function (params: any[]) {
        let n = Number(params[0])
        let a = RuneLO.store
        let rewards = []

        a.foreach((key, value) => {
            if (value.level == n) {
                rewards.push([EEntityType_Common_Enum.EEntityTypeRune, value.code, 1])
            }
        })
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "AddRewards"
        cmd.extra = JSON.stringify({ rewards: JSON.stringify(rewards) });
        console.log("执行外挂", rewards, cmd);
        TestProxy.Ins.MakeTestOperRequest(cmd, []);

    },



    'eightD': function (params: any[]) {
        let n = Number(params[0]);

        GMModule.Ins.send("test","MakeTestOper",{"cmd":"eightDiagramSetInfo","extra":JSON.stringify({"chapterCode":2,"code":n})})

    },
  

    "allNStartHero": function (params: any[]) {
        let n = Number(params[0])
        let allHeros = HeroLO.store;
        let rewards = []
        for (let i = 0; i < allHeros.length; i++) {
            let d = allHeros.getValueByIndex(i);
            if (!d.isVoidHero && d.initStar == n)
                rewards.push([EEntityType_Common_Enum.EEntityTypeHero, d.code, 1])
        }

        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "AddRewards"
        cmd.extra = JSON.stringify({ rewards: JSON.stringify(rewards) });
        console.log("执行外挂", rewards, cmd);
        TestProxy.Ins.MakeTestOperRequest(cmd, []);
    },
    "addKind": function (params: any[]) {
        let n = Number(params[0])
        let allHeros = HeroLO.store;
        let rewards = []
        for (let i = 0; i < allHeros.length; i++) {
            let d = allHeros.getValueByIndex(i);
            if (d.initStar == n)
                rewards.push([EEntityType_Common_Enum.EEntityTypeHero, d.code, 1])
        }

        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "addHeroNew"
        cmd.extra = JSON.stringify({ code: 41000001, num: 1 });
        console.log("执行外挂", rewards, cmd);
        TestProxy.Ins.MakeTestOperRequest(cmd, [(s2c: MakeTestOperR_Test_S2C) => {
            let pos = HeroModule.Ins.firstEmptyPos;
            if (pos) {
                let c2s = new HeroPutOn_Hero_C2S();
                c2s.uuid = s2c.clientReward.heros.get(0).uuid;
                HeroProxy.Ins.HeroPutOnRequest(c2s, [])
            }
        }]);
    },
    "allNStartArtifact": function (params: any[]) {
        let n = Number(params[0])
        let allHeros = HeroArtifactLO.store;
        let rewards = []
        for (let i = 0; i < allHeros.length; i++) {
            let d = allHeros.getValueByIndex(i);
            if (d.color == n)
                rewards.push([EEntityType_Common_Enum.EEntityTypeHeroArtifact, d.code, 1])
        }

        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "AddRewards"
        cmd.extra = JSON.stringify({ rewards: JSON.stringify(rewards) });
        console.log("执行外挂", rewards, cmd);
        TestProxy.Ins.MakeTestOperRequest(cmd, []);
    },

    "ClearHeroBag": function (params: any[]) {
        TestProxy.Ins.ClearHeroBagRequest([])
    },
    "testoffline": function (params: any[]) {
        SocketMgr.Ins.testClose();
    },
    "storyTest": function (params: any[]) {
        let id = params[0];
        StoryMgr.Ins.playStory(id);
    },
    "addFriend": function (params: any[]) {
        let id = params[0];
        FriendProxy.Ins.AddFriendRequest({ friendId: id }, [{ friendId: id }])
    },
    "addAttr": function (params: any[]) {
        let pos = +params[0];
        if (pos) {
            let attrs = new Dictionary<number, number>();
            if (params[1]) {
                let addAttrs: number[][] = JSON.parse(params[1]);
                addAttrs.forEach((attr: number[]) => {
                    attrs.add(attr[0], attr[1]);
                });
            }
            let cmd = new AddAttr_Test_C2S();
            cmd.pos = pos;
            cmd.attrs = attrs;
            TestProxy.Ins.AddAttrRequest(cmd, []);
        }
    },
    "setSpeed": function (params: any[]) {
        let speed: number = +params[0];
        cc.kSpeed(speed);
    },
    "setHangupSpeed": function (params: any[]) {
        let speed: number = +params[0];
        let runtime = BattleModule.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeHangUpSystem);
        //@ts-ignore
        if (runtime && runtime._view && runtime._view.battle_main) {
            //@ts-ignore
            runtime._view.battle_main.setLocalSpeedMul(speed);
        }
    },
    "autoTorch": function (params: any[]) {
        HangUpModule.Ins.autoTorch()
    },
    "showProfiler": function (params: any[]) {
        if (UIMgr.Ins.isOpen(ProfilerView)) {
            UIMgr.Ins.close(ProfilerView)
        } else {
            UIMgr.Ins.open(ProfilerView, UILayerType.GM)
        }
    },
    'addAllMagical': function (params: any[]) {
        let num = +params[0] || 1;
        let rewards: number[][] = [];
        MagicalLO.store.foreach((code, cfg) => {
            rewards.push([EEntityType_Common_Enum.EEntityTypeMagical, code, num])
        })
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "AddRewards"
        cmd.extra = JSON.stringify({ rewards: JSON.stringify(rewards) });
        console.log("执行外挂", rewards, cmd);
        TestProxy.Ins.MakeTestOperRequest(cmd, []);
    },
    'openActivityView': function (params: any[]) {
        let num = +params[0] || 0;
        if (num) {
            ActivityModule.Ins.openViewByCode(num)
        } else {
            PopMgr.Ins.show(i18n`请输入活动code`)
        }
    },
    'skipBattle': function (params: any[]) {
        CommonModule.Ins.isSkipBattleBtn = true;
    },
    'enrollGuildPlayer': function (params: any[]) {
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "enrollGuildPlayer"
        TestProxy.Ins.MakeTestOperRequest(cmd, []);
    },
    'forceEnrollGuild': function (params: any[]) {
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "forceEnrollGuild"
        TestProxy.Ins.MakeTestOperRequest(cmd, []);
    },
    'modifyOffsetTime': function (params: any[]) {
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "modifyOffsetTime"
        TestProxy.Ins.MakeTestOperRequest(cmd, []);
    },
    'switchLanguage': function (params: any[]) {
        UIMgr.Ins.open(GMSwitchLangView, UILayerType.GM);
    },
    'addQualifyingChallengeTimes': function (params: any[]) {
        let num = +params[0] || 1;
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "addQualifyingBattleTimes"
        cmd.extra = JSON.stringify({ times: num });
        console.log("执行外挂：添加排位赛挑战次数", num, cmd);
        TestProxy.Ins.MakeTestOperRequest(cmd, [(s2c: MakeTestOperR_Test_S2C) => {
            QualifyingProxy.Ins.GetClientInfoRequest([]);
        }]);
    },
    'setQualifyingLevel': function (params: any[]) {
        let level = +params[0] || 1;
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "changeQualifyingLevel"
        cmd.extra = JSON.stringify({ level: level });
        console.log("执行外挂：设置排位赛等级", level, cmd);
        TestProxy.Ins.MakeTestOperRequest(cmd, [(s2c: MakeTestOperR_Test_S2C) => {
            QualifyingProxy.Ins.GetClientInfoRequest([]);
        }]);
    },
    'showQualifyingEntrance': function (params: any[]) {
        QualifyingModule.Ins.tempShowEntrance = true;
    },
    'sensitiveCheck': function (params: any[]) {
        if (SDKMgr.Ins.getPerformConfig(PerformType.ChatDetect, false)) {
            ChatModule.Ins.sensitiveCheck(params[0], (err: Error, context: string, args?: []) => {
                console.log(err)
                console.log(context)
            });
        } else {
            PopMgr.Ins.show("未开启敏感词检测")
        }
    },
    // 一键跨天，将服务器时间设置为当天23:59:55秒
    'serverCrossDay': function (params: any[]) {
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "serverCrossDay";

        TestProxy.Ins.MakeTestOperRequest(cmd, [(s2c: MakeTestOperR_Test_S2C) => {
            if (s2c.retExtra.length != 0) {
                if (s2c.retExtra != "fail") {
                    let newDt = parseInt(s2c.retExtra);
                    GameMgr.Ins.updateTimeDValue(newDt || 0);
                }
            }
        }]);
    },
    // 设置服务器时间偏移
    'setTimeOffset': function (params: any[]) {
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "setTimeOffset";
        cmd.extra = params[0];
        TestProxy.Ins.MakeTestOperRequest(cmd, [(s2c: MakeTestOperR_Test_S2C) => {
            if (s2c.retExtra.length != 0) {
                if (s2c.retExtra != "fail") {
                    let newDt = parseInt(s2c.retExtra);
                    GameMgr.Ins.updateTimeDValue(newDt || 0);
                }
            }
        }]);
    },
    'customTransformHero': function (params: any[]) {
        let pos = +params[0] || 1;
        let heroUuid = HeroModule.Ins.uuidListOnPos[pos - 1];
        if (heroUuid) {
            let transformStar = +params[1] || 1;
            let transformLevel = transformStar * 6;
            let cmd = new MakeTestOper_Test_C2S();
            cmd.cmd = "setHeroTransform";
            cmd.extra = JSON.stringify({ uuid: heroUuid, level: transformLevel });
            TestProxy.Ins.MakeTestOperRequest(cmd, []);
        } else {
            PopMgr.Ins.show('不存在对应位置英雄');
        }
    },
    'guildFortressNextState': function (params: any[]) {
        // 堡垒战设置10秒后进入下个活动阶段
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "guildFortressNextState";
        TestProxy.Ins.MakeTestOperRequest(cmd, [(s2c: MakeTestOperR_Test_S2C) => {
            GuildFortressProxy.Ins.GetRoundTimeRequest();
        }]);
    },
    'guildFortressSetGuildNum': function (params: any[]) {
        // 堡垒战设置每个战场所需报名公会数
        let guildNum = +params[0] || 1;
        if (guildNum > 0) {
            let isMonth = params[1] != '0';
            let cmd = new MakeTestOper_Test_C2S();
            cmd.cmd = "guildFortressSetGuildNum";
            cmd.extra = JSON.stringify({ isMonth: isMonth, guildNum: guildNum });
            TestProxy.Ins.MakeTestOperRequest(cmd, []);
        } else {
            PopMgr.Ins.show('不能设置为小于1的数');
        }
    },
    'forceOpenGuildFortressMainView': function (params: any[]) {
        // 强行打开堡垒战入口界面
        UIMgr.Ins.open(GuildFortressMainView, UILayerType.View);
    },
    'setGuildFortressTouch': function (params: any[]) {
        // 设置堡垒战缩放灵敏度
        let touch = +params[0] || 1000;
        GuildFortressModule.Ins.GuildFortressTouch = touch;
    },
    'guildFortressSetAllGridHp': function (params: any[]) {
        // 设置堡垒战所有建筑血量为1
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "guildFortressSetAllGridHp";
        TestProxy.Ins.MakeTestOperRequest(cmd, [(s2c: MakeTestOperR_Test_S2C) => {
            GuildFortressProxy.Ins.GetWarFieldsInfoRequest();
        }]);
    },
    'setProfPagodaInfo': function (params: any[]) {
        // 设置职业塔当前层以及体力
        let towerId = +params[0];
        let moduleId = MODULE_Common_Enum['ProfPagodaTeam' + towerId];
        if (moduleId) {
            let towerFloor = params[1] ? +params[1] : undefined;
            let towerPower = params[2] ? +params[2] : undefined;
            if (towerFloor || towerPower) {
                let cmd = new MakeTestOper_Test_C2S();
                cmd.cmd = "setProfPagodaInfo";
                cmd.extra = JSON.stringify({ moduleId: moduleId, num: towerFloor, count: towerPower });
                TestProxy.Ins.MakeTestOperRequest(cmd, []);
            }
        } else {
            PopMgr.Ins.show('找不到对应塔ID');
        }
    },
    // 添加全部道具
    'addAllItem': function (params: any[]) {
        let num = 99999;
        let rewards: number[][] = [];
        ItemLO.store.foreach((code, cfg) => {
            rewards.push([EEntityType_Common_Enum.EEntityTypeItem, code, num])
        })
        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "AddRewards"
        cmd.extra = JSON.stringify({ rewards: JSON.stringify(rewards) });
        console.log("执行外挂", rewards, cmd);
        TestProxy.Ins.MakeTestOperRequest(cmd, []);
    },

}