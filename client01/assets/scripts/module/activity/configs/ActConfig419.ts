import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { IResourseBarData } from "../../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ActivityModule } from "../ActivityModule";
import { ActivityConfigInterface } from "../base/ActivityConfigInterface";
import { RegisterActConfig } from "../RegisterActConfig";
import { ActView419 } from "../view/419/ActView419";

@RegisterActConfig(EActivityType_Activity_Enum.ConvertHero)
export class ActConfig419 implements ActivityConfigInterface {

	code = EActivityType_Activity_Enum.ConvertHero
	view = ActView419

	
    moduleInfo = {
        noticeFunc: (code: number) => {
            let info = ActivityModule.Ins.getInfo(code);
            if (!info) return false;

            let ret: boolean = false;

            let cost = info.config.t_const.cost
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0][0], cost[0][1]);
            if(loader.hasNum>0){
                ret = true
            }
            return ret
        }
    }

    setActentranceTopProp = () => {
        let info = ActivityModule.Ins.getInfo(this.code);
        if (info) {
            let dataaa: IResourseBarData = {
                data: [],
                gap: 35
            }

            let cost = info.config.t_const.cost
            let cd = [cost[0][0], cost[0][1], false]
            dataaa.data.push(cd)

            let spend = info.config.t_const.spend
            let cdd = [spend[0][0], spend[0][1], false]
            dataaa.data.push(cdd)
            return dataaa
        }
        return undefined
    };
}
