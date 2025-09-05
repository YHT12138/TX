import { View } from "../../../extension/view/compoment/View";
import { ChessMinGameView } from "../../chessMinGame/views/ChessMinGameView";
import { MasterTrapMainView } from "../../MasterTrap/MasterTrapMainView";
import { MiniJumpLevelView } from "../../MiniJumpGame/MiniJumpLevelView";
import { MiniSnakeGameView } from "../../MiniSnakeGame/MiniSnakeGameView";
import { TowerGameMiniView } from "../../MiniTowerGame/TowerGameMiniView";
import { WatermelonMinGameView } from "../../watermelonMinGame/views/WatermelonMinGameView";

export const FakeGameConfig: { [gameKey: string]: new () => View } = {
    'watermelon': WatermelonMinGameView,  //西瓜
    'chess': ChessMinGameView,  //三消
    'towerGame': TowerGameMiniView, //爬塔
    'jumpGame': MiniJumpLevelView,  //跳一跳
    'snakeGame': MiniSnakeGameView, //贪吃蛇

    'masterTrap': MasterTrapMainView, //塔防


}
