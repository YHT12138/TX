import { RefClass } from "../../extension/basecore/RefDecorator";
import { Matrix } from "./egretGeom/Matrix";

/**
 * @Author Irvin Pang
 * @Email  halo.irvin@gmail.com
 */
const CONST_DEG_TO_RAD = Math.PI / 180;

export interface IMapPoint {
	x: number;
	y: number;
}

/**
 * 利用白鹭封装好的 egret.Matrix 辅助转换正交(orth)和斜交(diag)地图的坐标/长度
 * - 根据斜交下的宽高尺寸(美术资源尺寸)自动计算
 */
@RefClass
export class MapTransform {
	// 转换出的斜交角度
	private _diagDegree: number;
	// 正交坐标下的宽高(只支持正交下为正方形的情况)
	private _orthTileDimension: number;

	private _matrix: Matrix;
	private _tmpPos: cc.Vec2;

	constructor(tileWidth: number, tileHeight: number) {
		this._tmpPos = new cc.Vec2(0, 0);
		this._matrix = new Matrix();
		this._matrix.tx = this._matrix.ty = 0;
		this._diagDegree = (Math.atan(tileHeight / tileWidth) / CONST_DEG_TO_RAD) * 2;
		this._matrix.$updateScaleAndRotation(1, 1, this.skewX * CONST_DEG_TO_RAD, this.skewY * CONST_DEG_TO_RAD);
		this._orthTileDimension = tileWidth / 2 / Math.cos((this._diagDegree / 2) * CONST_DEG_TO_RAD);
	}

	public get skewX(): number {
		return (180 - this._diagDegree) / 2;
	}
	public get skewY(): number {
		return 90 - this.skewX;
	}

	// 虚拟格正交尺寸
	public get orthTileDimension(): number {
		return this._orthTileDimension;
	}

	// 获取偏移值
	public get offsetX(): number {
		return this._matrix.tx;
	}
	public get offsetY(): number {
		return this._matrix.ty;
	}

	/** 平移offset */
	public setOffset(x: number, y: number): void {
		this._matrix.translate(x, y);
	}

	/** 正交坐标转斜交坐标 */
	public orthPos2DiagPos(pos: cc.Vec2, round: boolean = false): cc.Vec2 {
		this._matrix.transformPoint(pos.x, pos.y, this._tmpPos);
		let x = this._tmpPos.x,
			y = this._tmpPos.y;
		return round ? cc.v2(Math.round(x), Math.round(y)) : cc.v2(Math.round(x), Math.round(y));
	}

	/** 斜交坐标转正交坐标 */
	public diagPos2OrthPos(pos: cc.Vec2, round: boolean = false): cc.Vec2 {
		// 根据 Matrix.transformPoint 的算法反向计算
		let a = this._matrix.a,
			b = this._matrix.b,
			c = this._matrix.c,
			d = this._matrix.d;
		let tx = this._matrix.tx,
			ty = this._matrix.ty;
		let dx = pos.x - tx,
			dy = pos.y - ty;
		let x = (c * dy - d * dx) / (b * c - a * d);
		let y = (a * dy - b * dx) / (a * d - b * c);
		return round ? cc.v2(Math.round(x), Math.round(y)) : cc.v2(Math.round(x), Math.round(y));
	}

	/** (正交)像素位置转tile位置 */
	public pos2tile(pos: cc.Vec2): cc.Vec2 {
		return cc.v2(Math.floor(pos.x / this._orthTileDimension), Math.floor(pos.y / this._orthTileDimension));
	}

	/** tile位置转(正交)像素位置 */
	public tile2pos(tileX: number, tileY: number, tileWidth: number = 1, tileHeight: number = 1): cc.Vec2 {
		let x = (tileWidth % 2 === 1 ? tileX + 0.5 : tileX) * this._orthTileDimension;
		let y = (tileHeight % 2 === 1 ? tileY + 0.5 : tileY) * this._orthTileDimension;
		return cc.v2(x, y);
	}
}
