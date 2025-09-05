export class ObjectUtils {
	public static deepClone(obj: object, parent = undefined) {
		// 解决循环引用问题
		let _parent = parent;
		while (_parent) {
			if (_parent.originalParent === obj) {
				return _parent.currentParent;
			}
			_parent = _parent.parent;
		}

		// 正常递归复制
		let result = Array.isArray(obj) ? [] : {};
		if (obj && typeof obj === "object") {
			for (let key in obj) {
				if (obj.hasOwnProperty(key)) {
					if (obj[key] && typeof obj[key] === "object") {
						result[key] = ObjectUtils.deepClone(obj[key], {
							originalParent: obj,
							currentParent: result,
							parent: parent,
						});
					} else {
						result[key] = obj[key];
					}
				}
			}
		}

		return result;
	}
}
