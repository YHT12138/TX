import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { Joystick } from "./Joystick";
import { SnakeHead } from "./SnakeHead";
import { BatterComp } from "./BatterComp";
import { List } from "../../../../extension/basecore/List";
import { BatterBulletComp } from "./BatterBulletComp";
import { MathUtils } from "../../../../core/utils/MathUtils";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { ListView } from "../../../../component/ui/list/ListView";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { SnakeResType } from "./SnakeResConfig";


const { ccclass, property } = cc._decorator;

@ccclass
export class SnakeMain extends cc.Component {

    @property(Joystick)
    ndJoystick: Joystick = null;

    @property(cc.Node)
    mapBg: cc.Node = null;

    @property(cc.Node)
    goSurvive: cc.Node = null;

    @property(cc.Node)
    snake: cc.Node = null;

    @property(cc.Node)
    foodLayer: cc.Node = null;

    @property(cc.Prefab)
    foodPrefab: cc.Prefab = null;

    @property(cc.Node)
    batterLayer: cc.Node = null;

    @property(cc.Prefab)
    batterPrefab: cc.Prefab = null;

    @property(cc.Node)
    bulletLayer: cc.Node = null;

    @property(cc.Prefab)
    bulletPrefab: cc.Prefab = null;

    @property(cc.Node)
    obstacleLayer: cc.Node = null

    @property(cc.Prefab)
    obstaclePrefab: cc.Prefab = null


    @property(cc.Label)
    labSize: cc.Label = null;

    @property(cc.Label)
    lab_name: cc.Label = null;


    @property(GameButton)
    reStartBtn: GameButton = null;

    private _bMove: boolean;
    private _iSnake: number;
    private _iSize: number;
    //障碍物
    private _obstacleNodePool: List<cc.Node> = new List<cc.Node>()
    private _obstacleMaxNum: number = 8


    //食物
    private _foodNodePool: List<cc.Node> = new List<cc.Node>()
    private _foodMaxNum: number = 10

    //炮台
    private _batterArr: BatterComp[] = []
    private _batterNodePool: List<cc.Node> = new List<cc.Node>()
    private _batterMax: number = 3
    //炮台发射间隔
    private _batterTimeArr: number[] = []

    //子弹
    private _bulletPool: List<cc.Node> = new List<cc.Node>()
    private _eatRange: number = 45
    private _damageRangeObstac: number = 50
    private _damageRangeBullet: number = 40

    private _bulletSpeed: number = 400


    private _end_fun: Function = undefined
    private _snakeConfig: number[] = []
    public gametimes: number = 0

    //无敌时间
    private invincibleTime: number = 3
    private invincibleTimePassTime: number = 0

    private snakeResConfig: SnakeResType

    //  初始化数据
    public initGameInfo(endFun: Function, config: any, resConfig: SnakeResType) {
        this.snakeResConfig = resConfig
        this._end_fun = endFun
        let useConfig = config[2][0]

        //食物配置
        let foodArr = useConfig[0];
        this._foodMaxNum = MathUtils.getRandomInt(foodArr[0], foodArr[1])

        //障碍物配置
        let obstacleArr = useConfig[1]
        this._obstacleMaxNum = MathUtils.getRandomInt(obstacleArr[0], obstacleArr[1])

        //炮台配置
        let batterArr = useConfig[2]
        this._batterMax = MathUtils.getRandomInt(batterArr[0], batterArr[1])
        this._batterTimeArr = useConfig[3]

        this._snakeConfig = useConfig[4]
        this._bulletSpeed = useConfig[5] ?? 400

        this.mapBg.getComponent(GameSprite).source = resConfig.mapBg
        this.snake.getComponent(GameSprite).source = resConfig.snakeHeadIcon

    }

    onLoad() {
        this.initParas();
        this.showSize()
    }

    update(dt) {
        if (this._bMove) {
            //越界检查

            let snakePos = this.snake.position;
            snakePos = this.snake.parent.convertToWorldSpaceAR(snakePos)

            let mapPos = this.mapBg.convertToNodeSpaceAR(snakePos)
            if (mapPos.x > this.mapBg.width / 2 - this._iSnake
                || mapPos.x < -this.mapBg.width / 2 + this._iSnake
                || mapPos.y > this.mapBg.height / 2 - this._iSnake
                || mapPos.y < -this.mapBg.height / 2 + this._iSnake) {
                this.gameEnd()
                this._bMove = false
                return
            }


            snakePos = this.foodLayer.convertToNodeSpaceAR(snakePos);

            if (this.invincibleTimePassTime >= this.invincibleTime) {
                //障碍物检查
                let obstacChildren = this.obstacleLayer.children;
                for (let i = obstacChildren.length - 1; i >= 0; i--) {
                    let one = obstacChildren[i];
                    let pos = one.position
                    let dex = Math.abs(pos.x - snakePos.x)
                    let dey = Math.abs(pos.y - snakePos.y)
                    if (dex <= this._damageRangeObstac && dey <= this._damageRangeObstac) {
                        this.gameEnd()
                        return
                    }
                }



                //子弹检查
                let bulletChildren = this.bulletLayer.children;
                for (let i = bulletChildren.length - 1; i >= 0; i--) {
                    let one = bulletChildren[i];
                    let bulletPos = one.position
                    let dex = Math.abs(bulletPos.x - snakePos.x)
                    let dey = Math.abs(bulletPos.y - snakePos.y)
                    if (dex <= this._damageRangeBullet && dey <= this._damageRangeBullet) {
                        one.stopAllActions()
                        this.gameEnd()
                        return
                    }
                }

            }
            else if (this.snake.getComponent(SnakeHead).dir) {
                this.invincibleTimePassTime += dt

            }

            //食物检查
            let foodChildren = this.foodLayer.children
            for (let i = foodChildren.length - 1; i >= 0; i--) {
                let oneFood = foodChildren[i];
                let foodPos = oneFood.position
                let dex = Math.abs(foodPos.x - snakePos.x)
                let dey = Math.abs(foodPos.y - snakePos.y)
                if (dex <= this._eatRange && dey <= this._eatRange) {
                    this.recoverFood(oneFood)
                    this.AEatFood(1);
                    this.snake.getComponent(SnakeHead).getNewBody(this._iSize);
                }
            }

        }
    }

    private gameEnd() {
        this._bMove = false;
        this.snake.getComponent(SnakeHead).dir = null;
        this.ndJoystick.canMove = false;
        this.goSurvive.active = true;
        this._batterArr.forEach((va) => {
            va.clearBatter()
        })
        if (this._end_fun) {
            this._end_fun(this._iSize)
        }

    }

    private AEatFood(iFood: number) {
        this._iSize += iFood;
        this.showSize();
        this.addFoodFun()
    }



    private initParas() {

        this._iSnake = this.snake.width / 2;
        this._bMove = false;
        this._iSize = 0

    }



    private onGameStart() {
        // if (this.gametimes <= 0) {
        //     PopMgr.Ins.show('次数不足')
        //     return
        // }
        this.invincibleTimePassTime = 0
        this.goSurvive.active = false;
        this.ndJoystick.canMove = true;
        this.mapBg.setPosition(cc.v2(0, 0));
        this.snake.getComponent(SnakeHead).init(this._snakeConfig, this.mapBg, this.snakeResConfig);
        this._bMove = true;
        this._iSize = 0
        this.showSize();
        this.clearBulletLayer()
        this.clearBatterLayer()
        this.clearFoodLayer()
        this.clearObstacLayer()


        this.initFoodNode();
        this.initBatterNode()
        this.initObstacNode()

        this._batterArr.forEach((va) => {
            va.initBatter(this.snake, this.addBulletFun.bind(this), this._batterTimeArr)
        })
    }



    private showSize() {
        this.labSize.string = this._iSize.toString();
        this.lab_name.string = '当前分数'
    }

    private _touchStart(e) {
        let local = e.getLocation();
        local = this.node.convertToNodeSpaceAR(local)
        this.ndJoystick.node.position = local
        this.ndJoystick.onTouchStart(e)
    }

    private _touchMove(e) {
        this.ndJoystick.onTouchMove(e)

    }

    private _touchEnd() {


        this.ndJoystick.node.x = 0
        this.ndJoystick.node.y = -409

        this.ndJoystick.onTouchEnd(null)

    }

    protected onEnable(): void {
        this.reStartBtn.addListener(BtnEventType.OnTouchEnd, this.onGameStart, this)
        this.goSurvive.active = true
        this.node.on(cc.Node.EventType.TOUCH_START, this._touchStart, this)
        this.node.on(cc.Node.EventType.TOUCH_MOVE, this._touchMove, this)

        this.node.on(cc.Node.EventType.TOUCH_END, this._touchEnd, this)
        this.node.on(cc.Node.EventType.TOUCH_CANCEL, this._touchEnd, this)

    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_START, this._touchStart, this)
        this.node.off(cc.Node.EventType.TOUCH_MOVE, this._touchMove, this)

        this.node.off(cc.Node.EventType.TOUCH_END, this._touchEnd, this)
        this.node.off(cc.Node.EventType.TOUCH_CANCEL, this._touchEnd, this)

        this.reStartBtn.removeListener(BtnEventType.OnTouchEnd, this.onGameStart, this)
        this.mapBg.stopAllActions()
        this.clearBulletLayer()
        this.clearBatterLayer()
        this.clearFoodLayer()
        this.clearObstacLayer()

        this._bMove = false
        this._end_fun = undefined
    }

    protected onDestroy(): void {
        for (let i = this._bulletPool.length - 1; i >= 0; i--) {
            let one = this._bulletPool.get(i);
            one.destroy()
        }
        this._bulletPool.clear();


        for (let i = this._batterNodePool.length - 1; i >= 0; i--) {
            let one = this._batterNodePool.get(i);
            one.destroy()
        }
        this._batterNodePool.clear();



    }


    ////////////////////////////////////////////////子弹////////////////////////////////////////////////

    private clearBulletLayer() {
        let children = this.bulletLayer.children;
        for (let i = children.length - 1; i >= 0; i--) {
            let one = children[i];
            this.recoverBullet(one)
        }
    }

    private recoverBullet(node: cc.Node) {
        let comp = node.getComponent(BatterBulletComp)
        if (comp) {
            comp.stopTween()
        }
        node.stopAllActions()
        node.active = false;
        node.removeFromParent();
        this._bulletPool.push(node)
    }

    private getBullet(): cc.Node {
        return this._bulletPool.pop() ?? cc.instantiate(this.bulletPrefab)
    }

    private addBulletFun(oriPos: cc.Vec3) {
        if (oriPos) {
            oriPos = this.bulletLayer.convertToNodeSpaceAR(oriPos);
            let bullet = this.getBullet()
            bullet.parent = this.bulletLayer;
            bullet.x = oriPos.x
            bullet.y = oriPos.y
            bullet.active = true
            let targetPos = this.snake.position
            targetPos = this.snake.parent.convertToWorldSpaceAR(targetPos);
            targetPos = this.bulletLayer.convertToNodeSpaceAR(targetPos);
            //拉远移动范围
            let nor = targetPos.sub(oriPos).normalize()
            targetPos = targetPos.add(nor.mul(150))

            let bulletComp = bullet.getComponent(BatterBulletComp)
            if (!bulletComp) {
                bulletComp = bullet.addComponent(BatterBulletComp)
            }
            bulletComp.stopTween()

            let distance = Math.sqrt((oriPos.x - targetPos.x) * (oriPos.x - targetPos.x) + ((oriPos.y - targetPos.y) * (oriPos.y - targetPos.y)))
            let time = distance / this._bulletSpeed
            bulletComp._myTween = cc.tween(bullet)
                .to(time, { position: targetPos })
                .call(() => {
                    this.recoverBullet(bullet)
                })
                .start()
        }
    }

    ////////////////////////////////////////////////炮台////////////////////////////////////////////////


    private clearBatterLayer() {
        let children = this.batterLayer.children
        for (let i = children.length - 1; i >= 0; i--) {
            let one = children[i];
            this.recoverBatterNode(one)
        }
    }


    private initBatterNode() {
        let max = this._batterMax
        for (let i = 0; i < max; i++) {
            this.addBatterFun()
        }

    }

    private getBatterNode(): cc.Node {
        return this._batterNodePool.pop() ?? cc.instantiate(this.batterPrefab)
    }

    private recoverBatterNode(node: cc.Node) {
        let comp = node.getComponent(BatterComp)
        if (comp) {
            comp.clearBatter()
        }
        node.active = false;
        node.removeFromParent()
        this._batterNodePool.push(node)
    }

    //添加炮台
    private addBatterFun() {
        let node = this.getBatterNode();
        let comp = node.getComponent(BatterComp)
        if (comp) {
            comp.clearBatter()
            this._batterArr.push(comp)
            comp.setIcon(this.snakeResConfig)
        }
        node.parent = this.batterLayer
        node.active = true
        //位置随机
        node.position = this.getMapRandomPos()
    }


    ////////////////////////////////////////////////食物////////////////////////////////////////////////

    private getFoodNode(): cc.Node {
        return this._foodNodePool.pop() ?? cc.instantiate(this.foodPrefab)
    }

    private recoverFood(node: cc.Node) {
        node.active = false;
        node.removeFromParent();
        this._foodNodePool.push(node)
    }

    private addFoodFun() {
        let node = this.getFoodNode()

        let comp = node.getComponent(GameSprite)
        if (comp) {
            let max = this.snakeResConfig.foodIconArr.length;
            let random = MathUtils.getRandomInt(1, max)
            comp.source = this.snakeResConfig.foodIconArr[random - 1]
        }
        node.parent = this.foodLayer
        node.active = true;
        node.position = this.getMapRandomPos()
    }


    private clearFoodLayer() {
        let children = this.foodLayer.children
        for (let i = children.length - 1; i >= 0; i--) {
            let one = children[i];
            this.recoverFood(one)
        }
    }

    private initFoodNode() {
        let max = this._foodMaxNum;
        for (let i = 0; i < max; i++) {
            this.addFoodFun()
        }
    }


    ////////////////////////////////////////////////障碍物////////////////////////////////////////////////
    private getObstacNode(): cc.Node {
        return this._obstacleNodePool.pop() ?? cc.instantiate(this.obstaclePrefab)
    }
    private recoverObstac(node: cc.Node) {
        node.active = false;
        node.removeFromParent();
        this._obstacleNodePool.push(node)
    }

    private addObstacFun() {
        let node = this.getObstacNode()
        node.parent = this.obstacleLayer
        node.active = true;
        node.position = this.getMapRandomPos()

        let comp = node.getComponent(GameSprite)
        if (comp) {
            let max = this.snakeResConfig.obstacleIconArr.length;
            let random = MathUtils.getRandomInt(0, max - 1)
            comp.source = this.snakeResConfig.obstacleIconArr[random]
        }
    }

    private clearObstacLayer() {
        let children = this.obstacleLayer.children
        for (let i = children.length - 1; i >= 0; i--) {
            let one = children[i];
            this.recoverObstac(one)
        }
    }



    private initObstacNode() {
        let max = this._obstacleMaxNum;
        for (let i = 0; i < max; i++) {
            this.addObstacFun()
        }
    }


    //随机一个位置
    private getMapRandomPos(): cc.Vec3 {
        let width = this.mapBg.width
        let height = this.mapBg.height
        let x = MathUtils.getRandomInt(-width / 2 + 30, width / 2 - 30)
        let y = MathUtils.getRandomInt(-height / 2 + 30, height / 2 - 30)
        return cc.v3(x, y)
    }
}
