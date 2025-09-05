import { PlayerModule } from "../player/PlayerModule";
export class StoryUtils {
    public static getPID(pid: string): number{
        if(pid == "0"){
            return PlayerModule.Ins.playerInfo.playerId;
        }else{
            return Number(pid);
        }
    }
}