/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-24 19:42:40
 * @LastEditors: yf
 * @LastEditTime: 2022-04-13 16:58:12
 */
import { BlackEffect } from "../../extension/components/BlackEffect";
import { GrayEffect } from "../../extension/components/GrayEffect";
import { resource } from "../../extension/resources/ResourceManager";
import { ResPathUtils } from "./ResPathUtils";

/**
 * 工具类
 * @export
 * @class UIUtils
 */
export class UIUtils {
	public static setUISize(node: cc.Node, width: number | undefined, height: number | undefined) {
		if (width != undefined) {
			node.width = width;
		}
		if (height != undefined) {
			node.height = height;
		}
	}

	public static setWigdetHV(node: cc.Node, horizontalCenter: number | undefined, verticalCenter: number | undefined) {
		let widget = node.getComponent(cc.Widget);
		if (widget) {
			if (horizontalCenter != undefined) {
				widget.horizontalCenter = horizontalCenter;
			}
			if (verticalCenter != undefined) {
				widget.verticalCenter = verticalCenter;
			}
		}
	}

	/**
	 * 节点置灰工具方法
	 * @param node 节点
	 * @param isGray 是否置灰
	 */
	public static setGrey(node: cc.Node, isGray: boolean) {
		if (isGray) {
			let grayEffect = node.getComponent(GrayEffect) ?? node.addComponent(GrayEffect);
			grayEffect.enabled = isGray;
		} else {
			let grayEffect = node.getComponent(GrayEffect)
			grayEffect && (grayEffect.enabled = isGray);
		}
	}

	public static setOpacity(node: cc.Node, num: number) {
		node.opacity = num;
		// let OPC = node.getComponent(UIOpacity);
		// if (OPC) {
		// 	OPC.opacity = num;
		// }
	}

	public static setFont(fontName: string, lb: cc.Label | cc.RichText) {
		resource.ResourceManager.sInstance.load(ResPathUtils.getFontPath(`bmf/${fontName}`), cc.Font, (err: Error | null, fontRes: cc.Font | null) => {
			if (err) {
				console.log("加载拼字失败", err);
				return;
			}
			resource.ResourceManager.sInstance.cacheAsset(fontRes); // 暂时常驻吧，应该不占多少内存
			lb.font = fontRes;
		});
	}

	public static setCommonFont(fontName: string, lb: cc.Label | cc.RichText) {
		resource.ResourceManager.sInstance.load(`login/fonts/ttf/${fontName}`, cc.Font, (err: Error, asset: cc.Font) => {
			if (err) {
				console.log("加载拼字失败", err);
				return;
			}
			lb.font = asset;
		});
	}

	public static setScaleVec3(node: cc.Node, scale: cc.Vec3) {
		// console.log("设置属性", scale.x, scale.y, scale.z);
		node.setScale(cc.v3(scale.x, scale.y, scale.z));
	}

	/**
	 * @description: 闪烁效果
	 * @param {cc} node
	 * @param {number} duration 闪/烁间隔（单程) 单位秒
	 * @return {*}
	 */
	public static blink(node: cc.Node, duration: number) {
		return cc.tween<cc.Node>(node).to(duration, { opacity: 0 }).to(duration, { opacity: 255 }).union().repeatForever();
	}

	/**
	 * @description: 压黑效果, 仅支持贴图
	 * @param {cc} node
	 * @param {number} isBlack 是否压黑
	 * @return {*}
	 */
	public static setBlack(node: cc.Node, isBlack: boolean): void {
		if (isBlack) {
			let blackEffect = node.getComponent(BlackEffect) ?? node.addComponent(BlackEffect);
			blackEffect.enabled = isBlack;
		} else {
			//不是就没必要加了
			let blackEffect = node.getComponent(BlackEffect)
			blackEffect && (blackEffect.enabled = isBlack);
		}
	}

	/**
	 * @description: 摇晃
	 * @param {cc} node
	 * @param {number} duration 闪/烁间隔（单程) 单位：秒
	 * @param {number} rotation 摇晃的角度  单位：度
	 * @return {cc.Tween}
	 */
	public static shade(node: cc.Node, duration: number = 0.25, rotation: number = 10): cc.Tween {
		return cc.tween<cc.Node>(node).to(duration, { rotation: rotation }).to(duration, { rotation: -rotation }).union().repeatForever();
	}

	/**
	 * @description: 震动节点动画
	 * @param time 持续时间
	 * @param range 幅度(y)
	 * @param decay 衰减次数
	 */
	public static shake(root: cc.Node, time: number, range: number, count: number, decay: number): cc.Tween {
		let shakeTween = new cc.Tween(root);
		let rootPos = root.position.clone();

		let offset = range;
		let fix = 1;
		shakeTween.to((time / count) * 0.25, { position: new cc.Vec3(rootPos.x, rootPos.y + offset, rootPos.z) });
		for (let i = 0; i < count; i++) {
			shakeTween.to((time / count) * 0.25, { position: new cc.Vec3(rootPos.x, rootPos.y + offset * fix, rootPos.z) });
			shakeTween.to((time / count) * 0.5, { position: new cc.Vec3(rootPos.x, rootPos.y - offset * fix, rootPos.z) });
			fix /= decay;
			shakeTween.to((time / count) * 0.5, { position: new cc.Vec3(rootPos.x, rootPos.y + offset * fix, rootPos.z) });
		}
		shakeTween.to((time / count) * 0.25, { position: new cc.Vec3(rootPos.x, rootPos.y, rootPos.z) });
		return shakeTween;
	}


	/**
	 * @description: 设置节点是否渲染
	 * @param {cc} node
	 * @param {number} visible 是否渲染
	 */
	public static setNodeRenderAble(node: cc.Node, visible: boolean) {

		if(CC_JSB){
			if (visible) {
				//@ts-ignore
				node.opacity = 255;
			} else {
				//@ts-ignore
				node.opacity = 0;
			}
		}else{
			if (visible) {
			//@ts-ignore
			node._renderFlag &= ~cc.RenderFlow.FLAG_DONOTHING
			} else {
				//@ts-ignore
				node._renderFlag |= cc.RenderFlow.FLAG_DONOTHING
			}
		}

	}

}
