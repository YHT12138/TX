
import { UIMgr } from '../../core/manager/UIMgr';
import { List } from '../../extension/basecore/List';
import { EEntityType_Common_Enum } from '../../proxy/proto/CommonProto';
import { BattleTest_Test_C2S, SBattleEntity_Test_S2C, MakeTestOper_Test_C2S } from '../../proxy/proto/TestProto';
import { TestProxy } from '../../proxy/proxy/TestProxy';
import { GMModule } from './GMModule';
const { ccclass, property } = cc._decorator;

@ccclass
export class GMBattle extends cc.Component {

    @property(cc.EditBox)
    editBox_team1: cc.EditBox = undefined;

    @property(cc.EditBox)
    editBox_team2: cc.EditBox = undefined;

    @property(cc.EditBox)
    editBox_playerID1: cc.EditBox = undefined;

    @property(cc.EditBox)
    editBox_playerID2: cc.EditBox = undefined;


    start() {
        // [3]

        let vo = GMModule.Ins.moduleVo;
        vo.s1 != "" && (this.editBox_team1.string = vo.s1);
        vo.s2 != "" && (this.editBox_team2.string = vo.s2);
        vo.s3 != "" && (this.editBox_playerID1.string = vo.s3);
        vo.s4 != "" && (this.editBox_playerID2.string = vo.s4);

    }

    onTestBattle() {
        let team1Str = this.editBox_team1.string;
        let team2Str = this.editBox_team2.string;


        let battle = new BattleTest_Test_C2S();
        battle.attacks = new List<SBattleEntity_Test_S2C>();
        battle.defence = new List<SBattleEntity_Test_S2C>();

        if(team1Str != ""){
            let codes1 = team1Str.split(',');
            for (let i = 0; i < codes1.length; i++) {
                let p1 = new SBattleEntity_Test_S2C();
                p1.code = Number(codes1[i]);
    
                // if(MagicalLO.get(p1.code)){
                //     p1.entityType = EEntityType_Common_Enum.EEntityTypeMagical;
                // }
                battle.attacks.push(p1);
            }
        }
        if(team2Str != ""){
            let codes2 = team2Str.split(',');
            for (let i = 0; i < codes2.length; i++) {
                let p2 = new SBattleEntity_Test_S2C();
                p2.code = Number(codes2[i]);
                // if(MagicalLO.get(p2.code)){
                    // p2.entityType = EEntityType_Common_Enum.EEntityTypeMagical;
                // }
                battle.defence.push(p2);
            }
        }

        GMModule.Ins.moduleVo.s1 = team1Str
        GMModule.Ins.moduleVo.s2 = team2Str
        GMModule.Ins.saveCacheData()

        TestProxy.Ins.BattleTestRequest(battle, [this.battleCallback.bind(this)])

        UIMgr.Ins.close("GMView");
    }


    onTestScene(){
        cc.director.loadScene("battle_test");
    }

    onTestBattleByPlayerID() {
        let pid1 = Number(this.editBox_playerID1.string);
        let pid2 = Number(this.editBox_playerID2.string);

        GMModule.Ins.moduleVo.s3 = this.editBox_playerID1.string
        GMModule.Ins.moduleVo.s4 = this.editBox_playerID2.string
        GMModule.Ins.saveCacheData()

        let cmd = new MakeTestOper_Test_C2S();
        cmd.cmd = "testPlayerBattle"
        cmd.extra = JSON.stringify([pid1, pid2])

        TestProxy.Ins.MakeTestOperRequest(cmd, []);
        UIMgr.Ins.close("GMView");
    }

    battleCallback() {
        console.log("调用成功");
    }


    // update (deltaTime: number) {
    //     // [4]
    // }
}