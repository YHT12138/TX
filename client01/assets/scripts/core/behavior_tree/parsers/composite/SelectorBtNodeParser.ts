import { CompositeBtNodeParser } from "../base/CompositeBtNodeParser";
import { SequenceBtNodeVo } from "../../data/composite/SequenceBtNodeVo";
import { BtParserStatusType } from "../../types/BtParserStatusType";
import { SkillVo } from "../../BehaviorGloableDef";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { SelectBtNodeVo } from "../../data/composite/SelectorBtNodeVo";

@RefClass
export class SelectorBtNodeParser extends CompositeBtNodeParser<SelectBtNodeVo> {
	/**
	 * 当前下标
	 * @type {number}
	 * @memberof SequenceBtNodeParser
	 */
	_curIndex: number = 0;

	public init(data: SequenceBtNodeVo, skillVo: SkillVo): void {
		super.init(data, skillVo);
		this._curIndex = 0;
	}

	public play() {
		// if (this._status == BtParserStatusType.Inactive) {
		// 	for (let index = 0, len = this._children.length; index < len; index++) {
		// 		let parser = this._children[index);
		// 		parser.blackboard = this.blackboard;
		// 		parser.play();
		// 	}
		// }
		this._status = BtParserStatusType.Active;
	}

	public pause() {
		if (this._status == BtParserStatusType.Active) {
			for (let index = 0, len = this._children.length; index < len; index++) {
				let parser = this._children[index];
				parser.stop();
			}
		}
		this._status = BtParserStatusType.Inactive;
	}

	public onUpdate(deltaTime: number) {
		if (this._status == BtParserStatusType.Active) {
			while (this._curIndex < this._children.length) {
				let parser = this._children[this._curIndex];
				if (parser.status == BtParserStatusType.Inactive) {
					parser.blackboard = this.blackboard;
					parser.play();
				}
				parser.onUpdate(deltaTime);
				if (parser.isComplete && parser.isSuccess) {
					this._status = BtParserStatusType.Complete;
					this._isSuccess = true;
					this.onDestory();
					return;
				}
				this._curIndex++;
			}
			this._curIndex = 0;
		}
	}
}
