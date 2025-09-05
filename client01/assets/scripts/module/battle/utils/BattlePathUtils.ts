/**
 * 
 * chenxia
 * @export
 * @class BattlePathUtils
 */
export class BattlePathUtils
{

    private static bundleName: string = "battle";

    public static getBuffIcon(name: string): string
    {
        return this.bundleName + "/dynamic/buff/" + name;
    }
    
    public static getUIPath(name: string): string
    {
        return this.bundleName + "/ui3/" + name;
    }

    public static getSpinePath(name: string): string
    {
        return this.bundleName + "/spine/" + name;
    }

    public static getMsgIcon(name: string): string
    {
        return this.bundleName + "/dynamic/msg_icon/" + name;
    }
    
	/**
	 * @description: 获取技能特效的资源路径
	 * @param path
	 * @return:
	 */
	public static getSkillEffectPath(path: string): string {
		return "battleSkillRes/prefabs/" + path;
	}

    public static getSkillConfigPath(){
        return "resources/skills/data"
    }
}