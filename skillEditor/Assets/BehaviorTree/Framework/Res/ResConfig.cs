using UnityEngine;

public class ResConfig
{

    public static bool IsUseAssetBundle = false;
    //UI的Prefab资源的路径
    public const string UIPrefabPath = "_1UI/";
    //Prefab资源路径
    public const string PrefabPath = "_2Prefabs/";
    //Sprite资源路径
    public const string TexturePath = "_3Texture/";
    //配置数据路径
    public const string LocalDataPath = "_4Config/";
    //Material资源路径
    public const string MaterialPath = "_5Material/";
    //Shader
    public const string ShaderPath = "_6Shader/";
    //字体资源路径
    public const string FontPath = "_7Font/";
    //Audio资源路径
    public const string AudioPath = "_8Audio/";

    public static string GetResRootPath()
    {
        if (IsUseAssetBundle)
        {
            return Application.dataPath + "/StreamingAssets/";
        }

        return "";
    }
}