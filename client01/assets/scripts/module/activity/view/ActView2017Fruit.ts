import { GameSprite } from "../../../extension/game/GameSprite";

const {ccclass, property} = cc._decorator;

@ccclass
export default class ActView2017Fruit extends cc.Component {

    id = 0;
    hasFun = false;
    hasContact = false;

    setData(data) {
        this.id = data.id;
        this.node.getComponent(GameSprite).source = data.source;
        this.node.width = this.node.height = data.size;
        this.hasFun = data.hasFun;
        this.hasContact = data.hasContact;
    }
    
    onBeginContact(contact, self, other) {
        if (self.node && other.node) {
            let s = self.node.getComponent('ActView2017Fruit');
            let o = other.node.getComponent('ActView2017Fruit');
            if (s && (o?.hasContact || other.node.name == 'Ground1')) {
                this.hasContact = true; // 与水果发生碰撞
            }
            if (!this.hasContact) return;

            if (s && o && s.id == o.id && s.hasFun == false && o.hasFun == false) {
                s.hasFun = true;
                o.hasFun = true;
                self.node.emit('sameContact', {self, other});
            }
        }
    }

    isTouchRenLine(targetY) {
        if (this.hasContact == true && this.node.y + this.node.height / 2 > targetY) {
            this.node.emit('touchRedLine');
        }
    }

    // 3 秒后判断是否压红线
    checkRedLine(targetY: number) {
        this.scheduleOnce(() => {
            this.isTouchRenLine(targetY);
        }, 3);
    }

    stopCheckRedLine() {
        this.unschedule(this.isTouchRenLine);
    }
}