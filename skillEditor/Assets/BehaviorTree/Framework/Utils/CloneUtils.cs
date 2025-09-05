using System;
using System.Reflection;

namespace Assets.Scripts.Systems.Utils
{
    public class CloneUtils
    {

        public static object CloneObject(object obj, object toObject = null)
        {
            //获取类型对象
            Assembly assembly = SystemMgr.Instance.Assembly;

            Type type = obj.GetType();
            object result = null;
            if (toObject == null)
            {
                result = assembly.CreateInstance(type.FullName);
            }
            else
            {
                result = toObject;
            }
            

            FieldInfo[] fields = type.GetFields();
            foreach (FieldInfo info in fields)
            {
                info.SetValue(result, info.GetValue(obj));
            }

            return result;
        }
    }
}
