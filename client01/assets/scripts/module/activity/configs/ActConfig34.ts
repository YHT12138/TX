import { ConstLO } from "../../../config/ConstLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { PlayerModule } from "../../player/PlayerModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView34 } from "../view/ActView34";

@RegisterActConfig(EActivityType_Activity_Enum.ActivityPreview)
export class ActConfig34 implements ActivityConfigInterface {
    code = EActivityType_Activity_Enum.ActivityPreview
    view = ActView34

    moduleInfo = {
        isOpen: (code: EActivityType_Activity_Enum) => {

            return this.updateActPreBtn()
        },
    }
    /**更新活动预告按钮 */
    updateActPreBtn(): boolean {
        let curTime = TimerManager.Ins.getServerTime()
        let a = ConstLO.get("ActivityTrailer").constValue
        let constInfo = JSON.parse(a)
        //创角几天不开
        {
            let baseLimitDay = constInfo[3]
            let creatDt = PlayerModule.Ins.playerInfo.createDt
            let date = new Date(creatDt * 1000)
            date.setHours(0, 0, 0)
            let startDt = Math.floor(date.getTime() / 1000)
            let hasCreatDay = Math.floor((curTime - startDt) / (60 * 60 * 24))
            if (hasCreatDay < baseLimitDay) {
                return false
            }



            let originTime = constInfo[0]
            let countDay = constInfo[1]
            let needTime = constInfo[2]
            //初始时间戳，手动计算距离开始过去几天
            let passDay = Math.floor((curTime - originTime) / (60 * 60 * 24))
            //大于2就不显示
            let intRemainder = passDay % countDay
            if (hasCreatDay < 7) {
                if (4 < hasCreatDay) {
                    return true
                }
                return false
            }


            if (intRemainder >= needTime) {
                return false
            }
            else {
                return true
            }


        }

    }




    // /**更新活动预告按钮 */
    // updateActPreBtn() {
    // 	if (this.btn_canyon.node.active) {
    // 		this._btn_actPre.node.active = false
    // 		return
    // 	}
    // 	let curTime = TimerManager.Ins.getServerTime()
    // 	let a = ConstLO.get("ActivityTrailer").constValue
    // 	let constInfo = JSON.parse(a)
    // 	//创角几天不开
    // 	{
    // 		let baseLimitDay = constInfo[3]
    // 		let creatDt = PlayerModule.Ins.playerInfo.createDt
    // 		let date = new Date(creatDt * 1000)
    // 		date.setHours(0, 0, 0)
    // 		let startDt = Math.floor(date.getTime() / 1000)
    // 		let hasCreatDay = Math.ceil((curTime - startDt) / (60 * 60 * 24))
    // 		if (hasCreatDay < baseLimitDay) {
    // 			this._btn_actPre.node.active = false
    // 			return
    // 		}
    // 	}
    // 	{
    // 		let originTime = constInfo[0]
    // 		let countDay = constInfo[1]
    // 		let needTime = constInfo[2]
    // 		let countLength = constInfo[4].length
    // 		let descArr = constInfo[5]

    // 		//初始时间戳，手动计算距离开始过去几天
    // 		let passDay = Math.floor((curTime - originTime) / (60 * 60 * 24))
    // 		//取整 012
    // 		let intCount = Math.floor(passDay / countDay)
    // 		let showIndex = intCount % countLength

    // 		//大于2就不显示
    // 		let intRemainder = passDay % countDay
    // 		if (intRemainder >= needTime) {
    // 			this._btn_actPre.node.active = false
    // 			this._actPreIndex = undefined	
    // 		}
    // 		else {
    // 			this._btn_actPre.node.active = true
    // 			this._actPreIndex = showIndex
    // 			this._btn_actPreLb.string = descArr[showIndex]
    // 			this._btn_actPre.node.getComponent(GameSprite).source
    // 		}
    // 	}
    // }


}