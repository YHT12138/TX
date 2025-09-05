export class HangupPathUtils {
	
	private static bundleName: string = "hangup";
	public static getPath(path: string){
		return HangupPathUtils.bundleName + "/" + path;
	}

	public static getUIPath(path: string){
		return HangupPathUtils.bundleName + "/ui/" + path;
	}


	public static getSpinePath(name: string){
		return HangupPathUtils.bundleName + "/spine/" + name + "/" + name;
	}
}
